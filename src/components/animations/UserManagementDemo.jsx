// video.jsx — 20s animated CRUD walkthrough for the user management table.
import React, { useEffect } from 'react';
import { Easing, clamp, useTime, Stage } from './animations.jsx';
import {
  PAL, SEED_ROWS,
  AppShell, PageHeader, Toolbar, TableCard, TableHeader, TableRow,
  Modal, Field, Button, ConfirmPopover, SceneCaption, Cursor,
} from './ui.jsx';

// ── Stage-absolute coordinates ──────────────────────────────────────────────
const STAGE_W = 1280;
const STAGE_H = 720;

const PARK = { x: 1140, y: 690 };
const ADD_BTN = { x: 1178, y: 112 };
const SEARCH = { x: 172, y: 162 };
const TABLE_ROW0_TOP = 228;
const ROW_CENTER = (i) => TABLE_ROW0_TOP + 56 * i + 28;
const EDIT_BTN_X = 1176;
const TRASH_BTN_X = 1210;
const MODAL_CENTER_X = 640;
const MODAL_FIELD = (idx) => ({ x: MODAL_CENTER_X, y: 274 + idx * 63 });
const MODAL_SAVE_BTN = { x: 800, y: 525 };

// ── Helpers ─────────────────────────────────────────────────────────────────
function lerp(a, b, t) { return a + (b - a) * t; }

function cursorAt(time, wps) {
  if (time <= wps[0].t) return { x: wps[0].x, y: wps[0].y };
  for (let i = 0; i < wps.length - 1; i++) {
    const a = wps[i], b = wps[i + 1];
    if (time >= a.t && time <= b.t) {
      const dur = b.t - a.t;
      const local = dur === 0 ? 1 : (time - a.t) / dur;
      const ease = b.ease || Easing.easeInOutCubic;
      const e = ease(local);
      return { x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e) };
    }
  }
  const last = wps[wps.length - 1];
  return { x: last.x, y: last.y };
}

function clickPulseAt(time, at, dur = 0.4) {
  if (time < at || time > at + dur) return 0;
  return 1 - (time - at) / dur;
}

function typedText(time, start, text, cps = 14) {
  if (time < start) return '';
  return text.slice(0, Math.min(text.length, Math.floor((time - start) * cps)));
}

function highlightAt(time, at, dur = 1.2) {
  if (time < at || time > at + dur) return 0;
  return 1 - Easing.easeOutCubic((time - at) / dur);
}

function openCloseAt(time, openAt, openDur, closeAt, closeDur) {
  if (time < openAt) return 0;
  if (time < openAt + openDur) return Easing.easeOutCubic((time - openAt) / openDur);
  if (closeAt != null && time >= closeAt) {
    if (time < closeAt + closeDur) return 1 - Easing.easeInCubic((time - closeAt) / closeDur);
    return 0;
  }
  return 1;
}

function leaveAt(time, at, dur = 0.45) {
  if (time < at) return 0;
  if (time >= at + dur) return 1;
  return Easing.easeInCubic((time - at) / dur);
}
function enterAt(time, at, dur = 0.45) {
  if (time < at) return 0;
  if (time >= at + dur) return 1;
  return Easing.easeOutCubic((time - at) / dur);
}

// ── Timeline keyframes ──────────────────────────────────────────────────────
const T = {
  establishStart: 0.0,
  rowsAppearStart: 0.4,

  s1_start: 1.8, s1_cursorArrive: 2.6, s1_clickSearch: 2.7,
  s1_typeStart: 2.95, s1_typeEnd: 3.45,
  s1_filterAt: 3.1, s1_filterClear: 5.8, s1_end: 6.0,

  s2_start: 6.0, s2_addBtnHover: 6.7, s2_addBtnClick: 6.85,
  s2_modalOpen: 6.95, s2_modalOpenDone: 7.25,
  s2_focusName: 7.55, s2_typeName: 7.65,
  s2_focusPos: 8.45, s2_typePos: 8.55,
  s2_focusTeam: 9.30, s2_pickTeam: 9.45,
  s2_focusPhone: 9.65, s2_typePhone: 9.75,
  s2_saveHover: 10.30, s2_saveClick: 10.45,
  s2_modalClose: 10.55, s2_modalCloseDone: 10.80,
  s2_newRowEnter: 10.80, s2_end: 11.20,

  s3_start: 11.20, s3_editHover: 11.80, s3_editClick: 11.95,
  s3_modalOpen: 12.05, s3_modalOpenDone: 12.35,
  s3_focusTeam: 12.70, s3_pickTeam: 12.95,
  s3_saveHover: 13.60, s3_saveClick: 13.75,
  s3_modalClose: 13.85, s3_modalCloseDone: 14.10,
  s3_highlight: 14.10, s3_end: 15.60,

  s4_start: 15.60, s4_trashHover: 16.30, s4_trashClick: 16.45,
  s4_popoverOpen: 16.55, s4_popoverDone: 16.80,
  s4_removeHover: 17.45, s4_removeClick: 17.60,
  s4_rowLeave: 17.70, s4_rowGone: 18.15, s4_end: 19.80,
};

const CURSOR_PATH = [
  { t: 0.0, x: PARK.x, y: PARK.y },
  { t: T.s1_start, x: PARK.x, y: PARK.y },
  { t: T.s1_cursorArrive, x: SEARCH.x, y: SEARCH.y },
  { t: T.s1_typeEnd + 0.05, x: SEARCH.x + 18, y: SEARCH.y },
  { t: T.s1_filterClear, x: SEARCH.x + 18, y: SEARCH.y },

  { t: T.s2_addBtnHover, x: ADD_BTN.x, y: ADD_BTN.y },
  { t: T.s2_addBtnClick + 0.05, x: ADD_BTN.x, y: ADD_BTN.y },
  { t: T.s2_focusName, x: MODAL_FIELD(0).x, y: MODAL_FIELD(0).y },
  { t: T.s2_focusPos - 0.05, x: MODAL_FIELD(0).x + 30, y: MODAL_FIELD(0).y },
  { t: T.s2_focusPos, x: MODAL_FIELD(1).x, y: MODAL_FIELD(1).y },
  { t: T.s2_focusTeam - 0.05, x: MODAL_FIELD(1).x + 30, y: MODAL_FIELD(1).y },
  { t: T.s2_focusTeam, x: MODAL_FIELD(2).x + 130, y: MODAL_FIELD(2).y },
  { t: T.s2_focusPhone - 0.05, x: MODAL_FIELD(2).x + 130, y: MODAL_FIELD(2).y },
  { t: T.s2_focusPhone, x: MODAL_FIELD(3).x, y: MODAL_FIELD(3).y },
  { t: T.s2_saveHover - 0.05, x: MODAL_FIELD(3).x + 30, y: MODAL_FIELD(3).y },
  { t: T.s2_saveHover, x: MODAL_SAVE_BTN.x, y: MODAL_SAVE_BTN.y },
  { t: T.s2_saveClick + 0.05, x: MODAL_SAVE_BTN.x, y: MODAL_SAVE_BTN.y },
  { t: T.s2_end - 0.1, x: 1000, y: 600 },

  { t: T.s3_editHover, x: EDIT_BTN_X, y: ROW_CENTER(1) },
  { t: T.s3_editClick + 0.05, x: EDIT_BTN_X, y: ROW_CENTER(1) },
  { t: T.s3_focusTeam, x: MODAL_FIELD(2).x + 130, y: MODAL_FIELD(2).y },
  { t: T.s3_pickTeam + 0.1, x: MODAL_FIELD(2).x + 130, y: MODAL_FIELD(2).y + 70 },
  { t: T.s3_saveHover, x: MODAL_SAVE_BTN.x, y: MODAL_SAVE_BTN.y },
  { t: T.s3_saveClick + 0.05, x: MODAL_SAVE_BTN.x, y: MODAL_SAVE_BTN.y },
  { t: T.s3_end - 0.05, x: 900, y: 430 },

  { t: T.s4_trashHover, x: TRASH_BTN_X, y: ROW_CENTER(3) },
  { t: T.s4_trashClick + 0.05, x: TRASH_BTN_X, y: ROW_CENTER(3) },
  { t: T.s4_removeHover, x: 1170, y: ROW_CENTER(3) + 118 },
  { t: T.s4_removeClick + 0.05, x: 1170, y: ROW_CENTER(3) + 118 },
  { t: T.s4_end - 0.2, x: 980, y: 580 },
  { t: T.s4_end + 0.2, x: 980, y: 580 },
];

// ── Main video composition ──────────────────────────────────────────────────
function Video() {
  const time = useTime();

  const cur = cursorAt(time, CURSOR_PATH);
  const click = Math.max(
    clickPulseAt(time, T.s1_clickSearch),
    clickPulseAt(time, T.s2_addBtnClick),
    clickPulseAt(time, T.s2_saveClick),
    clickPulseAt(time, T.s3_editClick),
    clickPulseAt(time, T.s3_pickTeam),
    clickPulseAt(time, T.s3_saveClick),
    clickPulseAt(time, T.s4_trashClick),
    clickPulseAt(time, T.s4_removeClick),
  );

  // SEARCH state
  const searchActive = time >= T.s1_clickSearch && time < T.s1_filterClear + 0.1;
  const searchValue = searchActive ? typedText(time, T.s1_typeStart, 'pri', 6.5) : '';

  // filter
  const filterActive = time >= T.s1_filterAt && time < T.s1_filterClear;
  let visibleRows = SEED_ROWS;
  const leavingDuringFilter = {};
  if (filterActive) {
    const q = (typedText(time, T.s1_typeStart, 'pri', 6.5) || '').toLowerCase();
    if (q.length > 0) {
      const matches = (r) =>
        r.name.toLowerCase().includes(q) ||
        r.position.toLowerCase().includes(q) ||
        r.team.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q);
      visibleRows = SEED_ROWS.filter(matches);
      for (const r of SEED_ROWS) if (!matches(r)) leavingDuringFilter[r.id] = 1;
    }
  }

  // CREATE
  const newEmployee = {
    id: 'EMP-1030', name: 'Avery Kim',
    position: 'Frontend Engineer', team: 'Core',
    phone: '+1 (555) 010-5572',
  };
  const showNewRow = time >= T.s2_newRowEnter;
  const newRowEnter = enterAt(time, T.s2_newRowEnter, 0.5);
  const newRowHighlight = highlightAt(time, T.s2_newRowEnter + 0.05, 1.4);

  // EDIT
  const editedTeam = time >= T.s3_pickTeam + 0.1 ? 'Core' : 'Platform';
  const editHighlight = highlightAt(time, T.s3_highlight, 1.4);

  // DELETE
  const deletedId = 'EMP-1027';
  const deleteLeave = leaveAt(time, T.s4_rowLeave, 0.45);

  const allRows = [...SEED_ROWS];
  if (showNewRow) allRows.push(newEmployee);

  const rowMeta = {};
  for (const r of allRows) {
    rowMeta[r.id] = { leave: 0, enter: 1, highlight: 0, actions: 'idle', teamOverride: null };
  }
  if (time < 1.8) {
    SEED_ROWS.forEach((r, i) => {
      rowMeta[r.id].enter = enterAt(time, T.rowsAppearStart + i * 0.08, 0.45);
    });
  }
  for (const id of Object.keys(leavingDuringFilter)) {
    if (rowMeta[id]) rowMeta[id].leave = leavingDuringFilter[id];
  }
  if (showNewRow) rowMeta[newEmployee.id].enter = newRowEnter;
  if (time >= T.s2_newRowEnter && time < T.s2_end + 0.5) rowMeta[newEmployee.id].highlight = newRowHighlight;
  rowMeta['EMP-1025'].teamOverride = editedTeam;
  if (time >= T.s3_highlight && time < T.s3_end + 0.5) rowMeta['EMP-1025'].highlight = editHighlight;
  if (time >= T.s4_rowLeave) rowMeta[deletedId].leave = deleteLeave;
  if (time >= T.s3_editHover && time < T.s3_modalOpen) {
    rowMeta['EMP-1025'].actions =
      time >= T.s3_editClick && time < T.s3_editClick + 0.15 ? 'press-edit' : 'hover-edit';
  }
  if (time >= T.s4_trashHover && time < T.s4_popoverOpen) {
    rowMeta[deletedId].actions =
      time >= T.s4_trashClick && time < T.s4_trashClick + 0.15 ? 'press-trash' : 'hover-trash';
  }

  let addBtnState = 'idle';
  if (time >= T.s2_addBtnHover && time < T.s2_modalOpen) {
    addBtnState = time >= T.s2_addBtnClick && time < T.s2_addBtnClick + 0.15 ? 'press' : 'hover';
  }

  // modal
  let modal = null;
  const createOpen = openCloseAt(time, T.s2_modalOpen, 0.3, T.s2_modalClose, 0.25);
  if (createOpen > 0) {
    const nameVal = typedText(time, T.s2_typeName, 'Avery Kim', 14);
    const posVal  = typedText(time, T.s2_typePos,  'Frontend Engineer', 18);
    const teamVal = time >= T.s2_pickTeam ? 'Core' : '';
    const phoneVal = typedText(time, T.s2_typePhone, '+1 (555) 010-5572', 24);

    let focused = null;
    if (time >= T.s2_focusName && time < T.s2_focusPos) focused = 'name';
    else if (time >= T.s2_focusPos && time < T.s2_focusTeam) focused = 'position';
    else if (time >= T.s2_focusTeam && time < T.s2_focusPhone) focused = 'team';
    else if (time >= T.s2_focusPhone && time < T.s2_saveHover) focused = 'phone';

    let saveState = 'idle';
    if (time >= T.s2_saveHover && time < T.s2_modalClose) {
      saveState = time >= T.s2_saveClick && time < T.s2_saveClick + 0.15 ? 'press' : 'hover';
    }
    modal = {
      kind: 'create', title: 'Add new employee', progress: createOpen,
      name: nameVal, position: posVal, team: teamVal, phone: phoneVal,
      focused, saveState,
    };
  }
  const editOpenE = openCloseAt(time, T.s3_modalOpen, 0.3, T.s3_modalClose, 0.25);
  if (editOpenE > 0) {
    const teamVal = time >= T.s3_pickTeam + 0.1 ? 'Core' : 'Platform';
    let focused = null;
    if (time >= T.s3_focusTeam && time < T.s3_saveHover) focused = 'team';
    let saveState = 'idle';
    if (time >= T.s3_saveHover && time < T.s3_modalClose) {
      saveState = time >= T.s3_saveClick && time < T.s3_saveClick + 0.15 ? 'press' : 'hover';
    }
    modal = {
      kind: 'edit', title: 'Edit employee · EMP-1025', progress: editOpenE,
      name: 'Marcus Lee', position: 'Senior Engineer', team: teamVal, phone: '+1 (555) 010-9381',
      focused, saveState,
    };
  }

  let popover = null;
  const popoverOpen = openCloseAt(time, T.s4_popoverOpen, 0.25, T.s4_removeClick, 0.15);
  if (popoverOpen > 0) {
    let confirmState = 'idle';
    if (time >= T.s4_removeHover && time < T.s4_removeClick + 0.15) {
      confirmState = time >= T.s4_removeClick ? 'press' : 'hover';
    }
    popover = {
      x: TRASH_BTN_X - 240 + 14,
      y: ROW_CENTER(3) + 30,
      progress: popoverOpen,
      confirmState,
    };
  }

  let captionData = null;
  if (time >= T.s1_start + 0.1 && time < T.s1_end) {
    captionData = { kicker: '01 · SEARCH', title: 'Find any employee in real time' };
  } else if (time >= T.s2_start + 0.1 && time < T.s2_end) {
    captionData = { kicker: '02 · CREATE', title: 'Add a new team member' };
  } else if (time >= T.s3_start + 0.1 && time < T.s3_end) {
    captionData = { kicker: '03 · EDIT', title: 'Update employee details' };
  } else if (time >= T.s4_start + 0.1 && time < T.s4_end) {
    captionData = { kicker: '04 · DELETE', title: 'Remove with confirmation' };
  }

  let count = 6;
  if (filterActive) count = visibleRows.length;
  else if (showNewRow && time < T.s4_rowGone) count = 7;
  else if (time >= T.s4_rowGone) count = 6;

  let resultText = null;
  if (filterActive) resultText = `${visibleRows.length} of ${SEED_ROWS.length} matching “${searchValue || ''}”`;

  useEffect(() => {
    const root = document.getElementById('video-root');
    if (root) root.setAttribute('data-screen-label', `t=${time.toFixed(1)}s`);
  }, [Math.floor(time)]);

  return (
    <div id="video-root" style={{ position: 'absolute', inset: 0 }}>
      <AppShell>
        <PageHeader addBtnState={addBtnState} count={count} />
        <Toolbar
          searchValue={searchValue}
          searchFocused={searchActive}
          searchCaret={searchActive}
          resultText={resultText}
        />
        <TableCard>
          <TableHeader />
          {allRows.map(r => {
            const meta = rowMeta[r.id] || {};
            const displayRow = meta.teamOverride ? { ...r, team: meta.teamOverride } : r;
            return (
              <TableRow
                key={r.id}
                row={displayRow}
                enterProgress={meta.enter ?? 1}
                leaveProgress={meta.leave ?? 0}
                highlightOpacity={meta.highlight ?? 0}
                rowActionState={meta.actions ?? 'idle'}
              />
            );
          })}
        </TableCard>
      </AppShell>

      {modal && (
        <Modal
          title={modal.title}
          progress={modal.progress}
          footer={
            <>
              <Button>Cancel</Button>
              <Button primary state={modal.saveState}>
                {modal.kind === 'create' ? 'Save employee' : 'Save changes'}
              </Button>
            </>
          }
        >
          <Field label="Full name"   value={modal.name}     focused={modal.focused === 'name'}     caret={modal.focused === 'name'}     placeholder="e.g. Avery Kim" />
          <Field label="Position"    value={modal.position} focused={modal.focused === 'position'} caret={modal.focused === 'position'} placeholder="e.g. Frontend Engineer" />
          <Field label="Team"        value={modal.team}     focused={modal.focused === 'team'}                                          placeholder="Select a team…" dropdown />
          <Field label="Phone"       value={modal.phone}    focused={modal.focused === 'phone'}    caret={modal.focused === 'phone'}    placeholder="+1 (555) 000-0000" />
        </Modal>
      )}

      {popover && (
        <ConfirmPopover
          x={popover.x} y={popover.y}
          progress={popover.progress}
          confirmState={popover.confirmState}
        />
      )}

      {captionData && <SceneCaption kicker={captionData.kicker} title={captionData.title} />}

      <Cursor x={cur.x} y={cur.y} clickPulse={click} />
    </div>
  );
}

// ── Public component ────────────────────────────────────────────────────────
// Drop this anywhere; renders the full 20s walkthrough inside its parent.
// Pass `showControls={false}` to hide the playback bar.
export default function UserManagementDemo({
  showControls = true,
  loop = true,
  autoplay = true,
  persistKey = 'folioHrVideo',
} = {}) {
  return (
    <Stage
      width={STAGE_W}
      height={STAGE_H}
      duration={20}
      background={PAL.bg}
      persistKey={persistKey}
      showControls={showControls}
      loop={loop}
      autoplay={autoplay}
    >
      <Video />
    </Stage>
  );
}

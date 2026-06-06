import { useState } from "react";
import { SectionHeader } from "./Chrome.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import UserManagementDemo, { TicketManagerDemo } from "./animations/index.js";

export function Experience({ jobs }) {
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="experience" data-screen-label="02 Experience" className="sec sec-exp">
      <SectionHeader
        idx="02"
        kicker={t.experience.kicker}
        title={t.experience.title}
        sub={t.experience.sub}
      />

      <ol className="timeline">
        {jobs.map((job, i) => {
          // Usa el resumen traducido si existe; si no, cae al texto de data.js
          const summary = t.resume.experienceSummaries?.[i] ?? job.summary;

          return (
            <li key={i} className={`tl-item ${openIdx === i ? "is-open" : ""}`}>
              <button
                className="tl-card"
                onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
              >
                <div className="tl-rail">
                  <span className={`tl-node ${job.current ? "tl-node-current" : ""}`} />
                  {i < jobs.length - 1 && <span className="tl-line" />}
                </div>

                <div className="tl-head">
                  <div className="tl-period mono">{job.period}</div>
                  <h3 className="tl-role">{job.role}</h3>
                  <div className="tl-co">
                    <span className="tl-co-name">{job.company}</span>
                    {job.current && (
                      <span className="tl-now mono">{t.experience.nowBadge}</span>
                    )}
                  </div>
                </div>

                <div className="tl-body">
                  <p className="tl-summary">{summary}</p>
                  <ul className="tl-tags">
                    {job.tags.map((tag) => (
                      <li key={tag} className="tl-tag mono">{tag}</li>
                    ))}
                  </ul>
                </div>

                <span className="tl-expand mono" aria-hidden="true">
                  {openIdx === i ? "−" : "+"}
                </span>
              </button>
              {job.company === "Praxis" && (
                <div className="tl-demo">
                  <div className="tl-demo-stage">
                    <UserManagementDemo />
                  </div>
                  <div className="tl-demo-caption">
                    <h4 className="tl-demo-title">User Management Demo</h4>
                    <p className="tl-demo-desc">
                      This is a simulation of a User Management project I worked on at Telcel. The
                      system combines backend and frontend technologies — Java 7 and Angular 2 — to
                      perform the common CRUD operations (Create, Read, Update, and Delete) for
                      managing employees assigned to corporate clients that handle a high volume of
                      phone numbers.
                    </p>
                  </div>
                </div>
              )}
              {job.company === "Invex Bank" && (
                <div className="tl-demo">
                  <div className="tl-demo-stage">
                    <TicketManagerDemo />
                  </div>
                  <div className="tl-demo-caption">
                    <h4 className="tl-demo-title">Ticket Manager Demo</h4>
                    <p className="tl-demo-desc">
                      This is a simulation of the ticket management system I designed and built at
                      Invex Bank. The system handled support cases for Cards & Payments — allowing
                      agents to search, create, edit and delete tickets in real time. Built with
                      Java 8 and Spring on the backend, with Oracle DB and Jira driving the
                      workflow.
                    </p>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

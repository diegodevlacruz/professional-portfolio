import React from 'react';
import { Stage } from '../animations.jsx';
import { TLMain } from './scenes.jsx';

export default function TechnicalLeadDemo({
  showControls = true,
  loop = true,
  autoplay = true,
  persistKey = 'folioTLDemo',
}) {
  return (
    <Stage
      width={1920}
      height={1080}
      duration={30}
      background="#f1ece1"
      persistKey={persistKey}
      showControls={showControls}
      loop={loop}
      autoplay={autoplay}
    >
      <TLMain />
    </Stage>
  );
}

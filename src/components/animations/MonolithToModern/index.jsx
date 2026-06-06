// Top-level component: drop this anywhere in your React tree.
//   import MonolithToModernDemo from './MonolithToModern';
//   <MonolithToModernDemo />
import React from 'react';
import { Stage, Sprite } from '../animations.jsx';
import { PALETTE, STEPS } from './constants';
import { TimeLabel, StepHeader, ProgressDots, BackdropGrid } from './primitives';

import { Scene1_Monolith, Scene2_Java8, Scene3_React, Scene4_SpringJPA } from './scenes-a';
import { Scene5_Docker, Scene6_Microservices, Scene7_ModernStack } from './scenes-b';

export default function MonolithToModernDemo({
  showControls = true,
  loop = true,
  autoplay = true,
  persistKey = 'folioMonolithDemo',
}) {
  return (
    <Stage
      width={1920}
      height={1080}
      duration={20}
      background={PALETTE.bg}
      persistKey={persistKey}
      showControls={showControls}
      loop={loop}
      autoplay={autoplay}
    >
      <TimeLabel />
      <BackdropGrid />
      <StepHeader steps={STEPS} />
      <ProgressDots steps={STEPS} />

      <Sprite start={0}  end={3.2}>  <Scene1_Monolith />      </Sprite>
      <Sprite start={3}  end={6.2}>  <Scene2_Java8 />         </Sprite>
      <Sprite start={6}  end={9.2}>  <Scene3_React />         </Sprite>
      <Sprite start={9}  end={12.2}> <Scene4_SpringJPA />     </Sprite>
      <Sprite start={12} end={15.2}> <Scene5_Docker />        </Sprite>
      <Sprite start={15} end={18.2}> <Scene6_Microservices /> </Sprite>
      <Sprite start={18} end={20.0}> <Scene7_ModernStack />   </Sprite>
    </Stage>
  );
}

// Named re-exports so consumers can compose individual scenes too.
export { STEPS, PALETTE };
export {
  Scene1_Monolith, Scene2_Java8, Scene3_React, Scene4_SpringJPA,
  Scene5_Docker, Scene6_Microservices, Scene7_ModernStack,
};

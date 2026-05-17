import {Composition} from 'remotion';
import {FDEWorkflow} from './FDEWorkflow';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FDEWorkflow"
        component={FDEWorkflow}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

import {Player} from '@remotion/player';
import {FDEWorkflow} from './FDEWorkflow';

export const App: React.FC = () => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#0F172A',
        padding: 20,
      }}
    >
      <Player
        component={FDEWorkflow}
        durationInFrames={900}
        compositionWidth={1920}
        compositionHeight={1080}
        fps={30}
        controls
        style={{
          width: '100%',
          maxWidth: 1280,
          aspectRatio: '16/9',
        }}
        autoPlay
        loop
      />
    </div>
  );
};

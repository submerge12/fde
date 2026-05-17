import {AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';
import {WorkflowStep} from '../data';

interface StepSceneProps {
  step: WorkflowStep;
  index: number;
}

export const StepScene: React.FC<StepSceneProps> = ({step, index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const slideIn = spring({frame, fps, from: 100, to: 0, durationInFrames: 20});
  const opacity = interpolate(frame, [0, 15], [0, 1], {extrapolateRight: 'clamp'});

  const numberScale = spring({frame: frame - 5, fps, from: 0, to: 1, durationInFrames: 20});

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, #0F172A 0%, ${step.color}15 100%)`,
        display: 'flex',
        flexDirection: 'row',
        padding: '60px 80px',
        opacity,
        transform: `translateX(${slideIn}px)`,
      }}
    >
      {/* Left side - Step number and title */}
      <div
        style={{
          flex: '0 0 400px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingRight: 60,
        }}
      >
        <div
          style={{
            fontSize: 80,
            transform: `scale(${numberScale})`,
            marginBottom: 10,
          }}
        >
          {step.icon}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              backgroundColor: step.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 24,
              fontWeight: 800,
              color: '#fff',
            }}
          >
            {step.id}
          </div>
          <div
            style={{
              height: 3,
              width: 60,
              backgroundColor: step.color,
              borderRadius: 2,
            }}
          />
        </div>

        <h2
          style={{
            fontSize: 36,
            fontWeight: 700,
            color: '#F8FAFC',
            margin: '0 0 8px 0',
          }}
        >
          {step.titleEn}
        </h2>
        <h3
          style={{
            fontSize: 30,
            fontWeight: 600,
            color: step.color,
            margin: '0 0 16px 0',
          }}
        >
          {step.titleZh}
        </h3>
        <p
          style={{
            fontSize: 18,
            color: '#94A3B8',
            margin: 0,
            lineHeight: 1.4,
          }}
        >
          {step.subtitleEn}
        </p>
        <p
          style={{
            fontSize: 16,
            color: '#64748B',
            margin: '4px 0 0 0',
          }}
        >
          {step.subtitleZh}
        </p>
      </div>

      {/* Right side - Points */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 20,
        }}
      >
        {step.pointsEn.map((point, i) => {
          const pointDelay = 15 + i * 8;
          const pointOpacity = interpolate(frame, [pointDelay, pointDelay + 10], [0, 1], {
            extrapolateRight: 'clamp',
          });
          const pointX = spring({
            frame: frame - pointDelay,
            fps,
            from: 40,
            to: 0,
            durationInFrames: 15,
          });

          return (
            <div
              key={i}
              style={{
                opacity: pointOpacity,
                transform: `translateX(${pointX}px)`,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                padding: '16px 24px',
                backgroundColor: `${step.color}10`,
                borderLeft: `3px solid ${step.color}`,
                borderRadius: '0 8px 8px 0',
              }}
            >
              <span style={{fontSize: 20, color: '#E2E8F0', fontWeight: 500}}>
                {point}
              </span>
              <span style={{fontSize: 17, color: '#94A3B8'}}>
                {step.pointsZh[i]}
              </span>
            </div>
          );
        })}
      </div>

      {/* Progress indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          left: 80,
          right: 80,
          display: 'flex',
          gap: 8,
        }}
      >
        {Array.from({length: 9}).map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: 4,
              borderRadius: 2,
              backgroundColor: i <= index ? step.color : '#334155',
              transition: 'background-color 0.3s',
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

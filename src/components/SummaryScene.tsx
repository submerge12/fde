import {AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';
import {workflowSteps} from '../data';

export const SummaryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 15], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #0F172A 0%, #1E1B4B 50%, #0F172A 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 80,
      }}
    >
      <div style={{opacity: titleOpacity, textAlign: 'center', marginBottom: 50}}>
        <h2 style={{fontSize: 42, fontWeight: 700, color: '#F8FAFC', margin: 0}}>
          Complete FDE Workflow
        </h2>
        <h3 style={{fontSize: 34, fontWeight: 600, color: '#818CF8', margin: '8px 0 0 0'}}>
          FDE完整工作流程
        </h3>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 16,
          justifyContent: 'center',
          maxWidth: 1400,
        }}
      >
        {workflowSteps.map((step, i) => {
          const delay = 10 + i * 5;
          const itemOpacity = interpolate(frame, [delay, delay + 10], [0, 1], {
            extrapolateRight: 'clamp',
          });
          const scale = spring({
            frame: frame - delay,
            fps,
            from: 0.8,
            to: 1,
            durationInFrames: 15,
          });

          return (
            <div
              key={step.id}
              style={{
                opacity: itemOpacity,
                transform: `scale(${scale})`,
                padding: '16px 24px',
                backgroundColor: `${step.color}20`,
                border: `2px solid ${step.color}60`,
                borderRadius: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                minWidth: 280,
              }}
            >
              <span style={{fontSize: 32}}>{step.icon}</span>
              <div>
                <div style={{fontSize: 16, fontWeight: 600, color: '#F8FAFC'}}>
                  {step.id}. {step.titleEn}
                </div>
                <div style={{fontSize: 14, color: step.color}}>
                  {step.titleZh}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 50,
          textAlign: 'center',
          opacity: interpolate(frame, [60, 75], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <p style={{fontSize: 20, color: '#94A3B8', margin: 0}}>
          Enterprise AI projects do not end at launch — the real challenge is adoption.
        </p>
        <p style={{fontSize: 18, color: '#64748B', margin: '8px 0 0 0'}}>
          企业AI项目不是上线就结束 — 真正的挑战是让人用起来。
        </p>
      </div>
    </AbsoluteFill>
  );
};

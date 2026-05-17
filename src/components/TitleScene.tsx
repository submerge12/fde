import {AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
  const titleY = spring({frame, fps, from: -50, to: 0, durationInFrames: 30});

  const subtitleOpacity = interpolate(frame, [20, 40], [0, 1], {extrapolateRight: 'clamp'});
  const subtitleY = spring({frame: frame - 20, fps, from: 30, to: 0, durationInFrames: 30});

  const lineWidth = interpolate(frame, [30, 60], [0, 400], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontSize: 72,
            fontWeight: 800,
            color: '#F8FAFC',
            margin: 0,
            letterSpacing: -1,
          }}
        >
          FDE IT ROI Workflow
        </h1>
        <h2
          style={{
            fontSize: 48,
            fontWeight: 600,
            color: '#818CF8',
            margin: '10px 0 0 0',
          }}
        >
          FDE IT ROI 工作流程
        </h2>
      </div>

      <div
        style={{
          width: lineWidth,
          height: 3,
          background: 'linear-gradient(90deg, #4F46E5, #7C3AED, #EC4899)',
          borderRadius: 2,
          margin: '30px 0',
        }}
      />

      <div
        style={{
          opacity: subtitleOpacity,
          transform: `translateY(${subtitleY}px)`,
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontSize: 28,
            color: '#94A3B8',
            margin: 0,
            maxWidth: 800,
            lineHeight: 1.6,
          }}
        >
          Field Deployment Engineer — From Discovery to Delivery
        </p>
        <p
          style={{
            fontSize: 24,
            color: '#64748B',
            margin: '8px 0 0 0',
          }}
        >
          现场部署工程师 — 从发现到交付的完整旅程
        </p>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 60,
          display: 'flex',
          gap: 12,
          opacity: interpolate(frame, [50, 70], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        {Array.from({length: 9}).map((_, i) => (
          <div
            key={i}
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: '#4F46E5',
              opacity: interpolate(frame, [50 + i * 3, 55 + i * 3], [0, 1], {
                extrapolateRight: 'clamp',
              }),
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

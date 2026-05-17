import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';
import {workflowSteps} from './data';
import {TitleScene} from './components/TitleScene';
import {StepScene} from './components/StepScene';
import {SummaryScene} from './components/SummaryScene';

export const FDEWorkflow: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const TITLE_DURATION = 90;
  const STEP_DURATION = 80;
  const SUMMARY_DURATION = 90;

  return (
    <AbsoluteFill style={{backgroundColor: '#0F172A'}}>
      <Sequence from={0} durationInFrames={TITLE_DURATION}>
        <TitleScene />
      </Sequence>

      {workflowSteps.map((step, index) => (
        <Sequence
          key={step.id}
          from={TITLE_DURATION + index * STEP_DURATION}
          durationInFrames={STEP_DURATION}
        >
          <StepScene step={step} index={index} />
        </Sequence>
      ))}

      <Sequence
        from={TITLE_DURATION + workflowSteps.length * STEP_DURATION}
        durationInFrames={SUMMARY_DURATION}
      >
        <SummaryScene />
      </Sequence>
    </AbsoluteFill>
  );
};

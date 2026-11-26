import { STEPS } from '../validate.js'

// "Step 2 of 3" plus one bar segment per step (filled up to the current step).
export default function StepProgress({ step }) {
  return (
    <div>
      <h2 className="step-title" aria-live="polite">
        Step {step + 1} of {STEPS.length}
        <span className="muted"> · {STEPS[step]}</span>
      </h2>
      <div className="bars" aria-hidden="true">
        {STEPS.map((label, i) => (
          <span key={label} className={i <= step ? 'bar on' : 'bar'} />
        ))}
      </div>
    </div>
  )
}

// Label + input + error. The error only appears once the field has been touched (blurred or edited).
export default function Field({ id, label, error, touched, children }) {
  const showError = touched && error
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({
        id,
        'aria-invalid': Boolean(showError),
        'aria-describedby': showError ? `${id}-error` : undefined,
      })}
      {showError && (
        <p id={`${id}-error`} className="error small">
          {error}
        </p>
      )}
    </div>
  )
}

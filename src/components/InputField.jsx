export default function InputField({ id, textarea, placeholder, value, onChange, ariaDescribedBy }) {
  if (textarea) {
    return (
      <textarea
        id={id}
        className="text-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={ariaDescribedBy}
      />
    );
  }

  return (
    <input
      id={id}
      type="text"
      className="text-input"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-describedby={ariaDescribedBy}
    />
  );
}

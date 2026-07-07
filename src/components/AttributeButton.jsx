function AttributeButton({ value, label, onBan }) {
  return (
    <button
      className="attribute-button"
      onClick={() => onBan(value)}
    >
      {label}
    </button>
  );
}

export default AttributeButton;
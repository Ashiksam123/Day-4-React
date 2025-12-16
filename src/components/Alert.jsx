function AlertButton({ handleClick, label }) {
  return (
    <button onClick={handleClick}>
      {label}
    </button>
  );
}

export default AlertButton;

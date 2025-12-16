function ClickButton({ onClick, label = "Click Me" }) {
  return (
    <button onClick={onClick} style={{ padding: "10px 20px", fontSize: "16px" }}>
      {label}
    </button>
  );
}

export default ClickButton;

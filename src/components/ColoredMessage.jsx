function ColoredMessage({ text = "Default Text", color = "black" }) {
  return (
    <p style={{ color: color, fontSize: "18px", fontWeight: "bold" }}>
      {text}
    </p>
  );
}

export default ColoredMessage;

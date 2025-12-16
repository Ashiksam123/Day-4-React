function ColoredText({ text, color }) {
  return (
    <p style={{ color: color }}>
      {text}
    </p>
  );
}

export default ColoredText;

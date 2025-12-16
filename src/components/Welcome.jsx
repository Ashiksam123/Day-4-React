function Welcome({ name }) {
  return <h2>Welcome, {name}!</h2>;
}

// Default props
Welcome.defaultProps = {
  name: "Guest",
};

export default Welcome;

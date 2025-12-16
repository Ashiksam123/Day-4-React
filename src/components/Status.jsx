function Status({ isStudent }) {
  return (
    <p>{isStudent ? "Student" : "Not a Student"}</p>
  );
}

export default Status;

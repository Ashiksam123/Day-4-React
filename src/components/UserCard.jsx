function UserCard({ name = "Guest", age = "N/A", city = "Unknown" }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "20px",
      width: "250px",
      borderRadius: "8px",
      textAlign: "center",
      boxShadow: "2px 2px 10px rgba(0,0,0,0.1)"
    }}>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>City: {city}</p>
    </div>
  );
}

export default UserCard;

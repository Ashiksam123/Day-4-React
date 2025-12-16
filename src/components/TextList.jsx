function TaskList({ tasks = [] }) {
  return (
    <div>
      <h3>My Tasks</h3>
      {tasks.length > 0 ? (
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>{task}</li>
          ))}
        </ul>
      ) : (
        <p>No tasks available</p>
      )}
    </div>
  );
}

export default TaskList;

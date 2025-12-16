import AlertButton from "./components/Alert.jsx";
import Child1 from "./components/Child.jsx";
import ClickButton from "./components/ClickButton.jsx";
import ColoredMessage from "./components/ColoredMessage.jsx";
import ColoredText from "./components/ColorText.jsx";
import Greeting from "./components/Greeting.jsx";
import Hobbies from "./components/Hobbies.jsx";
import Message from "./components/message.jsx";
import Profile from "./components/Profile.jsx";
import Status from "./components/Status.jsx";
import TaskList from "./components/TextList.jsx";
import User from "./components/User.jsx";
import UserCard from "./components/UserCard.jsx";
import UserDetails from "./components/UserDetails.jsx";
import Welcome from "./components/Welcome.jsx";

function App() {

  const message = "Hello from Parent";
   const handleClick = () => {
    console.log("Button Clicked");
   };
  return (
    <>
    <div>
      <Message message="Hello from a separate JSX component!" />
      <Profile name="John" age={25} />
      <User name="Alice" city="New York" />
      <Status isStudent={true} />
      <Status isStudent={false} />
      <Welcome name="Ashik" />
      <Welcome />
      <Hobbies hobbies={['Reading', 'Traveling', 'Coding']} />
      <UserDetails user={{ name: 'Bob', email: 'bob@example.com', phone: '123-456-7890' }} />
      <Greeting name="Charlie" />
      <Greeting />
      <ColoredText text="Welcome to All" color="red" />
      <Child1 text={message} />
    </div>
    <div>
      <UserCard name="David" age={30} city="Los Angeles" />
      <UserCard />
    </div>
    <div>
      <TaskList tasks={['Task 1', 'Task 2', 'Task 3']} />
      <TaskList />
    </div>
    <div>
      <ColoredMessage message="This is a colored message!" color="blue" />
    </div>
    <div style={{ padding: "20px" }}>
      <ClickButton onClick={handleClick} />
    </div>
    <ClickButton onClick={() => alert("Button Pressed!")} label="Press Here" />
    
    </>
  );
}

export default App;



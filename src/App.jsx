import "./App.css";
import Rating from "./components/Rating";
import List from "./components/List";

function App() {
  return (
    <div className="App">
      <List />
      <h1>Service Rating</h1>
      <Rating />
    </div>
  );
}

export default App;

import "./styles.css";
import Counter from "./components/Counter";
import { useDispatch } from "react-redux";

export default function App() {
  const dispatch = useDispatch();
  return (
    <div className="App">
      <button onClick={(e) => dispatch({ type: "Increment" })}>
        Increment
      </button>
      <Counter />
      <button onClick={(e) => dispatch({ type: "Decrement" })}>
        Decrement
      </button>
    </div>
  );
}

import { useReducer } from 'react';

type CounterAction =
  | { type: "INCREMENT" }
  | { type: "DECREMENT" }
  | { type: "RESET" }
  | { type: "INCREMENT_BY"; payload: number };

  function counterReducer(
  state: number,
  action: CounterAction
): number {
    switch (action.type) {
    case "INCREMENT":
      return state + 1;

    case "INCREMENT_BY":
      return state + action.payload;

    case "DECREMENT":
      return state - 1;

    case "RESET":
      return 0;

    default:
      return state;
  }

}

export default function ReducerCounter() {
  const [count, dispatch] = useReducer(counterReducer, 0);
  // Component logic and JSX
  function handleIncrease() {
  dispatch({ type: "INCREMENT" });
  }
  function handleDecrease() {
  dispatch({ type: "DECREMENT" });
  }
function handleReset() {
  dispatch({ type: "RESET" });
  }
function handleIncreaseByFive() {
  dispatch({ type: "INCREMENT_BY" , payload: 5 });
  }
  return (
  <div>
    <h2>Reducer Counter</h2>

    <p>Count: {count}</p>
    <button onClick={handleIncrease}>Increase</button>
    <button onClick={handleIncreaseByFive}>Increase By Five</button>
    <button onClick={handleDecrease}>Decrease</button>
    <button onClick={handleReset}>Reset</button>
  </div>
);

}
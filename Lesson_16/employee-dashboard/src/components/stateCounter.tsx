import { useState } from "react";

function StateCounter() {
    const [count, setCount] = useState(0);
    console.log("Rendering with count:", count);

    function handleIncrease() {
        console.log("Before:", count);

        setCount(count + 1);

        console.log("After:", count);
    }

    function handleDecrease() {
        setCount(count - 1);
    }

    function handleReset() {
        setCount(0);
    }

    function handleIncreaseThreeDirect() {
        setCount(count + 1);
        setCount(count + 1);
        setCount(count + 1);
    }

    function handleIncreaseThreeFunctional() {
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
    }

    return (
        <div>
            <h2>State Counter</h2>

            {count}

            <button onClick={handleIncrease}>
                Increase
            </button>

            <button onClick={handleDecrease}>
                Decrease
            </button>

            <button onClick={handleReset}>
                Reset
            </button>

            <button onClick={handleIncreaseThreeDirect}>
                Direct +3
            </button>

            <button onClick={handleIncreaseThreeFunctional}>
                Functional +3
            </button>
        </div>
    );
}

export default StateCounter;
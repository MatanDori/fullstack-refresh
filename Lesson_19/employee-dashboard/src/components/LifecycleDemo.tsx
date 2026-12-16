import { useEffect, useState } from "react";

function LifecycleDemo() {
  const [count, setCount] = useState(0);
  

  // Temporary log for learning about renders
  useEffect(() => {
  // Side effect logic
    //change title value to: "Lifecycle Demo"
    const title = document.title;
    document.title = `counter: ${count} - Lifecycle Demo `;
    return() =>{
        document.title = title;
        console.log("LifecycleDemo reset , count:" , count);
    }
    }, [count]);
  console.log("LifecycleDemo rendered , count:" , count);

useEffect(() => {
    console.log("Timer setup")
    const intervalId = setInterval(() => {
        console.log("Timer is running");
        
    }, 1000);
    return() =>{
        clearInterval(intervalId);
        console.log("Timer cleanup")

    }
    }, []);
  console.log("LifecycleDemo rendered , count:" , count);



  function handleIncrease(): void {
    setCount(prevCount => prevCount + 1);
  }

  return (
    <div>
      <h2>Lifecycle Demo</h2>
      <p>Count: {count}</p>
      <button onClick={handleIncrease}>Increase</button>
    </div>
  );
}

export default LifecycleDemo;
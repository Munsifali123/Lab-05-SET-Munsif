import { useState } from "react";

const Task5Spread = () => {
  const [numbers, setNumbers] = useState([1, 2, 3]);

  // copy the old array and add one number at the end
  const addNumber = () => setNumbers([...numbers, numbers.length + 1]);

  return (
    <section>
      <h3>Task 5: Spread Operator</h3>
      <p>Numbers: {numbers.join(", ")}</p>
      <button onClick={addNumber}>Add Number</button>
    </section>
  );
};

export default Task5Spread;

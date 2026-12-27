import { useState } from "react";

const Task4Ternary = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <section>
      <h3>Task 4: Ternary Operator</h3>
      <h2>{isLoggedIn ? "Welcome Back!" : "Please Log In"}</h2>
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Log Out" : "Log In"}
      </button>
    </section>
  );
};

export default Task4Ternary;

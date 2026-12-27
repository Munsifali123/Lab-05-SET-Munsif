const Task3Destructuring = () => {
  // object destructuring
  const user = { name: "Ali", age: 22 };
  const { name, age } = user;

  // array destructuring
  const colors = ["Red", "Green", "Blue"];
  const [first, second] = colors;

  return (
    <section>
      <h3>Task 3: Destructuring</h3>
      <p>Name: {name}, Age: {age}</p>
      <p>First color: {first}, Second color: {second}</p>
    </section>
  );
};

export default Task3Destructuring;

const title = "React ES6 Lab"; // const: cannot be reassigned

const Task2Variables = () => {
  let total = 0; // let: can be reassigned
  for (let i = 1; i <= 5; i++) {
    total += i;
  }

  return (
    <section>
      <h3>Task 2: let and const</h3>
      <p>Title (const): {title}</p>
      <p>Sum of 1 to 5 (let): {total}</p>
    </section>
  );
};

export default Task2Variables;

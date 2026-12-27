// Regular function (before):
// function Greeting() {
//   return <h2>Hello, React!</h2>;
// }

// Arrow function (after):
const Greeting = () => <h2>Hello, React!</h2>;

const Task1Arrow = () => (
  <section>
    <h3>Task 1: Arrow Functions</h3>
    <Greeting />
  </section>
);

export default Task1Arrow;

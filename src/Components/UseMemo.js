import {useState ,useMemo} from "react";

const UseMemo = () => {
  const [count, setData] = useState(1);
  const [item, setItem] = useState(20);

//   function appleTime() {
//     console.log("Hello");
//     return 100 * count;
//   }
  const newApple = useMemo(
    function appleTime() {
      console.log("Hello");
      return 100 * count;
    },[item])
    
  return (
    <div className="App">
      <h1>Hooks in React {count}</h1>
      {newApple}
      {/* {appleTime()} */}
      <button onClick={() => setData(count + 1)}>Update State</button>
      <button onClick={() => setItem(item * 10)}>Update Item</button>
    </div>
  );
};

export default UseMemo;

import { useEffect } from "react";
import { getExpenses } from "./api";

function App() {
  useEffect(() => {
    getExpenses().then((data) => console.log(data));
  }, []);

  return <h1>Expense Tracker Frontend Connected</h1>;
}

export default App;

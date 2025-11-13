import { useEffect, useState } from "react";
import { addExpense, deleteExpense, getExpenses } from "./api/api";
import AddExpenseForm from "./components/AddExpenseForm";
import ExpenseTable from "./components/ExpenseTable";
import LoginForm from "./components/LoginForm";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    if (token) {
      getExpenses().then(setExpenses);
    }
  }, [token]);

  const handleAdd = async (expense) => {
    const newExpense = await addExpense(expense);
    setExpenses([...expenses, newExpense]);
  };

  const handleDelete = async (id) => {
    await deleteExpense(id);
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  if (!token) {
    return <LoginForm onLogin={setToken} />;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Expense Tracker</h1>
      <AddExpenseForm onAdd={handleAdd} />
      <ExpenseTable expenses={expenses} onDelete={handleDelete} />
      <button
        onClick={() => {
          localStorage.removeItem("token");
          setToken(null);
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default App;

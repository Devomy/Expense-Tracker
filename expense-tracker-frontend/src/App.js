import { useEffect, useState } from "react";
import { addExpense, deleteExpense, getExpenses } from "./api";
import "./App.css";
import AddExpenseForm from "./components/AddExpenseForm";
import ExpenseTable from "./components/ExpenseTable";
import ReportView from "./components/ReportView";

function App() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    getExpenses().then(setExpenses);
  }, []);

  const handleAdd = async (expense) => {
    const newExpense = await addExpense(expense);
    setExpenses([...expenses, newExpense]);
  };

  const handleDelete = async (id) => {
    await deleteExpense(id);
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Expense Tracker</h1>
      <AddExpenseForm onAdd={handleAdd} />
      <ExpenseTable expenses={expenses} onDelete={handleDelete} />
      <ReportView />
    </div>
  );
}

export default App;

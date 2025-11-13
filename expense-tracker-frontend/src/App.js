import { useEffect, useState } from "react";
import {
  addExpense,
  deleteExpense,
  getByCategory,
  getExpenses,
  searchExpenses,
} from "./api";
import "./App.css";
import AddExpenseForm from "./components/AddExpenseForm";
import ExpenseTable from "./components/ExpenseTable";
import FilterBar from "./components/FilterBar";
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

  const handleSearch = async (keyword) => {
    const results = await searchExpenses(keyword);
    setExpenses(results);
  };

  const handleFilter = async (category) => {
    const results = await getByCategory(category);
    setExpenses(results);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Expense Tracker</h1>
      <FilterBar onSearch={handleSearch} onFilter={handleFilter} />
      <button onClick={() => getExpenses().then(setExpenses)}>Show All</button>
      <AddExpenseForm onAdd={handleAdd} />
      <ExpenseTable expenses={expenses} onDelete={handleDelete} />
      <ReportView />
    </div>
  );
}

export default App;

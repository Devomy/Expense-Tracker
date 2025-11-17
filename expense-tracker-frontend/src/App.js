import { useEffect, useState } from "react";
import {
  addExpense,
  deleteExpense,
  getByCategory,
  getExpenses,
  searchExpenses,
  updateExpense,
} from "./api/api";
import "./App.css";
import AddExpenseForm from "./components/AddExpenseForm";
import ExpenseTable from "./components/ExpenseTable";
import FilterBar from "./components/FilterBar";
import LoginForm from "./components/LoginForm";
import ReportView from "./components/ReportView";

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

  const handleUpdate = async (id, updatedExpense) => {
    const savedExpense = await updateExpense(id, updatedExpense);
    setExpenses(expenses.map((e) => (e.id === id ? savedExpense : e)));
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

  if (!token) {
    return <LoginForm onLogin={setToken} />;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Expense Tracker</h1>

      <AddExpenseForm onAdd={handleAdd} />
      <FilterBar onSearch={handleSearch} onFilter={handleFilter} />
      <ExpenseTable
        expenses={expenses}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
      />
      <ReportView />

      <button
        onClick={() => {
          localStorage.removeItem("token");
          setToken(null);
        }}
        style={{ marginTop: "20px" }}
      >
        Logout
      </button>
    </div>
  );
}

export default App;

import { useState } from "react";

function ExpenseTable({ expenses, onDelete, onUpdate }) {
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({});

  const handleEditClick = (expense) => {
    setEditingId(expense.id);
    setFormData({ ...expense });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    onUpdate(editingId, formData);
    setEditingId(null);
  };

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Amount</th>
          <th>Category</th>
          <th>Description</th>
          <th>Date</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((expense) => (
          <tr key={expense.id}>
            <td>{expense.id}</td>
            <td>
              {editingId === expense.id ? (
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                />
              ) : (
                `$${expense.amount.toFixed(2)}`
              )}
            </td>
            <td>
              {editingId === expense.id ? (
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                />
              ) : (
                expense.category
              )}
            </td>
            <td>
              {editingId === expense.id ? (
                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                />
              ) : (
                expense.description
              )}
            </td>
            <td>
              {editingId === expense.id ? (
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
              ) : (
                expense.date
              )}
            </td>
            <td>
              {editingId === expense.id ? (
                <>
                  <button onClick={handleSave}>Save</button>
                  <button onClick={() => setEditingId(null)}>Cancel</button>
                </>
              ) : (
                <>
                  <button onClick={() => handleEditClick(expense)}>Edit</button>
                  <button onClick={() => onDelete(expense.id)}>Delete</button>
                </>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ExpenseTable;

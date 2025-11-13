const API_BASE_URL = "http://localhost:8080/api/expenses";

export async function getExpenses() {
  const response = await fetch(API_BASE_URL);
  return response.json();
}

export async function addExpense(expense) {
  const response = await fetch(API_BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expense),
  });
  return response.json();
}

export async function deleteExpense(id) {
  await fetch(`${API_BASE_URL}/${id}`, { method: "DELETE" });
}

export async function getReport() {
  const response = await fetch(`${API_BASE_URL}/report`);
  return response.json();
}

export const searchExpenses = async (keyword) => {
  const res = await fetch(
    `http://localhost:8080/api/expenses/search?keyword=${keyword}`
  );
  return res.json();
};

export const getByCategory = async (category) => {
  const res = await fetch(
    `http://localhost:8080/api/expenses/category?category=${category}`
  );
  return res.json();
};

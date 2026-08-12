const BASE_URL = "https://jsonplaceholder.typicode.com";

async function request(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res.json();
}

export function getTodos(limit = 10) {
  return request(`${BASE_URL}/todos?_limit=${limit}`);
}

export function getTodo(id) {
  return request(`${BASE_URL}/todos/${id}`);
}

export function createTodo(title) {
  return request(`${BASE_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      completed: false,
      userId: 1,
    }),
  });
}

export function updateTodo(id, changes) {
  return request(`${BASE_URL}/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });
}

export function deleteTodo(id) {
  return request(`${BASE_URL}/todos/${id}`, {
    method: "DELETE",
  });
}

const BASE_URL = "http://localhost:4000/todos";
import { Todo, UpdateTodo } from "@/types";

export const getTodos = async () => {
  const res = await fetch(BASE_URL);
  const data = await res.json();

  return data;
};

export const createTodos = async (todo: Todo): Promise<Todo> => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(todo),
  });

  const data = await res.json();
  return data;
};

export const updateTodos = async (id: number): Promise<Todo> => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  const data = await res.json();

  return data;
};

export const deleteTodos = async (updateTodo: UpdateTodo): Promise<Todo> => {
  const res = await fetch(`${BASE_URL}/${updateTodo.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updateTodo.data),
  });
  const data = await res.json();

  return data;
};

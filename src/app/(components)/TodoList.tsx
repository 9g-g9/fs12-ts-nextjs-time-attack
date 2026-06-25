"use client";

import { useDeleteTodo, useUpdateTodo } from "@/hooks/mutations";
import { Todo, UpdateTodo } from "../../types";

const BASE_URL = "http://localhost:4000/todos";

const TodoList = ({ todos }: { todos: Todo[] }) => {
  const updateTodo = useUpdateTodo();
  const deleteTodo = useDeleteTodo();

  const handleDelete = (id: number) => {
    deleteTodo.mutate(id);
  };

  const handleDone = (id: number, done: boolean) => {
    updateTodo.mutate({
      id,
      data: { done: !done },
    });
  };

  return (
    <>
      {todos?.map((todo: Todo) => (
        <div
          className="flex flex-col items-center justify-center p-3 border border-black rounded-xs m-5"
          key={todo.id}
        >
          <div className="flex items-center justify-between w-100">
            <h2>할일: {todo.title}</h2>

            <button
              className="border border-black p-2"
              type="button"
              onClick={() => handleDone(todo.id, todo.done)}
            >
              {todo.done ? "완료" : "미완료"}
            </button>
          </div>

          <button
            className="border border-red-500 p-2"
            type="button"
            onClick={() => handleDelete(todo.id)}
          >
            삭제
          </button>
        </div>
      ))}
    </>
  );
};

export default TodoList;

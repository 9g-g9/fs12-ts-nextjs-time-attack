import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Todo } from "../../types";
import { useCreateTodo } from "@/hooks/mutations";

const TodoForm = () => {
  const [title, setTitle] = useState<string>("");
  const createTodo = useCreateTodo();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (title === "") {
      return;
    }

    const data: Todo = {
      id: Date.now(),
      title,
      done: false,
    };

    createTodo.mutate(data);
    setTitle("");
  };
  return (
    <>
      <form
        onSubmit={(e) => handleSubmit(e)}
        className="flex flex-col items-between w-full"
      >
        <div className="flex items-center justify-center">
          <label htmlFor="todo-title">할 일 입력</label>
          <input
            type="text"
            id="todo-title"
            placeholder="할일을 입력하세요."
            className="border border-black"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <button type="submit" className="border border-black rounded-xs">
          생성
        </button>
      </form>
    </>
  );
};

export default TodoForm;

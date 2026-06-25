"use client";

import TodoList from "./(components)/TodoList";
import TodoForm from "./(components)/TodoForm";
import { useTodos } from "@/hooks/queries";

const Home = () => {
  const { data: todos, isPending, isError } = useTodos();

  if (isPending) return <div>로딩 중 . . .</div>;

  if (isError) return <div>에러가 발생했습니다.</div>;

  return (
    <div className="w-150 mx-auto">
      <div className="my-5">
        <h1>Todos 생성</h1>
        <TodoForm />
      </div>

      <div className="my-5">
        <h1>Todos 조회</h1>

        <TodoList todos={todos ?? []} />
      </div>
    </div>
  );
};

export default Home;

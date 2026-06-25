export type Todo = {
  id: number;
  title: string;
  done: boolean;
};

export type UpdateTodo = {
  id: number;
  data: {
    done: boolean;
  };
};

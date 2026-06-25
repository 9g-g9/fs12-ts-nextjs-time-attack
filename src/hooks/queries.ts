import { useQuery } from "@tanstack/react-query";
import { Todo } from "@/types";
import { getTodos } from "@/apis/apis";

export const useTodos = () => {
  return useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: getTodos,
  });
};

import { useQuery } from "@tanstack/react-query";
import type { Question } from "./types/questions";

export const useRoomQuestions = (roomId: string) => {
  const { data, isLoading } = useQuery({
    queryKey: ["questions", roomId],
    queryFn: async ({ signal }) => {
      const response = await fetch(
        `http://localhost:8000/rooms/${roomId}/questions`,
        { signal }
      );

      const questions: Question[] = await response.json();

      return questions;
    },
  });

  const questions = data;

  return { isLoading, questions };
};

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  CreateQuestionRequest,
  CreateQuestionResponse,
  Question,
} from "./types/questions";
import type { Room } from "./types/rooms";

export const useCreateQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ roomId, question }: CreateQuestionRequest) => {
      const response = await fetch(
        `http://localhost:8000/rooms/${roomId}/questions`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question }),
        }
      );

      const createdRoom: CreateQuestionResponse = await response.json();

      return createdRoom;
    },
    onMutate: ({ roomId, question }) => {
      const newQuestionId = crypto.randomUUID();
      const newQuestion: Question = {
        id: newQuestionId,
        roomId,
        question,
        answer: null,
        createdAt: new Date().toISOString(),
        isGeneratingAnswer: true,
      };

      queryClient.setQueryData(
        ["questions", roomId],
        (data: Question[] | undefined = []) => [newQuestion, ...data]
      );

      queryClient.setQueryData(["rooms", roomId], (data: Room) => ({
        ...data,
        questionsCount: data.questionsCount + 1,
      }));

      return { newQuestionId };
    },
    onError: (_, { roomId }, context) => {
      if (context?.newQuestionId) {
        queryClient.setQueryData(
          ["questions", roomId],
          (data: Question[] | undefined = []) =>
            data.filter((question) => question.id !== context.newQuestionId)
        );

        queryClient.invalidateQueries({ queryKey: ["rooms", roomId] });
      }
    },
    onSuccess: (createdQuestion, { roomId }, context) => {
      queryClient.invalidateQueries({ queryKey: ["questions", roomId] });
      queryClient.invalidateQueries({ queryKey: ["rooms", roomId] });
      queryClient.setQueryData(
        ["questions", roomId],
        (data: Question[] | undefined = []) =>
          data.map((question) =>
            question.id === context.newQuestionId
              ? { ...question, ...createdQuestion, isGeneratingAnswer: false }
              : question
          )
      );
    },
  });
};

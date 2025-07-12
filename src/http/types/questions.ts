import type { Room } from "./rooms";

export type Question = {
  id: string;
  roomId: Room["id"];
  question: string;
  answer: string | null;
  createdAt: string;
  isGeneratingAnswer?: boolean;
};

export type CreateQuestionRequest = {
  roomId: Room["id"];
  question: string;
};

export type CreateQuestionResponse = Pick<
  Question,
  "id" | "roomId" | "question" | "answer" | "createdAt"
>;

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreateRoomRequest, CreateRoomResponse } from "./types/rooms";

export const useCreateRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateRoomRequest) => {
      const response = await fetch("http://localhost:8000/rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const createdRoom: CreateRoomResponse = await response.json();

      return createdRoom;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rooms"] });
    },
  });
};

import { useQuery } from "@tanstack/react-query";
import type { Room } from "./types/rooms";

export const useRoomById = (roomId: string | undefined) => {
  const { data, isLoading } = useQuery({
    queryKey: ["rooms", roomId],
    queryFn: async ({ signal }) => {
      const response = await fetch(`http://localhost:8000/rooms/${roomId}`, {
        signal,
      });

      const room: Room = await response.json();

      return room;
    },
    enabled: !!roomId,
  });

  return { isLoading, room: data };
};

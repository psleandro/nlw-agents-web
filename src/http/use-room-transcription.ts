import { useQuery } from "@tanstack/react-query";
import type { RoomTranscription } from "./types/rooms";

export const useRoomTranscription = (roomId: string | undefined) => {
  const { data, isLoading } = useQuery({
    queryKey: ["room-transcription", roomId],
    queryFn: async ({ signal }) => {
      const response = await fetch(
        `http://localhost:8000/rooms/${roomId}/transcription`,
        { signal }
      );

      const rooms: RoomTranscription = await response.json();

      return rooms;
    },
    staleTime: 60 * 60 * 1000,
    enabled: !!roomId,
  });

  return { isLoading, transcription: data?.transcription };
};

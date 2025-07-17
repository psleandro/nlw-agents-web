import { useQuery } from "@tanstack/react-query";
import type { Room } from "./types/rooms";

export const useRooms = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["rooms"],
    queryFn: async ({ signal }) => {
      const response = await fetch("http://localhost:8000/rooms", { signal });

      const rooms: Room[] = await response.json();

      return rooms;
    },
  });

  const rooms = data;

  return { isLoading, rooms };
};

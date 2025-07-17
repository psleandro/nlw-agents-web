export type Room = {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  questionsCount: number;
};

export type CreateRoomRequest = {
  name: string;
  description: string;
};

export type CreateRoomResponse = Pick<Room, "id" | "name" | "createdAt">;

export type RoomTranscription = {
  roomId: string;
  transcription: string;
};

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CreateRoomPage } from "./pages/create-room";
import { RecordRoomAudioPage } from "./pages/record-room-audio";
import { RoomDetailsPage } from "./pages/room";

const queryClient = new QueryClient();

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<CreateRoomPage />} index />
          <Route element={<RoomDetailsPage />} path="/rooms/:roomId" />
          <Route
            element={<RecordRoomAudioPage />}
            path="/rooms/:roomId/audio"
          />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

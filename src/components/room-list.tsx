import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Room } from "@/http/types/rooms";
import { useRooms } from "@/http/use-rooms";
import { formatToNow } from "@/lib/date";
import { ScrollArea } from "./ui/scroll-area";

const RoomListItem = ({ room }: { room: Room }) => (
  <Link
    className="flex items-center justify-between rounded-lg border p-3 hover:bg-accent/50"
    to={`/rooms/${room.id}`}
  >
    <div className="flex flex-1 flex-col gap-1">
      <h3 className="font-medium">{room.name}</h3>

      <div className="flex items-center gap-2">
        <Badge className="text-xs" variant="secondary">
          {formatToNow(room.createdAt)}
        </Badge>
        <Badge className="text-xs" variant="secondary">
          {room.questionsCount} pergunta(s)
        </Badge>
      </div>
    </div>

    <span className="flex items-center gap-1 text-sm">
      Entrar
      <ArrowRight className="size-3" />
    </span>
  </Link>
);

const RoomListing = () => {
  const { isLoading, rooms } = useRooms();

  return (
    <>
      {isLoading && (
        <p className="text-muted-foreground text-sm">Carregando salas...</p>
      )}
      {rooms?.map((room) => (
        <RoomListItem key={room.id} room={room} />
      ))}
    </>
  );
};

export const RoomList = () => (
  <Card>
    <CardHeader>
      <CardTitle>Salas recentes</CardTitle>
      <CardDescription>
        Acesso rápido para as salas criadas recentements
      </CardDescription>
    </CardHeader>
    <ScrollArea className="flex max-h-[440px] flex-col gap-3">
      <CardContent className="flex flex-col gap-3">
        <RoomListing />
      </CardContent>
    </ScrollArea>
  </Card>
);

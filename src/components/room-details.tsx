import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRoomById } from "@/http/use-room-by-id";
import { formatToNow } from "@/lib/date";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";

type RoomComponentProps = {
  roomId: string;
};

const RoomDetailsHeader = ({ roomId }: RoomComponentProps) => {
  const { isLoading, room } = useRoomById(roomId);

  return (
    <CardHeader>
      <CardTitle className="text-2xl">
        {isLoading ? <Skeleton className="h-8 w-1/2" /> : room?.name}
      </CardTitle>
      <CardDescription>
        {isLoading ? <Skeleton className="h-5 w-full" /> : room?.description}
      </CardDescription>
      <div className="mt-2 flex items-center gap-2">
        <Badge className="text-xs" variant="secondary">
          {isLoading ? (
            <Skeleton className="h-4 w-16" />
          ) : (
            room && formatToNow(room?.createdAt)
          )}
        </Badge>
        <Badge className="text-xs" variant="secondary">
          {isLoading ? (
            <Skeleton className="h-4 w-24" />
          ) : (
            `${room?.questionsCount} pergunta(s)`
          )}
        </Badge>
      </div>
    </CardHeader>
  );
};

export const RoomDetails = ({ roomId }: RoomComponentProps) => (
  <Card>
    <RoomDetailsHeader roomId={roomId} />
  </Card>
);

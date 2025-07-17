import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRoomById } from "@/http/use-room-by-id";
import { useRoomTranscription } from "@/http/use-room-transcription";
import { formatToNow } from "@/lib/date";
import { RecordRoomAudio } from "./record-room-audio";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Skeleton } from "./ui/skeleton";

type RoomComponentProps = {
  roomId: string;
};

const RoomDetailsHeader = ({ roomId }: RoomComponentProps) => {
  const { isLoading, room } = useRoomById(roomId);

  return (
    <CardHeader>
      <CardTitle className="flex flex-col-reverse gap-x-2 gap-y-4 text-2xl md:flex-row md:justify-between">
        {isLoading ? <Skeleton className="h-8 w-1/2" /> : room?.name}

        <RecordRoomAudio roomId={roomId} />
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
const RoomTranscriptions = ({ roomId }: RoomComponentProps) => {
  const { isLoading, transcription } = useRoomTranscription(roomId);

  return isLoading ? (
    <Skeleton className="h-6 w-full" />
  ) : (
    <p className="whitespace-pre-line text-muted-foreground text-sm leading-relaxed">
      {transcription}
    </p>
  );
};

export const RoomDetails = ({ roomId }: RoomComponentProps) => (
  <Card>
    <RoomDetailsHeader roomId={roomId} />
    <CardContent className="flex flex-col gap-3">
      <h3 className="font-semibold">Conteúdo da sala</h3>
      <ScrollArea className="-mx-4 flex max-h-96 flex-col gap-3 px-4">
        <RoomTranscriptions roomId={roomId} />
      </ScrollArea>
    </CardContent>
  </Card>
);

import { Pause, Radio } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const isRecordingSupported =
  !!navigator.mediaDevices &&
  typeof navigator.mediaDevices.getUserMedia === "function" &&
  typeof window.MediaRecorder === "function";

type RoomParams = {
  roomId: string;
};

export const RecordAudio = ({ roomId }: RoomParams) => {
  const [isRecording, setIsRecording] = useState(false);
  const recorder = useRef<MediaRecorder | null>(null);
  const intervalRef = useRef<NodeJS.Timeout>(null);

  const uploadAudio = async (audio: Blob) => {
    const formData = new FormData();

    formData.append("file", audio, "audio.webm");

    await fetch(`http://localhost:8000/rooms/${roomId}/audio`, {
      method: "POST",
      body: formData,
    });
  };

  const createRecorderAudio = (audio: MediaStream) => {
    recorder.current = new MediaRecorder(audio, {
      mimeType: "audio/webm",
      audioBitsPerSecond: 64_100,
    });

    recorder.current.ondataavailable = (event) => {
      if (event.data.size > 0) {
        uploadAudio(event.data);
      }
    };

    recorder.current.onstart = () => {
      setIsRecording(true);
    };

    recorder.current.onstop = () => {
      setIsRecording(false);
    };

    recorder.current.start();
  };

  const startRecording = async () => {
    try {
      const audio = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44_100,
        },
      });

      createRecorderAudio(audio);

      intervalRef.current = setInterval(() => {
        recorder.current?.stop();

        createRecorderAudio(audio);
      }, 5000);
    } catch (_error) {
      alert("Não foi possível iniciar a gravação!");
    }
  };

  const stopRecording = () => {
    if (recorder.current && recorder.current.state !== "inactive") {
      recorder.current.stop();
    }

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  return (
    <Button onClick={isRecording ? stopRecording : startRecording}>
      {isRecording ? (
        <>
          <Pause className="size-4" />
          Pausar áudio
        </>
      ) : (
        <>
          <Radio className="size-4" />
          Gravar áudio
        </>
      )}
    </Button>
  );
};

export const RecordRoomAudio = (props: RoomParams) =>
  isRecordingSupported ? (
    <RecordAudio {...props} />
  ) : (
    <Button disabled>Gravar áudio</Button>
  );

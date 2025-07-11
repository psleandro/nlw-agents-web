import { Navigate, useParams } from "react-router-dom";

type RoomParams = {
  roomId: string;
};

const RoomDetailsPage = () => {
  const params = useParams<RoomParams>();

  if (!params.roomId) {
    return <Navigate replace to="/" />;
  }

  return params.roomId;
};

export { RoomDetailsPage };

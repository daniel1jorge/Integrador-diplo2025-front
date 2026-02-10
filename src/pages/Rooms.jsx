
import { useEffect, useState } from "react";
import { getAllRooms } from "../api/roomApi";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    getAllRooms().then(res => setRooms(res.data));
  }, []);

  return (
    <div>
      <h2>Rooms</h2>
      {rooms.map(r => (
        <div key={r.id}>
          {r.roomType} - ${r.roomPrice}
        </div>
      ))}
    </div>
  );
}
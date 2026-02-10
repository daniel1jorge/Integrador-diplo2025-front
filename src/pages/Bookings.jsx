
import { useEffect, useState } from "react";
import { getAllBookings } from "../api/bookingApi";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    getAllBookings().then(res => setBookings(res.data));
  }, []);

  return (
    <div>
      <h2>Bookings</h2>
      {bookings.map(b => (
        <div key={b.id}>
          {b.roomType} - ${b.roomPrice}
        </div>
      ))}
    </div>
  );
}
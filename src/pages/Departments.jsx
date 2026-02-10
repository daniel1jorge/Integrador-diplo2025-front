
import { useEffect, useState } from "react";
import { getDepartments } from "../api/departmentApi";

export default function Departments() {
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    getDepartments().then(res => setDepartments(res.data));
  }, []);

  return (
    <div className="list-container">
      <h2>Hoteles</h2>
      <div className="lists-grid">
  {departments.map(hotel => (
    <div className="hotel-card" key={hotel.id}>
      <strong>{hotel.name}</strong>
      <p>{hotel.city}, {hotel.country}</p>
      <p>📞 {hotel.phone}</p>
    </div>
  ))}
</div>
    </div>
  );
}
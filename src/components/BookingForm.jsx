import { useMemo, useState } from "react";

export default function BookingForm({ packageItem, baseAmount }) {
  const [name, setName] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [date, setDate] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const total = useMemo(() => baseAmount * travelers, [baseAmount, travelers]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setConfirmed(true);
  };

  return (
    <>
      <form className="booking-form glass" onSubmit={handleSubmit}>
        <label>Traveler Name<input value={name} onChange={(event) => setName(event.target.value)} required placeholder="Enter full name" /></label>
        <label>Travel Date<input type="date" value={date} onChange={(event) => setDate(event.target.value)} required /></label>
        <label>Number of Travelers<input type="number" min="1" max="12" value={travelers} onChange={(event) => setTravelers(Number(event.target.value))} required /></label>
        <div className="total-box"><span>Estimated trip total</span><strong>${total.toLocaleString()}</strong></div>
        <button className="btn primary wide" type="submit">Request Booking</button>
      </form>
      {confirmed && (
        <div className="modal-backdrop">
          <div className="confirmation glass">
            <h2>Request Received</h2>
            <p>{name}, your {packageItem ? packageItem.title : "GoTrip"} trip request for {date} is ready for review.</p>
            <strong>${total.toLocaleString()}</strong>
            <button className="btn primary" onClick={() => setConfirmed(false)}>Done</button>
          </div>
        </div>
      )}
    </>
  );
}

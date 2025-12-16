import { useState } from "react";

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  // paste your config here
  apiKey: "AIzaSyCoC6gopOPAYcLm2zvHoVxC6dBE2_qC3nY",
  authDomain: "kdr-psi-beta-rush.firebaseapp.com",
  projectId: "kdr-psi-beta-rush",
  storageBucket: "kdr-psi-beta-rush.firebasestorage.app",
  messagingSenderId: "920646795662",
  appId: "1:920646795662:web:936de043bffa081736e4df"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);


export default function App() {
  const [events, setEvents] = useState([]);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");

  const addEvent = () => {
    if (!name || !date || !location) return;

    setEvents([
      ...events,
      {
        id: Date.now(),
        name,
        date,
        location
      }
    ]);

    setName("");
    setDate("");
    setLocation("");
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Kappa Delta Rho</h1>
      <h2>Psi Beta Chapter — East Stroudsburg University</h2>
      <h3>Spring Rush 2026</h3>

      <input
        placeholder="Event name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <br /><br />

      <button onClick={addEvent}>Add Event</button>

      <hr />

      {events.map((event) => {
        const qrData = encodeURIComponent(
          JSON.stringify({
            fraternity: "Kappa Delta Rho",
            chapter: "Psi Beta",
            university: "East Stroudsburg University",
            rush: "Spring 2026",
            event
          })
        );

        const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${qrData}`;

        return (
          <div key={event.id} style={{ marginBottom: 30 }}>
            <h4>{event.name}</h4>
            <p>{event.date} — {event.location}</p>
            <img src={qrUrl} alt="QR Code" />
          </div>
        );
      })}
    </div>
  );
}

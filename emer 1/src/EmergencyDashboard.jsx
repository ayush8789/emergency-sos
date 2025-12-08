import React, { useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, query, orderBy, onSnapshot } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDahIyEpwc2U8m4ho6D57jhHZ-MSCpX1zk",
  authDomain: "emergency-sos-9a846.firebaseapp.com",
  projectId: "emergency-sos-9a846",
  storageBucket: "emergency-sos-9a846.firebasestorage.app",
  messagingSenderId: "175265707385",
  appId: "1:175265707385:web:f575cf1ef9ed3447cfaba8",
  measurementId: "G-BNJ7V9RMLY"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default function EmergencyDashboard() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "sos_alerts"), orderBy("timestamp","desc"));
    const unsubscribe = onSnapshot(q, snapshot => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setAlerts(data);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div style={{ fontFamily:"Arial", padding:"20px" }}>
      <h1>📡 Recent SOS Alerts</h1>
      {alerts.length===0 && <p>No alerts yet.</p>}
      {alerts.map(alert=>(
        <div key={alert.id} style={{ marginBottom:"20px", padding:"10px", border:"1px solid #ccc", borderRadius:"8px" }}>
          <p><strong>Message:</strong> {alert.message}</p>
          <p><strong>Latitude:</strong> {alert.location.latitude}</p>
          <p><strong>Longitude:</strong> {alert.location.longitude}</p>
          <p><strong>Time:</strong> {alert.timestamp.toDate().toLocaleString()}</p>
          <a href={`https://www.google.com/maps?q=${alert.location.latitude},${alert.location.longitude}`} target="_blank" rel="noopener noreferrer">View on Map</a>
        </div>
      ))}
    </div>
  );
}

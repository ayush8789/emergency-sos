import React, { useState } from "react";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

// ✅ Firebase config (your own project config)
const firebaseConfig = {
  apiKey: "AIzaSyDahIyEpwc2U8m4ho6D57jhHZ-MSCpX1zk",
  authDomain: "emergency-sos-9a846.firebaseapp.com",
  projectId: "emergency-sos-9a846",
  storageBucket: "emergency-sos-9a846.firebasestorage.app",
  messagingSenderId: "175265707385",
  appId: "1:175265707385:web:f575cf1ef9ed3447cfaba8",
  measurementId: "G-BNJ7V9RMLY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default function EmergencySOS() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const sendSOS = async () => {
    setStatus("⏳ Sending SOS...");
    try {
      const location = await getUserLocation();
      await addDoc(collection(db, "sos_alerts"), {
        message: message || "Emergency! Need help immediately!",
        location,
        timestamp: new Date()
      });
      setStatus("✅ SOS alert sent successfully!");
    } catch (error) {
      console.error("Error sending SOS:", error);
      setStatus(`❌ Failed to send SOS: ${error}`);
    }
  };

  const getUserLocation = async () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) reject("Geolocation not supported");
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
        (err) => reject(err.message)
      );
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100vh", backgroundColor: "#ffeded", fontFamily: "Arial" }}>
      <h1>🚨 Emergency SOS</h1>
      <textarea
        placeholder="Type your message (optional)"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{ width: "300px", height: "100px", padding: "10px", marginBottom: "20px" }}
      />
      <button
        onClick={sendSOS}
        style={{ backgroundColor: "red", color: "white", fontSize: "18px", padding: "10px 30px", border: "none", borderRadius: "8px", cursor: "pointer" }}
      >
        Send SOS
      </button>
      {status && <p style={{ marginTop: "20px" }}>{status}</p>}
    </div>
  );
}

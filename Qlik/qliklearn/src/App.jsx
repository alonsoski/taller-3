import { useState } from 'react';
import { auth, reports, tempContents } from "https://cdn.jsdelivr.net/npm/@qlik/api@1/index.min.js";
import fileSaver from 'https://cdn.jsdelivr.net/npm/file-saver@2.0.5/+esm';
import './App.css';

function crearApp() {
  fetch("http://localhost:5000/crear_app", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre: "App Generada desde React" })
  })
    .then(res => res.json())
    .then(data => {
      console.log("App creada:", data);
      alert("App creada con ID: " + data.id);
    })
    .catch(err => console.error("Error creando app:", err));
}
function test() {
  fetch("http://localhost:5000/test", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  })
    .then(res => res.json())
    .then(data => {
      console.log("App creada:", data);
      alert("App creada con ID: " + data.id);
    })
    .catch(err => console.error("Error creando app:", err));
}
function App() {
  const tenant = "zgijfvpbdwqe1ug";
  const appId = "ff8b6d6f-b8df-44b2-a7de-f020f2fc9764";
  const objId1 = "ZRpKP";
  const objId = "VxrBVZ";
  return (
    <div>
      <button
        onClick={crearApp}
        style={{
          padding: "10px 20px",
          marginBottom: "20px",
          cursor: "pointer"
        }}
      >
        Crear nueva App en Qlik
      </button>

      <div style={{ width: "1200px", height: "600px" }}>
        <qlik-embed
          ui="analytics/chart"
          app-id={appId}
          object-id={objId}
        ></qlik-embed>
      </div>
    </div>
  );
}

export default App;

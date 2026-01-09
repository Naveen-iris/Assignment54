import React, { useState } from 'react';

export default function SpeedCheck() {
  const [speed, setSpeed] = useState("");

  let warning = "";
  if (speed === "") warning = "Waiting for speed...";
  else if (speed > 80) warning = "Over Speeding";
  else if (speed >= 40 && speed <= 80) warning = "Normal Speed";
  else warning = "Too Slow";

  return (
    <div>
      <h2>5. Speed Monitor</h2>
      <input 
        type="number" 
        placeholder="Enter speed..." 
        onChange={(e) => setSpeed(e.target.value)} 
      />
      <p>Driver Status: <b>{warning}</b></p>
    </div>
  );
}

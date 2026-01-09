import React, { useState } from 'react';

export default function TempCheck() {
  const [temp, setTemp] = useState("");

  let status = "";
  if (temp === "") status = "Enter Temperature";
  else if (temp > 40) status = "High Fever";
  else if (temp >= 30 && temp <= 40) status = "Normal";
  else status = "Low Temperature";

  return (
    <div>
      <h2>3. Temperature Checker</h2>
      <input 
        type="number" 
        placeholder="Enter temp..." 
        onChange={(e) => setTemp(e.target.value)} 
      />
      <p>Result: <b>{status}</b></p>
    </div>
  );
}
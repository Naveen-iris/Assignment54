import React, { useState } from 'react';

export default function AgeCheck() {
  const [age, setAge] = useState("");

  let category = "";
  if (age === "") category = "Please enter age";
  else if (age < 13) category = "Child";
  else if (age >= 13 && age <= 19) category = "Teenager";
  else category = "Adult";

  return (
    <div>
      <h2>4. Age Categorizer</h2>
      <input 
        type="number" 
        placeholder="Enter age..." 
        onChange={(e) => setAge(e.target.value)} 
      />
      <h3>You are a: {category}</h3>
    </div>
  );
}
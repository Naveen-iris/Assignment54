import React, { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  let message = "";
  if (count === 0) {
    message = "Please Wait";
  } else if (count % 2 === 0) {
    message = "Patient go to Room 3";
  } else {
    message = "Patient go to Room 4";
  }

  return (
    <div>
      <h2>2. Patient Counter</h2>
      <h3>Current Number: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Next Patient</button>
      <p><strong>Status: {message}</strong></p>
    </div>
  );
}
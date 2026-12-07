import { useState } from "react";

export default function App() {
  // TODO: Implement star rating
  const[pos, setPos] = useState(0);
  const handlePos  = (star) => {
  setPos(star);
  }
  

  return (
    <div style={{ textAlign: 'center', padding: 40 }}>
      <h1>Star Rating</h1>
      <div style={{ fontSize: 32 }}>
        {[1, 2, 3, 4, 5].map(star => (
          <span key={star} style={{ cursor: 'pointer' }} onClick={() => handlePos(star)}>
          {star <= pos ? "⭐️" : "✩"}
          </span>
        ))}
      </div>
      
      <p>Rating: {pos}/5</p>
    </div>
  );
}

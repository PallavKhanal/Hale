import React, { useEffect, useState } from 'react';
import "../CSS/Timer.css"

const Timer = () => {
  const [start, setStart] = useState(false);
  const [time, setTime] = useState(0); // time in seconds

  useEffect(() => {
    let interval = null;

    if (start) {
      interval = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    }

    return () => {
      clearInterval(interval);
    };
  }, [start]);

  // Convert seconds -> hh:mm:ss
  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    // Pad with zeros so 5 → 05
    const pad = (num) => String(num).padStart(2, '0');

    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };

  return (
    <div className='timer-container'>
      <div className="timer-text">Spent Time : {formatTime(time)}</div>
      <div className='timer-buttons'>
        <button className='timer-button' onClick={() => setStart(true)}>Start</button>
        <button className='timer-button' onClick={() => setStart(false)}>Pause</button>
        <button className='timer-button' onClick={() => { setTime(0); setStart(false); }}>Reset</button>
      </div>
    </div>
  );
};

export default Timer;

import React, { useEffect, useState } from 'react';
import './Timer.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Timer = () => {
  const [timer, setTimer] = useState('');
  const [status, setStatus] = useState('No timer set');
  const [isRun,setRun]=useState(false)

  useEffect(() => {
     if (!isRun) return

    const interval = setInterval(() => {
      const currTime = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
      if (currTime === timer) {
        toast.success(`${timer} is reached`);
        setStatus(`⚠️ Timer reached at ${timer}`);
        setRun(false)
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [timer,isRun]);

  const handleTimer = () => {
    if (!timer) {
      alert('Set timer first');
      return
    } else {
      setStatus(`🟢 Timer set for ${timer}`);
      setRun(true)
    }
  };

  return (
    
    <div className="main-container">
      <div className="content">
        <h4>Set Timer</h4>
        <input
          type="time"
          value={timer}
         disabled={isRun}
          onChange={(e) => setTimer(e.target.value)}
          className="timer-input"
        />
        <button onClick={handleTimer} className="timer-button">
          Set
        </button>
        <p className="status-text">{status}</p>
         <ToastContainer 
      position="top-right" 
      autoClose={3000} 
      hideProgressBar={false} 
      newestOnTop={false} 
      closeOnClick 
      rtl={false} 
      pauseOnFocusLoss 
      draggable 
      pauseOnHover 
    />
      </div>
    </div>
  );
};

export default Timer;

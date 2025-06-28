import { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import PropTypes from 'prop-types';

// Create the context
export const TrackingContext = createContext();

// Context Provider component
export const TrackingContextProvider = ({ children }) => {
  const [sessionId, setSessionId] = useState('');
  const [mouseClicks, setMouseClicks] = useState(0);
  const [keyboardPresses, setKeyboardPresses] = useState(0);
  const [idleTime, setIdleTime] = useState(0);

  useEffect(() => {
    const id = uuidv4();
    setSessionId(id);

    // ✅ Create session in backend
    const createSession = async () => {
      try {
        await fetch("http://localhost:8000/sessions/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ session_id: id }),
        });
        console.log("✅ Session created:", id);
      } catch (error) {
        console.error("❌ Failed to register session:", error);
      }
    };

    createSession();

    // Event listeners for activity
    const handleClick = () => setMouseClicks(prev => prev + 1);
    const handleKeyPress = () => setKeyboardPresses(prev => prev + 1);

    window.addEventListener('click', handleClick);
    window.addEventListener('keydown', handleKeyPress);

    // Idle tracking
    let idleSeconds = 0;
    let idleInterval;
    const resetIdle = () => { idleSeconds = 0; };

    const startIdleTimer = () => {
      idleInterval = setInterval(() => {
        idleSeconds++;
        setIdleTime(idleSeconds);
      }, 1000);
    };

    const stopIdleTimer = () => clearInterval(idleInterval);

    const activityHandler = () => resetIdle();

    window.addEventListener('mousemove', activityHandler);
    window.addEventListener('keydown', activityHandler);
    startIdleTimer();

    return () => {
      window.removeEventListener('click', handleClick);
      window.removeEventListener('keydown', handleKeyPress);
      window.removeEventListener('mousemove', activityHandler);
      stopIdleTimer();
    };
  }, []);

  return (
    <TrackingContext.Provider
      value={{
        sessionId,
        mouseClicks,
        keyPresses: keyboardPresses, // ✅ Renamed for compatibility with Checkout.jsx
        idleTime,
      }}
    >
      {children}
    </TrackingContext.Provider>
  );
};

// Prop type validation
TrackingContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

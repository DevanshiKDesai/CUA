// File: src/context/TrackingContext.js

import React, { createContext, useState, useEffect, useCallback, useRef } from 'react';
import PropTypes from 'prop-types';
import { createSession } from '../api/sessionApi'; // Import the new session API function

// Create the TrackingContext
export const TrackingContext = createContext({
  userId: null,
  sessionId: null,
  // Behavioral Metrics
  mouseClicks: 0,
  mouseMoves: 0,
  keyCounts: { ArrowUp: 0, ArrowDown: 0, ArrowLeft: 0, ArrowRight: 0 },
  scrollCounts: { up: 0, down: 0 },
  idleEvents: 0,
  // Method to get current metrics
  getBehavioralMetrics: () => ({}),
});

// Constants for idle detection (from UserActivityTracker)
const IDLE_TIMEOUT_MS = 30000; // 30 seconds

// Context Provider component
export const TrackingContextProvider = ({ children, initialUserId }) => {
  const [userId, setUserId] = useState(initialUserId); // Will be set by App.jsx
  const [sessionId, setSessionId] = useState(null); // Initialize as null

  // Behavioral Metrics State (consolidated from UserActivityTracker)
  const [mouseClicks, setMouseClicks] = useState(0);
  const [mouseMoves, setMouseMoves] = useState(0);
  const [keyCounts, setKeyCounts] = useState({
    ArrowUp: 0, ArrowDown: 0, ArrowLeft: 0, ArrowRight: 0,
  });
  const [scrollCounts, setScrollCounts] = useState({
    up: 0, down: 0,
  });
  const [idleEvents, setIdleEvents] = useState(0);

  const idleTimer = useRef(null);
  const lastScrollTop = useRef(window.scrollY);
  const startTimeRef = useRef(performance.now()); // To track total session time

  // Reset idle timer (from UserActivityTracker)
  const resetIdleTimer = useCallback(() => {
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => {
      setIdleEvents(prev => prev + 1);
    }, IDLE_TIMEOUT_MS);
  }, []); // No dependencies, so this function reference is stable

  // Event Handlers (consolidated from UserActivityTracker)
  const handleClick = useCallback(() => {
    setMouseClicks(prev => prev + 1);
    resetIdleTimer();
  }, [resetIdleTimer]);

  const handleMouseMove = useCallback(() => {
    setMouseMoves(prev => prev + 1);
    resetIdleTimer();
  }, [resetIdleTimer]);

  const handleKeyDown = useCallback((e) => {
    // Use functional update for setKeyCounts to avoid 'keyCounts' in useCallback dependency
    setKeyCounts(prev => {
      if (Object.prototype.hasOwnProperty.call(prev, e.key)) {
        return {
          ...prev,
          [e.key]: prev[e.key] + 1,
        };
      }
      return prev; // Return previous state if key not tracked
    });
    resetIdleTimer();
  }, [resetIdleTimer]); // Only resetIdleTimer as dependency, which is stable

  const handleScroll = useCallback(() => {
    const currentScrollTop = window.scrollY;
    const direction = currentScrollTop > lastScrollTop.current ? "down" : "up";
    lastScrollTop.current = currentScrollTop;

    setScrollCounts(prev => ({
      ...prev,
      [direction]: prev[direction] + 1,
    }));
    resetIdleTimer();
  }, [resetIdleTimer]);

  // Effect for creating session (runs ONLY once when userId becomes available and sessionId is null)
  useEffect(() => {
    // If initialUserId changes (e.g., App.jsx sets it) AND we don't have a sessionId yet
    if (userId && !sessionId) { 
      const createBackendSession = async () => {
        try {
          console.log(`Attempting to create session for user ID: ${userId}`);
          // Correctly send user_id as per the backend /sessions/ endpoint
          const session = await createSession({ user_id: userId }); 
          setSessionId(session.session_id);
          console.log("✅ Session created in backend:", session.session_id);
        } catch (error) {
          console.error("❌ Failed to register session in backend:", error);
          // Handle error, e.g., show a message to the user
        }
      };
      createBackendSession();
    }
  }, [userId, sessionId]); // Dependencies: userId (when it first becomes non-null), sessionId (to prevent re-running)

  // Effect for setting up and cleaning up event listeners (runs once when handlers are stable AND sessionId is available)
  useEffect(() => {
    // Attach listeners only if sessionId is available (meaning session was created)
    if (sessionId) {
      window.addEventListener("click", handleClick);
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("scroll", handleScroll);

      // Start the initial idle timer
      resetIdleTimer();

      // Cleanup function
      return () => {
        window.removeEventListener("click", handleClick);
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("scroll", handleScroll);
        clearTimeout(idleTimer.current); // Clear idle timer on unmount
      };
    }
  }, [sessionId, handleClick, handleMouseMove, handleKeyDown, handleScroll, resetIdleTimer]); // Dependencies are stable callbacks and sessionId

  // Method to get all current behavioral metrics (exposed via context)
  const getBehavioralMetrics = useCallback(() => {
    const totalSessionTime = Math.floor((performance.now() - startTimeRef.current) / 1000);
    return {
      keystroke_count: keyCounts.ArrowUp + keyCounts.ArrowDown + keyCounts.ArrowLeft + keyCounts.ArrowRight,
      arrow_key_count: keyCounts.ArrowUp + keyCounts.ArrowDown + keyCounts.ArrowLeft + keyCounts.ArrowRight, // As per your backend schema
      mouse_click_count: mouseClicks,
      mouse_move_count: mouseMoves,
      scroll_up_count: scrollCounts.up,
      scroll_down_count: scrollCounts.down,
      idle_count: idleEvents,
      total_session_time: totalSessionTime,
    };
  }, [mouseClicks, mouseMoves, keyCounts, scrollCounts, idleEvents]);

  const contextValue = {
    userId,
    sessionId,
    // Expose raw states for debug UI in UserActivityTracker
    mouseClicks,
    mouseMoves,
    keyCounts,
    scrollCounts,
    idleEvents,
    getBehavioralMetrics, // Expose the getter function
  };

  return (
    <TrackingContext.Provider value={contextValue}>
      {children}
    </TrackingContext.Provider>
  );
};

// Prop type validation
TrackingContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
  initialUserId: PropTypes.number, // Expect userId as a prop
};

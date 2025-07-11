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

// Constants for idle detection
const IDLE_TIMEOUT_MS = 30000; // 30 seconds

// Context Provider component
export const TrackingContextProvider = ({ children, initialUserId, authenticatedUser }) => {
  // userId state will dynamically change based on authenticatedUser.
  // Initialize with initialUserId, and let the useEffect update it if authenticatedUser is present.
  const [userId, setUserId] = useState(initialUserId); 
  const [sessionId, setSessionId] = useState(null); 

  // Behavioral Metrics State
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

  // Reset idle timer
  const resetIdleTimer = useCallback(() => {
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => {
      setIdleEvents(prev => prev + 1);
    }, IDLE_TIMEOUT_MS);
  }, []);

  // Event Handlers
  const handleClick = useCallback(() => {
    setMouseClicks(prev => prev + 1);
    resetIdleTimer();
  }, [resetIdleTimer]);

  const handleMouseMove = useCallback(() => {
    setMouseMoves(prev => prev + 1);
    resetIdleTimer();
  }, [resetIdleTimer]);

  const handleKeyDown = useCallback((e) => {
    setKeyCounts(prev => {
      if (Object.prototype.hasOwnProperty.call(prev, e.key)) {
        return {
          ...prev,
          [e.key]: prev[e.key] + 1,
        };
      }
      return prev;
    });
    resetIdleTimer();
  }, [resetIdleTimer]);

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

  // CRUCIAL CHANGE: useEffect to update userId whenever authenticatedUser or initialUserId changes
  useEffect(() => {
    console.log("TrackingContext: userId update effect triggered.");
    console.log("TrackingContext: authenticatedUser prop:", authenticatedUser);
    console.log("TrackingContext: initialUserId prop:", initialUserId);

    if (authenticatedUser && authenticatedUser.user_id) {
      // If a user is authenticated, use their actual user_id for tracking
      setUserId(authenticatedUser.user_id);
      console.log("TrackingContext: Updated userId state to authenticated user's ID:", authenticatedUser.user_id);
    } else {
      // If no user is authenticated, use the initial S.I.F.E.R. user ID
      setUserId(initialUserId);
      console.log("TrackingContext: Reverted userId state to initial S.I.F.E.R. ID:", initialUserId);
    }
  }, [authenticatedUser, initialUserId]); // Re-run when authenticatedUser or initialUserId changes

  // Effect for creating session (runs ONLY once when userId becomes available and sessionId is null)
  useEffect(() => {
    if (userId && !sessionId) { 
      const createBackendSession = async () => {
        try {
          console.log(`TrackingContext: Attempting to create session for user ID: ${userId}`);
          const session = await createSession({ user_id: userId }); 
          setSessionId(session.session_id);
          console.log("✅ TrackingContext: Session created in backend:", session.session_id);
        } catch (error) {
          console.error("❌ TrackingContext: Failed to register session in backend:", error);
        }
      };
      createBackendSession();
    } else if (userId && sessionId) {
        console.log(`TrackingContext: Session already exists for userId ${userId}, sessionId ${sessionId}. Not creating new session.`);
    } else if (!userId) {
        console.log("TrackingContext: userId is not available yet for session creation.");
    }
  }, [userId, sessionId]); // Depend on userId (which now updates from authenticatedUser)

  // Effect for setting up and cleaning up event listeners
  useEffect(() => {
    if (sessionId) {
      console.log("TrackingContext: Setting up event listeners for session:", sessionId);
      window.addEventListener("click", handleClick);
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("scroll", handleScroll);

      resetIdleTimer();

      return () => {
        console.log("TrackingContext: Cleaning up event listeners for session:", sessionId);
        window.removeEventListener("click", handleClick);
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("scroll", handleScroll);
        clearTimeout(idleTimer.current);
      };
    }
  }, [sessionId, handleClick, handleMouseMove, handleKeyDown, handleScroll, resetIdleTimer]);

  // Method to get all current behavioral metrics (exposed via context)
  const getBehavioralMetrics = useCallback(() => {
    const totalSessionTime = Math.floor((performance.now() - startTimeRef.current) / 1000);
    return {
      keystroke_count: keyCounts.ArrowUp + keyCounts.ArrowDown + keyCounts.ArrowLeft + keyCounts.ArrowRight,
      arrow_key_count: keyCounts.ArrowUp + keyCounts.ArrowDown + keyCounts.ArrowLeft + keyCounts.ArrowRight,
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
    mouseClicks,
    mouseMoves,
    keyCounts,
    scrollCounts,
    idleEvents,
    getBehavioralMetrics,
  };

  console.log("TrackingContext: Current context value - userId:", userId, "sessionId:", sessionId);
  return (
    <TrackingContext.Provider value={contextValue}>
      {children}
    </TrackingContext.Provider>
  );
};

TrackingContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
  initialUserId: PropTypes.number,
  authenticatedUser: PropTypes.object, // New prop type for authenticated user object
};

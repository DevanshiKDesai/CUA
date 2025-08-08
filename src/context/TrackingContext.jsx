// fixing sessions mounting and attatchment
// File: src/context/TrackingContext.js

import React, { createContext, useState, useEffect, useCallback, useRef } from 'react';
import PropTypes from 'prop-types';
import { createSession } from '../api/sessionApi';

export const TrackingContext = createContext({
  userId: null,
  sessionId: null,
  mouseClicks: 0,
  mouseMoves: 0,
  keyCounts: { ArrowUp: 0, ArrowDown: 0, ArrowLeft: 0, ArrowRight: 0 },
  scrollCounts: { up: 0, down: 0 },
  idleEvents: 0,
  getBehavioralMetrics: () => ({}),
});

const IDLE_TIMEOUT_MS = 30000; // 30 seconds

export const TrackingContextProvider = ({ children, authenticatedUser }) => {
  const [userId, setUserId] = useState(null);
  const [sessionId, setSessionId] = useState(null);

  const [mouseClicks, setMouseClicks] = useState(0);
  const [mouseMoves, setMouseMoves] = useState(0);
  const [keyCounts, setKeyCounts] = useState({
    ArrowUp: 0, ArrowDown: 0, ArrowLeft: 0, ArrowRight: 0,
  });
  const [scrollCounts, setScrollCounts] = useState({ up: 0, down: 0 });
  const [idleEvents, setIdleEvents] = useState(0);

  const idleTimer = useRef(null);
  const lastScrollTop = useRef(window.scrollY);
  const startTimeRef = useRef(performance.now());

  const resetIdleTimer = useCallback(() => {
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => {
      setIdleEvents(prev => prev + 1);
    }, IDLE_TIMEOUT_MS);
  }, []);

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
        return { ...prev, [e.key]: prev[e.key] + 1 };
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

  // ✅ Only set userId when an authenticated user is available
  useEffect(() => {
    console.log("TrackingContext: authenticatedUser prop:", authenticatedUser);
    if (authenticatedUser && authenticatedUser.user_id) {
      setUserId(authenticatedUser.user_id);
      console.log("TrackingContext: Updated userId to authenticated user's ID:", authenticatedUser.user_id);
    } else {
      console.log("TrackingContext: No authenticated user yet, not setting userId.");
    }
  }, [authenticatedUser]);

  // ✅ Only create session when user is logged in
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
    } else if (!userId) {
      console.log("TrackingContext: Waiting for authenticated user before creating session.");
    }
  }, [userId, sessionId]);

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
  authenticatedUser: PropTypes.object,
};

import React, { createContext, useState, useEffect, useCallback, useRef, useContext } from 'react';
import PropTypes from 'prop-types';
import { createSession } from '../api/sessionApi';
import { sendBehavioralData } from '../api/behaviorApi';
import { AuthContext } from '../AuthContext/AuthProvider';

export const TrackingContext = createContext({
  userId: null,
  sessionId: null,
  sessionData: null,
  resetSession: () => {},
  getBehavioralMetrics: () => ({}),
  submitBehavioralData: async () => {},
});

const IDLE_TIMEOUT_MS = 30000;
const SUBMISSION_INTERVAL_MS = 10000; 

export const TrackingContextProvider = ({ children }) => {
  const { authState } = useContext(AuthContext);
  const { user } = authState;

  const [sessionId, setSessionId] = useState(null);
  const [sessionData, setSessionData] = useState(null);
  
  const [mouseClicks, setMouseClicks] = useState(0);
  const [mouseMoves, setMouseMoves] = useState(0);
  const [keystrokeCount, setKeystrokeCount] = useState(0);
  const [keyCounts, setKeyCounts] = useState({ ArrowUp: 0, ArrowDown: 0, ArrowLeft: 0, ArrowRight: 0 });
  const [scrollCounts, setScrollCounts] = useState({ up: 0, down: 0 });
  const [idleEvents, setIdleEvents] = useState(0);
  const [mouseVelocityData, setMouseVelocityData] = useState([]);
  const [typingTiming, setTypingTiming] = useState([]);

  const idleTimer = useRef(null);
  const lastScrollTop = useRef(window.scrollY);
  const startTimeRef = useRef(performance.now());
  const lastMousePos = useRef({ x: 0, y: 0, time: 0 });
  const lastKeyTime = useRef(performance.now());
  const hasSubmittedOnExit = useRef(false);
  const getMetricsRef = useRef();
  
  const getStorageKey = useCallback((sid) => `sifer_behavioral_metrics_${sid}`, []);

  const resetSession = useCallback(() => {
    if (sessionId) {
      sessionStorage.removeItem(getStorageKey(sessionId));
    }
    setSessionId(null);
    setSessionData(null);
    setMouseClicks(0);
    setMouseMoves(0);
    setKeystrokeCount(0);
    setKeyCounts({ ArrowUp: 0, ArrowDown: 0, ArrowLeft: 0, ArrowRight: 0 });
    setScrollCounts({ up: 0, down: 0 });
    setIdleEvents(0);
    setMouseVelocityData([]);
    setTypingTiming([]);
    startTimeRef.current = performance.now();
    hasSubmittedOnExit.current = false;
  }, [sessionId, getStorageKey]);

  // (All data-capturing callbacks remain unchanged)
  const resetIdleTimer = useCallback(() => { clearTimeout(idleTimer.current); idleTimer.current = setTimeout(() => { setIdleEvents(prev => prev + 1); }, IDLE_TIMEOUT_MS); }, []);
  const handleClick = useCallback(() => { setMouseClicks(prev => prev + 1); resetIdleTimer(); }, [resetIdleTimer]);
  const handleMouseMove = useCallback((e) => { const currentTime = performance.now(); const deltaTime = currentTime - lastMousePos.current.time; if (deltaTime > 0) { const dx = e.clientX - lastMousePos.current.x; const dy = e.clientY - lastMousePos.current.y; const distance = Math.sqrt(dx * dx + dy * dy); const velocity = distance / deltaTime; setMouseVelocityData(prev => [...prev, velocity]); } lastMousePos.current = { x: e.clientX, y: e.clientY, time: currentTime }; setMouseMoves(prev => prev + 1); resetIdleTimer(); }, [resetIdleTimer]);
  const handleKeyDown = useCallback((e) => { const target = e.target; const isTypingInValidField = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable; const currentTime = performance.now(); const deltaTime = currentTime - lastKeyTime.current; if (isTypingInValidField && deltaTime > 0 && e.key.length === 1) { const typingSpeed = 1000 / deltaTime; setTypingTiming(prev => [...prev, typingSpeed]); setKeystrokeCount(prev => prev + 1); } if (Object.prototype.hasOwnProperty.call(keyCounts, e.key)) { setKeyCounts(prev => ({ ...prev, [e.key]: prev[e.key] + 1 })); } lastKeyTime.current = currentTime; resetIdleTimer(); }, [resetIdleTimer, keyCounts]);
  const handleScroll = useCallback(() => { const currentScrollTop = window.scrollY; const direction = currentScrollTop > lastScrollTop.current ? "down" : "up"; lastScrollTop.current = currentScrollTop; setScrollCounts(prev => ({ ...prev, [direction]: prev[direction] + 1, })); resetIdleTimer(); }, [resetIdleTimer]);

  const getBehavioralMetrics = useCallback(() => {
    const totalSessionTime = Math.floor((performance.now() - startTimeRef.current) / 1000);
    const avgMouseVelocity = (Array.isArray(mouseVelocityData) && mouseVelocityData.length > 0) ? mouseVelocityData.reduce((a, b) => a + b, 0) / mouseVelocityData.length : 0;
    const avgTypingVelocity = (Array.isArray(typingTiming) && typingTiming.length > 0) ? typingTiming.reduce((a, b) => a + b, 0) / typingTiming.length : 0;
    return { keystroke_count: keystrokeCount, arrow_key_count: keyCounts.ArrowUp + keyCounts.ArrowDown + keyCounts.ArrowLeft + keyCounts.ArrowRight, mouse_click_count: mouseClicks, mouse_move_count: mouseMoves, scroll_up_count: scrollCounts.up, scroll_down_count: scrollCounts.down, idle_count: idleEvents, total_session_time: totalSessionTime, avg_mouse_velocity: avgMouseVelocity, avg_typing_velocity: avgTypingVelocity };
  }, [mouseClicks, mouseMoves, keyCounts, scrollCounts, idleEvents, mouseVelocityData, typingTiming, keystrokeCount]);

  useEffect(() => { getMetricsRef.current = getBehavioralMetrics; });
  
  const submitBehavioralData = useCallback(async (sid) => {
    // ✅ The function now accepts a session ID directly to ensure it sends data for the correct session.
    if (sid) {
      const metrics = getMetricsRef.current(); 
      const payload = { session_id: sid, ...metrics };
      try {
        await sendBehavioralData(payload);
      } catch (error) {
        console.error("❌ TrackingContext: Failed to submit behavioral data:", error);
      }
    }
  }, []);

  // ✅ --- THIS IS THE CORE FIX --- ✅
  // This single, powerful useEffect now manages the entire session lifecycle.
  useEffect(() => {
    // This variable will hold the ID of the session we are currently tracking.
    let currentSessionId = sessionId;

    // SCENARIO 1: A user is logged in, but we don't have a session ID yet.
    if (user?.user_id && !currentSessionId) {
      const createAndLoadSession = async () => {
        try {
          // Create a new session on the backend.
          const newSession = await createSession({ user_id: user.user_id });
          currentSessionId = newSession.session_id;
          setSessionId(newSession.session_id);
          setSessionData(newSession);

          // Try to load metrics for this new session from sessionStorage (for refreshes).
          const storedMetrics = sessionStorage.getItem(getStorageKey(newSession.session_id));
          if (storedMetrics) {
            const parsed = JSON.parse(storedMetrics);
            setMouseClicks(parsed.mouse_click_count || 0);
            setMouseMoves(parsed.mouse_move_count || 0);
            setKeystrokeCount(parsed.keystroke_count || 0);
            setKeyCounts({ ArrowUp: parsed.arrow_key_count_up || 0, ArrowDown: parsed.arrow_key_count_down || 0, ArrowLeft: parsed.arrow_key_count_left || 0, ArrowRight: parsed.arrow_key_count_right || 0 });
            setScrollCounts({ up: parsed.scroll_up_count || 0, down: parsed.scroll_down_count || 0 });
            setIdleEvents(parsed.idle_count || 0);
          }
        } catch (error) {
          console.error("❌ TrackingContext: Failed to create session:", error);
        }
      };
      createAndLoadSession();
    } 
    // SCENARIO 2: The user has just logged out.
    else if (!user?.user_id && currentSessionId) {
        console.log(`User logged out. Submitting final data for session ${currentSessionId}.`);
        // Submit the final data for the session that just ended.
        submitBehavioralData(currentSessionId);
        // And then completely reset the state.
        resetSession();
    }

    // This is a cleanup function that runs when the component unmounts or the user changes.
    // It ensures that the final data for the session is always saved.
    return () => {
        if (currentSessionId) {
            submitBehavioralData(currentSessionId);
        }
    };
  }, [user, sessionId, getStorageKey, resetSession, submitBehavioralData]);
  
  // This effect saves the latest metrics to sessionStorage whenever they change.
  useEffect(() => {
    if (sessionId) {
      const metrics = getBehavioralMetrics();
      const dataToStore = { ...metrics, arrow_key_count_up: keyCounts.ArrowUp, arrow_key_count_down: keyCounts.ArrowDown, arrow_key_count_left: keyCounts.ArrowLeft, arrow_key_count_right: keyCounts.ArrowRight };
      sessionStorage.setItem(getStorageKey(sessionId), JSON.stringify(dataToStore));
    }
  }, [sessionId, getBehavioralMetrics, keyCounts, getStorageKey]);

  // This effect sets up the periodic, real-time submission interval.
  useEffect(() => {
    if (sessionId) {
        const intervalId = setInterval(() => {
            submitBehavioralData(sessionId);
        }, SUBMISSION_INTERVAL_MS);
        return () => clearInterval(intervalId);
    }
  }, [sessionId, submitBehavioralData]);
  
  // The beforeunload listener is a final fallback.
  useEffect(() => {
    const finalSubmission = () => {
      if (sessionId && !hasSubmittedOnExit.current) {
        hasSubmittedOnExit.current = true;
        submitBehavioralData(sessionId);
      }
    }
    window.addEventListener('beforeunload', finalSubmission);
    return () => window.removeEventListener('beforeunload', finalSubmission);
  }, [sessionId, submitBehavioralData]);

  // The event listener setup for tracking remains unchanged.
  useEffect(() => {
    if (sessionId) {
      window.addEventListener("click", handleClick);
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("scroll", handleScroll);
      resetIdleTimer();
      return () => {
        window.removeEventListener("click", handleClick);
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("scroll", handleScroll);
        clearTimeout(idleTimer.current);
      };
    }
  }, [sessionId, handleClick, handleMouseMove, handleKeyDown, handleScroll, resetIdleTimer]);

  const contextValue = {
    userId: user?.user_id,
    sessionId,
    mouseClicks,
    mouseMoves,
    keyCounts,
    scrollCounts,
    idleEvents,
    avgMouseVelocity: (Array.isArray(mouseVelocityData) && mouseVelocityData.length > 0) ? mouseVelocityData.reduce((a, b) => a + b, 0) / mouseVelocityData.length : 0,
    avgTypingVelocity: (Array.isArray(typingTiming) && typingTiming.length > 0) ? typingTiming.reduce((a, b) => a + b, 0) / typingTiming.length : 0,
    getBehavioralMetrics,
    sessionData,
    resetSession,
    submitBehavioralData,
  };

  return (
    <TrackingContext.Provider value={contextValue}>
      {children}
    </TrackingContext.Provider>
  );
};

TrackingContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};


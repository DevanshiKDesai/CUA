// File: src/components/UserActivityTracker.jsx

import { useEffect, useState, useRef, forwardRef, useImperativeHandle } from "react";

const IDLE_TIMEOUT_MS = 30000; // 30 seconds

const UserActivityTracker = forwardRef((props, ref) => {
  const [mouseClicks, setMouseClicks] = useState(0);
  const [mouseMoves, setMouseMoves] = useState(0); // 🆕 New state
  const [keyCounts, setKeyCounts] = useState({
    ArrowUp: 0,
    ArrowDown: 0,
    ArrowLeft: 0,
    ArrowRight: 0,
  });
  const [scrollCounts, setScrollCounts] = useState({
    up: 0,
    down: 0,
  });
  const [idleEvents, setIdleEvents] = useState(0);

  const idleTimer = useRef(null);
  const lastScrollTop = useRef(window.scrollY);
  const startTimeRef = useRef(performance.now());

  const resetIdleTimer = () => {
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => {
      setIdleEvents(prev => prev + 1);
    }, IDLE_TIMEOUT_MS);
  };

  useEffect(() => {
    const handleClick = () => {
      setMouseClicks(prev => prev + 1);
      resetIdleTimer();
    };

    const handleMouseMove = () => {
      setMouseMoves(prev => prev + 1);
      resetIdleTimer();
    };

    const handleKeyDown = (e) => {
      if (Object.prototype.hasOwnProperty.call(keyCounts, e.key)) {
        setKeyCounts(prev => ({
          ...prev,
          [e.key]: prev[e.key] + 1,
        }));
      }
      resetIdleTimer();
    };

    const handleScroll = () => {
      const currentScrollTop = window.scrollY;
      const direction = currentScrollTop > lastScrollTop.current ? "down" : "up";
      lastScrollTop.current = currentScrollTop;

      setScrollCounts(prev => ({
        ...prev,
        [direction]: prev[direction] + 1,
      }));

      resetIdleTimer();
    };

    window.addEventListener("click", handleClick);
    window.addEventListener("mousemove", handleMouseMove); // 🆕
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll);

    resetIdleTimer();

    return () => {
      window.removeEventListener("click", handleClick);
      window.removeEventListener("mousemove", handleMouseMove); // 🧹
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(idleTimer.current);
    };
  }, []);

  useImperativeHandle(ref, () => ({
    getBehaviorData: () => {
      const totalSessionTime = Math.floor((performance.now() - startTimeRef.current) / 1000);

      return {
        session_id: "session123", // You can replace with actual session logic
        keystroke_count:
          keyCounts.ArrowUp +
          keyCounts.ArrowDown +
          keyCounts.ArrowLeft +
          keyCounts.ArrowRight,
        arrow_key_count:
          keyCounts.ArrowUp +
          keyCounts.ArrowDown +
          keyCounts.ArrowLeft +
          keyCounts.ArrowRight, // Flattened for backend
        mouse_click_count: mouseClicks,
        mouse_move_count: mouseMoves,
        scroll_up_count: scrollCounts.up,
        scroll_down_count: scrollCounts.down,
        idle_count: idleEvents,
        total_session_time: totalSessionTime,
      };
    },
  }));

  return (
    <div
      style={{
        position: "fixed",
        bottom: "10px",
        right: "10px",
        backgroundColor: "#ffffffdd",
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "10px",
        fontSize: "12px",
        zIndex: 1000,
      }}
    >
      <div>🖱️ Clicks: {mouseClicks}</div>
      <div>🖱️ Moves: {mouseMoves}</div>
      <div>
        ⬆️ Up: {keyCounts.ArrowUp} ⬇️ Down: {keyCounts.ArrowDown}
      </div>
      <div>
        ⬅️ Left: {keyCounts.ArrowLeft} ➡️ Right: {keyCounts.ArrowRight}
      </div>
      <div>
        📜 Scrolls - Up: {scrollCounts.up} | Down: {scrollCounts.down}
      </div>
      <div>⏳ Went Idle: {idleEvents} times</div>
    </div>
  );
});

UserActivityTracker.displayName = "UserActivityTracker";
export default UserActivityTracker;

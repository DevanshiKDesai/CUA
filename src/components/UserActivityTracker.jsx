// File: src/components/UserActivityTracker.jsx
import { useEffect, useState } from "react";

const UserActivityTracker = () => {
  const [counts, setCounts] = useState({
    mouseClicks: 0,
    arrowUp: 0,
    arrowDown: 0,
    arrowLeft: 0,
    arrowRight: 0,
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      setCounts((prev) => {
        switch (e.key) {
          case "ArrowUp":
            return { ...prev, arrowUp: prev.arrowUp + 1 };
          case "ArrowDown":
            return { ...prev, arrowDown: prev.arrowDown + 1 };
          case "ArrowLeft":
            return { ...prev, arrowLeft: prev.arrowLeft + 1 };
          case "ArrowRight":
            return { ...prev, arrowRight: prev.arrowRight + 1 };
          default:
            return prev;
        }
      });
    };

    const handleMouseDown = () => {
      setCounts((prev) => ({
        ...prev,
        mouseClicks: prev.mouseClicks + 1,
      }));
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleMouseDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown);
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 10,
        right: 10,
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        color: "white",
        padding: "12px 16px",
        borderRadius: "8px",
        fontSize: "14px",
        zIndex: 9999,
        fontFamily: "monospace",
      }}
    >
      <div>🖱️ Clicks: {counts.mouseClicks}</div>
      <div>⬆️ Up: {counts.arrowUp}</div>
      <div>⬇️ Down: {counts.arrowDown}</div>
      <div>⬅️ Left: {counts.arrowLeft}</div>
      <div>➡️ Right: {counts.arrowRight}</div>
    </div>
  );
};

export default UserActivityTracker;

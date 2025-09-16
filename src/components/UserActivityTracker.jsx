// File: src/components/UserActivityTracker.jsx

import React, {
  useImperativeHandle,
  forwardRef,
  useContext,
  useEffect
} from "react";
import { sendBehavioralData } from "../api/behaviorApi";
import { createOrUpdateTransactionProfile } from "../api/transactionApi";
import { TrackingContext } from "../context/TrackingContext";

const UserActivityTracker = forwardRef((props, ref) => {
  const { 
    userId,
    sessionId, 
    mouseClicks, 
    mouseMoves, 
    keyCounts, 
    scrollCounts, 
    idleEvents, 
    // ✅ New velocity metrics from context
    avgMouseVelocity,
    avgTypingVelocity,
    getBehavioralMetrics 
  } = useContext(TrackingContext);

  useEffect(() => {
    console.log("UserActivityTracker: Displaying userId:", userId, "sessionId:", sessionId);
  }, [userId, sessionId]);

  useImperativeHandle(ref, () => {
    console.log("UserActivityTracker: Exposing triggerSiferDataSubmission via ref.");
    return {
      triggerSiferDataSubmission: async (purchaseDetails) => {
        console.log("UserActivityTracker: triggerSiferDataSubmission called.");
        if (!sessionId || !userId) {
          console.error("UserActivityTracker: Cannot process data submission: Session ID or User ID is missing. Backend calls will fail.");
          const messageBox = document.createElement('div');
          messageBox.style.cssText = `
            position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
            background-color: white; border: 2px solid red; padding: 20px;
            box-shadow: 0 0 10px rgba(0,0,0,0.5); z-index: 9999; text-align: center;
            border-radius: 8px;
          `;
          messageBox.innerHTML = `
            <p style="font-weight: bold; color: red;">Error: Session or User not initialized.</p>
            <p>Please refresh the page.</p>
            <button onclick="this.parentElement.remove()" style="margin-top: 15px; padding: 8px 15px; background-color: #009a43ff; color: white; border: none; border-radius: 5px; cursor: pointer;">OK</button>
          `;
          document.body.appendChild(messageBox);
          return;
        }

        console.log("UserActivityTracker: S.I.F.E.R. data submission initiated. Sending behavioral and transaction data for User ID:", userId, "Session ID:", sessionId);

        const currentBehaviorData = getBehavioralMetrics();

        const behaviorDataToSend = {
          session_id: sessionId,
          user_id: userId,
          ...currentBehaviorData,
        };

        try {
          console.log("UserActivityTracker: Sending behavioral data:", behaviorDataToSend);
          await sendBehavioralData(behaviorDataToSend);
          console.log("✅ UserActivityTracker: Behavioral data sent successfully.");

          const transactionProfileData = {
            user_id: userId,
            ...purchaseDetails,
          };
          console.log("UserActivityTracker: Sending transaction profile data:", transactionProfileData);
          await createOrUpdateTransactionProfile(transactionProfileData);
          console.log("✅ UserActivityTracker: Transaction profile updated successfully.");

        } catch (error) {
          console.error("❌ UserActivityTracker: Error during S.I.F.E.R. data submission:", error);
          throw error;
        }
      },
    };
  });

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
      <div>User ID: {userId || 'N/A'}</div>
      <div>Session ID: {sessionId || 'N/A'}</div>
      <div>--- Behavioral Metrics ---</div>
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
      <div>⏳ Idle Events: {idleEvents} times</div>
      {/* ✅ New: Display the velocity metrics */}
      <div>--- Velocity Metrics ---</div>
      <div>⚡ Mouse Speed: {avgMouseVelocity.toFixed(2)} px/ms</div>
      <div>⌨️ Typing Speed: {avgTypingVelocity.toFixed(2)} chars/ms</div>
    </div>
  );
});

UserActivityTracker.displayName = "UserActivityTracker";
export default UserActivityTracker;
// File: src/components/UserActivityTracker.jsx

import React, {
  useImperativeHandle,
  forwardRef,
  useContext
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
    getBehavioralMetrics 
  } = useContext(TrackingContext);

  useImperativeHandle(ref, () => {
    console.log("UserActivityTracker: Exposing triggerSiferDataSubmission via ref.");
    return {
      /**
       * Triggers the submission of S.I.F.E.R. behavioral and transaction profile data.
       * This method is intended to be called from the component that initiates the checkout flow
       * (e.g., a "Checkout" button on the cart page).
       * @param {object} purchaseDetails - Object containing transaction metrics like average_purchase_value, purchase_frequency, last_purchase_amount.
       */
      triggerSiferDataSubmission: async (purchaseDetails) => {
        console.log("UserActivityTracker: triggerSiferDataSubmission called.");
        if (!sessionId || !userId) {
          console.error("Cannot process data submission: Session ID or User ID is missing. Backend calls will fail.");
          // In a real app, replace with a Chakra UI Toast or Modal
          alert("Error: Session or User not initialized. Please refresh the page."); 
          return;
        }

        console.log("S.I.F.E.R. data submission initiated. Sending behavioral and transaction data...");

        const currentBehaviorData = getBehavioralMetrics();

        const behaviorDataToSend = {
          session_id: sessionId,
          ...currentBehaviorData,
        };

        try {
          // 1. Send Behavioral Data
          console.log("Sending behavioral data:", behaviorDataToSend);
          await sendBehavioralData(behaviorDataToSend);
          console.log("✅ Behavioral data sent successfully.");

          // 2. Send Transaction Profile Data
          const transactionProfileData = {
            user_id: userId,
            ...purchaseDetails,
          };
          console.log("Sending transaction profile data:", transactionProfileData);
          await createOrUpdateTransactionProfile(transactionProfileData);
          console.log("✅ Transaction profile updated successfully.");

          // In a real app, you might return a success status or handle navigation
          // alert("S.I.F.E.R. data logged successfully!"); // This alert is now optional, depends on UX
          
        } catch (error) {
          console.error("❌ Error during S.I.F.E.R. data submission:", error);
          // alert("S.I.F.E.R. data submission failed! See console for details."); // Optional alert
          throw error; // Re-throw so calling component can handle navigation/toast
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
    </div>
  );
});

UserActivityTracker.displayName = "UserActivityTracker";
export default UserActivityTracker;

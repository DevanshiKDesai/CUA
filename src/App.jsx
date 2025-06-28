// File: src/App.jsx

import { useContext, useRef } from "react";
import Navbar from "./components/Navbar";
import { Box, ChakraProvider } from "@chakra-ui/react";
import { Pannel } from "./components/NavbarPanel";
import { Allroutes } from "./components/Allroutes";
import { AuthContext, AuthProvider } from "./AuthContext/AuthProvider";
import { Footer } from "./components/Footer";
import UserActivityTracker from "./components/UserActivityTracker";

// ✅ Context Providers
import { CartProvider } from "./context/CartContext";
import { TrackingContextProvider } from "./context/TrackingContext";

// ✅ New: Tracker ref context
import { createContext } from "react";

// Export so Checkout and others can consume the ref
export const TrackerRefContext = createContext(null);

// Extracted component to access AuthContext
const AppContent = () => {
  const { signin, cart } = useContext(AuthContext);

  const trackerRef = useRef(); // ✅ Needed to call getBehaviorData later

  const NAVBAR_HEIGHT_PX = "70px";

  return (
    <TrackerRefContext.Provider value={trackerRef}>
      {/* ✅ Tracker is global, exposes getBehaviorData via ref */}
      <UserActivityTracker ref={trackerRef} />

      {!signin && (
        <>
          <Navbar />
          {!cart && <Pannel />}
        </>
      )}

      <Box pt={signin ? "0" : NAVBAR_HEIGHT_PX}>
        <Allroutes />
      </Box>

      <Footer />
    </TrackerRefContext.Provider>
  );
};

function App() {
  return (
    <ChakraProvider>
      <AuthProvider>
        <CartProvider>
          <TrackingContextProvider>
            <AppContent />
          </TrackingContextProvider>
        </CartProvider>
      </AuthProvider>
    </ChakraProvider>
  );
}

export default App;

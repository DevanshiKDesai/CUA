import { useContext, useRef, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import { Box, ChakraProvider, Spinner, Flex, Text } from "@chakra-ui/react";
import { Pannel } from "./components/NavbarPanel";
import { Allroutes } from "./components/Allroutes";
import { AuthContext, AuthProvider } from "./AuthContext/AuthProvider";
import { Footer } from "./components/Footer";
import UserActivityTracker from "./components/UserActivityTracker";

// Contexts
import { CartProvider } from "./context/CartContext";
import { TrackingContextProvider } from "./context/TrackingContext";
import { createContext } from "react";

// Tracker ref context
export const TrackerRefContext = createContext(null);

// -------------------------
// AppContent
// -------------------------
const AppContent = () => {
  const { signin, cart } = useContext(AuthContext);
  const trackerRef = useRef();
  const NAVBAR_HEIGHT_PX = "70px";

  return (
    <TrackerRefContext.Provider value={trackerRef}>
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

// -------------------------
// Main App
// -------------------------
function App() {
  const [appUserId, setAppUserId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // This function now only checks for an existing anonymous ID
    // and does NOT create a new one.
    const initializeAnonymousTracker = () => {
      setIsLoading(true);
      setError(null);
      try {
        // Check for an existing user ID in local storage
        const userIdFromStorage = localStorage.getItem('sifer_user_id');

        if (userIdFromStorage) {
          // If an ID exists from a previous session, use it.
          console.log("App: Found existing tracking user ID:", userIdFromStorage);
          setAppUserId(parseInt(userIdFromStorage, 10));
        } else {
          // ✅ If no ID is found, we simply do nothing.
          // No "Sifer Tracker" user is created in the database.
          console.log("App: No anonymous tracking ID found. Awaiting user authentication.");
        }
      } catch (err) {
        console.error("App: Failed to initialize tracker:", err);
        setError("Failed to initialize user session. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    initializeAnonymousTracker();
  }, []); // This effect runs only once on app startup.

  if (isLoading) {
    return (
      <ChakraProvider>
        <Flex height="100vh" alignItems="center" justifyContent="center" flexDirection="column">
          <Spinner size="xl" color="green.500" />
          <Text mt={4} fontSize="lg">Initializing Security Session...</Text>
        </Flex>
      </ChakraProvider>
    );
  }

  if (error) {
    return (
      <ChakraProvider>
        <Flex height="100vh" alignItems="center" justifyContent="center" flexDirection="column" color="red.500">
          <Text fontSize="xl">Error:</Text>
          <Text mt={2}>{error}</Text>
        </Flex>
      </ChakraProvider>
    );
  }

  return (
    <ChakraProvider>
      <AuthProvider>
        <CartProvider>
          <AuthContext.Consumer>
            {({ authState }) => (
              <TrackingContextProvider initialUserId={appUserId} authenticatedUser={authState.user}>
                <AppContent />
              </TrackingContextProvider>
            )}
          </AuthContext.Consumer>
        </CartProvider>
      </AuthProvider>
    </ChakraProvider>
  );
}

export default App;
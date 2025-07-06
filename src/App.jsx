// File: src/App.jsx

import { useContext, useRef, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import { Box, ChakraProvider, Spinner, Flex, Text } from "@chakra-ui/react";
import { Pannel } from "./components/NavbarPanel";
import { Allroutes } from "./components/Allroutes";
import { AuthContext, AuthProvider } from "./AuthContext/AuthProvider";
import { Footer } from "./components/Footer";
import UserActivityTracker from "./components/UserActivityTracker";

// ✅ Context Providers
import { CartProvider } from "./context/CartContext";
import { TrackingContextProvider } from "./context/TrackingContext"; // Import TrackingContextProvider

// ✅ Tracker ref context
import { createContext } from "react";

// Export so Checkout and others can consume the ref
export const TrackerRefContext = createContext(null);

// ✅ Import new API functions
import { createUser } from './api/userApi';

// Extracted component to access AuthContext
const AppContent = ({ initialAppUserId }) => { // Receive initialAppUserId as prop
  const { signin, cart } = useContext(AuthContext);

  const trackerRef = useRef(); // Needed to call handleCheckout later

  const NAVBAR_HEIGHT_PX = "70px";

  // This component now simply uses the initialAppUserId passed down
  // The user creation/loading logic is now fully in the App component below.

  return (
    <TrackerRefContext.Provider value={trackerRef}>
      {/* UserActivityTracker is global, exposes handleCheckout via ref */}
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
  const [appUserId, setAppUserId] = useState(null); // State to hold the user ID for the entire app
  const [isLoading, setIsLoading] = useState(true); // New loading state
  const [error, setError] = useState(null); // New error state

  useEffect(() => {
    const setupUser = async () => {
      setIsLoading(true);
      setError(null);
      let userIdFromStorage = localStorage.getItem('sifer_user_id'); // Try to get user ID from local storage

      try {
        // --- Step 1: Ensure User Exists ---
        if (!userIdFromStorage) {
          // If no user ID in local storage, create a new user
          console.log("No existing user ID found. Creating a new user...");
          // For the pilot, use a placeholder email. In a real app, this would come from a signup form.
          const newUserEmail = `user_${Date.now()}@sifer.com`;
          const newUserData = {
            first_name: "Sifer", // Placeholder
            last_name: "User",   // Placeholder
            email: newUserEmail
          };
          const createdUser = await createUser(newUserData);
          userIdFromStorage = createdUser.user_id;
          localStorage.setItem('sifer_user_id', userIdFromStorage); // Store for future visits
          console.log("New user created in DB, ID:", userIdFromStorage);
        } else {
          console.log("Existing user ID found:", userIdFromStorage);
          // Optional: You could fetch the user details here to confirm existence
          // await getUser(parseInt(userIdFromStorage, 10)); // If you want to validate the ID
        }
        
        setAppUserId(parseInt(userIdFromStorage, 10)); // Set the userId in App component state

      } catch (err) {
        console.error("Failed to set up user:", err);
        setError("Failed to initialize user. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    setupUser();
  }, []); // Empty dependency array means this runs once on mount

  if (isLoading) {
    return (
      <ChakraProvider>
        <Flex height="100vh" alignItems="center" justifyContent="center" flexDirection="column">
          <Spinner size="xl" color="blue.500" />
          <Text mt={4} fontSize="lg">Initializing S.I.F.E.R. security...</Text>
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
          <Text mt={4}>Please ensure your backend is running and accessible at http://127.0.0.1:8000.</Text>
        </Flex>
      </ChakraProvider>
    );
  }

  return (
    <ChakraProvider>
      <AuthProvider>
        <CartProvider>
          {/* TrackingContextProvider now receives the userId as a prop */}
          <TrackingContextProvider initialUserId={appUserId}> 
            <AppContent />
          </TrackingContextProvider>
        </CartProvider>
      </AuthProvider>
    </ChakraProvider>
  );
}

export default App;

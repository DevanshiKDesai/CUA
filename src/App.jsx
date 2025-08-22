// // File: src/App.jsx

// import { useContext, useRef, useEffect, useState } from "react";
// import Navbar from "./components/Navbar";
// import { Box, ChakraProvider, Spinner, Flex, Text } from "@chakra-ui/react";
// import { Pannel } from "./components/NavbarPanel";
// import { Allroutes } from "./components/Allroutes";
// import { AuthContext, AuthProvider } from "./AuthContext/AuthProvider";
// import { Footer } from "./components/Footer";
// import UserActivityTracker from "./components/UserActivityTracker";

// // Context Providers
// import { CartProvider } from "./context/CartContext";
// import { TrackingContextProvider } from "./context/TrackingContext"; 

// // Tracker ref context (for UserActivityTracker imperative handle)
// import { createContext } from "react";

// // Export so Checkout and others can consume the ref
// export const TrackerRefContext = createContext(null);

// // Import new API functions
// import { createUser } from './api/userApi';

// // Extracted component to access AuthContext and render main app content
// const AppContent = () => { 
//   const { signin, cart } = useContext(AuthContext); 

//   const trackerRef = useRef(); 

//   const NAVBAR_HEIGHT_PX = "70px";

//   return (
//     <TrackerRefContext.Provider value={trackerRef}>
//       {/* UserActivityTracker is global, exposes handleCheckout via ref */}
//       <UserActivityTracker ref={trackerRef} />

//       {/* Conditional rendering for Navbar and Panel based on signin state */}
//       {!signin && (
//         <>
//           <Navbar />
//           {!cart && <Pannel />}
//         </>
//       )}

//       {/* Main content area, with padding to avoid overlap with Navbar */}
//       <Box pt={signin ? "0" : NAVBAR_HEIGHT_PX}>
//         <Allroutes />
//       </Box>

//       <Footer />
//     </TrackerRefContext.Provider>
//   );
// };

// function App() {
//   const [appUserId, setAppUserId] = useState(null); // S.I.F.E.R. tracking user ID
//   const [isLoading, setIsLoading] = useState(true); // Loading state for initial setup
//   const [error, setError] = useState(null); // Error state for initial setup

//   useEffect(() => {
//     const setupUser = async () => {
//       setIsLoading(true);
//       setError(null);
//       let userIdFromStorage = localStorage.getItem('sifer_user_id'); 

//       try {
//         // --- Step 1: Ensure a S.I.F.E.R. User ID Exists ---
//         // This part ensures a unique user_id for S.I.F.E.R. tracking always exists in localStorage.
//         // It does NOT automatically log the user into the application's UI.
//         if (!userIdFromStorage) {
//           console.log("App: No existing S.I.F.E.R. user ID found. Creating a new user for tracking...");
//           const newUserEmail = `sifer_user_${Date.now()}@sifer.com`; // Unique email for tracking user
//           const newUserData = {
//             first_name: "Sifer", 
//             last_name: "Tracker",   
//             email: newUserEmail
//           };
//           const createdUser = await createUser(newUserData);
//           userIdFromStorage = createdUser.user_id.toString(); // Store as string
//           localStorage.setItem('sifer_user_id', userIdFromStorage); 
//           console.log("App: New S.I.F.E.R. user created in DB for tracking, ID:", userIdFromStorage);
//         } else {
//           console.log("App: Existing S.I.F.E.R. user ID found for tracking:", userIdFromStorage);
//         }
        
//         setAppUserId(parseInt(userIdFromStorage, 10)); // Convert to number for state

//       } catch (err) {
//         console.error("App: Failed to set up S.I.F.E.R. user:", err);
//         setError("Failed to initialize S.I.F.E.R. user. Please ensure backend is running.");
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     setupUser();
//   }, []); 

//   // Display loading spinner while S.I.F.E.R. user is being set up
//   if (isLoading) {
//     return (
//       <ChakraProvider>
//         <Flex height="100vh" alignItems="center" justifyContent="center" flexDirection="column">
//           <Spinner size="xl" color="blue.500" />
//           <Text mt={4} fontSize="lg">Initializing S.I.F.E.R. security...</Text>
//         </Flex>
//       </ChakraProvider>
//     );
//   }

//   // Display error message if S.I.F.E.R. user setup failed
//   if (error) {
//     return (
//       <ChakraProvider>
//         <Flex height="100vh" alignItems="center" justifyContent="center" flexDirection="column" color="red.500">
//           <Text fontSize="xl">Error:</Text>
//           <Text mt={2}>{error}</Text>
//           <Text mt={4}>Please ensure your backend is running and accessible at http://127.0.0.1:8000.</Text>
//         </Flex>
//       </ChakraProvider>
//     );
//   }

//   // Render the main application once S.I.F.E.R. user is ready
//   console.log("App: Rendering with initialAppUserId:", appUserId);
//   return (
//     <ChakraProvider>
//       <AuthProvider>
//         <CartProvider>
//           {/* Use AuthContext.Consumer to get authState and pass authenticatedUser to TrackingContextProvider */}
//           <AuthContext.Consumer>
//             {({ authState }) => {
//               console.log("App: AuthContext.Consumer providing authState.user:", authState.user);
//               return (
//                 <TrackingContextProvider initialUserId={appUserId} authenticatedUser={authState.user}> 
//                   <AppContent /> 
//                 </TrackingContextProvider>
//               );
//             }}
//           </AuthContext.Consumer>
//         </CartProvider>
//       </AuthProvider>
//     </ChakraProvider>
//   );
// }

// export default App;

// src/App.jsx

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

// ✅ Import the new helper
import { getOrCreateUserByEmail } from './api/userApi';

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
    const setupUser = async () => {
      setIsLoading(true);
      setError(null);
      let userIdFromStorage = localStorage.getItem('sifer_user_id'); 

      try {
        if (!userIdFromStorage) {
          console.log("App: No S.I.F.E.R. user ID found. Looking up/creating...");
          const newUserEmail = `sifer_user_${Date.now()}@sifer.com`;
          const newUserData = {
            first_name: "Sifer", 
            last_name: "Tracker",   
            email: newUserEmail
          };

          // ✅ Find or create user
          const ensuredUser = await getOrCreateUserByEmail(newUserData);
          userIdFromStorage = ensuredUser.user_id.toString();
          localStorage.setItem('sifer_user_id', userIdFromStorage);
          console.log("App: Tracking user ready:", userIdFromStorage);
        } else {
          console.log("App: Found existing S.I.F.E.R. user ID:", userIdFromStorage);
        }

        setAppUserId(parseInt(userIdFromStorage, 10));
      } catch (err) {
        console.error("App: Failed to set up S.I.F.E.R. user:", err);
        setError("Failed to initialize S.I.F.E.R. user. Please ensure backend is running.");
      } finally {
        setIsLoading(false);
      }
    };

    setupUser();
  }, []); 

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

  console.log("App: Rendering with appUserId:", appUserId);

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

import React, { useContext } from "react";
import { BrowserRouter as Router } from 'react-router-dom'; // Ensure Router is imported if Allroutes handles routing internally
import Navbar from "./components/Navbar";
import { Box, ChakraProvider } from "@chakra-ui/react";
import { Pannel } from "./components/NavbarPanel";
import { Allroutes } from "./components/Allroutes";
import { AuthContext, AuthProvider } from "./AuthContext/AuthProvider";
import { Footer } from "./components/Footer"; // Ensure Footer is imported if it's rendered here

// Create a new component to encapsulate the logic that needs AuthContext.
// This component will be rendered INSIDE the AuthProvider.
const AppContent = () => {
  // Now, useContext calls are correctly within AuthProvider's scope
  const { signin, cart } = useContext(AuthContext);

  // Define the height of your Navbar.
  // You might need to inspect your Navbar in the browser's developer tools
  // to get its exact computed height and adjust this value for pixel-perfect alignment.
  const NAVBAR_HEIGHT_PX = "70px"; // This is an estimated height. Adjust as needed.

  return (
    <>
      {/* Conditionally render Navbar and Pannel based on signin state */}
      {/* If 'signin' is true, it means you're likely on a login/signup page where the main nav is hidden. */}
      {/* Removed Headroom component as it conflicts with a fixed Navbar. */}
      {signin ? null : (
        <>
          <Navbar />
          {/* Conditionally render Pannel based on cart state (if cart is a modal/overlay) */}
          {cart ? null : <Pannel />}
        </>
      )}

      {/* This Box applies top padding to the main content area.
          The padding-top value should be equal to the Navbar's height
          to prevent content from being hidden behind the fixed Navbar.
          It's applied only when the Navbar is visible (i.e., not in 'signin' mode). */}
      <Box pt={signin ? "0" : NAVBAR_HEIGHT_PX}>
        <Allroutes /> {/* This should contain all your application routes */}
      </Box>

      {/* The Footer component is typically rendered at the very bottom of the page */}
      <Footer />
    </>
  );
};

function App() {
  return (
    // Your entire application MUST be wrapped by ChakraProvider
    <ChakraProvider>
      {/* AuthProvider must wrap any components that use AuthContext */}
      <AuthProvider>
        {/* Render the AppContent component inside the AuthProvider */}
        <AppContent />
      </AuthProvider>
    </ChakraProvider>
  );
}

export default App;

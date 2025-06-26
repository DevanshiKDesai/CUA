// File: src/App.jsx

import { useContext } from "react";
import Navbar from "./components/Navbar";
import { Box, ChakraProvider } from "@chakra-ui/react";
import { Pannel } from "./components/NavbarPanel";
import { Allroutes } from "./components/Allroutes";
import { AuthContext, AuthProvider } from "./AuthContext/AuthProvider";
import { Footer } from "./components/Footer";
import UserActivityTracker from "./components/UserActivityTracker"; // Calls the user-activity-tracker

// Component to encapsulate the logic that needs AuthContext.
const AppContent = () => {
  const { signin, cart } = useContext(AuthContext);

  const NAVBAR_HEIGHT_PX = "70px"; // Adjust if needed

  return (
    <>
      {/* TRACKER GOES HERE: Always runs in the background */}
      <UserActivityTracker />

      {signin ? null : (
        <>
          <Navbar />
          {cart ? null : <Pannel />}
        </>
      )}

      <Box pt={signin ? "0" : NAVBAR_HEIGHT_PX}>
        <Allroutes />
      </Box>

      <Footer />
    </>
  );
};

function App() {
  return (
    <ChakraProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ChakraProvider>
  );
}

export default App;

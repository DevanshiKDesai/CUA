import {
  Box,
  FormControl,
  Image,
  Input,
  Text,
  useToast, // Import useToast for notifications
  FormErrorMessage, // Import FormErrorMessage for validation feedback
  Button // Import Button component
} from "@chakra-ui/react";
import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../AuthContext/AuthProvider";
import { Link as ReactRouterLink, useNavigate } from "react-router-dom";
import { Link as ChakraLink } from "@chakra-ui/react";

const Signin = () => {
  // Destructure setEmail and setSign from AuthContext for Navbar visibility control
  const { setEmail, setSign } = useContext(AuthContext);
  const [email,setEm]=useState(""); // State for the email input field
  const [emailError, setEmailError] = useState(""); // State for email validation error
  const toast = useToast(); // Initialize useToast
  const navigate = useNavigate(); // Initialize useNavigate

  // useEffect to control the 'signin' state in AuthContext for Navbar visibility
  useEffect(() => {
    setSign(true); // Set signin to true when Login component mounts (to hide Navbar)

    // Cleanup function: Set signin back to false when Login component unmounts (to show Navbar again)
    return () => {
      setSign(false);
    };
  }, [setSign]); // Dependency array includes setSign

  function submitForm(){
    // Reset previous error
    setEmailError("");

    let hasError = false;

    // Email format validation (basic regex for common email patterns)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) { // Check if email is empty or just whitespace
      setEmailError("Email address is required.");
      hasError = true;
    } else if (!emailRegex.test(email)) { // Check if email matches regex pattern
      setEmailError("Please enter a valid email address.");
      hasError = true;
    }

    if (hasError) {
      toast({
        title: "Invalid Information",
        description: emailError || "Please enter a valid email address to continue.", // Show specific error or generic
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
      return; // Stop the function if email is invalid
    }

    // If validation passes, proceed with original logic and conditional navigation
    setEmail(email); // Set email in AuthContext
    console.log("Submitted email:", email); // Log the email being set

    // --- CRITICAL LOGIC: Check if account exists in local storage ---
    // The 'user-info' item is expected to be set when an account is created.
    const storedUser = JSON.parse(localStorage.getItem("user-info"));

    if (storedUser && storedUser.email === email) {
      // If email matches a stored user, redirect to login page
      toast({
        title: "Account Found",
        description: "Redirecting to login.",
        status: "info",
        duration: 2000,
        isClosable: true,
        position: "top",
      });
      navigate("/account/login");
    } else {
      // If no account found, redirect to create account page
      toast({
        title: "No Account Found",
        description: "Redirecting to account creation.",
        status: "info",
        duration: 2000,
        isClosable: true,
        position: "top",
      });
      navigate("/account/create");
    }
  }

  return (
    <Box
      display={"flex"}
      flexDirection={"column"}
      alignItems={"center"}
      mt={15}
    >
      <Box display={"flex"} flexDirection={"column"} alignItems={"center"}>
        <Image src="https://i5.walmartimages.com/dfw/4ff9c6c9-d10e/k2-_ef2c8660-96ed-4f64-891d-329fa488c482.v1.png" alt="Walmart logo" />
        <Text textAlign={"center"} className="roboto-bold" fontSize={20}>
          Sign in or create your account
        </Text>
        <Text textAlign={"center"} mt={5}>
          Not sure if you have an account? <br />
          Enter your email and we’ll check for you.
        </Text>
        <br />
        <br />
        <FormControl isInvalid={!!emailError}> {/* isInvalid prop to show error state */}
          <label className="roboto-bold" fontSize={10}>
            Email Address
          </label>
          <br />
          <Input
            border="1px solid black"
            w={400}
            h={20}
            onChange={(e)=>{
              setEm(e.target.value);
              setEmailError(""); // Clear error when typing
            }}
            value={email} // Controlled component
            type="email" // Semantic type for email input
          />
          {emailError && <FormErrorMessage>{emailError}</FormErrorMessage>} {/* Display error message */}
          <br />
          <br />
        </FormControl>
        <FormControl >
          {/* Using Button component for semantic reasons and better styling control */}
          <Button
            w={400}
            type="submit"
            bg="#004F9A"
            borderRadius={20}
            color={"white"}
            cursor={"pointer"}
            onClick={()=>{
              submitForm(); // Call submitForm
            }}
            _hover={{ bg: "#003F80" }}
          >
            Continue
          </Button>
        </FormControl>

        <br />
        <Text>
          Securing your personal information is our priority. <br />
          <u>See our privacy measures.</u>
        </Text>
      </Box>
    </Box>
  );
};

export default Signin;

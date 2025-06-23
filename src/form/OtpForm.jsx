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
import { Link as ReactRouterLink, useNavigate } from "react-router-dom"; // Import useNavigate
import { Link as ChakraLink } from "@chakra-ui/react";

const OtpForm = () => {
  // Destructure name, setNumber, and setSign from AuthContext
  const { name, setNumber, setSign } = useContext(AuthContext);
  const [number, setnum] = useState(""); // State for the phone number input
  const [numberError, setNumberError] = useState(""); // State for phone number validation error
  const toast = useToast(); // Initialize useToast
  const navigate = useNavigate(); // Initialize useNavigate

  // useEffect to control the 'signin' state in AuthContext for Navbar visibility
  useEffect(() => {
    setSign(true); // Set signin to true when component mounts (to hide Navbar)

    // Cleanup function: Set signin back to false when component unmounts (to show Navbar again)
    return () => {
      setSign(false);
    };
  }, [setSign]); // Dependency array includes setSign

  // Effect to handle auto-redirection after 60 seconds (already implemented from previous request)
  useEffect(() => {
    const timer = setTimeout(() => {
      toast({
        title: "Session expired.",
        description: "You have been redirected to the login page.",
        status: "info",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
      navigate("/account/login"); // Redirect to the sign-in page
    }, 60000); // 60 seconds = 60000 milliseconds

    // Cleanup function: clear the timer if the component unmounts or action is taken
    return () => clearTimeout(timer);
  }, [navigate, toast]); // Dependencies: navigate and toast to ensure useEffect reacts to changes

  function formSubmit() {
    // Reset previous error
    setNumberError("");

    let hasError = false;

    // Validate Phone number
    if (!number.trim()) {
      setNumberError("Phone number is required.");
      hasError = true;
    } else if (number.trim().length !== 10 || !/^\d+$/.test(number.trim())) {
      setNumberError("Please enter a valid 10-digit phone number.");
      hasError = true;
    }

    if (hasError) {
      toast({
        title: "Invalid Information",
        description: numberError || "Please enter a valid 10-digit phone number to continue.",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
      return; // Stop the function if validation fails
    }

    // If validation passes, proceed with original logic
    setNumber(number); // Set the phone number in AuthContext
    console.log("Phone number submitted:", number); // Log the phone number

    // Navigate to the next page (e.g., /account/verify)
    // Note: The ChakraLink wrapping the Input button handles navigation,
    // so this explicit navigate is not strictly necessary if you keep the ChakraLink wrapping.
    // However, it's good practice to have the navigation here after validation.
    navigate("/account/verify");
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
          Welcome {name} {/* Display the user's name */}
        </Text>
        <Image src="https://i5.walmartimages.com/dfw/63fd9f59-7d8b/f36f4f89-5684-4c50-8780-e1ee1bef1870/v1/hand-holding-phone-blue-bubble.svg" alt="Hand holding phone" />
        <Text textAlign={"center"} className="roboto-bold" fontSize={20}>
          Make it easier to sign in
        </Text>
        <Text textAlign={"center"} mt={5}>
          Next time, you can get a one-time code sent to your <br /> phone
          instead of entering a password.
        </Text>
        <br />
        <br />
        <FormControl isInvalid={!!numberError}> {/* isInvalid prop for error state */}
          <label className="roboto-bold" fontSize={8}>
            Phone number (10 digits)
          </label>
          <br />
          <Input
            border="1px solid black"
            w={400}
            h={10}
            onChange={(e) => {
              setnum(e.target.value);
              setNumberError(""); // Clear error when typing
            }}
            value={number} // Controlled component
            type="tel" // Use type="tel" for phone number input
            maxLength={10} // Enforce 10 digits
          />
          {numberError && <FormErrorMessage>{numberError}</FormErrorMessage>} {/* Display error message */}
          <br />
          <br />
          <label fontSize={8}>
            Message and data rates may apply. <br />
            View our mobile alert terms
          </label>
        </FormControl>
        <FormControl>
          {/* ChakraLink wrapping removed, using Button directly with onClick for validation */}
          <br />
          <Button
            w={400}
            type="submit"
            bg="#004F9A"
            borderRadius={20}
            color={"white"}
            cursor={"pointer"}
            onClick={formSubmit} // Call formSubmit for validation
            _hover={{ bg: "#003F80" }} // Added hover effect
          >
            Send code
          </Button>
        </FormControl>

        <br />
        <br />
        <Text>
          <u>Not now</u>
        </Text>
      </Box>
    </Box>
  );
};

export default OtpForm;

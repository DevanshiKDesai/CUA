import { Box, FormControl, HStack, Image, Input, PinInput, PinInputField, Text, useToast } from "@chakra-ui/react";
import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../AuthContext/AuthProvider";
import { Link as ReactRouterLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Link as ChakraLink } from "@chakra-ui/react";
import purchasePointLogo from "../assets/purchase-point-logo1.png";

const Pin = () => {
  // Destructure setAuth, name, number, and setSign from AuthContext
  const { setAuth, name, number, setSign } = useContext(AuthContext); // Added setSign
  const toast = useToast();
  const navigate = useNavigate();
  const [isVerifying, setIsVerifying] = useState(false); // New state to prevent multiple submissions

  // Effect to control the 'signin' state in AuthContext for Navbar visibility
  useEffect(() => {
    setSign(true); // Set signin to true when component mounts (to hide Navbar)

    // Cleanup function: Set signin back to false when component unmounts (to show Navbar again)
    return () => {
      setSign(false);
    };
  }, [setSign]); // Dependency array includes setSign


  // Effect to handle auto-redirection after 60 seconds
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

  return (
    <Box
      display={"flex"}
      flexDirection={"column"}
      alignItems={"center"}
      mt={15}
    >
      <Box display={"flex"} flexDirection={"column"} alignItems={"center"}>
        <Image src={purchasePointLogo} alt="Purchase Point logo" />
        <Text textAlign={"center"} className="roboto-bold" fontSize={20}>
          Enter verification code
        </Text>
        <Text textAlign={"center"} mt={5}>
          Please enter the 6 digit verification code <br />
          we sent to {number} {/* Display the phone number from context */}
        </Text>
        <br />
        <br />
        <FormControl>
          {/* Label text seems mismatched with PinInput below */}
          <label className="roboto-bold" fontSize={8}>
            Verification Code
          </label>
          <br />
          <HStack>
            {/* You might want to get the value of PinInput if you plan to verify it */}
            <PinInput defaultValue="">
              <PinInputField />
              <PinInputField />
              <PinInputField />
              <PinInputField />
              <PinInputField />
              <PinInputField />
            </PinInput>
          </HStack>
          <br />
          <br />
          <label fontSize={8}>
            Don't received it ?<u>Get another code</u>
          </label>
        </FormControl>
        <FormControl>
          <br />
          <Input
            w={400}
            type="submit"
            value={isVerifying ? "Verifying..." : "Verify number"} // Change button text
            bg="#009a2cff"
            borderRadius={20}
            color={"white"}
            cursor={isVerifying ? "not-allowed" : "pointer"} // Change cursor
            isDisabled={isVerifying} // Disable button when verifying
            onClick={() => {
              if (isVerifying) return; // Prevent multiple clicks
              setIsVerifying(true); // Start verifying state

              // Simulate an asynchronous operation for toast promise
              const examplePromise = new Promise((resolve, reject) => {
                setTimeout(() => {
                  setAuth(); // Authenticate the user
                  navigate("/"); // Navigate to home page

                  // Resolve the promise to trigger success toast
                  resolve(200);
                }, 5000); // Simulate 5-second delay
              });

              toast
                .promise(examplePromise, {
                  success: {
                    title: "Account created successfully.",
                    description: `Hi, ${name}!`, // Use the name from context
                  },
                  error: {
                    title: "Verification Failed",
                    description: "Something went wrong. Please try again.",
                  },
                  loading: {
                    title: "Verifying...",
                    description: "Please wait",
                  },
                })
                .then(() => {
                  setIsVerifying(false); // End verifying state on success
                  // The navigation happens within the promise, so no need for .then logic here for redirect
                })
                .catch((error) => {
                  console.error("Error during verification:", error);
                  setIsVerifying(false); // End verifying state on error
                });
            }}
          />
        </FormControl>
      </Box>
    </Box>
  );
};

export default Pin;

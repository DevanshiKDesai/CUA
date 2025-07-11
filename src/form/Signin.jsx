// File: src/form/Signin.jsx

import {
  Box,
  FormControl,
  Image,
  Input,
  Text,
  useToast,
  FormErrorMessage,
  Button,
  Spinner,
  Flex
} from "@chakra-ui/react";
import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../AuthContext/AuthProvider";
import { useNavigate } from "react-router-dom";

import { getUserByEmail } from '../api/userApi'; // Import the API function to check email existence

const Signin = () => {
  const { setEmail: setAuthContextEmail, setSign } = useContext(AuthContext); // Removed authState from destructuring
  const [emailInput, setEmailInput] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    setSign(true); // Indicate that a sign-in related component is active

    return () => {
      setSign(false); // Clean up when component unmounts
    };
  }, [setSign]);

  // Removed the useEffect that was causing immediate redirect if authState.isAuth was true.
  // The Signin page should now always render when navigated to.

  async function handleSubmitEmail() {
    setEmailError(""); // Clear previous errors

    if (!emailInput.trim()) {
      setEmailError("Email address is required.");
      toast({
        title: "Validation Error",
        description: "Please enter your email address.",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput)) {
      setEmailError("Please enter a valid email address.");
      toast({
        title: "Invalid Information",
        description: "Please enter a valid email address to continue.",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
      return;
    }

    setIsLoading(true); // Start loading spinner

    try {
      const user = await getUserByEmail(emailInput);
      
      // If user exists, navigate to login confirmation page
      setAuthContextEmail(emailInput); // Set email in AuthContext for Login.jsx
      toast({
        title: "Account Found",
        description: `Welcome back, ${user.first_name || user.email}! Redirecting to login.`,
        status: "info",
        duration: 2000,
        isClosable: true,
        position: "top",
      });
      navigate("/account/login"); // Navigate to the dedicated login confirmation page

    } catch (error) {
      // If error is 404 (Not Found), then email does not exist, redirect to create account
      if (error.response && error.response.status === 404) {
        setAuthContextEmail(emailInput); // Set email in AuthContext for AccountCreateForm
        toast({
          title: "No Account Found",
          description: "Redirecting to account creation.",
          status: "info",
          duration: 2000,
          isClosable: true,
          position: "top",
        });
        navigate("/account/create"); // Redirect to the create account form
      } else {
        // Handle other API errors
        console.error("Error checking email existence:", error.response?.data || error.message);
        toast({
          title: "Error",
          description: "Could not verify email. Please try again later.",
          status: "error",
          duration: 3000,
          isClosable: true,
          position: "top",
        });
      }
    } finally {
      setIsLoading(false); // Stop loading spinner
    }
  }

  return (
    <Box
      display={"flex"}
      flexDirection={"column"}
      alignItems={"center"}
      mt={15}
    >
      <Box display={"flex"} flexDirection={"column"} alignItems={"center"} border="1px solid black" p={10} mt={10}>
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
        <FormControl isInvalid={!!emailError}>
          <label className="roboto-bold" fontSize={10}>
            Email Address
          </label>
          <br />
          <Input
            border="1px solid black"
            w={400}
            h={20}
            onChange={(e)=>{
              setEmailInput(e.target.value);
              setEmailError(""); // Clear error on input change
            }}
            value={emailInput}
            type="email"
            placeholder="Enter your email address"
            isDisabled={isLoading}
          />
          {emailError && <FormErrorMessage>{emailError}</FormErrorMessage>}
          <br />
          <br />
        </FormControl>
        <FormControl >
          <Button
            w={400}
            type="submit"
            bg="#004F9A"
            borderRadius={20}
            color={"white"}
            cursor={"pointer"}
            onClick={handleSubmitEmail}
            _hover={{ bg: "#003F80" }}
            isDisabled={isLoading}
          >
            {isLoading ? (
              <Flex align="center" justify="center">
                <Spinner size="sm" mr={2} /> Checking...
              </Flex>
            ) : (
              "Continue"
            )}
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

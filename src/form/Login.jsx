// File: src/form/Login.jsx

import {
  Box,
  Button,
  Checkbox,
  FormControl,
  Image,
  Input,
  Text,
  HStack,
  FormErrorMessage,
  useToast,
  Spinner,
  Flex
} from "@chakra-ui/react";
import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../AuthContext/AuthProvider";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  
  const { authState, login, setSign, email: authContextEmail } = useContext(AuthContext); 
  
  const [isLoading, setIsLoading] = useState(false);

  const toast = useToast();

  useEffect(() => {
    setSign(true); // Indicate that a sign-in related component is active

    return () => {
      setSign(false); // Clean up when component unmounts
    };
  }, [setSign]);

  // Redirect to home if already authenticated (e.g., user navigates directly to /account/login while logged in)
  useEffect(() => {
    if (authState.isAuth) { 
      console.log("Login: Already authenticated, navigating to home page.");
      navigate("/");
    }
  }, [authState.isAuth, navigate]);

  // If email is not set in context (e.g., direct navigation to /account/login), redirect to sign-up to get email
  useEffect(() => {
    if (!authContextEmail) {
      console.warn("Login: No email in context, redirecting to initial signin.");
      navigate("/account/signUp"); 
    }
  }, [authContextEmail, navigate]);


  async function handleSignInConfirm() {
    console.log("Login: handleSignInConfirm initiated.");
    
    if (!authContextEmail) {
      toast({
        title: "Error",
        description: "Email not provided. Please go back and enter your email.",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
      console.error("Login: Email missing from context.");
      return;
    }

    setIsLoading(true); // Start loading spinner
    console.log("Login: Loading state set to true. Attempting login confirmation.");

    try {
      const loginResult = await login(authContextEmail); 
      
      if (loginResult.success) {
        console.log("Login: AuthProvider login successful.");
        toast({
          title: "Login Successful",
          description: `Welcome back, ${loginResult.user.first_name || authContextEmail}!`,
          status: "success",
          duration: 3000,
          isClosable: true,
          position: "top",
        });
        // No explicit navigate here, as authState.isAuth change will trigger the useEffect above
      } else {
        console.log("Login: AuthProvider login failed:", loginResult.message);
        toast({
          title: "Login Failed",
          description: loginResult.message || "Failed to log in. Please try again.",
          status: "error",
          duration: 3000,
          isClosable: true,
          position: "top",
        });
      }
      
    } catch (error) {
      console.error("Login: Error during login confirmation:", error.response?.data || error.message);
      toast({
        title: "Error",
        description: "An unexpected error occurred during login. Please try again later.",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
    } finally {
      setIsLoading(false); // Stop loading spinner
      console.log("Login: Loading state set to false.");
    }
  }

  // If user is already authenticated, return null to prevent rendering this form
  if (authState.isAuth) {
    return null; 
  }

  // If email is not in context, show a loading/redirect message
  if (!authContextEmail) {
    return (
      <Flex height="100vh" alignItems="center" justifyContent="center" flexDirection="column">
        <Spinner size="xl" color="blue.500" />
        <Text mt={4} fontSize="lg">Redirecting...</Text>
      </Flex>
    );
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
          Welcome back!
        </Text>
        <Text textAlign={"center"} mt={5}>
          Signing in as <u>{authContextEmail}</u>
        </Text>

        <br />
        <br />
        <FormControl>
          <label className="roboto-bold" fontSize={10}>
            Email address
          </label>
          <br />

          <Input
            pr="4.5rem"
            type="email"
            border="1px solid black"
            value={authContextEmail}
            w={400}
            isReadOnly
            bg="gray.100"
          />
          <br /><br />
        </FormControl>

        <Button
            w={400} 
            type="submit"
            onClick={handleSignInConfirm}
            bg="#004F9A"
            borderRadius={20}
            color={"white"}
            cursor={"pointer"}
            _hover={{ bg: "#003F80" }}
            isDisabled={isLoading} 
          >
            {isLoading ? (
              <Flex align="center" justify="center">
                <Spinner size="sm" mr={2} /> Signing In...
              </Flex>
            ) : (
              "Sign In" 
            )}
          </Button>

        <br />
        <Checkbox
          defaultChecked
          colorScheme="blue"
          isChecked={true}
          className="roboto-bold"
          mt={4}
        >
          Keep me signed in
        </Checkbox>
      </Box>
    </Box>
  );
};

export default Login;


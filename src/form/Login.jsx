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
import purchasePointLogo from "../assets/purchase-point-logo1.png";

const Login = () => {
  const navigate = useNavigate();
  
  const { authState, login, setSign, email: authContextEmail } = useContext(AuthContext); 
  
  const [isLoading, setIsLoading] = useState(false);

  const toast = useToast();

  useEffect(() => {
    setSign(true);

    return () => {
      setSign(false);
    };
  }, [setSign]);

  useEffect(() => {
    if (authState.isAuth) {
      console.log("Login: Already authenticated, navigating to home page.");
      navigate("/");
    }
  }, [authState.isAuth, navigate]);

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
      return;
    }

    setIsLoading(true);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        try {
          const loginResult = await login(authContextEmail, latitude, longitude);

          if (loginResult.success) {
            toast({
              title: "Login Successful",
              description: `Welcome back, ${loginResult.user.first_name || authContextEmail}!`,
              status: "success",
              duration: 3000,
              isClosable: true,
              position: "top",
            });
            navigate("/");
          } else {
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
          console.error("Login: Error during login confirmation:", error);
          toast({
            title: "Error",
            description: "Unexpected error during login.",
            status: "error",
            duration: 3000,
            isClosable: true,
            position: "top",
          });
        } finally {
          setIsLoading(false);
        }
      }, (err) => {
        console.error("Geolocation failed:", err);
        setIsLoading(false);
        toast({
            title: "Geolocation Error",
            description: "Could not retrieve your location. Login failed.",
            status: "error",
            duration: 3000,
            isClosable: true,
            position: "top",
        });
      });
    } else {
      console.error("Geolocation not supported");
      setIsLoading(false);
      toast({
        title: "Browser Error",
        description: "Geolocation is not supported by your browser. Login failed.",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
    }
  }

  if (authState.isAuth) {
    return null; 
  }

  if (!authContextEmail) {
    return (
      <Flex height="100vh" alignItems="center" justifyContent="center" flexDirection="column">
        <Spinner size="xl" color="green.500" />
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
        <Image
          src={purchasePointLogo}
          alt="Purchase Point logo"
          boxSize="150px" height="100px"// Optional: Adjust size as needed
          mb={2} // Optional: Add some margin below the logo
        />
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
            bg="#009a27ff"
            borderRadius={20}
            color={"white"}
            cursor={"pointer"}
            _hover={{ bg: "#008013ff" }}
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
          colorScheme="green"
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
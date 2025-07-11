// File: src/form/AccountCreateForm.jsx

import {
  Box,
  Button,
  Checkbox,
  FormControl,
  Image,
  Input,
  InputGroup,
  InputRightElement,
  Text,
  FormErrorMessage,
  useToast,
  Spinner,
  Flex
} from "@chakra-ui/react";
import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../AuthContext/AuthProvider";
import { Link as ReactRouterLink, useNavigate } from "react-router-dom";
import { Link as ChakraLink } from "@chakra-ui/react";

const AccountCreateForm = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const { email, register, setSign, authState } = useContext(AuthContext); // Added authState
  const [isLoading, setIsLoading] = useState(false);

  const [firstNameError, setFirstNameError] = useState("");
  const [lastNameError, setLastNameError] = useState("");

  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    setSign(true); // Indicate that a sign-in related component is active

    return () => {
      setSign(false); // Clean up when component unmounts
    };
  }, [setSign]);

  // Redirect to home if already authenticated
  useEffect(() => {
    if (authState.isAuth) {
      console.log("AccountCreateForm: Already authenticated, navigating to home.");
      navigate("/");
    }
  }, [authState.isAuth, navigate]);

  // If email is not set in context, redirect to sign-up to get email
  useEffect(() => {
    if (!email) {
      console.warn("AccountCreateForm: No email in context, redirecting to initial signin.");
      navigate("/account/signUp");
    }
  }, [email, navigate]);


  async function formSubmit() {
    setFirstNameError(""); // Clear previous errors
    setLastNameError("");

    let hasError = false;
    let toastDescription = "";

    if (!firstName.trim()) {
      setFirstNameError("First name is required.");
      toastDescription = "First name is required.";
      hasError = true;
    } else if (firstName.trim().length < 3) {
      setFirstNameError("First name must be at least 3 characters.");
      toastDescription = "First name must be at least 3 characters.";
      hasError = true;
    }

    if (!lastName.trim()) {
      setLastNameError("Last name is required.");
      if (!hasError) toastDescription = "Last name is required."; // Only set if no other error
      hasError = true;
    } else if (lastName.trim().length < 3) {
      setLastNameError("Last name must be at least 3 characters.");
      if (!hasError) toastDescription = "Last name must be at least 3 characters."; // Only set if no other error
      hasError = true;
    }

    if (hasError) {
      toast({
        title: "Validation Error",
        description: toastDescription || "Please fill in all required fields correctly.",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
      return;
    }

    setIsLoading(true); // Start loading spinner

    try {
      const result = await register(firstName, lastName, email);

      if (result.success) {
        toast({
          title: "Account Created!",
          description: "Redirecting to home page.",
          status: "success",
          duration: 2000,
          isClosable: true,
          position: "top",
        });
        // No explicit navigate here, as authState.isAuth change will trigger the useEffect above
      } else {
        toast({
          title: "Account Creation Failed",
          description: result.message || "Failed to create account. Please try again.",
          status: "error",
          duration: 5000,
          isClosable: true,
          position: "top",
        });
      }
    } catch (error) {
      console.error("Account creation API call failed:", error);
      toast({
        title: "Account Creation Failed",
        description: "An unexpected error occurred. Please try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "top",
      });
    } finally {
      setIsLoading(false); // Stop loading spinner
    }
  }

  // If user is already authenticated, return null to prevent rendering this form
  if (authState.isAuth) {
    return null;
  }

  // If email is not in context, show a loading/redirect message
  if (!email) {
    return (
      <Flex height="100vh" alignItems="center" justifyContent="center" flexDirection="column">
        <Spinner size="xl" color="blue.500" />
        <Text mt={4} fontSize="lg">Redirecting...</Text>
      </Flex>
    );
  }

  return (
    <Box display={"flex"} flexDirection={"column"} alignItems={"center"} mt={15}>
      <Box display={"flex"} flexDirection={"column"} alignItems={"center"} border="1px solid black" p={10} mt={10}>
        <Image src="https://i5.walmartimages.com/dfw/4ff9c6c9-d10e/k2-_ef2c8660-96ed-4f64-891d-329fa488c482.v1.png" alt="Walmart logo" />
        <Text textAlign={"center"} className="roboto-bold" fontSize={20}>
          Create your Walmart account
        </Text>
        <Text textAlign={"center"} mt={5}>
          Email Address <u>{email}</u>
        </Text>
        <br />
        <br />
        <FormControl isInvalid={!!firstNameError}>
          <label className="roboto-bold" fontSize={10} >
            First name
          </label>
          <br />
          <Input
            border="1px solid black"
            w={400}
            onChange={(e) => {
              setFirstName(e.target.value);
              setFirstNameError(""); // Clear error on input change
            }}
            value={firstName}
          />
          {firstNameError && <FormErrorMessage>{firstNameError}</FormErrorMessage>}
          <br /><br />
        </FormControl>

        <FormControl isInvalid={!!lastNameError}>
          <label className="roboto-bold" fontSize={10}>
            Last name
          </label>
          <br />
          <Input
            border="1px solid black"
            w={400}
            onChange={(e) => {
              setLastName(e.target.value);
              setLastNameError(""); // Clear error on input change
            }}
            value={lastName}
          />
          {lastNameError && <FormErrorMessage>{lastNameError}</FormErrorMessage>}
          <br /><br />
        </FormControl>

        <Button
          w={400}
          type="submit"
          bg="#004F9A"
          borderRadius={20}
          color={"white"}
          cursor={"pointer"}
          onClick={formSubmit}
          _hover={{ bg: "#003F80" }}
          isDisabled={isLoading}
        >
          {isLoading ? (
            <Flex align="center" justify="center">
              <Spinner size="sm" mr={2} /> Creating account...
            </Flex>
          ) : (
            "Create account"
          )}
        </Button>

        <br /><br />
        <Checkbox
          defaultChecked
          colorScheme="blue"
          isChecked={true}
          className="roboto-bold"
        >
          Keep me signed in
        </Checkbox>
        <br />
        <Text>
          Securing your personal information is our priority. <br />
          <u>See our privacy measures.</u>
        </Text>
      </Box>
    </Box>
  );
};

export default AccountCreateForm;

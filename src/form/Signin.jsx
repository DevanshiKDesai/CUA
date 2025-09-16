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
import { getUserByEmail } from '../api/userApi';
import validator from 'email-validator';
import purchasePointLogo from "../assets/purchase-point-logo1.png";

const Signin = () => {
  const { setEmail: setAuthContextEmail, setSign } = useContext(AuthContext);
  const [emailInput, setEmailInput] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    setSign(true);
    return () => {
      setSign(false);
    };
  }, [setSign]);

  async function handleSubmitEmail() {
    setEmailError("");

    // 1. Check if the input is empty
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

    // 2. Check the general email format (e.g., contains '@')
    if (!validator.validate(emailInput)) {
      setEmailError("Please enter a valid email address format.");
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

    // ✅ FIX: 3. Add a stricter check for common email domains
    const allowedDomainsRegex = /^[\w.-]+@(gmail\.com|yahoo\.(in|com)|outlook\.com|hotmail\.com|icloud\.com)$/i;
    if (!allowedDomainsRegex.test(emailInput)) {
        setEmailError("Please use an email from a major provider (e.g., Gmail, Yahoo, Outlook).");
        toast({
            title: "Unsupported Email Provider",
            description: "Please enter an email address from a supported provider to continue.",
            status: "warning",
            duration: 3000,
            isClosable: true,
            position: "top",
        });
        return;
    }


    setIsLoading(true);

    try {
      const user = await getUserByEmail(emailInput);
      
      setAuthContextEmail(emailInput);
      toast({
        title: "Account Found",
        description: `Welcome back, ${user.first_name || user.email}! Redirecting to login.`,
        status: "info",
        duration: 2000,
        isClosable: true,
        position: "top",
      });
      navigate("/account/login");

    } catch (error) {
      if (error.response && error.response.status === 404) {
        setAuthContextEmail(emailInput);
        toast({
          title: "No Account Found",
          description: "Redirecting to account creation.",
          status: "info",
          duration: 2000,
          isClosable: true,
          position: "top",
        });
        navigate("/account/create");
      } else {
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
      setIsLoading(false);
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
        <Image
          src={purchasePointLogo}
          alt="Purchase Point logo"
          boxSize="150px" height="100px"// Optional: Adjust size as needed
          mb={2} // Optional: Add some margin below the logo
        />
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
              setEmailError("");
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
            bg="#009a33ff"
            borderRadius={20}
            color={"white"}
            cursor={"pointer"}
            onClick={handleSubmitEmail}
            _hover={{ bg: "#008004ff" }}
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

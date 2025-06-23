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
  HStack, // Import HStack for horizontal alignment
  FormErrorMessage, // Import FormErrorMessage for validation feedback
  useToast, // Import useToast for notifications
} from "@chakra-ui/react";
import React, { useContext, useState, useEffect } from "react"; // Added useEffect
import { AuthContext } from "../AuthContext/AuthProvider";
import {
  Link as ReactRouterLink,
  useNavigate,
} from "react-router-dom";
import { Link as ChakraLink } from "@chakra-ui/react";

const Login = () => {
  const navigate = useNavigate();
  const [show, setShow] = React.useState(false);
  const handleClick = () => setShow(!show);
  // Re-added setSign for correct Navbar visibility control
  const { auth, email, setName, setAuth, setSign } = useContext(AuthContext);
  const [password, setPassWord] = useState("");
  const [localEmail, setLocalEmail] = useState("");

  // State for validation errors
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const toast = useToast(); // Initialize useToast

  // useEffect to control the 'signin' state in AuthContext for Navbar visibility
  useEffect(() => {
    setSign(true); // Set signin to true when Login component mounts (to hide Navbar)

    // Cleanup function: Set signin back to false when Login component unmounts (to show Navbar again)
    return () => {
      setSign(false);
    };
  }, [setSign]); // Dependency array includes setSign

  function formSubmit() {
    // Reset previous errors
    setEmailError("");
    setPasswordError("");

    let hasError = false;

    // Validate Email
    if (!localEmail.trim()) { // .trim() removes whitespace
      setEmailError("Email is required.");
      hasError = true;
    }

    // Validate Password
    if (!password.trim()) {
      setPasswordError("Password is required.");
      hasError = true;
    }

    if (hasError) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
      return; // Stop form submission if there are errors
    }

    // If no validation errors, proceed with login logic
    const storedUser = JSON.parse(localStorage.getItem("user-info")) || {};
    const storedPassword = JSON.parse(localStorage.getItem("user-passowrd")) || {};
    const storedName = JSON.parse(localStorage.getItem("name")) || {};
    const storedEmail = storedUser.email;

    if (storedEmail === localEmail && storedPassword.password === password) {
      setAuth();
      setName(storedName.n);
      setShow(false);
      navigate("/");
      toast({
        title: "Login Successful",
        description: "Welcome back!",
        status: "success",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
    } else {
        console.log("Invalid credentials or user not found in local storage.");
        toast({
          title: "Login Failed",
          description: "Invalid email or password. Please try again.",
          status: "error",
          duration: 3000,
          isClosable: true,
          position: "top",
        });
    }
  }

  // If already authenticated, redirect to home page
  if (auth) {
    navigate("/");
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
          User Login
        </Text>

        <br />
        <br />
        <FormControl isInvalid={!!emailError}> {/* Add isInvalid prop based on error state */}
          <label className="roboto-bold" fontSize={10}>
            Email
          </label>
          <br />

          <InputGroup size="md">
            <Input
              pr="4.5rem"
              type="email"
              border="1px solid black"
              onChange={(e) => {
                setLocalEmail(e.target.value);
                setEmailError(""); // Clear error when typing
              }}
              value={localEmail}
            />
          </InputGroup>
          {emailError && <FormErrorMessage>{emailError}</FormErrorMessage>} {/* Display error message */}
          <br /><br />
        </FormControl>

        <FormControl isInvalid={!!passwordError}> {/* Add isInvalid prop based on error state */}
          <label className="roboto-bold" fontSize={10}>
            Password
          </label>
          <br />
          <InputGroup size="md">
            <Input
              pr="4.5rem"
              type={show ? "text" : "password"}
              border="1px solid black"
              onChange={(e) => {
                setPassWord(e.target.value);
                setPasswordError(""); // Clear error when typing
              }}
              value={password}
            />
            <InputRightElement width="4.5rem">
              <Button h="1.75rem" size="sm" onClick={handleClick} bg="white">
                {show ? "Hide" : "Show"}
              </Button>
            </InputRightElement>
          </InputGroup>
          {passwordError && <FormErrorMessage>{passwordError}</FormErrorMessage>} {/* Display error message */}
          <br />
          <br />
        </FormControl>

        {/* Buttons wrapped in HStack for alignment */}
        <HStack mt={10} spacing={2} justifyContent="center">
          <Button
            w={195}
            type="submit"
            onClick={formSubmit}
            bg="#004F9A"
            borderRadius={20}
            color={"white"}
            cursor={"pointer"}
            _hover={{ bg: "#003F80" }}
          >
            Login
          </Button>

          <Button
            w={195}
            type="button"
            bg="white"
            borderRadius={20}
            color={"black"}
            cursor={"pointer"}
            onClick={() => navigate("/account/create")}
            border="1px solid black"
            _hover={{ bg: "gray.100" }}
          >
            Create account
          </Button>
        </HStack>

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

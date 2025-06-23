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
  FormErrorMessage, // Import FormErrorMessage for validation feedback
  useToast, // Import useToast for notifications
} from "@chakra-ui/react";
import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../AuthContext/AuthProvider";
import { Link as ReactRouterLink, useNavigate } from "react-router-dom";
import { Link as ChakraLink } from "@chakra-ui/react";

const AccountCreateForm = () => {
  const [show, setShow] = React.useState(false);
  const handleClick = () => setShow(!show);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  // Ensure 'email' is destructured here as it's needed for setName
  const { email, setName, setSign } = useContext(AuthContext);
  const [password, setPassword] = useState("");

  // State for validation errors
  const [firstNameError, setFirstNameError] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const toast = useToast();
  const navigate = useNavigate();

  // useEffect to control the 'signin' state in AuthContext for Navbar visibility
  useEffect(() => {
    setSign(true); // Set signin to true when component mounts (to hide Navbar)

    // Cleanup function: Set signin back to false when component unmounts (to show Navbar again)
    return () => {
      setSign(false);
    };
  }, [setSign]); // Dependency array includes setSign

  function formSubmit() {
    // Reset previous errors
    setFirstNameError("");
    setLastNameError("");
    setPasswordError("");

    let hasError = false;
    let toastDescription = "";

    // Validate First name
    if (!firstName.trim()) {
      setFirstNameError("First name is required.");
      toastDescription = "First name is required.";
      hasError = true;
    } else if (firstName.trim().length < 3) {
      setFirstNameError("First name must be at least 3 characters.");
      toastDescription = "First name must be at least 3 characters.";
      hasError = true;
    }

    // Validate Last name
    if (!lastName.trim()) {
      setLastNameError("Last name is required.");
      if (!hasError) toastDescription = "Last name is required.";
      hasError = true;
    } else if (lastName.trim().length < 3) {
      setLastNameError("Last name must be at least 3 characters.");
      if (!hasError) toastDescription = "Last name must be at least 3 characters.";
      hasError = true;
    }

    // Validate Password
    // Regex for at least 8 characters (alphanumeric) and at least one symbol
    const passwordRegex = /^(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])[0-9a-zA-Z!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]{8,}$/;

    if (!password.trim()) {
      setPasswordError("Password is required.");
      if (!hasError) toastDescription = "Password is required.";
      hasError = true;
    } else if (password.length < 8) {
      setPasswordError("Password must be at least 8 characters.");
      if (!hasError) toastDescription = "Password must be at least 8 characters.";
      hasError = true;
    } else if (!passwordRegex.test(password)) {
      setPasswordError("Password must contain at least one symbol.");
      if (!hasError) toastDescription = "Password must contain at least one symbol.";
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
      return; // Stop form submission if there are errors
    }

    // If all validations pass, proceed with storing data and navigating
    console.log("First Name:", firstName);
    console.log("Last Name:", lastName);

    // MODIFIED: Pass the 'email' from AuthContext as the third argument
    // This ensures the correct email is stored with user-info in localStorage
    setName(firstName + " " + lastName, password, email); // *** THIS IS THE CRITICAL CHANGE ***

    toast({
      title: "Account Created!",
      description: "Redirecting to OTP verification.",
      status: "success",
      duration: 2000,
      isClosable: true,
      position: "top",
    });

    navigate("/account/otp"); // Navigate to OTP page after successful submission
  }

  return (
    <Box display={"flex"} flexDirection={"column"} alignItems={"center"} mt={15}>
      <Box display={"flex"} flexDirection={"column"} alignItems={"center"}>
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
              setFirstNameError(""); // Clear error on change
            }}
            value={firstName} // Controlled component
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
              setLastName(e.target.value); // Capture last name
              setLastNameError(""); // Clear error on change
            }}
            value={lastName} // Controlled component
          />
          {lastNameError && <FormErrorMessage>{lastNameError}</FormErrorMessage>}
          <br /><br />
        </FormControl>

        <FormControl isInvalid={!!passwordError}>
          <label className="roboto-bold" fontSize={10}>
            Create Password
          </label>
          <br />
          <InputGroup size='md'>
            <Input
              pr='4.5rem'
              type={show ? 'text' : 'password'}
              border="1px solid black"
              onChange={(e) => {
                setPassword(e.target.value); // Use setPassword
                setPasswordError(""); // Clear error on change
              }}
              value={password} // Controlled component
            />
            <InputRightElement width='4.5rem'>
              <Button h='1.75rem' size='sm' onClick={handleClick} bg="white">
                {show ? 'Hide' : 'Show'}
              </Button>
            </InputRightElement>
          </InputGroup>
          {passwordError && <FormErrorMessage>{passwordError}</FormErrorMessage>}
          <br />
          <br />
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
        >
          Create account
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

import {

  Box,

  Button,

  Flex,

  HStack,

  Heading,

  Input,

  Select,

  Text,

  VStack,

  Divider,

  useToast,

  FormControl,

  FormLabel,

} from "@chakra-ui/react";

import { useContext, useState, useEffect, useMemo } from "react";

import { AuthContext } from "../AuthContext/AuthProvider";

import axios from 'axios';



const api = axios.create({

  baseURL: 'http://127.0.0.1:8000',

});



// All API functions remain the same

const createSession = async (sessionData) => {

  try {

    const res = await api.post('/sessions/', sessionData);

    return res.data;

  } catch (err) {

    throw err;

  }

};



const endSession = async (sessionId) => {

  try {

    const res = await api.patch(`/sessions/${sessionId}/end`);

    return res.data;

  } catch (err) {

    throw err;

  }

};



const fetchSession = async (sessionId) => {

  try {

    const res = await api.get(`/sessions/${sessionId}`);

    return res.data;

  } catch (err) {

    return null;

  }

};



const Checkout = () => {

  const { cartItems, authState } = useContext(AuthContext);

  const { user } = authState;

  const toast = useToast();



  const [step, setStep] = useState("shipping");

  const [paymentMethod, setPaymentMethod] = useState("Credit Card");

  const [sessionId, setSessionId] = useState(null);

  const [sessionData, setSessionData] = useState(null);



  // State for shipping and payment form inputs

  const [fullName, setFullName] = useState("");

  const [address, setAddress] = useState("");

  const [city, setCity] = useState("");

  const [postalCode, setPostalCode] = useState("");

  const [country, setCountry] = useState("");

  const [cardNumber, setCardNumber] = useState("");

  const [expiryDate, setExpiryDate] = useState("");

  const [cvv, setCvv] = useState("");

  const [upiId, setUpiId] = useState("");



  useEffect(() => {

    const startSession = async () => {

      // ✅ Only create a new session if one does not already exist

      if (user && user.user_id && !sessionId && !sessionData) {

        try {

          const session = await createSession({ user_id: user.user_id });

          setSessionId(session.session_id);

          setSessionData(session);

        } catch (error) {

          toast({

            title: "Session Error",

            description: "Failed to start a shopping session.",

            status: "error",

            duration: 3000,

            isClosable: true,

          });

        }

      }

    };

    startSession();



    // The cleanup is not necessary for this use case

  }, [user, toast, sessionId, sessionData]); // ✅ Added sessionData to dependencies to avoid unnecessary calls



  const calculateTotal = () => {

    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  };



  const isShippingFormValid = useMemo(() => {

    return fullName.trim() !== "" && address.trim() !== "" && city.trim() !== "" && postalCode.trim() !== "" && country.trim() !== "";

  }, [fullName, address, city, postalCode, country]);



  const isPaymentFormValid = useMemo(() => {

    if (cartItems.length === 0) return false;

    switch (paymentMethod) {

      case "Credit Card":

      case "Debit Card":

        const cardNumberRegex = /^\d{16}$/;

        const expiryDateRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;

        const cvvRegex = /^\d{3,4}$/;

        return cardNumberRegex.test(cardNumber.replace(/\s/g, "")) && expiryDateRegex.test(expiryDate) && cvvRegex.test(cvv);

      case "UPI":

        const upiRegex = /^[a-zA-Z0-9.\-]+@[a-zA-Z0-9.\-]+$/;

        return upiRegex.test(upiId);

      case "Cash on Delivery (COD)":

        return true;

      default:

        return false;

    }

  }, [paymentMethod, cardNumber, expiryDate, cvv, upiId, cartItems]);



  const handleNextStep = () => {

    if (isShippingFormValid) {

      setStep("payment");

    } else {

      toast({

        title: "Incomplete Form",

        description: "Please fill in all required shipping fields.",

        status: "error",

        duration: 3000,

        isClosable: true,

      });

    }

  };



  const handlePlaceOrder = async () => {

    if (!isPaymentFormValid || !user || cartItems.length === 0) {

      toast({

        title: "Validation Error",

        description: "Please check your form, authentication, and cart.",

        status: "error",

        duration: 3000,

        isClosable: true,

      });

      return;

    }



    try {

      // ✅ Step 1: End the session and get the updated data

      let finalSessionData = null;

      if (sessionId) {

        finalSessionData = await endSession(sessionId);

        setSessionData(finalSessionData);

      }

     

      // ✅ Step 2: Create the transaction

      const response = await fetch("http://127.0.0.1:8000/transactions/", {

        method: "POST",

        headers: { "Content-Type": "application/json" },

        body: JSON.stringify({

          user_id: user.user_id,

          average_purchase_value: calculateTotal(),

          purchase_frequency: 1,

          last_purchase_amount: calculateTotal(),

          payment_method: paymentMethod,

        }),

      });



      if (!response.ok) {

        throw new Error(`HTTP error! status: ${response.status}`);

      }



      const result = await response.json();



      toast({

        title: "Order Placed Successfully",

        description: "Your order has been placed successfully.",

        status: "success",

        duration: 3000,

        isClosable: true,

      });



      // ✅ Step 3: All done, now clear the session for a new one.

      // We only clear the state after both API calls succeed.

      setSessionId(null);

     

    } catch (error) {

      console.error("Failed to place order:", error);

      toast({

        title: "Order Failed",

        description: "There was an error placing your order.",

        status: "error",

        duration: 3000,

        isClosable: true,

      });

    }

  };



  const renderShippingForm = () => (

    <>

      <Heading size="md" mb={4}>Shipping Information</Heading>

      <VStack spacing={4} align="stretch">

        <FormControl isRequired>

          <FormLabel>Full Name</FormLabel>

          <Input placeholder="John Doe" value={fullName} onChange={(e) => setFullName(e.target.value)} />

        </FormControl>

        <FormControl isRequired>

          <FormLabel>Address</FormLabel>

          <Input placeholder="123 Main St" value={address} onChange={(e) => setAddress(e.target.value)} />

        </FormControl>

        <FormControl isRequired>

          <FormLabel>City</FormLabel>

          <Input placeholder="New York" value={city} onChange={(e) => setCity(e.target.value)} />

        </FormControl>

        <FormControl isRequired>

          <FormLabel>Postal Code</FormLabel>

          <Input placeholder="10001" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} />

        </FormControl>

        <FormControl isRequired>

          <FormLabel>Country</FormLabel>

          <Select placeholder="Select country" value={country} onChange={(e) => setCountry(e.target.value)}>

            <option>United States</option>

            <option>Canada</option>

            <option>United Kingdom</option>

            <option>India</option>

            <option>Australia</option>

            <option>Germany</option>

          </Select>

        </FormControl>

      </VStack>

      <Button mt={6} colorScheme="teal" width="full" onClick={handleNextStep} isDisabled={!isShippingFormValid}>

        Continue to Payment

      </Button>

    </>

  );



  const renderPaymentForm = () => (

    <>

      <Heading size="md" mb={4}>Payment Details</Heading>

      <VStack spacing={4} align="stretch">

        <FormControl isRequired>

          <FormLabel>Payment Method</FormLabel>

          <Select

            value={paymentMethod}

            onChange={(e) => setPaymentMethod(e.target.value)}

          >

            <option>Credit Card</option>

            <option>Debit Card</option>

            <option>UPI</option>

            <option>Cash on Delivery (COD)</option>

          </Select>

        </FormControl>



        {(paymentMethod === "Credit Card" || paymentMethod === "Debit Card") && (

          <>

            <FormControl isRequired>

              <FormLabel>Card Number</FormLabel>

              <Input

                placeholder="1234 5678 9012 3456"

                value={cardNumber}

                onChange={(e) => setCardNumber(e.target.value)}

              />

            </FormControl>

            <HStack spacing={4}>

              <FormControl isRequired>

                <FormLabel>Expiry Date</FormLabel>

                <Input

                  placeholder="MM/YY"

                  value={expiryDate}

                  onChange={(e) => setExpiryDate(e.target.value)}

                />

              </FormControl>

              <FormControl isRequired>

                <FormLabel>CVV</FormLabel>

                <Input

                  placeholder="123"

                  value={cvv}

                  onChange={(e) => setCvv(e.target.value)}

                />

              </FormControl>

            </HStack>

          </>

        )}



        {paymentMethod === "UPI" && (

          <FormControl isRequired>

            <FormLabel>UPI ID</FormLabel>

            <Input

              placeholder="yourname@bank"

              value={upiId}

              onChange={(e) => setUpiId(e.target.value)}

            />

          </FormControl>

        )}

      </VStack>

      <HStack mt={6} spacing={4}>

        <Button onClick={() => setStep("shipping")}>Back to Shipping</Button>

        <Button

          colorScheme="teal"

          width="full"

          onClick={handlePlaceOrder}

          isDisabled={!isPaymentFormValid}

        >

          Place Order

        </Button>

      </HStack>

    </>

  );



  return (

    <Flex

      direction={{ base: "column", md: "row" }}

      p={4}

      justify="center"

      align="start"

      gap={6}

    >

      <Box flex="1" maxW="600px" w="full">

        {step === "shipping" ? renderShippingForm() : renderPaymentForm()}

      </Box>



      <Box

        flex="1"

        maxW="400px"

        w="full"

        borderWidth="1px"

        borderRadius="lg"

        p={4}

      >

        <Heading size="md" mb={4}>

          Order Summary

        </Heading>

        <VStack spacing={4} align="stretch" mb={4}>

          <HStack justify="space-between">

            <Text>Session ID:</Text>

            <Text>{sessionData?.session_id || "N/A"}</Text>

          </HStack>

          <HStack justify="space-between">

            <Text>Start Time:</Text>

            <Text>{sessionData?.start_time ? new Date(sessionData.start_time).toLocaleString() : "N/A"}</Text>

          </HStack>

          <HStack justify="space-between">

            <Text>End Time:</Text>

            <Text>{sessionData?.end_time ? new Date(sessionData.end_time).toLocaleString() : "Pending"}</Text>

          </HStack>

        </VStack>

        <Divider />

        <VStack spacing={4} align="stretch" mt={4}>

          {cartItems.map((item) => (

            <HStack key={item.id} justify="space-between">

              <Text>

                {item.name} × {item.quantity}

              </Text>

              <Text>${(item.price * item.quantity).toFixed(2)}</Text>

            </HStack>

          ))}

          <Divider />

          <HStack justify="space-between">

            <Text fontWeight="bold">Total</Text>

            <Text fontWeight="bold">${calculateTotal().toFixed(2)}</Text>

          </HStack>

        </VStack>

      </Box>

    </Flex>

  );

};



export default Checkout;
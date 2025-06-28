// Checkout.jsx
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
import { useContext, useEffect, useRef } from "react";
import { CartContext } from "../context/CartContext";
import { TrackingContext } from "../context/TrackingContext";
import { TrackerRefContext } from "../App"; // ✅ import the tracker ref
import { sendBehavioralData } from "../api/behaviorApi";

const Checkout = () => {
  const { cartItems } = useContext(CartContext);
  const { sessionId } = useContext(TrackingContext);
  const trackerRef = useContext(TrackerRefContext); // ✅ live ref to tracker
  const toast = useToast();
  const hasSent = useRef(false); // ✅ prevent resending

  useEffect(() => {
    if (!trackerRef?.current || hasSent.current || !sessionId) return;

    const send = async () => {
      const behavior = trackerRef.current.getBehaviorData?.();
      if (!behavior) return;

      behavior.session_id = sessionId;

      try {
        await sendBehavioralData(behavior);
        hasSent.current = true;

        toast({
          title: "Behavioral data sent",
          status: "success",
          duration: 2000,
          isClosable: true,
        });
      } catch (err) {
        toast({
          title: "Error sending behavioral data",
          description: err.message,
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
    };

    send();
  }, [trackerRef, sessionId, toast]);

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handlePlaceOrder = () => {
    toast({
      title: "Order Placed",
      description: "Checkout complete.",
      status: "success",
      duration: 3000,
      isClosable: true,
    });
  };

  return (
    <Flex
      direction={{ base: "column", md: "row" }}
      p={4}
      justify="center"
      align="start"
      gap={6}
    >
      <Box flex="1" maxW="600px" w="full">
        <Heading size="md" mb={4}>Shipping Information</Heading>
        <VStack spacing={4} align="stretch">
          <FormControl isRequired>
            <FormLabel>Full Name</FormLabel>
            <Input placeholder="John Doe" />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Address</FormLabel>
            <Input placeholder="123 Main St" />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>City</FormLabel>
            <Input placeholder="New York" />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Postal Code</FormLabel>
            <Input placeholder="10001" />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Country</FormLabel>
            <Select placeholder="Select country">
              <option>United States</option>
              <option>Canada</option>
              <option>United Kingdom</option>
            </Select>
          </FormControl>
        </VStack>

        <Divider my={6} />

        <Heading size="md" mb={4}>Payment Details</Heading>
        <VStack spacing={4} align="stretch">
          <FormControl isRequired>
            <FormLabel>Card Number</FormLabel>
            <Input placeholder="1234 5678 9012 3456" />
          </FormControl>
          <HStack spacing={4}>
            <FormControl isRequired>
              <FormLabel>Expiry Date</FormLabel>
              <Input placeholder="MM/YY" />
            </FormControl>
            <FormControl isRequired>
              <FormLabel>CVV</FormLabel>
              <Input placeholder="123" />
            </FormControl>
          </HStack>
        </VStack>
      </Box>

      <Box flex="1" maxW="400px" w="full" borderWidth="1px" borderRadius="lg" p={4}>
        <Heading size="md" mb={4}>Order Summary</Heading>
        <VStack spacing={4} align="stretch">
          {cartItems.map((item) => (
            <HStack key={item.id} justify="space-between">
              <Text>{item.name} × {item.quantity}</Text>
              <Text>${(item.price * item.quantity).toFixed(2)}</Text>
            </HStack>
          ))}
          <Divider />
          <HStack justify="space-between">
            <Text fontWeight="bold">Total</Text>
            <Text fontWeight="bold">${calculateTotal().toFixed(2)}</Text>
          </HStack>
        </VStack>
        <Button
          mt={6}
          colorScheme="teal"
          width="full"
          onClick={handlePlaceOrder}
          isDisabled={cartItems.length === 0}
        >
          Place Order
        </Button>
      </Box>
    </Flex>
  );
};

export default Checkout;

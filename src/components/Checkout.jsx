// File: src/components/Checkout.jsx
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
import { useContext } from "react"; // Removed useRef, useEffect, useState as they are no longer needed for S.I.F.E.R. data sending
import { CartContext } from "../context/CartContext";
// Removed TrackingContext and TrackerRefContext imports as they are not directly used for S.I.F.E.R. data sending here
// Removed direct import of sendBehavioralData

const Checkout = () => {
  const { cartItems } = useContext(CartContext);
  const toast = useToast();

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handlePlaceOrder = () => { // No longer async, as S.I.F.E.R. calls are gone
    if (cartItems.length === 0) {
      toast({
        title: "Cart is Empty",
        description: "Please add items to your cart before placing an order.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    // This is where you'd typically integrate with your actual order processing backend
    // For S.I.F.E.R., the data was already sent when the user clicked "Checkout" from the cart.

    toast({
      title: "Order Placed",
      description: "Checkout complete.", // S.I.F.E.R. data was logged earlier.
      status: "success",
      duration: 3000,
      isClosable: true,
    });

    // Optional: Clear cart after successful order
    // clearCart(); // Assuming you have a clearCart function in CartContext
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

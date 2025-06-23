import {
  Box,
  Button,
  Flex,
  HStack,
  Heading,
  Image,
  Text,
  VStack,
  Divider,
  Input,
  Select,
  Checkbox,
  RadioGroup,
  Radio,
  Stack,
  FormControl,
  FormLabel,
  InputGroup,
  InputLeftElement
} from "@chakra-ui/react";
import { Link as ReactRouterLink } from 'react-router-dom';
import { Link as ChakraLink } from '@chakra-ui/react';
import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../AuthContext/AuthProvider"; // Adjust path if needed
import { FaCheckCircle } from 'react-icons/fa'; // For the step indicator

// Helper function to format currency
const formatCurrency = (amount) => {
  return `$${amount.toFixed(2)}`;
};

export const Checkout = () => {
  const { cartItems, subtotal, shipping, taxes, savings, estimatedTotal, cartCount } = useContext(AuthContext);

  // State to manage the current step in the checkout process
  const [currentStep, setCurrentStep] = useState(1); // 1: Shipping & Pickup, 2: Payment Method, 3: Review & Place Order

  // State for shipping address details
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [useAsBilling, setUseAsBilling] = useState(true); // Default to true

  // State for dynamic shipping options including calculated dates
  const [dynamicShippingOptions, setDynamicShippingOptions] = useState([]);

  // State for selected shipping option (ID)
  const [selectedShippingOption, setSelectedShippingOption] = useState('standard');

  // State for selected payment method
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');

  // Effect to calculate and set dynamic shipping options on component mount
  useEffect(() => {
    const getFormattedDate = (daysToAdd) => {
      const date = new Date();
      date.setDate(date.getDate() + daysToAdd);
      // Format to "Mon, Oct 27" example, or whatever localeString gives
      return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      });
    };

    // Current date for calculation reference: Friday, June 22, 2025
    const updatedShippingOptions = [
      { id: 'value', name: 'Value', price: 4.97, arrivesBy: getFormattedDate(5) },    // Arrives by approx. Wed, Jun 27
      { id: 'standard', name: 'Standard', price: 6.97, arrivesBy: getFormattedDate(3) }, // Arrives by approx. Mon, Jun 24
      { id: 'expedited', name: 'Expedited', price: 8.97, arrivesBy: getFormattedDate(2) }, // Arrives by approx. Sun, Jun 23
      { id: 'rush', name: 'Rush', price: 10.97, arrivesBy: getFormattedDate(1) },     // Arrives by approx. Sat, Jun 22
    ];
    setDynamicShippingOptions(updatedShippingOptions);
  }, []); // Run only once on component mount

  // Function to advance to the next step
  const handleContinue = () => {
    // Add basic validation for current step before proceeding
    if (currentStep === 1) {
      if (!firstName || !lastName || !addressLine1 || !zipCode || !phoneNumber) {
        alert('Please fill in all required shipping address fields.');
        return;
      }
    } else if (currentStep === 2) {
      if (!selectedPaymentMethod) {
        alert('Please select a payment method.');
        return;
      }
    }

    if (currentStep < 3) {
      setCurrentStep(prevStep => prevStep + 1);
    }
  };

  // Function to go back to the previous step (or return to cart from step 1)
  const handleGoBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prevStep => prevStep - 1);
    } else {
      // If on step 1, navigate back to cart
      // You would use useNavigate from react-router-dom here:
      // const navigate = useNavigate();
      // navigate('/cart');
      // For now, it will simply do nothing or you could add window.history.back()
    }
  };

  // Get selected shipping option details for order summary
  const currentShippingDetails = dynamicShippingOptions.find(opt => opt.id === selectedShippingOption);

  return (
    <VStack
      align="center"
      justify="center"
      w={{ base: "95%", md: "80%" }}
      margin="auto"
      mt={8}
      mb={10}
      spacing={8}
    >
      {/* Checkout Progress Bar */}
      <HStack w="full" justifyContent="space-around" alignItems="center" pb={8}>
        {['Shipping & Pickup', 'Payment Method', 'Review & Place Order'].map((stepName, index) => (
          <VStack key={stepName} spacing={1} flex="1">
            <Flex
              alignItems="center"
              justifyContent="center"
              boxSize="40px"
              borderRadius="full"
              bg={currentStep > index ? "blue.500" : "gray.200"}
              color={currentStep > index ? "white" : "gray.500"}
              border={currentStep === index + 1 ? "2px solid blue.500" : "none"}
            >
              {currentStep > index ? <FaCheckCircle /> : <Text fontSize="md" fontWeight="bold">{index + 1}</Text>}
            </Flex>
            <Text fontSize={{ base: "xs", sm: "sm" }} textAlign="center" color={currentStep >= index + 1 ? "blue.700" : "gray.600"} fontWeight={currentStep === index + 1 ? "bold" : "normal"}>
              {stepName}
            </Text>
          </VStack>
        ))}
      </HStack>


      <HStack
        alignItems="flex-start"
        justifyContent="space-between"
        spacing={{ base: 4, md: 8 }}
        w="full"
        flexDirection={{ base: "column", md: "row" }}
      >
        {/* Left Column: Main Checkout Content */}
        <VStack w={{ base: "100%", md: "65%" }} spacing={6} p={5} bg="white" borderRadius="lg" boxShadow="md">
          {/* Step 1: Shipping & Pickup */}
          {currentStep === 1 && (
            <VStack w="full" align="flex-start" spacing={5}>
              <Heading as="h2" size="lg">Enter a shipping address</Heading>
              <FormControl id="firstName" isRequired>
                <FormLabel>First Name</FormLabel>
                <Input placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} borderRadius="md" />
              </FormControl>
              <FormControl id="lastName" isRequired>
                <FormLabel>Last Name</FormLabel>
                <Input placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} borderRadius="md" />
              </FormControl>
              <FormControl id="addressLine1" isRequired>
                <FormLabel>Address Line 1</FormLabel>
                <Input placeholder="Address Line 1" value={addressLine1} onChange={(e) => setAddressLine1(e.target.value)} borderRadius="md" />
              </FormControl>
              <FormControl id="addressLine2">
                <FormLabel>Address Line 2 (optional)</FormLabel>
                <Input placeholder="Address Line 2" value={addressLine2} onChange={(e) => setAddressLine2(e.target.value)} borderRadius="md" />
              </FormControl>
              <FormControl id="zipCode" isRequired>
                <FormLabel>ZIP Code</FormLabel>
                <HStack>
                  <Input placeholder="ZIP Code" value={zipCode} onChange={(e) => setZipCode(e.target.value)} borderRadius="md" />
                  <Button variant="outline" borderRadius="md">Enter ZIP for city and state</Button>
                </HStack>
              </FormControl>
              <FormControl id="phoneNumber" isRequired>
                <FormLabel>Phone Number</FormLabel>
                <InputGroup>
                  <InputLeftElement pointerEvents="none" children={<Text color="gray.500">(555)</Text>} />
                  <Input type="tel" placeholder="555-5555" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} borderRadius="md" pl="5rem" />
                </InputGroup>
              </FormControl>
              <Checkbox isChecked={useAsBilling} onChange={(e) => setUseAsBilling(e.target.checked)}>
                Use this as billing address
              </Checkbox>

              <Divider my={6} />

              <Heading as="h2" size="lg">Choose a shipping option</Heading>
              <RadioGroup onChange={setSelectedShippingOption} value={selectedShippingOption} w="full">
                <Stack direction={{ base: "column", sm: "row" }} spacing={4} wrap="wrap" justify="space-evenly">
                  {dynamicShippingOptions.map((option) => ( // Using dynamicShippingOptions
                    <Box
                      key={option.id}
                      p={4}
                      border="1px solid"
                      borderColor={selectedShippingOption === option.id ? "blue.500" : "gray.200"}
                      borderRadius="md"
                      cursor="pointer"
                      onClick={() => setSelectedShippingOption(option.id)}
                      flex="1"
                      minW={{ base: "100%", sm: "200px" }}
                      textAlign="center"
                      bg={selectedShippingOption === option.id ? "blue.50" : "white"}
                    >
                      <Radio value={option.id} isChecked={selectedShippingOption === option.id}>
                        <VStack align="center" spacing={1}>
                          <Text fontWeight="bold">{option.name}</Text>
                          <Text fontSize="sm" color="gray.600">Arrives by</Text>
                          <Text fontSize="sm" color="gray.600">{option.arrivesBy}</Text>
                          <Text fontWeight="bold">{formatCurrency(option.price)}</Text>
                          {selectedShippingOption === option.id && (
                            <Button size="sm" colorScheme="blue" variant="solid" mt={2}>Selected</Button>
                          )}
                          {selectedShippingOption !== option.id && (
                            <Button size="sm" colorScheme="blue" variant="outline" mt={2}>Select</Button>
                          )}
                        </VStack>
                      </Radio>
                    </Box>
                  ))}
                </Stack>
              </RadioGroup>

              <Button
                w="full"
                bg="#004F9A"
                borderRadius={20}
                color="white"
                _hover={{ bg: "#003a7a" }}
                onClick={handleContinue}
                mt={8}
              >
                Continue
              </Button>
            </VStack>
          )}

          {/* Step 2: Payment Method */}
          {currentStep === 2 && (
            <VStack w="full" align="flex-start" spacing={5}>
              <Heading as="h2" size="lg">Payment Method</Heading>
              <FormControl id="paymentMethod" isRequired>
                <FormLabel>Select Payment Method</FormLabel>
                <Select
                  placeholder="Choose your payment method"
                  value={selectedPaymentMethod}
                  onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                  borderRadius="md"
                >
                  <option value="upi">UPI</option>
                  <option value="debit_card">Debit Card</option>
                  <option value="credit_card">Credit Card</option>
                  <option value="netbanking">Net Banking</option>
                  <option value="cod">Cash on Delivery (COD)</option>
                </Select>
              </FormControl>
              {/* Add more payment form fields here based on selected method in a real app */}

              <HStack w="full" spacing={4} mt={8}>
                <Button variant="outline" onClick={handleGoBack} borderRadius="20">
                  Go Back
                </Button>
                <Button
                  flex="1"
                  bg="#004F9A"
                  borderRadius={20}
                  color="white"
                  _hover={{ bg: "#003a7a" }}
                  onClick={handleContinue}
                  isDisabled={!selectedPaymentMethod} // Disable if no payment method is selected
                >
                  Continue
                </Button>
              </HStack>
            </VStack>
          )}

          {/* Step 3: Review & Place Order */}
          {currentStep === 3 && (
            <VStack w="full" align="flex-start" spacing={5}>
              <Heading as="h2" size="lg">Review & Place Order</Heading>
              <Text fontSize="md">
                Please review your order details, shipping address, and payment method below.
              </Text>
              <Box w="full" p={4} border="1px solid gray.200" borderRadius="md">
                <Heading size="md" mb={2}>Shipping Information</Heading>
                <Text>Name: {firstName} {lastName}</Text>
                <Text>Address: {addressLine1}, {addressLine2 && `${addressLine2}, `}{zipCode}</Text>
                <Text>Phone: {phoneNumber}</Text>
                <Text>Shipping Option: {currentShippingDetails?.name} ({currentShippingDetails?.arrivesBy})</Text>
              </Box>
              <Box w="full" p={4} border="1px solid gray.200" borderRadius="md">
                <Heading size="md" mb={2}>Payment Method</Heading>
                <Text>Selected Method: {selectedPaymentMethod.replace('_', ' ').toUpperCase() || 'Not selected'}</Text>
              </Box>
              {/* You would typically display all cart items and totals here again for final review */}
              <Text fontSize="md" fontWeight="bold">
                Final Estimated Total: {formatCurrency(estimatedTotal)}
              </Text>

              <HStack w="full" spacing={4} mt={8}>
                <Button variant="outline" onClick={handleGoBack} borderRadius="20">
                  Go Back
                </Button>
                <Button
                  flex="1"
                  bg="#004F9A"
                  borderRadius={20}
                  color="white"
                  _hover={{ bg: "#003a7a" }}
                  onClick={() => alert("Order Placed! (This is a demo. No real order was placed.)")} // Placeholder for placing order
                >
                  Place Order
                </Button>
              </HStack>
            </VStack>
          )}
        </VStack>

        {/* Right Column: Order Summary */}
        <Box
          w={{ base: "100%", md: "40%" }}
          bg="white"
          p={6}
          borderRadius={8}
          boxShadow="md"
          position={{ md: "sticky" }}
          top={{ md: "100px" }}
          alignSelf="flex-start"
        >
          <Flex justifyContent="space-between" alignItems="center" mb={4}>
            <Heading as="h3" size="md">Order Summary</Heading>
            <ChakraLink as={ReactRouterLink} to="/home/cart" textDecoration="underline" _hover={{ color: "blue.700" }} fontSize="sm">
              Return to cart
            </ChakraLink>
          </Flex>

          <Divider mb={4} />

          {/* Display selected shipping option */}
          {currentShippingDetails && (
            <Box mb={4}>
              {/* This line is changed to be dynamic */}
              <Text fontWeight="bold">{currentShippingDetails.name} shipping</Text>
              <Text fontSize="sm" color="gray.600">Item (Arrives by {currentShippingDetails.arrivesBy})</Text>
            </Box>
          )}

          {cartItems.length === 0 ? (
            <Text>No items in cart.</Text>
          ) : (
            cartItems.map((item) => (
              <Flex key={item.id} justifyContent="space-between" alignItems="center" mb={2}>
                <Text fontSize="sm">{item.name}</Text>
                <HStack spacing={2}>
                  <Text fontSize="sm" marginRight={3}>Qty: {item.quantity}</Text>
                  <Text fontSize="sm" fontWeight="bold">{formatCurrency(item.price * item.quantity)}</Text>
                </HStack>
              </Flex>
            ))
          )}

          <Divider my={4} />

          <VStack spacing={2} align="stretch">
            <Flex justifyContent="space-between" alignItems="center">
              <Text>Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'})</Text>
              <Text>{formatCurrency(subtotal)}</Text>
            </Flex>
            <Flex justifyContent="space-between" alignItems="center">
              <Text>Savings</Text>
              <Text color="green.600">-{formatCurrency(savings)}</Text>
            </Flex>
            <Flex justifyContent="space-between" alignItems="center">
              <Text>Shipping</Text>
              <Text>{subtotal > 0 && shipping > 0 ? formatCurrency(shipping) : "Free"}</Text>
            </Flex>
            <Flex justifyContent="space-between" alignItems="center">
              <Text>Taxes</Text>
              <Text>{subtotal > 0 ? formatCurrency(taxes) : "Calculated at checkout"}</Text>
            </Flex>
          </VStack>

          <Divider my={4} />

          <Flex justifyContent="space-between" alignItems="center">
            <Text fontWeight="bold" fontSize="lg">Estimated total</Text>
            <Text fontWeight="bold" fontSize="lg" color="green.600">{formatCurrency(estimatedTotal)}</Text>
          </Flex>
        </Box>
      </HStack>
    </VStack>
  );
};
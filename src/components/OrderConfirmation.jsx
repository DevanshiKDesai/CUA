import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Box, Heading, Text, Button, VStack, Divider, Flex } from '@chakra-ui/react';

const OrderConfirmation = () => {
  const location = useLocation();
  const orderId = location.state?.orderId;

  return (
    <Flex justify="center" align="center" minH="80vh" p={4}>
      <Box 
        p={8} 
        borderWidth="1px" 
        borderRadius="lg" 
        boxShadow="lg"
        textAlign="center"
        maxW="md"
        w="full"
      >
        <VStack spacing={4}>
          <Heading as="h1" size="xl" color="teal.500">
            Thank You For Your Order!
          </Heading>
          <Text fontSize="lg">
            Your order has been placed successfully.
          </Text>
          <Divider />
          {orderId ? (
            <Text fontSize="md">
              Your Order ID is: <strong>{orderId}</strong>
            </Text>
          ) : (
            <Text fontSize="md">
              Please check your email for the order confirmation details.
            </Text>
          )}
          <Button as={Link} to="/" colorScheme="teal" mt={4}>
            Continue Shopping
          </Button>
        </VStack>
      </Box>
    </Flex>
  );
};

export default OrderConfirmation;

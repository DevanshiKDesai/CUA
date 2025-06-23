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
  useToast // Import useToast for notifications
} from "@chakra-ui/react";
import { Link as ReactRouterLink } from 'react-router-dom';
import { Link as ChakraLink } from '@chakra-ui/react';
import { useContext, useState, useEffect } from "react"; // Import useState and useEffect

import { CiHeart } from "react-icons/ci";
import { GoPlus, GoDash } from "react-icons/go";
import { AuthContext } from "../AuthContext/AuthProvider"; // Adjust path if needed

// Helper function to format currency
const formatCurrency = (amount) => {
  return `$${amount.toFixed(2)}`;
};

export const Cart = () => {
  const toast = useToast(); // Initialize useToast

  const {
    authState,             // Used for checkout button login check
    cartItems,             // The array of products in the cart
    cartCount,             // Total number of items (sum of quantities)
    updateQuantity,        // Function to change quantity
    removeItem,            // Function to remove an item
    addToCart,             // Function to add a product (used for recommended items)
    subtotal,              // Pre-calculated subtotal
    shipping,              // Pre-calculated shipping cost
    taxes,                 // Pre-calculated taxes
    savings,               // Pre-calculated savings
    estimatedTotal,        // Pre-calculated total
    clearCart,             // Function to clear the entire cart (now correctly implemented in AuthProvider)
    allAvailableProducts,  // Access to all products for recommendations
  } = useContext(AuthContext);

  // Add this console log for debugging the auth state
  console.log("Cart Component: authState.isAuth =", authState?.isAuth);
  console.log("Cart Component: Will attempt to go to =", authState?.isAuth ? "/product/checkout" : "/account/login");


  // State for dynamic estimated delivery date
  const [estimatedDeliveryDate, setEstimatedDeliveryDate] = useState("");
  // State for dynamically generated recommended products
  const [dynamicRecommendedProducts, setDynamicRecommendedProducts] = useState([]);

  // Effect to calculate and set the estimated delivery date
  useEffect(() => {
    const today = new Date();
    const deliveryDate = new Date(today);
    deliveryDate.setDate(today.getDate() + 3); // Add 3 days for estimated delivery

    const formattedDate = deliveryDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
    setEstimatedDeliveryDate(formattedDate);
  }, []); // Run only once on component mount

  // Effect to generate dynamic recommended products based on cart items
  useEffect(() => {
    // Extract unique categories from items currently in the cart
    const cartCategories = [...new Set(cartItems.map(item => item.category))];

    let newRecommendations = [];
    const maxRecommendations = 3; // CHANGED: Limit the number of recommendations to 3

    // Prioritize recommendations based on cart categories
    if (cartCategories.length > 0) {
      // Filter all available products to find those that:
      // 1. Are in one of the cart categories
      // 2. Are NOT already in the cart
      const potentialRecommendations = allAvailableProducts.filter(product =>
        cartCategories.includes(product.category) &&
        !cartItems.some(cartItem => cartItem.id === product.id)
      );

      // Randomly select up to maxRecommendations from the potential list
      // Use a temporary array to pick items without modifying the original
      let tempPotential = [...potentialRecommendations];
      while (newRecommendations.length < maxRecommendations && tempPotential.length > 0) {
        const randomIndex = Math.floor(Math.random() * tempPotential.length);
        newRecommendations.push(tempPotential.splice(randomIndex, 1)[0]);
      }
    }

    // If not enough category-based recommendations, or cart is empty,
    // fill with general popular/sponsored items from the initial `allAvailableProducts` list.
    // Ensure we don't add duplicates already picked.
    if (newRecommendations.length < maxRecommendations) {
      const generalRecommendations = allAvailableProducts.filter(product =>
        !newRecommendations.some(rec => rec.id === product.id) && // Don't add if already in newRecommendations
        !cartItems.some(cartItem => cartItem.id === product.id) // Don't add if already in cart
      );

      let tempGeneral = [...generalRecommendations];
      while (newRecommendations.length < maxRecommendations && tempGeneral.length > 0) {
        const randomIndex = Math.floor(Math.random() * tempGeneral.length);
        newRecommendations.push(tempGeneral.splice(randomIndex, 1)[0]);
      }
    }

    setDynamicRecommendedProducts(newRecommendations);
  }, [cartItems, allAvailableProducts]); // Re-run when cartItems or allAvailableProducts change

  // Function to handle clearing the cart
  const handleClearCart = () => {
    if (cartItems.length > 0) {
      clearCart(); // Call the clearCart function from AuthContext
      toast({
        title: "Cart cleared.",
        description: "All items have been removed from your cart.",
        status: "info",
        duration: 3000,
        isClosable: true,
        position: "top", // Position the clear cart toast at the top
      });
    } else {
      toast({
        title: "Cart is already empty.",
        status: "warning",
        duration: 2000,
        isClosable: true,
        position: "top",
      });
    }
  };

  return (
    <HStack
      alignItems="flex-start"
      justifyContent="left"
      spacing={{ base: 4, md: 8 }}
      w={{ base: "95%", md: "80%" }}
      margin="auto"
      mt={20}
      flexDirection={{ base: "column", md: "row" }}
    >
      {/* Left Column: Cart Items and clear cart option */}
      <VStack w={{ base: "100%", md: "65%" }} spacing={6}>
        <Box w="100%">
          <Flex alignItems="center" mb={4} justifyContent="space-between">
            <Flex alignItems="center">
              <Heading as="h1" size={{ base: "xl", md: "2xl" }}>
                Cart
              </Heading>
              <Text fontSize={{ base: "md", md: "lg" }} ml={2}>
                ({cartCount} {cartCount === 1 ? 'item' : 'items'})
              </Text>
            </Flex>
            {/* Clear Cart Button */}
            {cartItems.length > 0 && ( // Only show if cart is not empty
              <Button
                variant="outline"
                colorScheme="red"
                size="sm"
                onClick={handleClearCart}
                borderRadius="md"
              >
                Clear Cart
              </Button>
            )}
          </Flex>
        </Box>

        {/* Dynamic Cart Items Display */}
        <VStack w="100%" spacing={4}>
          {cartItems.length === 0 ? (
            <Box p={5} bg="white" borderRadius={8} boxShadow="sm" w="100%">
              <Text fontSize="xl" textAlign="center" py={10}>
                Your cart is empty. Start shopping!
              </Text>
            </Box>
          ) : (
            cartItems.map((item) => (
              <Box key={item.id} w="100%" bg="white" borderRadius={8} boxShadow="sm" p={5}>
                {/* Shipping info header */}
                <Box bg="#F2F8FD" borderRadius={8} p={3} mb={4}>
                  <Flex alignItems="center">
                    <Image src="https://i5.walmartimages.com/dfw/63fd9f59-1b5e/5452ae02-a31f-4ef1-9a45-62ac0b06c13b/v1/mci-shipping.svg" alt="Shipping icon" width="24px" mr={3} />
                    <Box fontSize={{ base: "md", md: "lg" }} className="roboto-bold">
                      Shipping, arrives by {estimatedDeliveryDate} <br />{" "} {/* Dynamic date */}
                      <ChakraLink as={ReactRouterLink} to="/address-change" textDecoration="underline" _hover={{ color: "blue.700" }}>
                        95829
                      </ChakraLink>
                    </Box>
                  </Flex>
                </Box>

                {/* Product Details */}
                <Flex direction={{ base: "column", sm: "row" }} alignItems="center" justifyContent="space-between" mb={4}>
                  <Image
                    src={item.image}
                    alt={item.name}
                    boxSize={{ base: "100px", md: "150px" }}
                    objectFit="contain"
                    mr={{ base: 0, sm: 4 }}
                    mb={{ base: 4, sm: 0 }}
                    // Add onerror to display placeholder if image fails to load
                    onError={(e) => {
                      e.target.onerror = null; // Prevent infinite loop if placeholder also fails
                      e.target.src = `https://placehold.co/150x150/EEEEEE/AAAAAA?text=Image+Not+Found`;
                    }}
                  />
                  <VStack align="flex-start" flex="1" spacing={1}>
                    <Text fontSize={{ base: "lg", md: "xl" }} fontWeight="bold">
                      {item.name}
                    </Text>
                    <Text fontSize="sm" color="gray.600">
                      Sold by <u>eCosmetics</u>
                    </Text>
                    <Text fontSize="sm" fontWeight="bold">
                      Fulfilled by Walmart
                    </Text>
                    {item.isBestSeller && (
                      <Button fontSize="xs" height={6} colorScheme="blue" variant="outline" mt={1}>
                        Best seller
                      </Button>
                    )}
                  </VStack>
                  <Text fontSize={{ base: "lg", md: "xl" }} fontWeight="bold" color="green.600" mt={{ base: 4, sm: 0 }}>
                    {formatCurrency(item.price * item.quantity)}
                  </Text>
                </Flex>

                {/* Quantity and Actions */}
                <Flex justifyContent="space-between" alignItems="center" mt={4}>
                  <HStack spacing={2}>
                    <Button
                      borderRadius="full"
                      size="sm"
                      onClick={() => updateQuantity(item.id, -1)}
                      isDisabled={item.quantity <= 1}
                    >
                      <GoDash />
                    </Button>
                    <Text fontSize="lg" fontWeight="bold">
                      {item.quantity}
                    </Text>
                    <Button
                      borderRadius="full"
                      size="sm"
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      <GoPlus />
                    </Button>
                  </HStack>
                  <HStack spacing={4}>
                    <Button variant="link" colorScheme="gray" onClick={() => removeItem(item.id)}>
                      Remove
                    </Button>
                    <Button variant="link" colorScheme="gray" leftIcon={<CiHeart />}>
                      Save for later
                    </Button>
                  </HStack>
                </Flex>
              </Box>
            ))
          )}
        </VStack>

        {/* Recommended with your order section */}
        <Box borderRadius={8} bg="white" boxShadow="sm" w="100%" p={5} mt={10}>
          <Text fontSize={{ base: "lg", md: "xl" }} className="roboto-bold" mb={5}>
            Recommended with your order
          </Text>
          <Flex
            w="100%"
            justifyContent={{ base: "space-around", md: "space-evenly" }}
            mt={5}
            flexWrap="wrap"
            gap={4}
          >
            {/* Using dynamicRecommendedProducts */}
            {dynamicRecommendedProducts.length > 0 ? (
              dynamicRecommendedProducts.map(product => (
                <VStack
                  key={product.id}
                  border="1px solid #eee"
                  borderRadius={8}
                  p={3}
                  width={{ base: "45%", md: "200px" }}
                  maxWidth="200px" // Ensure consistent sizing
                  alignItems="center"
                  textAlign="center"
                >
                  <Flex w="100%" justifyContent="flex-end" fontSize="xl">
                    <CiHeart />
                  </Flex>
                  <Image
                    src={product.image}
                    alt={product.name}
                    boxSize="100px"
                    objectFit="contain"
                    mb={2}
                    // Add onerror to display placeholder if image fails to load
                    onError={(e) => {
                      e.target.onerror = null; // Prevent infinite loop if placeholder also fails
                      e.target.src = `https://placehold.co/100x100/EEEEEE/AAAAAA?text=Image+Not+Found`;
                    }}
                  />
                  {product.isSponsored && <Text fontSize="xs" color="gray.500" mb={1}>Sponsored</Text>}
                  {/* Display product name for recommended items */}
                  <Text fontSize="sm" noOfLines={2} mb={1} px={1}>
                    {product.name}
                  </Text>
                  <Text fontSize="lg" fontWeight="bold">{formatCurrency(product.price)}</Text>
                  <Button
                    border="1px solid black"
                    borderRadius={20}
                    bg="white"
                    size="sm"
                    mt={2}
                    leftIcon={<GoPlus />}
                    onClick={() => {
                        addToCart(product);
                        toast({
                            title: `${product.name} added to cart!`,
                            status: "success",
                            duration: 1500,
                            isClosable: true,
                            position: "bottom-right",
                        });
                    }}
                  >
                    Add
                  </Button>
                </VStack>
              ))
            ) : (
              <Text py={5} color="gray.500">No recommendations available at this time.</Text>
            )}
          </Flex>
        </Box>
      </VStack>

      {/* Right Column: Order Summary */}
      <Box
        w={{ base: "100%", md: "25%" }}
        bg="white"
        p={6}
        borderRadius={8}
        boxShadow="md"
        // Changed position from 'sticky' to 'fixed' to keep it visible during scroll.
        // Adjusted 'right' to position it relative to the viewport.
        position={{ md: "fixed" }}
        top={{ md: "200px" }}
        right={{ md: "40px" }} // Example: 40px from the right edge of the viewport
        zIndex={1000}
        // alignSelf is not applicable when position is fixed as it's removed from flow.
        // alignSelf="flex-start"
      >
        <Box w="100%" display="block">
          <Button
            as={ReactRouterLink}
            to={authState?.isAuth ? "/product/checkout" : "/account/login"}
            w="100%"
            bg="#004F9A"
            borderRadius={20}
            color="white"
            _hover={{ bg: "#003a7a" }}
            textDecoration="none"
            _focus={{ boxShadow: "none" }}
            isDisabled={cartItems.length === 0} // Disable checkout if cart is empty
          >
            Continue to checkout
          </Button>
        </Box>

        <Text textAlign="center" fontSize="sm" mt={3} mb={5}>
          For the best shopping experience{" "}
          <ChakraLink as={ReactRouterLink} to="/account/login" textDecoration="underline" _hover={{ color: "blue.700" }}>
            sign in
          </ChakraLink>
        </Text>

        <Divider mb={4} />

        {/* Billing Details - Using pre-calculated values from context */}
        <VStack spacing={2} align="stretch">
          <Flex justifyContent="space-between" alignItems="center">
            <Text fontWeight="bold">Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'})</Text>
            <Text fontWeight="bold" color="green.600">{formatCurrency(subtotal)}</Text>
          </Flex>
          <Flex justifyContent="space-between" alignItems="center">
            <Text fontWeight="bold">Savings</Text>
            <Text fontWeight="bold" color="green.600">-{formatCurrency(savings)}</Text>
          </Flex>
          <Flex justifyContent="space-between" alignItems="center">
            {/* Conditional text for Shipping line */}
            <Text>
              Shipping
              {subtotal > 0 && shipping > 0 && " (below $35.00 minimum)"} {/* Only show minimum text if subtotal is positive and shipping is charged */}
            </Text>
            {/* Display shipping cost only if subtotal > 0 and shipping > 0, otherwise "Free" */}
            <Text>{subtotal > 0 ? formatCurrency(shipping) : "Free"}</Text>
          </Flex>
          <Flex justifyContent="space-between" alignItems="center">
            <Text fontWeight="bold">Taxes</Text>
            {/* Display taxes only if subtotal is greater than 0, else "Calculated at checkout" */}
            <Text>{subtotal > 0 ? formatCurrency(taxes) : "Calculated at checkout"}</Text>
          </Flex>
        </VStack>

        <Divider my={4} />

        <Flex justifyContent="space-between" alignItems="center">
          <Text fontWeight="bold" fontSize="xl">Estimated total</Text>
          <Text fontWeight="bold" fontSize="xl" color="green.600">{formatCurrency(estimatedTotal)}</Text>
        </Flex>
      </Box>
    </HStack>
  );
};

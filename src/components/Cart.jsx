// File: src/components/Cart.jsx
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
  useToast,
  Spinner,
} from "@chakra-ui/react";
import { Link as ReactRouterLink, useNavigate } from 'react-router-dom';
import { Link as ChakraLink } from '@chakra-ui/react';
import { useContext, useState, useEffect, useRef } from "react";

import { CiHeart } from "react-icons/ci";
import { GoPlus, GoDash } from "react-icons/go";
import { AuthContext } from "../AuthContext/AuthProvider";
import { TrackerRefContext } from "../App";
import purchasePointLogo from "../assets/purchase-point-logo1.png";


const formatCurrency = (amount) => {
  return `$${amount.toFixed(2)}`;
};

export const Cart = () => {
  const toast = useToast();
  const navigate = useNavigate();

  const {
    authState,
    cartItems,
    cartCount,
    updateQuantity,
    removeItem,
    addToCart,
    subtotal,
    shipping,
    taxes,
    savings,
    estimatedTotal,
    clearCart,
    allAvailableProducts,
  } = useContext(AuthContext);

  const trackerRef = useContext(TrackerRefContext);
  const [isSubmittingSiferData, setIsSubmittingSiferData] = useState(false);
  const [isTrackerReady, setIsTrackerReady] = useState(false);

  useEffect(() => {
    if (trackerRef.current && trackerRef.current.triggerSiferDataSubmission) {
      console.log("Cart: UserActivityTracker ref is ready.");
      setIsTrackerReady(true);
    } else {
      console.log("Cart: UserActivityTracker ref not yet ready.");
      setIsTrackerReady(false);
    }
  }, [trackerRef.current]);

  const [estimatedDeliveryDate, setEstimatedDeliveryDate] = useState("");
  const [dynamicRecommendedProducts, setDynamicRecommendedProducts] = useState([]);

  useEffect(() => {
    const today = new Date();
    const deliveryDate = new Date(today);
    deliveryDate.setDate(today.getDate() + 3);

    const formattedDate = deliveryDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
    setEstimatedDeliveryDate(formattedDate);
  }, []);

  // ✅ --- START: IMPROVED RECOMMENDATION LOGIC --- ✅
  useEffect(() => {
    const maxRecommendations = 3;
    let newRecommendations = [];

    // Helper function to check if a product is already in the cart or recommendations
    const isExcluded = (product) => 
        cartItems.some(cartItem => cartItem.id === product.id) || 
        newRecommendations.some(rec => rec.id === product.id);

    // 1. Prioritize products from the same category as items in the cart
    const cartCategories = [...new Set(cartItems.map(item => item.category).filter(Boolean))];
    if (cartCategories.length > 0) {
      const potentialProducts = allAvailableProducts
        .filter(product => !isExcluded(product) && cartCategories.includes(product.category))
        // Sort by popularity (using reviews as a proxy)
        .sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
      
      newRecommendations.push(...potentialProducts.slice(0, maxRecommendations));
    }

    // 2. If we still need more, fill with general best-sellers from the entire store
    if (newRecommendations.length < maxRecommendations) {
      const needed = maxRecommendations - newRecommendations.length;
      
      const generalBestSellers = [...allAvailableProducts]
        .filter(product => !isExcluded(product)) // Make sure not to add duplicates
        .sort((a, b) => (b.reviews || 0) - (a.reviews || 0)); // Sort all products by reviews
      
      newRecommendations.push(...generalBestSellers.slice(0, needed));
    }

    setDynamicRecommendedProducts(newRecommendations.slice(0, maxRecommendations));
  }, [cartItems, allAvailableProducts]);
  // ✅ --- END: IMPROVED RECOMMENDATION LOGIC --- ✅

  const handleClearCart = () => {
    if (cartItems.length > 0) {
      clearCart();
      toast({
        title: "Cart cleared.",
        description: "All items have been removed from your cart.",
        status: "info",
        duration: 3000,
        isClosable: true,
        position: "top",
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

  const handleContinueToCheckout = async () => {
    console.log("Cart: Continue to checkout button clicked.");

    if (cartItems.length === 0) {
      toast({
        title: "Cart is Empty",
        description: "Please add items to your cart before checking out.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    if (!isTrackerReady) {
      toast({
        title: "System Not Ready",
        description: "Tracking system is still initializing. Please wait a moment and try again.",
        status: "info",
        duration: 3000,
        isClosable: true,
      });
      console.error("Cart: UserActivityTracker is not ready.");
      return;
    }

    // This logic correctly navigates without sending premature transaction data
    const redirectTo = authState?.isAuth ? "/checkout" : "/account/login";
    navigate(redirectTo);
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
            {cartItems.length > 0 && (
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
                <Box bg="#F2F8FD" borderRadius={8} p={3} mb={4}>
                  <Flex alignItems="center">
                    <Image src={purchasePointLogo} alt="Shipping icon" width="24px" mr={3} />
                    <Box fontSize={{ base: "md", md: "lg" }} className="roboto-bold">
                      Shipping, arrives by {estimatedDeliveryDate} <br />{" "}
                      <ChakraLink as={ReactRouterLink} to="/address-change" textDecoration="underline" _hover={{ color: "green.700" }}>
                        95829
                      </ChakraLink>
                    </Box>
                  </Flex>
                </Box>
                <Flex direction={{ base: "column", sm: "row" }} alignItems="center" justifyContent="space-between" mb={4}>
                  {/* ✅ FIX: Wrapped product image in a link */}
                  <ReactRouterLink to={`/product/${item.id}`}>
                    <Image
                      src={item.image}
                      alt={item.name}
                      boxSize={{ base: "100px", md: "150px" }}
                      objectFit="contain"
                      mr={{ base: 0, sm: 4 }}
                      mb={{ base: 4, sm: 0 }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://placehold.co/150x150/EEEEEE/AAAAAA?text=Image+Not+Found`;
                      }}
                    />
                  </ReactRouterLink>
                  <VStack align="flex-start" flex="1" spacing={1}>
                    {/* ✅ FIX: Wrapped product title in a link */}
                    <ChakraLink as={ReactRouterLink} to={`/product/${item.id}`} _hover={{ textDecoration: 'underline' }}>
                      <Text fontSize={{ base: "lg", md: "xl" }} fontWeight="bold">
                        {item.name}
                      </Text>
                    </ChakraLink>
                    <Text fontSize="sm" color="gray.600">
                      Sold by <u>eCosmetics</u>
                    </Text>
                    <Text fontSize="sm" fontWeight="bold">
                      Fulfilled by Purchase Point
                    </Text>
                    {item.isBestSeller && (
                      <Button fontSize="xs" height={6} colorScheme="green" variant="outline" mt={1}>
                        Best seller
                      </Button>
                    )}
                  </VStack>
                  <Text fontSize={{ base: "lg", md: "xl" }} fontWeight="bold" color="green.600" mt={{ base: 4, sm: 0 }}>
                    {formatCurrency(item.price * item.quantity)}
                  </Text>
                </Flex>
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
            {dynamicRecommendedProducts.length > 0 ? (
              dynamicRecommendedProducts.map(product => (
                <Box
                  key={product.id}
                  as={ReactRouterLink}
                  to={`/product/${product.id}`}
                  _hover={{ textDecoration: 'none' }}
                >
                  <VStack
                    border="1px solid #eee"
                    borderRadius={8}
                    p={3}
                    width={{ base: "45%", md: "200px" }}
                    maxWidth="200px"
                    alignItems="center"
                    textAlign="center"
                    cursor="pointer"
                    _hover={{ boxShadow: "md", transform: "scale(1.02)" }}
                    transition="all 0.2s ease-in-out"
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
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://placehold.co/100x100/EEEEEE/AAAAAA?text=Image+Not+Found`;
                      }}
                    />
                    {product.isSponsored && <Text fontSize="xs" color="gray.500" mb={1}>Sponsored</Text>}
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
                      onClick={(e) => {
                        e.preventDefault(); // Prevents link navigation
                        e.stopPropagation(); // Stops click from bubbling up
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
                </Box>
              ))
            ) : (
              <Text py={5} color="gray.500">No recommendations available at this time.</Text>
            )}
          </Flex>
        </Box>
      </VStack>

      <Box
        w={{ base: "100%", md: "25%" }}
        bg="white"
        p={6}
        borderRadius={8}
        boxShadow="md"
        position={{ md: "sticky" }}
        top={{ md: "100px" }}
        zIndex={10}
      >
        <Box w="100%" display="block">
          <Button
            w="100%"
            bg="#009a15ff"
            borderRadius={20}
            color="white"
            _hover={{ bg: "#007a0aff" }}
            textDecoration="none"
            _focus={{ boxShadow: "none" }}
            isDisabled={cartItems.length === 0 || isSubmittingSiferData || !isTrackerReady}
            onClick={handleContinueToCheckout}
          >
            {isSubmittingSiferData ? (
              <HStack>
                <Spinner size="sm" /> <Text>Processing...</Text>
              </HStack>
            ) : (
              "Continue to checkout"
            )}
          </Button>
        </Box>

        <Text textAlign="center" fontSize="sm" mt={3} mb={5}>
          For the best shopping experience{" "}
          <ChakraLink as={ReactRouterLink} to="/account/login" textDecoration="underline" _hover={{ color: "green.700" }}>
            sign in
          </ChakraLink>
        </Text>

        <Divider mb={4} />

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
            <Text>
              Shipping
              {subtotal > 0 && shipping > 0 && " (below $35.00 minimum)"}
            </Text>
            <Text>{subtotal > 0 ? formatCurrency(shipping) : "Free"}</Text>
          </Flex>
          <Flex justifyContent="space-between" alignItems="center">
            <Text fontWeight="bold">Taxes</Text>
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


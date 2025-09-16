// src/pages/ProductDetails.jsx

import React, { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Box, Image, Text, Flex, Heading, Stack, Divider, Button, Spinner, Center, useToast } from "@chakra-ui/react";
import { AuthContext } from "../AuthContext/AuthProvider";

const ProductDetails = () => {
  const { productId } = useParams();
  const { allAvailableProducts, addToCart } = useContext(AuthContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    setLoading(true);
    const foundProduct = allAvailableProducts.find(p => String(p.id) === String(productId));
    setProduct(foundProduct);
    setLoading(false);
  }, [productId, allAvailableProducts]);

  const handleAddToCart = () => {
    if (product && product.inStock !== false) {
      addToCart(product);
      toast({
        title: "Product added.",
        description: `${product.title || product.name} has been added to your cart.`,
        status: "success",
        duration: 3000,
        isClosable: true,
        position: "bottom-right",
      });
    } else {
      toast({
        title: "Out of Stock",
        description: "This product is currently out of stock.",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "bottom-right",
      });
    }
  };

  if (loading) {
    return (
      <Center p={10} mt={20}>
        <Spinner size="xl" />
        <Text ml={4}>Loading product details...</Text>
      </Center>
    );
  }

  if (!product) {
    return (
      <Box p={5} textAlign="center" mt={20}>
        <Heading size="md" mb={2}>Product not found</Heading>
        <Text>The product with ID "{productId}" could not be found.</Text>
        <Text>Please check the link or return to the <Link to="/" style={{ textDecoration: 'underline', color: 'green' }}>home page</Link>.</Text>
      </Box>
    );
  }

  return (
    <Box p={10} mt={20}>
      <Flex wrap="wrap" gap={10} align="flex-start">
        <Box flex="1" minW="300px">
          <Image src={product.image} alt={product.title || product.name} borderRadius="md" boxShadow="md" boxSize="400px" objectFit="contain" mx="auto" />
        </Box>
        <Box flex="2" minW="300px">
          <Heading mb={3}>{product.title || product.name}</Heading>
          <Text fontSize="2xl" fontWeight="bold" color="green.600" mb={3}>
            ${product.price ? product.price.toFixed(2) : 'N/A'}
          </Text>
          <Text mb={3}>{product.description || 'No description available.'}</Text>
          <Divider my={3} />
          <Stack spacing={2}>
            {product.category && <Text><b>Category:</b> {product.category}</Text>}
            <Text><b>In Stock:</b> {product.inStock !== false ? "Yes" : "No"}</Text>
          </Stack>
          <Divider my={3} />
          <Button colorScheme="teal" onClick={handleAddToCart} isDisabled={product.inStock === false}>
            {product.inStock !== false ? "Add to Cart" : "Out of Stock"}
          </Button>
        </Box>
      </Flex>
    </Box>
  );
};

export default ProductDetails;
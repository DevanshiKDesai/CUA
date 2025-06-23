// src/pages/ProductDetails.jsx
import React, { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Box,
  Image,
  Text,
  Flex,
  Heading,
  Stack,
  Divider,
  Button,
  Spinner,
  Center,
  useToast,
} from "@chakra-ui/react";
import { AuthContext } from "../AuthContext/AuthProvider";

// Import product data directly from the components where they are defined
// Make sure these paths are correct relative to ProductDetails.jsx
import { products as product2Products } from "./Smartphone";
// --- CORRECTED IMPORT PATH HERE ---
import { packingProducts, festivalProducts } from "../components/Sunglasses"; // Import from Product5.jsx directly
import { productList as product4Products } from "./KristanShampoo";
import { productList as mainProductList } from "../data/products"; // Assuming this is your main product list

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useContext(AuthContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    setLoading(true);

    const allProducts = [
      ...mainProductList,
      ...product2Products,
      ...product4Products,
      ...packingProducts, // Now correctly imported
      ...festivalProducts, // Now correctly imported
    ];

    // --- START DEBUGGING LOGS ---
    console.log("ProductDetails: Searching for ID:", id);
    console.log("ProductDetails: Consolidated All Products for Search:", allProducts);
    // --- END DEBUGGING LOGS ---

    const foundProduct = allProducts.find((p) => String(p.id) === String(id));

    setProduct(foundProduct);
    setLoading(false);

    // --- FINAL DEBUGGING LOG ---
    console.log("ProductDetails: Found Product:", foundProduct);
  }, [id]);

  const handleAddToCart = () => {
    if (product && product.inStock) {
      addToCart(product);

      toast({
        title: "Product added.",
        description: `${product.title || product.name} has been added to your cart.`,
        status: "success",
        duration: 3000,
        isClosable: true,
        position: "bottom-right",
      });
    } else if (product && !product.inStock) {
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
      <Center p={10} mt={20}> {/* Added mt for spacing from fixed navbar */}
        <Spinner size="xl" />
        <Text ml={4}>Loading product details...</Text>
      </Center>
    );
  }

  if (!product) {
    return (
      <Box p={5} textAlign="center" mt={20}> {/* Added mt for spacing from fixed navbar */}
        <Heading size="md" mb={2}>Product not found</Heading>
        <Text>The product with ID "{id}" could not be found in our catalog.</Text>
        <Text>Please ensure the link is correct or try navigating from the <Link to="/products" style={{ textDecoration: 'underline', color: 'blue' }}>products page</Link>.</Text>
      </Box>
    );
  }

  return (
    <Box p={10} mt={20}> {/* Added mt for spacing from fixed navbar */}
      <Flex wrap="wrap" gap={10} align="flex-start">
        <Box flex="1" minW="300px">
          <Image
            src={product.image}
            alt={product.title || product.name}
            borderRadius="md"
            boxShadow="md"
            boxSize="400px"
            objectFit="contain"
            mx="auto"
          />
        </Box>

        <Box flex="2" minW="300px">
          <Heading mb={3}>{product.title || product.name}</Heading>
          <Text fontSize="2xl" fontWeight="bold" color="green.600" mb={3}>
            ${product.price ? product.price.toFixed(2) : 'N/A'}
            {product.originalPrice && (
              <Text as="span" ml={2} textDecoration="line-through" color="gray.500" fontSize="lg">
                ${product.originalPrice.toFixed(2)}
              </Text>
            )}
          </Text>
          <Text mb={3}>{product.description || 'No description available.'}</Text>

          <Divider my={3} />

          <Stack spacing={2}>
            {product.id && <Text><b>ID:</b> {product.id}</Text>}
            {product.brand && <Text><b>Brand:</b> {product.brand}</Text>}
            {product.category && <Text><b>Category:</b> {product.category}</Text>}
            {product.material && <Text><b>Material:</b> {product.material}</Text>}
            {product.sizes && product.sizes.length > 0 && <Text><b>Sizes:</b> {product.sizes.join(", ")}</Text>}
            {product.color && <Text><b>Color:</b> {product.color}</Text>}
            {product.delivery && <Text><b>Delivery:</b> {product.delivery}</Text>}
            {product.returnPolicy && <Text><b>Return Policy:</b> {product.returnPolicy}</Text>}
            {product.rating && product.reviews && (
              <Text><b>Rating:</b> {`${product.rating} ⭐ (${product.reviews} reviews)`}</Text>
            )}
            {typeof product.isSponsored === 'boolean' && (
              <Text><b>Sponsored:</b> {product.isSponsored ? "Yes" : "No"}</Text>
            )}
            {typeof product.inStock === 'boolean' && (
              <Text><b>In Stock:</b> {product.inStock ? "Yes" : "No"}</Text>
            )}
          </Stack>

          <Divider my={3} />

          <Button colorScheme="teal" onClick={handleAddToCart} isDisabled={!product.inStock}>
            {product.inStock ? "Add to Cart" : "Out of Stock"}
          </Button>
        </Box>
      </Flex>
    </Box>
  );
};

export default ProductDetails;
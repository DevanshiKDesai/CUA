import {
  Box,
  Button,
  Circle,
  Flex,
  HStack, // Kept in case you need it for future layouts, though not directly used in the main Flex here.
  Image,
  Text,
  useToast,
  Heading,
  SimpleGrid
} from "@chakra-ui/react";
import React, { useContext, useState } from "react";
import { GoPlus } from "react-icons/go";
import { CiHeart } from "react-icons/ci";
import { LiaGreaterThanSolid } from "react-icons/lia";
import { AuthContext } from "../AuthContext/AuthProvider";
import { Link, useNavigate } from "react-router-dom";
import { productList } from "../data/products"; // Ensure this path is correct

const formatCurrency = (amount) => {
  return `$${parseFloat(amount).toFixed(2)}`;
};

// Renamed from Products1 to ProductListLoop
export const ProductListLoop = () => {
  const toast = useToast();
  const { addToCart } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showAllProducts, setShowAllProducts] = useState(false);

  // Display only 8 products initially, or all when "View All" is clicked
  const displayedProducts = showAllProducts ? productList : productList.slice(0, 8);

  const handleAddToCart = (product) => {
    addToCart({
      id: product.id,
      name: product.title, // Use product.title for name
      price: product.price,
      image: product.image,
      description: product.description,
      category: product.category, // Include category for recommendations if available in productList
    });
    toast({
      title: `${product.title} added to cart!`,
      status: "success",
      duration: 2000,
      isClosable: true,
      position: "bottom-right",
    });
  };

  const toggleShowAllProducts = () => {
    setShowAllProducts(!showAllProducts);
  };

  return (
    <Box p={4} mt={10}> {/* Added mt for spacing from fixed navbar */}
      <Heading as="h2" size="lg" mb={6}>
        {showAllProducts ? "All Products" : "Featured Products"}
      </Heading>

      <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} spacing={5}>
        {displayedProducts.map((product) => (
          <Box
            key={product.id}
            border="1px solid #e2e8f0"
            borderRadius="md"
            p={3}
            textAlign="center"
            bg="white"
            boxShadow="sm"
            _hover={{ boxShadow: "md", transform: "scale(1.02)" }}
            transition="all 0.2s"
          >
            <Flex justifyContent="flex-end">
              <Circle 
                size="30px" 
                bg="white" 
                _hover={{ bg: "gray.100" }} 
                cursor="pointer"
              >
                <CiHeart size={20} />
              </Circle>
            </Flex>

            {/* Link to individual product detail page */}
            <Link to={`/product/${product.id}`}>
              <Box h="180px" display="flex" alignItems="center" justifyContent="center">
                <Image
                  src={product.image}
                  alt={product.title}
                  maxH="100%"
                  maxW="100%"
                  objectFit="contain"
                />
              </Box>
            </Link>

            <Box mt={3}>
              <Text fontWeight="bold" noOfLines={1}>{product.title}</Text>
              <Flex justifyContent="center" alignItems="center" mt={1}>
                <Text color="green.600" fontWeight="bold">
                  {formatCurrency(product.price)}
                </Text>
                {product.originalPrice && (
                  <Text ml={2} color="gray.500" textDecoration="line-through">
                    {formatCurrency(product.originalPrice)}
                  </Text>
                )}
              </Flex>
              <Text fontSize="sm" color="gray.600" noOfLines={2} mt={1}>
                {product.description}
              </Text>
              <Button
                mt={3}
                size="sm"
                leftIcon={<GoPlus />}
                onClick={() => handleAddToCart(product)}
                width="full"
                variant="outline"
              >
                Add to Cart
              </Button>
            </Box>
          </Box>
        ))}
      </SimpleGrid>

      {!showAllProducts && (
        <Flex justifyContent="center" mt={8}>
          <Button
            onClick={toggleShowAllProducts}
            rightIcon={<LiaGreaterThanSolid />}
            colorScheme="blue"
            variant="outline"
          >
            View All Products
          </Button>
        </Flex>
      )}
    </Box>
  );
};

export default ProductListLoop;

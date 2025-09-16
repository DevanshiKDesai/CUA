// src/components/ProductListLoop.jsx

import {
  Box,
  Button,
  Circle,
  Flex,
  Image,
  Text,
  useToast,
  Heading,
  SimpleGrid,
} from "@chakra-ui/react";
import React, { useContext, useState } from "react";
import { GoPlus } from "react-icons/go";
import { CiHeart } from "react-icons/ci";
import { LiaGreaterThanSolid } from "react-icons/lia";
import { AuthContext } from "../AuthContext/AuthProvider";
import { Link } from "react-router-dom";
import { productList } from "../data/products";

const formatCurrency = (amount) => {
  return `$${parseFloat(amount).toFixed(2)}`;
};

export const ProductListLoop = () => {
  const toast = useToast();
  const { addToCart } = useContext(AuthContext);
  const [showAllProducts, setShowAllProducts] = useState(false);

  const displayedProducts = showAllProducts
    ? productList
    : productList.slice(0, 8);

  const handleAddToCart = (product, event) => {
    event.preventDefault();
    event.stopPropagation();

    addToCart(product);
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
    <Box p={4} mt={10}>
      <Heading as="h2" size="lg" mb={6}>
        {showAllProducts ? "All Products" : "Featured Products"}
      </Heading>

      <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} spacing={5}>
        {displayedProducts.map((product) => (
          <Box
            key={product.id}
            as={Link}
            to={`/product/${product.id}`}
            border="1px solid #e2e8f0"
            borderRadius="md"
            p={3}
            textAlign="center"
            bg="white"
            boxShadow="sm"
            _hover={{ boxShadow: "md", transform: "scale(1.02)" }}
            transition="all 0.2s"
            textDecoration="none"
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

            <Box
              h="180px"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <Image
                src={product.image}
                alt={product.title}
                maxH="100%"
                maxW="100%"
                objectFit="contain"
              />
            </Box>

            <Box mt={3} h="180px"> {/* Added fixed height for consistency */}
              <Text fontWeight="bold" noOfLines={1}>
                {product.title}
              </Text>

              {/* ✨ ADDED THIS SECTION FOR DESCRIPTION */}
              <Text fontSize="sm" color="gray.600" noOfLines={3} mt={1} h="60px">
                {product.description || "No description available."}
              </Text>
              {/* ✨ END OF ADDED SECTION */}

              <Flex justifyContent="center" alignItems="center" mt={2}>
                <Text color="green.600" fontWeight="bold">
                  {formatCurrency(product.price)}
                </Text>
                {product.originalPrice && (
                  <Text
                    ml={2}
                    color="gray.500"
                    textDecoration="line-through"
                    fontSize="sm"
                  >
                    {formatCurrency(product.originalPrice)}
                  </Text>
                )}
              </Flex>
              <Button
                mt={3}
                size="sm"
                leftIcon={<GoPlus />}
                onClick={(e) => handleAddToCart(product, e)}
                width="full"
                variant="outline"
              >
                Add to Cart
              </Button>
            </Box>
          </Box>
        ))}
      </SimpleGrid>

      {productList.length > 8 && (
        <Flex justifyContent="center" mt={8}>
          <Button
            onClick={toggleShowAllProducts}
            rightIcon={<LiaGreaterThanSolid />}
            colorScheme="green"
            variant="outline"
          >
            {showAllProducts ? "Show Less" : "View All Products"}
          </Button>
        </Flex>
      )}
    </Box>
  );
};

export default ProductListLoop;
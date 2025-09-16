import React, { useContext } from 'react';
import { useParams, Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  Box,
  Heading,
  Text,
  Image,
  SimpleGrid,
  Button,
  VStack,
  HStack,
  useToast,
} from '@chakra-ui/react';
// ❌ DO NOT import a partial list like this: import { productList } from '../data/products';
import { AuthContext } from '../AuthContext/AuthProvider'; // ✅ ALWAYS use the context for data

const CategoryProductsPage = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  
  // ✅ FIX #1: Get the complete 'allAvailableProducts' list from the context.
  // This is the only way to find ALL products from every file.
  const { addToCart, allAvailableProducts } = useContext(AuthContext);

  // Your filtering logic now works correctly because it uses the complete list.
  const filteredProducts = allAvailableProducts.filter(
    (product) => product.category && product.category.toLowerCase() === categoryName.toLowerCase()
  );

  const handleAddToCart = (product) => {
    addToCart({
      id: product.id,
      name: product.title,
      price: product.price,
      image: product.image,
      description: product.description,
    });

    toast({
      title: "Added to Cart!",
      description: `${product.title} has been added to your cart.`,
      status: "success",
      duration: 2000,
      isClosable: true,
      position: "bottom-right",
    });
  };

  if (!filteredProducts.length) {
    return (
      <Box p={10} textAlign="center" mt={20}>
        <Heading size="lg" mb={4}>No Products Found for "{categoryName}"</Heading>
        <Text>It seems there are no items in this category yet. Please check back later!</Text>
        <Button mt={5} onClick={() => navigate('/')}>Back to Home</Button>
      </Box>
    );
  }

  return (
    <Box p={{ base: 4, md: 8 }} maxWidth="1200px" mx="auto" mt={20}>
      <Heading as="h1" size="xl" mb={6} textTransform="capitalize">
        {categoryName.replace(/-/g, ' ')} Products
      </Heading>

      <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={8}>
        {filteredProducts.map((product) => (
          <Box
            key={product.id}
            borderWidth="1px"
            borderRadius="lg"
            p={4}
            display="flex"
            flexDirection="column"
            alignItems="center"
            textAlign="center"
            boxShadow="md"
            _hover={{ boxShadow: "xl", transform: "translateY(-5px)", transition: "all 0.2s" }}
          >
            {/* ✅ FIX #2: Create the CORRECT link: `/product/` (no "s") to match the router. */}
            <RouterLink to={`/product/${product.id}`}>
              <Image
                src={product.image}
                alt={product.title}
                boxSize="200px"
                objectFit="contain"
                mb={4}
              />
            </RouterLink>
            <VStack spacing={2} flexGrow={1} width="100%">
              <RouterLink to={`/product/${product.id}`}>
                <Text fontWeight="semibold" fontSize="lg" noOfLines={2}>
                  {product.title}
                </Text>
              </RouterLink>
              <Text color="gray.600" fontSize="sm" noOfLines={3}>
                {product.description}
              </Text>
              <HStack justifyContent="center" width="100%">
                <Text fontSize="xl" fontWeight="bold" color="green.600">
                  ${product.price.toFixed(2)}
                </Text>
                {product.originalPrice && (
                  <Text textDecoration="line-through" color="gray.500" fontSize="md">
                    ${product.originalPrice.toFixed(2)}
                  </Text>
                )}
              </HStack>
              <Button
                mt={3}
                colorScheme="yellow"
                size="md"
                width="100%"
                onClick={() => handleAddToCart(product)}
                isDisabled={!product.inStock}
              >
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </Button>
            </VStack>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default CategoryProductsPage;

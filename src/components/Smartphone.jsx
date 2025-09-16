import {
  Box,
  Button,
  Circle,
  Flex,
  HStack,
  Image,
  Text,
  useToast,
  Heading,
  SimpleGrid
} from "@chakra-ui/react";
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CiHeart } from "react-icons/ci";
import { GoPlus } from "react-icons/go";
import { LiaGreaterThanSolid } from "react-icons/lia";
import { AuthContext } from "../AuthContext/AuthProvider";

export const products = [
  {
    id: 'product-1',
    name: 'Sonos Era 300 Smart Speaker',
    price: 449.00,
    originalPrice: 499.00,
    description: 'Experience immersive sound with next-gen spatial audio, perfectly calibrated for any room.',
    image: 'https://tse1.mm.bing.net/th/id/OIP._Ol16E6wBq-0coHPXIZiJgHaHa?pid=Api&P=0&h=180',
    rating: 4.8,
    reviews: 150,
    brand: 'Sonos',
    category: 'Audio',
    color: 'White',
    inStock: true,
    delivery: '2-4 business days',
    returnPolicy: '30-day easy return'
  },
  {
    id: 'product-2',
    name: 'Google Pixel Watch 2',
    price: 349.00,
    originalPrice: 399.00,
    description: 'The ultimate smartwatch for Android users, featuring advanced fitness tracking and elegant design.',
    image: 'https://tse4.mm.bing.net/th/id/OIP._UUfmWD44fOrsYDVqftQhwHaIL?pid=Api&P=0&h=180',
    rating: 4.6,
    reviews: 250,
    brand: 'Google',
    category: 'Wearables',
    color: 'Matte Black',
    inStock: true,
    delivery: '1-3 business days',
    returnPolicy: '15-day return policy'
  },
  {
    id: 'product-3',
    name: 'Bose QuietComfort Headphones',
    price: 299.00,
    originalPrice: 329.00,
    description: 'World-class noise cancellation and plush comfort for a distraction-free listening experience.',
    image: 'https://tse2.mm.bing.net/th/id/OIP.A8W1QO52LVp9HsSYDlTZUgHaFj?pid=Api&P=0&h=180',
    rating: 4.7,
    reviews: 500,
    brand: 'Bose',
    category: 'Audio',
    color: 'Smoky White',
    inStock: true,
    delivery: '3-5 business days',
    returnPolicy: '7-day return policy'
  },
  {
    id: 'product-4',
    name: 'DJI Mini 3 Pro Drone',
    price: 759.00,
    originalPrice: 809.00,
    description: 'Compact and powerful drone with a 4K camera, perfect for stunning aerial photography and videography.',
    image: 'https://tse4.mm.bing.net/th/id/OIP.SU6uVNOgm6hHBDBevLxDlQHaFP?pid=Api&P=0&h=180',
    rating: 4.9,
    reviews: 80,
    brand: 'DJI',
    category: 'Photography',
    color: 'Gray',
    inStock: true,
    delivery: '3-5 business days',
    returnPolicy: '30-day easy return'
  },
  {
    id: 'product-5',
    name: 'Fujifilm Instax Mini 12 Camera',
    price: 79.99,
    originalPrice: 89.99,
    description: 'Capture instant memories with this stylish and easy-to-use instant film camera.',
    image: 'https://tse2.mm.bing.net/th/id/OIP.yPuDIJ4SBlphVsSNkyd4tAHaHa?pid=Api&P=0&h=180',
    rating: 4.4,
    reviews: 320,
    brand: 'Fujifilm',
    category: 'Photography',
    color: 'Pastel Blue',
    inStock: true,
    delivery: '2-4 business days',
    returnPolicy: '30-day easy return'
  },
  {
    id: 'product-6',
    name: 'Apple HomePod mini',
    price: 99.00,
    originalPrice: null,
    description: 'A powerful smart speaker with intelligent assistant capabilities in a compact design.',
    image: 'https://tse3.mm.bing.net/th/id/OIF.Fsrwzd7OmILJswzWJBbSMQ?pid=Api&P=0&h=180',
    rating: 4.5,
    reviews: 450,
    brand: 'Apple',
    category: 'Audio',
    color: 'Space Gray',
    inStock: false,
    delivery: '3-5 business days',
    returnPolicy: '30-day easy return'
  }
];


const Product2 = () => {
  const toast = useToast();
  const { addToCart } = useContext(AuthContext);
  const [showAll, setShowAll] = useState(false);

  const handleAddToCart = (product) => {
    console.log("Adding product to cart:", product.name);
    addToCart(product);
    toast({
      render: () => (
        <Box
          color="white"
          p={3}
          bg="green.500"
          borderRadius="md"
          boxShadow="lg"
          display="flex"
          alignItems="center"
          gap={3}
        >
          <Image
            src={product.image}
            alt={product.name}
            boxSize="50px"
            objectFit="cover"
            borderRadius="sm"
          />
          <Box>
            <Text fontWeight="bold">{product.name} added to cart!</Text>
            <Text fontSize="sm">
              Price: ${" "}
              {typeof product.price === "number"
                ? product.price.toFixed(2)
                : "N/A"}
            </Text>
          </Box>
        </Box>
      ),
      duration: 3000,
      isClosable: true,
      position: "bottom-right",
    });
  };

  const toggleShowAll = () => {
    setShowAll(!showAll);
  };

  const displayedProducts = showAll ? products : products.slice(0, 3);

  return (
    <Box p={4} maxW="container.xl" mx="auto">
      <Heading as="h2" size="lg" mb={6}>
        Elevate Your Tech & Style
      </Heading>
      <Text fontSize="md" color="gray.600" mb={6}>
        Discover the latest in electronics and fashion.
      </Text>

      <Flex direction={{ base: "column", md: "row" }} gap={6}>
        {/* Products Grid */}
        <Box flex={1} overflow="hidden">
          <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} gap={4}>
            {displayedProducts.map((product) => (
              <Box
                key={product.id}
                as={Link}
                to={`/product/${product.id}`}
                p={4}
                border="1px solid"
                borderColor="gray.200"
                borderRadius="md"
                bg="white"
                boxShadow="sm"
                _hover={{ boxShadow: "md", transform: "translateY(-2px)" }}
                transition="all 0.2s"
                textDecoration="none"
              >
                <Flex justifyContent="flex-end">
                  <Circle
                    size="30px"
                    bg="white"
                    _hover={{ bg: "gray.100" }}
                    cursor="pointer"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      console.log("Added to favorites:", product.name);
                    }}
                  >
                    <CiHeart size={18} />
                  </Circle>
                </Flex>

                <Box
                  height="180px"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  mb={3}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    maxH="100%"
                    maxW="100%"
                    objectFit="contain"
                  />
                </Box>

                <Box>
                  <Text fontWeight="semibold" noOfLines={1} mb={1}>
                    {product.name}
                  </Text>
                  <Flex alignItems="center" mb={1}>
                    <Text color="green.600" fontWeight="bold">
                      ${product.price.toFixed(2)}
                    </Text>
                    {product.originalPrice && (
                      <Text
                        ml={2}
                        color="gray.500"
                        textDecoration="line-through"
                        fontSize="sm"
                      >
                        ${product.originalPrice.toFixed(2)}
                      </Text>
                    )}
                  </Flex>
                  <Text fontSize="sm" color="gray.600" noOfLines={2} mb={3}>
                    {product.description}
                  </Text>
                  <Button
                    size="sm"
                    leftIcon={<GoPlus />}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleAddToCart(product);
                    }}
                    width="full"
                    variant="outline"
                    isDisabled={!product.inStock}
                  >
                    {product.inStock ? "Add to Cart" : "Out of Stock"}
                  </Button>
                </Box>
              </Box>
            ))}
          </SimpleGrid>

          <Flex justifyContent="center" mt={6}>
            <Button
              onClick={toggleShowAll}
              rightIcon={<LiaGreaterThanSolid style={{ 
                transform: showAll ? "rotate(90deg)" : "rotate(0deg)",
                transition: "transform 0.2s"
              }} />}
              colorScheme="green"
              variant="outline"
            >
              {showAll ? "Show Less" : "View All Products"}
            </Button>
          </Flex>
        </Box>

        {/* Banner */}
        <Box 
          flexBasis={{ base: "100%", md: "350px" }} 
          flexShrink={0}
          borderRadius="lg"
          overflow="hidden"
          boxShadow="md"
          alignSelf="flex-start"
          display={{ base: showAll ? "none" : "block", md: "block" }}
        >
          <Image
            src="https://i.ytimg.com/vi/U5Q3Du2W9a0/maxresdefault.jpg"
            alt="Discover new arrivals in tech and fashion"
            objectFit="cover"
            w="100%"
            h="100%"
            minH="300px"
          />
        </Box>
      </Flex>
    </Box>
  );
};

export default Product2;
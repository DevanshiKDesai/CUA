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
    id: 'smartphone-1',
    name: 'Latest Gen Smartphone',
    price: 799.00,
    originalPrice: 899.00,
    description: 'Experience power and innovation with our latest smartphone featuring a high-speed processor and crystal-clear display.',
    image: 'https://tse3.mm.bing.net/th?id=OIP.DrUmYe6J8J1YD47Khu9OFQHaOl&pid=Api&P=0&h=180',
    rating: 4.5,
    reviews: 1200,
    brand: 'TechPro',
    category: 'Electronics',
    color: 'Black',
    material: 'Aluminum & Glass',
    sizes: ['128GB', '256GB'],
    inStock: true,
    delivery: '2-4 business days',
    returnPolicy: '30-day easy return'
  },
  {
    id: 'smartwatch-1',
    name: 'Advanced Smartwatch',
    price: 249.99,
    originalPrice: 299.99,
    description: 'Track your fitness and stay connected on the go with this sleek and durable smartwatch.',
    image: 'https://tse3.mm.bing.net/th?id=OIP.ho_xmdrF7__ZVY_JnUIyDQHaJQ&pid=Api&P=0&h=180',
    rating: 4.3,
    reviews: 850,
    brand: 'FitPulse',
    category: 'Wearables',
    color: 'Silver',
    material: 'Stainless Steel',
    sizes: ['One Size Fits All'],
    inStock: true,
    delivery: '1-3 business days',
    returnPolicy: '15-day return policy'
  },
  {
    id: 'headphones-1',
    name: 'Premium Noise-Cancelling Headphones',
    price: 199.95,
    originalPrice: 249.95,
    description: 'Immerse yourself in high-quality sound and block out unwanted noise with our premium headphones.',
    image: 'https://tse4.mm.bing.net/th?id=OIP.pj4LUF1tMf1_C6tsFUCihwAAAA&pid=Api&P=0&h=180',
    rating: 4.7,
    reviews: 1500,
    brand: 'SoundMax',
    category: 'Audio',
    color: 'White',
    material: 'Plastic & Leather',
    sizes: ['Adjustable'],
    inStock: false,
    delivery: '3-5 business days',
    returnPolicy: '7-day return policy'
  },
  {
    id: 'laptop-1',
    name: 'Ultra Slim Laptop',
    price: 1299.99,
    originalPrice: 1499.99,
    description: 'Powerful performance in a lightweight design with all-day battery life.',
    image: 'https://tse1.mm.bing.net/th?id=OIP.d8mesIcEvPPkbeTgYY3PVgHaEK&pid=Api&P=0&h=180',
    rating: 4.8,
    reviews: 2100,
    brand: 'TechPro',
    category: 'Electronics',
    color: 'Space Gray',
    material: 'Aluminum',
    sizes: ['512GB', '1TB'],
    inStock: true,
    delivery: '3-5 business days',
    returnPolicy: '30-day easy return'
  },
  {
    id: 'tablet-1',
    name: 'Professional Tablet',
    price: 599.99,
    originalPrice: 699.99,
    description: 'Perfect for creatives and professionals with stylus support and high-resolution display.',
    image: 'https://tse2.mm.bing.net/th?id=OIP.PHPJ8gaO7pWEypnTdHv0aAHaEl&pid=Api&P=0&h=180',
    rating: 4.6,
    reviews: 950,
    brand: 'TechPro',
    category: 'Electronics',
    color: 'Silver',
    material: 'Aluminum',
    sizes: ['128GB', '256GB'],
    inStock: true,
    delivery: '2-4 business days',
    returnPolicy: '30-day easy return'
  },
  {
    id: 'camera-1',
    name: '4K Mirrorless Camera',
    price: 899.95,
    originalPrice: 1099.95,
    description: 'Capture stunning photos and videos with this professional-grade camera.',
    image: 'https://tse3.mm.bing.net/th?id=OIP.4SQrqFtBHol-cNos5nex8AHaE-&pid=Api&P=0&h=180',
    rating: 4.9,
    reviews: 1800,
    brand: 'PhotoPro',
    category: 'Electronics',
    color: 'Black',
    material: 'Magnesium Alloy',
    sizes: ['Body Only', 'With Lens Kit'],
    inStock: true,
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
              colorScheme="blue"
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
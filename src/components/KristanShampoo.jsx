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
  Badge
} from "@chakra-ui/react";
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CiHeart } from "react-icons/ci";
import { GoPlus } from "react-icons/go";
import { LiaGreaterThanSolid } from "react-icons/lia";
import { AuthContext } from "../AuthContext/AuthProvider";

export const productList = [
  {
    id: 'loreal-shampoo-1',
    title: "L'Oréal Paris Elvive Total Repair 5 Shampoo",
    price: 4.99,
    originalPrice: 5.99,
    description: "12.6 fl oz, for damaged hair.",
    image: "https://tse3.mm.bing.net/th/id/OIP.gLvuOeGlav33Dw4P0PHfBQHaHa?pid=Api&P=0&h=180",
    isSponsored: true,
    category: "Hair Care",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "30-day return"
  },
  {
    id: 'dove-body-wash-1',
    title: "Dove Deep Moisture Body Wash",
    price: 6.99,
    originalPrice: 7.99,
    description: "22 fl oz, for soft and smooth skin.",
    image: "https://tse1.mm.bing.net/th/id/OIP.40NI4PuvTs3I1I2U_fC1NAHaHa?pid=Api&P=0&h=180",
    isSponsored: false,
    category: "Personal Care",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "30-day return"
  },
  {
    id: 'colgate-toothpaste-1',
    title: "Colgate Optic White Renewal Toothpaste",
    price: 7.99,
    originalPrice: 8.99,
    description: "3.0 oz, for teeth whitening.",
    image: "https://tse4.mm.bing.net/th/id/OIP.DwVt-o52WhR4YGPJYh7RyAHaHa?pid=Api&P=0&h=180",
    isSponsored: true,
    category: "Oral Care",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "30-day return"
  },
  {
    id: 'olay-regenerist-1',
    title: "Olay Regenerist Micro-Sculpting Cream",
    price: 24.99,
    originalPrice: 29.99,
    description: "1.7 oz, Anti-Aging Face Moisturizer",
    image: "https://tse4.mm.bing.net/th/id/OIP.AHYzIl2cbNCP5XIz4jMoSwHaHa?pid=Api&P=0&h=180",
    isSponsored: false,
    category: "Skincare",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "30-day return"
  },
  {
    id: 'gillette-shaving-gel-1',
    title: "Gillette Satin Care Shaving Gel",
    price: 4.97,
    originalPrice: 5.97,
    description: "7 oz, for sensitive skin.",
    image: "https://tse2.mm.bing.net/th/id/OIP.7zqpiBO7CUFkOWLFAq4v6gHaHa?pid=Api&P=0&h=180",
    isSponsored: false,
    category: "Personal Care",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "30-day return"
  },
  {
    id: 'neutrogena-face-wash-1',
    title: "Neutrogena Hydro Boost Hydrating Cleansing Gel",
    price: 8.97,
    originalPrice: 10.99,
    description: "5.5 fl oz, for smooth and hydrated skin.",
    image: "https://tse4.mm.bing.net/th/id/OIP.MnXyFabrAsyK59uws4LnpgAAAA?pid=Api&P=0&h=180",
    isSponsored: false,
    category: "Skincare",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "30-day return"
  },
  {
    id: 'crest-mouthwash-1',
    title: "Crest Pro-Health Advanced Mouthwash",
    price: 6.99,
    originalPrice: 7.99,
    description: "1L, for fresh breath and gum protection.",
    image: "https://tse3.mm.bing.net/th/id/OIP.CUMI3TcobeE-Cot1hMrwBwHaHa?pid=Api&P=0&h=180",
    isSponsored: false,
    category: "Oral Care",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "30-day return"
  },
  {
    id: 'tresemme-conditioner-1',
    title: "TRESemmé Smooth & Silky Conditioner",
    price: 4.99,
    originalPrice: 5.99,
    description: "28 fl oz, for smooth, soft hair.",
    image: "https://tse4.mm.bing.net/th/id/OIP.13xmRxuNAOM4b3TPBJUcxQHaHa?pid=Api&P=0&h=180",
    isSponsored: false,
    category: "Hair Care",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "30-day return"
  },
  {
    id: 'aveeno-lotion-1',
    title: "Aveeno Daily Moisturizing Lotion",
    price: 8.97,
    originalPrice: 10.99,
    description: "18 fl oz, for dry skin.",
    image: "https://tse1.mm.bing.net/th/id/OIP.EP4xcClOrgGf54x4X3pyBgHaHa?pid=Api&P=0&h=180",
    isSponsored: false,
    category: "Personal Care",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "30-day return"
  },
  {
    id: 'biore-pore-strips-1',
    title: "Biore Pore Unclogging Pore Strips",
    price: 7.99,
    originalPrice: 9.99,
    description: "6 count, for deep cleaning.",
    image: "https://up.yimg.com/ib/th/id/OIP.lrlRMor9xrtFOzSy43UoqAHaHa?pid=Api&rs=1&c=1&qlt=95&w=117&h=117",
    isSponsored: false,
    category: "Skincare",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "30-day return"
  }
];

const Product4 = () => {
  const toast = useToast();
  const { addToCart } = useContext(AuthContext);
  const [visibleProducts, setVisibleProducts] = useState(6); // Show 6 products initially

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (product.inStock) {
      addToCart({
        id: product.id,
        name: product.title,
        price: product.price,
        image: product.image,
        description: product.description,
      });
      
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
              alt={product.title}
              boxSize="50px"
              objectFit="cover"
              borderRadius="sm"
            />
            <Box>
              <Text fontWeight="bold">{product.title} added to cart!</Text>
              <Text fontSize="sm">Price: ${product.price.toFixed(2)}</Text>
            </Box>
          </Box>
        ),
        duration: 3000,
        isClosable: true,
        position: "bottom-right",
      });
    } else {
      toast({
        title: "Out of Stock",
        description: `${product.title} is currently out of stock.`,
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "bottom-right",
      });
    }
  };

  const loadMoreProducts = () => {
    setVisibleProducts(prev => prev + 6); // Load 6 more products
  };

  return (
    <Box pl={4} py={4}>
      <Heading as="h2" size="lg" mb={4} pl={2} padding={5}>
        Personal Care Essentials
      </Heading>

      <Flex
        w="100%"
        overflowX="auto"
        pb={6}
        sx={{
          "&::-webkit-scrollbar": {
            height: "6px",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "rgba(0,0,0,0.2)",
            borderRadius: "8px",
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "rgba(0,0,0,0.05)",
          },
        }}
      >
        <HStack spacing={4} px={2}>
          {productList.slice(0, visibleProducts).map((product) => (
            <Box
              key={product.id}
              as={Link}
              to={`/product/${product.id}`}
              flexShrink={0}
              width="220px"
              p={3}
              border="1px solid"
              borderColor="gray.200"
              borderRadius="md"
              bg="white"
              boxShadow="sm"
              _hover={{ boxShadow: "md", transform: "translateY(-2px)" }}
              transition="all 0.2s"
              textDecoration="none"
            >
              <Flex justifyContent="space-between" alignItems="center" mb={2}>
                {product.isSponsored && (
                  <Badge colorScheme="purple" fontSize="xs">
                    Sponsored
                  </Badge>
                )}
                <Circle
                  size="30px"
                  bg="white"
                  _hover={{ bg: "gray.100" }}
                  cursor="pointer"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log("Added to favorites:", product.title);
                  }}
                >
                  <CiHeart size={18} />
                </Circle>
              </Flex>

              <Box
                height="160px"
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

              <Box mt={3}>
                <Text fontWeight="semibold" noOfLines={2} h="48px">
                  {product.title}
                </Text>
                <Flex alignItems="center" mt={1}>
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
                <Text fontSize="sm" color="gray.600" noOfLines={2} mt={1}>
                  {product.description}
                </Text>
                <Button
                  mt={3}
                  size="sm"
                  leftIcon={<GoPlus />}
                  onClick={(e) => handleAddToCart(product, e)}
                  width="full"
                  variant="outline"
                  isDisabled={!product.inStock}
                >
                  {product.inStock ? "Add to Cart" : "Out of Stock"}
                </Button>
              </Box>
            </Box>
          ))}
        </HStack>
      </Flex>

      {visibleProducts < productList.length && (
        <Flex justifyContent="center" mt={4}>
          <Button
            onClick={loadMoreProducts}
            rightIcon={<LiaGreaterThanSolid />}
            colorScheme="green"
            variant="outline"
          >
            View More Products
          </Button>
        </Flex>
      )}
    </Box>
  );
};

export default Product4;
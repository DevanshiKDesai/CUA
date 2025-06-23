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
    id: 'kristin-ess-shampoo-1',
    title: 'Kristin Ess Deep Clean Clarifying Shampoo',
    price: 16.99,
    originalPrice: 19.99,
    description: 'For build-up, dirt, and oily hair. 10oz.',
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRLTTlKr5nIJrM-8AK4Qy0o-cfsyb3n7ymVWFLbP41HyHDMXJCwUb_sAi9cBbyTr-UTws5TXDV_e3ou_zS-IOmBBjC6_ODeMBohxQoXXN1Rod0KlQ3wrG3CzAI',
    isSponsored: true,
    category: "Personal Care",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "14-day return"
  },
  {
    id: 'cerave-sunscreen-stick-1',
    title: 'CeraVe SPF 50 Mineral Sunscreen Stick',
    price: 16.99,
    originalPrice: 18.99,
    description: 'For Sensitive Skin, Kids & Adults. 0.47 oz.',
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcT3snSTtW-HcvdufTtFnsaVh2kaw59mKhpB4YXINT_4-TVfzeA0gzb2_PYz9P_k-x3lCrfhk7Ivjo1n6uq3_-tIyFpNyL_StaPuLe7pLCVIp828wJ8Qkip1yA',
    isSponsored: true,
    category: "Personal Care",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "14-day return"
  },
  // Added more products to fill the space
  {
    id: 'neutrogena-makeup-remover-1',
    title: 'Neutrogena Makeup Remover Wipes',
    price: 8.99,
    originalPrice: 10.99,
    description: '25 count, Oil-Free Facial Cleansing Towelettes',
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSUtzi9Lfjs10Ss_UOkW_8U5io2r3_2i9ivpLW7_plKQueUe061x_FTzhK9LqeWCUE3bXM_-zTm1Ps1YarV9xdggETT2FFOmfLvcba1gJvwH62ypsYEKrook1A',
    isSponsored: false,
    category: "Personal Care",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "14-day return"
  },
  {
    id: 'olay-regenerist-1',
    title: 'Olay Regenerist Micro-Sculpting Cream',
    price: 24.99,
    originalPrice: 29.99,
    description: '1.7 oz, Anti-Aging Face Moisturizer',
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTwODfTWyySmRaKkmNX6IjT4OhAJlWcrKOpBZZf7_OppGA6WeEshT1P2bFVzYPPDV-EN1_ec01X2buPDJj8C8ygK-lmyZw7QLKyRw63aE1R2YD565viGltcsw',
    isSponsored: false,
    category: "Personal Care",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "14-day return"
  },
  {
    id: 'maybelline-mascara-1',
    title: 'Maybelline Great Lash Mascara',
    price: 5.99,
    originalPrice: 7.99,
    description: 'Very Black, 0.43 fl oz',
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRkIoY4PO-Enx57TPcsG9F5MGbM9qsCONX9uMIdFK7wO5FFeDmG6DcZEgctSFbycI5nM4SMGFmRq99pXbLhoCZ_izHulezG6p8Z4YAxfRYH03ecGkupVS2lVA',
    isSponsored: false,
    category: "Personal Care",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "14-day return"
  },
  {
    id: 'aveeno-lotion-1',
    title: 'Aveeno Daily Moisturizing Lotion',
    price: 8.97,
    originalPrice: 10.99,
    description: '18 fl oz, For Dry Skin',
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQFe0rnxH5rb_e4Q6XVrpw0xOyHQ97_yhuqUzdZbp9DX-cPvMu0yignlApSEKzE8Cj_51zWjThbfTfdNBDosVXvIJQGiESZHtYUxfVSMqemo7-VIXG0CljW-YA',
    isSponsored: false,
    category: "Personal Care",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "14-day return"
  },
  {
    id: 'garnier-micellar-1',
    title: 'Garnier Micellar Cleansing Water',
    price: 8.97,
    originalPrice: 10.99,
    description: '13.5 fl oz, For All Skin Types',
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTDCDLf7k80Y1nKDwHe73g551lgUMH58G9AHRkQdlqqp0whi9RkRGUkzo6lPtcKyv_sFokrz5eUhd0geQc3o0IVZp6aAmyxfp-kA2Vt5D9q2l6xl32Ju5HOdcU',
    isSponsored: false,
    category: "Personal Care",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "14-day return"
  },
  {
    id: 'neutrogena-hydro-boost-1',
    title: 'Neutrogena Hydro Boost Water Gel',
    price: 19.97,
    originalPrice: 24.99,
    description: '1.7 oz, Hyaluronic Acid Hydrating Face Moisturizer',
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSmgX1Po65QRipTzA3A1V-MEW7-wT_2LDUObqoExMZtzEmCYqpL0n5MVy96pi69LJu-fp89XLNSWZRkTkuMpoaNzcjiF1CaqKGaRAvLYvWl3qRlrY8jzb12',
    isSponsored: false,
    category: "Personal Care",
    inStock: true,
    delivery: "2-3 days",
    returnPolicy: "14-day return"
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
            colorScheme="blue"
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
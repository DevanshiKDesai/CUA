import React, { useContext } from "react";
import { Box, Button, Image, Text, Flex } from "@chakra-ui/react";
import { AuthContext } from "../AuthContext/AuthProvider";

const ReorderDetails = () => {
  const { addToCart } = useContext(AuthContext);

  const products = [
    {
      id: "reorder-item-1",
      name: "Apple AirPods Pro (2nd Gen)",
      price: 249.00,
      description: "Apple AirPods Pro feature active noise cancellation, adaptive transparency, and personalized spatial audio for immersive sound.",
      image: "https://sm.pcmag.com/t/pcmag_au/review/a/apple-airp/apple-airpods-pro-2nd-generation_6gby.1920.jpg",
      brand: "Apple",
      category: "Electronics",
      color: "White",
      delivery: "2-4 days",
      returnPolicy: "14-day return"
    },
    {
      id: "reorder-item-2",
      name: "Levi's 511 Slim Fit Jeans",
      price: 69.50,
      description: "Classic slim fit jeans with a modern update, made from sustainable cotton. Comfortable stretch for all-day wear.",
      image: "https://lsco.scene7.com/is/image/lsco/045114406-front-pdp?fmt=jpeg&qlt=70,1&resMode=sharp2&op_usm=1.75,0.3,2,0",
      brand: "Levi's",
      category: "Clothing",
      color: "Dark Indigo",
      delivery: "3-5 days",
      returnPolicy: "30-day return"
    },
    {
      id: "reorder-item-3",
      name: "Instant Pot Duo 7-in-1 Electric Pressure Cooker",
      price: 89.99,
      description: "7-in-1 multi-functional cooker: pressure cooker, slow cooker, rice cooker, steamer, sauté pan, yogurt maker & warmer.",
      image: "https://images.heb.com/is/image/HEBGrocery/002144569",
      brand: "Instant Pot",
      category: "Home & Kitchen",
      color: "Stainless Steel",
      delivery: "1-3 days",
      returnPolicy: "30-day return"
    },
    {
      id: "reorder-item-4",
      name: "Nike Air Force 1 '07",
      price: 110.00,
      description: "The iconic Nike Air Force 1 offers timeless style with premium leather and signature Nike Air cushioning for everyday comfort.",
      image: "https://tse4.mm.bing.net/th?id=OIP.iVBDbvHg-o0QclWNaRQHAQHaE8&pid=Api&P=0&h=180",
      brand: "Nike",
      category: "Footwear",
      color: "White",
      delivery: "2-3 days",
      returnPolicy: "30-day return"
    },
    {
      id: "reorder-item-5",
      name: "Samsung 55\" QLED 4K Smart TV (Q60C)",
      price: 597.99,
      description: "Samsung QLED 4K Smart TV delivers stunning picture quality with Quantum HDR, vibrant colors, and Smart Hub for all your streaming needs.",
      image: "https://tse1.mm.bing.net/th?id=OIP.C9hn_R156Lb4zEEzL_6z_gHaHa&pid=Api&P=0&h=180",
      brand: "Samsung",
      category: "Electronics",
      color: "Titan Gray",
      delivery: "5-7 days",
      returnPolicy: "15-day return"
    },
    {
  id: "reorder-item-6",
  name: "Adidas Ultraboost 22",
  price: 180.00,
  description: "Experience ultimate comfort with Adidas Ultraboost 22 featuring responsive cushioning and a Primeknit+ upper for adaptive fit.",
  image: "https://tse1.mm.bing.net/th?id=OIP.EFIiRI7Kb5Zx9E7rdHvyTAHaHa&pid=Api&P=0&h=180",
  brand: "Adidas",
  category: "Footwear",
  color: "Black",
  delivery: "1-2 days",
  returnPolicy: "30-day return"
},
{
  id: "reorder-item-7",
  name: "Puma RS-X Reinvention",
  price: 120.00,
  description: "Bold retro-inspired sneakers with chunky silhouette, padded collar, and cushioned midsole for superior comfort.",
  image: "https://tse3.mm.bing.net/th?id=OIP.cK8pPTashcKUb2nziWOLEAHaHa&pid=Api&P=0&h=180",
  brand: "Puma",
  category: "Footwear",
  color: "Multi-color",
  delivery: "3-5 days",
  returnPolicy: "45-day return"
},
{
  id: "reorder-item-8",
  name: "New Balance 574 Core",
  price: 84.99,
  description: "Classic heritage sneakers with ENCAP midsole technology for durable support and all-day comfort.",
  image: "https://nb.scene7.com/is/image/NB/ml574evg_nb_05_i?$pdpflexf2$&qlt=80&fmt=webp&wid=440&hei=440",
  brand: "New Balance",
  category: "Footwear",
  color: "Navy/White",
  delivery: "2-4 days",
  returnPolicy: "60-day return"
}
  ];

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <Flex wrap="wrap" p={5} gap={10} justify="center">
      {products.map((product) => (
        <Box
          key={product.id}
          border="1px solid #ddd"
          borderRadius="md"
          p={4}
          maxW="300px"
          boxShadow="sm"
          _hover={{ boxShadow: "md" }}
        >
          <Image
            src={product.image}
            alt={product.name}
            maxW="100%"
            mb={3}
            borderRadius="md"
          />
          <Text fontSize="xl" fontWeight="bold">{product.name}</Text>
          <Text fontSize="md" mb={2}>${product.price.toFixed(2)}</Text>
          <Text fontSize="sm" mb={2}>{product.description}</Text>
          <Text fontSize="sm">Brand: {product.brand}</Text>
          <Text fontSize="sm">Category: {product.category}</Text>
          <Text fontSize="sm">Color: {product.color}</Text>
          <Text fontSize="sm">Delivery: {product.delivery}</Text>
          <Text fontSize="sm" mb={2}>Return Policy: {product.returnPolicy}</Text>
          <Button colorScheme="blue" onClick={() => handleAddToCart(product)}>
            Add to Cart
          </Button>
        </Box>
      ))}
    </Flex>
  );
};

export default ReorderDetails;

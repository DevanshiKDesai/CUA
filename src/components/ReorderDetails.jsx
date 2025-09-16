//
import React, { useContext } from "react";
import { Box, Button, Image, Text, Flex } from "@chakra-ui/react";
import { AuthContext } from "../AuthContext/AuthProvider";

const ReorderDetails = () => {
  const { addToCart } = useContext(AuthContext);

  const products = [
    {
      id: "reorder-item-1",
      name: "Kirkland Signature Organic Extra Virgin Olive Oil",
      price: 18.99,
      description: "A 2-liter bottle of organic extra virgin olive oil, perfect for cooking and salads.",
      image: "https://tse1.mm.bing.net/th/id/OIP.kREJ8xBMfOJ3tH528jH6agAAAA?pid=Api&P=0&h=180",
      brand: "Kirkland Signature",
      category: "Groceries",
      inStock: true,
      delivery: "2-3 days",
      returnPolicy: "30-day return"
    },
    {
      id: "reorder-item-2",
      name: "Tide PODS Laundry Detergent",
      price: 19.99,
      description: "Tide PODS in a convenient 73-count tub for powerful stain removal and a clean scent.",
      image: "https://tse4.mm.bing.net/th/id/OIP.Pky1i7AamcZ3xMYsFcr40gHaHa?pid=Api&P=0&h=180",
      brand: "Tide",
      category: "Home & Cleaning",
      inStock: true,
      delivery: "1-2 days",
      returnPolicy: "30-day return"
    },
    {
      id: "reorder-item-3",
      name: "Charmin Ultra Soft Toilet Paper",
      price: 24.97,
      description: "Mega roll pack of Charmin Ultra Soft toilet paper, delivering comfort and durability.",
      image: "https://tse3.mm.bing.net/th/id/OIP.Jh60M9sMC4827DuiACtyfgHaHa?pid=Api&P=0&h=180",
      brand: "Charmin",
      category: "Home & Cleaning",
      inStock: true,
      delivery: "2-3 days",
      returnPolicy: "30-day return"
    },
    {
      id: "reorder-item-4",
      name: "Dasani Purified Water Bottles",
      price: 6.49,
      description: "A 24-pack of 16.9 fl oz purified water bottles for on-the-go hydration.",
      image: "https://tse1.mm.bing.net/th/id/OIP.3QpPVHqNrwlIMh0dUK3AEwHaHa?pid=Api&P=0&h=180",
      brand: "Dasani",
      category: "Groceries",
      inStock: true,
      delivery: "1-3 days",
      returnPolicy: "30-day return"
    },
    {
      id: "reorder-item-5",
      name: "Folgers Classic Roast Ground Coffee",
      price: 9.98,
      description: "A 25.4-ounce canister of smooth, aromatic medium roast coffee.",
      image: "https://tse4.mm.bing.net/th/id/OIP.oP5PqNx3MExFs2OayKMsowHaHa?pid=Api&P=0&h=180",
      brand: "Folgers",
      category: "Groceries",
      inStock: true,
      delivery: "1-2 days",
      returnPolicy: "30-day return"
    },
    {
      id: "reorder-item-6",
      name: "Lysol Disinfecting Wipes",
      price: 5.97,
      description: "An 80-count canister of Lysol wipes that kill 99.9% of viruses and bacteria.",
      image: "https://tse4.mm.bing.net/th/id/OIP.P3Zks_Mo2ruGjpLnUeUNIAHaG4?pid=Api&P=0&h=180",
      brand: "Lysol",
      category: "Home & Cleaning",
      inStock: true,
      delivery: "2-4 days",
      returnPolicy: "30-day return"
    },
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
          <Button colorScheme="green" onClick={() => handleAddToCart(product)}>
            Add to Cart
          </Button>
        </Box>
      ))}
    </Flex>
  );
};

export default ReorderDetails;

import React from "react";
import { Box, Image, Text, SimpleGrid } from "@chakra-ui/react";
import { Link, useLocation } from "react-router-dom";
import { productList } from "../data/products";

const SearchResults = () => {
  const { search } = useLocation();
  const queryParam = new URLSearchParams(search).get("query") || "";
  const categoryParam = new URLSearchParams(search).get("category") || "";

  const filteredProducts = productList.filter((product) => {
    const matchesQuery = product.title.toLowerCase().includes(queryParam.toLowerCase()) ||
      (product.brand && product.brand.toLowerCase().includes(queryParam.toLowerCase())) ||
      (product.category && product.category.toLowerCase().includes(queryParam.toLowerCase()));

    const matchesCategory = categoryParam
      ? product.category && product.category.toLowerCase() === categoryParam.toLowerCase()
      : true;

    return matchesQuery && matchesCategory;
  });

  return (
    <Box p={10}>
      <Text fontSize="2xl" mb={5}>
        {categoryParam
          ? <>Showing products in category: <strong>{categoryParam}</strong></>
          : <>Search results for: <strong>{queryParam}</strong></>
        }
      </Text>

      {filteredProducts.length === 0 ? (
        <Text>No products found for your search. Please try a different category or keyword.</Text>
      ) : (
        <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={5}>
          {filteredProducts.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`}>
              <Box border="1px solid #ccc" p={4} borderRadius="md" cursor="pointer">
                <Image
                  src={product.image}
                  alt={product.title}
                  w="100%"
                  h="200px"
                  objectFit="cover"
                  mb={3}
                />
                <Text fontWeight="bold">{product.title}</Text>
                <Text color="green.500">${product.price}</Text>
              </Box>
            </Link>
          ))}
        </SimpleGrid>
      )}
    </Box>
  );
};

export default SearchResults;

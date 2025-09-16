import { Box, Flex, Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import React from "react";
import { Link } from "react-router-dom"; // Link is already used and will remain

export const Product6 = () => {
  const categories = [
    { title: "Electronics", img: "https://i5.walmartimages.com/dfw/4ff9c6c9-9674/k2-_cd6b8be4-8bfb-47bc-9843-49e8ed571106.v1.jpg?odnHeight=120&odnWidth=120&odnBg=FFFFFF" },
    { title: "Groceries", img: "https://i5.walmartimages.com/dfw/4ff9c6c9-6406/k2-_987b6e28-ac24-4c30-a150-afe57033daf2.v1.jpg?odnHeight=120&odnWidth=120&odnBg=FFFFFF" },
    { title: "Office Supplies", img: "https://i5.walmartimages.com/dfw/4ff9c6c9-a077/k2-_02b361d9-ab7b-45e9-95fb-3060dd6be190.v1.jpg?odnHeight=120&odnWidth=120&odnBg=FFFFFF" },
    { title: "Personal Care", img: "https://i5.walmartimages.com/dfw/4ff9c6c9-5ae9/k2-_d40ab856-ee32-437c-9a44-c9b93df4aff0.v1.jpg?odnHeight=120&odnWidth=120&odnBg=FFFFFF" },
    { title: "Hair Care", img: "https://i5.walmartimages.com/dfw/4ff9c6c9-db33/k2-_76752a43-1765-455e-85d2-16a450d8ff5a.v1.jpg?odnHeight=120&odnWidth=120&odnBg=FFFFFF" },
    { title: "Skincare", img: "https://i5.walmartimages.com/dfw/4ff9c6c9-16a3/k2-_f9b2f53c-a2c0-40bf-8e25-692c544b3baf.v1.jpg?odnHeight=120&odnWidth=120&odnBg=FFFFFF" },
    { title: "Oral Care", img: "https://i5.walmartimages.com/dfw/4ff9c6c9-a077/k2-_02b361d9-ab7b-45e9-95fb-3060dd6be190.v1.jpg?odnHeight=120&odnWidth=120&odnBg=FFFFFF" },
    { title: "Home Goods", img: "https://i5.walmartimages.com/dfw/4ff9c6c9-8370/k2-_15a0a4d2-1619-4914-94cd-774567d41404.v1.jpg?odnHeight=120&odnWidth=120&odnBg=FFFFFF" },
    { title: "Kitchenware", img: "https://i5.walmartimages.com/dfw/4ff9c6c9-648f/k2-_c76e7139-cecb-4d48-893d-686d9bbbbfbe.v1.jpg?odnHeight=120&odnWidth=120&odnBg=FFFFFF" },
    { title: "Sports & Outdoors", img: "https://i5.walmartimages.com/dfw/4ff9c6c9-48f6/k2-_7aed4b13-f076-4785-8b0c-2a8343c2b70c.v1.jpg?odnHeight=120&odnWidth=120&odnBg=FFFFFF" }
  ];

  return (
    <VStack w={"95%"} margin={"auto"} mt={10} align="flex-start" spacing={6}>
      {/* Heading Section */}
      <Box w="100%">
        <Heading fontSize={{ base: "3xl", md: "4xl" }} className="roboto-bold">
          Get it all here
        </Heading>
      </Box>

      {/* Categories Section */}
      <Flex justifyContent={"space-between"} w={"100%"} flexWrap="wrap">
        {categories.map((cat, index) => (
          <Link key={index} to={`/search?query=${encodeURIComponent(cat.title)}`}>
            <Box
              cursor="pointer"
              _hover={{ transform: "scale(1.05)", transition: "0.3s" }}
              textAlign="center"
              m={2}
              flexShrink={0} // Prevents items from shrinking excessively
              width={{ base: "45%", sm: "22%", md: "18%", lg: "auto" }} // Responsive width for categories
            >
              <Image src={cat.img} w={{ base: "100px", md: "120px" }} h={{ base: "100px", md: "120px" }} borderRadius="full" objectFit="cover" />
              <Text mt={2} fontSize={{ base: "sm", md: "md" }} fontWeight="medium">{cat.title}</Text>
            </Box>
          </Link>
        ))}
      </Flex>
    </VStack>
  );
};

export default Product6; // Ensure this is the default export

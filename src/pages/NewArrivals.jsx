import { Box, Button, Flex, HStack, Image, Text, VStack } from "@chakra-ui/react";
import React from "react";
import { useNavigate } from "react-router-dom";
import pro from '../assets/pro.png'; // Make sure this path is correct
import beautyfulGirl from '../assets/pinkGirl.png'; // Make sure this path is correct

const Product7 = () => {
  const navigate = useNavigate();

  // Modified handleRedirect to accept parameter type and value
  const handleRedirect = (paramType, paramValue) => {
    navigate(`/search?${paramType}=${encodeURIComponent(paramValue)}`);
  };

  return (
    <HStack spacing={4} align="stretch" px={4} py={10} flexWrap={{ base: "wrap", md: "nowrap" }}> {/* Responsive wrapping */}
      
      {/* LEFT MAIN BANNER - NEW ARRIVALS */}
      <Box
        w={{ base: "100%", md: "50%" }} // Responsive width
        bg="#3a7b3fff"
        borderRadius="lg" // Larger border-radius for softer edges
        overflow="hidden" // Ensures content stays within rounded corners
        cursor="pointer"
        onClick={() => handleRedirect("category", "Beauty, Home & More")} // Updated call
        display="flex"
        flexDirection={{ base: "column", sm: "row" }} // Stacks vertically on small screens, row on larger
        alignItems="center"
        justifyContent="space-between"
        p={6} // Added padding
        color="white" // Text color for contrast
      >
        <VStack align={{ base: "center", sm: "flex-start" }} spacing={2} flexShrink={0} textAlign={{ base: "center", sm: "left" }}>
          <Text fontSize={{ base: "6xl", md: "8xl", lg: "9xl" }} fontWeight="extrabold" lineHeight="1">New</Text>
          <Text fontSize={{ base: "4xl", md: "6xl", lg: "7xl" }} mt={{ base: -4, md: -6 }} fontWeight="extrabold" lineHeight="1">arrivals</Text>
          <Text fontSize={{ base: "md", md: "lg" }} mt={4}>Beauty, home & more.</Text>
          <Button
            border="1px solid white" // White border for contrast
            borderRadius="full" // Fully rounded button
            mt={6}
            bg="transparent"
            _hover={{ bg: "white", color: "#3a7b44ff" }} // Hover effect
            size="lg" // Larger button
          >
            Shop now
          </Button>
        </VStack>
        {/* Adjusted image sizes for New Arrivals */}
        <VStack spacing={4} ml={{ base: 0, sm: 8 }} mt={{ base: 6, sm: 0 }}>
          {[
            "https://i5.walmartimages.com/seo/4U-by-Tia-MultiUse-Hair-Oil-with-Vitamin-E-and-Hemi15-2-fl-oz_fb665a23-26d9-4a36-8f5b-af36a4a779e5.d097bc6e1db37bee6bdd2d5bcbdff4ab.jpeg?odnHeight=117&odnWidth=117&odnBg=FFFFFF",
            "https://i5.walmartimages.com/seo/Better-Homes-Gardens-18oz-Salted-Coconut-Mahogany-Scented-2-Wick-Frosted-Bell-Jar-Candle_9b82bc19-7273-4921-b3c1-51fc7a24afea.758809ac46f1e009b78175c4387412b9.jpeg?odnHeight=117&odnWidth=117&odnBg=FFFFFF",
            "https://i5.walmartimages.com/seo/Mainstays-16-x-16-Reversible-Daisy-Truck-Decorative-Throw-Pillow-Navy_6ade7ddc-9483-4030-b4d0-0c4d2ad208e1.1c72ddf2dc8210daba0586ece975aa21.jpeg?odnHeight=117&odnWidth=117&odnBg=FFFFFF"
          ].map((src, index) => (
            <Image
              key={index}
              src={src}
              boxSize={{ base: "100px", sm: "130px", md: "150px" }} // Made images larger
              borderRadius="md"
              objectFit="cover"
              alt={`Product image ${index + 1}`}
              _hover={{ transform: "scale(1.05)", transition: "0.2s ease-in-out" }} // Hover effect
              onClick={(e) => {
                e.stopPropagation(); // Prevent parent click
                handleRedirect("category", `Product Detail ${index + 1}`); // Example: navigate to a specific product detail
              }}
            />
          ))}
        </VStack>
      </Box>

      {/* MIDDLE BANNERS */}
      <VStack spacing={4} w={{ base: "100%", md: "24%" }} align="stretch">
        <Box
          w="100%"
          h="250px"
          bg="#c4e9c5ff"
          borderRadius="lg"
          cursor="pointer"
          onClick={() => handleRedirect("query", "Fashion")} // Changed to redirect to /search?query=Fashion
          p={4}
          display="flex"
          flexDirection="column"
          justifyContent="space-between"
          alignItems="flex-start"
          overflow="hidden"
          position="relative"
        >
          <VStack align="flex-start" spacing={1} zIndex={1}>
            <Text fontSize={{ base: "xl", md: "2xl" }} fontWeight="bold" className="roboto-bold">
              The Latest trends style
            </Text>
            <Text as="u" _hover={{ color: "green.700" }}>Shop now</Text>
          </VStack>
          <Image
            src={beautyfulGirl}
            alt="Fashion model"
            position="absolute"
            bottom={0}
            right={0}
            w="65%" // Adjusted width
            h="200px"
            objectFit="contain"
            zIndex={0}
            onClick={(e) => {
                e.stopPropagation(); // Prevent parent click
                handleRedirect("query", "Fashion Images"); // Example: more specific redirection
              }}
          />
        </Box>

        <Flex justifyContent="space-between" h="270px" pt={2} flexWrap={{ base: "wrap", sm: "nowrap" }}>
          <Box
            w={{ base: "100%", sm: "48%" }} // Responsive width for inner boxes
            h="100%"
            bgImage="https://cdn.mos.cms.futurecdn.net/Xp8qVXU8zWn7xmMf5uD7U6.png"
            backgroundSize="cover"
            backgroundPosition="center"
            borderRadius="lg"
            cursor="pointer"
            onClick={() => handleRedirect("category", "Home Scents")} // Updated call
            p={4}
            display="flex"
            flexDirection="column"
            justifyContent="flex-start"
            alignItems="flex-start"
            _hover={{ transform: "scale(1.02)", transition: "0.2s ease-in-out" }}
          >
            <Text fontSize={{ base: "lg", md: "xl" }} fontWeight="semi-bold" className="roboto" color="black" textShadow="1px 1px 2px rgba(0,0,0,0.7)">
              Seasonal home scents
            </Text>
            <Text as="u" color="black" _hover={{ color: "green.200" }}>Shop now</Text>
          </Box>

          <Box
            w={{ base: "100%", sm: "48%" }} // Responsive width for inner boxes
            h="100%"
            bg="#86e49cff"
            borderRadius="lg"
            cursor="pointer"
            onClick={() => handleRedirect("category", "Seasonal Products")} // Updated call
            p={4}
            display="flex"
            flexDirection="column"
            justifyContent="space-between"
            alignItems="flex-start"
            ml={{ base: 0, sm: 4 }} // Margin for spacing on larger screens
            mt={{ base: 4, sm: 0 }} // Margin for spacing on smaller screens
            overflow="hidden"
            position="relative"
            _hover={{ transform: "scale(1.02)", transition: "0.2s ease-in-out" }}
          >
            <VStack align="flex-start" spacing={1} zIndex={1}>
              <Text fontSize={{ base: "lg", md: "xl" }} fontWeight="bold" className="roboto-bold">
                Seasonal products
              </Text>
              <Text as="u" _hover={{ color: "green.700" }}>Shop now</Text>
            </VStack>
            <Image
              src={pro}
              alt="Seasonal product"
              position="absolute"
              bottom={0}
              right={-5} // Adjust position for visual balance
              w="90%" // Larger image
              h="auto"
              objectFit="contain"
              zIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                handleRedirect("category", "Seasonal Product Image"); // Updated call
              }}
            />
          </Box>
        </Flex>
      </VStack>

      {/* RIGHT BANNER - JUST IN: EASY UPDATES (with background image) */}
      <Box
        w={{ base: "100%", md: "25%" }} // Responsive width
        bgImage="https://i5.walmartimages.com/seo/Better-Homes-Gardens-Boucle-Blackout-Curtain-Panel-50-x-84-Black_386324c6-b25f-4012-a884-01277853b983.d3e204cdaacf43934614ad46a4771c8c.jpeg?odnHeight=117&odnWidth=117&odnBg=FFFFFF"
        backgroundSize="cover"
        backgroundPosition="center"
        borderRadius="lg"
        cursor="pointer"
        onClick={() => handleRedirect("category", "Curtains")} // Updated call
        p={6}
        display="flex"
        flexDirection="column"
        justifyContent="space-between"
        alignItems="flex-start"
        position="relative" // Needed for the ::before pseudo-element
        _hover={{ transform: "scale(1.02)", transition: "0.2s ease-in-out" }}
        _before={{ // Overlay for better text readability
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          bg: "rgba(0,0,0,0.3)", // Dark overlay
          borderRadius: "lg",
          zIndex: 0,
        }}
      >
        <VStack align="flex-start" spacing={1} zIndex={1} color="white"> {/* Text over image needs white color */}
          <Text fontSize={{ base: "md", md: "lg" }} textShadow="1px 1px 2px rgba(0,0,0,0.7)">Window curtains</Text>
          <Text fontSize={{ base: "xl", md: "2xl" }} fontWeight="bold" className="roboto-bold" mb={4} textShadow="1px 1px 2px rgba(0,0,0,0.7)">
            Just in: easy updates
          </Text>
          <Text as="u" _hover={{ color: "green.200" }} textShadow="1px 1px 2px rgba(0,0,0,0.7)">Shop now</Text>
        </VStack>
        {/* No separate Image component needed here as it's a background */}
      </Box>
    </HStack>
  );
};

export default Product7;

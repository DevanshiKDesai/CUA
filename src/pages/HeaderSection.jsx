import {
  Box,
  Button,
  Flex,
  Heading,
  Image,
  SkeletonCircle,
  SkeletonText,
  Text,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // Import Link and useNavigate
import purchasePointLogo from "../assets/purchase-point-logo1.png";

export const Main = () => { // Component name remains Main
  // Hooks must be declared at the top level, before any conditional returns.
  const navigate = useNavigate();

  const [isLoading, setLoading] = useState(true);
  useEffect(() => {
    // Simulate a loading delay
    const timer = setTimeout(() => {
      setLoading(false); // Set loading to false after 2 seconds
    }, 2000);

    return () => clearTimeout(timer); // Cleanup the timer
  }, []);

  // Conditional rendering for the loading state (Skeleton)
  if (isLoading) {
    return (
      <Box padding='6' boxShadow='lg' bg='white' minH="80vh"> {/* Added minHeight for better skeleton appearance */}
        <SkeletonCircle size='10' />
        <SkeletonText mt='4' noOfLines={4} spacing='4' skeletonHeight='2' />
        <SkeletonText mt='4' noOfLines={4} spacing='4' skeletonHeight='2' />
        <SkeletonText mt='4' noOfLines={4} spacing='4' skeletonHeight='2' />
        <SkeletonText mt='4' noOfLines={4} spacing='4' skeletonHeight='2' />
        <SkeletonText mt='4' noOfLines={4} spacing='4' skeletonHeight='2' />
        <SkeletonText mt='4' noOfLines={4} spacing='4' skeletonHeight='2' />
      </Box>
    );
  }

  // Helper function for consistent click behavior to category pages
  const handleCategoryClick = (category) => {
    navigate(`/category/${category}`);
  };

  // Helper function for general shop now links 
  const handleShopNowClick = (path) => {
    navigate(path);
  };

  return (
    // This is the main container for all content below the Navbar/Pannel
    <Flex w="100%" justifyContent={"space-evenly"} mt={5} flexWrap="wrap">
      {/* Left Column (20% width) */}
      <Box w={{ base: "95%", md: "20%" }} mb={{ base: 5, md: 0 }}>
        {/* Floor Care Card */}
        <Box
          height="250px" bg="#E6CFA7" borderRadius={8} p={4} cursor="pointer"
          onClick={() => handleCategoryClick("Electronics")}
          _hover={{ boxShadow: "lg", transform: "scale(1.01)", transition: "0.2s ease-in-out" }}>
          <Box display={"flex"} flexDirection={"column"} alignItems="flex-start">
            <Text fontSize={25} className="roboto-bold" mt={1}>Floor care for so much less</Text>
            <Text
            as="u" // This creates the underline
            cursor="pointer"
            fontSize={17}
            fontWeight="bold" // This makes the text bold
            onClick={(e) => { e.stopPropagation(); handleCategoryClick("Electronics"); }}
            mt={10}
          >
            Shop now
          </Text>
          </Box>
          <Flex justifyContent={"flex-end"} alignItems="flex-end" height="150px">
            <Image src="https://github.com/B2Kumar03/homepageImage/blob/main/shark-removebg-preview.png?raw=true" alt="Shark Vacuum" w="200px" objectFit="contain" mr={-4} mb={14} />
          </Flex>
        </Box>

        {/* Top Styles Card */}
        <Box
          bg="#D9E4F5" mt={8} height="250px" p={4} borderRadius={8} cursor="pointer"
          onClick={() => handleCategoryClick("Women's Fashion")}
          _hover={{ boxShadow: "lg", transform: "scale(1.01)", transition: "0.2s ease-in-out" }}>
          <Box ml={1} display={"flex"} flexDirection={"column"} alignItems="flex-start">
            <Text fontSize={20} className="roboto-bold" mt={1}>Top styles,low <br /> Prices</Text>
          </Box>
          <Flex alignItems="flex-start" justifyContent="space-between" mt={12}>
  <Box>
    <Heading size="lg" color="black">
      <sup>$</sup>22<sup>43</sup>
    </Heading>
  </Box>
  <Box overflow="hidden" ml={2} alignSelf="flex-start" marginTop={-120}> {/* 👈 This makes the image align to the top */}
    <Image
      src="https://github.com/B2Kumar03/homepageImage/blob/main/woman-removebg-preview.png?raw=true"
      alt="Woman Fashion"
      maxW="130px"
      objectFit="contain"
    />
  </Box>
</Flex>

        </Box>

        {/* Let's Play Under $25 Card */}
        <Box
  bg="#a1f995ff" mt={8} borderRadius={8} p={4} height="250px" cursor="pointer"
  onClick={() => handleCategoryClick("Toys")}
  _hover={{ boxShadow: "lg", transform: "scale(1.01)", transition: "0.2s ease-in-out" }}>
  <Flex justifyContent={"space-around"} alignItems="flex-start">
    <Box>
      <Text fontSize={25} className="roboto-bold" mt={1}>Let's play under $25</Text>
      <Text as="u"
  cursor="pointer"
  onClick={(e) => { e.stopPropagation(); handleCategoryClick("Toys"); }}
  mt={2}
  fontWeight="bold" // Added this prop
>
  Shop toys
</Text>
    </Box>
    {/* Added mt={4} for top margin */}
    <Image src="https://github.com/B2Kumar03/homepageImage/blob/main/toys-removebg-preview.png?raw=true" alt="Toys" w="165px" objectFit="contain" mt={6} />
  </Flex>
</Box>
      </Box>

      {/* Middle Column (50% width) */}
      <Box w={{ base: "95%", md: "50%" }} mb={{ base: 5, md: 0 }}>
        {/* Spring Savings Card (Large Banner-like section) */}
        <Box
          height={{ base: "250px", md: "370px" }} bg="#b3fecbff" borderRadius={8} p={4} cursor="pointer"
          onClick={() => handleCategoryClick("Electronics")}
          _hover={{ boxShadow: "lg", transform: "scale(1.01)", transition: "0.2s ease-in-out" }}>
          <Flex justifyContent={"space-evenly"} alignItems="center">
            <Box display={"flex"} flexDirection={"column"} justifyContent={"center"} alignItems="flex-start">
              <Box mt={4}>
                <Heading color="black" size="4xl" mb={1}>Spring</Heading>
                <Heading color="black" size="2xl" mt="-1">Savings</Heading>
              </Box>
              <Button border={"1px solid black"} borderRadius={20} mt={4} bg="white"
                onClick={(e) => { e.stopPropagation(); handleCategoryClick("Electronics"); }}>
                Shop all
              </Button>
              <Box mt={5} overflow={"hidden"} whiteSpace={"nowrap"}>
                <Image src="https://github.com/B2Kumar03/homepageImage/blob/main/price-removebg-preview.png?raw=true" alt="Price" width="120px" ml={-4} objectFit="contain" />
              </Box>
            </Box>
            <Box>
              <Image src="https://github.com/B2Kumar03/homepageImage/blob/main/samsungTv-removebg-preview.png?raw=true" alt="Samsung TV" w={{ base: "180px", md: "400px" }} objectFit="contain" />
            </Box>
          </Flex>
        </Box>

        {/* Budget Friendly Furniture & Flash Deals Cards (Row of two) */}
        <Flex mt={8} borderRadius={8} justifyContent={"space-between"} flexWrap="wrap">
          {/* Budget Friendly Furniture */}
          <Box
            w={{ base: "100%", sm: "48%" }} height={"250px"} bg="#D0CCC0"
            bgImage={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOFQZ3FlDEstQTuk_IZut4w2q9Ssz5FdfxBw&s"}
            backgroundSize="cover" backgroundPosition="center" borderRadius={8} p={4}
            mb={{ base: 5, sm: 0 }} cursor="pointer"
            onClick={() => handleCategoryClick("Furniture")}
            _hover={{ boxShadow: "lg", transform: "scale(1.01)", transition: "0.2s ease-in-out" }}>
            <Box height={"100%"} display="flex" flexDirection="column" justifyContent="space-between" alignItems="flex-start">
              <Box><Heading size="md" color="black">Budget friendly <br /> furniture</Heading></Box>
              <Box>
              <Text
                cursor="pointer"
                onClick={(e) => { e.stopPropagation(); handleCategoryClick("Furniture"); }}
                fontWeight="bold"       // Makes the text bold
                textDecoration="underline" // Underlines the text
              >
                Shop now
              </Text>
            </Box>
              <Box><Text fontSize="sm" color="black">From</Text><Heading size="md" color="black"><sup>$</sup>78</Heading></Box>
            </Box>
          </Box>

          {/* Flash Deals */}
<Box
  w={{ base: "100%", sm: "48%" }}
  bg="#FDE77F"
  h="250px"
  borderRadius={8}
  p={4}
  cursor="pointer"
  onClick={() => handleCategoryClick("Electronics")}
  _hover={{ boxShadow: "lg", transform: "scale(1.01)", transition: "0.2s ease-in-out" }}
>
  <Flex flexDirection="column" alignItems="flex-start" height="100%">
    <Box>
      <Text fontSize={30} className="roboto-bold" mt={0}>
        Up to 40% off
      </Text>
    </Box>

    <Flex flexGrow={1} alignItems="flex-end" justifyContent="space-between" w="100%" h="20%">
      <Box>
        <Heading size="xl" mt={10} mb="20px"> {/* reduced from 50px to 20px */}
          Flash Deals
        </Heading>

        <Text
          as="u"
          fontWeight={"bold"} // Makes the text bold
          cursor="pointer"
          mt={10} // reduced from 50px to 10px
          mb="10px" // optional: add margin below if you want spacing
          onClick={(e) => {
            e.stopPropagation();
            handleCategoryClick("Electronics");
          }}
        >
          Shop now
        </Text>
      </Box>

      <Box overflow={"hidden"}>
        <Image
          src="https://github.com/B2Kumar03/homepageImage/blob/main/lamp-removebg-preview.png?raw=true"
          alt="Lamp"
          maxW="200px"
          objectFit="contain"
        />
      </Box>
    </Flex>
  </Flex>
</Box>

        </Flex>

        {/* Free Same-day Delivery Card */}
        <Box bg="#FFC21F" mt={8} borderRadius={8} p={4} height="180px">
          <Flex>
            <Box w={"70%"} p={2}>
              <Text fontSize={25}>Enjoy Free Same-day delivery low prices !{" "}</Text>
              <Text fontSize="sm" mt={1}>Terms and conditions apply*</Text>
              <Box mt={4}>
                <Text as="b" cursor="pointer" onClick={() => handleShopNowClick("/Purchase-plus")} style={{ textDecoration: 'underline' }}>Join Purchase Point+</Text>
              </Box>
            </Box>
            <Box w={"55%"} bg="white" color="#0170DA" borderLeftRadius={50} display="flex" alignItems="center" justifyContent="center">
              <Image src={purchasePointLogo} alt="Purchase Point+" w="150px" />
            </Box>
          </Flex>
        </Box>
      </Box>

      {/* Right Column (20% width) */}
      <Box w={{ base: "95%", md: "20%" }}>
        {/* Personal Care Savings Card */}
        <Box
          height="250px" bg="#E7EDF6" borderRadius={8} p={4} cursor="pointer"
          onClick={() => handleCategoryClick("Personal Care")}
          _hover={{ boxShadow: "lg", transform: "scale(1.01)", transition: "0.2s ease-in-out" }}>
          <Box><Text fontSize={27} className="roboto-bold" p={1}>Save on personal care</Text></Box>
          <Flex p={1} justifyContent="space-between" alignItems="flex-end" height="150px" >
            <Box className="roboto-regular"><Text as="u" cursor="pointer" fontSize={16} fontWeight={"bold"} onClick={(e) => { e.stopPropagation(); handleCategoryClick("Personal Care"); }}>Shop now</Text></Box>
            <Box><Image src="https://github.com/B2Kumar03/homepageImage/blob/main/savingss-removebg-preview.png?raw=true" alt="Personal Care Savings" w="185px" objectFit="contain"/></Box>
          </Flex>
        </Box>

        {/* Apple Savings Card */}
        <Box
          height="260px" bg="#FEEABF" mt={5} borderRadius={8} p={4} cursor="pointer"
          onClick={() => handleCategoryClick("Electronics")}
          _hover={{ boxShadow: "lg", transform: "scale(1.01)", transition: "0.2s ease-in-out" }}>
          <Box><Text fontSize={24} className="roboto-bold" p={1}>Apple savings up to $150 off</Text></Box>
          <Flex p={1} justifyContent="space-between" alignItems="flex-end" height="150px">
          <Box className="roboto-regular">
          <Text
            as="u" // Keeps the underline
            cursor="pointer"
            marginTop={2}
            fontSize={18}
            fontWeight={"bold"} // Makes the text bold
            onClick={(e) => { e.stopPropagation(); handleCategoryClick("Electronics"); }}
          >
            Shop now
          </Text>
        </Box>
            <Box ml={4}><Image src="https://github.com/B2Kumar03/homepageImage/blob/main/smartphone2-removebg-preview.png?raw=true" w="160px" objectFit="contain" alt="Smartphone" /></Box>
          </Flex>
        </Box>

        {/* Home Category Card */}
        <Box
          height="350px" bg="#a5eeabff" mt={8} borderRadius={8} p={4} cursor="pointer"
          onClick={() => handleCategoryClick("Home")}
          _hover={{ boxShadow: "lg", transform: "scale(1.01)", transition: "0.2s ease-in-out" }}
          display="flex" flexDirection="column" justifyContent="space-between" alignItems="center" textAlign="center">
          <Heading size="md" color="white" textShadow="1px 1px 3px rgba(0,0,0,0.6)">Shop for Your Home</Heading>
          <Image src="https://media.istockphoto.com/id/1145669250/photo/asian-girl-shopping-for-kitchenware-in-retail-store.jpg?s=612x612&w=0&k=20&c=BKDytx4efDwS8D1djLFfOzrCmupn7xlKFAUkUpXbx_I=" alt="Home Goods" h="auto" maxH="200px" objectFit="contain" borderRadius="md" />
          <Text fontSize="md" color="white" textShadow="1px 1px 2px rgba(0,0,0,0.5)">Find everything for your living space.</Text>
          <Button size="sm" bg="white" color="black" borderRadius="full" mt={2}
            onClick={(e) => { e.stopPropagation(); handleCategoryClick("Home"); }}>
            Explore Home
          </Button>
        </Box>
      </Box>
    </Flex>
  );
};

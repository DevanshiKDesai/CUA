import {
  Box,
  Button,
  Flex,
  Grid,
  GridItem,
  Image,
  Text,
  VStack,
  Link,
  useBreakpointValue
} from "@chakra-ui/react";
import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaPinterest, FaYoutube } from "react-icons/fa";

export const Footer = () => {
  const columnCount = useBreakpointValue({ base: 2, sm: 3, md: 4, lg: 5 });
  const linkSpacing = useBreakpointValue({ base: 2, md: 4 });

  const footerLinks = [
    {
      title: "Customer Service",
      links: [
        "Help Center",
        "Returns & Refunds",
        "Order Tracking",
        "Contact Us",
        "Feedback"
      ]
    },
    {
      title: "About Walmart",
      links: [
        "Our Company",
        "Careers",
        "Sustainability",
        "Social Responsibility",
        "Investors"
      ]
    },
    {
      title: "Services",
      links: [
        "Walmart+",
        "Grocery Delivery",
        "Pharmacy",
        "Photo Center",
        "Financial Services"
      ]
    },
    {
      title: "Shop",
      links: [
        "All Departments",
        "Store Directory",
        "New Arrivals",
        "Clearance",
        "Gift Cards"
      ]
    },
    {
      title: "Resources",
      links: [
        "Recalls",
        "Product Guides",
        "Terms of Use",
        "Privacy Policy",
        "Accessibility"
      ]
    }
  ];

  return (
    <Box mt={100} bg="white" boxShadow="0 -2px 10px rgba(0,0,0,0.1)">
      {/* Feedback Section */}
      <Box bg="#E6F1FC" py={10} textAlign="center">
        <Text fontSize="xl" mb={4} className="roboto-regular">
          We'd love to hear what you think!
        </Text>
        <Button
          border="1px solid black"
          borderRadius="full"
          bg="white"
          px={8}
          py={6}
          fontWeight="normal"
          _hover={{ bg: "gray.50", transform: "scale(1.02)" }}
          transition="all 0.2s"
        >
          Give feedback
        </Button>
      </Box>

      {/* Main Footer Links */}
      <Box bg="#004F9A" color="white" py={10}>
        <Box maxW="container.xl" mx="auto" px={4}>
          <Grid
            templateColumns={`repeat(${columnCount}, 1fr)`}
            gap={6}
            mb={8}
          >
            {footerLinks.map((section, index) => (
              <GridItem key={index}>
                <Text fontWeight="bold" mb={4} fontSize="lg">
                  {section.title}
                </Text>
                <VStack align="start" spacing={linkSpacing}>
                  {section.links.map((link, i) => (
                    <Link
                      key={i}
                      href="#"
                      _hover={{ textDecoration: "underline", color: "blue.100" }}
                      fontSize="sm"
                    >
                      {link}
                    </Link>
                  ))}
                </VStack>
              </GridItem>
            ))}
          </Grid>

          {/* Social Media */}
          <Flex justify="center" mb={8} gap={6}>
            <Link href="#" _hover={{ color: "blue.200" }}>
              <FaFacebook size={24} />
            </Link>
            <Link href="#" _hover={{ color: "blue.200" }}>
              <FaTwitter size={24} />
            </Link>
            <Link href="#" _hover={{ color: "blue.200" }}>
              <FaInstagram size={24} />
            </Link>
            <Link href="#" _hover={{ color: "blue.200" }}>
              <FaPinterest size={24} />
            </Link>
            <Link href="#" _hover={{ color: "blue.200" }}>
              <FaYoutube size={24} />
            </Link>
          </Flex>

          {/* App Download */}
          <Flex justify="center" mb={8} align="center" gap={4}>
            <Text fontSize="sm">Get the Walmart App:</Text>
            <Link href="#">
              <Image
                src="https://i5.walmartimages.com/dfwrs/76316474-f70e/k2-_67001355-c576-4ca2-989d-260a2673c41a.v1.png"
                w={120}
                h="auto"
              />
            </Link>
          </Flex>

          {/* Copyright */}
          <Text textAlign="center" fontSize="sm" opacity={0.8}>
            © {new Date().getFullYear()} Walmart. All Rights Reserved.
          </Text>
        </Box>
      </Box>
    </Box>
  );
};
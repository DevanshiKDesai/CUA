import {
  Box,
  Button,
  Circle,
  Flex,
  Image,
  Text,
  useToast,
  Heading,
  SimpleGrid,
  Center
} from "@chakra-ui/react";
import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CiHeart } from "react-icons/ci";
import { GoPlus } from "react-icons/go";
import { AuthContext } from "../AuthContext/AuthProvider";
import boyAndGirl from "../assets/boyAndGirl.png";

// --- START: Product Data ---
export const festivalProducts = [
  {
    id: "festival_headband",
    name: "Bohemian Flower Headband",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS18TsLlwKQLnmwBypMEy4HdwC1939UmiDarwb5O1whrYAFH3ZvVp5cE_U78VqHXTYWHUi6gPJsqg08ta4EY4gx7xw2arabbgEJ-2G-idOvX4P9Fx1iy4jQow",
    price: 15.00,
    description: "Embrace your inner free spirit with this beautifully handmade flower headband. Perfect for adding a touch of bohemian charm to any festival outfit, it features vibrant, lifelike blooms that stay fresh all day. Lightweight and comfortable for extended wear. Each headband is crafted with high-quality artificial flowers that look incredibly realistic and are securely attached to a flexible, comfortable band. Ideal for music festivals, beach parties, or adding a whimsical touch to your everyday look.",
    inStock: true,
    category: "Accessories",
    material: "Artificial Flowers, Fabric, Elastic Band",
    color: "Multi-color",
    rating: 4.8,
    reviews: 125,
    delivery: "Standard (3-5 business days)",
    returnPolicy: "30-day free returns",
    isSponsored: false,
  },
  {
    id: "festival_backpack",
    name: "Anti-Theft Festival Backpack",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQe720p26IOQBUlZw1Q7jpE9_BGcGFjPEG6vc6JjEj5KBY-5Vk8g49wI1Yh9JDP3unZgln5EyKYadMWLoMd7rj-D_xu840Ep0bI9HK6DIFeBGeLmmkL8yJmDw",
    price: 49.99,
    description: "Keep your valuables safe and secure at crowded events with this innovative anti-theft backpack. Featuring hidden zippers, RFID-blocking pockets, and slash-resistant material, it offers peace of mind while you enjoy the music. Spacious yet compact, with multiple compartments for organized storage. Designed with a sleek, minimalist aesthetic, it's both functional and stylish for any adventure. Water-resistant fabric protects your belongings from unexpected spills or rain.",
    inStock: true,
    category: "Bags",
    material: "High-density Polyester, Steel Mesh (slash-resistant layer)",
    color: "Black",
    sizes: ["One Size"],
    rating: 4.6,
    reviews: 310,
    delivery: "Express (1-2 business days)",
    returnPolicy: "60-day hassle-free returns",
    isSponsored: true,
  },
  {
    id: "festival_glitter",
    name: "Chunky Face & Body Glitter",
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTCkleExSvYsuN87jsnVDqxypmFSWWk7a0SG9wkjDIodQ0Mppf1lx-f59HyslLjjZTrSfsAWBs5eY-LWO_d1WsW4xbsyVTzTx0Q85vZnGK4L8bF6WZkyvMQMkbd",
    price: 8.50,
    description: "Shine bright with this eco-friendly, biodegradable chunky glitter for your face and body. Easy to apply and long-lasting, it creates a dazzling, multi-dimensional sparkle that's perfect for a show-stopping festival look. Available in a variety of vibrant colors. Made with plant-based ingredients, it's gentle on the skin and environmentally conscious. Perfect for adding a festive glow to your cheeks, collarbones, or hair. Comes in a convenient resealable pot.",
    inStock: true,
    category: "Beauty",
    material: "Plant-based Biodegradable Glitter",
    color: "Iridescent Rainbow",
    rating: 4.9,
    reviews: 250,
    delivery: "Standard (3-5 business days)",
    returnPolicy: "Final Sale",
    isSponsored: false,
  },
  {
    id: "festival_sunglasses",
    name: "Retro Round Festival Sunglasses",
    image: "https://image4.cdnsbg.com/1/13/670289_1709003844356.jpg?width=640&height=320",
    price: 22.00,
    description: "Step out in style with these chic retro round sunglasses. Offering full UV400 protection, they shield your eyes from the sun while completing your effortlessly cool festival ensemble. Durable frame and comfortable fit for all-day wear. The classic round design with a modern twist ensures you'll stand out in the crowd. Lightweight yet robust, these sunglasses are built to last through many festivals and adventures.",
    inStock: true,
    category: "Accessories",
    material: "Polycarbonate Frame, Acrylic Lenses",
    color: "Black",
    rating: 4.5,
    reviews: 180,
    delivery: "Standard (3-5 business days)",
    returnPolicy: "30-day free returns",
    isSponsored: false,
  },
  {
    id: "festival_poncho",
    name: "Lightweight Rain Poncho",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQHYB92Ltf-cRpzKQZtWc3HvO3-7xPS2ehals_3Tk73VAd6fbDaM8IEqx04AnMRvDMaziolTLQRD1DcndiG3VFzyCr-4k4e_ous4Y36dxKVrpfv17ieKOx3Qw",
    price: 19.99,
    description: "Don't let unexpected rain dampen your festival spirit! This compact and reusable rain poncho is your essential companion for outdoor events. It's incredibly lightweight, easy to fold, and provides reliable protection, ensuring you stay dry and comfortable. Designed for quick deployment, it fits over your clothes and backpack, offering full coverage. Comes with a small carrying pouch for ultimate portability.",
    inStock: true,
    category: "Apparel",
    material: "Ripstop Polyester",
    color: "Clear",
    sizes: ["One Size"],
    rating: 4.7,
    reviews: 95,
    delivery: "Standard (3-5 business days)",
    returnPolicy: "30-day free returns",
    isSponsored: false,
  },
  {
    id: "festival_powerbank",
    name: "Portable Power Bank 10000mAh",
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQLR03qUuoL8dRXCRWjNLTAFUwm7b2YekMgaNpwBvYQEoUf5fbLV51T2HprpsCHehgyiLHQmPG6oIctw0cDynkKNpWDsQYPqkz-sRybPffaNbCmdwa55ehjUQ",
    price: 35.00,
    description: "Stay connected throughout the festival with this high-capacity 10000mAh portable power bank. It provides multiple charges for your smartphone and other devices, ensuring you capture every moment without worrying about a dead battery. Fast charging capabilities and universal compatibility with USB-powered devices. Its compact design makes it easy to carry in your pocket or backpack, ensuring you're always powered up.",
    inStock: true,
    category: "Electronics",
    material: "Aluminum Alloy, Lithium-ion Battery",
    color: "Black",
    rating: 4.7,
    reviews: 420,
    delivery: "Express (1-2 business days)",
    returnPolicy: "90-day warranty",
    isSponsored: true,
  },
  {
    id: "festival_hydration_pack",
    name: "Hydration Backpack with 2L Bladder",
    image: "https://m.media-amazon.com/images/I/71XmU7S+WLL._AC_SL1500_.jpg", // Example image, replace with a better one if available
    price: 39.99,
    description: "Stay hydrated and energized during long festival days with this lightweight hydration backpack. Includes a 2-liter BPA-free water bladder, easily accessible through a bite valve. Features multiple pockets for snacks, phone, and other small essentials. Adjustable straps provide a comfortable, secure fit for all-day wear, perfect for dancing and moving freely. Essential for any active festival-goer.",
    inStock: true,
    category: "Bags",
    material: "Nylon, BPA-free TPU",
    color: "Blue",
    sizes: ["One Size"],
    rating: 4.5,
    reviews: 150,
    delivery: "Standard (3-5 business days)",
    returnPolicy: "30-day free returns",
    isSponsored: false,
  }
];

export const packingProducts = [
  {
    id: "sunglasses",
    name: "Madden NYC Noely Black Plastic Oval Sunglasses",
    image: "https://m.media-amazon.com/images/I/31zO-LB61RL.jpg",
    price: 12.98,
    description: "Elevate your style with these sleek black plastic oval sunglasses for women. Designed for a fashionable look, they offer reliable UV protection, making them a perfect accessory for any trip, whether it's a sunny beach or a city tour. Lightweight and comfortable for prolonged wear, with a classic design that complements any outfit. Comes with a protective pouch for easy storage.",
    inStock: true,
    category: "Accessories",
    material: "Plastic Frame, Polycarbonate Lenses",
    color: "Black",
    rating: 4.4,
    reviews: 200,
    delivery: "Standard (3-5 business days)",
    returnPolicy: "30-day free returns",
    isSponsored: false,
  },
  {
    id: "luggage",
    name: "Travelhouse Hardshell Carry-on Luggage",
    image: "https://m.media-amazon.com/images/I/71y4Z3TIVhL.jpg",
    price: 79.0,
    description: "Travel with ease using this lightweight and durable 20-inch hardshell carry-on luggage. Equipped with a built-in TSA lock for security and smooth-rolling spinner wheels, it's designed for effortless maneuverability through airports and stations. Ideal for short trips and weekend getaways, fitting most airline overhead compartments. The scratch-resistant finish keeps it looking new, even after frequent travel.",
    inStock: true,
    category: "Luggage",
    material: "ABS Hardshell",
    color: "Silver",
    sizes: ["20-inch (Carry-on)"],
    rating: 4.7,
    reviews: 550,
    delivery: "Standard (3-5 business days)",
    returnPolicy: "60-day manufacturer warranty",
    isSponsored: true,
  },
  {
    id: "large-suitcase",
    name: "American Tourister Cargo Max 28'' Hardside Luggage",
    image: "https://i5.walmartimages.com/seo/American-Tourister-Cargo-Max-28-Hardside-Large-Checked-Spinner-Luggage-Single-Piece-Olive_eff60afa-e9bd-4a24-88c6-fad491c7e9a8_1.dcfb297eea0e13d7d11c72a44fe62d7b.jpeg?odnHeight=573&odnWidth=573&odnBg=FFFFFF",
    price: 119.0,
    description: "Perfect for longer journeys, this spacious 28-inch hardside checked spinner luggage offers ample packing space. Its expandable capacity accommodates extra souvenirs, while the robust design ensures your belongings are protected during transit. Comes with a smooth, multi-directional spinner wheels for easy navigation. The interior features cross-straps and a zippered mesh divider to keep your items organized and secure.",
    inStock: false, // This product is out of stock in your data
    category: "Luggage",
    material: "Polycarbonate, Polyester Lining",
    color: "Olive",
    sizes: ["28-inch (Large Checked)"],
    rating: 4.5,
    reviews: 410,
    delivery: "Currently Unavailable",
    returnPolicy: "N/A - Out of Stock",
    isSponsored: false,
  },
  {
    id: "travel-pillow",
    name: "Memory Foam Travel Neck Pillow",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt50SxJP_r_zYMwLbOljOOGIpRKoehy_ij4Q&s",
    price: 24.99,
    description: "Ensure a restful journey with this ergonomic memory foam travel neck pillow. Its contoured design provides superior neck and head support, preventing stiffness and discomfort during long flights or car rides. Soft, breathable cover for added comfort. Features a snap button to attach to your luggage for easy transport. The cover is removable and machine-washable for hygiene.",
    inStock: true,
    category: "Travel Accessories",
    material: "Memory Foam, Velour Cover",
    color: "Grey",
    rating: 4.8,
    reviews: 600,
    delivery: "Standard (3-5 business days)",
    returnPolicy: "30-day free returns",
    isSponsored: false,
  },
  {
    id: "portable-charger",
    name: "Anker Portable Charger",
    image: "https://m.media-amazon.com/images/I/31s+5kNtJFL._SY300_SX300_.jpg",
    price: 39.99,
    description: "Never run out of battery again with the Anker Portable Charger. This high-capacity power bank is capable of providing multiple charges for your smartphones, tablets, and other USB-powered devices, making it an essential gadget for travelers on the go. Compact and lightweight, it slips easily into any bag. Equipped with fast-charging technology to power up your devices quickly and efficiently.",
    inStock: true,
    category: "Electronics",
    material: "Plastic Casing, Lithium Polymer Battery",
    color: "White",
    rating: 4.9,
    reviews: 1500,
    delivery: "Express (1-2 business days)",
    returnPolicy: "18-month warranty",
    isSponsored: true,
  },
  {
    id: "travel-adaptor",
    name: "Universal Travel Adapter",
    image: "https://m.media-amazon.com/images/I/41l66eooG8L._SX300_SY300_QL70_FMwebp_.jpg",
    price: 19.99,
    description: "Stay powered up worldwide with this all-in-one universal travel adapter. Compatible with outlets in over 150 countries, it features multiple USB ports for charging all your devices simultaneously. Compact and lightweight, it's a must-have for international adventurers. Built-in safety shutters and a fuse ensure protection for your electronics. Its versatile design makes it the only adapter you'll need for global travel.",
    inStock: true,
    category: "Electronics",
    material: "PC Fireproof Material",
    color: "Black",
    rating: 4.6,
    reviews: 350,
    delivery: "Standard (3-5 business days)",
    returnPolicy: "60-day free returns",
    isSponsored: false,
  }
];
// --- END: Product Data ---

const Product5 = ({ pageType }) => {
  const { addToCart } = useContext(AuthContext);
  const toast = useToast();
  const navigate = useNavigate();

  const initialDisplayCount = 3;
  const productsToAddOnClick = 3;

  const [displayCount, setDisplayCount] = useState(initialDisplayCount);

  let productsSource;
  let currentDisplayHeading = "Packing Essentials";

  if (pageType === "festival") {
    productsSource = festivalProducts;
    currentDisplayHeading = "The Festival Shop";
  } else {
    productsSource = packingProducts;
  }

  const displayedProducts = productsSource.slice(0, displayCount);

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({
      title: `${product.name} added to cart!`,
      status: "success",
      duration: 3000,
      isClosable: true,
      position: "bottom-right"
    });
  };

  const handleViewMoreLess = () => {
    if (displayCount < productsSource.length) {
      setDisplayCount(prevCount => Math.min(prevCount + productsToAddOnClick, productsSource.length));
    } else {
      setDisplayCount(initialDisplayCount);
    }
  };

  const ProductCard = ({ product }) => {
    const handleCardClick = () => {
      navigate(`/product-details/${product.id}`);
    };

    return (
      <Box
        border="1px solid #e2e8f0"
        p={4}
        borderRadius="md"
        width="100%"
        maxW="280px"
        position="relative"
        bg="white"
        boxShadow="sm"
        _hover={{ boxShadow: "md", transform: "scale(1.02)", transition: "0.2s ease-in-out" }}
        cursor="pointer"
        onClick={handleCardClick}
      >
        <Circle
          size="30px"
          position="absolute"
          top="8px"
          right="8px"
          bg="white"
          zIndex="1"
          boxShadow="sm"
          display="flex"
          alignItems="center"
          justifyContent="center"
          onClick={(e) => {
            e.stopPropagation();
            console.log("Added to favorites: " + product.name);
          }}
          _hover={{ bg: "gray.100" }}
        >
          <CiHeart size={20} />
        </Circle>

        <Image
          src={product.image}
          alt={product.name}
          height="200px"
          width="100%"
          objectFit="contain"
          mx="auto"
          mb={3}
        />

        <Text fontWeight="bold" mt={2} noOfLines={1}>{product.name}</Text>
        <Text color="gray.600" fontSize="lg" fontWeight="semibold" my={1}>
          ${product.price.toFixed(2)}
        </Text>

        <Button
          mt={3}
          size="sm"
          width="100%"
          border="1px solid"
          borderColor="gray.200"
          onClick={(e) => handleAddToCart(e, product)}
          isDisabled={!product.inStock}
          leftIcon={<GoPlus />}
        >
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </Button>
      </Box>
    );
  };

  return (
    <Flex
      direction={{ base: "column", lg: "row" }}
      gap={6}
      align="flex-start"
      mt={6}
      px={{ base: 4, md: 8 }}
    >
      <Box flex="1" width="100%">
        <Flex justify="space-between" align="center" mb={6} pl={2}>
          <Heading as="h2" size="xl">
            {currentDisplayHeading}
          </Heading>
          {productsSource.length > initialDisplayCount && (
            <Button
              variant="ghost"
              colorScheme="green"
              onClick={handleViewMoreLess}
              size="sm"
            >
              {displayCount < productsSource.length ? "View More" : "Show Less"}
            </Button>
          )}
        </Flex>

        <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={6} width="100%">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </SimpleGrid>
      </Box>

      <Box
        bgImage={`url(${boyAndGirl})`}
        bgSize="cover"
        bgPos="center"
        width={{ base: "100%", lg: "500px", xl: "600px" }}
        height={{ base: "250px", md: "350px", lg: "400px" }}
        borderRadius="lg"
        p={6}
        display="flex"
        flexDirection="column"
        justifyContent="flex-end"
        color="white"
        textShadow="1px 1px 3px rgba(0,0,0,0.8)"
        boxShadow="md"
        _hover={{ transform: "scale(1.01)", transition: "0.2s ease-in-out", cursor: "pointer" }}
        onClick={() => navigate("/festival")}
        flexShrink={0}
      >
        <Text fontSize={{ base: "xl", md: "2xl" }} fontWeight="bold">
          Concert-ready outfits
        </Text>
        <Heading fontSize={{ base: "2xl", md: "3xl", lg: "4xl" }} fontWeight="extrabold">
          The Festival Shop
        </Heading>
      </Box>

    </Flex>
  );
};

export default Product5;
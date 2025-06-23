import {
    Box,
    Button,
    Circle,
    Flex,
    HStack,
    Image,
    InputGroup,
    InputRightElement,
    Menu,
    MenuButton,
    MenuDivider,
    MenuItem,
    MenuList,
    Text,
    useDisclosure,
} from "@chakra-ui/react";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoGridOutline } from "react-icons/io5";
import { VscServerProcess } from "react-icons/vsc";
import { BsUiRadiosGrid } from "react-icons/bs";
import { RiHistoryFill } from "react-icons/ri";
import { Input } from "@chakra-ui/react";
import { Search2Icon } from "@chakra-ui/icons";
import { CiHeart } from "react-icons/ci";
import { BiLogIn, BiUser } from "react-icons/bi";
import { BsCart2 } from "react-icons/bs";
import React, { useContext, useState } from "react";
import { Link as ReactRouterLink, useNavigate } from "react-router-dom";
import { Link as ChakraLink } from "@chakra-ui/react";
import { AuthContext } from "../AuthContext/AuthProvider";
import { IoIosLogOut } from "react-icons/io";
import SideNavbar from "./SideNavbar";

const Navbar = () => {
    const { name, auth, handleSearch, cartCount, totalPrice, signOut } = useContext(AuthContext);
    const navigate = useNavigate();
    const [searchValue, setSearchValue] = useState('');
    const { isOpen, onOpen, onClose } = useDisclosure();
    const [drawerstate, setDrawerSate] = useState(false);

    // Color Palette for better control
    const walmartBlue = "#0071DC";
    const darkHoverBlue = "#005BAC"; // For oval hover backgrounds
    const darkerButtonBlue = "#004A99"; // For the sign-in button
    const walmartYellow = "#FFC326";
    const darkHoverYellow = "#FFB800";
    const lightTextGray = "#ccc";
    const lightBlueIconHover = "#CCE0F5"; // For icons/text on hover

    return (
        <HStack>
            <Flex
                justifyContent="space-between"
                w="100%"
                p={2}
                bg={walmartBlue}
                color="white"
                alignItems="center" // Ensure vertical alignment is centered
                position="fixed"
                top="0"
                left="0"
                right="0"
                zIndex="999"
            >
                {/* Mobile/Tablet Hamburger Menu & Small Logo */}
                <Box
                    fontSize={30}
                    display={{
                        base: "block",
                        sm: "block",
                        md: "block",
                        lg: "none",
                        xl: "none",
                    }}
                >
                    <Flex alignItems="center" gap={2}>
                        {/* Hamburger Menu Icon */}
                        <Box
                            p={2} // Padding for hover area
                            borderRadius="full" // Oval hover
                            _hover={{ bg: darkHoverBlue }}
                            transition="all 0.2s ease-in-out"
                        >
                            {drawerstate ? (
                                <RxHamburgerMenu
                                    onClick={() => { setDrawerSate(false); onClose(); }}
                                    style={{ cursor: "pointer" }}
                                />
                            ) : (
                                <RxHamburgerMenu
                                    onClick={() => { setDrawerSate(true); onOpen(); }}
                                    style={{ cursor: "pointer" }}
                                />
                            )}
                        </Box>
                        <SideNavbar isOpen={isOpen} onOpen={onOpen} onClose={onClose} />

                        {/* Small Walmart Logo (Mobile/Tablet) */}
                        <ChakraLink
                            as={ReactRouterLink}
                            to="/"
                            _hover={{ textDecoration: "none" }}
                            p={2} // Padding for hover area
                            borderRadius="full" // Oval hover
                            transition="all 0.2s ease-in-out"
                        >
                            <Image
                                src="https://i5.walmartimages.com/dfw/4ff9c6c9-d10e/k2-_ef2c8660-96ed-4f64-891d-329fa488c482.v1.png"
                                w="60px" // Adjusted size for better appearance
                                alt="Walmart mobile logo"
                                _hover={{ opacity: 0.9 }} // Only opacity change on image itself
                            />
                        </ChakraLink>
                    </Flex>
                </Box>

                {/* Desktop Logo */}
                <Box
                    className="logo"
                    display={{
                        base: "none",
                        sm: "none",
                        md: "none",
                        lg: "block",
                        xl: "block",
                    }}
                >
                    <ChakraLink
                        as={ReactRouterLink}
                        to="/"
                        _hover={{ textDecoration: "none" }}
                        p={2} // Padding for hover area
                        borderRadius="full" // Oval hover
                        transition="all 0.2s ease-in-out"
                    >
                        <Image
                            src="https://i5.walmartimages.com/dfw/63fd9f59-b3e1/7a569e53-f29a-4c3d-bfaf-6f7a158bfadd/v1/walmartLogo.svg"
                            alt="Walmart logo"
                            w="120px" // Adjusted size for better appearance
                            _hover={{ opacity: 0.8 }}
                        />
                    </ChakraLink>
                </Box>

                {/* Departments Menu */}
                <Box
                    color="white"
                    display={{
                        base: "none", sm: "none", md: "none", lg: "block", xl: "block",
                    }}
                >
                    <Menu>
                        <MenuButton
                            as={Button}
                            px={4}
                            py={2}
                            transition='all 0.2s ease-in-out'
                            borderRadius="full" // Oval hover
                            _hover={{ bg: darkHoverBlue }}
                            _expanded={{ bg: darkHoverBlue }}
                            bg="transparent"
                            color="white"
                            rightIcon={<IoGridOutline />}
                            fontSize="md"
                            fontWeight="bold"
                            _focus={{ boxShadow: "none" }} // Remove default focus outline
                        >
                            Departments
                        </MenuButton>
                        <MenuList color="black">
                            <MenuItem
                                onClick={() => navigate("/search?category=All")}
                                _hover={{ bg: "gray.100", color: "black" }}
                            >
                                All Departments
                            </MenuItem>
                            <MenuDivider />
                            {["Deals", "Grocery", "Easter", "Spring Shop", "Home,Garden & Tools",
                                "Clothing,Shoes", "Electronics", "Baby", "Kids", "Toys & Video Games",
                                "Pharmacy,Health & Wellness", "Beauty", "Personal Care"].map((category) => (
                                    <MenuItem
                                        key={category}
                                        onClick={() => navigate(`/search?category=${category}`)}
                                        _hover={{ bg: "gray.100", color: "black" }}
                                    >
                                        {category}
                                    </MenuItem>
                                ))}
                        </MenuList>
                    </Menu>
                </Box>

                {/* Services Menu */}
                <Box
                    color="white"
                    display={{
                        base: "none", sm: "none", md: "none", lg: "block", xl: "block",
                    }}
                >
                    <Menu>
                        <MenuButton
                            as={Button}
                            px={4}
                            py={2}
                            transition='all 0.2s ease-in-out'
                            borderRadius="full" // Oval hover
                            _hover={{ bg: darkHoverBlue }}
                            _expanded={{ bg: darkHoverBlue }}
                            bg="transparent"
                            color="white"
                            rightIcon={<BsUiRadiosGrid />}
                            fontSize="md"
                            fontWeight="bold"
                            _focus={{ boxShadow: "none" }}
                        >
                            Services
                        </MenuButton>
                        <MenuList color="black">
                            <MenuItem _hover={{ bg: "gray.100", color: "black" }}>
                                <Text className="roboto-bold">All Services</Text>
                            </MenuItem>
                            <MenuDivider />
                            {["Auto Care Center Services", "Pharmacy", "Health & Wellness",
                                "Registry,Lists,& Gift", "Custom Cakes", "Photo Services",
                                "Electronics", "Money Services", "Protection,Home & Tech",
                                "Subscription", "Community & Giving", "Ordering online",
                                "Get inspired"].map((service) => (
                                    <MenuItem
                                        key={service}
                                        _hover={{ bg: "gray.100", color: "black" }}
                                    >
                                        {service}
                                    </MenuItem>
                                ))}
                        </MenuList>
                    </Menu>
                </Box>

                {/* Search Bar */}
                <Box w={{
                    base: "100%", sm: "100%", md: "100%", lg: "2xl", xl: "2xl",
                }} mx={4} flexShrink={1}>
                    <InputGroup size="md" bg="white" borderRadius="20px">
                        <Input
                            pr="4.5rem"
                            placeholder="Search everything at Walmart online and in store"
                            borderRadius="20px"
                            className="roboto-light"
                            bg="white"
                            color="black"
                            fontSize={16}
                            onChange={(e) => setSearchValue(e.target.value)}
                            value={searchValue}
                            _hover={{ borderColor: darkHoverBlue }}
                            _focus={{ borderColor: darkerButtonBlue, boxShadow: `0 0 0 1px ${darkerButtonBlue}` }}
                        />
                        <InputRightElement width="2rem">
                            <Circle
                                size="40px"
                                bg={walmartYellow}
                                color="black"
                                cursor="pointer"
                                onClick={() => {
                                    handleSearch(searchValue);
                                    navigate(`/search?query=${encodeURIComponent(searchValue)}`);
                                }}
                                _hover={{ bg: darkHoverYellow, transform: "scale(1.05)" }}
                                transition="all 0.2s ease-in-out"
                            >
                                <Search2Icon />
                            </Circle>
                        </InputRightElement>
                    </InputGroup>
                </Box>

                {/* My Items (Wishlist) - Fixed alignment */}
                <Box
                    color="white"
                    display={{
                        base: "none", sm: "none", md: "none", lg: "block", xl: "block",
                    }}
                    flexShrink={0}
                    minW="120px"
                    h="100%"
                    alignItems="center"
                    justifyContent="center"
                >
                    <Flex
                        as={ReactRouterLink}
                        to="/reorder-details"
                        textDecoration="none"
                        p={3}
                        borderRadius="full"
                        h="100%"
                        alignItems="center"
                        _hover={{ bg: darkHoverBlue, textDecoration: "none" }}
                        transition="all 0.2s ease-in-out"
                    >
                        <Box fontSize={24} color="white" _hover={{ color: lightBlueIconHover }}>
                            <CiHeart />
                        </Box>
                        <Box ml={2}>
                            <Text
                                className="roboto-regular"
                                color={lightTextGray}
                                fontSize="14px"
                                _hover={{ color: "white" }}
                            >
                                Reorder
                            </Text>
                            <Text
                                className="roboto-bold"
                                color="white"
                                _hover={{ color: "white" }}
                            >
                                My Items
                            </Text>
                        </Box>
                    </Flex>
                </Box>

                {/* Account Menu */}
                <Box color="white" display={{
                    base: "none", sm: "none", md: "none", lg: "block", xl: "block",
                }} flexShrink={0}>
                    <Menu>
                        <MenuButton
                            as={Button}
                            px={4}
                            py={2}
                            transition="all 0.2s ease-in-out"
                            borderRadius="full"
                            _expanded={{ bg: darkHoverBlue }}
                            _hover={{ bg: darkHoverBlue }}
                            bg="transparent"
                            color="white"
                            _focus={{ boxShadow: "none" }}
                        >
                            <Flex alignItems="center">
                                <Box fontSize={24} color="white" _hover={{ color: lightBlueIconHover }}>
                                    <BiUser />
                                </Box>
                                <Box ml={2}>
                                    <Text
                                        className="roboto-regular"
                                        color={lightTextGray}
                                        fontSize="14px"
                                        _hover={{ color: "white" }}
                                    >
                                        {auth ? `Hi, ${name}` : "Sign In"}
                                    </Text>
                                    <Text
                                        className="roboto-bold"
                                        color="white"
                                        _hover={{ color: "white" }}
                                    >
                                        Account
                                    </Text>
                                </Box>
                            </Flex>
                        </MenuButton>
                        <MenuList p={4} color="black">
                            <ChakraLink
                                as={ReactRouterLink}
                                to="/account/signUp"
                                textDecoration="none"
                                _hover={{ textDecoration: "none" }}
                            >
                                {auth ? null : (
                                    <Button
                                        w="100%"
                                        bg={darkerButtonBlue}
                                        borderRadius={20}
                                        color="white"
                                        _hover={{
                                            bg: darkerButtonBlue,
                                            transform: "translateY(-1px)"
                                        }}
                                        mb={4}
                                        transition="all 0.2s ease-in-out"
                                    >
                                        Sign in or Create Account
                                    </Button>
                                )}
                            </ChakraLink>

                            {!auth && (
                                <>
                                    <MenuDivider />
                                    <MenuItem
                                        icon={<BiLogIn />}
                                        onClick={() => navigate("/account/login")}
                                        _hover={{
                                            bg: "gray.100",
                                            color: "black",
                                            transform: "translateX(2px)"
                                        }}
                                        transition="all 0.2s ease-in-out"
                                    >
                                        Login (<Text as="u">If you have Walmart account.</Text>)
                                    </MenuItem>
                                </>
                            )}

                            <MenuDivider />

                            <MenuItem
                                icon={<RiHistoryFill />}
                                _hover={{
                                    bg: "gray.100",
                                    color: "black",
                                    transform: "translateX(2px)"
                                }}
                                transition="all 0.2s ease-in-out"
                            >
                                Purchase history
                            </MenuItem>

                            <MenuItem
                                icon={<VscServerProcess />}
                                _hover={{
                                    bg: "gray.100",
                                    color: "black",
                                    transform: "translateX(2px)"
                                }}
                                transition="all 0.2s ease-in-out"
                            >
                                Walmart +
                            </MenuItem>

                            {auth && (
                                <>
                                    <MenuDivider />
                                    <MenuItem
                                        icon={<IoIosLogOut />}
                                        onClick={signOut}
                                        _hover={{
                                            bg: "gray.100",
                                            color: "black",
                                            transform: "translateX(2px)"
                                        }}
                                        transition="all 0.2s ease-in-out"
                                    >
                                        Sign out
                                    </MenuItem>
                                </>
                            )}
                        </MenuList>
                    </Menu>
                </Box>

                {/* Cart Button - Fixed alignment */}
                <Box
                    color="white"
                    flexShrink={0}
                    minW="60px"
                    h="100%"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                >
                    <Flex
                        as={ReactRouterLink}
                        to="/home/cart"
                        textDecoration="none"
                        p={3}
                        borderRadius="full"
                        h="100%"
                        alignItems="center"
                        _hover={{ bg: darkHoverBlue, textDecoration: "none" }}
                        transition="all 0.2s ease-in-out"
                        position="relative"
                    >
                        {/* Cart Icon */}
                        <Box fontSize={28} position="relative" color="white" _hover={{ color: lightBlueIconHover }}>
                            <BsCart2 />
                        </Box>

                        {/* Dynamic item count badge */}
                        {cartCount > 0 && (
                            <Box
                                position="absolute"
                                top="8px"
                                right="8px"
                                bg={walmartYellow}
                                color="black"
                                borderRadius="full"
                                minW="18px"
                                h="18px"
                                display="flex"
                                alignItems="center"
                                justifyContent="center"
                                fontSize="11px"
                                fontWeight="bold"
                                px="4px"
                                border={`1px solid ${walmartBlue}`}
                                _hover={{
                                    bg: darkHoverYellow,
                                    transform: "scale(1.1)"
                                }}
                                transition="all 0.2s ease-in-out"
                            >
                                {cartCount}
                            </Box>
                        )}
                    </Flex>
                </Box>
            </Flex>
        </HStack>
    );
};

export default Navbar;
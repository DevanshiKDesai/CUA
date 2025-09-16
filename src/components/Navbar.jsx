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
// This import is correct!
import purchasePointLogo from "../assets/purchase-point-logo1.png";

const Navbar = () => {
    const { name, auth, handleSearch, cartCount, signOut } = useContext(AuthContext);
    const navigate = useNavigate();
    const [searchValue, setSearchValue] = useState('');
    const { isOpen, onOpen, onClose } = useDisclosure();
    const [drawerstate, setDrawerSate] = useState(false);

    // Color Palette
    const walmartBlue = "#4ea6ceff";
    const darkHoverBlue = "#1684b7ff";
    const darkerButtonBlue = "#280b80ff";
    const walmartYellow = "#FFC326";
    const darkHoverYellow = "#FFB800";
    const lightTextGray = "#66e0e7ff";
    const lightBlueIconHover = "#6bbadbff";

    return (
        <HStack>
            <Flex
                justifyContent="space-between"
                w="100%"
                h="90px"
                p={1}
                bg={walmartBlue}
                color="white"
                alignItems="center"
                position="fixed"
                top="0"
                left="0"
                right="0"
                zIndex="5"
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
                        <Box
                            p={2}
                            borderRadius="full"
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

                        {/* Small Logo (Mobile/Tablet) */}
                        <ChakraLink
                            as={ReactRouterLink}
                            to="/"
                            _hover={{ textDecoration: "none" }}
                            p={2}
                            borderRadius="full"
                            transition="all 0.2s ease-in-out"
                        >
                            <Image
                                // ✅ FIX: Use the imported variable here
                                src={purchasePointLogo}
                                w="250px"
                                alt="Purchase Point mobile logo"
                                _hover={{ opacity: 0.9 }}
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
                        p={2}
                        borderRadius="full"
                        transition="all 0.2s ease-in-out"
                    >
                        <Image
                            // ✅ FIX: Use the imported variable here too
                            src={purchasePointLogo}
                            alt="Purchase Point logo"
                            w="200px"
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
                            borderRadius="full"
                            _hover={{ bg: darkHoverBlue }}
                            _expanded={{ bg: darkHoverBlue }}
                            bg="transparent"
                            color="white"
                            rightIcon={<IoGridOutline />}
                            fontSize="md"
                            fontWeight="bold"
                            _focus={{ boxShadow: "none" }}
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
                            borderRadius="full"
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
                            placeholder="Search everything at Purchase Point online and in store"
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

                {/* My Items (Wishlist) */}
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
                                        Login (<Text as="u">If you have Purchase Point account.</Text>)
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
                                Purchase Point +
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

                {/* Cart Button */}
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
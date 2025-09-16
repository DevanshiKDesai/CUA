import {
  Box,
  Button,
  Flex,
  Image,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalOverlay,
  Text,
} from "@chakra-ui/react";
import React from "react";
import { CiLocationOn } from "react-icons/ci";
import { IoHomeOutline } from "react-icons/io5";
import { FaGreaterThan } from "react-icons/fa6";
import purchasePointLogo from "../assets/purchase-point-logo1.png";

const Modalhome = ({ onClose, isOpen }) => {
  
  return (
    <>
      <Modal blockScrollOnMount={false} onClose={onClose} isOpen={isOpen} isCentered>
        <ModalOverlay />
        <ModalContent top="-1px" right={{
  base: 545,
  sm: 10,
  md: 10,
  lg: 545,
  xl: 550,
  
}} bg="#00dc1aff">
          <Flex mt={100} justifyContent="center">
            <Box>
              <Image
                borderRadius="full"
                boxSize="50px"
                src={purchasePointLogo}
                alt="logo"
              />
              <Text color="white" fontWeight={500}>
                Shipping
              </Text>
            </Box>
            <Box ml={5}>
              <Image
                borderRadius="full"
                boxSize="50px"
                src={purchasePointLogo}
                alt="logo"
              />
              <Text color="white" fontWeight={500}>
                Pickup
              </Text>
            </Box>
            <Box ml={5}>
              <Image
                borderRadius="full"
                boxSize="50px"
                src={purchasePointLogo}
                alt="logo"
              />
              <Text color="white" fontWeight={500}>
                Delivery
              </Text>
            </Box>
          </Flex>

          <ModalBody>
            <Flex flexDirection="column">
              <Box
                w="400px"
                bg="white"
                display="flex"
                flexDirection="column"
                alignItems="center"
                borderRadius="7px"
                p="10px"
              >
                <Box display={"flex"} alignItems={"center"}>
                  <Box>
                    <CiLocationOn />
                  </Box>
                  <Box>
                    <Text fontWeight={600}>
                      Add an address for shipping and delivery <br />
                    </Text>
                  </Box>
                </Box>
                <span>Akurdi, Pune - 411035</span>
                <Button
                  borderRadius="full"
                  w="300px"
                  bg="#0fdc00ff"
                  color="white"
                >
                  Add Address
                </Button>
              </Box>
              <Box
                w="400px"
                bg="white"
                display="flex"
                flexDirection="column"
                alignItems="center"
                borderRadius="7px"
                p="10px"
                mt={10}
              >
                <Box display={"flex"} alignItems={"center"}>
                  <Box>
                    <IoHomeOutline/>
                  </Box>
                  <Box>
                    <Text fontWeight={600}>
                    D Y Patil College Road,<br />
                    </Text>
                  </Box>
                </Box>
                <Box display={"flex"}><span>Akurdi, Pune - 411035</span><Text ml="130px"><FaGreaterThan /></Text></Box>
                
              </Box>
              

            </Flex>
          </ModalBody>
          <ModalFooter></ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default Modalhome;

import { Box, Container, Text } from "@chakra-ui/react";

export default function Navbar() {
  return (
    <Box h={"60px"} bg={"blue.500"}>
      <Container width={"80%"} h={"60px"}>
        <Text lineHeight={"60px"} color={"white"} as={"span"} fontSize={"24px"}>
          Fabrotec
        </Text>
      </Container>
    </Box>
  );
}

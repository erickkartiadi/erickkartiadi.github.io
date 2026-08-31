import {
  Box,
  Container,
  Flex,
  Heading,
  Text,
  VStack
} from '@chakra-ui/react';
import { useEffect } from 'react';
import ButtonContact from './ButtonContact';
import Nav from './Nav';
import SocialIcon from './SocialIcon';

function Header() {
  useEffect(() => {
    document.title = 'Erick — Software Engineer Portfolio';
  }, []);

  return (
    <Box
      as="header"
      id="top"
      w="100%"
      pt="72px"
      backgroundColor="canvas"
    >
      <Nav />
      <Container maxW="container.xl" py={{ base: '16', md: '24', lg: '28' }}>
        <VStack maxW="640px" align="flex-start" spacing="7">
          <Text color="mutedText" fontWeight="medium" fontSize={{ base: 'md', md: 'lg' }}>
            Hi, I&apos;m Erick.
          </Text>
          <Heading
            as="h1"
            maxW="10ch"
            fontSize={{ base: '5xl', sm: '6xl', lg: '7xl' }}
            lineHeight={{ base: '0.98', lg: '0.94' }}
            letterSpacing="-0.045em"
            fontWeight="600"
          >
            Software Engineer
          </Heading>
          <Text
            maxW="54ch"
            color="mutedText"
            fontSize={{ base: 'lg', md: 'xl' }}
            lineHeight="1.7"
          >
            Passionate, enthusiastic, and creative.
          </Text>
          <Flex gap="5" alignItems="center" flexWrap="wrap">
            <ButtonContact />
            <SocialIcon compact />
          </Flex>
        </VStack>
      </Container>
    </Box>
  );
}

export default Header;

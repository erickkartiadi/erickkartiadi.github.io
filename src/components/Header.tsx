import { Box, Container, Flex, Grid, Heading, Text } from '@chakra-ui/react';
import ButtonContact from './ButtonContact';
import Nav from './Nav';
import SocialIcon from './SocialIcon';

function Header() {
  return (
    <Box as="header" id="top" pt="72px">
      <Nav />
      <Container maxW="container.xl" pt={{ base: '10', md: '20' }} pb="6">
        <Grid templateColumns={{ base: '1fr', md: '1fr 1.15fr' }} alignItems="center" gap="6">
          <Box>
            <Text color="mutedText" fontWeight="medium" fontSize="lg" mb="4">
              Hi, I&apos;m Erick.
            </Text>
            <Heading
              as="h1"
              maxW="10ch"
              fontSize={{ base: '5xl', sm: '6xl', lg: '7xl' }}
              lineHeight="0.98"
              letterSpacing="-0.045em"
              fontWeight="600"
            >
              Software Engineer
            </Heading>
          </Box>
          <Box>
            <Text maxW="48ch" color="mutedText" fontSize={{ base: 'lg', lg: 'xl' }} lineHeight="1.65">
              I build web and mobile applications that help enterprise or small business operations, using .NET, Next.js, and Flutter.
            </Text>
            <Flex gap="5" alignItems="center" flexWrap="wrap" mt="6" mb="3">
              <ButtonContact />
              <SocialIcon compact />
            </Flex>
          </Box>
        </Grid>
      </Container>
    </Box>
  );
}

export default Header;

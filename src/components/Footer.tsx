import { Box, Container, Flex, Heading, Link } from '@chakra-ui/react';
import SocialIcon from './SocialIcon';

function Footer() {
  return (
    <Box
      as="footer"
      id="contact"
      py={{ base: '16', md: '24' }}
      backgroundColor="surface"
      borderTop="1px solid"
      borderColor="border"
    >
      <Container maxW="container.xl">
        <Flex
          direction={{ base: 'column', md: 'row' }}
          gap="10"
          justifyContent="space-between"
          alignItems={{ base: 'flex-start', md: 'flex-end' }}
        >
          <Box>
            <Heading as="h2" fontSize={{ base: '3xl', md: '5xl' }} letterSpacing="-0.04em">
              Contact me
            </Heading>
            <Link
              mt="4"
              display="inline-block"
              href="mailto:erickcartiady@gmail.com"
              color="accent"
              fontSize={{ base: 'lg', md: 'xl' }}
              fontWeight="600"
            >
              erickcartiady@gmail.com
            </Link>
          </Box>
          <SocialIcon />
        </Flex>
      </Container>
    </Box>
  );
}

export default Footer;

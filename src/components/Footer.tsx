import { Box, Container, Flex, Spacer } from '@chakra-ui/react';
import ButtonContact from './ButtonContact';
import SocialIcon from './SocialIcon';

function Footer() {
  return (
    <Box as="footer" py={10} backgroundColor="background">
      <Container maxW="container.xl">
        <Flex flexDir={{ base: 'column-reverse', md: 'row' }} alignItems="center">
          <ButtonContact />
          <Spacer />
          <SocialIcon />
        </Flex>
      </Container>
    </Box>
  );
}

export default Footer;

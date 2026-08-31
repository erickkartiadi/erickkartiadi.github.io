import { Link } from '@chakra-ui/react';

function ButtonContact() {
  return (
    <Link
      href="mailto:erickcartiady@gmail.com"
      display="inline-flex"
      alignItems="center"
      justifyContent="center"
      minH="48px"
      px="6"
      backgroundColor="accent"
      color="accentContrast"
      borderRadius="md"
      fontWeight="600"
      transition="transform 180ms ease, background-color 180ms ease"
      _hover={{ textDecoration: 'none', transform: 'translateY(-2px)' }}
      _active={{ transform: 'translateY(0)' }}
    >
      Contact me
    </Link>
  );
}

export default ButtonContact;

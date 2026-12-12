import {
  Box,
  Container,
  Flex,
  HStack,
  Link,
  Spacer,
  VStack
} from '@chakra-ui/react';
import { useRef, useState } from 'react';
import AnchorLink from './AnchorLink';
import { ColorModeSwitcher } from './ColorModeSwitcher';
import MenuToggle from './MenuToggle';

const navSections = [
  { id: 'project', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certification', label: 'Certifications' }
] as const;

function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuButton = useRef<HTMLButtonElement>(null);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = (section: string) => {
    setIsMenuOpen(false);
    document.getElementById(`${section}-heading`)?.focus();
  };

  return (
    <Box
      as="nav"
      w="100%"
      aria-label="Main navigation"
      onKeyDown={(event) => {
        if (isMenuOpen && event.key === 'Escape') {
          setIsMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsMenuOpen(false);
      }}
      position="fixed"
      top="0"
      zIndex="1000"
      backgroundColor="canvas"
      borderBottom="1px solid"
      borderColor="border"
    >
      <Flex py="3" minH="72px" alignItems="center">
        <Container maxW="container.xl">
          <Flex w="100%" alignItems="center">
            <Link
              href="#top"
              minH="44px"
              display="inline-flex"
              alignItems="center"
              fontFamily="heading"
              fontWeight="700"
              letterSpacing="-0.02em"
              _hover={{ textDecoration: 'none', color: 'accent' }}
            >
              Erick
            </Link>
            <Spacer />
            <HStack spacing="7" display={{ base: 'none', md: 'flex' }}>
              {navSections.map(({ id, label }) => (
                <AnchorLink key={id} section={id} label={label} />
              ))}
            </HStack>
            <ColorModeSwitcher ml={{ base: '2', md: '4' }} />
            <MenuToggle
              buttonRef={menuButton}
              isOpen={isMenuOpen}
              toggle={toggleMenu}
              controls="mobile-menu"
            />
          </Flex>
          <Flex
            id="mobile-menu"
            w="100%"
            pt="5"
            pb="3"
            display={{ base: isMenuOpen ? 'flex' : 'none', md: 'none' }}
          >
            <VStack spacing="2" w="100%" align="stretch">
              {navSections.map(({ id, label }) => (
                <AnchorLink
                  key={id}
                  section={id}
                  label={label}
                  onClick={() => closeMenu(id)}
                />
              ))}
            </VStack>
          </Flex>
        </Container>
      </Flex>
    </Box>
  );
}

export default Nav;

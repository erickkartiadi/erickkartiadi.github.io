import { HStack, Icon, Link, useColorModeValue } from '@chakra-ui/react';

import { AiFillDribbbleCircle } from 'react-icons/ai';
import { IoLogoGithub, IoLogoLinkedin, IoLogoWordpress } from 'react-icons/io';

const socialLinks = [
  { href: 'https://github.com/erickkartiadi', label: 'GitHub', icon: IoLogoGithub },
  { href: 'https://dribbble.com/erickkartiadi', label: 'Dribbble', icon: AiFillDribbbleCircle },
  { href: 'https://techsion.wordpress.com/', label: 'WordPress Blog', icon: IoLogoWordpress },
  { href: 'https://www.linkedin.com/in/erick-kartiadi/', label: 'LinkedIn', icon: IoLogoLinkedin }
];

function SocialIcon() {
  const hoverColor = useColorModeValue('brand.500', 'brand.200');

  return (
    <HStack spacing="8" wrap="wrap">
      {socialLinks.map(({ href, label, icon }) => (
        <Link
          key={label}
          href={href}
          aria-label={label}
          fontSize="lg"
          fontWeight="medium"
          isExternal
          transition="all .3s"
          _hover={{ color: hoverColor }}
        >
          <Icon as={icon} w="10" h="10" />
        </Link>
      ))}
    </HStack>
  );
}

export default SocialIcon;

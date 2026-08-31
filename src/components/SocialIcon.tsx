import { HStack, Icon, Link, Text } from '@chakra-ui/react';

import { AiFillDribbbleCircle } from 'react-icons/ai';
import { IoLogoGithub, IoLogoLinkedin, IoLogoWordpress } from 'react-icons/io';

const socialLinks = [
  { href: 'https://github.com/erickkartiadi', label: 'GitHub', icon: IoLogoGithub },
  { href: 'https://dribbble.com/erickkartiadi', label: 'Dribbble', icon: AiFillDribbbleCircle },
  { href: 'https://techsion.wordpress.com/', label: 'WordPress Blog', icon: IoLogoWordpress },
  { href: 'https://www.linkedin.com/in/erick-kartiadi/', label: 'LinkedIn', icon: IoLogoLinkedin }
];

function SocialIcon({ compact = false }: { compact?: boolean }) {
  return (
    <HStack spacing={compact ? '4' : '6'} wrap="wrap">
      {socialLinks.map(({ href, label, icon }) => (
        <Link
          key={label}
          href={href}
          aria-label={label}
          display="inline-flex"
          alignItems="center"
          gap="2"
          minH="44px"
          minW={compact ? '44px' : undefined}
          justifyContent="center"
          fontSize="sm"
          fontWeight="medium"
          isExternal
          color="mutedText"
          transition="color 180ms ease"
          _hover={{ color: 'accent', textDecoration: 'none' }}
        >
          <Icon aria-hidden="true" as={icon} w="5" h="5" />
          {!compact && <Text>{label}</Text>}
        </Link>
      ))}
    </HStack>
  );
}

export default SocialIcon;

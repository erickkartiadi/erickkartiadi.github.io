import { ExternalLinkIcon } from '@chakra-ui/icons';
import {
  AspectRatio,
  Box,
  Flex,
  HStack,
  Image,
  Link,
  LinkBox,
  LinkOverlay,
  Text
} from '@chakra-ui/react';
import type { ProjectData } from '../data/portfolio';
import BrandIcon from './BrandIcon';

function Project({
  src,
  alt,
  year,
  name,
  description,
  brands,
  href,
  preview,
  featured = false
}: ProjectData & { featured?: boolean }) {
  return (
    <Box as="article" data-group="" gridColumn={featured ? { md: '1 / -1' } : undefined}>
      <LinkBox
        h="100%"
        display="grid"
        gridTemplateColumns={featured ? { base: '1fr', lg: '1.4fr 1fr' } : '1fr'}
        backgroundColor="surface"
        border="1px solid"
        borderColor="border"
        borderRadius="xl"
        overflow="hidden"
        cursor="pointer"
        transition="border-color 180ms ease, transform 180ms ease"
        _hover={{ borderColor: 'accent', transform: 'translateY(-3px)' }}
      >
        <AspectRatio maxW="100%" ratio={featured ? 16 / 9 : 16 / 10}>
          <Image
            objectFit="cover"
            src={src}
            alt={alt}
            loading={featured ? 'eager' : 'lazy'}
            transition="transform 220ms ease"
            _groupHover={{ transform: 'scale(1.015)' }}
          />
        </AspectRatio>
        <Flex p={{ base: '5', md: featured ? '8' : '6' }} direction="column">
          <HStack justify="space-between" color="mutedText">
            <Text fontFamily="mono" fontSize="sm">
              {year}
            </Text>
            <Text fontSize="sm">
              {href.startsWith('https://github.com/') ? 'Source code' : 'Open app'} <ExternalLinkIcon aria-hidden="true" />
            </Text>
          </HStack>
          <LinkOverlay
            isExternal
            href={href}
            mt="3"
            fontFamily="heading"
            fontWeight="600"
            fontSize={{ base: '2xl', lg: featured ? '4xl' : '3xl' }}
            letterSpacing="-0.025em"
            _hover={{ textDecoration: 'none' }}
          >
            {name}
          </LinkOverlay>
          <Text
            mt="3"
            color="mutedText"
            fontSize={{ base: 'md', lg: featured ? 'lg' : 'md' }}
            lineHeight="1.65"
          >
            {description}
          </Text>
          {preview != null && (
            <Link href={src} isExternal color="accent" fontWeight="600" alignSelf="start" mt="2" py="2">
              {preview} <ExternalLinkIcon />
            </Link>
          )}
          <HStack mt="auto" pt="6" spacing="2" flexWrap="wrap">
            {brands.map(({ icon, label }) => (
              <BrandIcon key={label} icon={icon} label={label} />
            ))}
          </HStack>
        </Flex>
      </LinkBox>
    </Box>
  );
}

export default Project;

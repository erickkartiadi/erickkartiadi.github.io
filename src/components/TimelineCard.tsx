import { ExternalLinkIcon } from '@chakra-ui/icons';
import { Box, Grid, Link, Text } from '@chakra-ui/react';

import type { TimelineCardData } from '../data/portfolio';

function TimelineCard({
  title,
  subtitle,
  caption,
  highlights,
  href,
  label
}: TimelineCardData) {
  return (
    <Grid
      as="article"
      w="100%"
      py={{ base: '6', md: '8' }}
      borderTop="1px solid"
      borderColor="border"
      templateColumns={{ base: '1fr', md: 'max(150px, 19%) minmax(0, 1fr) auto' }}
      gap={{ base: '3', md: '8' }}
      alignItems="start"
    >
      <Text fontFamily="mono" fontSize="sm" color="mutedText">
        {caption}
      </Text>
      <Box>
        <Text
          fontFamily="heading"
          fontSize={{ base: 'xl', md: '2xl' }}
          fontWeight="600"
          letterSpacing="-0.02em"
        >
          {title}
        </Text>
        <Text
          mt="1"
          color="mutedText"
          fontSize={{ base: 'md', md: 'lg' }}
        >
          {subtitle}
        </Text>
        {highlights != null && (
          <Box as="ul" mt="4" pl="5" maxW="72ch" lineHeight="1.65">
            {highlights.map((point) => <Text as="li" mb="2" key={point}>{point}</Text>)}
          </Box>
        )}
      </Box>
      {href !== undefined && (
        <Link
          minH="44px"
          display="inline-flex"
          alignItems="center"
          color="accent"
          fontWeight="600"
          href={href}
          aria-label={`${label} for ${title}`}
          isExternal
          _hover={{ textDecoration: 'none' }}
        >
          {label} <ExternalLinkIcon ml="2" />
        </Link>
      )}
    </Grid>
  );
}

export default TimelineCard;

import { ExternalLinkIcon } from '@chakra-ui/icons';
import { Box, Grid, Link, Text } from '@chakra-ui/react';

interface TimelineCardProps {
  title: string;
  subtitle: string;
  caption: string;
  backgroundUrl?: string;
  href?: string;
  label?: string;
}

function TimelineCard({
  title,
  subtitle,
  caption,
  href,
  label
}: TimelineCardProps) {
  return (
    <Grid
      as="article"
      w="100%"
      py={{ base: '6', md: '8' }}
      borderTop="1px solid"
      borderColor="border"
      templateColumns={{ base: '1fr', md: 'minmax(150px, .25fr) minmax(0, 1fr) auto' }}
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
      </Box>
      {href !== undefined && (
        <Link
          minH="44px"
          display="inline-flex"
          alignItems="center"
          color="accent"
          fontWeight="600"
          href={href}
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

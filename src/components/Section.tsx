import {
  Box,
  Container,
  Flex,
  Heading,
  useColorModeValue
} from '@chakra-ui/react';

interface SectionProps {
  title: string;
  children: React.ReactNode;
  id: string;
}

function Section({ id, title, children }: SectionProps) {
  const brandColor = useColorModeValue('brand.500', 'brand.200');

  return (
    <Container
      as="section"
      id={id}
      maxW="container.xl"
      py="12"
      flex={1}
      flexDirection="row"
      scrollMarginTop="80px"
    >
      <Flex>
        <Box position="sticky" top="80px" alignSelf="start" pr="6">
          <Heading
            as="h2"
            mt={6}
            style={{
              textOrientation: 'revert',
              writingMode: 'vertical-rl'
            }}
            textTransform="uppercase"
            color={brandColor}
            fontWeight="extrabold"
            fontSize={{ base: 'md', md: 'lg', lg: 'xl' }}
          >
            {title}
          </Heading>
        </Box>
        {children}
      </Flex>
    </Container>
  );
}

export default Section;

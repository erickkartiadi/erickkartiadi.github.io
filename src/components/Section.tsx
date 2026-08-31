import { Container, Heading } from '@chakra-ui/react';

interface SectionProps {
  title: string;
  children: React.ReactNode;
  id: string;
}

function Section({ id, title, children }: SectionProps) {
  return (
    <Container
      as="section"
      id={id}
      maxW="container.xl"
      py={{ base: '16', md: '24' }}
      scrollMarginTop="72px"
    >
      <Heading
        as="h2"
        id={`${id}-heading`}
        tabIndex={-1}
        mb={{ base: '8', md: '12' }}
        fontWeight="600"
        fontSize={{ base: '4xl', md: '5xl' }}
        letterSpacing="-0.035em"
      >
        {title}
      </Heading>
      {children}
    </Container>
  );
}

export default Section;

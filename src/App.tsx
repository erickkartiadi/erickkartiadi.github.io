import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/900.css';

import { Box, ChakraProvider, Divider, Link, Spinner, Center } from '@chakra-ui/react';
import { lazy, Suspense } from 'react';
import Header from './components/Header';
import Section from './components/Section';
import theme from './theme/theme';

const SectionProject = lazy(async () => await import('./components/section/SectionProject'));
const SectionExperience = lazy(async () => await import('./components/section/SectionExperience'));
const SectionEducation = lazy(async () => await import('./components/section/SectionEducation'));
const SectionCertification = lazy(async () => await import('./components/section/SectionCertification'));
const SectionActivities = lazy(async () => await import('./components/section/SectionActivities'));
const Footer = lazy(async () => await import('./components/Footer'));

const SectionFallback = () => (
  <Center py="20">
    <Spinner size="lg" color="brand.500" />
  </Center>
);

export const App = () => (
  <ChakraProvider theme={theme}>
    <Link
      href="#main-content"
      position="absolute"
      top="-40px"
      left="0"
      bg="brand.500"
      color="white"
      p="2"
      zIndex={9999}
      _focus={{ top: '0' }}
    >
      Skip to main content
    </Link>
    <Box scrollBehavior="smooth">
      <Header />
      <Box as="main" id="main-content" w="100%" backgroundColor="background">
        <Suspense fallback={<SectionFallback />}>
          <Section id="project" title="projects">
            <SectionProject />
          </Section>
          <Section id="experience" title="EXPERIENCE">
            <SectionExperience />
          </Section>
          <Section id="education" title="Education">
            <SectionEducation />
          </Section>
          <Section id="certification" title="Certification">
            <SectionCertification />
          </Section>
          <Section id="activities" title="Activities">
            <SectionActivities />
          </Section>
        </Suspense>
      </Box>
      <Divider />
      <Suspense fallback={<SectionFallback />}>
        <Footer />
      </Suspense>
    </Box>
  </ChakraProvider>
);

import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/700.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';

import { ChakraProvider } from '@chakra-ui/provider';
import { Box, Divider, Link, Spinner, Center } from '@chakra-ui/react';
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
    <Spinner size="lg" color="accent" />
  </Center>
);

export const App = () => (
  <ChakraProvider theme={theme}>
    <Link
      href="#main-content"
      position="absolute"
      top="-40px"
      left="0"
      bg="accent"
      color="accentContrast"
      p="2"
      zIndex={9999}
      _focus={{ top: '0' }}
      _focusVisible={{ top: '0' }}
    >
      Skip to main content
    </Link>
    <Box minW="0" backgroundColor="canvas" color="text">
      <Header />
      <Box as="main" id="main-content" tabIndex={-1} w="100%">
        <Suspense fallback={<SectionFallback />}>
          <Section id="project" title="Projects">
            <SectionProject />
          </Section>
          <Section id="experience" title="Experience">
            <SectionExperience />
          </Section>
          <Section id="archive" title="Other projects">
            <SectionProject archive />
          </Section>
          <Section id="education" title="Education">
            <SectionEducation />
          </Section>
          <Section id="certification" title="Certifications">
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

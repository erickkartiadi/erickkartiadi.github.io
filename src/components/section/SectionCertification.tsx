import { VStack } from '@chakra-ui/react';
import { certifications } from '../../data/portfolio';
import TimelineCard from '../TimelineCard';

function SectionCertification() {
  return (
    <VStack pt="6" w="100%" spacing="8">
      {certifications.map((item) => (
        <TimelineCard key={item.title} {...item} />
      ))}
    </VStack>
  );
}

export default SectionCertification;

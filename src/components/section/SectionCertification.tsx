import { VStack } from '@chakra-ui/react';
import { certifications } from '../../data/portfolio';
import TimelineCard from '../TimelineCard';

function SectionCertification() {
  return (
    <VStack w="100%" spacing="0">
      {certifications.map((item) => (
        <TimelineCard key={item.title} {...item} />
      ))}
    </VStack>
  );
}

export default SectionCertification;

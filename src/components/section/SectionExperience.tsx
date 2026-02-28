import { VStack } from '@chakra-ui/react';
import { experiences } from '../../data/portfolio';
import TimelineCard from '../TimelineCard';

function SectionExperience() {
  return (
    <VStack pt="6" w="100%" spacing="8">
      {experiences.map((item) => (
        <TimelineCard key={item.title} {...item} />
      ))}
    </VStack>
  );
}

export default SectionExperience;

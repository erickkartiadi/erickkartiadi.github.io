import { VStack } from '@chakra-ui/react';
import { experiences } from '../../data/portfolio';
import TimelineCard from '../TimelineCard';

function SectionExperience() {
  return (
    <VStack w="100%" spacing="0">
      {experiences.map((item) => (
        <TimelineCard key={item.title} {...item} />
      ))}
    </VStack>
  );
}

export default SectionExperience;

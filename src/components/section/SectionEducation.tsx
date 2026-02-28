import { VStack } from '@chakra-ui/react';
import { education } from '../../data/portfolio';
import TimelineCard from '../TimelineCard';

function SectionEducation() {
  return (
    <VStack pt="6" w="100%" spacing="8">
      {education.map((item) => (
        <TimelineCard key={item.title} {...item} />
      ))}
    </VStack>
  );
}

export default SectionEducation;

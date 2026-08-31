import { VStack } from '@chakra-ui/react';
import { activities } from '../../data/portfolio';
import TimelineCard from '../TimelineCard';

function SectionActivities() {
  return (
    <VStack w="100%" spacing="0">
      {activities.map((item) => (
        <TimelineCard key={item.title} {...item} />
      ))}
    </VStack>
  );
}

export default SectionActivities;

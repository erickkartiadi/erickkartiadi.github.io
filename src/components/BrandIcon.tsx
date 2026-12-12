import { HStack, Text } from '@chakra-ui/react';
import { BrandIconData } from '../data/portfolio';

function BrandIcon({ icon, label }: BrandIconData) {
  return (
    <HStack
      as="span"
      spacing="1.5"
      px="3"
      py="1.5"
      border="1px solid"
      borderColor="border"
      borderRadius="full"
      color="mutedText"
      fontSize="sm"
    >
      <span aria-hidden="true">{icon}</span>
      <Text as="span">{label}</Text>
    </HStack>
  );
}

export default BrandIcon;

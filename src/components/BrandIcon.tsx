import { IconButton, Tooltip } from '@chakra-ui/react';
import { BrandIconData } from '../data/portfolio';

function BrandIcon({ icon, label }: BrandIconData) {
  return (
    <Tooltip label={label}>
      <IconButton
        variant="outline"
        icon={icon}
        size="lg"
        fontSize="2xl"
        aria-label={label}
      />
    </Tooltip>
  );
}

export default BrandIcon;

import { IconButton } from '@chakra-ui/react';
import { IoClose, IoMenu } from 'react-icons/io5';

interface MenuToggleProps {
  buttonRef: React.Ref<HTMLButtonElement>;
  toggle: () => void;
  isOpen: boolean;
  controls: string;
}

const MenuToggle = ({ buttonRef, toggle, isOpen, controls }: MenuToggleProps) => {
  return (
    <IconButton
      ref={buttonRef}
      display={{ base: 'inline-flex', md: 'none' }}
      ml="1"
      minW="48px"
      minH="48px"
      variant="ghost"
      icon={isOpen ? <IoClose /> : <IoMenu />}
      fontSize="2xl"
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
      aria-controls={controls}
      onClick={toggle}
    />
  );
};

export default MenuToggle;

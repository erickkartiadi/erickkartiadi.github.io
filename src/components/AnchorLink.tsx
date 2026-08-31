import { Link } from '@chakra-ui/react';

interface AnchorLinkProps {
  section: string;
  label: string;
  onClick?: () => void;
}

function AnchorLink({ section, label, onClick }: AnchorLinkProps) {
  return (
    <Link
      href={`#${section}`}
      minH="44px"
      display="inline-flex"
      alignItems="center"
      fontSize="sm"
      fontWeight="medium"
      color="mutedText"
      onClick={onClick}
      _hover={{ color: 'text', textDecoration: 'none' }}
    >
      {label}
    </Link>
  );
}

export default AnchorLink;

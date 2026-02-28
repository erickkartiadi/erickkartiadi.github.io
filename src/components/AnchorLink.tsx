import { Link } from '@chakra-ui/react';
import React, { useCallback, useEffect, useState } from 'react';

interface AnchorLinkProps {
  section: string;
  onClick?: () => void;
}

function AnchorLink({ section, onClick }: AnchorLinkProps) {
  const [anchorTarget, setAnchorTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setAnchorTarget(document.getElementById(section));
  }, [section]);

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      anchorTarget?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      onClick?.();
    },
    [anchorTarget, onClick]
  );

  return (
    <Link
      href={`#${section}`}
      textTransform="capitalize"
      fontSize="lg"
      fontWeight="medium"
      onClick={handleClick}
    >
      {section}
    </Link>
  );
}

export default AnchorLink;

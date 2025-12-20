import { Link, type LinkProps } from '@tanstack/react-router';
import { type CSSProperties, type PropsWithChildren, useMemo } from 'react';

export type NavLinkProps = LinkProps &
  PropsWithChildren & {
    styles?: CSSProperties;
    borderRadius?: string;
    className?: string;
  };

function NavLink({ className, children, styles, borderRadius, ...props }: NavLinkProps) {
  const memoizedStyles = useMemo(
    () => ({
      borderRadius: borderRadius || 0,
      ...styles
    }),
    [borderRadius, styles]
  );

  return (
    <Link className={className} style={memoizedStyles} {...props}>
      {children}
    </Link>
  );
}

export default NavLink;
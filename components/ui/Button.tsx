// SHARED — change only together with Coralie.
import Link from 'next/link';
import type { ReactNode } from 'react';
import './ui.css';

type Props = {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  href?: string;            // give a link…
  onClick?: () => void;     // …or an action
  type?: 'button' | 'submit';
  full?: boolean;           // full width (phone)
  disabled?: boolean;
};

export default function Button({ children, variant = 'primary', href, onClick, type = 'button', full, disabled }: Props) {
  const className = `ui-button ui-button--${variant}${full ? ' ui-button--full' : ''}`;
  if (href) return <Link href={href} className={className}>{children}</Link>;
  return <button type={type} className={className} onClick={onClick} disabled={disabled}>{children}</button>;
}

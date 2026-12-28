import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';

/** The one yellow key. Anything that looks like this can be pressed, and does something. */
export function Key({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={`key ${className}`} {...props} />;
}

export function KeyLink({ className = '', ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={`key ${className}`} {...props} />;
}

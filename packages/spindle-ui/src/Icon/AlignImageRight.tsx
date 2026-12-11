import type { SVGProps } from 'react';
import * as React from 'react';

const SvgAlignImageRight = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="currentColor"
    role="img"
    {...props}
  >
    <path d="M20 19c0 .55-.45 1-1 1H4.5c-.55 0-1-.45-1-1s.45-1 1-1H19c.55 0 1 .45 1 1M19 4H4.5c-.55 0-1 .45-1 1s.45 1 1 1H19c.55 0 1-.45 1-1s-.45-1-1-1m-8.85 4h7.95c.5 0 .9.4.9.9v6.2c0 .5-.4.9-.9.9h-7.95c-.5 0-.9-.4-.9-.9V8.9c0-.5.4-.9.9-.9" />
  </svg>
);
export default SvgAlignImageRight;

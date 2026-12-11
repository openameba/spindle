import type { SVGProps } from 'react';
import * as React from 'react';

const SvgAlignImageCenter = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="currentColor"
    role="img"
    {...props}
  >
    <path d="M19 6H4.5c-.55 0-1-.45-1-1s.45-1 1-1H19c.55 0 1 .45 1 1s-.45 1-1 1m1 13c0-.55-.45-1-1-1H4.5c-.55 0-1 .45-1 1s.45 1 1 1H19c.55 0 1-.45 1-1M8.03 8h7.94c.5 0 .9.4.9.9v6.2c0 .5-.4.9-.9.9H8.03c-.5 0-.91-.4-.91-.9V8.9c0-.5.41-.9.91-.9" />
  </svg>
);
export default SvgAlignImageCenter;

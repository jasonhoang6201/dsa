import type { SVGProps, JSX } from 'react'

export type IconName =
  | 'play'
  | 'pause'
  | 'step'
  | 'reset'
  | 'menu'
  | 'sort'
  | 'search'
  | 'speed'
  | 'spark'
  | 'tree'
  | 'grid'

const paths: Record<IconName, JSX.Element> = {
  play: <path d="M6 4l12 8-12 8z" fill="currentColor" />,
  pause: (
    <g fill="currentColor">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </g>
  ),
  step: (
    <g fill="currentColor">
      <path d="M6 5h3v14H6z" />
      <path d="M11 12l9-7v14z" />
    </g>
  ),
  reset: (
    <path
      d="M6 4v5h5l-1.8-1.8A6 6 0 1112 18a6 6 0 01-5.2-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  menu: (
    <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  ),
  sort: (
    <path
      d="M7 4l4 4H9v8H5V8H3zM13 4h6v2h-6zM13 11h6v2h-6zM13 18h6v2h-6z"
      fill="currentColor"
    />
  ),
  search: (
    <path
      d="M11 4a7 7 0 015.6 11.2l3.4 3.4-1.4 1.4-3.4-3.4A7 7 0 1111 4zm0 2a5 5 0 100 10 5 5 0 000-10z"
      fill="currentColor"
    />
  ),
  speed: (
    <path
      d="M12 20a8 8 0 118-8h-2a6 6 0 10-6 6v2zm1-12l4-4-1.4-1.4-4 4V14h2z"
      fill="currentColor"
    />
  ),
  spark: (
    <path
      d="M13 2l1.6 4.4 4.4 1.6-4.4 1.6L13 14l-1.6-4.4L7 8l4.4-1.6zM5 16l.8 2.2L8 19l-2.2.8L5 22l-.8-2.2L2 19l2.2-.8z"
      fill="currentColor"
    />
  ),
  tree: (
    <path
      d="M12 2l4 6h-3l3 4h-2l3 6h-6v4h-2v-4H6l3-6H7l3-4H7z"
      fill="currentColor"
    />
  ),
  grid: (
    <path
      d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"
      fill="currentColor"
    />
  ),
}

export type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName
}

export const Icon = ({ name, className, ...props }: IconProps) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={className}
    {...props}
  >
    {paths[name]}
  </svg>
)

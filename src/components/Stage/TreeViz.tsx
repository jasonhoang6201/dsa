import type { TreeFrame } from '@/types'

export type TreeVizProps = {
  frame: TreeFrame | null
}

export const TreeViz = ({ frame }: TreeVizProps) => {
  if (!frame) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-slate-400">
        Load a tree dataset to visualize traversal.
      </div>
    )
  }

  const nodes = frame.nodes
  const width = Math.max(...nodes.map((node) => node.x), 0) + 120
  const height = Math.max(...nodes.map((node) => node.y), 0) + 120

  return (
    <svg
      role="img"
      aria-label="Tree visualization"
      className="mx-auto h-full w-full"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMin meet"
    >
      <defs>
        <radialGradient id="nodeGlow" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.4" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      {frame.edges.map((edge) => {
        const from = nodes.find((node) => node.id === edge.from)
        const to = nodes.find((node) => node.id === edge.to)
        if (!from || !to) return null
        return (
          <line
            key={`${edge.from}-${edge.to}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke={frame.traversalPath.includes(edge.to) ? '#60a5fa' : '#1e293b'}
            strokeWidth={frame.activeNodeId === edge.to ? 4 : 2}
            strokeLinecap="round"
          />
        )
      })}
      {nodes.map((node) => {
        const isActive = node.id === frame.activeNodeId
        const visited = frame.traversalPath.includes(node.id)
        return (
          <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
            {isActive ? (
              <circle r={26} fill="url(#nodeGlow)" opacity={0.7} />
            ) : null}
            <circle
              r={20}
              fill={isActive ? '#22d3ee' : visited ? '#60a5fa' : '#1f2937'}
              stroke="#0f172a"
              strokeWidth={2}
            />
            <text
              x={0}
              y={6}
              textAnchor="middle"
              fontSize={12}
              fill={isActive ? '#0f172a' : '#f8fafc'}
              fontFamily="Inter, system-ui, sans-serif"
            >
              {node.value}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

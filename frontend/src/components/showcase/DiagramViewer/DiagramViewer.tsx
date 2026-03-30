import { type FC, useRef, useState, useCallback, useEffect } from 'react'
import type { Diagram, NodeType } from '@/data/types'
import { cn } from '@/lib/cn'

interface DiagramViewerProps {
  diagram: Diagram
  className?: string
}

const NODE_WIDTH = 120
const NODE_HEIGHT = 44
const NODE_COLORS: Record<NodeType, { bg: string; border: string; text: string }> = {
  service:  { bg: '#201f1f', border: '#8ff5ff', text: '#ffffff' },
  database: { bg: '#201f1f', border: '#f4e700', text: '#f4e700' },
  queue:    { bg: '#201f1f', border: '#ff7075', text: '#ff7075' },
  cache:    { bg: '#201f1f', border: '#8ff5ff', text: '#8ff5ff' },
  client:   { bg: '#131313', border: '#484847', text: '#adaaaa' },
  gateway:  { bg: '#201f1f', border: '#00eefc', text: '#00eefc' },
  storage:  { bg: '#201f1f', border: '#f4e700', text: '#f4e700' },
}

export const DiagramViewer: FC<DiagramViewerProps> = ({ diagram, className }) => {
  const svgRef = useRef<SVGSVGElement>(null)
  const [scale, setScale] = useState(1)
  const [translate, setTranslate] = useState({ x: 0, y: 0 })
  const [isPanning, setIsPanning] = useState(false)
  const lastPointer = useRef({ x: 0, y: 0 })

  const handleZoomIn = () => setScale(s => Math.min(2, s + 0.2))
  const handleZoomOut = () => setScale(s => Math.max(0.4, s - 0.2))
  const handleReset = () => { setScale(1); setTranslate({ x: 0, y: 0 }) }

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    setIsPanning(true)
    lastPointer.current = { x: e.clientX, y: e.clientY }
    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
  }, [])

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isPanning) return
    const dx = e.clientX - lastPointer.current.x
    const dy = e.clientY - lastPointer.current.y
    setTranslate(t => ({ x: t.x + dx, y: t.y + dy }))
    lastPointer.current = { x: e.clientX, y: e.clientY }
  }, [isPanning])

  const handlePointerUp = useCallback(() => setIsPanning(false), [])

  useEffect(() => {
    const el = svgRef.current
    if (!el) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === '+' || e.key === '=') handleZoomIn()
      if (e.key === '-') handleZoomOut()
      if (e.key === '0') handleReset()
      if (e.key === 'ArrowRight') setTranslate(t => ({ ...t, x: t.x - 20 }))
      if (e.key === 'ArrowLeft') setTranslate(t => ({ ...t, x: t.x + 20 }))
      if (e.key === 'ArrowDown') setTranslate(t => ({ ...t, y: t.y - 20 }))
      if (e.key === 'ArrowUp') setTranslate(t => ({ ...t, y: t.y + 20 }))
    }
    el.addEventListener('keydown', handleKey)
    return () => el.removeEventListener('keydown', handleKey)
  }, [])

  // Compute SVG viewBox from node positions
  const allX = diagram.nodes.map(n => n.x)
  const allY = diagram.nodes.map(n => n.y)
  const minX = Math.min(...allX) - 20
  const minY = Math.min(...allY) - 20
  const maxX = Math.max(...allX) + NODE_WIDTH + 20
  const maxY = Math.max(...allY) + NODE_HEIGHT + 20

  const nodeMap = new Map(diagram.nodes.map(n => [n.id, n]))

  // Calculate edge path from node center to node center
  const getEdgePath = (fromId: string, toId: string) => {
    const from = nodeMap.get(fromId)
    const to = nodeMap.get(toId)
    if (!from || !to) return ''
    const x1 = from.x + NODE_WIDTH / 2
    const y1 = from.y + NODE_HEIGHT / 2
    const x2 = to.x + NODE_WIDTH / 2
    const y2 = to.y + NODE_HEIGHT / 2
    // Slight curve
    const cx = (x1 + x2) / 2
    const cy = (y1 + y2) / 2 - 10
    return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`
  }

  return (
    <div className={cn('relative bg-surface-container-low', className)}>
      {/* Controls */}
      <div className="absolute top-3 right-3 z-10 flex gap-1">
        <button
          onClick={handleZoomIn}
          className="bg-surface-container-high text-primary w-7 h-7 flex items-center justify-center chamfer-sm hover:bg-surface-container-highest transition-colors"
          aria-label="Zoom in"
        >
          <span className="material-symbols-outlined text-base">add</span>
        </button>
        <button
          onClick={handleZoomOut}
          className="bg-surface-container-high text-primary w-7 h-7 flex items-center justify-center chamfer-sm hover:bg-surface-container-highest transition-colors"
          aria-label="Zoom out"
        >
          <span className="material-symbols-outlined text-base">remove</span>
        </button>
        <button
          onClick={handleReset}
          className="bg-surface-container-high text-on-surface-variant w-7 h-7 flex items-center justify-center chamfer-sm hover:text-primary transition-colors"
          aria-label="Reset view"
        >
          <span className="material-symbols-outlined text-base">center_focus_strong</span>
        </button>
      </div>

      {/* Keyboard hint */}
      <p className="absolute bottom-2 left-3 text-[9px] font-label text-on-surface-variant/40 uppercase tracking-widest">
        Arrow keys to pan · +/- to zoom
      </p>

      <svg
        ref={svgRef}
        viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`}
        className={cn('w-full h-64 md:h-80 hologram-grid cursor-grab select-none', isPanning && 'cursor-grabbing')}
        tabIndex={0}
        aria-label="Architecture diagram"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#8ff5ff" opacity="0.6" />
          </marker>
          <marker id="arrow-dashed" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#484847" opacity="0.6" />
          </marker>
        </defs>

        <g transform={`translate(${translate.x}, ${translate.y}) scale(${scale})`}>
          {/* Edges */}
          {diagram.edges.map(edge => {
            const fromNode = nodeMap.get(edge.from)
            const toNode = nodeMap.get(edge.to)
            if (!fromNode || !toNode) return null
            const path = getEdgePath(edge.from, edge.to)
            const midX = (fromNode.x + toNode.x) / 2 + NODE_WIDTH / 2
            const midY = (fromNode.y + toNode.y) / 2 + NODE_HEIGHT / 2 - 10

            return (
              <g key={edge.id}>
                <path
                  d={path}
                  fill="none"
                  stroke={edge.dashed ? '#484847' : '#8ff5ff'}
                  strokeOpacity={edge.dashed ? 0.4 : 0.5}
                  strokeWidth={1}
                  strokeDasharray={edge.dashed ? '4,3' : undefined}
                  markerEnd={edge.dashed ? 'url(#arrow-dashed)' : 'url(#arrow)'}
                />
                {edge.label && (
                  <text
                    x={midX}
                    y={midY - 4}
                    textAnchor="middle"
                    className="font-label"
                    fontSize="8"
                    fill="#adaaaa"
                    fontFamily="Space Grotesk, sans-serif"
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            )
          })}

          {/* Nodes */}
          {diagram.nodes.map(node => {
            const colors = NODE_COLORS[node.type]
            return (
              <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                {/* Node box — chamfer via polygon */}
                <polygon
                  points={`8,0 ${NODE_WIDTH},0 ${NODE_WIDTH},${NODE_HEIGHT} ${NODE_WIDTH - 8},${NODE_HEIGHT} 0,${NODE_HEIGHT} 0,8`}
                  fill={colors.bg}
                  stroke={colors.border}
                  strokeOpacity="0.6"
                  strokeWidth="1"
                />
                {/* Node label */}
                <text
                  x={NODE_WIDTH / 2}
                  y={NODE_HEIGHT / 2 + 4}
                  textAnchor="middle"
                  fontSize="9"
                  fill={colors.text}
                  fontFamily="Space Grotesk, sans-serif"
                  fontWeight="500"
                >
                  {node.label}
                </text>
              </g>
            )
          })}
        </g>
      </svg>
    </div>
  )
}

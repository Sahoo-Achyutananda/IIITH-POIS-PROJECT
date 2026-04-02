import { useEffect } from 'react'
import {
  Background,
  BackgroundVariant,
  Controls,
  MarkerType,
  MiniMap,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

const defaultEdgeOptions = {
  type: 'smoothstep',
  style: { stroke: '#a5b4fc', strokeWidth: 1.9 },
  labelStyle: { fill: '#dbeafe', fontSize: 10, fontWeight: 700 },
  markerEnd: {
    type: MarkerType.ArrowClosed,
    color: '#a5b4fc',
    width: 18,
    height: 18,
  },
}

export default function FlowCanvas({ nodes, edges, nodeTypes }) {
  const [localNodes, setLocalNodes, onNodesChange] = useNodesState(nodes)
  const [localEdges, setLocalEdges, onEdgesChange] = useEdgesState(edges)

  useEffect(() => {
    setLocalNodes(nodes)
  }, [nodes, setLocalNodes])

  useEffect(() => {
    setLocalEdges(edges)
  }, [edges, setLocalEdges])

  return (
    <div className="space-y-2 bg-(--code-bg) px-3 py-3">
      <div className="text-xs text-(--text)">
        Visualized pipeline nodes: {nodes.length} | conversion edges: {edges.length}
      </div>
      <div className="h-120 w-full overflow-hidden rounded-xl border border-[#2a3350] bg-[#0b1020] shadow-[inset_0_0_0_1px_rgba(148,163,184,0.18)]">
        <ReactFlow
          nodes={localNodes}
          edges={localEdges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          defaultEdgeOptions={defaultEdgeOptions}
          nodesDraggable
          fitView
          minZoom={0.2}
          maxZoom={1.6}
          proOptions={{ hideAttribution: true }}
          style={{
            backgroundColor: '#0b1020',
            backgroundImage: 'linear-gradient(rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.08) 1px, transparent 1px)',
            backgroundSize: '12px 12px',
          }}
        >
          <Background variant={BackgroundVariant.Lines} color="rgba(96, 165, 250, 0.08)" gap={12} size={1} />
          <Background variant={BackgroundVariant.Lines} color="rgba(129, 140, 248, 0.12)" gap={60} size={1.4} />
          <MiniMap
            nodeColor={(node) => {
              if (node.data?.variant === 'input') return '#1d4ed8'
              if (node.data?.variant === 'output') return '#ec4899'
              if (node.data?.variant === 'info') return '#dc2626'
              if (node.data?.variant === 'neutral') return '#334155'
              return '#9333ea'
            }}
            maskColor="rgba(2, 6, 23, 0.45)"
            pannable
            zoomable
          />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  )
}

export type Category = 'architecture' | 'infrastructure' | 'security' | 'scalability' | 'database'

export type NodeType = 'service' | 'database' | 'queue' | 'cache' | 'client' | 'gateway' | 'storage'

export interface DiagramNode {
  id: string
  label: string
  type: NodeType
  x: number
  y: number
}

export interface DiagramEdge {
  id: string
  from: string
  to: string
  label?: string
  dashed?: boolean
}

export interface Diagram {
  nodes: DiagramNode[]
  edges: DiagramEdge[]
}

export interface CodeSnippet {
  label: string
  language: string
  code: string
  diff?: boolean
}

export interface Showcase {
  id: string
  title: string
  category: Category
  description: string
  icon: string
  summary: string
  diagram: Diagram
  codeSnippets: CodeSnippet[]
  keyInsights: string[]
  featured?: boolean
}

export interface Pattern {
  id: string
  title: string
  category: Category
  description: string
  icon: string
  diagram: Diagram
  relatedShowcaseIds: string[]
}

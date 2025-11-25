export type BusinessDomain = 'Incident Management' | 'Problem Management' | 'Change Management' | 'Other'

export interface FabricBasics {
  name: string
  description: string
  businessDomain: BusinessDomain
}

export interface SnowConnection {
  instanceUrl: string
  tablesToIngest: string
  status?: 'idle' | 'testing' | 'success' | 'error'
}

export interface RagConfig {
  chunkSize: number
  chunkOverlap: number
  embeddingModel: string
  chromaCollection: string
}

export type FabricBuildStatusStep =
  | 'Draft'
  | 'Ingesting'
  | 'Chunking'
  | 'Vectorizing'
  | 'GraphBuilding'
  | 'Ready'

export interface FabricBuildProgress {
  step: FabricBuildStatusStep
  progress: number
  documents: number
  chunks: number
}

export interface Fabric {
  id: string
  basics: FabricBasics
  snowConnection: SnowConnection
  ragConfig: RagConfig
  status: 'Draft' | 'Building' | 'Ready'
  createdAt: string
  updatedAt: string
  stats: {
    documents: number
    chunks: number
    graphNodes: number
  }
}

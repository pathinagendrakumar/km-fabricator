import React, { createContext, useContext, useEffect, useState } from 'react'
import type { Fabric, FabricBasics, SnowConnection, RagConfig, FabricBuildProgress } from '../types/fabric'
import { fabricApi } from '../api/fabricApi'

interface FabricContextValue {
  fabrics: Fabric[]
  selectedFabric?: Fabric
  isLoading: boolean
  createFabric: (payload: { basics: FabricBasics; snow: SnowConnection; rag: RagConfig }) => Promise<void>
  refreshFabrics: () => Promise<void>
  selectFabricById: (id: string) => void
}

const FabricContext = createContext<FabricContextValue | undefined>(undefined)

export const useFabrics = () => {
  const ctx = useContext(FabricContext)
  if (!ctx) throw new Error('useFabrics must be used within FabricProvider')
  return ctx
}

const STORAGE_KEY = 'km-fabricator:fabrics'

const loadFromStorage = (): Fabric[] => {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return []
  try {
    return JSON.parse(raw) as Fabric[]
  } catch {
    return []
  }
}

const saveToStorage = (fabrics: Fabric[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fabrics))
}

export const FabricProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [fabrics, setFabrics] = useState<Fabric[]>([])
  const [selectedFabric, setSelectedFabric] = useState<Fabric | undefined>()
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const initial = loadFromStorage()
    setFabrics(initial)
    setSelectedFabric(initial[0])
  }, [])

  useEffect(() => {
    if (fabrics.length) {
      saveToStorage(fabrics)
    }
  }, [fabrics])

  const refreshFabrics = async () => {
    setIsLoading(true)
    try {
      const data = await fabricApi.listFabrics()
      setFabrics(data)
      if (data.length && !selectedFabric) setSelectedFabric(data[0])
    } finally {
      setIsLoading(false)
    }
  }

  const createFabric = async (payload: {
    basics: FabricBasics
    snow: SnowConnection
    rag: RagConfig
  }) => {
    setIsLoading(true)
    try {
      const fabric = await fabricApi.createFabric(payload)
      setFabrics((prev) => [...prev, fabric])
      setSelectedFabric(fabric)
    } finally {
      setIsLoading(false)
    }
  }

  const selectFabricById = (id: string) => {
    const found = fabrics.find((f) => f.id === id)
    if (found) setSelectedFabric(found)
  }

  return (
    <FabricContext.Provider
      value={{
        fabrics,
        selectedFabric,
        isLoading,
        createFabric,
        refreshFabrics,
        selectFabricById,
      }}
    >
      {children}
    </FabricContext.Provider>
  )
}

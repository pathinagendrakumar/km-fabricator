import React from 'react'

export const Header: React.FC = () => {
  return (
    <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-950/80 backdrop-blur">
      <div>
        <h2 className="text-sm font-semibold text-slate-100">
          ServiceOps Knowledge Fabric Studio
        </h2>
        <p className="text-[11px] text-slate-400">
          Create, manage and chat with RAG-powered knowledge fabrics
        </p>
      </div>
      <div className="flex items-center space-x-2 text-xs text-slate-400">
        <span className="px-2 py-1 rounded-full bg-slate-900 border border-slate-700">DEV</span>
        <span className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-[11px]">
          U
        </span>
      </div>
    </header>
  )
}

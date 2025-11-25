import React from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

interface Props {
  children: React.ReactNode
}

export const AppLayout: React.FC<Props> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Sidebar />
      <div className="ml-72 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 p-6 overflow-auto bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          {children}
        </main>
      </div>
    </div>
  )
}

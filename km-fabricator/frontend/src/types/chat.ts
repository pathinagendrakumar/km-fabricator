export interface ChatMessageSourceRef {
  id: string
  type: 'incident' | 'kb'
  title: string
  snippet: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  createdAt: string
  sources?: ChatMessageSourceRef[]
}

export interface ChatSession {
  id: string
  fabricId: string
  llm: string
  temperature: number
  maxTokens: number
  messages: ChatMessage[]
}

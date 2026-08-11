import { useState, useRef, useEffect } from 'react'
import { Send, Plus, Sparkles } from 'lucide-react'
import { generateAIResponse, type ChatMessage } from '../../lib/ai/client'

export function DashboardChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: 'Hello! I\'m your AI development assistant. I can help you build apps, write code, debug issues, and much more. What would you like to work on today?'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMessage: ChatMessage = {
      role: 'user',
      content: input.trim()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await generateAIResponse(
        [...messages, userMessage],
        (chunk) => {
          setMessages(prev => {
            const newMessages = [...prev]
            const lastMessage = newMessages[newMessages.length - 1]
            if (lastMessage.role === 'assistant') {
              lastMessage.content += chunk
            } else {
              newMessages.push({ role: 'assistant', content: chunk })
            }
            return newMessages
          })
        }
      )
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.'
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleNewChat = () => {
    setMessages([
      {
        role: 'assistant',
        content: 'Hello! I\'m your AI development assistant. I can help you build apps, write code, debug issues, and much more. What would you like to work on today?'
      }
    ])
  }

  return (
    <div className="dashboard-chat">
      <div className="chat-header">
        <div className="chat-header-content">
          <div className="chat-header-icon">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="chat-title">AI Assistant</h1>
            <p className="chat-subtitle">Build apps with conversational AI</p>
          </div>
        </div>
        <button onClick={handleNewChat} className="chat-new-btn">
          <Plus className="w-4 h-4" />
          New Chat
        </button>
      </div>

      <div className="chat-messages">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`chat-message ${message.role === 'user' ? 'user' : 'assistant'}`}
          >
            <div className="chat-message-content">
              {message.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="chat-message assistant">
            <div className="chat-message-content loading">
              <span className="loading-dots">
                <span></span>
                <span></span>
                <span></span>
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="chat-input-wrapper">
        <div className="chat-input-container">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe what you want to build..."
            className="chat-input"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSend(e)
              }
            }}
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="chat-send-btn"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  )
}

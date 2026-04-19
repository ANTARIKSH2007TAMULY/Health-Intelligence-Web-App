import { useState } from 'react'
import toast from 'react-hot-toast'
import { getAIHealthCoachReply } from '../../services/aiChatService'

const HealthCoachChat = ({ logs }) => {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Ask me about your wellness trends. I provide safe, non-diagnostic guidance.' },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const send = async () => {
    console.log('AI send clicked')
    if (!input.trim()) return
    const userMessage = { role: 'user', text: input }
    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)
    try {
      const result = await getAIHealthCoachReply({ question: input, logs })
      if (result.usedFallback && result.error) {
        toast.error('AI service unavailable. Showing smart fallback response.')
      }
      const reply = { role: 'assistant', text: result.text }
      setMessages((prev) => [...prev, reply])
      setInput('')
    } catch {
      toast.error('Failed to fetch AI response')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="glass-card p-6">
      <h3 className="text-xl font-semibold">AI Health Coach Chat</h3>
      <p className="mt-1 text-xs text-slate-400">AI-generated safe, non-diagnostic wellness guidance based on your health logs.</p>
      <div className="mt-3 h-56 space-y-2 overflow-y-auto rounded-xl bg-black/20 p-3">
        {messages.map((message, idx) => (
          <p key={idx} className={`text-sm ${message.role === 'assistant' ? 'text-cyan-200' : 'text-white'}`}>
            <strong>{message.role === 'assistant' ? 'Coach' : 'You'}:</strong> {message.text}
          </p>
        ))}
        {isLoading && <p className="text-sm text-slate-300">AI is analyzing your wellness trends...</p>}
      </div>
      <div className="mt-3 flex gap-2">
        <input
          className="w-full rounded-xl bg-white/10 p-3"
          placeholder="Why am I tired? Why do headaches recur?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="button" onClick={send} className="relative z-20 rounded-xl bg-cyan-500 px-4 text-white">Send</button>
      </div>
    </div>
  )
}

export default HealthCoachChat

import { createOpenAI } from '@ai-sdk/openai'
import { streamText } from 'ai'

const deepseekKey = import.meta.env.VITE_DEEPSEEK_API_KEY as string || process.env.DEEPSEEK_API_KEY as string

export const deepseek = deepseekKey ? createOpenAI({
  apiKey: deepseekKey,
  baseURL: 'https://api.deepseek.com',
}) : null

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export async function generateAIResponse(
  messages: ChatMessage[],
  onChunk?: (chunk: string) => void
) {
  if (!deepseek) {
    throw new Error('DeepSeek is not configured. Please set DEEPSEEK_API_KEY environment variable.')
  }

  try {
    const result = await streamText({
      model: deepseek('deepseek-chat'),
      messages,
      temperature: 0.7,
    })

    let fullResponse = ''
    
    for await (const chunk of result.textStream) {
      fullResponse += chunk
      if (onChunk) {
        onChunk(chunk)
      }
    }

    return fullResponse
  } catch (error) {
    console.error('AI generation error:', error)
    throw new Error('Failed to generate AI response')
  }
}

export async function generateCodeSuggestion(
  code: string,
  language: string,
  onChunk?: (chunk: string) => void
) {
  if (!deepseek) {
    throw new Error('DeepSeek is not configured. Please set DEEPSEEK_API_KEY environment variable.')
  }

  const messages: ChatMessage[] = [
    {
      role: 'system',
      content: `You are an expert ${language} developer. Provide helpful code suggestions and improvements. Be concise and practical.`,
    },
    {
      role: 'user',
      content: `Please review and suggest improvements for this ${language} code:\n\n${code}`,
    },
  ]

  return generateAIResponse(messages, onChunk)
}

export async function generateDocumentation(
  code: string,
  language: string,
  onChunk?: (chunk: string) => void
) {
  if (!deepseek) {
    throw new Error('DeepSeek is not configured. Please set DEEPSEEK_API_KEY environment variable.')
  }

  const messages: ChatMessage[] = [
    {
      role: 'system',
      content: `You are a technical documentation expert. Generate clear, comprehensive documentation for code.`,
    },
    {
      role: 'user',
      content: `Generate documentation for this ${language} code:\n\n${code}`,
    },
  ]

  return generateAIResponse(messages, onChunk)
}

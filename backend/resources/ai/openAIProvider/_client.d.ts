import type { OpenAIChatGenerateParams, OpenAITextGenerateParams, OpenAITextGenerationResult, RetoolVectorListResult } from './_types'

/**
 * Sandpack client for OpenAI provider resources.
 *
 * @example
 * const result = await myOpenAI.text.generate({
 *   instruction: 'Write a haiku about observability',
 *   model: 'gpt-4o-mini',
 * })
 * const text = result.data.queryData.data
 *
 * @example
 * const result = await myOpenAI.text.generate({
 *   instruction: 'Explain quantum computing',
 *   model: 'gpt-4o-mini',
 *   systemMessage: 'Be concise.',
 *   temperature: 0.7,
 * })
 * const text = result.data.queryData.data
 */
export interface OpenAIResourceClient<Name extends string> {
  readonly __type: Name
  text: {
    generate(params: OpenAITextGenerateParams): Promise<OpenAITextGenerationResult>
    /**
     * Provides real-time token streaming so the caller can render tokens as the model
     * produces them, instead of waiting for the full completion like `.generate(...)`.
     * Return the result directly from the backend function — that is the only valid
     * use. Do not iterate, await, or transform it; use `.generate(...)` if the
     * function needs to inspect, transform, or aggregate the response.
     *
     * Run an exploratory call first to confirm the event shape your model and
     * configuration produce.
     *
     * @example
     * export default async function streamReply() {
     *   return myOpenAI.text.generateStreamRaw({ instruction: 'Stream a haiku', model: 'gpt-4o-mini' })
     * }
     */
    generateStreamRaw(params: OpenAITextGenerateParams): Promise<AsyncIterable<Uint8Array>>
  }
  /**
   * Multi-turn chat. `messages` is the conversation so far and must end with a user turn.
   * The backend trims earlier turns that do not fit the model context.
   *
   * @example
   * const result = await myOpenAI.chat.generate({
   *   messages: [
   *     { role: 'user', content: 'What is our refund policy?' },
   *     { role: 'assistant', content: 'Refunds are available within 30 days.' },
   *     { role: 'user', content: 'What about digital goods?' },
   *   ],
   *   model: 'gpt-4o-mini',
   * })
   * const text = result.data.queryData.data
   */
  chat: {
    generate(params: OpenAIChatGenerateParams): Promise<OpenAITextGenerationResult>
    /**
     * Streaming variant of `generate`. Return the result directly from the backend function.
     * Do not iterate, await, or transform it; use `.generate(...)` if the function needs to
     * inspect or aggregate the response.
     *
     * @example
     * export default async function streamReply() {
     *   return myOpenAI.chat.generateStreamRaw({ messages: [{ role: 'user', content: 'Hello' }], model: 'gpt-4o-mini' })
     * }
     */
    generateStreamRaw(params: OpenAIChatGenerateParams): Promise<AsyncIterable<Uint8Array>>
  }
  /**
   * Namespace discovery for Retool Vectors grounding. This intentionally exposes only
   * `list()`; raw vector search and mutation belong to the Retool Vectors resource API.
   *
   * @example
   * const vectors = await myOpenAI.vectors.list()
   * const names = vectors.data.queryData.data.map((v) => v.vectorName)
   *
   * @example
   * // Ground a completion in a vector's documents (RAG)
   * const answer = await myOpenAI.text.generate({
   *   instruction: 'What is our refund policy?',
   *   model: 'gpt-4o-mini',
   *   vectors: { namespaces: [{ name: 'support-docs' }] },
   * })
   */
  vectors: {
    /**
     * Lists namespaces the caller can ground on, with configured filter labels and whether each currently
     * supports filters.
     */
    list(): Promise<RetoolVectorListResult>
  }
}

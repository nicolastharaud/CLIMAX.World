export type OpenAIModel =
  | 'gpt-4.1'
  | 'gpt-4.1-mini'
  | 'gpt-4o'
  | 'gpt-4o-mini'
  | 'gpt-5.1'
  | 'gpt-5.2'
  | 'gpt-5.3-codex'
  | 'gpt-5.4'
  | 'gpt-5.4-mini'
  | 'gpt-5.4-nano'
  | 'gpt-5.5'
  | 'gpt-5.6-luna'
  | 'gpt-5.6-sol'
  | 'gpt-5.6-terra'
  | 'gpt-6-astra'
  | 'gpt-6-luna'
  | 'gpt-6-sol'
  | 'gpt-6.1-sol'
  | 'gpt-6.1-terra'
  | 'gpt-6.2-astra'
  | 'gpt-6.2-sol'
  | 'gpt-6.3-astra'
  | 'gpt-image-2'
  | 'gpt-image-2.5-flare'
  | 'gpt-image-2.5-sunburst'
  | 'o3'
  | 'text-embedding-3-large'
  | 'text-embedding-3-small'
  | 'text-embedding-ada-002'

/**
 * Parameters for OpenAI text generation requests.
 */
export interface OpenAITextGenerateParams {
  /**
   * The prompt or instruction to send to the provider.
   */
  instruction: string
  /**
   * The model to use.
   */
  model: OpenAIModel
  /**
   * Optional system prompt override.
   */
  systemMessage?: string
  /**
   * Optional temperature override (0–2).
   */
  temperature?: number
  /**
   * Optional. Ground the response in Retool Vectors (RAG). The backend embeds
   * `searchQuery` (or the instruction, or the latest user message for chat),
   * retrieves the closest document chunks from the named vectors, and injects
   * them into the prompt as hidden context. The retrieved chunks come back in
   * `metadata.vectorsContext` on the buffered result.
   *
   * A namespace name that doesn't exist, a retrieval with no chunks, or a retrieval
   * where no chunk fits the prompt budget fails the call with an error. Take names
   * from `vectors.list()` rather than guessing.
   */
  vectors?: RetoolVectorsOptions
}

/**
 * Result returned from OpenAI text generation.
 */
export interface OpenAITextGenerationResult {
  data: {
    queryData: {
      data: string
      metadata: Record<string, unknown> & {
        /** Chunks retrieved for a `vectors` request, best match first. Use for citations. */
        vectorsContext?: RetoolVectorMatch[]
      }
    }
  }
}
/**
 * One turn in a chat. The conversation must end with a user turn.
 */
export interface AIChatMessage {
  role: 'user' | 'assistant'
  /** Text of this turn. */
  content: string
}

/**
 * Parameters for OpenAI chat requests.
 */
export interface OpenAIChatGenerateParams {
  /**
   * The conversation so far. Must be non-empty and end with a user turn.
   */
  messages: AIChatMessage[]
  /**
   * The model to use.
   */
  model: OpenAIModel
  /**
   * Optional system prompt. Defaults to a helpful assistant when omitted.
   */
  systemMessage?: string
  /**
   * Optional temperature override (0–2).
   */
  temperature?: number
  /**
   * Optional. Ground the response in Retool Vectors (RAG). The backend embeds
   * `searchQuery` (or the instruction, or the latest user message for chat),
   * retrieves the closest document chunks from the named vectors, and injects
   * them into the prompt as hidden context. The retrieved chunks come back in
   * `metadata.vectorsContext` on the buffered result.
   *
   * A namespace name that doesn't exist, a retrieval with no chunks, or a retrieval
   * where no chunk fits the prompt budget fails the call with an error. Take names
   * from `vectors.list()` rather than guessing.
   */
  vectors?: RetoolVectorsOptions
}

/**
 * Retool Vectors grounding (RAG) for a text or chat request. An unknown namespace name,
 * a retrieval with no chunks, or a retrieval where no chunk fits the prompt budget fails the
 * call. Discover names with `vectors.list()` first.
 */
export interface RetoolVectorsOptions {
  /** Retool Vector namespaces to retrieve context from. Names and filter labels come from `vectors.list()`. */
  namespaces: RetoolVectorNamespace[]
  /** Text to embed for retrieval. Defaults to the instruction, or the latest user message for chat, when omitted. */
  searchQuery?: string
}

export interface RetoolVectorNamespace {
  /** Namespace name (`vectorName` from `vectors.list()`). */
  name: string
  /**
   * Configured labels that every matching document must contain. An empty or omitted list
   * searches all documents. Only pass filters when the corresponding `vectors.list()` result
   * has `supportsFilters: true`; otherwise, the request fails.
   */
  filters?: string[]
}

/** A Retool Vector, as returned by `vectors.list()`. */
export interface RetoolVectorInfo {
  id: string
  /** The namespace name. Use it as `RetoolVectorNamespace.name`. */
  vectorName: string
  type: 'url' | 'document' | 'awsKnowledgeBase'
  /** Labels configured for this namespace. Use them only when `supportsFilters` is true. */
  filterLabels: string[]
  /** Whether this namespace can currently enforce the labels passed to `RetoolVectorNamespace.filters`. */
  supportsFilters: boolean
  createdAt: string
  updatedAt: string
}

/** A document chunk used to ground an AI response. */
export interface RetoolVectorMatch {
  content: string
  source: string
  namespace: string
  /**
   * Similarity score; higher is closer. Retool-managed vectors use cosine similarity in [-1, 1];
   * AWS Knowledge Base vectors use the provider-defined score scale.
   */
  similarity: number
  filters?: string[]
  metadata?: Record<string, unknown>
}

export interface RetoolVectorListResult {
  data: {
    queryData: {
      data: RetoolVectorInfo[]
      metadata: Record<string, unknown>
    }
  }
}

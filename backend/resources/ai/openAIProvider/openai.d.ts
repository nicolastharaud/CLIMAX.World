import type { OpenAIResourceClient } from './_client'
declare global {
  /**
   * AI provider resource "OpenAI"
   *
   * Only configured in these environments: production. Executions that use this resource are blocked in environments where it isn't configured — if the active environment (see the <active_environment_name> block) isn't one of them, tell the user (they can switch environments to run it) rather than substituting another resource.
   * Resource type: openAIProvider
   *
   * Usage guidance (from resource configuration):
   * AI resource provisioned by Retool to enable organization-wide access to OpenAI using a Retool-managed API key.
   */
  const openai: OpenAIResourceClient<'openai'>
}
export {}

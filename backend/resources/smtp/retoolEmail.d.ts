import type { SMTPClient } from './_client'
declare global {
  /**
   * Retool Email resource "retool_email"
   *
   * Only configured in these environments: production. Executions that use this resource are blocked in environments where it isn't configured — if the active environment (see the <active_environment_name> block) isn't one of them, tell the user (they can switch environments to run it) rather than substituting another resource.
   *
   * Usage guidance (from resource configuration):
   * Retool hosted Email Resource
   */
  const retoolEmail: SMTPClient<'retoolEmail'>
}
export {}

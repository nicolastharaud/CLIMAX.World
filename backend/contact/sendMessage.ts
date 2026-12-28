type Params = {
  name: string
  email: string
  subject: string
  message: string
}

const RECIPIENT = 'climaxworld.2027@gmail.com'

/**
 * Relays a contact-form message to the CLIMAX World inbox. The visitor's
 * email address is set as reply-to so a simple reply reaches them.
 */
export default async function (req: { params: Params; user: { email?: string } }) {
  const { name, email, subject, message } = req.params

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    throw new Error('Name, email and message are required.')
  }

  const fullSubject = subject?.trim() ? `[CLIMAX World] ${subject.trim()}` : '[CLIMAX World] New message'
  const body = [
    `New message from the CLIMAX World contact form.`,
    ``,
    `From: ${name.trim()} <${email.trim()}>`,
    ``,
    `Message:`,
    message.trim(),
  ].join('\n')

  const result = await retoolEmail.sendEmail({
    to: RECIPIENT,
    replyTo: email.trim(),
    subject: fullSubject,
    body,
    bodyType: 'text',
  })

  return { ok: true, response: result.data.response, accepted: result.data.accepted }
}

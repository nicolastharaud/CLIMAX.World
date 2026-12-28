import { useState } from 'react'
import { ExternalLink, Instagram, Send, Smile } from 'lucide-react'
import { HeroBlobs } from './ui/HeroBlobs'
import { Button } from '../lib/shadcn/button'
import { Input } from '../lib/shadcn/input'
import { Textarea } from '../lib/shadcn/textarea'
import { Label } from '../lib/shadcn/label'
import { useSendMessage } from '../hooks/backend/contact'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState<string | null>(null)
  const { trigger } = useSendMessage()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    setSending(true)
    setSendError(null)
    try {
      await trigger({
        name: String(data.get('name') ?? ''),
        email: String(data.get('email') ?? ''),
        subject: String(data.get('subject') ?? ''),
        message: String(data.get('message') ?? ''),
      }).result
      setSent(true)
      form.reset()
    } catch {
      setSendError('The message could not be sent. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <HeroBlobs bg="#000080" bubble="#00E9FF" />
        <div className="relative mx-auto max-w-6xl px-6 pt-6 pb-12 md:pt-10">
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Contact
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
            All suggestions are welcome!
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-5">
          {/* Form */}
          <div className="md:col-span-3">
            {sent ? (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-card p-8 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Send className="h-5 w-5" aria-hidden />
                </span>
                <p className="text-lg font-bold text-foreground">Thank you!</p>
                <p className="max-w-sm text-sm text-foreground/70">
                  Your message has been sent to the CLIMAX World team.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="name" className="text-foreground">
                      Name
                    </Label>
                    <Input id="name" name="name" required placeholder="Your name" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="email" className="text-foreground">
                      Email
                    </Label>
                    <Input id="email" name="email" type="email" required placeholder="you@example.com" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="subject" className="text-foreground">
                    Subject
                  </Label>
                  <Input id="subject" name="subject" placeholder="What is it about?" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="message" className="text-foreground">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    placeholder="Write your message…"
                  />
                </div>
                {sendError && <p className="text-sm font-medium text-red-600 dark:text-red-400">{sendError}</p>}
                <Button
                  type="submit"
                  disabled={sending}
                  className="self-start rounded-full px-8 py-3 text-sm font-semibold"
                >
                  <Send className="h-4 w-4" aria-hidden />
                  {sending ? 'Sending…' : 'Send message'}
                </Button>
              </form>
            )}
          </div>

          {/* Info column */}
          <div className="flex flex-col gap-8 md:col-span-2">
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-3">
                <Smile className="h-5 w-5 text-foreground" aria-hidden />
                <h2 className="text-lg font-bold tracking-tight text-foreground">Fun Fact</h2>
              </div>
              <p className="mt-3 text-sm text-foreground/70">
                Don’t forget to smile - it makes you happier!
              </p>
              <a
                href="https://doi.org/10.1038/s41562-022-01458-9"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                DOI
                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
            <a
              href="https://www.instagram.com/climax.world/"
              target="_blank"
              rel="noreferrer"
              className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:bg-accent"
            >
              <div className="flex items-center gap-3">
                <Instagram className="h-5 w-5 text-foreground transition-colors group-hover:text-[#E1306C]" aria-hidden />
                <h2 className="text-lg font-bold tracking-tight text-foreground">Instagram</h2>
              </div>
              <p className="mt-3 text-sm text-foreground/70">
                Follow CLIMAX World on Instagram - @climax.world
              </p>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

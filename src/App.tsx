import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Toaster } from '@/components/ui/sonner'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import { cn } from '@/lib/utils'

const LAUNCH_DATE = new Date('2026-09-01T00:00:00Z')

function useCountdown(target: Date) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const calc = () => {
      const diff = Math.max(0, target.getTime() - Date.now())
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [target])

  return time
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative flex h-16 w-16 items-center justify-center rounded-xl border border-border bg-card/70 backdrop-blur-sm sm:h-20 sm:w-20">
        <span className="text-2xl font-bold tabular-nums text-primary sm:text-3xl">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
    </div>
  )
}

const SERVICES = [
  { label: 'Videography' },
  { label: 'Video Editing' },
  { label: 'Content Creation' },
  { label: 'Brand Storytelling' },
]

export default function App() {
  const countdown = useCountdown(LAUNCH_DATE)
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    setLoading(true)
    const { error } = await supabase.from('waitlist').insert({ email: email.trim(), name: name.trim() })
    setLoading(false)
    if (error) {
      if (error.code === '23505') {
        toast.info("You're already on the list!", { description: "We'll notify you when we launch." })
      } else {
        toast.error('Something went wrong', { description: 'Please try again later.' })
      }
      return
    }
    setSubmitted(true)
    toast.success("You're on the list!", { description: "We'll reach out as soon as we launch." })
    setEmail('')
    setName('')
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Hero background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.webp"
          alt=""
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/60 via-background/70 to-background" />
      </div>

      {/* Glow orbs */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, var(--gold) 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute right-0 top-0 h-[300px] w-[300px] rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, var(--gold) 0%, transparent 70%)' }}
      />

      {/* Diagonal accent lines */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute h-px bg-linear-to-r from-transparent via-primary/20 to-transparent"
          style={{ width: '60%', top: '25%', left: '20%', transform: 'rotate(-8deg)' }}
        />
        <div
          className="absolute h-px bg-linear-to-r from-transparent via-primary/10 to-transparent"
          style={{ width: '40%', top: '65%', left: '30%', transform: 'rotate(4deg)' }}
        />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-6 sm:px-12">
          <div className="flex items-center gap-3">
            <img src="/logo-icon.webp" alt="DigitLabMedia logo" className="h-8 w-8 object-contain" />
            <span className="text-lg font-bold tracking-tight text-foreground">
              DigitLab<span className="text-primary">Media</span>
            </span>
          </div>
          <Badge
            variant="outline"
            className="border-primary/40 bg-primary/10 text-primary"
          >
            Coming Soon
          </Badge>
        </header>

        {/* Main content */}
        <main className="flex flex-1 flex-col items-center justify-center px-4 py-12 text-center">
          {/* Services chips */}
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {SERVICES.map((s) => (
              <Badge
                key={s.label}
                variant="secondary"
                className="border border-border bg-card/60 px-3 py-1 text-xs backdrop-blur-sm"
              >
                {s.label}
              </Badge>
            ))}
          </div>

          {/* Headline */}
          <h1 className="mb-5 max-w-3xl text-4xl font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Visual Stories That{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(90deg, var(--gold), oklch(0.90 0.08 80))' }}
            >
              Move People
            </span>
          </h1>

          <p className="mb-10 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            DigitLabMedia is a videography, video editing and content creation agency crafting
            cinematic narratives for brands that demand excellence. We're putting the finishing
            touches on something extraordinary.
          </p>

          {/* Countdown */}
          <div className="mb-12 flex gap-4 sm:gap-6">
            <CountdownUnit value={countdown.days} label="Days" />
            <CountdownUnit value={countdown.hours} label="Hours" />
            <CountdownUnit value={countdown.minutes} label="Mins" />
            <CountdownUnit value={countdown.seconds} label="Secs" />
          </div>

          {/* Email capture */}
          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-md"
            >
              <div className="flex flex-col gap-2">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Input
                    type="text"
                    placeholder="Your name (optional)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border-border bg-card/50 placeholder:text-muted-foreground/50 backdrop-blur-sm sm:w-40"
                  />
                  <Input
                    ref={inputRef}
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 border-border bg-card/50 placeholder:text-muted-foreground/50 backdrop-blur-sm"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={loading}
                  className={cn('w-full font-semibold', loading && 'opacity-70')}
                >
                  {loading ? 'Joining…' : 'Notify Me When We Launch'}
                </Button>
              </div>
            </form>
          ) : (
            <div className="flex items-center gap-3 rounded-xl border border-primary/30 bg-card/60 px-6 py-4 backdrop-blur-sm">
              <span className="text-lg text-primary">✓</span>
              <p className="text-sm font-medium text-foreground">
                You're on the list! We'll be in touch soon.
              </p>
            </div>
          )}

          <p className="mt-3 text-xs text-muted-foreground">
            No spam, ever. We'll only reach out when we launch.
          </p>
        </main>

        {/* Footer */}
        <footer className="border-t border-border px-6 py-6 sm:px-12">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} DigitLabMedia. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="mailto:hello@digitlabmedia.com"
                className="text-xs text-muted-foreground transition-colors hover:text-primary"
              >
                hello@digitlabmedia.com
              </a>
            </div>
          </div>
        </footer>
      </div>

      <Toaster position="bottom-right" richColors />
    </div>
  )
}

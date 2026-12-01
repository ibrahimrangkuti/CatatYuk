import { Background } from "@/components/background"
import { Link } from "next/link"

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <Background />
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-10 text-center">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-a/30 bg-accent-a/10 px-4 py-1.5 text-xs font-mono uppercase tracking-[2px] text-accent-a">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-a animate-blink" />
          Financial Tracker
        </span>
        <h1 className="mb-6 text-6xl font-bold leading-[1.05] tracking-tighter text-foreground md:text-7xl animate-reveal-up">
          Catat. <br />
          <span className="text-gradient animate-shimmer">Atur. Seimbangkan.</span>
        </h1>
        <p className="max-w-[480px] text-[1.05rem] font-light leading-relaxed text-muted animate-fade-down [animation-delay:0.4s]">
          Aplikasi catatan keuangan modern untuk mencatat pemasukan dan pengeluaran dengan desain gelap yang elegan.
        </p>
        <div className="mt-10 flex gap-4 animate-fade-down [animation-delay:0.6s]">
          <Link
            href="/register"
            className="rounded-xl bg-white px-8 py-3.5 text-black transition-all hover:-translate-y-0.5 hover:bg-transparent hover:text-white"
          >
            Mulai Sekarang
          </Link>
          <Link
            href="/login"
            className="rounded-xl border border-white/20 bg-transparent px-8 py-3.5 text-white/70 transition-all hover:-translate-y-0.5 hover:border-white/50 hover:text-white"
          >
            Masuk
          </Link>
        </div>
      </main>
      <footer className="fixed bottom-8 left-0 right-0 flex justify-center gap-8 text-xs font-mono text-muted">
        <Link href="/login" className="transition-colors hover:text-foreground">Login</Link>
        <Link href="/register" className="transition-colors hover:text-foreground">Register</Link>
        <Link href="/dashboard" className="transition-colors hover:text-foreground">Dashboard</Link>
      </footer>
    </div>
  )
}

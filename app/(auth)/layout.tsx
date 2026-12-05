export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-canvas px-4 py-10">
      <div className="w-full max-w-[540px] rounded-xl border border-line bg-surface px-4 py-10 shadow-nt sm:px-8 sm:py-12 lg:px-12">
        {children}
      </div>
    </main>
  )
}

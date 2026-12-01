export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute -top-24 -left-24 h-[500px] w-[500px] rounded-full blur-[120px] bg-accent-a/15 animate-drift-1" />
      <div className="absolute -bottom-24 -right-24 h-[500px] w-[500px] rounded-full blur-[120px] bg-accent-b/15 animate-drift-2" />
      <div className="absolute top-1/2 right-1/4 h-[500px] w-[500px] rounded-full blur-[120px] bg-accent-c/10 animate-drift-3" />
    </div>
  )
}

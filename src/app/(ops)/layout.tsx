import type { ReactNode } from 'react'

export default function OpsLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-neutral-50">{children}</div>
}

import { createClient } from '@/lib/supabase/server'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 bg-card border-b border-border">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold">
              <span className="text-accent">ARB</span>.SCAN
            </span>
            <span className="hidden mobile:inline text-sm text-gray-400">Pro</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2 py-1 bg-accent/10 rounded-full">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-xs text-accent font-medium">LIVE</span>
            </div>
          </div>
        </div>
      </header>

      <div className="mobile:hidden">
        <DesktopSidebar />
      </div>

      <div className="pb-20 mobile:pb-0 mobile:ml-64">
        {children}
      </div>

      <div className="mobile:hidden">
        <BottomNavDesktop />
      </div>
    </div>
  )
}

function DesktopSidebar() {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border p-4 z-20">
      <nav className="space-y-2">
        <NavItem href="/dashboard" emoji="📊" label="Dashboard" />
        <NavItem href="/dashboard/opportunities" emoji="⚡" label="Opportunities" />
        <NavItem href="/dashboard/calculator" emoji="🧮" label="Calculator" />
        <NavItem href="/dashboard/alerts" emoji="🔔" label="Alerts" />
        <NavItem href="/dashboard/profile" emoji="👤" label="Profile" />
      </nav>
    </aside>
  )
}

function NavItem({ href, emoji, label }: { href: string; emoji: string; label: string }) {
  return (
    <a
      href={href}
      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-background text-gray-400 hover:text-white transition-colors"
    >
      <span className="text-xl">{emoji}</span>
      <span className="font-medium">{label}</span>
    </a>
  )
}

function BottomNavDesktop() {
  const { createClient } = require('@/lib/supabase/server')
  const supabase = createClient()
  const { data: { user } } = supabase.auth.getUser()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    window.location.href = '/auth/login'
  }

  return (
    <footer className="fixed bottom-0 left-64 right-0 bg-card border-t border-border p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Logged in as {user?.email}
        </p>
        <button
          onClick={handleSignOut}
          className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          Sign Out
        </button>
      </div>
    </footer>
  )
}
import {
  LayoutDashboard,
  FileText,
  ClipboardCheck,
  BarChart3,
  Settings,
  Link2,
  Bell,
  Search,
  ChevronDown,
  Sparkles,
} from 'lucide-react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: '工作台' },
  { to: '/contracts', icon: FileText, label: '合同管理' },
  { to: '/review/CT-2026-0412', icon: ClipboardCheck, label: '智能审查' },
  { to: '/report/CT-2026-0412', icon: BarChart3, label: '审查报告' },
  { to: '/integrations', icon: Link2, label: '系统集成' },
  { to: '/settings', icon: Settings, label: '系统设置' },
]

const pageTitles: Record<string, string> = {
  '/': '工作台',
  '/contracts': '合同管理',
  '/integrations': '系统集成',
  '/settings': '系统设置',
}

export default function Layout() {
  const location = useLocation()
  const title = location.pathname.startsWith('/review')
    ? '智能审查'
    : location.pathname.startsWith('/report')
      ? '审查报告'
      : pageTitles[location.pathname] || '智审通'

  return (
    <div className="flex h-full">
      <aside className="w-60 shrink-0 bg-sidebar text-white flex flex-col">
        <div className="px-5 py-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-brand-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-[15px] leading-tight">智审通</div>
              <div className="text-[11px] text-white/50 mt-0.5">合同预审查智能体</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] transition-colors ${
                  isActive
                    ? 'bg-brand-500/20 text-white font-medium'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`
              }
            >
              <Icon className="w-[18px] h-[18px]" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="px-4 py-4 border-t border-white/10">
          <div className="text-[11px] text-white/40 leading-relaxed">
            江苏微启星科技有限公司
            <br />
            基于大语言模型驱动
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-white border-b border-slate-200/80 flex items-center justify-between px-6 shrink-0">
          <h1 className="text-[15px] font-semibold text-slate-800">{title}</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="搜索合同、风险项..."
                className="w-64 h-8 pl-9 pr-3 text-[13px] bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400/30"
              />
            </div>
            <button className="relative p-1.5 text-slate-500 hover:text-slate-700">
              <Bell className="w-[18px] h-[18px]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center gap-2 pl-3 border-l border-slate-200 cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-[13px] font-medium">
                张
              </div>
              <div className="text-[13px]">
                <div className="font-medium text-slate-700">张法务</div>
                <div className="text-[11px] text-slate-400">法务部</div>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

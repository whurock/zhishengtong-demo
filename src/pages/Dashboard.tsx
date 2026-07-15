import {
  FileText,
  Clock,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
  Upload,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import {
  contracts,
  dashboardStats,
  monthlyTrend,
  riskDistribution,
  statusLabels,
  statusColors,
} from '../data/mockData'

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  accent,
}: {
  label: string
  value: string
  sub?: string
  icon: React.ElementType
  accent: string
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 p-5 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[13px] text-slate-500">{label}</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
          {sub && <p className="text-[12px] text-emerald-600 mt-1">{sub}</p>}
        </div>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${accent}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      <div className="bg-gradient-to-r from-brand-600 to-brand-500 rounded-xl p-6 text-white animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">商业合同预审查智能体</h2>
            <p className="text-brand-100 text-[13px] mt-1.5 max-w-xl">
              基于大语言模型，自动拆解合同结构、提取核心要素、校验法律合规性，将单份合同审查时间从4小时缩短至20分钟。
            </p>
          </div>
          <Link
            to="/contracts"
            className="flex items-center gap-2 bg-white/15 hover:bg-white/25 transition-colors px-4 py-2.5 rounded-lg text-[13px] font-medium backdrop-blur-sm"
          >
            <Upload className="w-4 h-4" />
            上传新合同
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatCard
          label="累计审查合同"
          value={String(dashboardStats.totalContracts)}
          sub="本月 +34"
          icon={FileText}
          accent="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="平均审查时长"
          value={dashboardStats.avgReviewTime}
          sub="较人工节省 92%"
          icon={Clock}
          accent="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          label="累计识别风险"
          value={String(dashboardStats.riskIdentified)}
          sub="近3个月"
          icon={AlertTriangle}
          accent="bg-amber-50 text-amber-600"
        />
        <StatCard
          label="人力成本节约"
          value={dashboardStats.laborSaved}
          sub="初审工作量"
          icon={TrendingUp}
          accent="bg-purple-50 text-purple-600"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-white rounded-xl border border-slate-200/80 p-5 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[14px] font-semibold text-slate-800">月度审查趋势</h3>
            <span className="text-[12px] text-slate-400">2026年上半年</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyTrend} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 13 }}
              />
              <Bar dataKey="contracts" name="审查合同数" fill="#3366ff" radius={[4, 4, 0, 0]} />
              <Bar dataKey="risks" name="识别风险数" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-slate-200/80 p-5 animate-fade-in">
          <h3 className="text-[14px] font-semibold text-slate-800 mb-4">风险类型分布</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={riskDistribution}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={3}
                dataKey="value"
              >
                {riskDistribution.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 13 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-1.5 mt-2">
            {riskDistribution.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5 text-[11px] text-slate-500">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: item.color }} />
                {item.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200/80 animate-fade-in">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h3 className="text-[14px] font-semibold text-slate-800">最近合同</h3>
          <Link to="/contracts" className="text-[13px] text-brand-600 hover:text-brand-700 flex items-center gap-1">
            查看全部 <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <table className="w-full">
          <thead>
            <tr className="text-[12px] text-slate-400 border-b border-slate-50">
              <th className="text-left font-medium px-5 py-3">合同编号</th>
              <th className="text-left font-medium px-3 py-3">合同名称</th>
              <th className="text-left font-medium px-3 py-3">相对方</th>
              <th className="text-left font-medium px-3 py-3">标的金额</th>
              <th className="text-left font-medium px-3 py-3">状态</th>
              <th className="text-left font-medium px-3 py-3">风险</th>
              <th className="text-left font-medium px-3 py-3">审查时长</th>
              <th className="text-right font-medium px-5 py-3">操作</th>
            </tr>
          </thead>
          <tbody>
            {contracts.slice(0, 4).map((c) => (
              <tr key={c.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                <td className="px-5 py-3.5 text-[13px] text-slate-500 font-mono">{c.id}</td>
                <td className="px-3 py-3.5 text-[13px] font-medium text-slate-800">{c.name}</td>
                <td className="px-3 py-3.5 text-[13px] text-slate-600">{c.counterparty}</td>
                <td className="px-3 py-3.5 text-[13px] text-slate-600">{c.amount}</td>
                <td className="px-3 py-3.5">
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${statusColors[c.status]}`}>
                    {statusLabels[c.status]}
                  </span>
                </td>
                <td className="px-3 py-3.5">
                  {c.riskCount.high + c.riskCount.medium + c.riskCount.low > 0 ? (
                    <div className="flex items-center gap-1.5 text-[12px]">
                      {c.riskCount.high > 0 && (
                        <span className="text-red-600 font-medium">{c.riskCount.high}高</span>
                      )}
                      {c.riskCount.medium > 0 && (
                        <span className="text-amber-600">{c.riskCount.medium}中</span>
                      )}
                      {c.riskCount.low > 0 && (
                        <span className="text-emerald-600">{c.riskCount.low}低</span>
                      )}
                    </div>
                  ) : (
                    <span className="text-[12px] text-slate-300">—</span>
                  )}
                </td>
                <td className="px-3 py-3.5 text-[13px] text-slate-500">{c.reviewTime}</td>
                <td className="px-5 py-3.5 text-right">
                  <Link
                    to={`/review/${c.id}`}
                    className="text-[12px] text-brand-600 hover:text-brand-700 font-medium"
                  >
                    查看审查
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Zap, title: '智能要素提取', desc: '自动识别标的金额、履约期限、违约责任、争议解决等核心条款' },
          { icon: AlertTriangle, title: '实时风险预警', desc: '标注权责失衡、表述模糊、法律冲突等问题并生成修改建议' },
          { icon: FileText, title: '可视化报告', desc: '一键生成专业预审查报告，支持导出 PDF 并对接 OA 系统' },
        ].map((item) => (
          <div key={item.title} className="bg-white rounded-xl border border-slate-200/80 p-5 animate-fade-in">
            <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center mb-3">
              <item.icon className="w-[18px] h-[18px]" />
            </div>
            <h4 className="text-[14px] font-semibold text-slate-800">{item.title}</h4>
            <p className="text-[12px] text-slate-500 mt-1.5 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

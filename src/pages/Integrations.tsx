import { Link2, CheckCircle2, RefreshCw, Settings, ExternalLink } from 'lucide-react'

const integrations = [
  {
    name: '泛微 OA 系统',
    desc: '合同审批流程自动同步，审查结果回写至审批单',
    status: 'connected' as const,
    lastSync: '2026-07-02 09:15',
  },
  {
    name: '钉钉审批',
    desc: '合同提交触发智能预审查，风险摘要推送审批人',
    status: 'connected' as const,
    lastSync: '2026-07-01 16:42',
  },
  {
    name: '法务管理系统',
    desc: '合同台账、风险记录、修订历史统一管理',
    status: 'connected' as const,
    lastSync: '2026-07-02 08:30',
  },
  {
    name: '企业微信',
    desc: '审查完成通知、高风险条款即时提醒',
    status: 'available' as const,
    lastSync: null,
  },
  {
    name: '金蝶 ERP',
    desc: '合同金额、付款条款与财务系统联动校验',
    status: 'available' as const,
    lastSync: null,
  },
  {
    name: '用友 NC',
    desc: '采购合同与供应链系统数据互通',
    status: 'available' as const,
    lastSync: null,
  },
]

export default function Integrations() {
  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="bg-white rounded-xl border border-slate-200/80 p-5">
        <h3 className="text-[14px] font-semibold text-slate-800 mb-1">系统对接</h3>
        <p className="text-[13px] text-slate-500">
          智审通支持与现有 OA 办公自动化系统及法务管理系统无缝集成，实现合同全生命周期在线管理：提交 → 预审查 → 反馈 → 修订。
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {integrations.map((item) => (
          <div key={item.name} className="bg-white rounded-xl border border-slate-200/80 p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
                  <Link2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800">{item.name}</h4>
                  <p className="text-[12px] text-slate-500 mt-0.5">{item.desc}</p>
                </div>
              </div>
              {item.status === 'connected' ? (
                <span className="flex items-center gap-1 text-[11px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full shrink-0">
                  <CheckCircle2 className="w-3 h-3" />
                  已连接
                </span>
              ) : (
                <span className="text-[11px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full shrink-0">
                  可接入
                </span>
              )}
            </div>
            {item.lastSync && (
              <p className="text-[11px] text-slate-400 mb-3 flex items-center gap-1">
                <RefreshCw className="w-3 h-3" />
                最近同步：{item.lastSync}
              </p>
            )}
            <div className="flex gap-2">
              {item.status === 'connected' ? (
                <>
                  <button className="flex items-center gap-1 px-3 py-1.5 text-[12px] text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50">
                    <Settings className="w-3 h-3" />
                    配置
                  </button>
                  <button className="flex items-center gap-1 px-3 py-1.5 text-[12px] text-brand-600 border border-brand-200 rounded-lg hover:bg-brand-50">
                    <RefreshCw className="w-3 h-3" />
                    立即同步
                  </button>
                </>
              ) : (
                <button className="flex items-center gap-1 px-3 py-1.5 text-[12px] text-white bg-brand-500 rounded-lg hover:bg-brand-600">
                  <ExternalLink className="w-3 h-3" />
                  接入系统
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200/80 p-5">
        <h3 className="text-[14px] font-semibold text-slate-800 mb-3">API 开放接口</h3>
        <div className="bg-slate-900 rounded-lg p-4 font-mono text-[12px] text-emerald-400 leading-relaxed">
          <p className="text-slate-500"># 合同预审查 API 示例</p>
          <p className="mt-2">
            <span className="text-blue-400">POST</span> /api/v1/contracts/review
          </p>
          <p className="text-slate-400 mt-2">{'{'}</p>
          <p className="pl-4">"file_url": "https://oa.example.com/contracts/xxx.docx",</p>
          <p className="pl-4">"callback_url": "https://oa.example.com/api/review-callback",</p>
          <p className="pl-4">"review_level": "full"</p>
          <p className="text-slate-400">{'}'}</p>
        </div>
        <p className="text-[12px] text-slate-400 mt-3">
          支持 Webhook 回调，审查完成后自动将结构化结果推送至业务系统。
        </p>
      </div>
    </div>
  )
}

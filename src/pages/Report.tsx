import { Link } from 'react-router-dom'
import {
  Download,
  Printer,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Clock,
  Shield,
} from 'lucide-react'
import WorkflowTracker from '../components/WorkflowTracker'
import { risks, extractedElements, complianceChecks } from '../data/mockData'

export default function Report() {
  const highRisks = risks.filter((r) => r.level === 'high')
  const medRisks = risks.filter((r) => r.level === 'medium')
  const lowRisks = risks.filter((r) => r.level === 'low')
  const complianceIssues = complianceChecks.reduce((sum, c) => sum + c.issues, 0)

  return (
    <div className="p-6 max-w-4xl mx-auto animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 text-[12px] text-slate-400">
          <Link to="/contracts" className="hover:text-brand-600">合同管理</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/review/CT-2026-0412" className="hover:text-brand-600">智能审查</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-600">审查报告</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 text-[13px] text-slate-600 border border-slate-200 rounded-lg hover:bg-white">
            <Printer className="w-3.5 h-3.5" />
            打印
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 text-[13px] text-white bg-brand-500 rounded-lg hover:bg-brand-600">
            <Download className="w-3.5 h-3.5" />
            导出 PDF
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-brand-600 to-brand-500 px-8 py-6 text-white">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-brand-200 text-[12px]">商业合同预审查报告</p>
              <h1 className="text-xl font-bold mt-1">软件开发服务合同</h1>
              <p className="text-brand-100 text-[13px] mt-2">合同编号：CT-2026-0412</p>
            </div>
            <div className="text-right text-[12px] text-brand-100">
              <p>报告生成时间：2026-07-02 10:30</p>
              <p className="mt-0.5">审查引擎：智审通 LLM v3.2</p>
            </div>
          </div>
        </div>

        <div className="px-8 py-5 border-b border-slate-100">
          <WorkflowTracker current="feedback" />
        </div>

        <div className="px-8 py-6 border-b border-slate-100">
          <h2 className="text-[14px] font-semibold text-slate-800 mb-4">一、合同基本信息</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              ['合同名称', '软件开发服务合同'],
              ['合同类型', '技术服务合同'],
              ['甲方', '江苏微启星科技有限公司'],
              ['乙方', '南京云智科技有限公司'],
              ['标的金额', '¥ 2,800,000.00（含税）'],
              ['履约期限', '180个自然日'],
              ['提交人', '张明（法务部）'],
              ['审查时长', '18分钟'],
            ].map(([label, value]) => (
              <div key={label} className="flex text-[13px]">
                <span className="text-slate-400 w-24 shrink-0">{label}</span>
                <span className="text-slate-700 font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="px-8 py-6 border-b border-slate-100">
          <h2 className="text-[14px] font-semibold text-slate-800 mb-4">二、审查结论摘要</h2>
          <div className="grid grid-cols-4 gap-3 mb-5">
            <div className="bg-red-50 border border-red-100 rounded-lg p-4 text-center">
              <AlertTriangle className="w-5 h-5 text-red-500 mx-auto mb-1" />
              <div className="text-2xl font-bold text-red-600">{highRisks.length}</div>
              <div className="text-[12px] text-red-500">高风险项</div>
            </div>
            <div className="bg-amber-50 border border-amber-100 rounded-lg p-4 text-center">
              <AlertTriangle className="w-5 h-5 text-amber-500 mx-auto mb-1" />
              <div className="text-2xl font-bold text-amber-600">{medRisks.length}</div>
              <div className="text-[12px] text-amber-500">中风险项</div>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-4 text-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
              <div className="text-2xl font-bold text-emerald-600">{lowRisks.length}</div>
              <div className="text-[12px] text-emerald-500">低风险项</div>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-center">
              <Shield className="w-5 h-5 text-blue-500 mx-auto mb-1" />
              <div className="text-2xl font-bold text-blue-600">{complianceIssues}</div>
              <div className="text-[12px] text-blue-500">合规待关注</div>
            </div>
          </div>
          <div className="bg-amber-50 border border-amber-100 rounded-lg p-4">
            <p className="text-[13px] text-amber-800 leading-relaxed">
              <strong>综合评估：</strong>
              本合同存在 {highRisks.length} 项高风险条款，主要集中在违约责任部分（违约金比例失衡、赔偿范围过宽）。
              建议在签署前重点修订第四条违约责任条款，并明确验收标准和付款条件。预计修订后可降低 80% 的潜在法律风险。
            </p>
          </div>
        </div>

        <div className="px-8 py-6 border-b border-slate-100">
          <h2 className="text-[14px] font-semibold text-slate-800 mb-4">三、核心要素提取</h2>
          <table className="w-full text-[13px]">
            <thead>
              <tr className="text-slate-400 border-b border-slate-100">
                <th className="text-left py-2 font-medium">要素</th>
                <th className="text-left py-2 font-medium">提取结果</th>
                <th className="text-right py-2 font-medium">置信度</th>
              </tr>
            </thead>
            <tbody>
              {extractedElements.map((el) => (
                <tr key={el.label} className="border-b border-slate-50">
                  <td className="py-2.5 text-slate-500">{el.label}</td>
                  <td className="py-2.5 text-slate-800 font-medium">{el.value}</td>
                  <td className="py-2.5 text-right text-emerald-600">{el.confidence}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-8 py-6 border-b border-slate-100">
          <h2 className="text-[14px] font-semibold text-slate-800 mb-4">四、风险明细与修改建议</h2>
          <div className="space-y-4">
            {risks.map((risk, idx) => (
              <div key={risk.id} className="border border-slate-100 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[12px] text-slate-400">#{idx + 1}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                      risk.level === 'high'
                        ? 'bg-red-50 text-red-600'
                        : risk.level === 'medium'
                          ? 'bg-amber-50 text-amber-600'
                          : 'bg-emerald-50 text-emerald-600'
                    }`}
                  >
                    {risk.level === 'high' ? '高风险' : risk.level === 'medium' ? '中风险' : '低风险'}
                  </span>
                  <span className="text-[12px] text-slate-500">{risk.clause} · {risk.category}</span>
                </div>
                <p className="text-[13px] text-slate-700 leading-relaxed">{risk.description}</p>
                <div className="mt-2 pl-3 border-l-2 border-brand-300">
                  <p className="text-[12px] text-brand-700">
                    <strong>建议：</strong>{risk.suggestion}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">依据：{risk.lawRef}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-8 py-6 border-b border-slate-100">
          <h2 className="text-[14px] font-semibold text-slate-800 mb-4">五、合规校验结果</h2>
          <div className="space-y-2">
            {complianceChecks.map((check) => (
              <div key={check.law} className="flex items-center justify-between py-2 border-b border-slate-50">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-slate-400" />
                  <span className="text-[13px] text-slate-700">{check.law}</span>
                </div>
                {check.status === 'pass' ? (
                  <span className="text-[12px] text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> 合规
                  </span>
                ) : (
                  <span className="text-[12px] text-amber-600">{check.issues} 项待关注</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="px-8 py-6 bg-slate-50">
          <div className="flex items-center justify-between text-[12px] text-slate-400">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                人工审查预估：4小时 → AI审查：18分钟
              </span>
              <span>效率提升 92%</span>
            </div>
            <span>江苏微启星科技有限公司 · 智审通</span>
          </div>
        </div>
      </div>
    </div>
  )
}

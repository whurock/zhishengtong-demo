import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Download,
  Share2,
  Sparkles,
  BookOpen,
  Shield,
  FileBarChart,
} from 'lucide-react'
import WorkflowTracker from '../components/WorkflowTracker'
import {
  contractParagraphs,
  risks,
  extractedElements,
  complianceChecks,
  type RiskLevel,
} from '../data/mockData'

const riskLevelConfig: Record<RiskLevel, { label: string; color: string; bg: string; border: string }> = {
  high: { label: '高风险', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' },
  medium: { label: '中风险', color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200' },
  low: { label: '低风险', color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200' },
}

const highlightClass: Record<RiskLevel, string> = {
  high: 'highlight-risk-high',
  medium: 'highlight-risk-medium',
  low: 'highlight-risk-low',
}

type Tab = 'risks' | 'elements' | 'compliance'

export default function ReviewWorkspace() {
  const [activeTab, setActiveTab] = useState<Tab>('risks')
  const [selectedRisk, setSelectedRisk] = useState<string | null>('r1')
  const [riskFilter, setRiskFilter] = useState<RiskLevel | 'all'>('all')
  const docRef = useRef<HTMLDivElement>(null)

  const filteredRisks = riskFilter === 'all' ? risks : risks.filter((r) => r.level === riskFilter)
  const selected = risks.find((r) => r.id === selectedRisk)

  useEffect(() => {
    if (selectedRisk && docRef.current) {
      const el = docRef.current.querySelector(`[data-paragraph="${selected?.paragraphId}"]`)
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [selectedRisk, selected?.paragraphId])

  const highCount = risks.filter((r) => r.level === 'high').length
  const medCount = risks.filter((r) => r.level === 'medium').length
  const lowCount = risks.filter((r) => r.level === 'low').length

  return (
    <div className="flex flex-col h-full animate-fade-in">
      <div className="px-6 py-4 bg-white border-b border-slate-200/80">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 text-[12px] text-slate-400 mb-1">
              <Link to="/contracts" className="hover:text-brand-600">合同管理</Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-slate-600">CT-2026-0412</span>
            </div>
            <h2 className="text-[16px] font-semibold text-slate-800">软件开发服务合同</h2>
            <p className="text-[12px] text-slate-500 mt-0.5">
              南京云智科技有限公司 · ¥2,800,000 · Word格式 · 审查耗时 18分钟
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 px-3 py-2 text-[13px] text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50">
              <Share2 className="w-3.5 h-3.5" />
              分享
            </button>
            <Link
              to="/report/CT-2026-0412"
              className="flex items-center gap-1.5 px-3 py-2 text-[13px] text-white bg-brand-500 rounded-lg hover:bg-brand-600"
            >
              <FileBarChart className="w-3.5 h-3.5" />
              生成报告
            </Link>
            <button className="flex items-center gap-1.5 px-3 py-2 text-[13px] text-white bg-emerald-500 rounded-lg hover:bg-emerald-600">
              <Download className="w-3.5 h-3.5" />
              导出
            </button>
          </div>
        </div>
        <WorkflowTracker current="feedback" compact />
      </div>

      <div className="flex items-center gap-3 px-6 py-3 bg-slate-50 border-b border-slate-200/60">
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 border border-red-100 rounded-lg">
          <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
          <span className="text-[12px] text-red-700 font-medium">{highCount} 项高风险</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border border-amber-100 rounded-lg">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
          <span className="text-[12px] text-amber-700 font-medium">{medCount} 项中风险</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-lg">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          <span className="text-[12px] text-emerald-700 font-medium">{lowCount} 项低风险</span>
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-1.5 text-[12px] text-brand-600">
          <Sparkles className="w-3.5 h-3.5 animate-pulse-soft" />
          AI 已完成语义级合规校验
        </div>
      </div>

      <div className="flex flex-1 min-h-0">
        <div className="w-[48%] border-r border-slate-200/80 flex flex-col bg-white">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
            <span className="text-[13px] font-medium text-slate-700">合同原文</span>
            <span className="text-[11px] text-slate-400">软件开发服务合同.docx · 8页</span>
          </div>
          <div ref={docRef} className="flex-1 overflow-auto px-8 py-6">
            <div className="max-w-lg mx-auto">
              <h3 className="text-center text-lg font-bold text-slate-800 mb-6">软件开发服务合同</h3>
              {contractParagraphs.map((p) => {
                const isSelected = selected?.paragraphId === p.id
                const riskForPara = risks.find((r) => r.paragraphId === p.id)
                return (
                  <p
                    key={p.id}
                    data-paragraph={p.id}
                    onClick={() => riskForPara && setSelectedRisk(riskForPara.id)}
                    className={`text-[13px] leading-[1.9] text-slate-700 mb-2 ${
                      p.risk ? highlightClass[p.risk] : ''
                    } ${isSelected ? 'highlight-active' : ''}`}
                  >
                    {p.text}
                  </p>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col bg-slate-50/50">
          <div className="flex border-b border-slate-200/80 bg-white">
            {([
              { key: 'risks' as Tab, label: '风险分析', icon: AlertTriangle },
              { key: 'elements' as Tab, label: '要素提取', icon: BookOpen },
              { key: 'compliance' as Tab, label: '合规校验', icon: Shield },
            ]).map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex items-center gap-1.5 px-5 py-3 text-[13px] border-b-2 transition-colors ${
                  activeTab === key
                    ? 'border-brand-500 text-brand-600 font-medium'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-auto">
            {activeTab === 'risks' && (
              <div className="flex h-full">
                <div className="w-[45%] border-r border-slate-200/60 overflow-auto">
                  <div className="p-3 flex gap-1.5 border-b border-slate-100 bg-white sticky top-0 z-10">
                    {(['all', 'high', 'medium', 'low'] as const).map((f) => (
                      <button
                        key={f}
                        onClick={() => setRiskFilter(f)}
                        className={`px-2.5 py-1 rounded-md text-[11px] transition-colors ${
                          riskFilter === f
                            ? 'bg-brand-50 text-brand-600 font-medium'
                            : 'text-slate-500 hover:bg-slate-100'
                        }`}
                      >
                        {f === 'all' ? `全部(${risks.length})` : riskLevelConfig[f].label}
                      </button>
                    ))}
                  </div>
                  <div className="p-2 space-y-1.5">
                    {filteredRisks.map((risk) => {
                      const cfg = riskLevelConfig[risk.level]
                      return (
                        <button
                          key={risk.id}
                          onClick={() => setSelectedRisk(risk.id)}
                          className={`w-full text-left p-3 rounded-lg border transition-all ${
                            selectedRisk === risk.id
                              ? `${cfg.bg} ${cfg.border} ring-1 ring-brand-200`
                              : 'bg-white border-slate-100 hover:border-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${cfg.bg} ${cfg.color}`}>
                              {cfg.label}
                            </span>
                            <span className="text-[11px] text-slate-400">{risk.clause}</span>
                          </div>
                          <p className="text-[12px] text-slate-700 font-medium">{risk.category}</p>
                          <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{risk.description}</p>
                        </button>
                      )
                    })}
                  </div>
                </div>
                <div className="flex-1 overflow-auto p-4">
                  {selected ? (
                    <div className="space-y-4 animate-fade-in">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`text-[11px] px-2 py-0.5 rounded font-medium ${riskLevelConfig[selected.level].bg} ${riskLevelConfig[selected.level].color}`}>
                            {riskLevelConfig[selected.level].label}
                          </span>
                          <span className="text-[12px] text-slate-400">{selected.category} · {selected.clause}</span>
                        </div>
                        <h4 className="text-[14px] font-semibold text-slate-800">风险描述</h4>
                        <p className="text-[13px] text-slate-600 mt-1.5 leading-relaxed">{selected.description}</p>
                      </div>
                      <div className="bg-brand-50 border border-brand-100 rounded-lg p-4">
                        <h4 className="text-[13px] font-semibold text-brand-800 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          AI 修改建议
                        </h4>
                        <p className="text-[13px] text-brand-700 mt-2 leading-relaxed">{selected.suggestion}</p>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-4">
                        <h4 className="text-[12px] font-medium text-slate-500 mb-2">法律依据</h4>
                        <p className="text-[13px] text-slate-700">{selected.lawRef}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="flex-1 py-2 text-[12px] font-medium text-white bg-brand-500 rounded-lg hover:bg-brand-600">
                          采纳建议
                        </button>
                        <button className="flex-1 py-2 text-[12px] font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50">
                          忽略
                        </button>
                        <button className="flex-1 py-2 text-[12px] font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50">
                          添加批注
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full text-[13px] text-slate-400">
                      选择左侧风险项查看详情
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'elements' && (
              <div className="p-5 space-y-3">
                <p className="text-[12px] text-slate-500 mb-4">
                  大语言模型已从合同中自动提取以下核心要素，置信度基于语义理解评估。
                </p>
                {extractedElements.map((el) => (
                  <div key={el.label} className="bg-white rounded-lg border border-slate-100 p-4 flex items-center justify-between">
                    <div>
                      <p className="text-[12px] text-slate-400">{el.label}</p>
                      <p className="text-[14px] font-medium text-slate-800 mt-0.5">{el.value}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-[13px] font-semibold text-emerald-600">{el.confidence}%</div>
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full mt-1">
                        <div
                          className="h-full bg-emerald-400 rounded-full"
                          style={{ width: `${el.confidence}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'compliance' && (
              <div className="p-5 space-y-3">
                <p className="text-[12px] text-slate-500 mb-4">
                  系统自动对照《民法典》《公司法》及相关行业规范进行语义级合规校验。
                </p>
                {complianceChecks.map((check) => (
                  <div key={check.law} className="bg-white rounded-lg border border-slate-100 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-brand-500" />
                        <span className="text-[14px] font-medium text-slate-800">{check.law}</span>
                      </div>
                      {check.status === 'pass' ? (
                        <span className="flex items-center gap-1 text-[12px] text-emerald-600">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          通过
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-[12px] text-amber-600">
                          <XCircle className="w-3.5 h-3.5" />
                          {check.issues} 项待关注
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {check.articles.map((a) => (
                        <span key={a} className="text-[11px] px-2 py-0.5 bg-slate-50 text-slate-500 rounded">
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Upload,
  FileText,
  Filter,
  MoreHorizontal,
  Search,
  File,
  Image,
} from 'lucide-react'
import { contracts, statusLabels, statusColors } from '../data/mockData'

const fileIcons = { PDF: FileText, Word: File, 扫描件: Image }

export default function Contracts() {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? contracts : contracts.filter((c) => c.status === filter)

  return (
    <div className="p-6 space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[13px] text-slate-500">共 {contracts.length} 份合同 · 支持 PDF、Word、扫描件批量导入</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-lg text-[13px] font-medium transition-colors">
          <Upload className="w-4 h-4" />
          批量上传合同
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200/80 p-4">
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="搜索合同名称、编号、相对方..."
              className="w-full h-9 pl-9 pr-3 text-[13px] bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-brand-400"
            />
          </div>
          <div className="flex items-center gap-1 bg-slate-50 rounded-lg p-0.5">
            {[
              { key: 'all', label: '全部' },
              { key: 'submitted', label: '已提交' },
              { key: 'reviewing', label: '审查中' },
              { key: 'feedback', label: '待反馈' },
              { key: 'completed', label: '已完成' },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-3 py-1.5 rounded-md text-[12px] transition-colors ${
                  filter === f.key
                    ? 'bg-white text-brand-600 font-medium shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-1.5 px-3 py-2 text-[13px] text-slate-500 border border-slate-200 rounded-lg hover:bg-slate-50">
            <Filter className="w-3.5 h-3.5" />
            筛选
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200/80 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="text-[12px] text-slate-400 bg-slate-50/50 border-b border-slate-100">
              <th className="text-left font-medium px-5 py-3">合同信息</th>
              <th className="text-left font-medium px-3 py-3">类型</th>
              <th className="text-left font-medium px-3 py-3">相对方</th>
              <th className="text-left font-medium px-3 py-3">标的金额</th>
              <th className="text-left font-medium px-3 py-3">格式</th>
              <th className="text-left font-medium px-3 py-3">提交人</th>
              <th className="text-left font-medium px-3 py-3">状态</th>
              <th className="text-left font-medium px-3 py-3">风险项</th>
              <th className="text-right font-medium px-5 py-3">操作</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => {
              const FileIcon = fileIcons[c.fileType]
              const totalRisks = c.riskCount.high + c.riskCount.medium + c.riskCount.low
              return (
                <tr key={c.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-[13px] font-medium text-slate-800">{c.name}</div>
                        <div className="text-[11px] text-slate-400 font-mono mt-0.5">{c.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-4 text-[13px] text-slate-600">{c.type}</td>
                  <td className="px-3 py-4 text-[13px] text-slate-600 max-w-[160px] truncate">{c.counterparty}</td>
                  <td className="px-3 py-4 text-[13px] text-slate-600 font-medium">{c.amount}</td>
                  <td className="px-3 py-4">
                    <span className="flex items-center gap-1 text-[12px] text-slate-500">
                      <FileIcon className="w-3.5 h-3.5" />
                      {c.fileType}
                    </span>
                  </td>
                  <td className="px-3 py-4 text-[13px] text-slate-600">{c.submitter}</td>
                  <td className="px-3 py-4">
                    <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${statusColors[c.status]}`}>
                      {statusLabels[c.status]}
                    </span>
                  </td>
                  <td className="px-3 py-4">
                    {totalRisks > 0 ? (
                      <div className="flex items-center gap-1">
                        {c.riskCount.high > 0 && (
                          <span className="text-[11px] px-1.5 py-0.5 rounded bg-red-50 text-red-600 font-medium">
                            {c.riskCount.high}
                          </span>
                        )}
                        {c.riskCount.medium > 0 && (
                          <span className="text-[11px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-600 font-medium">
                            {c.riskCount.medium}
                          </span>
                        )}
                        {c.riskCount.low > 0 && (
                          <span className="text-[11px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-600 font-medium">
                            {c.riskCount.low}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-[12px] text-slate-300">
                        {c.status === 'reviewing' ? '分析中...' : '—'}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/review/${c.id}`}
                        className="text-[12px] text-brand-600 hover:text-brand-700 font-medium px-2 py-1 rounded hover:bg-brand-50"
                      >
                        审查
                      </Link>
                      <button className="p-1 text-slate-400 hover:text-slate-600">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center bg-white/50">
        <Upload className="w-8 h-8 text-slate-300 mx-auto mb-3" />
        <p className="text-[14px] text-slate-600 font-medium">拖拽文件到此处上传</p>
        <p className="text-[12px] text-slate-400 mt-1">支持 PDF、Word（.doc/.docx）、扫描件（OCR识别），单次最多50份</p>
      </div>
    </div>
  )
}

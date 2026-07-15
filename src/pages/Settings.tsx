import { useState } from 'react'
import { Save, Brain, Shield, Bell, Users } from 'lucide-react'

const tabs = [
  { key: 'model', label: '模型配置', icon: Brain },
  { key: 'rules', label: '审查规则', icon: Shield },
  { key: 'notify', label: '通知设置', icon: Bell },
  { key: 'team', label: '团队管理', icon: Users },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('model')

  return (
    <div className="p-6 animate-fade-in">
      <div className="flex gap-6">
        <div className="w-48 shrink-0">
          <nav className="space-y-0.5">
            {tabs.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] transition-colors ${
                  activeTab === key
                    ? 'bg-brand-50 text-brand-600 font-medium'
                    : 'text-slate-500 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex-1 bg-white rounded-xl border border-slate-200/80 p-6">
          {activeTab === 'model' && (
            <div className="space-y-5">
              <h3 className="text-[15px] font-semibold text-slate-800">大语言模型配置</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-[13px] text-slate-600 block mb-1.5">审查模型</label>
                  <select className="w-full h-9 px-3 text-[13px] border border-slate-200 rounded-lg bg-white outline-none focus:border-brand-400">
                    <option>智审通 Legal LLM v3.2（推荐）</option>
                    <option>智审通 Legal LLM v3.0</option>
                    <option>通用大模型 + 法律微调</option>
                  </select>
                </div>
                <div>
                  <label className="text-[13px] text-slate-600 block mb-1.5">审查深度</label>
                  <div className="flex gap-2">
                    {['快速审查', '标准审查', '深度审查'].map((level, i) => (
                      <button
                        key={level}
                        className={`px-4 py-2 rounded-lg text-[13px] border transition-colors ${
                          i === 1
                            ? 'border-brand-500 bg-brand-50 text-brand-600 font-medium'
                            : 'border-slate-200 text-slate-500 hover:border-slate-300'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-[13px] text-slate-600 block mb-1.5">适用法律库</label>
                  <div className="space-y-2">
                    {['《中华人民共和国民法典》', '《中华人民共和国公司法》', '《增值税暂行条例》', '行业规范与示范文本'].map((law) => (
                      <label key={law} className="flex items-center gap-2 text-[13px] text-slate-700">
                        <input type="checkbox" defaultChecked className="rounded border-slate-300 text-brand-500" />
                        {law}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rules' && (
            <div className="space-y-5">
              <h3 className="text-[15px] font-semibold text-slate-800">自定义审查规则</h3>
              <div className="space-y-3">
                {[
                  { name: '违约金上限检查', desc: '违约金不超过合同总金额30%', enabled: true },
                  { name: '管辖法院合理性', desc: '检查管辖约定是否对己方明显不利', enabled: true },
                  { name: '知识产权归属', desc: '委托开发成果知识产权应归委托方', enabled: true },
                  { name: '保密期限检查', desc: '核心技术信息保密期限不少于5年', enabled: false },
                  { name: '付款节点校验', desc: '预付款比例不超过合同总额50%', enabled: true },
                ].map((rule) => (
                  <div key={rule.name} className="flex items-center justify-between py-3 border-b border-slate-50">
                    <div>
                      <p className="text-[13px] font-medium text-slate-700">{rule.name}</p>
                      <p className="text-[12px] text-slate-400 mt-0.5">{rule.desc}</p>
                    </div>
                    <div
                      className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${
                        rule.enabled ? 'bg-brand-500' : 'bg-slate-200'
                      }`}
                    >
                      <div
                        className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform ${
                          rule.enabled ? 'translate-x-5' : 'translate-x-0.5'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notify' && (
            <div className="space-y-5">
              <h3 className="text-[15px] font-semibold text-slate-800">通知与提醒</h3>
              {[
                { label: '高风险条款即时通知', desc: '发现高风险条款时通过钉钉/企微推送', on: true },
                { label: '审查完成通知', desc: '合同预审查完成后通知提交人', on: true },
                { label: '每日审查摘要', desc: '每日发送审查统计摘要至法务负责人', on: false },
                { label: '超期未修订提醒', desc: '反馈后7天未修订的合同自动提醒', on: true },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-3 border-b border-slate-50">
                  <div>
                    <p className="text-[13px] font-medium text-slate-700">{item.label}</p>
                    <p className="text-[12px] text-slate-400 mt-0.5">{item.desc}</p>
                  </div>
                  <div className={`w-10 h-5 rounded-full relative cursor-pointer ${item.on ? 'bg-brand-500' : 'bg-slate-200'}`}>
                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full ${item.on ? 'translate-x-5' : 'translate-x-0.5'}`} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'team' && (
            <div className="space-y-5">
              <h3 className="text-[15px] font-semibold text-slate-800">团队成员</h3>
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-100">
                    <th className="text-left py-2 font-medium">成员</th>
                    <th className="text-left py-2 font-medium">部门</th>
                    <th className="text-left py-2 font-medium">角色</th>
                    <th className="text-left py-2 font-medium">本月审查</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: '张法务', dept: '法务部', role: '管理员', count: 28 },
                    { name: '李华', dept: '商务部', role: '审查员', count: 15 },
                    { name: '王芳', dept: '采购部', role: '提交人', count: 8 },
                    { name: '陈伟', dept: '物流部', role: '提交人', count: 5 },
                  ].map((m) => (
                    <tr key={m.name} className="border-b border-slate-50">
                      <td className="py-3 font-medium text-slate-700">{m.name}</td>
                      <td className="py-3 text-slate-500">{m.dept}</td>
                      <td className="py-3">
                        <span className="text-[11px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded">{m.role}</span>
                      </td>
                      <td className="py-3 text-slate-500">{m.count} 份</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-100">
            <button className="flex items-center gap-1.5 px-4 py-2 text-[13px] text-white bg-brand-500 rounded-lg hover:bg-brand-600">
              <Save className="w-3.5 h-3.5" />
              保存设置
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

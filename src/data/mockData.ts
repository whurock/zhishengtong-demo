export type RiskLevel = 'high' | 'medium' | 'low'
export type WorkflowStatus = 'submitted' | 'reviewing' | 'feedback' | 'revision' | 'completed'

export interface RiskItem {
  id: string
  level: RiskLevel
  category: string
  clause: string
  description: string
  suggestion: string
  lawRef: string
  paragraphId: string
}

export interface ExtractedElement {
  label: string
  value: string
  confidence: number
}

export interface Contract {
  id: string
  name: string
  type: string
  counterparty: string
  amount: string
  status: WorkflowStatus
  riskCount: { high: number; medium: number; low: number }
  submitter: string
  submitDate: string
  reviewTime: string
  fileType: 'PDF' | 'Word' | '扫描件'
}

export const contracts: Contract[] = [
  {
    id: 'CT-2026-0412',
    name: '软件开发服务合同',
    type: '技术服务',
    counterparty: '南京云智科技有限公司',
    amount: '¥ 2,800,000',
    status: 'feedback',
    riskCount: { high: 3, medium: 5, low: 2 },
    submitter: '张明',
    submitDate: '2026-06-28',
    reviewTime: '18分钟',
    fileType: 'Word',
  },
  {
    id: 'CT-2026-0398',
    name: '设备采购框架协议',
    type: '采购合同',
    counterparty: '苏州精工机械制造有限公司',
    amount: '¥ 5,600,000',
    status: 'completed',
    riskCount: { high: 1, medium: 3, low: 4 },
    submitter: '李华',
    submitDate: '2026-06-25',
    reviewTime: '22分钟',
    fileType: 'PDF',
  },
  {
    id: 'CT-2026-0385',
    name: '品牌授权许可合同',
    type: '知识产权',
    counterparty: '上海品牌管理有限公司',
    amount: '¥ 1,200,000',
    status: 'reviewing',
    riskCount: { high: 0, medium: 0, low: 0 },
    submitter: '王芳',
    submitDate: '2026-07-01',
    reviewTime: '—',
    fileType: '扫描件',
  },
  {
    id: 'CT-2026-0371',
    name: '物流运输服务合同',
    type: '服务合同',
    counterparty: '南通顺达物流有限公司',
    amount: '¥ 980,000',
    status: 'submitted',
    riskCount: { high: 0, medium: 0, low: 0 },
    submitter: '陈伟',
    submitDate: '2026-07-02',
    reviewTime: '—',
    fileType: 'PDF',
  },
  {
    id: 'CT-2026-0356',
    name: '厂房租赁合同',
    type: '租赁合同',
    counterparty: '如皋产业园管理有限公司',
    amount: '¥ 360,000/年',
    status: 'revision',
    riskCount: { high: 2, medium: 4, low: 1 },
    submitter: '刘洋',
    submitDate: '2026-06-20',
    reviewTime: '15分钟',
    fileType: 'Word',
  },
]

export const contractParagraphs = [
  { id: 'p1', text: '甲方：江苏微启星科技有限公司', risk: null as RiskLevel | null },
  { id: 'p2', text: '乙方：南京云智科技有限公司', risk: null },
  { id: 'p3', text: '鉴于甲方拟委托乙方开发"企业级合同智能审查系统"（以下简称"本项目"），双方经友好协商，就软件开发服务事宜达成如下协议：', risk: null },
  { id: 'p4', text: '第一条 项目内容与标的', risk: null },
  { id: 'p5', text: '1.1 乙方应按照附件《技术需求说明书》的要求，为甲方开发合同智能审查系统，包括但不限于合同要素提取、风险识别、合规校验、报告生成等功能模块。', risk: null },
  { id: 'p6', text: '1.2 本项目合同总金额为人民币贰佰捌拾万元整（¥2,800,000.00），含增值税。', risk: 'low' as RiskLevel },
  { id: 'p7', text: '第二条 履约期限', risk: null },
  { id: 'p8', text: '2.1 项目开发周期为自合同生效之日起180个自然日。', risk: null },
  { id: 'p9', text: '2.2 乙方应在2026年12月31日前完成全部交付物并通过甲方验收。', risk: 'medium' as RiskLevel },
  { id: 'p10', text: '第三条 付款方式', risk: null },
  { id: 'p11', text: '3.1 合同签订后5个工作日内，甲方支付合同总金额的50%作为预付款。', risk: null },
  { id: 'p12', text: '3.2 项目验收合格后，甲方在30日内支付剩余50%尾款。', risk: 'medium' as RiskLevel },
  { id: 'p13', text: '第四条 违约责任', risk: null },
  { id: 'p14', text: '4.1 乙方逾期交付的，每逾期一日应向甲方支付合同总金额千分之五的违约金。', risk: 'high' as RiskLevel },
  { id: 'p15', text: '4.2 甲方逾期付款的，每逾期一日应向乙方支付应付金额千分之一（0.1%）的违约金。', risk: 'high' as RiskLevel },
  { id: 'p16', text: '4.3 任何一方违约导致合同无法履行的，违约方应赔偿对方全部损失，包括但不限于直接损失、间接损失、律师费等。', risk: 'high' as RiskLevel },
  { id: 'p17', text: '第五条 知识产权', risk: null },
  { id: 'p18', text: '5.1 本项目开发的全部成果（包括但不限于源代码、文档、算法模型）的知识产权归甲方所有。', risk: null },
  { id: 'p19', text: '第六条 保密条款', risk: null },
  { id: 'p20', text: '6.1 双方对合作过程中知悉的对方商业秘密负有保密义务，保密期限为合同终止后3年。', risk: 'low' as RiskLevel },
  { id: 'p21', text: '第七条 争议解决', risk: null },
  { id: 'p22', text: '7.1 因本合同引起的或与本合同有关的任何争议，双方应友好协商解决。', risk: null },
  { id: 'p23', text: '7.2 协商不成的，任何一方均可向甲方所在地有管辖权的人民法院提起诉讼。', risk: 'medium' as RiskLevel },
  { id: 'p24', text: '第八条 其他', risk: null },
  { id: 'p25', text: '8.1 本合同自双方签字盖章之日起生效。', risk: null },
  { id: 'p26', text: '8.2 本合同一式肆份，甲乙双方各执贰份，具有同等法律效力。', risk: null },
]

export const risks: RiskItem[] = [
  {
    id: 'r1',
    level: 'high',
    category: '权责失衡',
    clause: '第四条 4.1',
    description: '乙方逾期违约金为日千分之五（0.5%），年化约182.5%，远超《民法典》第五百八十五条规定的合理范围，存在被法院调减的风险。',
    suggestion: '建议将乙方逾期违约金调整为日万分之三至万分之五，并设置违约金上限不超过合同总金额的20%。',
    lawRef: '《民法典》第585条',
    paragraphId: 'p14',
  },
  {
    id: 'r2',
    level: 'high',
    category: '权责失衡',
    clause: '第四条 4.2',
    description: '甲方逾期付款违约金（日0.1%）与乙方逾期交付违约金（日0.5%）比例悬殊，构成明显的权责失衡。',
    suggestion: '建议统一双方违约金计算标准，或明确说明差异的合理商业依据。',
    lawRef: '《民法典》第6条（公平原则）',
    paragraphId: 'p15',
  },
  {
    id: 'r3',
    level: 'high',
    category: '表述模糊',
    clause: '第四条 4.3',
    description: '"全部损失，包括但不限于间接损失"表述过于宽泛，可能导致赔偿范围不确定，引发争议。',
    suggestion: '建议明确赔偿范围限于直接损失，间接损失需有充分证据证明因果关系后方可主张。',
    lawRef: '《民法典》第584条',
    paragraphId: 'p16',
  },
  {
    id: 'r4',
    level: 'medium',
    category: '法律冲突',
    clause: '第二条 2.2',
    description: '交付截止日期（2026年12月31日）与开发周期（180日）可能存在冲突，若合同于7月生效则实际可用工期不足180日。',
    suggestion: '建议统一以"合同生效之日起180个自然日"为唯一履约期限标准，删除固定截止日期或增加顺延条款。',
    lawRef: '《民法典》第510条',
    paragraphId: 'p9',
  },
  {
    id: 'r5',
    level: 'medium',
    category: '表述模糊',
    clause: '第三条 3.2',
    description: '验收合格后30日内付款，但未明确验收标准、验收流程及异议期限，可能导致付款争议。',
    suggestion: '建议补充验收标准（引用附件）、验收流程（含整改期）及默认验收条款。',
    lawRef: '《民法典》第621条',
    paragraphId: 'p12',
  },
  {
    id: 'r6',
    level: 'medium',
    category: '法律冲突',
    clause: '第七条 7.2',
    description: '约定由甲方所在地法院管辖，但乙方位于南京市，可能增加乙方诉讼成本，需评估商业合理性。',
    suggestion: '可考虑约定合同签订地或项目履行地法院管辖，或采用仲裁方式解决争议。',
    lawRef: '《民事诉讼法》第35条',
    paragraphId: 'p23',
  },
  {
    id: 'r7',
    level: 'medium',
    category: '表述模糊',
    clause: '第六条 6.1',
    description: '保密期限约定为合同终止后3年，对于核心技术信息可能保护不足。',
    suggestion: '建议对核心技术信息约定永久保密义务，一般商业信息保密期可设为3-5年。',
    lawRef: '《反不正当竞争法》第9条',
    paragraphId: 'p20',
  },
  {
    id: 'r8',
    level: 'medium',
    category: '合规风险',
    clause: '第一条 1.2',
    description: '合同金额未明确是否含税及适用税率，可能影响发票开具和税务处理。',
    suggestion: '建议明确"含增值税，适用税率6%（技术服务）"，并约定发票类型和开具时间。',
    lawRef: '《增值税暂行条例》',
    paragraphId: 'p6',
  },
  {
    id: 'r9',
    level: 'low',
    category: '完善建议',
    clause: '第八条',
    description: '合同未约定不可抗力条款，在极端情况下可能影响合同履行。',
    suggestion: '建议增加不可抗力定义、通知义务及合同中止/解除的处理方式。',
    lawRef: '《民法典》第180条、第563条',
    paragraphId: 'p25',
  },
  {
    id: 'r10',
    level: 'low',
    category: '完善建议',
    clause: '第五条',
    description: '知识产权归属条款未区分背景知识产权与前景知识产权。',
    suggestion: '建议明确乙方既有技术和通用组件的知识产权仍归乙方所有。',
    lawRef: '《著作权法》第19条',
    paragraphId: 'p18',
  },
]

export const extractedElements: ExtractedElement[] = [
  { label: '标的金额', value: '¥ 2,800,000.00（含税）', confidence: 98 },
  { label: '履约期限', value: '180个自然日 / 2026-12-31前', confidence: 92 },
  { label: '付款方式', value: '签约付50% + 验收付50%', confidence: 96 },
  { label: '违约责任', value: '乙方日0.5% / 甲方日0.1%', confidence: 99 },
  { label: '争议解决', value: '甲方所在地人民法院', confidence: 97 },
  { label: '合同类型', value: '技术服务合同', confidence: 95 },
  { label: '签约主体', value: '江苏微启星科技 ↔ 南京云智科技', confidence: 99 },
  { label: '知识产权', value: '成果归甲方所有', confidence: 94 },
]

export const complianceChecks = [
  { law: '《民法典》', articles: ['第465条 合同效力', '第509条 全面履行', '第585条 违约金', '第584条 损害赔偿'], status: 'warning' as const, issues: 3 },
  { law: '《公司法》', articles: ['第3条 法人财产权', '第16条 关联交易'], status: 'pass' as const, issues: 0 },
  { law: '《增值税暂行条例》', articles: ['第2条 应税范围', '第8条 进项税额'], status: 'warning' as const, issues: 1 },
  { law: '《民事诉讼法》', articles: ['第35条 协议管辖'], status: 'warning' as const, issues: 1 },
  { law: '行业规范', articles: ['软件外包服务合同示范文本', '信息技术服务标准'], status: 'pass' as const, issues: 0 },
]

export const dashboardStats = {
  totalContracts: 127,
  monthlyReviewed: 34,
  avgReviewTime: '18分钟',
  riskIdentified: 127,
  laborSaved: '40%',
  efficiencyGain: '92%',
}

export const monthlyTrend = [
  { month: '1月', contracts: 18, risks: 42 },
  { month: '2月', contracts: 22, risks: 55 },
  { month: '3月', contracts: 25, risks: 61 },
  { month: '4月', contracts: 28, risks: 72 },
  { month: '5月', contracts: 31, risks: 85 },
  { month: '6月', contracts: 34, risks: 98 },
]

export const riskDistribution = [
  { name: '权责失衡', value: 38, color: '#ef4444' },
  { name: '表述模糊', value: 32, color: '#f59e0b' },
  { name: '法律冲突', value: 24, color: '#8b5cf6' },
  { name: '合规风险', value: 18, color: '#3b82f6' },
  { name: '完善建议', value: 15, color: '#22c55e' },
]

export const statusLabels: Record<WorkflowStatus, string> = {
  submitted: '已提交',
  reviewing: '审查中',
  feedback: '待反馈',
  revision: '修订中',
  completed: '已完成',
}

export const statusColors: Record<WorkflowStatus, string> = {
  submitted: 'bg-slate-100 text-slate-600',
  reviewing: 'bg-blue-100 text-blue-700',
  feedback: 'bg-amber-100 text-amber-700',
  revision: 'bg-purple-100 text-purple-700',
  completed: 'bg-emerald-100 text-emerald-700',
}

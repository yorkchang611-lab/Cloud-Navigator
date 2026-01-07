
import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { 
  Activity, Users, Briefcase, Bell, Search, 
  CheckCircle2, XCircle, ChevronRight, 
  ShieldCheck, ArrowUpRight, Filter, Receipt, 
  Download, Database, Server, LogOut, TrendingUp, Clock,
  ArrowLeft, Mail, Phone, ExternalLink, Layers, Building, ShieldAlert,
  MapPin, AlertCircle, Calendar, DollarSign, UserCheck, Plus, X, MessageSquare, Send
} from 'lucide-react';
import { TaskStatus, StatusMap } from '../types';

type Tab = 'DASHBOARD' | 'PROJECT_AUDIT' | 'EXPERT_POOL' | 'FINANCE';

interface CoordinatorViewProps {
  onLogout?: () => void;
}

const CoordinatorView: React.FC<CoordinatorViewProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<Tab>('DASHBOARD');
  const [selectedAuditId, setSelectedAuditId] = useState<string | null>(null);
  const [selectedExpertId, setSelectedExpertId] = useState<string | null>(null);
  
  // 弹窗状态
  const [showAddExpert, setShowAddExpert] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  // --- 模拟数据 ---
  const statsData = [
    { n: '1月', v: 450, b: 600 }, { n: '2月', v: 520, b: 600 }, { n: '3月', v: 480, b: 700 },
    { n: '4月', v: 610, b: 700 }, { n: '5月', v: 780, b: 800 },
  ];

  const [auditList, setAuditList] = useState([
    { id: 'PAC-X101', name: '2024心血管规范化巡讲', agency: '弘扬会务', expert: '钟鸣', amount: '¥ 3,500', date: '05-22', status: TaskStatus.COMPLIANCE_CHECK, riskScore: 12 },
    { id: 'PAC-X102', name: '基层医生慢病管理培训', agency: '智博医学', expert: '林海', amount: '¥ 5,000', date: '05-21', status: TaskStatus.COMPLIANCE_CHECK, riskScore: 45 },
    { id: 'PAC-X103', name: '数字化医疗趋势研讨', agency: '弘扬会务', expert: '余秋', amount: '¥ 4,200', date: '05-19', status: TaskStatus.COMPLIANCE_CHECK, riskScore: 82 },
  ]);

  const expertPool = [
    { id: 'EXP001', name: '钟鸣', hospital: '华山医院', title: '主任医师', status: '已认证', riskLevel: 'AAA' },
    { id: 'EXP002', name: '林海', hospital: '协和医院', title: '教授', status: '已认证', riskLevel: 'AA' },
  ];

  // --- 动作处理 ---
  const handleApprove = (id: string) => {
    alert(`项目 ${id} 已通过审计，系统已向专家发送签约通知，向执行方发送执行指令。`);
    setAuditList(prev => prev.filter(item => item.id !== id));
    setSelectedAuditId(null);
  };

  const handleReject = () => {
    if(!rejectReason) return alert('请输入驳回理由');
    alert(`项目已驳回至执行端。理由：${rejectReason}`);
    setShowRejectModal(false);
    setAuditList(prev => prev.filter(item => item.id !== selectedAuditId));
    setSelectedAuditId(null);
    setRejectReason('');
  };

  // --- 渲染模块 ---

  const renderDashboard = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { l: '年度统筹总预算', v: '¥ 4,500w', i: Layers, c: 'text-brand-light', sub: '执行率 68.2%' },
          { l: '全网合规立项', v: '1,256', i: Briefcase, c: 'text-indigo-500', sub: '+12.5% 较上月' },
          { l: '高风险预警项', v: '3', i: ShieldAlert, c: 'text-brand-rose', sub: '需立即介入' },
          { l: '待结算总批次', v: '12', i: Receipt, c: 'text-emerald-500', sub: '涉及 124w 资金' }
        ].map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden">
             <div className={`p-4 rounded-2xl bg-slate-50 ${item.c} group-hover:bg-brand-deep group-hover:text-white transition-colors w-fit mb-6`}><item.i size={24}/></div>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.l}</p>
             <p className="text-3xl font-black text-slate-800 mt-1">{item.v}</p>
             <p className="text-[10px] font-bold text-slate-300 mt-2 uppercase">{item.sub}</p>
             <div className="absolute -bottom-4 -right-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity"><item.i size={120}/></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
            <h3 className="text-lg font-black text-slate-800">各月预算执行趋势 (2024)</h3>
            <div className="h-80">
               <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={statsData}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00a6ce" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#00a6ce" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="n" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} tickFormatter={(v) => `¥${v}w`} />
                    <Tooltip contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)'}} />
                    <Area type="monotone" dataKey="v" stroke="#00a6ce" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" />
                  </AreaChart>
               </ResponsiveContainer>
            </div>
         </div>
         
         <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
            <h3 className="text-lg font-black text-slate-800">审批效能反馈</h3>
            <div className="space-y-4">
               {[
                 { l: '平均审批时长', v: '4.2 小时', c: 'text-emerald-500' },
                 { l: '驳回重报率', v: '12.5%', c: 'text-brand-rose' },
                 { l: '异常拦截数', v: '24 项', c: 'text-indigo-500' }
               ].map((item, i) => (
                 <div key={i} className="flex justify-between items-center p-5 bg-slate-50 rounded-2xl">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.l}</span>
                    <span className={`text-xs font-black ${item.c}`}>{item.v}</span>
                 </div>
               ))}
            </div>
            <div className="p-6 bg-brand-deep/5 rounded-3xl border border-brand-deep/10">
               <p className="text-[10px] font-bold text-brand-deep mb-2 uppercase tracking-widest">系统建议</p>
               <p className="text-xs text-slate-500 leading-relaxed font-medium">当前执行方“智博医学”提交资料的合规率偏低，建议加强对其项目经理的合规宣导。</p>
            </div>
         </div>
      </div>
    </div>
  );

  const renderProjectAudit = () => {
    if (selectedAuditId) return renderAuditDetail(selectedAuditId);
    return (
      <div className="space-y-8 animate-in slide-in-from-right">
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <h2 className="text-3xl font-black text-slate-800 tracking-tighter">立项合规初审</h2>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em]">Project Compliance Adjudication</p>
          </div>
          <div className="flex gap-4">
            <div className="relative w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18}/>
              <input type="text" placeholder="搜索项目、专家或执行方..." className="w-full bg-white border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-xs font-bold outline-none" />
            </div>
            <button className="p-4 bg-white text-slate-400 rounded-2xl border border-slate-100 shadow-sm hover:bg-slate-50"><Filter size={20}/></button>
          </div>
        </div>

        <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">项目信息</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">执行方/讲者</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">风险评估</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">金额</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {auditList.map((item) => (
                <tr key={item.id} onClick={() => setSelectedAuditId(item.id)} className="hover:bg-slate-50/50 transition-all cursor-pointer group">
                  <td className="px-8 py-7">
                    <div>
                      <p className="text-[10px] font-black text-slate-300 uppercase">{item.id}</p>
                      <h4 className="text-sm font-black text-slate-800 group-hover:text-brand-deep">{item.name}</h4>
                    </div>
                  </td>
                  <td className="px-8 py-7">
                    <div className="text-xs font-bold text-slate-600">{item.agency} <span className="text-slate-300 mx-1">|</span> {item.expert}</div>
                  </td>
                  <td className="px-8 py-7 text-center">
                    <span className={`text-[10px] font-black uppercase ${item.riskScore > 50 ? 'text-brand-rose' : 'text-emerald-500'}`}>
                      {item.riskScore > 50 ? 'High Risk' : 'Normal'} ({item.riskScore})
                    </span>
                  </td>
                  <td className="px-8 py-7 text-right text-sm font-black text-brand-deep">{item.amount}</td>
                  <td className="px-8 py-7 text-right"><ChevronRight size={18} className="text-slate-200 group-hover:text-brand-deep inline" /></td>
                </tr>
              ))}
              {auditList.length === 0 && (
                 <tr>
                    <td colSpan={5} className="p-20 text-center space-y-4">
                       <CheckCircle2 size={48} className="text-emerald-500 mx-auto" />
                       <p className="text-sm font-black text-slate-400">所有立项已处理完毕</p>
                    </td>
                 </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderAuditDetail = (id: string) => {
    const item = auditList.find(a => a.id === id);
    return (
      <div className="space-y-8 animate-in slide-in-from-right">
        <button onClick={() => setSelectedAuditId(null)} className="flex items-center gap-2 text-slate-400 font-black text-xs hover:text-brand-deep"><ArrowLeft size={16}/> 返回审批列表</button>
        <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-xl space-y-12">
           <div className="flex justify-between items-start">
              <div className="space-y-2">
                 <h2 className="text-3xl font-black text-slate-800 tracking-tighter">{item?.name}</h2>
                 <p className="text-sm font-bold text-slate-400">申报方：{item?.agency} · 拟邀讲者：{item?.expert} 医师</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 text-right">
                 <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">预估支出</p>
                 <p className="text-3xl font-black text-brand-deep">{item?.amount}</p>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 space-y-6">
                 <h3 className="text-lg font-black text-slate-800 flex items-center gap-2"><Database size={20} className="text-brand-light"/> 立项支撑材料</h3>
                 <div className="space-y-3">
                    {['会议通知公函', '拟邀专家学术履历', '服务商准入资质', '合规声明书 (已电签)'].map((doc, i) => (
                       <div key={i} className="flex justify-between items-center p-4 bg-white rounded-2xl border border-slate-50 group hover:border-brand-light cursor-pointer">
                          <span className="text-xs font-bold text-slate-600">{doc}</span>
                          <ExternalLink size={14} className="text-slate-200 group-hover:text-brand-light"/>
                       </div>
                    ))}
                 </div>
              </div>
              <div className="p-8 bg-brand-deep rounded-[2.5rem] text-white space-y-6 shadow-2xl">
                 <h3 className="text-lg font-black flex items-center gap-2"><ShieldAlert size={20} className="text-brand-light"/> 合规风险透视</h3>
                 <div className="space-y-4">
                    <div className="p-4 bg-white/10 rounded-2xl border border-white/10">
                       <p className="text-xs font-black">专家个税跳档风险</p>
                       <p className="text-[10px] opacity-60 mt-1">该专家本年度在本平台累计收入 ¥12,400，此笔发放后将保持在 20% 税率，无异常跳档。</p>
                    </div>
                    <div className="p-4 bg-white/10 rounded-2xl border border-white/10">
                       <p className="text-xs font-black">多点执业状态</p>
                       <p className="text-[10px] opacity-60 mt-1">系统已自动核实：该专家在“华山医院”的主执业状态正常，已备案本次外出会诊/学术活动。</p>
                    </div>
                 </div>
              </div>
           </div>

           <div className="flex gap-4 pt-8 border-t border-slate-100">
              <button className="flex-1 py-5 bg-brand-deep text-white rounded-[1.5rem] font-black shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2" onClick={() => handleApprove(id)}>
                 <CheckCircle2 size={20}/> 准予立项并通知
              </button>
              <button className="flex-1 py-5 bg-rose-50 text-brand-rose rounded-[1.5rem] font-black border border-rose-100 hover:bg-brand-rose hover:text-white transition-all flex items-center justify-center gap-2" onClick={() => setShowRejectModal(true)}>
                 <XCircle size={20}/> 驳回立项申请
              </button>
           </div>
        </div>
      </div>
    );
  };

  const renderExpertPool = () => (
    <div className="space-y-8 animate-in fade-in">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-slate-800 tracking-tighter">专家库准入管理</h2>
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em]">Medical Expert Repository</p>
        </div>
        <div className="flex gap-4">
           <div className="relative w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18}/>
              <input type="text" placeholder="搜索专家、职称、科室..." className="w-full bg-white border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-xs font-bold outline-none" />
           </div>
           <button className="bg-brand-deep text-white px-8 py-4 rounded-2xl text-xs font-black shadow-xl flex items-center gap-2 active:scale-95" onClick={() => setShowAddExpert(true)}>
              <Plus size={20}/> 邀请新专家入库
           </button>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
         <table className="w-full text-left">
            <thead className="bg-slate-50/50">
               <tr>
                 <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">专家姓名</th>
                 <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">执业机构</th>
                 <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">状态</th>
                 <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">操作</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
               {expertPool.map((exp, i) => (
                  <tr key={i} className="hover:bg-slate-50/30 transition-colors">
                     <td className="px-8 py-7">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-300"><Users size={20}/></div>
                           <div>
                              <h4 className="text-sm font-black text-slate-800">{exp.name}</h4>
                              <p className="text-[10px] text-slate-400 font-bold uppercase">{exp.title}</p>
                           </div>
                        </div>
                     </td>
                     <td className="px-8 py-7 text-xs font-bold text-slate-600">{exp.hospital}</td>
                     <td className="px-8 py-7 text-center">
                        <span className="px-3 py-1 bg-emerald-50 text-emerald-500 rounded-full text-[10px] font-black uppercase tracking-widest">{exp.status}</span>
                     </td>
                     <td className="px-8 py-7 text-right">
                        <button className="text-brand-light font-black text-xs hover:text-brand-deep transition-colors">查看全档案</button>
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50">
      <aside className="w-80 bg-brand-deep text-white flex flex-col h-full shadow-2xl relative z-50 shrink-0">
        <div className="p-10 flex flex-col items-center">
          <div className="w-20 h-20 bg-white p-4 rounded-[3rem] shadow-2xl mb-6 flex items-center justify-center">
            <ShieldCheck className="text-brand-deep w-12 h-12" strokeWidth={2.5} />
          </div>
          <h1 className="text-xl font-black tracking-tighter text-center leading-tight uppercase">Pilot Coordinator</h1>
        </div>

        <nav className="flex-1 px-6 space-y-2">
          {[
            { id: 'DASHBOARD', label: '统筹概览', icon: Activity },
            { id: 'PROJECT_AUDIT', label: '立项初审', icon: Briefcase },
            { id: 'EXPERT_POOL', label: '专家管理', icon: UserCheck },
            { id: 'FINANCE', label: '财务结算', icon: Receipt },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id as Tab);
                setSelectedAuditId(null);
                setSelectedExpertId(null);
              }}
              className={`w-full flex items-center gap-4 px-8 py-5 rounded-[1.5rem] text-sm font-black transition-all ${activeTab === item.id ? 'bg-white text-brand-deep shadow-2xl scale-[1.02]' : 'text-white/40 hover:bg-white/5 hover:text-white'}`}
            >
              <item.icon size={22} className={activeTab === item.id ? 'text-brand-deep' : ''} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-8"><button onClick={onLogout} className="w-full py-4 bg-brand-rose text-white rounded-[1.25rem] font-black text-sm shadow-xl flex items-center justify-center gap-2"><LogOut size={18} /> 安全退出</button></div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-24 bg-white border-b border-slate-100 flex items-center justify-between px-10 shrink-0 sticky top-0 z-40">
           <h2 className="text-xl font-black text-slate-800">
             {activeTab === 'DASHBOARD' && '全局统筹仪表盘'}
             {activeTab === 'PROJECT_AUDIT' && (selectedAuditId ? '合规立项详情审计' : '学术立项审批队列')}
             {activeTab === 'EXPERT_POOL' && '学术专家入库中心'}
             {activeTab === 'FINANCE' && '财务拨付监控'}
           </h2>
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-deep rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-lg">W</div>
           </div>
        </header>

        <main className="flex-1 overflow-y-auto p-12 custom-scrollbar">
           {activeTab === 'DASHBOARD' && renderDashboard()}
           {activeTab === 'PROJECT_AUDIT' && renderProjectAudit()}
           {activeTab === 'EXPERT_POOL' && renderExpertPool()}
           {activeTab === 'FINANCE' && <div className="p-20 text-center"><TrendingUp size={64} className="mx-auto text-slate-200 mb-4"/><p className="text-sm font-black text-slate-400">财务模块同步金税系统数据中...</p></div>}
        </main>
      </div>

      {/* 驳回弹窗 */}
      {showRejectModal && (
         <div className="fixed inset-0 z-[200] bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-8 animate-in fade-in">
            <div className="bg-white w-full max-w-lg rounded-[3rem] p-10 shadow-2xl space-y-6">
               <div className="flex justify-between items-center pb-4 border-b">
                  <h3 className="text-xl font-black text-brand-rose">驳回立项申请</h3>
                  <button onClick={() => setShowRejectModal(false)}><X size={20}/></button>
               </div>
               <div className="space-y-4">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">请输入驳回原因（执行方可见）</p>
                  <textarea 
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-6 text-sm font-medium focus:ring-2 ring-brand-rose outline-none min-h-[150px]"
                    placeholder="例如：材料不完整、专家履历不符、预算超标等..."
                  ></textarea>
                  <div className="flex gap-4">
                     <button className="flex-1 py-4 bg-slate-100 text-slate-400 rounded-2xl font-black" onClick={() => setShowRejectModal(false)}>取消</button>
                     <button className="flex-1 py-4 bg-brand-rose text-white rounded-2xl font-black shadow-xl" onClick={handleReject}>确认驳回</button>
                  </div>
               </div>
            </div>
         </div>
      )}

      {/* 邀请专家弹窗 */}
      {showAddExpert && (
         <div className="fixed inset-0 z-[200] bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-8 animate-in fade-in">
            <div className="bg-white w-full max-w-lg rounded-[3rem] p-10 shadow-2xl space-y-8">
               <div className="flex justify-between items-center">
                  <h3 className="text-xl font-black text-brand-deep">专家入库邀请</h3>
                  <button onClick={() => setShowAddExpert(false)}><X size={20}/></button>
               </div>
               <div className="space-y-6">
                  <div className="p-8 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-4">
                     <div className="w-32 h-32 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center"><Server size={48} className="text-brand-deep opacity-10"/></div>
                     <p className="text-xs font-black text-brand-deep">手机扫码邀请 (H5链接)</p>
                     <p className="text-[10px] text-slate-400 font-bold">专家扫码后自行补全实名信息与银行卡</p>
                  </div>
                  <div className="relative flex items-center justify-center"><div className="absolute w-full h-[1px] bg-slate-100"></div><span className="relative bg-white px-4 text-[10px] font-black text-slate-300 uppercase">OR 后台录入</span></div>
                  <div className="space-y-4">
                     <input type="text" placeholder="专家姓名" className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold outline-none" />
                     <input type="tel" placeholder="专家手机号" className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold outline-none" />
                     <button className="w-full py-5 bg-brand-deep text-white rounded-2xl font-black shadow-xl" onClick={() => {alert('邀请已发送'); setShowAddExpert(false);}}>立即发送邀请码</button>
                  </div>
               </div>
            </div>
         </div>
      )}
    </div>
  );
};

export default CoordinatorView;

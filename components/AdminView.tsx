
import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { 
  Activity, Users, Briefcase, Bell, Search, 
  CheckCircle2, XCircle, ChevronRight, 
  ShieldCheck, ArrowUpRight, Filter, Receipt, 
  Download, Database, Server, Cpu, LogOut, TrendingUp, Clock,
  ArrowLeft, Mail, Phone, MapPin, ExternalLink
} from 'lucide-react';
import { TaskStatus, StatusMap } from '../types';

type AdminTab = 'DASHBOARD' | 'USERS' | 'PROJECTS' | 'FINANCE' | 'SYSTEM';

interface AdminViewProps {
  onLogout?: () => void;
}

const AdminView: React.FC<AdminViewProps> = ({ onLogout }) => {
  const [activeAdminTab, setActiveAdminTab] = useState<AdminTab>('DASHBOARD');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  // --- 模拟数据 ---
  const revenueData = [
    { name: '1月', value: 450000 }, { name: '2月', value: 520000 }, { name: '3月', value: 480000 },
    { name: '4月', value: 610000 }, { name: '5月', value: 550000 }, { name: '6月', value: 670000 },
  ];

  const complianceStats = [
    { name: '已完成', value: 720, color: '#10b981' },
    { name: '核审中', value: 156, color: '#6366f1' },
    { name: '异常驳回', value: 24, color: '#e91e63' },
  ];

  const stats = [
    { label: '累计结算总额', value: '¥ 12,450,800', change: '+12.5%', icon: TrendingUp, color: 'text-brand-light' },
    { label: '库内专家总数', value: '3,842', change: '+5.2%', icon: Users, color: 'text-indigo-500' },
    { label: '待审计项目', value: '156', change: '-8', icon: Clock, color: 'text-brand-rose' },
    { label: '全网合规率', value: '98.4%', change: '+0.2%', icon: ShieldCheck, color: 'text-emerald-500' },
  ];

  const usersList = [
    { id: 'U001', name: '钟鸣', title: '心内科主任', hospital: '华山医院', status: '已认证', projects: 12, total: '¥ 42,000' },
    { id: 'U002', name: '林海', title: '教授', hospital: '协和医院', status: '已认证', projects: 8, total: '¥ 28,500' },
    { id: 'U003', name: '余秋', title: '副主任医师', hospital: '瑞金医院', status: '已认证', projects: 5, total: '¥ 12,800' },
  ];

  const projectsList = [
    { id: 'PAC-X01', doctor: '钟鸣', hospital: '华山医院', amount: '3,500', event: '2024年卒中防治研讨会', tags: ['电子签已固化', 'GPS水印合规'], date: '2024-05-12' },
    { id: 'PAC-X02', doctor: '林海', hospital: '协和医院', amount: '5,000', event: '数字化慢病管理专家会', tags: ['身份核验通过'], date: '2024-05-11' },
    { id: 'PAC-X03', doctor: '余秋', hospital: '瑞金医院', amount: '2,800', event: '心衰诊疗指南解读', tags: ['待签署'], date: '2024-05-10' },
  ];

  // --- 详情渲染 (二级页面模拟) ---
  const renderProjectDetail = (projectId: string) => {
    const proj = projectsList.find(p => p.id === projectId);
    if (!proj) return null;
    return (
      <div className="space-y-8 animate-in slide-in-from-right duration-300">
        <button onClick={() => setSelectedProjectId(null)} className="flex items-center gap-2 text-slate-400 hover:text-brand-deep font-black text-xs transition-colors">
          <ArrowLeft size={16} /> 返回列表
        </button>
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl space-y-10">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Project Archive</span>
              <h2 className="text-3xl font-black text-slate-800 tracking-tighter">{proj.event}</h2>
              <p className="text-slate-400 font-bold">{proj.id} · 创建于 {proj.date}</p>
            </div>
            <span className="px-6 py-2 bg-indigo-50 text-indigo-500 rounded-full text-xs font-black">核审进行中</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase mb-2">专家信息</p>
                <p className="text-lg font-black text-slate-800">{proj.doctor}</p>
                <p className="text-xs text-slate-500 font-bold">{proj.hospital}</p>
             </div>
             <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase mb-2">核定金额 (税前)</p>
                <p className="text-2xl font-black text-brand-deep">¥ {proj.amount}</p>
             </div>
             <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase mb-2">合规存证</p>
                <div className="flex gap-2">
                   <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center"><CheckCircle2 size={16}/></div>
                   <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center"><CheckCircle2 size={16}/></div>
                   <div className="w-8 h-8 bg-slate-200 text-slate-400 rounded-lg flex items-center justify-center"><Clock size={16}/></div>
                </div>
             </div>
          </div>

          <div className="space-y-4">
             <h3 className="font-black text-slate-800">证据链文档</h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[ '专家劳务协议 (哈希已锁定)', '会议签到表扫描件', '学术幻灯片存档', '现场照片证据 (GPS认证)' ].map((doc, idx) => (
                   <div key={idx} className="p-5 bg-white border border-slate-100 rounded-2xl flex justify-between items-center hover:bg-slate-50 transition-colors cursor-pointer group">
                      <span className="text-sm font-bold text-slate-600 group-hover:text-brand-deep">{doc}</span>
                      <Download size={18} className="text-slate-300" />
                   </div>
                ))}
             </div>
          </div>

          <div className="flex gap-4 pt-6 border-t border-slate-50">
             <button className="flex-1 py-5 bg-brand-deep text-white rounded-2xl font-black shadow-xl hover:scale-[1.02] transition-all">通过合规审计</button>
             <button className="flex-1 py-5 bg-rose-50 text-brand-rose rounded-2xl font-black border border-rose-100 hover:bg-brand-rose hover:text-white transition-all">驳回并要求补全</button>
          </div>
        </div>
      </div>
    );
  };

  const renderUserDetail = (userId: string) => {
    const user = usersList.find(u => u.id === userId);
    if (!user) return null;
    return (
      <div className="space-y-8 animate-in slide-in-from-right duration-300">
        <button onClick={() => setSelectedUserId(null)} className="flex items-center gap-2 text-slate-400 hover:text-brand-deep font-black text-xs transition-colors">
          <ArrowLeft size={16} /> 返回专家库
        </button>
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl space-y-10">
          <div className="flex items-center gap-8">
             <div className="w-32 h-32 bg-slate-100 rounded-[2.5rem] flex items-center justify-center text-slate-300 shadow-inner">
                <Users size={64} />
             </div>
             <div className="space-y-2">
                <div className="flex items-center gap-4">
                   <h2 className="text-3xl font-black text-slate-800 tracking-tighter">{user.name}</h2>
                   <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase">Verified PAC ID</span>
                </div>
                <p className="text-lg font-bold text-slate-500">{user.hospital} · {user.title}</p>
                <div className="flex gap-6 pt-2">
                   <span className="flex items-center gap-2 text-xs font-bold text-slate-400"><Phone size={14}/> 138****8888</span>
                   <span className="flex items-center gap-2 text-xs font-bold text-slate-400"><Mail size={14}/> user@pac-cloud.com</span>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
             <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase mb-1">年度累计课酬</p>
                <p className="text-2xl font-black text-brand-deep">{user.total}</p>
             </div>
             <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase mb-1">参与项目数</p>
                <p className="text-2xl font-black text-slate-800">{user.projects} 个</p>
             </div>
             <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase mb-1">合规评级</p>
                <p className="text-2xl font-black text-emerald-500">AAA</p>
             </div>
             <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase mb-1">电子签激活</p>
                <p className="text-2xl font-black text-indigo-500">已激活</p>
             </div>
          </div>

          <div className="space-y-4">
             <h3 className="font-black text-slate-800">历史项目记录</h3>
             <div className="space-y-3">
                {[ 
                  { name: '心血管健康峰会', role: '讲者', date: '2024-05', status: '已打款' },
                  { name: '基层医生规范化培训', role: '专家导师', date: '2024-04', status: '已完成' }
                ].map((p, i) => (
                  <div key={i} className="p-5 bg-white border border-slate-100 rounded-2xl flex justify-between items-center">
                    <div className="space-y-1">
                       <p className="text-sm font-black text-slate-800">{p.name}</p>
                       <p className="text-[10px] text-slate-400 font-bold uppercase">{p.role} · {p.date}</p>
                    </div>
                    <span className="text-xs font-black text-slate-400">{p.status}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    );
  }

  // --- 模块渲染 ---

  const renderDashboard = () => (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, i) => (
          <div key={i} className="bg-white p-7 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="flex justify-between items-start mb-6">
              <div className={`p-4 rounded-2xl bg-slate-50 ${item.color} group-hover:bg-brand-deep group-hover:text-white transition-colors`}>
                <item.icon size={24} />
              </div>
              <span className={`text-[10px] font-black px-2.5 py-1 rounded-full ${item.change.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-brand-rose'}`}>
                {item.change}
              </span>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
            <p className="text-3xl font-black text-slate-800 mt-1">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-lg font-black text-slate-800">全网学术资金流向</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Settlement Flow Analytics</p>
            </div>
            <div className="flex gap-2 bg-slate-50 p-1 rounded-xl">
               <button className="px-4 py-1.5 text-[10px] font-black rounded-lg bg-white shadow-sm text-brand-deep">月度</button>
               <button className="px-4 py-1.5 text-[10px] font-black rounded-lg text-slate-400 hover:text-slate-600">季度</button>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00a6ce" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#00a6ce" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} tickFormatter={(v) => `¥${v/10000}w`} />
                <Tooltip 
                   contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', padding: '15px'}}
                   labelStyle={{fontWeight: 900, marginBottom: '5px', color: '#003781'}}
                />
                <Area type="monotone" dataKey="value" stroke="#00a6ce" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col items-center">
          <h3 className="text-lg font-black text-slate-800 self-start mb-8 text-center w-full">合规状态分布</h3>
          <div className="h-64 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={complianceStats} cx="50%" cy="50%" innerRadius={65} outerRadius={85} paddingAngle={8} dataKey="value">
                  {complianceStats.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-black text-brand-deep">900+</span>
              <span className="text-[10px] font-black text-slate-300 uppercase">总项目数</span>
            </div>
          </div>
          <div className="w-full mt-6 space-y-3">
             {complianceStats.map((item, i) => (
               <div key={i} className="flex justify-between items-center p-3 bg-slate-50 rounded-2xl">
                 <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: item.color}}></div>
                    <span className="text-xs font-black text-slate-600">{item.name}</span>
                 </div>
                 <span className="text-xs font-black text-slate-800">{item.value}</span>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderProjects = () => {
    if (selectedProjectId) return renderProjectDetail(selectedProjectId);
    return (
      <div className="space-y-6 animate-in slide-in-from-right">
        <div className="flex justify-between items-center mb-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-slate-800">学术合规审计中心</h2>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Compliance Audit Queue</p>
          </div>
          <div className="flex gap-3">
            <div className="relative w-72">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18}/>
              <input type="text" placeholder="搜索项目、讲者或流水号" className="w-full bg-white border border-slate-100 rounded-2xl py-3 pl-12 pr-4 text-xs font-bold focus:ring-2 ring-brand-light transition-all shadow-sm" />
            </div>
            <button className="p-3 bg-white text-slate-400 rounded-2xl border border-slate-100 shadow-sm"><Filter size={18}/></button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsList.map((item, i) => (
            <div key={i} onClick={() => setSelectedProjectId(item.id)} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all space-y-6 cursor-pointer group">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-300 uppercase">{item.id}</p>
                  <h4 className="text-lg font-black text-slate-800 line-clamp-1 group-hover:text-brand-deep transition-colors">{item.event}</h4>
                </div>
                <div className="w-10 h-10 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center group-hover:bg-brand-deep group-hover:text-white transition-all"><Briefcase size={20}/></div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100/50">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-300 shadow-inner"><Users size={24}/></div>
                <div>
                  <p className="text-sm font-black text-slate-800">{item.doctor}</p>
                  <p className="text-[10px] text-slate-400 font-bold">{item.hospital}</p>
                </div>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-1">劳务费金额</p>
                  <p className="text-2xl font-black text-brand-deep">¥ {item.amount}</p>
                </div>
                <ChevronRight size={24} className="text-slate-200 group-hover:text-brand-deep group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderUsers = () => {
    if (selectedUserId) return renderUserDetail(selectedUserId);
    return (
      <div className="space-y-6 animate-in slide-in-from-right">
        <div className="flex justify-between items-center">
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-slate-800">全网专家档案库</h2>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Medical Expert Repository</p>
          </div>
          <div className="flex gap-3">
             <div className="relative w-64">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18}/>
                <input type="text" placeholder="搜索专家姓名/医院..." className="w-full bg-white border border-slate-100 rounded-2xl py-3 pl-12 pr-4 text-xs font-bold focus:ring-2 ring-brand-light transition-all shadow-sm" />
             </div>
             <button className="p-3 bg-white text-slate-400 rounded-2xl border border-slate-100 shadow-sm font-black flex items-center gap-2 text-xs">导出 <Download size={16}/></button>
          </div>
        </div>
        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
           <table className="w-full text-left">
             <thead className="bg-slate-50/50">
                <tr>
                   <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">专家姓名</th>
                   <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">主执业医院</th>
                   <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">参与项目</th>
                   <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">累计课酬</th>
                   <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">操作</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-slate-50">
                {usersList.map((user, i) => (
                  <tr key={i} className="hover:bg-slate-50/30 transition-colors group">
                     <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-300"><Users size={18}/></div>
                           <div><p className="text-sm font-black text-slate-800">{user.name}</p><p className="text-[10px] text-slate-400 font-bold">{user.title}</p></div>
                        </div>
                     </td>
                     <td className="px-8 py-6 text-sm font-bold text-slate-600">{user.hospital}</td>
                     <td className="px-8 py-6 text-sm font-black text-slate-800 text-center">{user.projects}</td>
                     <td className="px-8 py-6 text-sm font-black text-brand-deep text-right">{user.total}</td>
                     <td className="px-8 py-6 text-right">
                        <button onClick={() => setSelectedUserId(user.id)} className="text-brand-light font-black text-xs hover:text-brand-deep transition-colors">查看档案</button>
                     </td>
                  </tr>
                ))}
             </tbody>
           </table>
        </div>
      </div>
    );
  };

  const renderFinance = () => (
    <div className="space-y-8 animate-in slide-in-from-right">
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm space-y-8">
             <div className="flex justify-between items-center">
                <h3 className="text-xl font-black text-slate-800">个税汇总报表 (2024)</h3>
                <button className="flex items-center gap-2 text-xs font-black text-brand-light px-4 py-2 border border-brand-light rounded-xl hover:bg-brand-light hover:text-white transition-all"><Download size={16}/> 导出汇总表</button>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead className="bg-slate-50/50">
                      <tr>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">月份</th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">发放总人次</th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">已扣缴个税</th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">实付总金额</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-50">
                      {[
                        { month: '2024-05', count: 428, tax: '¥ 158,240', total: '¥ 1,240,500' },
                        { month: '2024-04', count: 396, tax: '¥ 142,100', total: '¥ 1,120,000' },
                        { month: '2024-03', count: 512, tax: '¥ 186,900', total: '¥ 1,450,800' },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50/50">
                          <td className="px-6 py-6 text-sm font-black text-slate-800">{row.month}</td>
                          <td className="px-6 py-6 text-sm font-black text-slate-600 text-center">{row.count}</td>
                          <td className="px-6 py-6 text-sm font-black text-brand-rose text-right">{row.tax}</td>
                          <td className="px-6 py-6 text-sm font-black text-brand-deep text-right">{row.total}</td>
                        </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>
          <div className="space-y-6">
             <div className="bg-brand-rose p-8 rounded-[2.5rem] text-white shadow-xl shadow-brand-rose/20 flex flex-col items-center text-center">
                <Receipt size={48} className="mb-4 opacity-50" />
                <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-1">年度代扣总个税</p>
                <h4 className="text-4xl font-black">¥ 845,210</h4>
                <div className="mt-8 w-full p-4 bg-white/10 rounded-2xl border border-white/20 text-left">
                   <p className="text-[10px] font-black uppercase opacity-60">Status</p>
                   <p className="text-sm font-black">已按期足额申报金税四期系统</p>
                </div>
             </div>
             <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-5">
                <h4 className="text-sm font-black text-slate-800">税务核验日志</h4>
                {[
                  { l: '税务云同步', s: 'Success', c: 'text-emerald-500' },
                  { l: 'CA证书对账', s: 'Verified', c: 'text-indigo-500' },
                  { l: '银企直联校验', s: 'Running', c: 'text-amber-500' }
                ].map((log, i) => (
                  <div key={i} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl">
                     <span className="text-[10px] font-black text-slate-400 uppercase">{log.l}</span>
                     <span className={`text-[10px] font-black uppercase ${log.c}`}>{log.s}</span>
                  </div>
                ))}
             </div>
          </div>
       </div>
    </div>
  );

  const renderSystem = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in">
      <div className="bg-brand-deep p-10 rounded-[3rem] text-white space-y-8 flex flex-col justify-between">
         <div className="flex justify-between items-center"><h4 className="text-xl font-black">云算力负载</h4><Cpu size={28}/></div>
         <div className="space-y-4">
            <div className="flex justify-between text-xs font-black opacity-40 uppercase tracking-widest"><span>CPU Usage</span><span>12%</span></div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="w-[12%] h-full bg-brand-light"></div></div>
            <div className="flex justify-between text-xs font-black opacity-40 uppercase tracking-widest"><span>Memory</span><span>4.2GB / 32GB</span></div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="w-[20%] h-full bg-brand-light"></div></div>
         </div>
         <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-3">
            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
            <span className="text-xs font-black">PAC-NODE-HK 集群在线</span>
         </div>
      </div>

      <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
         <div className="flex justify-between items-center"><h4 className="text-xl font-black text-slate-800">CA 签章存证中心</h4><ShieldCheck size={28} className="text-brand-deep"/></div>
         <div className="space-y-6">
            <div className="flex justify-between items-center p-5 bg-slate-50 rounded-2xl">
               <span className="text-xs font-black text-slate-400 uppercase tracking-widest">已分发数字证书</span>
               <span className="text-lg font-black text-slate-800">12,450</span>
            </div>
            <div className="flex justify-between items-center p-5 bg-slate-50 rounded-2xl">
               <span className="text-xs font-black text-slate-400 uppercase tracking-widest">本月哈希碰撞校验</span>
               <span className="text-lg font-black text-emerald-500">100% Pass</span>
            </div>
         </div>
         <button className="w-full py-4 bg-slate-50 text-slate-500 rounded-2xl font-black text-xs hover:bg-brand-deep hover:text-white transition-all">执行区块链全量核验</button>
      </div>

      <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
         <div className="flex justify-between items-center"><h4 className="text-xl font-black text-slate-800">系统审计日志</h4><Database size={28} className="text-indigo-500"/></div>
         <div className="space-y-4 max-h-[200px] overflow-y-auto custom-scrollbar pr-2">
            {[
              { t: '16:04', e: '钟鸣专家档案完成哈希锁定', ty: 'Success' },
              { t: '15:20', e: '检测到非法跨域访问 (IP: 192.168.1.1)', ty: 'Warning' },
              { t: '14:55', e: '年度个税申报接口同步完成', ty: 'Success' },
              { t: '14:10', e: '供应商 弘扬医学 更新了劳务清单', ty: 'Info' }
            ].map((log, i) => (
              <div key={i} className="flex gap-4 items-start pb-4 border-b border-slate-50 last:border-none">
                 <span className="text-[10px] font-black text-slate-300">{log.t}</span>
                 <div>
                    <p className="text-xs font-bold text-slate-600 leading-tight">{log.e}</p>
                    <span className={`text-[8px] font-black uppercase ${log.ty === 'Warning' ? 'text-brand-rose' : 'text-emerald-500'}`}>{log.ty}</span>
                 </div>
              </div>
            ))}
         </div>
         <button className="w-full py-4 border border-slate-100 rounded-2xl font-black text-xs text-slate-400 flex items-center justify-center gap-2 hover:bg-slate-50 transition-all"><ExternalLink size={14}/> 查看全量云日志</button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 font-['Noto_Sans_SC']">
      <aside className="w-80 bg-brand-deep text-white flex flex-col h-full overflow-hidden shadow-2xl relative z-50">
        <div className="p-10 flex flex-col items-center">
          <div className="w-20 h-20 bg-white p-4 rounded-[2rem] shadow-2xl mb-6">
            <ShieldCheck className="text-brand-deep w-full h-full" />
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-center">PILOT ADMIN</h1>
          <p className="text-[10px] font-black text-brand-light uppercase tracking-[0.4em] mt-1 opacity-70">Control Center</p>
        </div>

        <nav className="flex-1 px-6 space-y-2">
          {[
            { id: 'DASHBOARD', label: '仪表盘', icon: Activity },
            { id: 'USERS', label: '专家档案', icon: Users },
            { id: 'PROJECTS', label: '合规审计', icon: Briefcase },
            { id: 'FINANCE', label: '财务报表', icon: Receipt },
            { id: 'SYSTEM', label: '系统架构', icon: Cpu },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveAdminTab(item.id as AdminTab);
                setSelectedProjectId(null);
                setSelectedUserId(null);
              }}
              className={`w-full flex items-center gap-4 px-8 py-5 rounded-[1.5rem] text-sm font-black transition-all group ${activeAdminTab === item.id ? 'bg-white text-brand-deep shadow-2xl' : 'text-white/40 hover:bg-white/5 hover:text-white'}`}
            >
              <item.icon size={22} className={activeAdminTab === item.id ? 'text-brand-deep' : 'group-hover:scale-110 transition-transform'} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-8 space-y-4">
           <button onClick={onLogout} className="w-full flex items-center justify-center gap-3 py-4 bg-brand-rose text-white rounded-[1.25rem] font-black text-sm shadow-xl active:scale-95 transition-all">
              <LogOut size={18} /> 安全退出
           </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-24 bg-white border-b border-slate-100 flex items-center justify-between px-10 shrink-0 sticky top-0 z-40">
           <div className="flex items-center gap-4">
              <h2 className="text-xl font-black text-slate-800">
                {activeAdminTab === 'DASHBOARD' && '全局运营看板'}
                {activeAdminTab === 'USERS' && (selectedUserId ? '专家档案详情' : '专家全生命周期档案')}
                {activeAdminTab === 'PROJECTS' && (selectedProjectId ? '合规存证详情' : '合规自动化审批')}
                {activeAdminTab === 'FINANCE' && '财务结算与税务核验'}
                {activeAdminTab === 'SYSTEM' && '云端底层架构监控'}
              </h2>
           </div>
           
           <div className="flex items-center gap-6">
              <button className="p-3.5 bg-slate-50 text-slate-400 rounded-2xl relative group hover:bg-slate-100 transition-colors">
                <Bell size={22}/>
                <div className="absolute top-3.5 right-3.5 w-3 h-3 bg-brand-rose rounded-full border-4 border-white"></div>
              </button>
              <div className="w-[1px] h-10 bg-slate-100"></div>
              <div className="flex items-center gap-4">
                 <div className="text-right">
                    <p className="text-sm font-black text-slate-800">系统架构师</p>
                    <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Master Admin</p>
                 </div>
                 <div className="w-12 h-12 bg-brand-deep rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-lg">AD</div>
              </div>
           </div>
        </header>

        <main className="flex-1 overflow-y-auto p-12 max-w-[1600px] mx-auto w-full custom-scrollbar pb-24">
           {activeAdminTab === 'DASHBOARD' && renderDashboard()}
           {activeAdminTab === 'PROJECTS' && renderProjects()}
           {activeAdminTab === 'USERS' && renderUsers()}
           {activeAdminTab === 'FINANCE' && renderFinance()}
           {activeAdminTab === 'SYSTEM' && renderSystem()}
        </main>
      </div>
    </div>
  );
};

export default AdminView;

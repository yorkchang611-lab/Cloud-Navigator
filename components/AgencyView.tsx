
import React, { useState } from 'react';
import { 
  Layers, ClipboardList, Plus, Search, Filter, ArrowUpRight, 
  Building2, CalendarDays, ShieldAlert, UserCheck, Receipt, Download, 
  ArrowLeft, LogOut, Camera, Video, Send, CheckCircle2, MoreVertical, RefreshCw, Trash2, X, AlertCircle
} from 'lucide-react';
import { TaskStatus } from '../types';

interface AgencyViewProps {
  onLogout?: () => void;
}

type TabType = 'TASKS' | 'DOCS' | 'FINANCE';

const AgencyView: React.FC<AgencyViewProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<TabType>('TASKS');
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  
  // 弹窗与状态
  const [showApplyModal, setShowApplyModal] = useState(false);

  // --- 模拟数据 ---
  const [agencyTasks, setAgencyTasks] = useState([
    { id: 'PAC-2024-001', name: '2024心血管规范化巡讲·北京站', client: '中华医学会', deadline: '2024-05-25', status: 'IN_PROGRESS', progress: 85, budget: '¥ 15,000' },
    { id: 'PAC-2024-002', name: '数字化医疗趋势研讨 (已驳回)', client: '弘扬医学统筹处', deadline: '2024-05-15', status: 'REJECTED', progress: 0, budget: '¥ 5,000', rejectReason: '专家资质证明缺失，请补充上传医师执业证。' },
    { id: 'PAC-2024-003', name: '心源性猝死急救宣教', client: '中国心血管健康联盟', deadline: '2024-06-10', status: 'AUDITING', progress: 0, budget: '¥ 8,000' },
  ]);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('立项申请已提交！统筹端（112）已收到待审通知。');
    setShowApplyModal(false);
  };

  const renderTaskList = () => (
    <div className="space-y-10 animate-in fade-in">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
           <h2 className="text-3xl font-black text-slate-800 tracking-tighter">执行中心工作台</h2>
           <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em]">Execution Fulfillment Hub</p>
        </div>
        <div className="flex gap-4">
           <button className="bg-[#005B71] text-white px-8 py-4 rounded-2xl text-xs font-black shadow-xl hover:scale-105 transition-all flex items-center gap-2" onClick={() => setShowApplyModal(true)}>
              <Plus size={20}/> 提交新项目立项
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {agencyTasks.map((task) => (
          <div key={task.id} onClick={() => setSelectedTaskId(task.id)} className={`bg-white p-10 rounded-[3rem] border transition-all cursor-pointer group relative overflow-hidden ${task.status === 'REJECTED' ? 'border-brand-rose/20 bg-brand-rose/[0.02]' : 'border-slate-100 shadow-sm hover:shadow-2xl'}`}>
            <div className="flex justify-between items-start mb-8">
              <div className="flex items-center gap-4">
                 <div className={`p-4 rounded-2xl ${task.status === 'REJECTED' ? 'bg-brand-rose text-white' : 'bg-slate-50 text-[#005B71]'}`}>
                    <ClipboardList size={28}/>
                 </div>
                 <div>
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{task.id}</span>
                    <h3 className="text-xl font-black text-slate-800 line-clamp-1">{task.name}</h3>
                 </div>
              </div>
              <span className={`px-4 py-1.5 rounded-full text-[10px] font-black ${
                task.status === 'IN_PROGRESS' ? 'bg-emerald-50 text-emerald-600' : 
                task.status === 'AUDITING' ? 'bg-blue-50 text-blue-600' : 
                task.status === 'REJECTED' ? 'bg-rose-50 text-brand-rose animate-pulse' : 'bg-slate-50 text-slate-400'
              }`}>
                {task.status === 'IN_PROGRESS' ? '现场执行中' : task.status === 'AUDITING' ? '立项待审' : task.status === 'REJECTED' ? '立项被驳回' : '已归档'}
              </span>
            </div>

            {task.status === 'REJECTED' && (
               <div className="mb-6 p-4 bg-brand-rose/10 border border-brand-rose/20 rounded-2xl flex items-start gap-3">
                  <AlertCircle size={16} className="text-brand-rose shrink-0 mt-0.5" />
                  <p className="text-[11px] text-brand-rose font-bold leading-relaxed">驳回理由：{task.rejectReason}</p>
               </div>
            )}

            <div className="flex justify-between items-center pt-8 border-t border-slate-50">
              <div className="flex gap-6">
                 <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest"><Building2 size={14}/> {task.client}</div>
                 <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest"><CalendarDays size={14}/> {task.deadline}</div>
              </div>
              <div className="flex items-center gap-2 text-[#005B71] font-black text-xs uppercase group-hover:translate-x-1 transition-all">
                {task.status === 'REJECTED' ? '立即修订并重提' : '管理详情'} <ArrowUpRight size={18} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50">
      <aside className="w-28 bg-[#001D24] flex flex-col items-center py-12 shrink-0 h-full relative z-50">
         <div className="bg-white p-3.5 rounded-[1.5rem] mb-12 shadow-2xl"><Layers className="text-[#005B71]" size={32} /></div>
         <nav className="flex-1 space-y-10">
            {[ { id: 'TASKS', icon: ClipboardList, label: '项目' }, { id: 'DOCS', icon: Receipt, label: '存证' }, { id: 'FINANCE', icon: Download, label: '对账' } ].map((nav) => (
               <button key={nav.id} onClick={() => setActiveTab(nav.id as TabType)} className={`flex flex-col items-center gap-2 transition-all ${activeTab === nav.id ? 'text-white' : 'text-slate-600 hover:text-white'}`}>
                  <div className={`p-4 rounded-2xl ${activeTab === nav.id ? 'bg-[#005B71] shadow-2xl' : ''}`}><nav.icon size={22} /></div>
                  <span className="text-[8px] font-black uppercase tracking-widest">{nav.label}</span>
               </button>
            ))}
         </nav>
         <button onClick={onLogout} className="text-slate-600 hover:text-brand-rose transition-all flex flex-col items-center gap-2"><LogOut size={22} /><span className="text-[8px] font-black uppercase tracking-widest">退出</span></button>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-24 bg-white border-b border-slate-100 flex items-center justify-between px-16 sticky top-0 z-40">
           <div className="flex flex-col">
              <h1 className="text-2xl font-black text-[#005B71] tracking-tighter">Pilot Agency Console</h1>
              <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">执行端会务管理系统</span>
           </div>
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#005B71] rounded-2xl flex items-center justify-center text-white font-black">HY</div>
           </div>
        </header>

        <main className="flex-1 overflow-y-auto p-16 custom-scrollbar">
           {activeTab === 'TASKS' && renderTaskList()}
           {activeTab !== 'TASKS' && <div className="p-32 text-center text-slate-400 font-black">模块同步中...</div>}
        </main>
      </div>

      {/* 立项申请弹窗 */}
      {showApplyModal && (
         <div className="fixed inset-0 z-[200] bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-8 animate-in fade-in">
            <form onSubmit={handleApplySubmit} className="bg-white w-full max-w-2xl rounded-[3rem] p-12 shadow-2xl space-y-8 animate-in zoom-in-95 duration-500">
               <div className="flex justify-between items-center border-b pb-6">
                  <h3 className="text-2xl font-black text-[#005B71]">发起新立项申请</h3>
                  <button type="button" onClick={() => setShowApplyModal(false)}><X size={24}/></button>
               </div>
               <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2 col-span-2">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">项目活动名称</label>
                     <input required type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold" placeholder="输入学术会议或巡讲全称" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">拟邀请专家 (PAC库内)</label>
                     <input required type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold" placeholder="输入专家姓名" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">拟报酬金额 (税前)</label>
                     <input required type="number" className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold" placeholder="¥ 0.00" />
                  </div>
                  <div className="space-y-2 col-span-2">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">立项说明与支撑文件</label>
                     <div className="p-10 bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl text-center cursor-pointer hover:border-[#005B71] transition-all group">
                        <Send size={32} className="mx-auto text-slate-300 group-hover:text-[#005B71] mb-2"/>
                        <p className="text-[10px] text-slate-400 font-bold">拖拽或点击上传会议函件 PDF</p>
                     </div>
                  </div>
               </div>
               <div className="flex gap-4">
                  <button type="button" className="flex-1 py-5 bg-slate-50 text-slate-400 rounded-2xl font-black" onClick={() => setShowApplyModal(false)}>取消</button>
                  <button type="submit" className="flex-1 py-5 bg-[#005B71] text-white rounded-2xl font-black shadow-xl active:scale-95">提交立项初审</button>
               </div>
            </form>
         </div>
      )}
    </div>
  );
};

export default AgencyView;


import React, { useState, useMemo } from 'react';
import { 
  FileSignature, User, PenTool, ChevronRight, Download, CheckCircle2, TrendingUp, LogOut, X, RotateCcw, Building, ShieldCheck, Camera, Type, AlertCircle, Receipt, ArrowLeft, Plus, ShieldAlert, Calculator, ArrowUpRight, DollarSign, Bell, Briefcase, History
} from 'lucide-react';
import ContractModal from './ContractModal';
import { TaskStatus, StatusMap } from '../types';

interface DoctorViewProps {
  activeTab: string;
  onLogout?: () => void;
}

type DetailType = 'REALNAME' | 'BANK' | 'SIGNATURE' | 'TAX_AUTH' | 'NONE';

const DoctorView: React.FC<DoctorViewProps> = ({ activeTab, onLogout }) => {
  const [activeDetailType, setActiveDetailType] = useState<DetailType>('NONE');
  const [showSignModal, setShowSignModal] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  
  const [userInfo, setUserInfo] = useState({
    name: '李华',
    hospital: '北京协和医院',
    title: '心内科主任',
    licenseNo: '110123456789012',
    idCard: '110101********001X',
    bankName: '招商银行',
    bankCard: '8888',
    hasSignature: true,
    hasTaxAuth: true,
    totalIncome: 32500,
    totalTax: 5140
  });

  const projectList = [
    { id: 'PAC-X101', name: '2024年心血管健康峰会', role: '特邀讲者', amount: '3500', status: TaskStatus.PENDING_SIGN, date: '2024-05-20', source: '弘扬会务提报' },
    { id: 'PAC-X102', name: '数字化医疗创新论坛', role: '圆桌嘉宾', amount: '2800', status: TaskStatus.COMPLETED, date: '2024-04-12', source: '院内学术交流' },
    { id: 'PAC-X103', name: '心衰诊疗指南解读', role: '专家导师', amount: '4200', status: TaskStatus.PAYMENT_PROCESSING, date: '2024-06-01', source: '智博医学提报' },
  ];

  // --- 统计视图 ---
  const renderStatsView = () => (
    <div className="flex flex-col h-full bg-slate-50 animate-in fade-in pb-32 overflow-y-auto">
       <div className="bg-brand-deep pt-16 pb-20 px-8 rounded-b-[4rem] shadow-xl relative overflow-hidden">
          <p className="text-[11px] font-black text-brand-light uppercase tracking-widest opacity-80">2024 Cumulative Income</p>
          <h2 className="text-5xl font-black text-white tracking-tighter">¥ {userInfo.totalIncome.toLocaleString()}</h2>
          <div className="flex gap-4 pt-6">
             <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-xl border border-white/10 flex-1">
                <p className="text-[9px] text-white/50 font-black uppercase mb-1">代扣个税</p>
                <p className="text-sm font-black text-white">¥ {userInfo.totalTax.toLocaleString()}</p>
             </div>
             <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-xl border border-white/10 flex-1">
                <p className="text-[9px] text-white/50 font-black uppercase mb-1">实收净额</p>
                <p className="text-sm font-black text-white">¥ {(userInfo.totalIncome - userInfo.totalTax).toLocaleString()}</p>
             </div>
          </div>
          <TrendingUp className="absolute -bottom-10 -right-10 text-white/5" size={240} />
       </div>
       <div className="px-6 -mt-10 space-y-6 relative z-20">
          <div className="bg-white p-8 rounded-[3rem] shadow-2xl space-y-5">
             <div className="flex items-center gap-3">
                <div className="p-2.5 bg-rose-50 rounded-xl text-brand-rose"><ShieldAlert size={20} /></div>
                <h3 className="text-sm font-black text-slate-800">个税跳档预警</h3>
             </div>
             <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div className="bg-brand-rose h-full w-[65%] rounded-full shadow-lg"></div>
             </div>
             <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase">
                <span>已报 3.25万</span>
                <span>5.00万 (跳档至 40%)</span>
             </div>
          </div>
       </div>
    </div>
  );

  const renderHomeView = () => (
    <div className="flex flex-col h-full bg-white animate-in fade-in pb-32">
      <div className="bg-brand-deep pt-12 pb-20 px-6">
        <div className="flex flex-col items-center space-y-2">
           <ShieldCheck className="text-white" size={48} />
           <h2 className="text-2xl font-black text-white tracking-tighter">Pilot Cloud Navigator</h2>
        </div>
      </div>
      <div className="px-6 -mt-12">
        <div className="bg-white rounded-[2.5rem] p-6 shadow-2xl border border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center border-2 border-slate-50 overflow-hidden"><User size={36} className="text-slate-300 mt-2" /></div>
            <div>
              <p className="text-[10px] text-slate-400 font-black uppercase">Expert ID: {userInfo.licenseNo.slice(-4)}</p>
              <h3 className="text-xl font-black text-slate-800">{userInfo.name} 医师</h3>
            </div>
          </div>
          <button className="p-3 bg-brand-deep/5 rounded-2xl text-brand-deep relative active:scale-90"><Bell size={22} /></button>
        </div>
      </div>
      <div className="p-6 mt-4 grid grid-cols-2 gap-5">
        {[
          { icon: Briefcase, label: '学术任务', desc: '执行与酬金记录', color: 'text-brand-deep', onClick: () => setSelectedProjectId('LIST') },
          { icon: FileSignature, label: '待签协议', desc: 'CA数字签约', color: 'text-brand-rose', onClick: () => setShowSignModal(true) },
          { icon: History, label: '存证查询', desc: '签署历史溯源', color: 'text-indigo-500', onClick: () => {} },
          { icon: Receipt, label: '实名入库', desc: '准入资质维护', color: 'text-emerald-500', onClick: () => setActiveDetailType('REALNAME') },
        ].map((item, i) => (
          <button key={i} onClick={item.onClick} className="flex flex-col p-7 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm active:scale-95 text-left group">
            <div className={`w-14 h-14 rounded-3xl bg-slate-50 flex items-center justify-center ${item.color} mb-5 group-hover:bg-brand-deep group-hover:text-white transition-all`}><item.icon size={28} /></div>
            <h4 className="text-sm font-black text-slate-800 mb-1">{item.label}</h4>
            <p className="text-[10px] text-slate-400 font-bold uppercase">{item.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );

  const renderProfileView = () => (
    <div className="flex flex-col h-full bg-white pb-32 overflow-y-auto animate-in fade-in">
      <div className="bg-brand-deep py-16 px-8 rounded-b-[4rem] shadow-xl flex flex-col items-center">
         <div className="w-28 h-28 bg-white/10 rounded-full flex items-center justify-center border-4 border-white/20 backdrop-blur-xl relative">
            <User size={56} className="text-white mt-2" />
            <div className="absolute -bottom-1 -right-1 bg-brand-rose p-2.5 rounded-full border-4 border-brand-deep"><ShieldCheck size={18} className="text-white" /></div>
         </div>
         <h2 className="text-2xl font-black text-white mt-6 tracking-tight">{userInfo.name} 医师</h2>
         <p className="text-brand-light/80 text-[10px] font-black mt-1 uppercase tracking-[0.3em]">{userInfo.hospital}</p>
      </div>
      <div className="p-8 space-y-4">
         {[
            { label: '实名身份核验', icon: ShieldCheck, status: '已通过', type: 'REALNAME' as DetailType },
            { label: '电子签章管理', icon: PenTool, status: '已生成', type: 'SIGNATURE' as DetailType },
            { label: '税务合规授权', icon: ShieldAlert, status: '已开启', type: 'TAX_AUTH' as DetailType },
            { label: '结算银行卡', icon: Receipt, status: '招行(8888)', type: 'BANK' as DetailType },
         ].map((item, i) => (
            <button key={i} onClick={() => setActiveDetailType(item.type)} className="w-full p-6 bg-slate-50 rounded-[2rem] flex items-center justify-between group active:bg-slate-100 border border-slate-100/50">
               <div className="flex items-center gap-4"><div className="p-3 bg-white rounded-2xl shadow-sm text-brand-deep"><item.icon size={22} /></div><span className="text-sm font-black text-slate-700">{item.label}</span></div>
               <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{item.status}</span>
            </button>
         ))}
         <button onClick={onLogout} className="w-full p-6 bg-rose-50 rounded-[2rem] flex items-center justify-between border border-rose-100/50">
            <div className="flex items-center gap-4"><div className="p-3 bg-white rounded-2xl shadow-sm text-brand-rose"><LogOut size={22} /></div><span className="text-sm font-black text-brand-rose">退出系统</span></div>
            <ChevronRight size={18} className="text-slate-300" />
         </button>
      </div>
    </div>
  );

  const renderProjectList = () => (
    <div className="flex flex-col h-full bg-slate-50 animate-in slide-in-from-right duration-300 min-h-screen pb-32">
       <div className="bg-brand-deep pt-12 pb-6 px-6 sticky top-0 z-20 flex items-center gap-4 shadow-lg">
          <button onClick={() => setSelectedProjectId(null)} className="p-2 bg-white/10 rounded-full text-white"><ArrowLeft size={20}/></button>
          <h2 className="text-xl font-black text-white">我的学术项目</h2>
       </div>
       <div className="p-4 space-y-4">
          {projectList.map((item, i) => (
             <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-5">
                <div className="flex justify-between items-start">
                   <div className="space-y-1">
                      <h4 className="font-black text-slate-800 text-sm">{item.name}</h4>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{item.date} · {item.role}</p>
                   </div>
                   <span className={`px-3 py-1 rounded-full text-[9px] font-black ${StatusMap[item.status].color}`}>{StatusMap[item.status].label}</span>
                </div>
                <div className="flex justify-between items-end pt-3 border-t border-slate-50">
                   <div>
                      <p className="text-[9px] text-slate-400 font-bold uppercase mb-1">立项来源</p>
                      <p className="text-xs font-black text-brand-deep">{item.source}</p>
                   </div>
                   <div className="text-right">
                      <p className="text-[9px] text-slate-400 font-bold uppercase mb-1">预计酬金</p>
                      <p className="text-xl font-black text-brand-deep">¥ {item.amount}</p>
                   </div>
                </div>
             </div>
          ))}
       </div>
    </div>
  );

  return (
    <div className="flex-1 overflow-hidden relative">
      <div className="h-full overflow-y-auto">
        {activeTab === 'home' && (!selectedProjectId ? renderHomeView() : renderProjectList())}
        {activeTab === 'stats' && renderStatsView()}
        {activeTab === 'profile' && renderProfileView()}
      </div>
      {showSignModal && <ContractModal onClose={() => setShowSignModal(false)} onSuccess={() => setShowSignModal(false)} />}
      {activeDetailType !== 'NONE' && (
         <div className="fixed inset-0 z-[130] bg-brand-deep/80 backdrop-blur-md flex items-end justify-center p-0 animate-in fade-in">
           <div className="bg-white w-full rounded-t-[4rem] p-10 space-y-8 animate-in slide-in-from-bottom duration-500">
             <div className="flex justify-between items-center border-b pb-6 sticky top-0 bg-white">
               <h3 className="text-2xl font-black text-brand-deep tracking-tighter">
                  {activeDetailType === 'REALNAME' ? '实名入库信息' : activeDetailType === 'SIGNATURE' ? '电子签章管理' : '账户详情'}
               </h3>
               <button onClick={() => setActiveDetailType('NONE')} className="p-2.5 bg-slate-100 rounded-full"><X size={22}/></button>
             </div>
             <div className="pb-10 space-y-4">
                {activeDetailType === 'REALNAME' && (
                   <>
                      <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 flex items-center gap-3">
                         <ShieldCheck className="text-emerald-500" size={20}/>
                         <p className="text-xs font-black text-emerald-600">您的准入资质已获统筹端（112端）核准入库</p>
                      </div>
                      {[ {l:'姓名', v:userInfo.name}, {l:'身份证', v:userInfo.idCard}, {l:'医院', v:userInfo.hospital} ].map((f,i)=>(
                         <div key={i} className="flex justify-between p-5 bg-slate-50 rounded-2xl"><span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{f.l}</span><span className="text-sm font-black text-slate-800">{f.v}</span></div>
                      ))}
                   </>
                )}
                <button className="w-full py-5 bg-brand-deep text-white rounded-2xl font-black shadow-xl" onClick={() => setActiveDetailType('NONE')}>确定返回</button>
             </div>
           </div>
         </div>
      )}
    </div>
  );
};

export default DoctorView;


import React from 'react';
import { 
  Camera, 
  Video, 
  FileText, 
  MapPin,
  Clock,
  History,
  Info,
  ChevronRight
} from 'lucide-react';

interface ExecViewProps {
  activeTab: string;
}

const ExecView: React.FC<ExecViewProps> = ({ activeTab }) => {
  return (
    <div className="space-y-6">
      {/* Active Session */}
      <div className="bg-white rounded-2xl p-4 border-2 border-blue-500 shadow-lg shadow-blue-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-bold text-slate-800">正在执行：2024心血管沙龙(第3期)</span>
        </div>
        <div className="bg-slate-50 rounded-xl p-3 mb-4 space-y-2">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <MapPin size={14} className="text-blue-500" />
            <span>北京朝阳·希尔顿酒店 3楼 龙腾厅</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Clock size={14} className="text-blue-500" />
            <span>开始时间: 2024-05-15 14:00 (进行中 45:12)</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-blue-600 text-white p-4 rounded-xl flex flex-col items-center gap-2 shadow-lg shadow-blue-200">
            <Camera size={24} />
            <span className="text-sm font-bold">现场水印拍</span>
          </button>
          <button className="bg-indigo-600 text-white p-4 rounded-xl flex flex-col items-center gap-2 shadow-lg shadow-indigo-200">
            <Video size={24} />
            <span className="text-sm font-bold">录制讲课</span>
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-xs text-slate-400 mb-1">今日签到人数</p>
          <p className="text-2xl font-bold">42/50</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-xs text-slate-400 mb-1">已采集资料包</p>
          <p className="text-2xl font-bold">85%</p>
        </div>
      </div>

      {/* Task List */}
      <section>
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <History size={18} className="text-slate-400" /> 执行历史
        </h3>
        <div className="space-y-3">
          {[
            { title: '慢病管理数字化研讨会', time: '昨天 10:00', status: '已完成资料包', icon: FileText, color: 'text-emerald-500' },
            { title: '上海嘉定区骨科联合义诊', time: '前天 14:00', status: '待补充录音', icon: Info, color: 'text-orange-500' },
          ].map((item, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 bg-slate-50 ${item.color} rounded-lg`}>
                  <item.icon size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">{item.title}</h4>
                  <p className="text-[10px] text-slate-400">{item.time} · {item.status}</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-slate-300" />
            </div>
          ))}
        </div>
      </section>

      {/* Guidelines */}
      <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex gap-3">
        <div className="bg-blue-200 text-blue-700 w-8 h-8 rounded-full flex items-center justify-center shrink-0">
          <Info size={16} />
        </div>
        <div>
          <h4 className="text-sm font-bold text-blue-800 mb-1">合规执行规范</h4>
          <p className="text-xs text-blue-600/80 leading-relaxed">
            所有现场拍照必须包含：会议背景板、讲者特写、听众全景、签到表。照片需实时定位水印以确保证据真实有效。
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExecView;

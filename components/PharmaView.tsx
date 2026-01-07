
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  TrendingUp,
  Download,
  Filter,
  Plus
} from 'lucide-react';

const data = [
  { name: '1月', budget: 4000, spent: 2400 },
  { name: '2月', budget: 3000, spent: 1398 },
  { name: '3月', budget: 2000, spent: 9800 },
  { name: '4月', budget: 2780, spent: 3908 },
  { name: '5月', budget: 1890, spent: 4800 },
  { name: '6月', budget: 2390, spent: 3800 },
];

const complianceData = [
  { name: '合规通过', value: 85, color: '#10b981' },
  { name: '待补资料', value: 10, color: '#f59e0b' },
  { name: '合规预警', value: 5, color: '#ef4444' },
];

interface PharmaViewProps {
  activeTab: string;
}

const PharmaView: React.FC<PharmaViewProps> = ({ activeTab }) => {
  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: '年度预算执行率', value: '68.5%', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: '待审批项目', value: '12', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: '本月发放金额', value: '¥248,500', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: '合规风险提示', value: '3', icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-start mb-2">
              <span className="text-slate-500 text-sm">{stat.label}</span>
              <div className={`${stat.bg} ${stat.color} p-2 rounded-lg`}>
                <stat.icon size={20} />
              </div>
            </div>
            <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-slate-800 text-lg">预算与支出趋势</h3>
            <div className="flex gap-2">
              <button className="text-xs bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">季度</button>
              <button className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg">月度</button>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="budget" fill="#cbd5e1" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="spent" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 text-lg mb-8">项目合规分布</h3>
          <div className="h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={complianceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {complianceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold">95%</span>
              <span className="text-xs text-slate-400">总体合规率</span>
            </div>
          </div>
          <div className="space-y-3 mt-4">
            {complianceData.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></div>
                  <span className="text-sm text-slate-600">{item.name}</span>
                </div>
                <span className="text-sm font-bold">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h3 className="font-bold text-slate-800 text-lg">最近申请审批</h3>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl text-sm font-medium hover:bg-slate-100">
              <Filter size={16} /> 筛选
            </button>
            <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-blue-100">
              <Plus size={16} /> 新建项目
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">项目名称</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">专家/角色</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">金额</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">合规状态</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: '2024年糖尿病临床研究分享', dr: '王建国 (主治医师)', amount: '¥2,800', status: '待审批', statusCol: 'text-orange-600 bg-orange-50' },
                { name: '默沙东HPV疫苗专题研讨', dr: '赵敏 (副教授)', amount: '¥4,500', status: '已通过', statusCol: 'text-emerald-600 bg-emerald-50' },
                { name: '罕见病规范化诊疗巡讲', dr: '陈实 (主任)', amount: '¥3,200', status: '已打款', statusCol: 'text-blue-600 bg-blue-50' },
                { name: '高血压药物不良反应分析', dr: '孙芳 (主治)', amount: '¥1,500', status: '资料待补', statusCol: 'text-slate-500 bg-slate-100' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-800 text-sm">{row.name}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">ID: PRJ-202405-00{i+1}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{row.dr}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-800">{row.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${row.statusCol}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:text-blue-800 font-bold text-sm">详情</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex justify-center">
          <button className="text-xs text-slate-500 font-medium hover:text-blue-600">加载更多记录...</button>
        </div>
      </div>
    </div>
  );
};

export default PharmaView;


import React, { useState } from 'react';
import { X, ShieldCheck, PenTool, CheckCircle2, RotateCcw, Smartphone, Calendar, ChevronRight } from 'lucide-react';

interface ContractModalProps {
  onClose: () => void;
  onSuccess: (taskId: string) => void;
}

const ContractModal: React.FC<ContractModalProps> = ({ onClose, onSuccess }) => {
  const [step, setStep] = useState<'VERIFY' | 'SIGN' | 'CA_GENERATING' | 'SUCCESS'>('VERIFY');

  const handleNext = () => {
    if (step === 'VERIFY') setStep('SIGN');
    else if (step === 'SIGN') {
      setStep('CA_GENERATING');
      setTimeout(() => setStep('SUCCESS'), 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] bg-brand-deep/80 backdrop-blur-md flex items-end sm:items-center justify-center">
      <div className="bg-white w-full max-w-2xl rounded-t-[3rem] sm:rounded-[3rem] overflow-hidden flex flex-col shadow-2xl animate-in slide-in-from-bottom duration-500 h-[90vh] sm:h-auto">
        
        <div className="px-8 py-6 border-b border-slate-50 flex justify-between items-center bg-white sticky top-0 z-20">
          <h3 className="font-black text-brand-deep text-lg">数字协议签署</h3>
          <button onClick={onClose} className="p-2 bg-slate-50 rounded-full transition-colors text-slate-400">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {step === 'VERIFY' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="bg-brand-deep/5 rounded-3xl p-6 border border-brand-deep/10 text-center">
                 <p className="text-[10px] text-brand-deep font-black uppercase tracking-[0.2em] mb-2 opacity-60">项目课酬总额</p>
                 <h2 className="text-4xl font-black text-brand-deep tracking-tighter">¥ 3,500.00</h2>
                 <p className="text-[10px] text-brand-rose font-black mt-2">已由甲方代扣代缴个人所得税</p>
              </div>

              <div className="space-y-4">
                 <div className="flex items-center gap-3">
                   <div className="w-2 h-2 bg-brand-light rounded-full"></div>
                   <h4 className="font-black text-slate-700">签署主体核实</h4>
                 </div>
                 <div className="space-y-3">
                    <div className="bg-slate-50 rounded-2xl p-4 flex justify-between border border-slate-100">
                       <span className="text-slate-400 text-[11px] font-bold">甲方</span>
                       <span className="text-[11px] font-black text-brand-deep">某某制药 (PAC认证单位)</span>
                    </div>
                    <div className="bg-slate-50 rounded-2xl p-4 flex justify-between border border-slate-100">
                       <span className="text-slate-400 text-[11px] font-bold">签署流水号</span>
                       <span className="text-[11px] font-black text-brand-deep font-mono">PAC-2405-X92</span>
                    </div>
                 </div>
              </div>

              <div className="bg-brand-rose/5 p-5 rounded-3xl border border-brand-rose/10 flex items-start gap-4">
                 <ShieldCheck className="text-brand-rose shrink-0" />
                 <p className="text-[11px] text-brand-rose font-black leading-relaxed">
                   本次签署受《电子签名法》保护。签署后将固化哈希值并在公证处同步存档，具有完整法律效力。
                 </p>
              </div>
            </div>
          )}

          {step === 'SIGN' && (
            <div className="space-y-6 flex flex-col h-full animate-in slide-in-from-right">
              <div className="flex-1 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center relative shadow-inner overflow-hidden group">
                 <PenTool size={64} className="text-slate-200" />
                 <p className="text-[11px] font-black text-slate-300 mt-4">请于此区域完成临摹手写签名</p>
                 <div className="absolute top-4 right-4 bg-brand-deep text-white px-4 py-1.5 rounded-full text-[10px] font-black shadow-lg">手写签署区</div>
              </div>
              <div className="flex justify-between items-center">
                 <div className="flex items-center gap-1 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                    <ShieldCheck size={14} /> CA Protected
                 </div>
                 <button className="text-xs font-black text-brand-rose flex items-center gap-1 active:scale-95 transition-all">
                    <RotateCcw size={14} /> 重写签名
                 </button>
              </div>
            </div>
          )}

          {step === 'CA_GENERATING' && (
            <div className="py-20 flex flex-col items-center justify-center space-y-6">
              <div className="w-20 h-20 border-4 border-brand-light/20 border-t-brand-light rounded-full animate-spin"></div>
              <div className="text-center">
                <h4 className="font-black text-brand-deep text-lg">正在上链存证</h4>
                <p className="text-[11px] text-slate-400 mt-2 font-bold tracking-widest uppercase">Encryption & Timestamping...</p>
              </div>
            </div>
          )}

          {step === 'SUCCESS' && (
            <div className="py-20 flex flex-col items-center justify-center space-y-8 animate-in zoom-in-95">
              <div className="w-28 h-28 bg-brand-deep text-white rounded-full flex items-center justify-center shadow-3xl shadow-brand-deep/30">
                <CheckCircle2 size={64} strokeWidth={3} />
              </div>
              <div className="text-center space-y-2">
                <h4 className="text-3xl font-black text-brand-deep">签署成功</h4>
                <p className="text-slate-400 text-sm font-bold">协议已同步存证，您可以随时下载副本</p>
              </div>
            </div>
          )}
        </div>

        <div className="p-8 bg-white border-t border-slate-50">
          {step !== 'CA_GENERATING' && step !== 'SUCCESS' && (
            <div className="flex gap-4">
              <button onClick={onClose} className="flex-1 py-4 bg-slate-50 text-slate-400 rounded-2xl font-black transition-all">取消</button>
              <button 
                onClick={handleNext}
                className={`flex-[2] py-4 text-white rounded-2xl font-black shadow-xl transition-all active:scale-95 ${
                  step === 'VERIFY' ? 'bg-brand-deep' : 'bg-brand-rose'
                }`}
              >
                {step === 'VERIFY' ? '下一步：确认签署' : '确认签署并提交'}
              </button>
            </div>
          )}
          {step === 'SUCCESS' && (
            <button onClick={() => onSuccess("TASK-001")} className="w-full py-4 bg-brand-deep text-white rounded-2xl font-black shadow-xl active:scale-95 transition-all">完成并关闭</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContractModal;

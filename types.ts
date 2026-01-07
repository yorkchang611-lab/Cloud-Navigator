
export enum UserRole {
  DOCTOR = 'DOCTOR',           // 111 - 医生端
  COORDINATOR = 'COORDINATOR', // 112 - 统筹端 (基金会/协会)
  AGENCY = 'AGENCY'            // 113 - 执行端 (服务商)
}

export enum TaskStatus {
  PENDING_SIGN = 'PENDING_SIGN',   
  SIGNING = 'SIGNING',             
  COMPLIANCE_CHECK = 'CHECKING',   
  PAYMENT_PROCESSING = 'PAYING',   
  COMPLETED = 'COMPLETED',         
  REJECTED = 'REJECTED'            
}

export const StatusMap: Record<TaskStatus, { label: string; color: string }> = {
  [TaskStatus.PENDING_SIGN]: { label: '待签约', color: 'bg-orange-100 text-orange-600' },
  [TaskStatus.SIGNING]: { label: '签署中', color: 'bg-blue-100 text-blue-600 animate-pulse' },
  [TaskStatus.COMPLIANCE_CHECK]: { label: '合规审计', color: 'bg-indigo-100 text-indigo-600' },
  [TaskStatus.PAYMENT_PROCESSING]: { label: '拨付中', color: 'bg-purple-100 text-purple-600' },
  [TaskStatus.COMPLETED]: { label: '已完成', color: 'bg-emerald-100 text-emerald-600' },
  [TaskStatus.REJECTED]: { label: '已驳回', color: 'bg-red-100 text-red-600' }
};

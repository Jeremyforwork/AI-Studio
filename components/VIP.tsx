import React from 'react';
import { User, VIPType } from '../types';
import { Crown, Check, ShieldCheck, Zap } from 'lucide-react';

interface VIPProps {
  user: User;
  onPurchase: (type: VIPType, durationDays: number | 'lifetime') => void;
}

const VIP: React.FC<VIPProps> = ({ user, onPurchase }) => {
  const plans = [
    { type: VIPType.MONTHLY, name: '30天 VIP', price: 18, oldPrice: 30, tag: '体验' },
    { type: VIPType.QUARTERLY, name: '60天 VIP', price: 38, oldPrice: 60, tag: '推荐' },
    { type: VIPType.LIFETIME, name: '永久 VIP', price: 88, oldPrice: 198, tag: '超值' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-amber-200 p-6 pt-10 pb-16 relative overflow-hidden">
        <div className="relative z-10">
            <h1 className="text-2xl font-bold flex items-center gap-2">
                <Crown className="fill-current" />
                安行驾考 VIP
            </h1>
            <p className="text-sm text-amber-200/60 mt-2">解锁全部考题，助您快速拿证</p>
        </div>
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-amber-500/20 rounded-full blur-3xl"></div>
      </div>

      {/* Content Container */}
      <div className="px-4 -mt-10 relative z-20">
        
        {/* User Status Card */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`} alt="avatar" />
                </div>
                <div>
                    <div className="font-bold text-gray-800">{user.username}</div>
                    <div className="text-xs text-gray-500">
                        {user.vipType === VIPType.NONE ? '当前未开通会员' : `您的 ${user.vipType} 到期: ${new Date(user.vipExpiry!).toLocaleDateString()}`}
                    </div>
                </div>
            </div>
            {user.vipType !== VIPType.NONE && <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded font-bold">已开通</span>}
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-3 gap-4 mb-8">
            {[
                { icon: <ShieldCheck size={20}/>, t1: '真题保障', t2: '实时更新' },
                { icon: <Zap size={20}/>, t1: '无限刷题', t2: '打破限制' },
                { icon: <Crown size={20}/>, t1: '考前密卷', t2: '独家预测' },
            ].map((b, i) => (
                <div key={i} className="flex flex-col items-center text-center">
                    <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mb-2">
                        {b.icon}
                    </div>
                    <span className="text-xs font-bold text-gray-700">{b.t1}</span>
                    <span className="text-[10px] text-gray-400">{b.t2}</span>
                </div>
            ))}
        </div>

        {/* Plans */}
        <h3 className="font-bold text-gray-800 mb-4 text-lg">选择会员套餐</h3>
        <div className="space-y-4">
            {plans.map((plan) => (
                <div 
                    key={plan.name}
                    onClick={() => onPurchase(plan.type, plan.type === VIPType.LIFETIME ? 'lifetime' : (plan.type === VIPType.MONTHLY ? 30 : 60))}
                    className="group bg-white rounded-2xl p-1 border-2 border-transparent hover:border-amber-400 transition-all cursor-pointer shadow-sm relative overflow-hidden"
                >
                    {/* Ribbon */}
                    <div className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] px-2 py-1 rounded-bl-lg font-bold">
                        {plan.tag}
                    </div>

                    <div className="flex items-center justify-between p-4">
                        <div>
                            <h4 className="font-bold text-lg text-gray-800">{plan.name}</h4>
                            <p className="text-xs text-gray-400 line-through">原价 ¥{plan.oldPrice}</p>
                        </div>
                        <div className="flex items-end gap-1">
                            <span className="text-sm font-bold text-amber-600 mb-1">¥</span>
                            <span className="text-3xl font-extrabold text-amber-600">{plan.price}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default VIP;
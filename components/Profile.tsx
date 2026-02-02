import React, { useState } from 'react';
import { User, VIPType } from '../types';
import { User as UserIcon, Settings, ChevronRight, LogOut, Phone, CreditCard } from 'lucide-react';

interface ProfileProps {
  user: User;
  onUpdateUser: (updates: Partial<User>) => void;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdateUser, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(user.username);
  const [phoneInput, setPhoneInput] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if(phoneInput.length === 11) {
        onUpdateUser({ 
            isLoggedIn: true, 
            phone: phoneInput, 
            username: `User_${phoneInput.slice(-4)}` 
        });
    }
  };

  const saveName = () => {
    onUpdateUser({ username: tempName });
    setIsEditing(false);
  };

  if (!user.isLoggedIn) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-white">
            <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-xl text-white">
                <UserIcon size={40} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">欢迎来到安行驾考</h2>
            <p className="text-gray-500 mb-8 text-center text-sm">登录同步刷题记录，尊享VIP服务</p>

            <form onSubmit={handleLogin} className="w-full max-w-sm space-y-4">
                <div>
                    <label className="block text-xs text-gray-400 mb-1 ml-1">手机号码</label>
                    <div className="flex items-center bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
                        <Phone size={18} className="text-gray-400 mr-3" />
                        <input 
                            type="tel" 
                            value={phoneInput}
                            onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g,'').slice(0,11))}
                            placeholder="请输入11位手机号"
                            className="bg-transparent w-full outline-none text-gray-800 font-medium"
                        />
                    </div>
                </div>
                <button 
                    type="submit" 
                    disabled={phoneInput.length !== 11}
                    className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg shadow-lg disabled:opacity-50 disabled:shadow-none"
                >
                    立即登录
                </button>
            </form>
            <p className="mt-6 text-xs text-gray-300">点击登录即代表同意《用户协议》</p>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header Profile */}
      <div className="bg-white p-6 pt-12 pb-8 flex items-center gap-4 shadow-sm">
        <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden border-2 border-primary">
             <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`} alt="avatar" />
        </div>
        <div className="flex-1">
            {isEditing ? (
                <div className="flex items-center gap-2">
                    <input 
                        className="border border-primary rounded px-2 py-1 text-lg font-bold w-32"
                        value={tempName}
                        onChange={e => setTempName(e.target.value)}
                    />
                    <button onClick={saveName} className="text-sm text-primary font-bold">保存</button>
                </div>
            ) : (
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2" onClick={() => setIsEditing(true)}>
                    {user.username}
                    <Settings size={14} className="text-gray-400" />
                </h2>
            )}
            <p className="text-gray-400 text-sm mt-1">{user.phone}</p>
        </div>
        {user.vipType !== VIPType.NONE ? (
             <div className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                 <img src="https://cdn-icons-png.flaticon.com/512/6941/6941697.png" className="w-4 h-4" alt="vip"/>
                 VIP会员
             </div>
        ) : (
            <div className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-xs font-bold">
                普通用户
            </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 bg-white mt-1 py-6 divide-x divide-gray-100">
        <div className="text-center">
            <div className="text-xl font-bold text-gray-800">{user.questionsAnswered}</div>
            <div className="text-xs text-gray-400 mt-1">已刷题</div>
        </div>
        <div className="text-center">
            <div className="text-xl font-bold text-gray-800">0</div>
            <div className="text-xs text-gray-400 mt-1">错题本</div>
        </div>
        <div className="text-center">
            <div className="text-xl font-bold text-gray-800">0</div>
            <div className="text-xs text-gray-400 mt-1">收藏</div>
        </div>
      </div>

      {/* Menu List */}
      <div className="mt-4 px-4 space-y-3">
        {[
            { label: '我的订单', icon: <CreditCard size={20}/> },
            { label: '清除缓存', icon: <Settings size={20}/> },
        ].map((item, i) => (
            <div key={i} className="bg-white p-4 rounded-xl flex items-center justify-between shadow-sm active:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3 text-gray-700">
                    <span className="text-gray-400">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                </div>
                <ChevronRight size={18} className="text-gray-300" />
            </div>
        ))}

        <div 
            onClick={onLogout}
            className="bg-white p-4 rounded-xl flex items-center justify-between shadow-sm mt-8 text-red-500 active:bg-red-50"
        >
            <div className="flex items-center gap-3">
                <LogOut size={20} />
                <span className="font-medium">退出登录</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
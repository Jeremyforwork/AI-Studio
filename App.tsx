import React, { useState, useEffect } from 'react';
import { User, Tab, Subject, VIPType } from './types';
import Home from './components/Home';
import Quiz from './components/Quiz';
import VIP from './components/VIP';
import Profile from './components/Profile';
import { Home as HomeIcon, Crown, User as UserIcon } from 'lucide-react';

const App: React.FC = () => {
  // --- Global State ---
  const [currentTab, setCurrentTab] = useState<Tab>(Tab.HOME);
  const [subject, setSubject] = useState<Subject>(Subject.ONE);
  
  const [user, setUser] = useState<User>(() => {
    // Try to load from localStorage
    const saved = localStorage.getItem('anxing_user');
    return saved ? JSON.parse(saved) : {
        isLoggedIn: false,
        phone: '',
        username: '学员_001',
        vipType: VIPType.NONE,
        vipExpiry: null,
        questionsAnswered: 0
    };
  });

  // Persist User State
  useEffect(() => {
    localStorage.setItem('anxing_user', JSON.stringify(user));
  }, [user]);

  // --- Handlers ---
  const handleUpdateUser = (updates: Partial<User>) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  const handleIncrementCount = () => {
    setUser(prev => ({
        ...prev,
        questionsAnswered: prev.questionsAnswered + 1
    }));
  };

  const handlePurchaseVIP = (type: VIPType, durationDays: number | 'lifetime') => {
    if(!user.isLoggedIn) {
        setCurrentTab(Tab.PROFILE);
        alert("请先登录");
        return;
    }

    // Mock Payment Process
    const confirm = window.confirm(`确认支付并开通 ${type}?`);
    if (confirm) {
        let expiry: number;
        if (durationDays === 'lifetime') {
            expiry = 9999999999999; // Far future
        } else {
            const now = Date.now();
            const currentExpiry = user.vipExpiry && user.vipExpiry > now ? user.vipExpiry : now;
            expiry = currentExpiry + (durationDays * 24 * 60 * 60 * 1000);
        }

        handleUpdateUser({
            vipType: type,
            vipExpiry: expiry
        });
        alert("支付成功！会员已开通。");
        setCurrentTab(Tab.HOME);
    }
  };

  // --- Navigation Layout ---
  const renderContent = () => {
    switch (currentTab) {
      case Tab.HOME:
        return <Home 
            currentSubject={subject} 
            setSubject={setSubject} 
            startQuiz={() => setCurrentTab(Tab.QUIZ)} 
            user={user}
        />;
      case Tab.QUIZ:
        return <Quiz 
            subject={subject} 
            user={user} 
            onExit={() => setCurrentTab(Tab.HOME)} 
            onIncrementCount={handleIncrementCount}
            onGoToVip={() => setCurrentTab(Tab.VIP)}
        />;
      case Tab.VIP:
        return <VIP user={user} onPurchase={handlePurchaseVIP} />;
      case Tab.PROFILE:
        return <Profile 
            user={user} 
            onUpdateUser={handleUpdateUser} 
            onLogout={() => setUser({ ...user, isLoggedIn: false, phone: '', vipType: VIPType.NONE })}
        />;
      default:
        return <div>Error</div>;
    }
  };

  // Hide tab bar on Quiz view
  const showTabBar = currentTab !== Tab.QUIZ;

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl relative overflow-hidden font-sans">
      {renderContent()}

      {showTabBar && (
        <div className="fixed bottom-0 max-w-md w-full bg-white border-t border-gray-100 flex justify-around items-center py-2 pb-6 z-40">
          <button 
            onClick={() => setCurrentTab(Tab.HOME)}
            className={`flex flex-col items-center gap-1 w-1/3 ${currentTab === Tab.HOME ? 'text-primary' : 'text-gray-400'}`}
          >
            <HomeIcon size={24} strokeWidth={currentTab === Tab.HOME ? 2.5 : 2} />
            <span className="text-[10px] font-bold">首页</span>
          </button>
          
          <button 
            onClick={() => setCurrentTab(Tab.VIP)}
            className={`flex flex-col items-center gap-1 w-1/3 ${currentTab === Tab.VIP ? 'text-primary' : 'text-gray-400'}`}
          >
             <div className={`p-1 rounded-full ${currentTab === Tab.VIP ? 'bg-orange-50' : ''}`}>
                <Crown size={24} strokeWidth={currentTab === Tab.VIP ? 2.5 : 2} />
             </div>
            <span className="text-[10px] font-bold">会员</span>
          </button>

          <button 
            onClick={() => setCurrentTab(Tab.PROFILE)}
            className={`flex flex-col items-center gap-1 w-1/3 ${currentTab === Tab.PROFILE ? 'text-primary' : 'text-gray-400'}`}
          >
            <UserIcon size={24} strokeWidth={currentTab === Tab.PROFILE ? 2.5 : 2} />
            <span className="text-[10px] font-bold">我的</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
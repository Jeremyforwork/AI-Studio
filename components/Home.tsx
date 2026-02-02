import React from 'react';
import { Subject, User } from '../types';
import { RotateCw, ChevronRight, FileText, BookOpen, AlertTriangle, PieChart, Shield, LayoutGrid } from 'lucide-react';

interface HomeProps {
  currentSubject: Subject;
  setSubject: (s: Subject) => void;
  startQuiz: () => void;
  user: User;
}

const Home: React.FC<HomeProps> = ({ currentSubject, setSubject, startQuiz, user }) => {
  return (
    <div className="pb-24 pt-4 px-4">
      {/* Header Info */}
      <div className="flex justify-between items-center mb-6 text-gray-500 text-sm">
        <div>
          <span className="bg-gray-200 px-2 py-1 rounded text-xs mr-2">深圳</span>
          <span>已更新至 2026年 01月 深圳市 题库</span>
        </div>
        <RotateCw size={16} />
      </div>

      {/* Subject Tabs */}
      <div className="flex justify-between bg-white p-1 rounded-full shadow-sm mb-6">
        {[
            { id: Subject.ONE, label: '科一' },
            { id: 'S2', label: '科二' },
            { id: 'S3', label: '科三' },
            { id: Subject.FOUR, label: '科四' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
                if(tab.id === Subject.ONE || tab.id === Subject.FOUR) {
                    setSubject(tab.id as Subject);
                }
            }}
            className={`flex-1 py-2 rounded-full text-sm font-bold transition-all ${
              (currentSubject === tab.id || (tab.id !== Subject.ONE && tab.id !== Subject.FOUR && false)) // Visual only for S2/S3
                ? 'bg-gradient-to-r from-orange-400 to-orange-500 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
        <div className="flex items-center px-3 text-xs text-gray-400 border-l border-gray-200">
           扣满12分
        </div>
      </div>

      {/* Main Action Circles */}
      <div className="flex justify-between gap-4 mb-8">
        <div className="relative flex-1 aspect-square rounded-full bg-gradient-to-b from-cyan-200 to-cyan-50 border-4 border-white shadow-xl flex flex-col items-center justify-center p-4" onClick={() => {}}>
           <div className="bg-cyan-400 text-white p-3 rounded-xl mb-2 shadow-lg">
             <BookOpen size={28} />
           </div>
           <span className="font-bold text-gray-700">考试技巧讲解</span>
        </div>

        <div 
          onClick={startQuiz}
          className="relative flex-1 aspect-square rounded-full bg-gradient-to-b from-blue-400 to-blue-500 border-4 border-white shadow-xl flex flex-col items-center justify-center p-4 active:scale-95 transition-transform cursor-pointer"
        >
           <div className="bg-white text-blue-500 p-3 rounded-xl mb-2 shadow-md">
             <FileText size={28} />
           </div>
           <span className="font-bold text-white text-lg">开始刷题</span>
           <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full border-2 border-white">推荐</div>
        </div>
      </div>

      {/* Grid Menu */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          { icon: <LayoutGrid className="text-orange-400" />, label: '速成500题' },
          { icon: <FileText className="text-orange-400" />, label: '模拟考试' },
          { icon: <PieChart className="text-orange-400" />, label: '模拟成绩' },
          { icon: <AlertTriangle className="text-orange-400" />, label: '错题·收藏' },
        ].map((item, idx) => (
          <div key={idx} className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center border border-orange-100">
              {item.icon}
            </div>
            <span className="text-xs text-gray-600 font-medium">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Strengthen Training */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">强化训练</h3>
        <div className="grid grid-cols-4 gap-4">
             {[
                { label: '考前秘卷', color: 'bg-orange-100', iconColor: 'text-orange-500' },
                { label: '难题攻克', color: 'bg-pink-100', iconColor: 'text-pink-500' },
                { label: '分类练习', color: 'bg-orange-100', iconColor: 'text-orange-500', badge: '新规' },
                { label: '图标速记', color: 'bg-red-100', iconColor: 'text-red-500' },
            ].map((item, i) => (
                <div key={i} className="flex flex-col items-center relative">
                    {item.badge && (
                        <span className="absolute -top-2 right-0 bg-orange-500 text-white text-[10px] px-1 rounded">{item.badge}</span>
                    )}
                    <div className={`w-10 h-10 ${item.color} rounded-lg mb-2 flex items-center justify-center`}>
                        <div className={`w-5 h-5 ${item.color} brightness-90 rounded-sm`}></div>
                    </div>
                    <span className="text-xs text-gray-600">{item.label}</span>
                </div>
            ))}
        </div>
      </div>

      {/* Banner */}
      <div className="bg-blue-100 rounded-2xl p-4 flex justify-between items-center relative overflow-hidden">
        <div className="z-10">
          <h4 className="font-bold text-lg text-slate-800 mb-1">科目一真实考场模拟</h4>
          <p className="text-xs text-slate-500 mb-3">还原考场出题规则<br/>了解考试界面操作</p>
          <button className="bg-blue-600 text-white text-xs px-4 py-1.5 rounded-full font-bold">
            立即去 >
          </button>
        </div>
        <div className="w-24 h-24 bg-blue-200 rounded-lg rotate-12 absolute -right-4 top-2 opacity-50"></div>
        <div className="w-20 h-20 bg-white rounded-lg rotate-12 absolute right-2 top-4 shadow-lg flex flex-col p-2">
            <div className="h-2 w-full bg-gray-200 mb-1"></div>
            <div className="h-2 w-2/3 bg-gray-200 mb-1"></div>
        </div>
      </div>
    </div>
  );
};

export default Home;
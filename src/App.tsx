import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Calendar, 
  Wallet, 
  Heart, 
  LayoutDashboard, 
  CheckSquare, 
  Vote, 
  FileText, 
  Trophy, 
  Settings,
  Menu,
  X,
  ChevronRight,
  Bell,
  LogOut,
  Plus,
  Search,
  MapPin,
  TrendingUp,
  Award,
  QrCode,
  Camera,
  Edit2,
  Trash2,
  UserMinus,
  UserCheck,
  Check,
  Skull,
  Globe,
  MoreVertical,
  Download,
  Upload,
  FileDown,
  FileUp,
  ArrowLeft,
  ListTodo,
  BarChart3,
  Mail,
  Cpu,
  CreditCard,
  Lock,
  Shield,
  Printer,
  ShieldAlert,
  PieChart as PieChartIcon
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell, Legend 
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { Member, DashboardStats, WelfareRequest, Election, Candidate } from './types';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { QRCodeSVG } from 'qrcode.react';
import Papa from 'papaparse';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { GoogleGenAI, Type } from "@google/genai";

// Components
const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen, settings }: any) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', color: 'text-blue-500' },
    { id: 'members', icon: Users, label: 'Members', color: 'text-purple-500' },
    { id: 'tasks', icon: ListTodo, label: 'Tasks', color: 'text-pink-500' },
    { id: 'attendance', icon: Calendar, label: 'Attendance', color: 'text-amber-500' },
    { id: 'finance', icon: Wallet, label: 'Finance', color: 'text-emerald-500' },
    { id: 'welfare', icon: Heart, label: 'Welfare', color: 'text-rose-500' },
    { id: 'projects', icon: CheckSquare, label: 'Projects', color: 'text-cyan-500' },
    { id: 'voting', icon: Vote, label: 'Voting', color: 'text-orange-500' },
    { id: 'reports', icon: FileText, label: 'Reports', color: 'text-indigo-500' },
    { id: 'gamification', icon: Trophy, label: 'Rewards', color: 'text-yellow-500' },
    { id: 'settings', icon: Settings, label: 'Settings', color: 'text-slate-500' },
  ];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-yoruba-indigo/40 backdrop-blur-md z-[60] lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.aside 
        initial={false}
        animate={{ 
          width: isOpen ? 280 : 88,
          x: isOpen ? 0 : (window.innerWidth < 1024 ? -280 : 0)
        }}
        className={`fixed left-0 top-0 h-full bg-yoruba-indigo text-white z-[70] shadow-2xl overflow-hidden transition-all duration-500 ease-[0.23, 1, 0.32, 1] ${
          !isOpen && 'lg:translate-x-0'
        }`}
      >
        <div className="p-6 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-4">
            <motion.div 
              whileHover={{ rotate: 180 }}
              className="w-12 h-12 bg-yoruba-gold rounded-2xl flex items-center justify-center font-serif font-bold text-yoruba-indigo text-2xl shadow-lg shadow-yoruba-gold/20"
            >
              {settings.community_name.split(' ').map((w: string) => w[0]).join('').slice(0, 3)}
            </motion.div>
            {isOpen && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-serif font-bold text-xl whitespace-nowrap overflow-hidden text-ellipsis max-w-[160px]"
              >
                {settings.community_name}
              </motion.span>
            )}
          </div>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 hover:bg-white/10 rounded-xl transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="mt-8 px-4 space-y-2 overflow-y-auto max-h-[calc(100vh-200px)] custom-scrollbar">
          {menuItems.map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setActiveTab(item.id);
                if (window.innerWidth < 1024) setIsOpen(false);
              }}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 relative group ${
                activeTab === item.id 
                  ? 'nav-item-active font-bold' 
                  : 'hover:bg-white/5 text-white/50 hover:text-white'
              }`}
            >
              <item.icon 
                size={24} 
                className={activeTab === item.id ? 'text-white' : item.color}
                strokeWidth={activeTab === item.id ? 2.5 : 2} 
              />
              {(isOpen || window.innerWidth < 1024) && (
                <span className="text-sm tracking-wide font-medium">{item.label}</span>
              )}
              {activeTab === item.id && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute left-0 w-1.5 h-8 bg-yoruba-gold rounded-r-full"
                />
              )}
            </motion.button>
          ))}
        </nav>

        <div className="absolute bottom-8 left-4 right-4">
          <button className="w-full flex items-center gap-4 p-4 text-white/40 hover:text-white hover:bg-white/5 rounded-2xl transition-all group">
            <LogOut size={24} className="group-hover:text-red-400 transition-colors" />
            {isOpen && <span className="text-sm font-bold">Logout</span>}
          </button>
        </div>
      </motion.aside>
    </>
  );
};

const Dashboard = ({ stats, setActiveTab, settings, birthdays }: { stats: DashboardStats, setActiveTab: (tab: string) => void, settings: any, birthdays: { today: any[], upcoming: any[] } }) => {
  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-5xl font-serif font-bold text-yoruba-indigo tracking-tight">
            E kaabo, <span className="text-yoruba-gold">Admin</span>
          </h1>
          <p className="text-slate-500 font-bold mt-2 flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            {settings.community_name} Portal • {new Date().toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </motion.div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={async () => {
              const res = await fetch('/api/auth/url');
              const { url } = await res.json();
              window.open(url, 'google_auth', 'width=600,height=600');
            }}
            className="flex-1 md:flex-none px-6 py-3.5 bg-white border border-slate-200 rounded-[1.25rem] text-sm font-bold flex items-center justify-center gap-3 hover:bg-slate-50 transition-all shadow-sm group"
          >
            <Settings size={18} className="group-hover:rotate-90 transition-transform duration-500" /> Connect Google
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.1, rotate: 10 }}
            className="p-3.5 bg-white rounded-2xl shadow-sm border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all relative"
          >
            <Bell size={22} />
            <span className="absolute top-2 right-2 w-3 h-3 bg-red-500 border-2 border-white rounded-full" />
          </motion.button>
          <div className="flex items-center gap-4 bg-white p-2 pr-6 rounded-[1.5rem] shadow-sm border border-slate-200">
            <div className="w-11 h-11 bg-yoruba-indigo rounded-2xl flex items-center justify-center text-white font-bold shadow-lg">A</div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-yoruba-indigo leading-none">Admin User</p>
              <p className="text-[11px] text-slate-400 font-bold mt-1 uppercase tracking-wider">Administrator</p>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { id: 'members', label: 'Total Members', value: stats.totalMembers, icon: Users, gradient: 'vibrant-gradient-1', iconColor: 'text-blue-100' },
          { id: 'tasks', label: 'Pending Tasks', value: stats.pendingTasks, icon: ListTodo, gradient: 'vibrant-gradient-2', iconColor: 'text-purple-100' },
          { id: 'finance', label: 'Financial Balance', value: `₦${stats.totalBalance.toLocaleString()}`, icon: Wallet, gradient: 'vibrant-gradient-3', iconColor: 'text-pink-100' },
          { id: 'attendance', label: 'Attendance Rate', value: '84%', icon: Calendar, gradient: 'vibrant-gradient-4', iconColor: 'text-amber-100' },
        ].map((card, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1, type: 'spring', stiffness: 100 }}
            onClick={() => setActiveTab(card.id)}
            className={`${card.gradient} p-8 rounded-[2.5rem] group cursor-pointer shadow-xl relative overflow-hidden`}
          >
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
            <div className="flex justify-between items-start mb-8 relative z-10">
              <div className={`p-4 rounded-2xl bg-white/20 backdrop-blur-md ${card.iconColor} transition-transform group-hover:rotate-12`}>
                <card.icon size={28} strokeWidth={2.5} />
              </div>
              <div className="bg-white/20 backdrop-blur-md text-white px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1.5">
                <TrendingUp size={14} /> +2.4%
              </div>
            </div>
            <p className="text-xs font-bold text-white/70 uppercase tracking-[0.15em] relative z-10">{card.label}</p>
            <h3 className="text-4xl font-bold text-white mt-3 tracking-tight relative z-10">{card.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card rounded-3xl p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-serif font-bold text-yoruba-indigo">Recent Activity</h3>
            <button className="text-yoruba-gold font-bold text-sm flex items-center gap-1">
              View All <ChevronRight size={16} />
            </button>
          </div>
          <div className="space-y-6">
            {[
              { type: 'Member', action: 'New member registered: Adebayo Olusegun', time: '2 hours ago' },
              { type: 'Finance', action: 'Monthly contribution received from 12 members', time: '5 hours ago' },
              { type: 'Project', action: 'New project proposed: Community Borehole', time: '1 day ago' },
              { type: 'Welfare', action: 'Welfare support approved for Mr. Adeyemi', time: '2 days ago' },
            ].map((activity, i) => (
              <div key={i} className="flex items-center gap-4 p-4 hover:bg-yoruba-gold/5 rounded-2xl transition-colors">
                <div className="w-12 h-12 bg-yoruba-indigo/10 rounded-xl flex items-center justify-center text-yoruba-indigo">
                  {activity.type === 'Member' && <Users size={20} />}
                  {activity.type === 'Finance' && <Wallet size={20} />}
                  {activity.type === 'Project' && <CheckSquare size={20} />}
                  {activity.type === 'Welfare' && <Heart size={20} />}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-yoruba-indigo">{activity.action}</p>
                  <p className="text-xs text-gray-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-3xl p-8">
          <h3 className="text-xl font-serif font-bold text-yoruba-indigo mb-8">Birthday Celebrants</h3>
          <div className="space-y-6">
            {birthdays.today.length > 0 ? (
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                  Celebrating Today
                </p>
                {birthdays.today.map((member, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <div className="w-10 h-10 rounded-xl overflow-hidden shadow-sm">
                      {member.image_url ? (
                        <img src={member.image_url} alt={member.full_name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-yoruba-indigo text-white flex items-center justify-center font-bold">
                          {member.full_name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-yoruba-indigo text-sm">{member.full_name}</p>
                      <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">Happy Birthday! 🎂</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center border-2 border-dashed border-slate-100 rounded-2xl">
                <p className="text-xs text-slate-400 font-medium">No birthdays today</p>
              </div>
            )}

            {birthdays.upcoming.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Upcoming this week</p>
                {birthdays.upcoming.map((member, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-lg overflow-hidden opacity-60">
                      {member.image_url ? (
                        <img src={member.image_url} alt={member.full_name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-xs">
                          {member.full_name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-yoruba-indigo text-xs">{member.full_name}</p>
                      <p className="text-[10px] text-slate-400">{member.dob_month} {member.dob_day}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="glass-card rounded-3xl p-8">
          <h3 className="text-xl font-serif font-bold text-yoruba-indigo mb-8">Leaderboard</h3>
          <div className="space-y-6">
            {[
              { name: 'Chief Adeyemi', points: 1250, badge: 'Forum Pillar' },
              { name: 'Mrs. Balogun', points: 1100, badge: 'Community Star' },
              { name: 'Engr. Okunola', points: 950, badge: 'Consistent' },
              { name: 'Dr. Soyinka', points: 880, badge: 'Consistent' },
            ].map((user, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-8 h-8 font-bold text-yoruba-gold flex items-center justify-center">#{i+1}</div>
                <div className="flex-1">
                  <p className="font-bold text-yoruba-indigo text-sm">{user.name}</p>
                  <p className="text-xs text-yoruba-terracotta font-medium">{user.badge}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-yoruba-indigo">{user.points}</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">Points</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 bg-yoruba-indigo text-white rounded-xl font-bold text-sm hover:bg-yoruba-indigo/90 transition-colors">
            View Full Leaderboard
          </button>
        </div>
      </div>
    </div>
  );
};

const AddMemberModal = ({ isOpen, onClose, onMemberAdded, onReturnToDashboard }: any) => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    role: 'Member',
    occupation: '',
    image_url: '',
    dob_month: '',
    dob_year: '',
    dob_day: '',
    home_town: '',
    home_town_address: '',
    current_address: '',
    nok_name: '',
    nok_address: '',
    nok_phone: ''
  });

  const roles = [
    'Member',
    'Board of Trustee',
    'President',
    'Vice president',
    'General Secretary',
    'Assistant Secretary',
    'Financial secretary',
    'social welfare',
    'Chief Wipe',
    'Executive',
    'Admin'
  ];

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const years = Array.from({ length: 100 }, (_, i) => (new Date().getFullYear() - i).toString());
  const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString());

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image_url: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        onMemberAdded();
        onClose();
        setFormData({
          full_name: '', email: '', phone: '', role: 'Member', occupation: '',
          image_url: '', dob_month: '', dob_year: '', dob_day: '',
          home_town: '', home_town_address: '', current_address: '',
          nok_name: '', nok_address: '', nok_phone: ''
        });
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to add member');
      }
    } catch (err) {
      alert('Error connecting to server');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md overflow-y-auto">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-white rounded-[2.5rem] p-8 max-w-3xl w-full shadow-2xl my-8"
      >
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={onReturnToDashboard}
              className="p-3 hover:bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-900 transition-all"
              title="Return to Dashboard"
            >
              <ArrowLeft size={24} />
            </button>
            <div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 tracking-tight">Register Member</h3>
              <p className="text-slate-400 text-xs mt-1">Create a new membership profile</p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-900 transition-all">
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-8 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 pb-3">Primary Details</h4>
              
              <div className="flex items-center gap-6 p-4 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="w-20 h-20 bg-white rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden relative group transition-all hover:border-slate-300">
                  {formData.image_url ? (
                    <img src={formData.image_url} className="w-full h-full object-cover" alt="Preview" />
                  ) : (
                    <Camera className="text-slate-300" size={24} />
                  )}
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-slate-700">Profile Photo</p>
                  <p className="text-[10px] text-slate-400 mt-1">Click to upload member portrait</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.full_name}
                    onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    placeholder="Enter full name"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Occupation</label>
                  <input 
                    type="text" 
                    value={formData.occupation}
                    onChange={(e) => setFormData({...formData, occupation: e.target.value})}
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    placeholder="e.g. Civil Servant, Engineer"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Role</label>
                    <select 
                      value={formData.role}
                      onChange={(e) => setFormData({...formData, role: e.target.value})}
                      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    >
                      {roles.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Phone</label>
                    <input 
                      required
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                      placeholder="Phone number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Email Address</label>
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    placeholder="email@example.com"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 pb-3">Background & Address</h4>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Home Town</label>
                  <input 
                    type="text" 
                    value={formData.home_town}
                    onChange={(e) => setFormData({...formData, home_town: e.target.value})}
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    placeholder="Enter home town"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Residential Address</label>
                  <textarea 
                    rows={2}
                    value={formData.current_address}
                    onChange={(e) => setFormData({...formData, current_address: e.target.value})}
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all resize-none"
                    placeholder="Current address in Abuja"
                  />
                </div>

                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Next of Kin</h5>
                  <div className="space-y-3">
                    <input 
                      type="text" 
                      placeholder="Full Name"
                      value={formData.nok_name}
                      onChange={(e) => setFormData({...formData, nok_name: e.target.value})}
                      className="w-full p-3 bg-white rounded-xl border border-slate-100 text-xs outline-none focus:ring-2 focus:ring-slate-900/5 transition-all"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input 
                        type="tel" 
                        placeholder="Phone"
                        value={formData.nok_phone}
                        onChange={(e) => setFormData({...formData, nok_phone: e.target.value})}
                        className="w-full p-3 bg-white rounded-xl border border-slate-100 text-xs outline-none focus:ring-2 focus:ring-slate-900/5 transition-all"
                      />
                      <input 
                        type="text" 
                        placeholder="Address"
                        value={formData.nok_address}
                        onChange={(e) => setFormData({...formData, nok_address: e.target.value})}
                        className="w-full p-3 bg-white rounded-xl border border-slate-100 text-xs outline-none focus:ring-2 focus:ring-slate-900/5 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">DOB Day</label>
                    <select 
                      value={formData.dob_day}
                      onChange={(e) => setFormData({...formData, dob_day: e.target.value})}
                      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    >
                      <option value="">Day</option>
                      {days.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">DOB Month</label>
                    <select 
                      value={formData.dob_month}
                      onChange={(e) => setFormData({...formData, dob_month: e.target.value})}
                      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    >
                      <option value="">Month</option>
                      {months.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">DOB Year</label>
                    <select 
                      value={formData.dob_year}
                      onChange={(e) => setFormData({...formData, dob_year: e.target.value})}
                      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    >
                      <option value="">Year</option>
                      {years.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-6">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-4 border border-slate-200 rounded-2xl font-bold text-slate-400 hover:bg-slate-50 transition-all"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="btn-primary flex-[2] flex items-center justify-center gap-2"
            >
              Register Member
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const EditMemberModal = ({ isOpen, onClose, member, onMemberUpdated, onReturnToDashboard }: any) => {
  const [formData, setFormData] = useState<any>(null);

  useEffect(() => {
    if (member) {
      setFormData({ ...member });
    }
  }, [member]);

  const roles = [
    'Member',
    'Board of Trustee',
    'President',
    'Vice president',
    'General Secretary',
    'Assistant Secretary',
    'Financial secretary',
    'social welfare',
    'Chief Wipe',
    'Executive',
    'Admin'
  ];

  const statuses = [
    'Active',
    'Suspended',
    'Deceased',
    'Out of Country'
  ];

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const years = Array.from({ length: 100 }, (_, i) => (new Date().getFullYear() - i).toString());
  const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString());

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image_url: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/members/${member.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        onMemberUpdated();
        onClose();
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to update member');
      }
    } catch (err) {
      alert('Error connecting to server');
    }
  };

  if (!isOpen || !formData) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md overflow-y-auto">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-white rounded-[2.5rem] p-8 max-w-3xl w-full shadow-2xl my-8"
      >
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={onReturnToDashboard}
              className="p-3 hover:bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-900 transition-all"
              title="Return to Dashboard"
            >
              <ArrowLeft size={24} />
            </button>
            <div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 tracking-tight">Edit Profile</h3>
              <p className="text-slate-400 text-xs mt-1">Update member information</p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-900 transition-all">
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-8 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 pb-3">Primary Details</h4>
              
              <div className="flex items-center gap-6 p-4 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="w-20 h-20 bg-white rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden relative group transition-all hover:border-slate-300">
                  {formData.image_url ? (
                    <img src={formData.image_url} className="w-full h-full object-cover" alt="Preview" />
                  ) : (
                    <Camera className="text-slate-300" size={24} />
                  )}
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-slate-700">Profile Photo</p>
                  <p className="text-[10px] text-slate-400 mt-1">Click to change portrait</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Member ID</label>
                  <input 
                    disabled
                    type="text" 
                    value={formData.id}
                    className="w-full p-4 bg-slate-100 rounded-2xl border border-slate-100 text-slate-400 font-mono text-xs outline-none cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.full_name}
                    onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Role</label>
                    <select 
                      value={formData.role}
                      onChange={(e) => setFormData({...formData, role: e.target.value})}
                      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    >
                      {roles.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Status</label>
                    <select 
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    >
                      {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Phone</label>
                    <input 
                      required
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Occupation</label>
                    <input 
                      type="text" 
                      value={formData.occupation}
                      onChange={(e) => setFormData({...formData, occupation: e.target.value})}
                      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Email Address</label>
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 pb-3">Background & Address</h4>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Home Town</label>
                  <input 
                    type="text" 
                    value={formData.home_town}
                    onChange={(e) => setFormData({...formData, home_town: e.target.value})}
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Residential Address</label>
                  <textarea 
                    rows={2}
                    value={formData.current_address}
                    onChange={(e) => setFormData({...formData, current_address: e.target.value})}
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all resize-none"
                  />
                </div>

                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Next of Kin</h5>
                  <div className="space-y-3">
                    <input 
                      type="text" 
                      placeholder="Full Name"
                      value={formData.nok_name}
                      onChange={(e) => setFormData({...formData, nok_name: e.target.value})}
                      className="w-full p-3 bg-white rounded-xl border border-slate-100 text-xs outline-none focus:ring-2 focus:ring-slate-900/5 transition-all"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input 
                        type="tel" 
                        placeholder="Phone"
                        value={formData.nok_phone}
                        onChange={(e) => setFormData({...formData, nok_phone: e.target.value})}
                        className="w-full p-3 bg-white rounded-xl border border-slate-100 text-xs outline-none focus:ring-2 focus:ring-slate-900/5 transition-all"
                      />
                      <input 
                        type="text" 
                        placeholder="Address"
                        value={formData.nok_address}
                        onChange={(e) => setFormData({...formData, nok_address: e.target.value})}
                        className="w-full p-3 bg-white rounded-xl border border-slate-100 text-xs outline-none focus:ring-2 focus:ring-slate-900/5 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">DOB Day</label>
                    <select 
                      value={formData.dob_day}
                      onChange={(e) => setFormData({...formData, dob_day: e.target.value})}
                      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    >
                      <option value="">Day</option>
                      {days.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">DOB Month</label>
                    <select 
                      value={formData.dob_month}
                      onChange={(e) => setFormData({...formData, dob_month: e.target.value})}
                      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    >
                      <option value="">Month</option>
                      {months.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">DOB Year</label>
                    <select 
                      value={formData.dob_year}
                      onChange={(e) => setFormData({...formData, dob_year: e.target.value})}
                      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    >
                      <option value="">Year</option>
                      {years.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-6">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-4 border border-slate-200 rounded-2xl font-bold text-slate-400 hover:bg-slate-50 transition-all"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="btn-primary flex-[2] flex items-center justify-center gap-2"
            >
              Save Changes
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const RecordTransactionModal = ({ isOpen, onClose, onTransactionAdded }: any) => {
  const [loading, setLoading] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [formData, setFormData] = useState({
    type: 'Expense',
    transaction_type: 'Purchase',
    pay_to: '',
    pay_for: '',
    category: 'Admin',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    receipt_url: ''
  });

  const handleScanReceipt = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setScanning(true);
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Data = (reader.result as string).split(',')[1];
        
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: [
            {
              parts: [
                { text: "Extract transaction details from this receipt. Return JSON with fields: amount (number), date (YYYY-MM-DD), description (string), vendor (string), category (string)." },
                { inlineData: { mimeType: file.type, data: base64Data } }
              ]
            }
          ],
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                amount: { type: Type.NUMBER },
                date: { type: Type.STRING },
                description: { type: Type.STRING },
                vendor: { type: Type.STRING },
                category: { type: Type.STRING }
              }
            }
          }
        });

        const data = JSON.parse(response.text || '{}');
        setFormData(prev => ({
          ...prev,
          amount: data.amount?.toString() || prev.amount,
          date: data.date || prev.date,
          description: data.description || prev.description,
          pay_to: data.vendor || prev.pay_to,
          category: data.category || prev.category
        }));
        setScanning(false);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error('Scan error:', err);
      setScanning(false);
      alert('Failed to scan receipt. Please enter details manually.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/finances', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          amount: parseFloat(formData.amount),
          recorded_by: 'Admin'
        })
      });
      if (res.ok) {
        onTransactionAdded();
        onClose();
        setFormData({
          type: 'Expense',
          transaction_type: 'Purchase',
          pay_to: '',
          pay_for: '',
          category: 'Admin',
          amount: '',
          description: '',
          date: new Date().toISOString().split('T')[0],
          receipt_url: ''
        });
      }
    } catch (err) {
      alert('Failed to record transaction');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl"
      >
        <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
          <div>
            <h3 className="text-2xl font-serif font-bold tracking-tight">Record Transaction</h3>
            <p className="text-slate-400 text-xs mt-1">Add new financial entry to ledger</p>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-white/10 rounded-2xl transition-all">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <label className="block text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-4">Smart Scan</label>
                <div className="relative">
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleScanReceipt}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    disabled={scanning}
                  />
                  <div className={`flex flex-col items-center justify-center gap-3 p-6 border-2 border-dashed border-slate-200 rounded-2xl text-slate-500 transition-all ${scanning ? 'animate-pulse bg-slate-100' : 'hover:bg-slate-100 hover:border-slate-300'}`}>
                    {scanning ? (
                      <div className="flex flex-col items-center gap-2">
                        <TrendingUp className="animate-spin text-yoruba-indigo" size={32} />
                        <span className="text-xs font-bold">Analyzing Receipt...</span>
                      </div>
                    ) : (
                      <>
                        <Camera size={32} strokeWidth={1.5} />
                        <span className="text-xs font-bold">Upload or Scan Receipt</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Transaction Type</label>
                <select 
                  value={formData.transaction_type}
                  onChange={(e) => setFormData({...formData, transaction_type: e.target.value as any})}
                  className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                >
                  <option value="Purchase">Purchase</option>
                  <option value="Sales">Sales</option>
                  <option value="Pay">Pay</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Flow Type</label>
                <div className="flex gap-3">
                  {['Income', 'Expense'].map(t => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setFormData({...formData, type: t as any})}
                      className={`flex-1 py-4 rounded-2xl font-bold text-xs transition-all ${formData.type === t ? 'bg-slate-900 text-white shadow-lg' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Amount (₦)</label>
                <input 
                  type="number" 
                  required
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-bold text-2xl text-slate-900 transition-all"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Date</label>
                <input 
                  type="date" 
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Category</label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                >
                  <option value="Admin">Admin</option>
                  <option value="Project">Project</option>
                  <option value="Welfare">Welfare</option>
                  <option value="Donation">Donation</option>
                  <option value="Membership">Membership</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Pay To / Vendor</label>
              <input 
                type="text" 
                value={formData.pay_to}
                onChange={(e) => setFormData({...formData, pay_to: e.target.value})}
                className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                placeholder="Name of recipient or vendor"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Pay For / Purpose</label>
              <input 
                type="text" 
                value={formData.pay_for}
                onChange={(e) => setFormData({...formData, pay_for: e.target.value})}
                className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                placeholder="What is this payment for?"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">Full Description</label>
            <textarea 
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all resize-none"
              placeholder="Enter detailed transaction notes..."
            />
          </div>

          <div className="flex gap-4 pt-6">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-4 border border-slate-200 rounded-2xl font-bold text-slate-400 hover:bg-slate-50 transition-all"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={loading}
              className="btn-primary flex-[2] flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? 'Recording...' : 'Save Transaction'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const MemberProfileModal = ({ isOpen, onClose, member }: any) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    if (isOpen && member) {
      fetch(`/api/members/${member.id}/history`)
        .then(res => res.json())
        .then(data => setHistory(data));
    }
  }, [isOpen, member]);

  if (!isOpen || !member) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md overflow-y-auto">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-white rounded-[2.5rem] max-w-2xl w-full shadow-2xl overflow-hidden"
      >
        <div className="relative h-48 bg-yoruba-indigo">
          <div className="absolute inset-0 cultural-pattern opacity-20" />
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-xl backdrop-blur-md transition-all z-10"
          >
            <X size={20} />
          </button>
          
          <div className="absolute bottom-0 left-10 flex gap-4">
            {['profile', 'card', 'history'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-xs font-bold uppercase tracking-widest transition-all rounded-t-xl ${
                  activeTab === tab 
                    ? 'bg-white text-yoruba-indigo' 
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="px-10 pb-10 mt-8 relative">
          {activeTab === 'profile' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex flex-col md:flex-row items-end gap-6 mb-8">
                <div className="w-32 h-32 rounded-[2rem] border-8 border-white bg-white shadow-xl overflow-hidden -mt-20">
                  {member.image_url ? (
                    <img src={member.image_url} className="w-full h-full object-cover" alt={member.full_name} />
                  ) : (
                    <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-300 font-bold text-4xl">
                      {member.full_name.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="flex-1 pb-2">
                  <h3 className="text-3xl font-serif font-bold text-slate-900 tracking-tight">{member.full_name}</h3>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-xl text-xs font-bold">{member.role}</span>
                    <span className={`px-3 py-1 rounded-xl text-[10px] font-bold uppercase tracking-widest ${
                      member.status === 'Active' ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'
                    }`}>
                      {member.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-3">Contact Information</h4>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 text-slate-600">
                        <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                          <Search size={16} />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone</p>
                          <p className="text-sm font-medium">{member.phone}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-slate-600">
                        <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                          <Bell size={16} />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email</p>
                          <p className="text-sm font-medium">{member.email}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-3">Background</h4>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 text-slate-600">
                        <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                          <Globe size={16} />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Home Town</p>
                          <p className="text-sm font-medium">{member.home_town || 'Not specified'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-slate-600">
                        <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                          <MapPin size={16} />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Current Address</p>
                          <p className="text-sm font-medium line-clamp-2">{member.current_address || 'Not specified'}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Forum Stats</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white p-4 rounded-2xl shadow-sm">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Points</p>
                        <p className="text-2xl font-bold text-slate-900 mt-1">{member.points}</p>
                      </div>
                      <div className="bg-white p-4 rounded-2xl shadow-sm">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Member ID</p>
                        <p className="text-xs font-mono font-bold text-slate-900 mt-2">{member.id}</p>
                      </div>
                    </div>
                  </div>

                  {member.nok_name && (
                    <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Next of Kin</h4>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{member.nok_name}</p>
                        <p className="text-xs text-slate-500 mt-1">{member.nok_phone}</p>
                        <p className="text-xs text-slate-400 mt-2 italic">{member.nok_address}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'card' && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center py-8">
              <div className="w-[400px] h-[240px] bg-yoruba-indigo rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-48 h-48 bg-yoruba-gold/10 rounded-full -mr-20 -mt-20 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-yoruba-terracotta/10 rounded-full -ml-16 -mb-16 blur-2xl" />
                <div className="absolute inset-0 cultural-pattern opacity-10" />
                
                <div className="relative z-10 flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-yoruba-gold rounded-lg flex items-center justify-center font-serif font-bold text-yoruba-indigo">IFA</div>
                    <div>
                      <h4 className="text-xs font-serif font-bold tracking-tight">Ijebu Forum Abuja</h4>
                      <p className="text-[8px] uppercase tracking-widest text-white/60">Membership Card</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[8px] uppercase tracking-widest text-white/60">ID Number</p>
                    <p className="text-xs font-mono font-bold">{member.id}</p>
                  </div>
                </div>

                <div className="relative z-10 mt-8 flex gap-6">
                  <div className="w-24 h-24 rounded-2xl border-2 border-white/20 overflow-hidden bg-white/5">
                    {member.image_url ? (
                      <img src={member.image_url} className="w-full h-full object-cover" alt="" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-white/20">
                        {member.full_name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-xl font-serif font-bold leading-tight">{member.full_name}</h3>
                    <p className="text-xs text-white/70 mt-1">{member.role}</p>
                    <div className="mt-4 flex items-center gap-2">
                      <div className="px-2 py-1 bg-white/10 rounded-lg text-[8px] font-bold uppercase tracking-widest border border-white/10">
                        {member.status}
                      </div>
                      <div className="px-2 py-1 bg-yoruba-gold/20 text-yoruba-gold rounded-lg text-[8px] font-bold uppercase tracking-widest border border-yoruba-gold/20">
                        {member.points} Points
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-6 right-8 opacity-40">
                  <QRCodeSVG value={member.id} size={40} bgColor="transparent" fgColor="#FFFFFF" />
                </div>
              </div>
              
              <div className="mt-10 flex gap-4">
                <button className="px-6 py-3 bg-slate-100 text-slate-600 rounded-2xl font-bold text-xs hover:bg-slate-200 transition-all flex items-center gap-2">
                  <Download size={16} /> Download PDF
                </button>
                <button className="px-6 py-3 bg-yoruba-indigo text-white rounded-2xl font-bold text-xs hover:bg-yoruba-indigo/90 transition-all flex items-center gap-2 shadow-lg shadow-yoruba-indigo/20">
                  <Printer size={16} /> Print Card
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="py-4">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-6">Status Change History</h4>
              
              {history.length > 0 ? (
                <div className="space-y-6">
                  {history.map((item, i) => (
                    <div key={i} className="flex gap-4 relative">
                      {i !== history.length - 1 && (
                        <div className="absolute left-5 top-10 bottom-0 w-0.5 bg-slate-100" />
                      )}
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        item.new_status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 
                        item.new_status === 'Suspended' ? 'bg-amber-50 text-amber-600' : 
                        'bg-slate-50 text-slate-400'
                      }`}>
                        {item.new_status === 'Active' ? <UserCheck size={18} /> : <UserMinus size={18} />}
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-sm font-bold text-slate-900">
                              Status changed to <span className={item.new_status === 'Active' ? 'text-emerald-600' : 'text-amber-600'}>{item.new_status}</span>
                            </p>
                            <p className="text-xs text-slate-500 mt-1">{item.reason}</p>
                          </div>
                          <p className="text-[10px] text-slate-400 font-medium">{new Date(item.changed_at).toLocaleDateString()}</p>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-2 uppercase tracking-widest font-bold">Changed by {item.changed_by}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center bg-slate-50 rounded-3xl border-2 border-dashed border-slate-100">
                  <p className="text-sm text-slate-400 font-medium">No status changes recorded yet</p>
                </div>
              )}
            </motion.div>
          )}

          <div className="mt-10 flex gap-4">
            <button 
              onClick={onClose}
              className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10"
            >
              Close Profile
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const MembersView = ({ setActiveTab }: any) => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('grid');
  const [filterRole, setFilterRole] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

  const handleBulkAction = async (action: string) => {
    if (selectedMembers.length === 0) return;
    if (!confirm(`Are you sure you want to ${action} ${selectedMembers.length} members?`)) return;

    try {
      const res = await fetch('/api/members/bulk-action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ memberIds: selectedMembers, action })
      });
      if (res.ok) {
        fetchMembers();
        setSelectedMembers([]);
      }
    } catch (err) {
      alert('Bulk action failed');
    }
  };

  const toggleMemberSelection = (id: string) => {
    setSelectedMembers(prev => 
      prev.includes(id) ? prev.filter(mid => mid !== id) : [...prev, id]
    );
  };

  const toggleAllSelection = () => {
    if (selectedMembers.length === filteredMembers.length && filteredMembers.length > 0) {
      setSelectedMembers([]);
    } else {
      setSelectedMembers(filteredMembers.map(m => m.id));
    }
  };

  const fetchMembers = () => {
    setLoading(true);
    fetch('/api/members')
      .then(res => res.json())
      .then(data => {
        setMembers(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleExportCSV = () => {
    const csv = Papa.unparse(members);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `IFA_Members_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.text('Ijebu Forum Abuja - Membership Directory', 14, 15);
    const tableData = members.map(m => [m.id, m.full_name, m.role, m.status, m.points]);
    (doc as any).autoTable({
      head: [['ID', 'Full Name', 'Role', 'Status', 'Points']],
      body: tableData,
      startY: 20,
    });
    doc.save(`IFA_Members_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      Papa.parse(file, {
        header: true,
        complete: async (results) => {
          const importedMembers = results.data;
          let successCount = 0;
          for (const member of importedMembers as any[]) {
            if (member.full_name && member.email) {
              try {
                const res = await fetch('/api/members', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(member)
                });
                if (res.ok) successCount++;
              } catch (err) {
                console.error('Import error', err);
              }
            }
          }
          alert(`Import completed: ${successCount} members added.`);
          fetchMembers();
        }
      });
    }
  };

  const handleStatusUpdate = async (memberId: string, status: string) => {
    const member = members.find(m => m.id === memberId);
    if (!member) return;

    try {
      const res = await fetch(`/api/members/${memberId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...member, status })
      });
      if (res.ok) {
        fetchMembers();
      }
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleDelete = async (memberId: string) => {
    if (!confirm('Are you sure you want to delete this member? This action cannot be undone.')) return;

    try {
      const res = await fetch(`/api/members/${memberId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        fetchMembers();
      }
    } catch (err) {
      alert('Failed to delete member');
    }
  };

  const filteredMembers = members.filter(m => {
    const matchesSearch = 
      m.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.phone.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = filterRole === 'All' || m.role === filterRole;
    const matchesStatus = filterStatus === 'All' || m.status === filterStatus;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const roles = ['All', ...Array.from(new Set(members.map(m => m.role)))];
  const statuses = ['All', 'Active', 'Suspended', 'Deceased', 'Out of Country'];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-serif font-bold text-slate-900 tracking-tight">Membership Directory</h2>
          <p className="text-slate-500 text-sm mt-1">Manage and connect with forum members</p>
        </div>
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <input 
              type="file" 
              accept=".csv" 
              onChange={handleImportCSV}
              className="absolute inset-0 opacity-0 cursor-pointer"
              title="Import from CSV"
            />
            <button className="w-full bg-white border border-slate-200 text-slate-600 px-5 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-sm hover:bg-slate-50 transition-all">
              <FileUp size={18} /> Import
            </button>
          </div>
          <div className="flex flex-1 md:flex-none bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <button 
              onClick={handleExportCSV}
              className="flex-1 px-5 py-3 text-slate-600 font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all border-r border-slate-100"
              title="Export to CSV"
            >
              <FileDown size={18} /> CSV
            </button>
            <button 
              onClick={handleExportPDF}
              className="flex-1 px-5 py-3 text-slate-600 font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all"
              title="Export to PDF"
            >
              <FileText size={18} /> PDF
            </button>
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="btn-primary w-full md:w-auto flex items-center justify-center gap-2"
          >
            <Plus size={20} /> Add Member
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Members', value: members.filter(m => m.status === 'Active').length, color: 'bg-emerald-50 text-emerald-600', icon: UserCheck, gradient: 'from-emerald-500/20 to-emerald-500/5' },
          { label: 'Suspended', value: members.filter(m => m.status === 'Suspended').length, color: 'bg-amber-50 text-amber-600', icon: UserMinus, gradient: 'from-amber-500/20 to-amber-500/5' },
          { label: 'Out of Country', value: members.filter(m => m.status === 'Out of Country').length, color: 'bg-blue-50 text-blue-600', icon: Globe, gradient: 'from-blue-500/20 to-blue-500/5' },
          { label: 'Deceased', value: members.filter(m => m.status === 'Deceased').length, color: 'bg-slate-100 text-slate-500', icon: ShieldAlert, gradient: 'from-slate-500/20 to-slate-500/5' },
        ].map((stat, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`glass-card p-6 rounded-3xl flex items-center gap-4 bg-gradient-to-br ${stat.gradient}`}
          >
            <div className={`w-12 h-12 rounded-2xl ${stat.color} flex items-center justify-center shadow-sm`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by name, phone, email or ID..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-14 pr-6 py-4 bg-white rounded-[1.5rem] border border-slate-200 focus:outline-none focus:ring-4 focus:ring-slate-900/5 shadow-sm transition-all"
          />
        </div>
        <div className="flex gap-4">
          <select 
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="px-6 py-4 bg-white rounded-[1.5rem] border border-slate-200 text-slate-600 font-bold outline-none focus:ring-4 focus:ring-slate-900/5 shadow-sm transition-all"
          >
            <option value="All">All Roles</option>
            {roles.filter(r => r !== 'All').map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-6 py-4 bg-white rounded-[1.5rem] border border-slate-200 text-slate-600 font-bold outline-none focus:ring-4 focus:ring-slate-900/5 shadow-sm transition-all"
          >
            <option value="All">All Status</option>
            {statuses.filter(s => s !== 'All').map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <div className="bg-white border border-slate-200 rounded-[1.5rem] p-1.5 flex gap-1 shadow-sm">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2.5 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <LayoutDashboard size={18} />
            </button>
            <button 
              onClick={() => setViewMode('table')}
              className={`p-2.5 rounded-xl transition-all ${viewMode === 'table' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedMembers.length > 0 && (
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-8 py-4 rounded-3xl shadow-2xl flex items-center gap-8 border border-white/10 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-r border-white/10 pr-8">
              <div className="w-8 h-8 bg-yoruba-gold text-yoruba-indigo rounded-full flex items-center justify-center font-bold text-sm">
                {selectedMembers.length}
              </div>
              <span className="text-sm font-bold tracking-wide">Members Selected</span>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => handleBulkAction('Activate')}
                className="px-4 py-2 hover:bg-white/10 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2"
              >
                <UserCheck size={14} className="text-emerald-400" /> Activate
              </button>
              <button 
                onClick={() => handleBulkAction('Suspend')}
                className="px-4 py-2 hover:bg-white/10 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2"
              >
                <UserMinus size={14} className="text-amber-400" /> Suspend
              </button>
              <button 
                onClick={() => handleBulkAction('Delete')}
                className="px-4 py-2 hover:bg-red-500/20 text-red-400 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2"
              >
                <Trash2 size={14} /> Delete
              </button>
              <button 
                onClick={() => setSelectedMembers([])}
                className="ml-4 p-2 hover:bg-white/10 rounded-xl transition-all"
              >
                <X size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AddMemberModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onMemberAdded={fetchMembers} 
        onReturnToDashboard={() => setActiveTab('dashboard')}
      />

      <EditMemberModal 
        isOpen={!!editingMember} 
        onClose={() => setEditingMember(null)} 
        member={editingMember}
        onMemberUpdated={fetchMembers} 
        onReturnToDashboard={() => setActiveTab('dashboard')}
      />

      <MemberProfileModal 
        isOpen={!!selectedMember}
        onClose={() => setSelectedMember(null)}
        member={selectedMember}
      />

      {loading ? (
        <div className="py-24 text-center">
          <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400 font-medium">Loading directory...</p>
        </div>
      ) : filteredMembers.length === 0 ? (
        <div className="py-24 text-center bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
          <p className="text-slate-500 font-bold text-lg">No members found</p>
          <p className="text-slate-400 text-sm mt-1">Try adjusting your search or filters</p>
        </div>
      ) : viewMode === 'table' ? (
        <div className="glass-card rounded-[2.5rem] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[900px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-8 py-5 w-10">
                    <input 
                      type="checkbox" 
                      checked={selectedMembers.length === filteredMembers.length && filteredMembers.length > 0}
                      onChange={toggleAllSelection}
                      className="w-5 h-5 rounded-lg border-slate-200 text-slate-900 focus:ring-slate-900/5 transition-all cursor-pointer"
                    />
                  </th>
                  <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">Member ID</th>
                  <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">Full Name</th>
                  <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">Role</th>
                  <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">Status</th>
                  <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">Points</th>
                  <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredMembers.map((member) => (
                  <tr 
                    key={member.id} 
                    onClick={() => setSelectedMember(member)}
                    className={`hover:bg-slate-50/50 transition-all group cursor-pointer ${selectedMembers.includes(member.id) ? 'bg-slate-50/80' : ''}`}
                  >
                    <td className="px-8 py-6" onClick={(e) => e.stopPropagation()}>
                      <input 
                        type="checkbox" 
                        checked={selectedMembers.includes(member.id)}
                        onChange={() => toggleMemberSelection(member.id)}
                        className="w-5 h-5 rounded-lg border-slate-200 text-slate-900 focus:ring-slate-900/5 transition-all cursor-pointer"
                      />
                    </td>
                    <td className="px-8 py-6">
                      <span className="font-mono text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg font-bold">
                        {member.id}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        {member.image_url ? (
                          <img src={member.image_url} className="w-11 h-11 rounded-2xl object-cover shadow-sm ring-2 ring-white" alt="" />
                        ) : (
                          <div className="w-11 h-11 rounded-2xl bg-yoruba-indigo/5 flex items-center justify-center text-yoruba-indigo font-bold text-lg shadow-inner">
                            {member.full_name.charAt(0)}
                          </div>
                        )}
                        <div>
                          <div className="font-bold text-slate-800 leading-tight group-hover:text-slate-900 transition-colors">{member.full_name}</div>
                          <div className="text-xs text-slate-400 mt-1">{member.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-xl text-[11px] font-bold">
                        {member.role}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider ${
                        member.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 
                        member.status === 'Suspended' ? 'bg-amber-50 text-amber-600' :
                        member.status === 'Deceased' ? 'bg-slate-100 text-slate-500' :
                        'bg-blue-50 text-blue-600'
                      }`}>
                        {member.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 font-bold text-slate-700">{member.points}</td>
                    <td className="px-8 py-6" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                        <button 
                          onClick={() => setSelectedMember(member)}
                          className="p-2.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all" 
                          title="View Profile"
                        >
                          <Search size={16} />
                        </button>
                        <button 
                          onClick={() => setEditingMember(member)}
                          className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all" 
                          title="Edit Profile"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => handleStatusUpdate(member.id, 'Suspended')}
                          className="p-2.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all"
                          title="Suspend Member"
                        >
                          <UserMinus size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete(member.id)}
                          className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                          title="Delete Member"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMembers.map((member, i) => (
            <motion.div 
              layout
              key={member.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.02 }}
              className={`glass-card p-6 rounded-[2.5rem] group hover:shadow-2xl hover:border-slate-200 transition-all cursor-pointer relative overflow-hidden ${selectedMembers.includes(member.id) ? 'ring-4 ring-yoruba-indigo/20 bg-slate-50' : ''}`}
              onClick={() => setSelectedMember(member)}
            >
              <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-500 ${
                member.status === 'Active' ? 'from-emerald-500 to-emerald-200' :
                member.status === 'Suspended' ? 'from-amber-500 to-amber-200' :
                'from-blue-500 to-blue-200'
              }`} />
              
              <div className="absolute top-6 left-6 z-10">
                <input 
                  type="checkbox" 
                  checked={selectedMembers.includes(member.id)}
                  onChange={(e) => { e.stopPropagation(); toggleMemberSelection(member.id); }}
                  className="w-5 h-5 rounded-lg border-slate-200 text-yoruba-indigo focus:ring-yoruba-indigo/20 transition-all cursor-pointer"
                />
              </div>

              {selectedMembers.includes(member.id) && (
                <div className="absolute top-6 right-6 z-10">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-8 h-8 bg-yoruba-indigo text-white rounded-2xl flex items-center justify-center shadow-lg"
                  >
                    <Check size={18} />
                  </motion.div>
                </div>
              )}
              <div className="flex justify-between items-start mb-6">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-md ring-4 ring-white">
                  {member.image_url ? (
                    <img src={member.image_url} className="w-full h-full object-cover" alt="" />
                  ) : (
                    <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-300 font-bold text-2xl">
                      {member.full_name.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setSelectedMember(member); }}
                    className="p-2 bg-white text-slate-400 hover:text-slate-900 rounded-xl shadow-sm border border-slate-100"
                    title="View Profile"
                  >
                    <Search size={14} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setEditingMember(member); }}
                    className="p-2 bg-white text-slate-400 hover:text-blue-600 rounded-xl shadow-sm border border-slate-100"
                    title="Edit Profile"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleDelete(member.id); }}
                    className="p-2 bg-white text-slate-400 hover:text-red-600 rounded-xl shadow-sm border border-slate-100"
                    title="Delete Member"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              
              <div>
                <h4 className="font-bold text-slate-900 text-lg leading-tight group-hover:text-slate-900 transition-colors">{member.full_name}</h4>
                <p className="text-xs text-slate-400 mt-1 font-medium">{member.role}</p>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${member.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{member.status}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900">{member.points}</p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Points</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

const QRScannerModal = ({ isOpen, onClose, onScanSuccess }: any) => {
  useEffect(() => {
    if (!isOpen) return;

    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      { fps: 10, qrbox: { width: 250, height: 250 } },
      /* verbose= */ false
    );

    scanner.render(onScanSuccess, (err) => {
      // Handle scan error
    });

    return () => {
      scanner.clear().catch(error => console.error("Failed to clear scanner", error));
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-white rounded-[2.5rem] p-8 max-w-md w-full shadow-2xl"
      >
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-2xl font-serif font-bold text-slate-900 tracking-tight">Scan QR Code</h3>
            <p className="text-slate-400 text-xs mt-1">Point camera at meeting QR</p>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-900 transition-all">
            <X size={24} />
          </button>
        </div>
        <div id="qr-reader" className="overflow-hidden rounded-3xl border-2 border-slate-100 bg-slate-50"></div>
        <div className="mt-8 p-4 bg-slate-50 rounded-2xl flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 shadow-sm">
            <Camera size={20} />
          </div>
          <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
            Automatic check-in will occur once the meeting QR code is detected.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

const AttendanceView = () => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState<any[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [showScanner, setShowScanner] = useState(false);
  const [showGenerator, setShowGenerator] = useState(false);
  const [currentMemberId, setCurrentMemberId] = useState('');
  const [scanResult, setScanResult] = useState<{ success: boolean; message: string; points?: number } | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [markingId, setMarkingId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    fetch('/api/members').then(res => res.json()).then(data => {
      setMembers(data);
      if (data.length > 0 && !currentMemberId) {
        setCurrentMemberId(data[0].id);
      }
    });
  }, []);

  useEffect(() => {
    fetch(`/api/attendance?date=${date}`).then(res => res.json()).then(setAttendance);
  }, [date]);

  const markAttendance = async (memberId: string, status: string) => {
    setMarkingId(memberId);
    try {
      await fetch('/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ member_id: memberId, meeting_date: date, status })
      });
      const attRes = await fetch(`/api/attendance?date=${date}`);
      const attData = await attRes.json();
      setAttendance(attData);
      
      // Refresh members to update points if they earned any
      const memRes = await fetch('/api/members');
      const memData = await memRes.json();
      setMembers(memData);
    } catch (err) {
      console.error("Failed to mark attendance", err);
    } finally {
      setMarkingId(null);
    }
  };

  const handleScanSuccess = async (decodedText: string) => {
    setShowScanner(false);
    
    // If the scanned text is a member ID (starts with IFA-)
    if (decodedText.startsWith('IFA-')) {
      try {
        const res = await fetch('/api/attendance', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            member_id: decodedText, 
            meeting_date: date, 
            status: 'Present' 
          })
        });
        if (res.ok) {
          setScanResult({ success: true, message: `Check-in successful for ${decodedText}!` });
          fetch(`/api/attendance?date=${date}`).then(res => res.json()).then(setAttendance);
          fetch('/api/members').then(res => res.json()).then(setMembers);
        } else {
          const data = await res.json();
          setScanResult({ success: false, message: data.error || 'Check-in failed' });
        }
      } catch (err) {
        setScanResult({ success: false, message: "Failed to check in" });
      }
      return;
    }

    // Otherwise, check if it's a meeting QR code
    try {
      const res = await fetch('/api/attendance/qr-checkin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          member_id: currentMemberId, 
          qr_code_data: decodedText 
        })
      });
      const data = await res.json();
      if (res.ok) {
        setScanResult({ success: true, message: 'Check-in successful!', points: data.points });
        fetch(`/api/attendance?date=${date}`).then(res => res.json()).then(setAttendance);
        fetch('/api/members').then(res => res.json()).then(setMembers);
      } else {
        setScanResult({ success: false, message: data.error });
      }
    } catch (err) {
      setScanResult({ success: false, message: "Failed to check in" });
    }
  };

  const filteredMembers = members.filter(m => {
    const matchesSearch = m.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         m.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const record = attendance.find(a => a.member_id === m.id);
    const matchesStatus = filterStatus === 'All' || 
                         (filterStatus === 'Not Marked' && !record) ||
                         (record?.status === filterStatus);

    return matchesSearch && matchesStatus;
  });

  const stats = {
    present: attendance.filter(a => a.status === 'Present').length,
    absent: attendance.filter(a => a.status === 'Absent').length,
    excused: attendance.filter(a => a.status === 'Excused').length,
    total: members.length
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-serif font-bold text-slate-900 tracking-tight">Meeting Attendance</h2>
          <p className="text-slate-500 text-sm mt-1">Manage meeting check-ins and QR codes</p>
        </div>
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <div className="flex-1 md:flex-none flex items-center gap-2 bg-white border border-slate-200 rounded-2xl px-4 py-2 shadow-sm">
            <Users size={18} className="text-slate-400" />
            <select 
              value={currentMemberId}
              onChange={(e) => setCurrentMemberId(e.target.value)}
              className="bg-transparent font-bold text-slate-700 outline-none text-sm"
            >
              {members.map(m => (
                <option key={m.id} value={m.id}>{m.full_name}</option>
              ))}
            </select>
          </div>
          <button 
            onClick={() => setShowScanner(true)}
            className="btn-primary flex-1 md:flex-none flex items-center justify-center gap-2"
          >
            <Camera size={20} /> Scan QR
          </button>
          <button 
            onClick={() => setShowGenerator(!showGenerator)}
            className="flex-1 md:flex-none px-6 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-slate-600 flex items-center justify-center gap-2 hover:bg-slate-50 transition-all shadow-sm"
          >
            <QrCode size={20} /> {showGenerator ? 'Hide QR' : 'Show QR'}
          </button>
          <input 
            type="date" 
            value={date} 
            onChange={(e) => setDate(e.target.value)}
            className="w-full md:w-auto bg-white px-5 py-3 rounded-2xl border border-slate-200 font-bold text-slate-700 outline-none focus:ring-4 focus:ring-slate-900/5 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Present', value: stats.present, color: 'text-emerald-600', bg: 'bg-emerald-50', gradient: 'from-emerald-500/10 to-transparent' },
          { label: 'Total Absent', value: stats.absent, color: 'text-red-600', bg: 'bg-red-50', gradient: 'from-red-500/10 to-transparent' },
          { label: 'Excused', value: stats.excused, color: 'text-amber-600', bg: 'bg-amber-50', gradient: 'from-amber-500/10 to-transparent' },
          { label: 'Not Marked', value: stats.total - (stats.present + stats.absent + stats.excused), color: 'text-slate-400', bg: 'bg-slate-50', gradient: 'from-slate-500/10 to-transparent' },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className={`glass-card p-6 rounded-3xl bg-gradient-to-br ${stat.gradient}`}
          >
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showGenerator && (
          <motion.div 
            initial={{ height: 0, opacity: 0, scale: 0.95 }}
            animate={{ height: 'auto', opacity: 1, scale: 1 }}
            exit={{ height: 0, opacity: 0, scale: 0.95 }}
            className="glass-card p-10 rounded-[2.5rem] flex flex-col items-center justify-center text-center border-2 border-dashed border-slate-200"
          >
            <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">Meeting QR Code</h3>
            <p className="text-slate-400 text-sm mb-8">Scan to mark attendance automatically</p>
            <div className="p-8 bg-white rounded-[2rem] shadow-xl border border-slate-50 mb-8">
              <QRCodeSVG value={`IFA-MEETING-${date}-IFA-SECRET-2024`} size={240} />
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
              <Calendar size={14} /> {new Date(date).toLocaleDateString(undefined, { dateStyle: 'full' })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <QRScannerModal 
        isOpen={showScanner} 
        onClose={() => setShowScanner(false)} 
        onScanSuccess={handleScanSuccess} 
      />

      <AnimatePresence>
        {scanResult && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-[2.5rem] p-10 max-w-sm w-full shadow-2xl text-center"
            >
              <div className={`w-24 h-24 mx-auto rounded-[2rem] flex items-center justify-center mb-8 shadow-lg ${scanResult.success ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'}`}>
                {scanResult.success ? <Award size={48} /> : <X size={48} />}
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">
                {scanResult.success ? 'Check-in Successful' : 'Check-in Failed'}
              </h3>
              <p className="text-slate-500 mb-8 font-medium">{scanResult.message}</p>
              
              {scanResult.success && scanResult.points && (
                <div className="bg-slate-50 p-6 rounded-3xl mb-8 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2">Points Earned</p>
                  <p className="text-4xl font-bold text-slate-900">+{scanResult.points}</p>
                </div>
              )}
              
              <button 
                onClick={() => setScanResult(null)}
                className="btn-primary w-full"
              >
                Continue
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search members to mark attendance..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-4 bg-white rounded-[1.5rem] border border-slate-200 focus:outline-none focus:ring-4 focus:ring-slate-900/5 shadow-sm transition-all"
            />
          </div>
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-6 py-4 bg-white rounded-[1.5rem] border border-slate-200 text-slate-600 font-bold outline-none focus:ring-4 focus:ring-slate-900/5 shadow-sm transition-all"
          >
            <option value="All">All Status</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Excused">Excused</option>
            <option value="Not Marked">Not Marked</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map(member => {
            const record = attendance.find(a => a.member_id === member.id);
            const isMarking = markingId === member.id;
            
            return (
              <div key={member.id} className="p-6 bg-white border border-slate-100 rounded-[2rem] flex flex-col gap-6 hover:shadow-xl hover:border-slate-200 transition-all group">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-slate-900 text-lg tracking-tight">{member.full_name}</div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{member.id}</div>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                    <Trophy size={14} className="text-slate-400" />
                    <span className="text-xs font-bold text-slate-600">{member.points}</span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    disabled={isMarking}
                    onClick={() => markAttendance(member.id, 'Present')}
                    className={`flex-1 py-3 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${
                      record?.status === 'Present' 
                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                        : 'bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                    }`}
                  >
                    Present
                  </button>
                  <button 
                    disabled={isMarking}
                    onClick={() => markAttendance(member.id, 'Excused')}
                    className={`flex-1 py-3 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${
                      record?.status === 'Excused' 
                        ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20' 
                        : 'bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                    }`}
                  >
                    Excused
                  </button>
                  <button 
                    disabled={isMarking}
                    onClick={() => markAttendance(member.id, 'Absent')}
                    className={`flex-1 py-3 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${
                      record?.status === 'Absent' 
                        ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' 
                        : 'bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                    }`}
                  >
                    Absent
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const FinanceReportModal = ({ isOpen, onClose, records, range }: any) => {
  if (!isOpen) return null;

  const now = new Date();
  let startDate = new Date();
  if (range === 'monthly') startDate.setMonth(now.getMonth() - 1);
  else if (range === 'quarterly') startDate.setMonth(now.getMonth() - 3);
  else if (range === 'yearly') startDate.setFullYear(now.getFullYear() - 1);

  const filtered = records.filter((r: any) => new Date(r.date) >= startDate);
  
  const incomeByCategory = filtered.filter((r: any) => r.type === 'Income').reduce((acc: any, curr: any) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const expenseByCategory = filtered.filter((r: any) => r.type === 'Expense').reduce((acc: any, curr: any) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const incomeData = Object.entries(incomeByCategory).map(([name, value]) => ({ name, value }));
  const expenseData = Object.entries(expenseByCategory).map(([name, value]) => ({ name, value }));

  const COLORS = ['#1e293b', '#fbbf24', '#ef4444', '#10b981', '#6366f1', '#f472b6'];

  const totalIncome = filtered.filter((r: any) => r.type === 'Income').reduce((s: any, r: any) => s + r.amount, 0);
  const totalExpense = filtered.filter((r: any) => r.type === 'Expense').reduce((s: any, r: any) => s + r.amount, 0);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-white rounded-[2.5rem] p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-2xl font-serif font-bold text-slate-900 tracking-tight">Financial Report</h3>
            <p className="text-slate-400 text-xs mt-1">Summary for {range === 'monthly' ? 'Last 30 Days' : range === 'quarterly' ? 'Last 90 Days' : 'Last Year'}</p>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-900 transition-all">
            <X size={24} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
              <TrendingUp size={16} className="text-emerald-500" /> Income Distribution
            </h4>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={incomeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {incomeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
              <TrendingUp size={16} className="text-red-500 rotate-180" /> Expense Distribution
            </h4>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {expenseData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-[2rem] mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2">Total Income</p>
              <p className="text-2xl font-bold">₦{totalIncome.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2">Total Expenses</p>
              <p className="text-2xl font-bold">₦{totalExpense.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2">Net Savings</p>
              <p className={`text-2xl font-bold ${totalIncome - totalExpense >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                ₦{(totalIncome - totalExpense).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={() => window.print()}
            className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
          >
            <Download size={18} /> Download PDF
          </button>
          <button 
            onClick={onClose}
            className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all"
          >
            Close Report
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const FinanceView = () => {
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchFinances = () => {
    setLoading(true);
    fetch('/api/finances')
      .then(res => res.json())
      .then(data => {
        setRecords(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchFinances();
  }, []);

  const handleExportCSV = () => {
    const csv = Papa.unparse(records);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `IFA_Financial_Ledger_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.text('Ijebu Forum Abuja - Financial Ledger', 14, 15);
    const tableData = records.map(r => [
      new Date(r.date).toLocaleDateString(),
      r.type,
      r.category,
      r.pay_to || '',
      r.pay_for || r.description || '',
      `₦${r.amount.toLocaleString()}`
    ]);
    (doc as any).autoTable({
      head: [['Date', 'Type', 'Category', 'Pay To', 'Details', 'Amount']],
      body: tableData,
      startY: 20,
    });
    doc.save(`IFA_Financial_Ledger_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const filteredRecords = records.filter(r => {
    const searchLower = searchTerm.toLowerCase();
    return (
      (r.description?.toLowerCase().includes(searchLower)) ||
      (r.pay_to?.toLowerCase().includes(searchLower)) ||
      (r.category?.toLowerCase().includes(searchLower)) ||
      (r.pay_for?.toLowerCase().includes(searchLower))
    );
  });

  const totalIncome = records.filter(r => r.type === 'Income').reduce((sum, r) => sum + r.amount, 0);
  const totalExpenses = records.filter(r => r.type === 'Expense').reduce((sum, r) => sum + r.amount, 0);
  const balance = totalIncome - totalExpenses;

  // Reporting logic
  const [reportRange, setReportRange] = useState('monthly');
  const [reportData, setReportData] = useState<any>({ income: {}, expense: {} });

  useEffect(() => {
    const now = new Date();
    let startDate = new Date();
    
    if (reportRange === 'monthly') startDate.setMonth(now.getMonth() - 1);
    else if (reportRange === 'quarterly') startDate.setMonth(now.getMonth() - 3);
    else if (reportRange === 'yearly') startDate.setFullYear(now.getFullYear() - 1);

    const filtered = records.filter(r => new Date(r.date) >= startDate);
    
    const summary = filtered.reduce((acc: any, curr: any) => {
      const type = curr.type.toLowerCase();
      const cat = curr.category;
      if (!acc[type][cat]) acc[type][cat] = 0;
      acc[type][cat] += curr.amount;
      return acc;
    }, { income: {}, expense: {} });

    setReportData(summary);
  }, [reportRange, records]);

  const incomeTotal = Object.values(reportData.income).reduce((a: any, b: any) => a + b, 0) as number;
  const expenseTotal = Object.values(reportData.expense).reduce((a: any, b: any) => a + b, 0) as number;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-serif font-bold text-yoruba-indigo tracking-tight">Financial Ledger</h2>
          <p className="text-slate-500 text-sm mt-1">Track income and expenditure</p>
        </div>
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <div className="flex bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <button 
              onClick={handleExportCSV}
              className="px-5 py-3 text-slate-600 font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all border-r border-slate-100"
              title="Export to CSV"
            >
              <FileDown size={18} /> CSV
            </button>
            <button 
              onClick={handleExportPDF}
              className="px-5 py-3 text-slate-600 font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all"
              title="Export to PDF"
            >
              <FileText size={18} /> PDF
            </button>
          </div>
          <select 
            value={reportRange}
            onChange={(e) => setReportRange(e.target.value)}
            className="bg-white border border-slate-200 text-slate-600 px-5 py-3 rounded-2xl font-bold shadow-sm outline-none focus:ring-4 focus:ring-yoruba-indigo/5 transition-all"
          >
            <option value="monthly">Last 30 Days</option>
            <option value="quarterly">Last 90 Days</option>
            <option value="yearly">Last Year</option>
          </select>
          <button 
            onClick={() => setIsReportOpen(true)}
            className="px-6 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-slate-600 flex items-center justify-center gap-2 hover:bg-slate-50 transition-all shadow-sm"
          >
            <BarChart3 size={20} /> Generate Report
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="btn-primary flex items-center justify-center gap-2"
          >
            <Plus size={20} /> Record Transaction
          </button>
        </div>
      </div>

      <FinanceReportModal 
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        records={records}
        range={reportRange}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-[2rem] border-l-4 border-emerald-500">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Income</p>
          <h3 className="text-3xl font-bold text-emerald-600 mt-2 tracking-tight">₦{totalIncome.toLocaleString()}</h3>
        </div>
        <div className="glass-card p-6 rounded-[2rem] border-l-4 border-red-500">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Expenses</p>
          <h3 className="text-3xl font-bold text-red-600 mt-2 tracking-tight">₦{totalExpenses.toLocaleString()}</h3>
        </div>
        <div className="glass-card p-6 rounded-[2rem] border-l-4 border-yoruba-indigo">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Net Balance</p>
          <h3 className="text-3xl font-bold text-yoruba-indigo mt-2 tracking-tight">₦{balance.toLocaleString()}</h3>
        </div>
      </div>

      {/* Reporting Summary Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-8 rounded-3xl">
          <h3 className="text-xl font-serif font-bold text-yoruba-indigo mb-6 flex items-center gap-2">
            <TrendingUp className="text-emerald-500" /> Income by Category ({reportRange})
          </h3>
          <div className="space-y-4">
            {Object.entries(reportData.income).length === 0 ? (
              <p className="text-gray-400 text-sm italic">No income records for this period.</p>
            ) : Object.entries(reportData.income).map(([cat, amt]: any) => (
              <div key={cat}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-600">{cat}</span>
                  <span className="font-bold text-yoruba-indigo">₦{amt.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-emerald-500 h-full" 
                    style={{ width: `${incomeTotal > 0 ? Math.min(100, (amt / incomeTotal) * 100) : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-8 rounded-3xl">
          <h3 className="text-xl font-serif font-bold text-yoruba-indigo mb-6 flex items-center gap-2">
            <TrendingUp className="rotate-180 text-red-500" /> Expenses by Category ({reportRange})
          </h3>
          <div className="space-y-4">
            {Object.entries(reportData.expense).length === 0 ? (
              <p className="text-gray-400 text-sm italic">No expense records for this period.</p>
            ) : Object.entries(reportData.expense).map(([cat, amt]: any) => (
              <div key={cat}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-600">{cat}</span>
                  <span className="font-bold text-yoruba-indigo">₦{amt.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-red-500 h-full" 
                    style={{ width: `${expenseTotal > 0 ? Math.min(100, (amt / expenseTotal) * 100) : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <RecordTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onTransactionAdded={fetchFinances} 
      />

      <div className="relative">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Search records by description, vendor, or category..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-14 pr-6 py-4 bg-white rounded-[1.5rem] border border-slate-200 focus:outline-none focus:ring-4 focus:ring-yoruba-indigo/5 shadow-sm transition-all"
        />
      </div>

      <div className="glass-card rounded-[2rem] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[1000px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">Date</th>
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">Type</th>
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">Transaction</th>
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">Details</th>
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">Amount</th>
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">Flow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan={6} className="px-8 py-20 text-center text-slate-400 font-medium">Loading records...</td></tr>
              ) : filteredRecords.length === 0 ? (
                <tr><td colSpan={6} className="px-8 py-20 text-center text-slate-400 font-medium">No transactions found.</td></tr>
              ) : filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50/50 transition-all group">
                  <td className="px-8 py-6 text-xs font-medium text-slate-500">{new Date(record.date).toLocaleDateString()}</td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-xl text-[10px] font-bold uppercase tracking-wider">
                      {record.transaction_type}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="font-bold text-slate-800">{record.category}</div>
                    <div className="text-[10px] text-slate-400 mt-1">{record.pay_to ? `To: ${record.pay_to}` : ''}</div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="text-sm font-medium text-slate-600">{record.pay_for || record.description}</div>
                  </td>
                  <td className="px-8 py-6 font-bold text-lg text-slate-800">₦{record.amount.toLocaleString()}</td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider ${
                      record.type === 'Income' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                    }`}>
                      {record.type}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const TasksView = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assigned_to: '',
    due_date: new Date().toISOString().split('T')[0]
  });

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/tasks');
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const fetchMembers = async () => {
    try {
      const res = await fetch('/api/members');
      const data = await res.json();
      setMembers(data);
    } catch (err) {
      console.error('Failed to fetch members');
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchMembers();
  }, []);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        fetchTasks();
        setIsModalOpen(false);
        setFormData({
          title: '',
          description: '',
          assigned_to: '',
          due_date: new Date().toISOString().split('T')[0]
        });
      }
    } catch (err) {
      alert('Failed to create task');
    }
  };

  const handleUpdateStatus = async (taskId: number, status: string) => {
    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) fetchTasks();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    if (!confirm('Delete this task?')) return;
    try {
      const res = await fetch(`/api/tasks/${taskId}`, { method: 'DELETE' });
      if (res.ok) fetchTasks();
    } catch (err) {
      alert('Failed to delete task');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-serif font-bold text-slate-900 tracking-tight">Task Management</h2>
          <p className="text-slate-500 text-sm mt-1">Assign and track community responsibilities</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-primary w-full md:w-auto flex items-center justify-center gap-2"
        >
          <Plus size={20} /> Create Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          <div className="col-span-full py-24 text-center">
            <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-400 font-medium">Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="col-span-full py-24 text-center bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-300 mx-auto mb-4 shadow-sm">
              <CheckSquare size={32} />
            </div>
            <p className="text-slate-500 font-bold text-lg">No tasks assigned yet</p>
            <p className="text-slate-400 text-sm mt-1">Click the button above to create your first task</p>
          </div>
        ) : tasks.map((task) => (
          <motion.div 
            layout
            key={task.id} 
            className="glass-card p-8 rounded-[2.5rem] group flex flex-col h-full hover:shadow-2xl hover:border-slate-200 transition-all"
          >
            <div className="flex justify-between items-start mb-8">
              <span className={`px-4 py-2 rounded-2xl text-[10px] font-bold uppercase tracking-[0.15em] shadow-sm ${
                task.status === 'Completed' ? 'bg-emerald-500 text-white' : 
                task.status === 'Ongoing' ? 'bg-blue-500 text-white' : 'bg-amber-500 text-white'
              }`}>
                {task.status}
              </span>
              <button 
                onClick={() => handleDeleteTask(task.id)} 
                className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={20} />
              </button>
            </div>
            
            <h3 className="text-2xl font-bold text-slate-900 mb-4 leading-tight tracking-tight">{task.title}</h3>
            <p className="text-slate-500 mb-10 line-clamp-3 flex-grow leading-relaxed font-medium">{task.description}</p>
            
            <div className="grid grid-cols-2 gap-4 pt-8 border-t border-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100">
                  <Users size={18} />
                </div>
                <div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Assignee</p>
                  <p className="text-xs font-bold text-slate-700 mt-0.5 truncate max-w-[100px]">{task.member_name || 'Unassigned'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100">
                  <Calendar size={18} />
                </div>
                <div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Due Date</p>
                  <p className="text-xs font-bold text-slate-700 mt-0.5">{new Date(task.due_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              {task.status !== 'Completed' ? (
                <button 
                  onClick={() => handleUpdateStatus(task.id, task.status === 'Pending' ? 'Ongoing' : 'Completed')}
                  className="w-full py-4 bg-slate-900 text-white rounded-[1.5rem] text-xs font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 active:scale-[0.98]"
                >
                  {task.status === 'Pending' ? 'Start Working' : 'Mark as Completed'}
                </button>
              ) : (
                <button 
                  onClick={() => handleUpdateStatus(task.id, 'Pending')}
                  className="w-full py-4 bg-white border border-slate-200 text-slate-400 rounded-[1.5rem] text-xs font-bold hover:bg-slate-50 hover:text-slate-600 transition-all active:scale-[0.98]"
                >
                  Reopen Task
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden shadow-2xl p-10"
            >
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-slate-900 tracking-tight">Create Task</h3>
                  <p className="text-slate-400 text-xs mt-1">Assign responsibility to a member</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-3 hover:bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-900 transition-all">
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleCreateTask} className="space-y-6">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Task Title</label>
                  <input 
                    required
                    type="text" 
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    placeholder="e.g. Prepare Monthly Report"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Description</label>
                  <textarea 
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all resize-none"
                    placeholder="Details about the task..."
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Assign To</label>
                    <select 
                      required
                      value={formData.assigned_to}
                      onChange={(e) => setFormData({...formData, assigned_to: e.target.value})}
                      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    >
                      <option value="">Select Member</option>
                      {members.map(m => (
                        <option key={m.id} value={m.id}>{m.full_name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Due Date</label>
                    <input 
                      required
                      type="date" 
                      value={formData.due_date}
                      onChange={(e) => setFormData({...formData, due_date: e.target.value})}
                      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    />
                  </div>
                </div>
                
                <div className="flex gap-4 pt-6">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-4 border border-slate-200 rounded-2xl font-bold text-slate-400 hover:bg-slate-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="btn-primary flex-[2] flex items-center justify-center gap-2"
                  >
                    Assign Task
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const NewWelfareRequestModal = ({ isOpen, onClose, onAdded, members }: any) => {
  const [formData, setFormData] = useState({
    member_id: '',
    type: 'Naming Ceremony',
    amount: '',
    description: '',
    request_date: new Date().toISOString().split('T')[0]
  });
  const [memberSearch, setMemberSearch] = useState('');

  const types = ['Naming Ceremony', 'Burial Support', 'Education Grant', 'Medical Assistance', 'Other'];

  const filteredMembers = members.filter((m: any) => 
    m.full_name.toLowerCase().includes(memberSearch.toLowerCase()) ||
    m.id.toLowerCase().includes(memberSearch.toLowerCase())
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/welfare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          amount: parseFloat(formData.amount)
        })
      });
      if (res.ok) {
        onAdded();
        onClose();
        setFormData({
          member_id: '',
          type: 'Naming Ceremony',
          amount: '',
          description: '',
          request_date: new Date().toISOString().split('T')[0]
        });
        setMemberSearch('');
      }
    } catch (err) {
      alert('Failed to submit request');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden shadow-2xl p-10"
      >
        <div className="flex justify-between items-center mb-10">
          <div>
            <h3 className="text-2xl font-serif font-bold text-slate-900 tracking-tight">New Welfare Request</h3>
            <p className="text-slate-400 text-xs mt-1">Submit a support request for a member</p>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-900 transition-all">
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Member</label>
            <div className="space-y-2">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="text"
                  placeholder="Search member by name or ID..."
                  value={memberSearch}
                  onChange={(e) => setMemberSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 rounded-xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none text-sm font-medium transition-all"
                />
              </div>
              <select 
                required
                value={formData.member_id}
                onChange={(e) => setFormData({...formData, member_id: e.target.value})}
                className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
              >
                <option value="">Select Member</option>
                {filteredMembers.map((m: any) => (
                  <option key={m.id} value={m.id}>{m.full_name} ({m.id})</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Request Type</label>
              <select 
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
              >
                {types.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Amount (₦)</label>
              <input 
                required
                type="number" 
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
                className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                placeholder="0.00"
              />
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Description</label>
            <textarea 
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all resize-none"
              placeholder="Provide details about the request..."
            />
          </div>
          
          <div className="flex gap-4 pt-6">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-4 border border-slate-200 rounded-2xl font-bold text-slate-400 hover:bg-slate-50 transition-all"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="btn-primary flex-[2] flex items-center justify-center gap-2"
            >
              Submit Request
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const ProjectsView = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<any>(null);
  const [formData, setFormData] = useState({ title: '', description: '', budget: '', status: 'Proposed' });

  const fetchProjects = async () => {
    setLoading(true);
    const res = await fetch('/api/projects');
    const data = await res.json();
    setProjects(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingProject ? 'PUT' : 'POST';
    const url = editingProject ? `/api/projects/${editingProject.id}` : '/api/projects';
    
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...formData, budget: parseFloat(formData.budget) })
    });
    
    setIsModalOpen(false);
    setEditingProject(null);
    setFormData({ title: '', description: '', budget: '', status: 'Proposed' });
    fetchProjects();
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this project?')) return;
    await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    fetchProjects();
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-serif font-bold text-yoruba-indigo tracking-tight">Community Projects</h2>
          <p className="text-slate-500 text-sm mt-1">Track development and infrastructure initiatives</p>
        </div>
        <button 
          onClick={() => { setEditingProject(null); setFormData({ title: '', description: '', budget: '', status: 'Proposed' }); setIsModalOpen(true); }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} /> New Project
        </button>
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <div className="w-12 h-12 border-4 border-slate-200 border-t-yoruba-indigo rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400 font-medium">Loading projects...</p>
        </div>
      ) : projects.length === 0 ? (
        <div className="py-20 text-center bg-white rounded-[2.5rem] border-2 border-dashed border-slate-100">
          <CheckSquare size={48} className="mx-auto text-slate-200 mb-4" />
          <h3 className="text-lg font-bold text-slate-900">No projects yet</h3>
          <p className="text-slate-400 text-sm mt-1">Start by proposing a new community initiative</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="glass-card p-8 rounded-[2.5rem] flex flex-col group hover:shadow-2xl transition-all">
              <div className="flex justify-between items-start mb-6">
                <span className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider ${
                  project.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 
                  project.status === 'Ongoing' ? 'bg-blue-50 text-blue-600' : 
                  'bg-amber-50 text-amber-600'
                }`}>
                  {project.status}
                </span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                  <button 
                    onClick={() => { setEditingProject(project); setFormData({ title: project.title, description: project.description, budget: project.budget.toString(), status: project.status }); setIsModalOpen(true); }}
                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={() => handleDelete(project.id)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              
              <h3 className="text-xl font-serif font-bold text-yoruba-indigo mb-3">{project.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-8 flex-grow">{project.description}</p>
              
              <div className="pt-6 border-t border-slate-50 flex justify-between items-center">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Budget</p>
                  <p className="text-lg font-bold text-slate-900">₦{project.budget.toLocaleString()}</p>
                </div>
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                  <TrendingUp size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="bg-white rounded-[2.5rem] p-10 max-w-lg w-full shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-serif font-bold text-slate-900 tracking-tight">
                  {editingProject ? 'Edit Project' : 'New Project Proposal'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="p-3 hover:bg-slate-50 rounded-2xl text-slate-400 transition-all">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Project Title</label>
                  <input 
                    required
                    type="text" 
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Description</label>
                  <textarea 
                    required
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all resize-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Budget (₦)</label>
                    <input 
                      required
                      type="number" 
                      value={formData.budget}
                      onChange={(e) => setFormData({...formData, budget: e.target.value})}
                      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Status</label>
                    <select 
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                      className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                    >
                      <option value="Proposed">Proposed</option>
                      <option value="Ongoing">Ongoing</option>
                      <option value="Completed">Completed</option>
                      <option value="On Hold">On Hold</option>
                    </select>
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-4 border border-slate-200 rounded-2xl font-bold text-slate-400 hover:bg-slate-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="btn-primary flex-[2]"
                  >
                    {editingProject ? 'Save Changes' : 'Submit Proposal'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const WelfareView = () => {
  const [requests, setRequests] = useState<WelfareRequest[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);

  const fetchWelfare = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/welfare');
      const data = await res.json();
      setRequests(data);
    } catch (err) {
      console.error('Failed to fetch welfare requests');
    } finally {
      setLoading(false);
    }
  };

  const fetchMembers = async () => {
    const res = await fetch('/api/members');
    const data = await res.json();
    setMembers(data);
  };

  useEffect(() => {
    fetchWelfare();
    fetchMembers();
  }, []);

  const handleUpdateStatus = async (id: number, status: string) => {
    try {
      const res = await fetch(`/api/welfare/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) fetchWelfare();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`/api/welfare/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchWelfare();
        setDeleteConfirmId(null);
      }
    } catch (err) {
      alert('Failed to delete request');
    }
  };

  const filteredRequests = requests.filter(r => {
    const matchesStatus = filterStatus === 'All' || r.status === filterStatus;
    const matchesType = filterType === 'All' || r.type === filterType;
    return matchesStatus && matchesType;
  });

  const types = ['All', 'Naming Ceremony', 'Burial Support', 'Education Grant', 'Medical Assistance', 'Other'];
  const statuses = ['All', 'Pending', 'Approved', 'Completed', 'Rejected'];

  const stats = [
    { title: 'Naming Ceremony', type: 'Naming Ceremony', color: 'bg-emerald-500', icon: Heart },
    { title: 'Burial Support', type: 'Burial Support', color: 'bg-red-500', icon: Heart },
    { title: 'Education Grant', type: 'Education Grant', color: 'bg-slate-900', icon: Award },
  ].map(s => ({
    ...s,
    count: requests.filter(r => r.type === s.type).length
  }));

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-serif font-bold text-slate-900 tracking-tight">Welfare & Support</h2>
          <p className="text-slate-500 text-sm mt-1">Community assistance and welfare requests</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-primary w-full md:w-auto flex items-center justify-center gap-2"
        >
          <Plus size={20} /> New Request
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-8 rounded-[2rem] group hover:shadow-xl transition-all">
            <div className={`w-14 h-14 ${stat.color} rounded-2xl mb-6 flex items-center justify-center text-white shadow-lg shadow-${stat.color.split('-')[1]}-500/20`}>
              <stat.icon size={28} />
            </div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{stat.title}</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-2 tracking-tight">{stat.count} Requests</h3>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Filter by Status</label>
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full p-4 bg-white rounded-2xl border border-slate-200 focus:ring-4 focus:ring-slate-900/5 outline-none font-bold text-slate-600 transition-all shadow-sm"
          >
            {statuses.map(s => <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>)}
          </select>
        </div>
        <div className="flex-1 min-w-[200px]">
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Filter by Type</label>
          <select 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-full p-4 bg-white rounded-2xl border border-slate-200 focus:ring-4 focus:ring-slate-900/5 outline-none font-bold text-slate-600 transition-all shadow-sm"
          >
            {types.map(t => <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>)}
          </select>
        </div>
      </div>

      <NewWelfareRequestModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdded={fetchWelfare}
        members={members}
      />

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirmId && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[120] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl text-center"
            >
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Trash2 size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Delete Request?</h3>
              <p className="text-slate-500 text-sm mb-8">This action cannot be undone. Are you sure you want to delete this welfare request?</p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setDeleteConfirmId(null)}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => handleDelete(deleteConfirmId)}
                  className="flex-1 py-3 bg-red-500 text-white rounded-xl font-bold hover:bg-red-600 transition-all shadow-lg shadow-red-500/20"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="glass-card rounded-[2.5rem] overflow-hidden">
        <div className="p-10 border-b border-slate-50 flex justify-between items-center">
          <h3 className="text-2xl font-serif font-bold text-slate-900 tracking-tight">Welfare Requests</h3>
          <span className="px-4 py-1.5 bg-slate-100 text-slate-500 rounded-full text-xs font-bold">
            {filteredRequests.length} Total
          </span>
        </div>
        
        {loading ? (
          <div className="py-20 text-center">
            <div className="w-10 h-10 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-400 font-medium">Loading requests...</p>
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="py-20 text-center bg-slate-50/50">
            <p className="text-slate-500 font-bold">No welfare requests match your filters</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[1000px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">Member Name</th>
                  <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">Request Type</th>
                  <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">Amount</th>
                  <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">Status</th>
                  <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400">Date</th>
                  <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest text-slate-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-slate-50/50 transition-all group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 shadow-sm border border-slate-50 font-bold">
                          {req.member_name?.charAt(0) || '?'}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{req.member_name}</p>
                          <p className="text-[10px] text-slate-400 font-mono">{req.member_id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-sm font-medium text-slate-600">{req.type}</span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-lg font-bold text-slate-800">₦{req.amount.toLocaleString()}</span>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider ${
                        req.status === 'Approved' ? 'bg-blue-50 text-blue-600' : 
                        req.status === 'Pending' ? 'bg-amber-50 text-amber-600' : 
                        req.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' :
                        'bg-red-50 text-red-600'
                      }`}>
                        {req.status}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-xs font-medium text-slate-500">{new Date(req.request_date).toLocaleDateString()}</span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                        <div className="relative group/status">
                          <button className="p-2.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all" title="Update Status">
                            <Edit2 size={16} />
                          </button>
                          <div className="absolute right-0 bottom-full mb-2 hidden group-hover/status:block z-20 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 min-w-[140px]">
                            {statuses.filter(s => s !== 'All').map(s => (
                              <button 
                                key={s}
                                onClick={() => handleUpdateStatus(req.id, s)}
                                className={`w-full text-left px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                                  req.status === s ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'
                                }`}
                              >
                                {s}
                              </button>
                            ))}
                          </div>
                        </div>
                        <button 
                          onClick={() => setDeleteConfirmId(req.id)}
                          className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                          title="Delete Request"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

const NewElectionModal = ({ isOpen, onClose, onAdded }: any) => {
  const [formData, setFormData] = useState({ title: '', date: new Date().toISOString().split('T')[0] });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/elections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    if (res.ok) {
      onAdded();
      onClose();
      setFormData({ title: '', date: new Date().toISOString().split('T')[0] });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-[2.5rem] p-10 max-w-lg w-full shadow-2xl"
      >
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-serif font-bold text-slate-900">New Election</h3>
          <button onClick={onClose} className="p-3 hover:bg-slate-50 rounded-2xl text-slate-400"><X size={24} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Election Title</label>
            <input 
              required
              type="text" 
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none font-medium"
              placeholder="e.g. 2026 Executive Council Elections"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Election Date</label>
            <input 
              required
              type="date" 
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none font-medium"
            />
          </div>
          <button type="submit" className="btn-primary w-full py-4">Create Election</button>
        </form>
      </motion.div>
    </div>
  );
};

const AddCandidateModal = ({ isOpen, onClose, onAdded, electionId, members }: any) => {
  const [formData, setFormData] = useState({ member_id: '', position: '', manifesto: '' });
  const [search, setSearch] = useState('');

  const filteredMembers = members.filter((m: Member) => 
    m.full_name.toLowerCase().includes(search.toLowerCase()) || m.id.includes(search)
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`/api/elections/${electionId}/candidates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    if (res.ok) {
      onAdded();
      onClose();
      setFormData({ member_id: '', position: '', manifesto: '' });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[110] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-[2.5rem] p-10 max-w-lg w-full shadow-2xl"
      >
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-serif font-bold text-slate-900">Add Candidate</h3>
          <button onClick={onClose} className="p-3 hover:bg-slate-50 rounded-2xl text-slate-400"><X size={24} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Select Member</label>
            <div className="space-y-2">
              <input 
                type="text"
                placeholder="Search member..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full p-3 bg-slate-50 rounded-xl border border-slate-100 outline-none text-sm"
              />
              <select 
                required
                value={formData.member_id}
                onChange={(e) => setFormData({...formData, member_id: e.target.value})}
                className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none font-medium"
              >
                <option value="">Select Candidate</option>
                {filteredMembers.map((m: Member) => (
                  <option key={m.id} value={m.id}>{m.full_name} ({m.id})</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Position</label>
            <input 
              required
              type="text" 
              value={formData.position}
              onChange={(e) => setFormData({...formData, position: e.target.value})}
              className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none font-medium"
              placeholder="e.g. President, Secretary"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Manifesto</label>
            <textarea 
              rows={3}
              value={formData.manifesto}
              onChange={(e) => setFormData({...formData, manifesto: e.target.value})}
              className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none font-medium resize-none"
              placeholder="Candidate's vision..."
            />
          </div>
          <button type="submit" className="btn-primary w-full py-4">Add Candidate</button>
        </form>
      </motion.div>
    </div>
  );
};

const MemberSelectionModal = ({ isOpen, onClose, onSelect, members, title }: any) => {
  const [search, setSearch] = useState('');
  const filteredMembers = members.filter((m: Member) => 
    m.full_name.toLowerCase().includes(search.toLowerCase()) || m.id.includes(search)
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[120] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-[2.5rem] p-10 max-w-lg w-full shadow-2xl max-h-[80vh] flex flex-col"
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-serif font-bold text-slate-900">{title || 'Select Member'}</h3>
          <button onClick={onClose} className="p-3 hover:bg-slate-50 rounded-2xl text-slate-400"><X size={24} /></button>
        </div>
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search members..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-2xl border border-slate-100 outline-none font-medium"
          />
        </div>
        <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
          {filteredMembers.map((member: Member) => (
            <button 
              key={member.id}
              onClick={() => onSelect(member.id)}
              className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-all text-left border border-transparent hover:border-slate-100"
            >
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-100 flex items-center justify-center text-slate-400 font-bold">
                {member.image_url ? (
                  <img src={member.image_url} alt="" className="w-full h-full object-cover" />
                ) : (
                  member.full_name.charAt(0)
                )}
              </div>
              <div>
                <p className="font-bold text-slate-900 text-sm">{member.full_name}</p>
                <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{member.id}</p>
              </div>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

const VotingView = () => {
  const [elections, setElections] = useState<Election[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [isElectionModalOpen, setIsElectionModalOpen] = useState(false);
  const [isCandidateModalOpen, setIsCandidateModalOpen] = useState(false);
  const [isVoterSelectionOpen, setIsVoterSelectionOpen] = useState(false);
  const [selectedElectionId, setSelectedElectionId] = useState<number | null>(null);
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchElections = async () => {
    setLoading(true);
    const res = await fetch('/api/elections');
    const data = await res.json();
    setElections(data);
    setLoading(false);
  };

  const fetchMembers = async () => {
    const res = await fetch('/api/members');
    const data = await res.json();
    setMembers(data);
  };

  useEffect(() => {
    fetchElections();
    fetchMembers();
  }, []);

  const handleUpdateStatus = async (id: number, status: string) => {
    await fetch(`/api/elections/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    fetchElections();
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this election and all its data?')) return;
    await fetch(`/api/elections/${id}`, { method: 'DELETE' });
    fetchElections();
  };

  const handleVote = async (memberId: string) => {
    if (!selectedElectionId || !selectedCandidateId) return;

    try {
      const res = await fetch(`/api/elections/${selectedElectionId}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ member_id: memberId, candidate_id: selectedCandidateId })
      });
      const data = await res.json();
      if (res.ok) {
        alert('Vote cast successfully!');
        setIsVoterSelectionOpen(false);
        fetchElections();
      } else {
        alert(data.error || 'Failed to cast vote');
      }
    } catch (err) {
      alert('Voting failed');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-4xl font-serif font-bold text-yoruba-indigo tracking-tight">Elections & Voting</h2>
          <p className="text-slate-500 text-sm mt-1">Participate in community leadership selection and nominations</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsElectionModalOpen(true)}
          className="btn-primary flex items-center gap-2 shadow-xl shadow-yoruba-indigo/20"
        >
          <Plus size={20} /> New Election
        </motion.button>
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <div className="w-12 h-12 border-4 border-slate-200 border-t-yoruba-indigo rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400 font-medium">Loading elections...</p>
        </div>
      ) : elections.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-24 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100 shadow-sm"
        >
          <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Vote size={48} className="text-slate-200" />
          </div>
          <h3 className="text-2xl font-serif font-bold text-slate-900">No elections scheduled</h3>
          <p className="text-slate-400 text-sm mt-2 max-w-xs mx-auto">Check back later for upcoming community elections and leadership opportunities.</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-10">
          {elections.map((election, idx) => (
            <motion.div 
              key={election.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card rounded-[3rem] overflow-hidden border border-slate-100 shadow-xl"
            >
              <div className="p-10 border-b border-slate-50 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-gradient-to-r from-slate-50/50 to-transparent">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] shadow-sm ${
                      election.status === 'Active' ? 'bg-emerald-500 text-white' : 
                      election.status === 'Completed' ? 'bg-slate-900 text-white' : 
                      'bg-amber-500 text-white'
                    }`}>
                      {election.status}
                    </span>
                    <span className="px-4 py-1.5 bg-white border border-slate-100 rounded-full text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                      <Calendar size={12} /> {new Date(election.date).toLocaleDateString(undefined, { dateStyle: 'long' })}
                    </span>
                    {election.status === 'Completed' && (
                      <span className="px-4 py-1.5 bg-yoruba-gold/10 text-yoruba-gold rounded-full text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-2">
                        <Trophy size={12} /> Results Tabulated
                      </span>
                    )}
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-yoruba-indigo leading-tight">{election.title}</h3>
                  <div className="mt-4 flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <Users size={16} className="text-slate-400" />
                      <span className="text-sm font-bold text-slate-600">{election.candidates.length} Candidates</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Vote size={16} className="text-slate-400" />
                      <span className="text-sm font-bold text-slate-600">{election.total_votes} Total Votes</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  {election.status === 'Upcoming' && (
                    <button 
                      onClick={() => handleUpdateStatus(election.id, 'Active')}
                      className="px-6 py-3 bg-emerald-500 text-white rounded-2xl text-xs font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2"
                    >
                      <Check size={16} /> Start Voting
                    </button>
                  )}
                  {election.status === 'Active' && (
                    <button 
                      onClick={() => handleUpdateStatus(election.id, 'Completed')}
                      className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-xs font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 flex items-center gap-2"
                    >
                      <BarChart3 size={16} /> End & Tabulate
                    </button>
                  )}
                  <button 
                    onClick={() => { setSelectedElectionId(election.id); setIsCandidateModalOpen(true); }}
                    className="px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl text-xs font-bold hover:bg-slate-50 transition-all flex items-center gap-2"
                  >
                    <Plus size={16} /> Nominate Candidate
                  </button>
                  <button 
                    onClick={() => handleDelete(election.id)}
                    className="p-3 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all border border-transparent hover:border-red-100"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>

              <div className="p-10">
                {election.candidates.length === 0 ? (
                  <div className="py-16 text-center border-2 border-dashed border-slate-100 rounded-[2.5rem] bg-slate-50/30">
                    <Users size={40} className="mx-auto text-slate-200 mb-4" />
                    <p className="text-slate-400 font-medium">No candidates nominated for this election yet.</p>
                    <button 
                      onClick={() => { setSelectedElectionId(election.id); setIsCandidateModalOpen(true); }}
                      className="mt-4 text-yoruba-indigo font-bold text-sm hover:underline"
                    >
                      Nominate the first candidate
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {election.candidates.map((candidate) => {
                      const isWinner = election.status === 'Completed' && 
                                      election.candidates.every(c => c.vote_count <= candidate.vote_count) && 
                                      candidate.vote_count > 0;
                      const votePercentage = election.total_votes > 0 ? (candidate.vote_count / election.total_votes) * 100 : 0;

                      return (
                        <motion.div 
                          key={candidate.id} 
                          whileHover={{ y: -5 }}
                          className={`bg-white border rounded-[2.5rem] p-8 transition-all relative overflow-hidden flex flex-col ${
                            isWinner ? 'border-yoruba-gold ring-4 ring-yoruba-gold/5 shadow-2xl shadow-yoruba-gold/10' : 'border-slate-100 hover:shadow-xl'
                          }`}
                        >
                          {isWinner && (
                            <div className="absolute top-0 right-0 bg-yoruba-gold text-yoruba-indigo px-6 py-2 rounded-bl-3xl font-bold text-[10px] uppercase tracking-widest flex items-center gap-2 shadow-lg">
                              <Trophy size={14} /> Winner
                            </div>
                          )}

                          <div className="flex items-center gap-5 mb-8">
                            <div className={`w-20 h-20 rounded-[1.5rem] overflow-hidden shadow-lg ring-4 ${isWinner ? 'ring-yoruba-gold/20' : 'ring-slate-50'}`}>
                              {candidate.image_url ? (
                                <img src={candidate.image_url} alt={candidate.full_name} className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full bg-yoruba-indigo text-white flex items-center justify-center font-bold text-2xl">
                                  {candidate.full_name.charAt(0)}
                                </div>
                              )}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-bold text-slate-900 text-xl leading-tight">{candidate.full_name}</h4>
                              <p className="text-[10px] font-bold text-yoruba-terracotta uppercase tracking-[0.2em] mt-2 bg-yoruba-terracotta/5 inline-block px-3 py-1 rounded-lg">
                                {candidate.position}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex-1">
                            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Manifesto</h5>
                            <p className="text-sm text-slate-500 leading-relaxed mb-8 italic line-clamp-4">
                              "{candidate.manifesto || 'No manifesto provided.'}"
                            </p>
                          </div>

                          <div className="mt-auto pt-8 border-t border-slate-50">
                            <div className="flex items-center justify-between mb-4">
                              <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Votes Received</p>
                                <p className="text-3xl font-bold text-slate-900 mt-1">{candidate.vote_count}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Share</p>
                                <p className="text-xl font-bold text-yoruba-indigo mt-1">{votePercentage.toFixed(1)}%</p>
                              </div>
                            </div>

                            {election.status === 'Active' && (
                              <motion.button 
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => {
                                  setSelectedElectionId(election.id);
                                  setSelectedCandidateId(candidate.member_id);
                                  setIsVoterSelectionOpen(true);
                                }}
                                className="w-full py-4 bg-yoruba-indigo text-white rounded-2xl font-bold text-sm hover:bg-slate-800 transition-all shadow-xl shadow-yoruba-indigo/20 flex items-center justify-center gap-2"
                              >
                                <Vote size={18} /> Cast Your Vote
                              </motion.button>
                            )}

                            {(election.status === 'Completed' || election.status === 'Active') && (
                              <div className="w-full bg-slate-100 h-3 rounded-full mt-4 overflow-hidden shadow-inner">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${votePercentage}%` }}
                                  transition={{ duration: 1, ease: "easeOut" }}
                                  className={`h-full transition-all duration-1000 ${isWinner ? 'bg-yoruba-gold' : 'bg-yoruba-indigo'}`}
                                />
                              </div>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </div>
              
              {election.status === 'Completed' && (
                <div className="px-8 py-4 bg-slate-900 text-white flex justify-between items-center">
                  <span className="text-xs font-bold uppercase tracking-widest">Total Votes Cast</span>
                  <span className="text-lg font-bold">{election.total_votes}</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}

      <NewElectionModal 
        isOpen={isElectionModalOpen}
        onClose={() => setIsElectionModalOpen(false)}
        onAdded={fetchElections}
      />

      <AddCandidateModal 
        isOpen={isCandidateModalOpen}
        onClose={() => setIsCandidateModalOpen(false)}
        onAdded={fetchElections}
        electionId={selectedElectionId}
        members={members}
      />

      <MemberSelectionModal 
        isOpen={isVoterSelectionOpen}
        onClose={() => setIsVoterSelectionOpen(false)}
        onSelect={handleVote}
        members={members}
        title="Confirm Your Identity to Vote"
      />
    </div>
  );
};

const ReportsView = () => {
  const [reportType, setReportType] = useState('Membership');
  const [dateRange, setDateRange] = useState('This Month');
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchReportData = async () => {
    setLoading(true);
    try {
      let endpoint = '';
      if (reportType === 'Membership') endpoint = '/api/members';
      else if (reportType === 'Attendance') endpoint = '/api/attendance';
      else if (reportType === 'Finance') endpoint = '/api/finances';
      else if (reportType === 'Welfare') endpoint = '/api/welfare';

      const res = await fetch(endpoint);
      const result = await res.json();
      setData(result);
    } catch (err) {
      console.error('Failed to fetch report data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReportData();
  }, [reportType]);

  const exportToCSV = () => {
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${reportType}_Report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.text(`${reportType} Report`, 14, 15);
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 22);
    
    const tableData = data.map(item => Object.values(item));
    const headers = data.length > 0 ? Object.keys(data[0]) : [];

    (doc as any).autoTable({
      head: [headers],
      body: tableData,
      startY: 30,
      styles: { fontSize: 8 },
      headStyles: { fillStyle: '#1E1B4B' }
    });

    doc.save(`${reportType}_Report.pdf`);
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-serif font-bold text-yoruba-indigo tracking-tight">Reporting Center</h2>
          <p className="text-slate-500 text-sm mt-1">Generate and export detailed community insights</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button 
            onClick={exportToCSV}
            className="flex-1 md:flex-none px-6 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all shadow-sm"
          >
            <FileUp size={18} /> Export CSV
          </button>
          <button 
            onClick={exportToPDF}
            className="flex-1 md:flex-none px-6 py-3 bg-yoruba-indigo text-white rounded-2xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-yoruba-indigo/90 transition-all shadow-lg shadow-yoruba-indigo/20"
          >
            <FileDown size={18} /> Export PDF
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card rounded-[2rem] p-8 space-y-6">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-3">Report Configuration</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Report Type</label>
                <div className="space-y-2">
                  {['Membership', 'Attendance', 'Finance', 'Welfare'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setReportType(type)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                        reportType === type ? 'bg-yoruba-indigo text-white shadow-lg' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Date Range</label>
                <select 
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-bold text-slate-600 transition-all"
                >
                  {['Today', 'This Week', 'This Month', 'This Quarter', 'This Year', 'All Time'].map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
            </div>

            <button 
              onClick={fetchReportData}
              className="w-full py-4 bg-yoruba-gold text-yoruba-indigo rounded-2xl font-bold text-sm hover:bg-yoruba-gold/90 transition-all shadow-lg shadow-yoruba-gold/20"
            >
              Refresh Data
            </button>
          </div>

          <div className="glass-card rounded-[2rem] p-8 bg-emerald-50 border-emerald-100">
            <div className="flex items-center gap-3 text-emerald-600 mb-2">
              <TrendingUp size={20} />
              <span className="font-bold text-sm uppercase tracking-wider">Quick Insight</span>
            </div>
            <p className="text-xs text-emerald-800/70 leading-relaxed">
              {reportType === 'Membership' && 'Membership has grown by 12% in the last 3 months.'}
              {reportType === 'Attendance' && 'Average attendance is up by 5% since implementing QR codes.'}
              {reportType === 'Finance' && 'Contributions are 92% on track for the current quarter.'}
              {reportType === 'Welfare' && 'Welfare support has reached 15 families this month.'}
            </p>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="glass-card rounded-[2.5rem] overflow-hidden min-h-[600px]">
            <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-white">
              <h3 className="text-xl font-serif font-bold text-yoruba-indigo">{reportType} Data Preview</h3>
              <span className="px-4 py-1.5 bg-slate-100 text-slate-500 rounded-full text-xs font-bold">
                {data.length} Records Found
              </span>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center h-[500px]">
                <div className="w-12 h-12 border-4 border-slate-200 border-t-yoruba-indigo rounded-full animate-spin mb-4"></div>
                <p className="text-slate-400 font-medium tracking-wide">Compiling report data...</p>
              </div>
            ) : data.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[500px] text-center p-10">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                  <FileText size={40} className="text-slate-200" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">No data available</h4>
                <p className="text-slate-400 max-w-xs mt-2 text-sm">There are no records matching your current configuration.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50 border-b border-slate-100">
                      {Object.keys(data[0]).slice(0, 6).map((header) => (
                        <th key={header} className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                          {header.replace('_', ' ')}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {data.map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50/30 transition-all">
                        {Object.values(row).slice(0, 6).map((val: any, j) => (
                          <td key={j} className="px-8 py-5 text-sm font-medium text-slate-600">
                            {typeof val === 'number' && val > 1000 ? `₦${val.toLocaleString()}` : String(val)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const SettingsView = ({ settings, onUpdate }: { settings: any, onUpdate: () => void }) => {
  const [formData, setFormData] = useState(settings);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('general');

  useEffect(() => {
    setFormData(settings);
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        onUpdate();
        alert('Settings updated successfully');
      }
    } catch (err) {
      alert('Failed to update settings');
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'email', label: 'Email Setup', icon: Mail },
    { id: 'ai', label: 'AI Configuration', icon: Cpu },
    { id: 'payments', label: 'Payment Gateways', icon: CreditCard },
  ];

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-serif font-bold text-yoruba-indigo tracking-tight">Application Settings</h2>
        <p className="text-slate-500 text-sm mt-1">Configure community-wide preferences and parameters</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all ${
                activeTab === tab.id 
                  ? 'bg-yoruba-indigo text-white shadow-lg shadow-yoruba-indigo/20' 
                  : 'bg-white text-slate-500 hover:bg-slate-50'
              }`}
            >
              <tab.icon size={20} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 space-y-8">
          <form onSubmit={handleSubmit} className="glass-card rounded-[2.5rem] p-10 space-y-8 min-h-[600px] flex flex-col">
            <div className="flex-1">
              {activeTab === 'general' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                  <div className="space-y-6">
                    <h3 className="text-xl font-serif font-bold text-yoruba-indigo border-b border-slate-100 pb-4">General Configuration</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Community Name</label>
                        <input 
                          type="text" 
                          value={formData.community_name || ''}
                          onChange={(e) => setFormData({...formData, community_name: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Default Currency</label>
                        <input 
                          type="text" 
                          value={formData.currency || ''}
                          onChange={(e) => setFormData({...formData, currency: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-xl font-serif font-bold text-yoruba-indigo border-b border-slate-100 pb-4">Gamification Rules</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Points per Contribution</label>
                        <input 
                          type="number" 
                          value={formData.points_per_contribution || 0}
                          onChange={(e) => setFormData({...formData, points_per_contribution: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Points per Attendance</label>
                        <input 
                          type="number" 
                          value={formData.points_per_attendance || 0}
                          onChange={(e) => setFormData({...formData, points_per_attendance: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Points per QR Check-in</label>
                        <input 
                          type="number" 
                          value={formData.points_per_qr_checkin || 0}
                          onChange={(e) => setFormData({...formData, points_per_qr_checkin: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'email' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                  <div className="space-y-6">
                    <h3 className="text-xl font-serif font-bold text-yoruba-indigo border-b border-slate-100 pb-4">SMTP Configuration</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">SMTP Host</label>
                        <input 
                          type="text" 
                          value={formData.email_smtp_host || ''}
                          onChange={(e) => setFormData({...formData, email_smtp_host: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                          placeholder="smtp.example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">SMTP Port</label>
                        <input 
                          type="text" 
                          value={formData.email_smtp_port || ''}
                          onChange={(e) => setFormData({...formData, email_smtp_port: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                          placeholder="587"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">SMTP Username</label>
                        <input 
                          type="text" 
                          value={formData.email_smtp_user || ''}
                          onChange={(e) => setFormData({...formData, email_smtp_user: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">SMTP Password</label>
                        <input 
                          type="password" 
                          value={formData.email_smtp_pass || ''}
                          onChange={(e) => setFormData({...formData, email_smtp_pass: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-xl font-serif font-bold text-yoruba-indigo border-b border-slate-100 pb-4">Sender Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">From Name</label>
                        <input 
                          type="text" 
                          value={formData.email_from_name || ''}
                          onChange={(e) => setFormData({...formData, email_from_name: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">From Email Address</label>
                        <input 
                          type="email" 
                          value={formData.email_from_address || ''}
                          onChange={(e) => setFormData({...formData, email_from_address: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button 
                      type="button"
                      onClick={() => alert('SMTP connection test initiated...')}
                      className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
                    >
                      <Mail size={16} /> Send Test Email
                    </button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'ai' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                  <div className="space-y-6">
                    <h3 className="text-xl font-serif font-bold text-yoruba-indigo border-b border-slate-100 pb-4">AI Service Configuration</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">AI Provider</label>
                        <select 
                          value={formData.ai_provider || 'gemini'}
                          onChange={(e) => setFormData({...formData, ai_provider: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                        >
                          <option value="gemini">Google Gemini</option>
                          <option value="openai">OpenAI</option>
                          <option value="anthropic">Anthropic</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Model Name</label>
                        <input 
                          type="text" 
                          value={formData.ai_model || ''}
                          onChange={(e) => setFormData({...formData, ai_model: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                          placeholder="gemini-3-flash-preview"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">API Key</label>
                        <div className="relative">
                          <input 
                            type="password" 
                            value={formData.ai_api_key || ''}
                            onChange={(e) => setFormData({...formData, ai_api_key: e.target.value})}
                            className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all pr-12"
                          />
                          <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                        </div>
                        <p className="mt-2 text-[10px] text-slate-400">Your API key is stored securely and never exposed to the client.</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button 
                      type="button"
                      onClick={() => alert('AI API connection test initiated...')}
                      className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
                    >
                      <Cpu size={16} /> Test AI Connection
                    </button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'payments' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                  <div className="space-y-6">
                    <h3 className="text-xl font-serif font-bold text-yoruba-indigo border-b border-slate-100 pb-4">Online Gateways</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">P</div>
                          <h4 className="font-bold text-slate-900">Paystack</h4>
                        </div>
                        <div className="space-y-3">
                          <input 
                            type="text" 
                            placeholder="Public Key"
                            value={formData.paystack_public_key || ''}
                            onChange={(e) => setFormData({...formData, paystack_public_key: e.target.value})}
                            className="w-full p-3 bg-white rounded-xl border border-slate-100 text-xs outline-none"
                          />
                          <input 
                            type="password" 
                            placeholder="Secret Key"
                            value={formData.paystack_secret_key || ''}
                            onChange={(e) => setFormData({...formData, paystack_secret_key: e.target.value})}
                            className="w-full p-3 bg-white rounded-xl border border-slate-100 text-xs outline-none"
                          />
                        </div>
                      </div>

                      <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white font-bold">F</div>
                          <h4 className="font-bold text-slate-900">Flutterwave</h4>
                        </div>
                        <div className="space-y-3">
                          <input 
                            type="text" 
                            placeholder="Public Key"
                            value={formData.flutterwave_public_key || ''}
                            onChange={(e) => setFormData({...formData, flutterwave_public_key: e.target.value})}
                            className="w-full p-3 bg-white rounded-xl border border-slate-100 text-xs outline-none"
                          />
                          <input 
                            type="password" 
                            placeholder="Secret Key"
                            value={formData.flutterwave_secret_key || ''}
                            onChange={(e) => setFormData({...formData, flutterwave_secret_key: e.target.value})}
                            className="w-full p-3 bg-white rounded-xl border border-slate-100 text-xs outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-xl font-serif font-bold text-yoruba-indigo border-b border-slate-100 pb-4">Bank & Offline Payments</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Bank Name</label>
                        <input 
                          type="text" 
                          value={formData.bank_name || ''}
                          onChange={(e) => setFormData({...formData, bank_name: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Account Number</label>
                        <input 
                          type="text" 
                          value={formData.bank_account_number || ''}
                          onChange={(e) => setFormData({...formData, bank_account_number: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Account Name</label>
                        <input 
                          type="text" 
                          value={formData.bank_account_name || ''}
                          onChange={(e) => setFormData({...formData, bank_account_name: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Offline Payment Instructions</label>
                        <textarea 
                          rows={3}
                          value={formData.offline_payment_instructions || ''}
                          onChange={(e) => setFormData({...formData, offline_payment_instructions: e.target.value})}
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-4 focus:ring-slate-900/5 outline-none font-medium text-slate-700 transition-all resize-none"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            <div className="flex justify-end pt-8 border-t border-slate-100">
              <button 
                type="submit" 
                disabled={saving}
                className="btn-primary px-10 flex items-center gap-2"
              >
                {saving ? 'Saving...' : <><Shield size={20} /> Save Changes</>}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card rounded-3xl p-8 bg-yoruba-indigo text-white flex justify-between items-center">
          <div>
            <h3 className="text-xl font-serif font-bold mb-2">System Status</h3>
            <div className="flex items-center gap-4 text-sm text-white/70">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                <span>API: Online</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                <span>DB: Connected</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                <span>Mail: Pending Config</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-widest text-white/50 mb-1">Version</p>
            <p className="font-mono font-bold">v2.5.0-stable</p>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-8">
          <h3 className="text-lg font-serif font-bold text-yoruba-indigo mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="p-3 bg-slate-50 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all flex flex-col items-center gap-2">
              <Download size={16} /> Backup Data
            </button>
            <button className="p-3 bg-slate-50 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all flex flex-col items-center gap-2">
              <Upload size={16} /> Restore Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const RewardsView = ({ settings }: { settings: any }) => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-serif font-bold text-yoruba-indigo">Community Rewards</h2>
        <div className="flex items-center gap-2 bg-yoruba-gold/20 px-4 py-2 rounded-full">
          <Trophy size={20} className="text-yoruba-gold" />
          <span className="font-bold text-yoruba-indigo">Your Points: 1,250</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: 'Forum Pillar', icon: Award, desc: '10+ years of active membership', earned: true, color: 'bg-blue-500/20 text-blue-600' },
          { title: 'Consistent', icon: Calendar, desc: '12 consecutive meetings attended', earned: true, color: 'bg-emerald-500/20 text-emerald-600' },
          { title: 'Philanthropist', icon: Heart, desc: 'Donated over ₦100,000', earned: false, color: 'bg-rose-500/20 text-rose-600' },
          { title: 'Early Bird', icon: Bell, desc: 'Arrived early to 5 meetings', earned: true, color: 'bg-amber-500/20 text-amber-600' },
        ].map((badge, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`glass-card p-8 rounded-[2.5rem] text-center relative overflow-hidden group ${!badge.earned && 'opacity-40 grayscale'}`}
          >
            <div className={`w-20 h-20 mx-auto rounded-[2rem] flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-6 ${badge.color}`}>
              <badge.icon size={40} strokeWidth={2.5} />
            </div>
            <h4 className="font-bold text-yoruba-indigo text-lg">{badge.title}</h4>
            <p className="text-xs text-slate-500 mt-2 font-medium">{badge.desc}</p>
            <div className="mt-6">
              {badge.earned ? (
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-emerald-500 text-white rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-emerald-500/20">
                  <Check size={12} /> Earned
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-slate-100 text-slate-400 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  <Lock size={12} /> Locked
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass-card rounded-3xl p-8">
        <h3 className="text-xl font-serif font-bold text-yoruba-indigo mb-6">Point System</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="font-bold text-yoruba-terracotta text-sm uppercase tracking-wider">How to earn</h4>
            {[
              { action: 'Meeting Attendance', points: `+${settings.points_per_attendance}` },
              { action: 'QR Check-in', points: `+${settings.points_per_qr_checkin}` },
              { action: 'Monthly Contribution', points: `+${settings.points_per_contribution}` },
              { action: 'New Member Referral', points: '+50' },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-white/50 rounded-xl">
                <span className="text-sm font-medium text-yoruba-indigo">{item.action}</span>
                <span className="font-bold text-emerald-600">{item.points}</span>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-yoruba-terracotta text-sm uppercase tracking-wider">Redeem for</h4>
            {[
              { reward: 'Meeting Lunch Voucher', cost: '200 pts' },
              { reward: 'Forum Branded Cap', cost: '500 pts' },
              { reward: 'Annual Levy Waiver', cost: '2000 pts' },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-white/50 rounded-xl">
                <span className="text-sm font-medium text-yoruba-indigo">{item.reward}</span>
                <span className="font-bold text-yoruba-gold">{item.cost}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 1024);
  const [stats, setStats] = useState<DashboardStats>({ totalMembers: 0, activeProjects: 0, totalBalance: 0, pendingTasks: 0 });
  const [birthdays, setBirthdays] = useState<{ today: any[], upcoming: any[] }>({ today: [], upcoming: [] });
  const [settings, setSettings] = useState<any>({
    community_name: 'Ijebu Forum Abuja',
    currency: '₦',
    points_per_contribution: '20',
    points_per_attendance: '10',
    points_per_qr_checkin: '15'
  });

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      const data = await res.json();
      if (Object.keys(data).length > 0) setSettings(data);
    } catch (err) {
      console.error('Failed to fetch settings');
    }
  };

  useEffect(() => {
    const fetchStats = async () => {
      const statsRes = await fetch('/api/stats');
      const statsData = await statsRes.json();
      
      const tasksRes = await fetch('/api/tasks');
      const tasksData = await tasksRes.json();
      const pendingTasks = tasksData.filter((t: any) => t.status !== 'Completed').length;
      
      setStats({ ...statsData, pendingTasks });
    };

    fetchStats();
    fetchSettings();

    const fetchBirthdays = async () => {
      try {
        const res = await fetch('/api/birthdays');
        const data = await res.json();
        setBirthdays(data);
      } catch (err) {
        console.error('Failed to fetch birthdays');
      }
    };
    fetchBirthdays();

    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-yoruba-cream font-sans">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        settings={settings}
      />

      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-yoruba-indigo text-white flex items-center justify-between px-6 z-40 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-yoruba-gold rounded flex items-center justify-center font-serif font-bold text-yoruba-indigo">
            {settings.community_name.split(' ').map((w: string) => w[0]).join('').slice(0, 3)}
          </div>
          <span className="font-serif font-bold">{settings.community_name}</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 hover:bg-white/10 rounded-lg"
        >
          <Menu size={24} />
        </button>
      </div>

      <main className={`transition-all duration-500 ease-[0.23, 1, 0.32, 1] ${isSidebarOpen ? 'lg:ml-[280px]' : 'lg:ml-[88px]'} p-4 md:p-10 pt-24 lg:pt-10`}>
        <div className="max-w-7xl mx-auto relative">
          {/* Floating Background Elements */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none animate-float" />
          <div className="absolute top-1/2 -left-20 w-48 h-48 bg-pink-500/5 rounded-full blur-3xl pointer-events-none animate-float" style={{ animationDelay: '2s' }} />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ 
                duration: 0.3,
                ease: [0.23, 1, 0.32, 1]
              }}
            >
              {activeTab === 'dashboard' && <Dashboard stats={stats} setActiveTab={setActiveTab} settings={settings} birthdays={birthdays} />}
              {activeTab === 'members' && <MembersView setActiveTab={setActiveTab} />}
              {activeTab === 'tasks' && <TasksView />}
              {activeTab === 'finance' && <FinanceView />}
              {activeTab === 'attendance' && <AttendanceView />}
              {activeTab === 'projects' && <ProjectsView />}
              {activeTab === 'welfare' && <WelfareView />}
              {activeTab === 'gamification' && <RewardsView settings={settings} />}
              {activeTab === 'reports' && <ReportsView />}
              {activeTab === 'settings' && <SettingsView settings={settings} onUpdate={fetchSettings} />}
              {activeTab === 'voting' && <VotingView />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Cultural Pattern Overlay */}
      <div className="fixed inset-0 pointer-events-none cultural-pattern -z-10" />
    </div>
  );
}

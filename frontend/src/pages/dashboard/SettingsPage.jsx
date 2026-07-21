import React, { useState } from "react";
import { User, Bell, Lock, HelpCircle, Info, Settings as SettingsIcon, Camera, ChevronRight, ShieldCheck, Mail, Smartphone } from "lucide-react";

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <div className="bg-white dark:bg-[#0F172A] rounded-2xl shadow-sm border border-[#E2E8F0] dark:border-gray-800 p-8 transition-colors">
            <div className="pb-6 border-b border-[#F1F5F9] dark:border-gray-800 mb-8 transition-colors">
              <h2 className="text-xl font-bold text-[#1E293B] dark:text-white">Profile Details</h2>
              <p className="text-sm text-[#64748B] dark:text-gray-400 mt-1">Manage your public profile and personal information.</p>
            </div>
            
            <div className="flex items-center gap-8 mb-10">
               <div className="relative">
                  <div className="h-24 w-24 rounded-full bg-[#E5F0FF] dark:bg-blue-900/30 text-[#3155C6] dark:text-blue-400 flex items-center justify-center text-3xl font-extrabold border-4 border-white dark:border-[#0F172A] shadow-md transition-colors">
                     JD
                  </div>
                  <button className="absolute bottom-0 right-0 bg-[#3155C6] dark:bg-blue-600 text-white p-2 rounded-full shadow-lg hover:bg-[#254CCA] dark:hover:bg-blue-700 transition-colors border-2 border-white dark:border-[#0F172A]">
                     <Camera className="w-4 h-4" />
                  </button>
               </div>
               <div>
                  <h3 className="font-bold text-[#1E293B] dark:text-white text-lg">Avatar</h3>
                  <p className="text-sm text-[#64748B] dark:text-gray-400 mt-1 mb-3">JPG, GIF or PNG. Max size of 800K</p>
                  <button className="text-sm font-bold text-[#3155C6] dark:text-blue-400 hover:underline">Remove Avatar</button>
               </div>
            </div>

            <form className="space-y-6 max-w-xl">
              <div className="grid grid-cols-2 gap-6">
                 <div>
                   <label className="block text-sm font-bold text-[#1E293B] dark:text-gray-300 mb-2">First Name</label>
                   <input className="w-full bg-[#F8FAFC] dark:bg-[#1E293B] border border-transparent dark:border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3155C6]/50 focus:border-[#3155C6] transition-all text-[#1E293B] dark:text-white" defaultValue="John" />
                 </div>
                 <div>
                   <label className="block text-sm font-bold text-[#1E293B] dark:text-gray-300 mb-2">Last Name</label>
                   <input className="w-full bg-[#F8FAFC] dark:bg-[#1E293B] border border-transparent dark:border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3155C6]/50 focus:border-[#3155C6] transition-all text-[#1E293B] dark:text-white" defaultValue="Doe" />
                 </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-[#1E293B] dark:text-gray-300 mb-2">Current Grade Level</label>
                <select className="w-full bg-[#F8FAFC] dark:bg-[#1E293B] border border-transparent dark:border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3155C6]/50 focus:border-[#3155C6] transition-all text-[#1E293B] dark:text-white appearance-none">
                   <option>9th Grade</option>
                   <option>10th Grade</option>
                   <option selected>11th Grade</option>
                   <option>12th Grade</option>
                </select>
              </div>
              <div className="pt-4 flex justify-end">
                 <button type="button" className="bg-[#3155C6] dark:bg-blue-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-[#254CCA] dark:hover:bg-blue-700 transition-colors shadow-sm">
                    Save Changes
                 </button>
              </div>
            </form>
          </div>
        );

      case "account":
        return (
          <div className="bg-white dark:bg-[#0F172A] rounded-2xl shadow-sm border border-[#E2E8F0] dark:border-gray-800 p-8 transition-colors">
            <div className="pb-6 border-b border-[#F1F5F9] dark:border-gray-800 mb-8 transition-colors">
              <h2 className="text-xl font-bold text-[#1E293B] dark:text-white">Account Settings</h2>
              <p className="text-sm text-[#64748B] dark:text-gray-400 mt-1">Review contact information and academic goals.</p>
            </div>
            
            <form className="space-y-6 max-w-xl">
              <div>
                <label className="block text-sm font-bold text-[#1E293B] dark:text-gray-300 mb-2">Email Address</label>
                <div className="relative">
                   <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                   <input type="email" className="w-full bg-[#F8FAFC] dark:bg-[#1E293B] border border-transparent dark:border-gray-700 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3155C6]/50 focus:border-[#3155C6] transition-all text-[#1E293B] dark:text-white" defaultValue="johndoe@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-[#1E293B] dark:text-gray-300 mb-2">Phone Number</label>
                <div className="relative">
                   <Smartphone className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                   <input type="text" className="w-full bg-[#F8FAFC] dark:bg-[#1E293B] border border-transparent dark:border-gray-700 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3155C6]/50 focus:border-[#3155C6] transition-all text-[#1E293B] dark:text-white" placeholder="+1 (555) 000-0000" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-[#1E293B] dark:text-gray-300 mb-2">Target SAT Score</label>
                <input type="number" className="w-full bg-[#F8FAFC] dark:bg-[#1E293B] border border-transparent dark:border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3155C6]/50 focus:border-[#3155C6] transition-all text-[#1E293B] dark:text-white" defaultValue="1550" />
              </div>
              
              <div className="pt-4 flex justify-end">
                 <button type="button" className="bg-[#3155C6] dark:bg-blue-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-[#254CCA] dark:hover:bg-blue-700 transition-colors shadow-sm">
                    Update Account
                 </button>
              </div>
            </form>
          </div>
        );

      case "notifications":
        return (
          <div className="bg-white dark:bg-[#0F172A] rounded-2xl shadow-sm border border-[#E2E8F0] dark:border-gray-800 p-8 transition-colors">
            <div className="pb-6 border-b border-[#F1F5F9] dark:border-gray-800 mb-8 transition-colors">
              <h2 className="text-xl font-bold text-[#1E293B] dark:text-white">Notification Preferences</h2>
              <p className="text-sm text-[#64748B] dark:text-gray-400 mt-1">Control how and when you receive updates.</p>
            </div>
            
            <div className="space-y-6 max-w-2xl">
               {[
                 { title: "Weekly Activity Summary", desc: "Receive a breakdown of your study performance and test logic.", checked: true },
                 { title: "New Exam Alerts", desc: "Get notified immediately when new mock tests are released.", checked: true },
                 { title: "Study Plan Reminders", desc: "Reminders to stay on track with your adaptive curriculum.", checked: false },
                 { title: "SMS Notifications", desc: "Critical alerts sent directly to your phone.", checked: false }
               ].map((item, idx) => (
                 <div key={idx} className="flex items-center justify-between p-4 bg-[#F8FAFC] dark:bg-[#1E293B] rounded-xl border border-transparent dark:border-gray-700 hover:border-gray-200 dark:hover:border-gray-600 transition-colors">
                    <div className="pr-8">
                       <h4 className="font-bold text-[#1E293B] dark:text-white">{item.title}</h4>
                       <p className="text-sm text-[#64748B] dark:text-gray-400 mt-1">{item.desc}</p>
                    </div>
                    {/* Minimal Toggle Switch */}
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input type="checkbox" className="sr-only peer" defaultChecked={item.checked} />
                      <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#3155C6] dark:peer-checked:bg-blue-600"></div>
                    </label>
                 </div>
               ))}
            </div>
          </div>
        );

      case "security":
        return (
          <div className="bg-white dark:bg-[#0F172A] rounded-2xl shadow-sm border border-[#E2E8F0] dark:border-gray-800 p-8 transition-colors">
            <div className="pb-6 border-b border-[#F1F5F9] dark:border-gray-800 mb-8 transition-colors">
              <h2 className="text-xl font-bold text-[#1E293B] dark:text-white">Security</h2>
              <p className="text-sm text-[#64748B] dark:text-gray-400 mt-1">Keep your account safe and manage connected devices.</p>
            </div>
            
            <form className="space-y-6 max-w-xl">
              <div>
                <label className="block text-sm font-bold text-[#1E293B] dark:text-gray-300 mb-2">Current Password</label>
                <input type="password" placeholder="Enter current password" className="w-full bg-[#F8FAFC] dark:bg-[#1E293B] border border-transparent dark:border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3155C6]/50 focus:border-[#3155C6] transition-all text-[#1E293B] dark:text-white" />
              </div>
              <div className="pt-2">
                <label className="block text-sm font-bold text-[#1E293B] dark:text-gray-300 mb-2">New Password</label>
                <input type="password" placeholder="Enter new password" className="w-full bg-[#F8FAFC] dark:bg-[#1E293B] border border-transparent dark:border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3155C6]/50 focus:border-[#3155C6] transition-all text-[#1E293B] dark:text-white" />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#1E293B] dark:text-gray-300 mb-2">Confirm New Password</label>
                <input type="password" placeholder="Verify new password" className="w-full bg-[#F8FAFC] dark:bg-[#1E293B] border border-transparent dark:border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3155C6]/50 focus:border-[#3155C6] transition-all text-[#1E293B] dark:text-white" />
              </div>

              <div className="p-4 bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-900/30 rounded-xl flex items-start gap-3 mt-6 transition-colors">
                 <ShieldCheck className="w-6 h-6 text-orange-500 dark:text-orange-400 shrink-0" />
                 <div>
                    <h4 className="font-bold text-orange-900 dark:text-orange-300 text-sm">Two-Factor Authentication</h4>
                    <p className="text-orange-700 dark:text-orange-400/80 text-xs mt-1">Add an extra layer of security to your Dalton Prep account.</p>
                    <button className="mt-3 text-sm font-bold text-orange-600 dark:text-orange-400 hover:underline">Enable 2FA</button>
                 </div>
              </div>

              <div className="pt-4 flex justify-end">
                 <button type="button" className="bg-[#3155C6] dark:bg-blue-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-[#254CCA] dark:hover:bg-blue-700 transition-colors shadow-sm">
                    Update Password
                 </button>
              </div>
            </form>
          </div>
        );

      case "support":
        return (
          <div className="bg-white dark:bg-[#0F172A] rounded-2xl shadow-sm border border-[#E2E8F0] dark:border-gray-800 p-8 transition-colors">
            <div className="pb-6 border-b border-[#F1F5F9] dark:border-gray-800 mb-8 transition-colors">
              <h2 className="text-xl font-bold text-[#1E293B] dark:text-white">Support & Help Center</h2>
              <p className="text-sm text-[#64748B] dark:text-gray-400 mt-1">Need help? Send us a message and we'll get back to you shortly.</p>
            </div>
            
            <form className="space-y-6 max-w-2xl">
              <div>
                <label className="block text-sm font-bold text-[#1E293B] dark:text-gray-300 mb-2">Issue Topic</label>
                <select className="w-full bg-[#F8FAFC] dark:bg-[#1E293B] border border-transparent dark:border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3155C6]/50 focus:border-[#3155C6] transition-all text-[#1E293B] dark:text-white appearance-none">
                   <option>Technical Issue (Exam crashed)</option>
                   <option>Question Feedback</option>
                   <option>Billing</option>
                   <option>Other Help</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-[#1E293B] dark:text-gray-300 mb-2">Message</label>
                <textarea 
                   className="w-full min-h-[160px] bg-[#F8FAFC] dark:bg-[#1E293B] border border-transparent dark:border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3155C6]/50 focus:border-[#3155C6] transition-all text-[#1E293B] dark:text-white resize-none"
                   placeholder="Describe what's happening in detail..."
                ></textarea>
              </div>
              <div className="pt-2 flex justify-start">
                 <button type="button" className="bg-[#1E293B] dark:bg-[#1E293B] text-white font-bold py-3 px-10 rounded-xl hover:bg-black dark:hover:bg-gray-900 transition-colors shadow-sm">
                    Submit Ticket
                 </button>
              </div>
            </form>
          </div>
        );

      default:
        return null;
    }
  };

  const menuItems = [
    { id: "profile", label: "Profile", icon: <User className="w-5 h-5" /> },
    { id: "account", label: "Account Settings", icon: <SettingsIcon className="w-5 h-5" /> },
    { id: "notifications", label: "Notifications", icon: <Bell className="w-5 h-5" /> },
    { id: "security", label: "Security", icon: <Lock className="w-5 h-5" /> },
    { id: "support", label: "Support", icon: <HelpCircle className="w-5 h-5" /> },
  ];

  return (
    <div className="flex flex-col w-full min-h-full p-8 gap-8 transition-colors duration-300">
      <div>
        <h1 className="text-3xl font-extrabold text-[#1E293B] dark:text-white">Settings</h1>
        <p className="text-[#64748B] dark:text-gray-400 font-medium mt-1">Manage your account parameters and preferences.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
         <aside className="w-full lg:w-[280px] shrink-0">
            <nav className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 no-scrollbar">
               {menuItems.map((item) => (
                 <button
                   key={item.id}
                   onClick={() => setActiveTab(item.id)}
                   className={`flex items-center justify-between px-5 py-4 rounded-xl font-bold transition-all whitespace-nowrap group ${
                     activeTab === item.id 
                       ? "bg-[#3155C6] dark:bg-blue-600 text-white shadow-md shadow-blue-500/20" 
                       : "bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-gray-800 text-[#64748B] dark:text-gray-400 hover:border-[#3155C6] dark:hover:border-blue-500 hover:text-[#3155C6] dark:hover:text-blue-400"
                   }`}
                 >
                   <span className="flex items-center gap-3">
                     {item.icon} {item.label}
                   </span>
                   {activeTab === item.id && <ChevronRight className="w-4 h-4 opacity-70" />}
                 </button>
               ))}
            </nav>
         </aside>

         <main className="flex-1 min-w-0">
            {renderContent()}
         </main>
      </div>
    </div>
  );
}

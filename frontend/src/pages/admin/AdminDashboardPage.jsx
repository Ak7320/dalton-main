import React, { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { adminService } from "@/services/admin.service.js";
import { Loader } from "@/ui/Loader.jsx";
import { Users, Database, FileText, Activity } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { CreateExamModal } from "./CreateExamModal.jsx";
import { ManageExamsModal } from "./ManageExamsModal.jsx";

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);


  const { data, isLoading, error } = useQuery({
    queryKey: ["adminDashboardStats"],
    queryFn: adminService.getDashboardStats,
  });

  if (isLoading) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        <Loader text="Loading Admin Data..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-red-500">
        Error loading admin dashboard: {error.message}
      </div>
    );
  }

  const stats = data || {
    totalStudents: 0,
    totalQuestions: 0,
    totalExams: 0,
    totalAttempts: 0,
  };

  const statCards = [
    { label: "Total Students", value: stats.totalStudents, icon: Users, color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900/30" },
    { label: "Total Questions", value: stats.totalQuestions, icon: Database, color: "text-green-500", bg: "bg-green-100 dark:bg-green-900/30" },
    { label: "Total Exams", value: stats.totalExams, icon: FileText, color: "text-purple-500", bg: "bg-purple-100 dark:bg-purple-900/30" },
    { label: "Total Attempts", value: stats.totalAttempts, icon: Activity, color: "text-orange-500", bg: "bg-orange-100 dark:bg-orange-900/30" },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#1E293B] dark:text-white">Admin Overview</h1>
          <p className="text-[#64748B] dark:text-gray-400 mt-1">Platform statistics and quick actions.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsManageModalOpen(true)}
            className="bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 px-6 py-2 rounded-xl font-semibold shadow-sm transition-colors border border-red-200 dark:border-red-800"
          >
            Manage Tests
          </button>
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="bg-[#1E293B] dark:bg-slate-800 hover:bg-slate-700 text-white px-6 py-2 rounded-xl font-semibold shadow-md transition-colors border border-slate-700"
          >
            Create New Exam
          </button>
          <button 
            onClick={() => navigate("/admin/upload")}
            className="bg-[#3155C6] hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-semibold shadow-md shadow-blue-500/20 transition-colors"
          >
            Bulk Upload Questions
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white dark:bg-[#1E293B] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-gray-800 flex items-center gap-4">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 ${stat.bg}`}>
                <Icon className={`w-7 h-7 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#64748B] dark:text-gray-400 uppercase tracking-wider">{stat.label}</p>
                <h3 className="text-3xl font-extrabold text-[#1E293B] dark:text-white mt-1">{stat.value}</h3>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Additional admin widgets could go here... */}
      
      {isCreateModalOpen && (
        <CreateExamModal 
          onClose={() => setIsCreateModalOpen(false)}
          onSuccess={() => {
            queryClient.invalidateQueries(["adminDashboardStats"]);
          }}
        />
      )}
      
      {isManageModalOpen && (
        <ManageExamsModal 
          onClose={() => setIsManageModalOpen(false)}
        />
      )}
    </div>
  );
}

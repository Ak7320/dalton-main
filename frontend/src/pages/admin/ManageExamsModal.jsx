import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { X, Trash2 } from "lucide-react";
import { examService } from "@/services/exam.service.js";
import { Loader } from "@/ui/Loader.jsx";

export function ManageExamsModal({ onClose }) {
  const queryClient = useQueryClient();

  // Fetch all exams
  const { data, isLoading, error } = useQuery({
    queryKey: ["allExams"],
    queryFn: () => examService.getAllExams(),
  });

  // Delete Exam Mutation
  const deleteMutation = useMutation({
    mutationFn: (id) => examService.deleteExam(id),
    onSuccess: () => {
      queryClient.invalidateQueries(["allExams"]);
      queryClient.invalidateQueries(["adminDashboardStats"]);
    }
  });

  const handleDelete = (id, title) => {
    if (window.confirm(`Are you sure you want to delete the exam "${title}"? This cannot be undone.`)) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div 
        className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-xl w-full max-w-3xl flex flex-col max-h-[85vh] animate-in fade-in zoom-in duration-200"
      >
        <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-800">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Manage Tests</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">View and delete uploaded tests.</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {isLoading && (
            <div className="flex justify-center p-8">
              <Loader text="Loading Exams..." />
            </div>
          )}

          {error && (
            <div className="text-red-500 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
              Failed to load exams: {error.message}
            </div>
          )}

          {!isLoading && !error && data?.exams && (
            <div className="flex flex-col gap-3">
              {data.exams.length === 0 ? (
                <div className="text-gray-500 dark:text-gray-400 text-center py-8">
                  No exams found.
                </div>
              ) : (
                data.exams.map((exam) => (
                  <div 
                    key={exam._id} 
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-800/50 rounded-xl border border-gray-100 dark:border-gray-700"
                  >
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-base">{exam.title}</h3>
                      <div className="flex gap-4 mt-1 text-xs text-gray-500 dark:text-gray-400">
                        <span>Category: <span className="font-semibold text-gray-700 dark:text-gray-300 capitalize">{exam.category}</span></span>
                        <span>Sections: <span className="font-semibold text-gray-700 dark:text-gray-300">{exam.sections?.length || 0}</span></span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(exam._id, exam.title)}
                      disabled={deleteMutation.isPending}
                      className="p-2 text-red-500 hover:text-white hover:bg-red-500 rounded-lg transition-colors border border-red-200 dark:border-red-900/50 hover:border-transparent bg-white dark:bg-slate-800"
                      title="Delete Exam"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-100 dark:border-gray-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl font-bold bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-slate-800 dark:text-gray-300 dark:hover:bg-slate-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

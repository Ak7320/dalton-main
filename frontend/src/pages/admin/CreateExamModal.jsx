import React, { useState } from "react";
import { X, Loader2 } from "lucide-react";
import { adminService } from "@/services/admin.service.js";

const satSections = [
  { name: "Reading & Writing Module 1", order: 1, duration: 32, breakAfter: true, breakDuration: 10 },
  { name: "Reading & Writing Module 2", order: 2, duration: 32, breakAfter: true, breakDuration: 10 },
  { name: "Math Module 1", order: 3, duration: 35, breakAfter: false, breakDuration: 0 },
  { name: "Math Module 2", order: 4, duration: 35, breakAfter: false, breakDuration: 0 },
];

const actSections = [
  { name: "English", order: 1, duration: 45, breakAfter: false, breakDuration: 0 },
  { name: "Math", order: 2, duration: 60, breakAfter: true, breakDuration: 10 },
  { name: "Reading", order: 3, duration: 35, breakAfter: false, breakDuration: 0 },
  { name: "Science", order: 4, duration: 35, breakAfter: false, breakDuration: 0 },
];

const apSections = [
  { name: "Section I - Multiple Choice", order: 1, duration: 90, breakAfter: true, breakDuration: 10 },
  { name: "Section II - Free Response", order: 2, duration: 90, breakAfter: false, breakDuration: 0 },
];


export function CreateExamModal({ onClose, onSuccess }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("SAT");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return setError("Exam title is required.");

    setIsSubmitting(true);
    setError("");

    try {
      const examData = {
        title: title.trim(),
        category,
        type: "FULL_LENGTH",
        sections: category === "SAT" ? satSections : category === "ACT" ? actSections : apSections,
      };

      await adminService.createExam(examData);
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.message || "Failed to create exam.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
        <div className="flex justify-between items-center p-6 border-b border-slate-800">
          <h2 className="text-xl font-bold text-white">Create New Exam</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-300">
              Exam Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. SAT Final Practice"
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-300">
              Exam Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none"
            >
              <option value="SAT">SAT (Digital)</option>
              <option value="ACT">ACT</option>
              <option value="AP">AP</option>
            </select>
            <p className="text-xs text-slate-400 mt-1">
              Select the proper category. Standard sections and times will be automatically applied.
            </p>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl font-medium text-slate-300 hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[120px] transition-colors"
            >
              {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Create Exam"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminService } from "@/services/admin.service.js";
import { UploadCloud, CheckCircle2, AlertTriangle, FileSpreadsheet } from "lucide-react";

export function AdminUploadPage() {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadResult, setUploadResult] = useState(null);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: adminService.bulkUploadQuestions,
    onSuccess: (data) => {
      setUploadResult({ type: "success", data });
      queryClient.invalidateQueries(["adminDashboardStats"]);
      setFile(null);
    },
    onError: (error) => {
      setUploadResult({ type: "error", message: error.message });
    }
  });

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (!file) return;
    setUploadResult(null);
    mutation.mutate(file);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#1E293B] dark:text-white">Bulk Upload Questions</h1>
        <p className="text-[#64748B] dark:text-gray-400 mt-1">Upload an Excel or CSV file to populate the question bank.</p>
      </div>

      <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-sm border border-slate-100 dark:border-gray-800 p-8">
        <div 
          className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center text-center transition-colors cursor-pointer
            ${dragActive ? "border-[#3155C6] bg-blue-50 dark:bg-blue-900/10" : "border-slate-300 dark:border-gray-700 hover:bg-slate-50 dark:hover:bg-gray-800/50"}
            ${file ? "border-green-500 bg-green-50 dark:bg-green-900/10" : ""}
          `}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => document.getElementById("file-upload").click()}
        >
          <input 
            type="file" 
            id="file-upload" 
            className="hidden" 
            accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel" 
            onChange={handleChange}
          />
          
          {file ? (
            <>
              <FileSpreadsheet className="w-16 h-16 text-green-500 mb-4" />
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">{file.name}</h3>
              <p className="text-sm text-slate-500 mt-2">{(file.size / 1024).toFixed(2)} KB</p>
              <button 
                onClick={(e) => { e.stopPropagation(); setFile(null); }}
                className="mt-4 text-red-500 text-sm font-semibold hover:underline"
              >
                Remove File
              </button>
            </>
          ) : (
            <>
              <UploadCloud className="w-16 h-16 text-[#94A3B8] mb-4" />
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Drag & drop your file here</h3>
              <p className="text-sm text-slate-500 mt-2">or click to browse from your computer</p>
              <p className="text-xs text-slate-400 mt-4">Supported formats: .xlsx, .csv</p>
            </>
          )}
        </div>

        <div className="mt-8 flex justify-end">
          <button 
            onClick={handleUpload}
            disabled={!file || mutation.isPending}
            className={`px-8 py-3 rounded-xl font-bold transition-all
              ${!file || mutation.isPending 
                ? "bg-slate-200 text-slate-400 cursor-not-allowed dark:bg-gray-800" 
                : "bg-[#3155C6] hover:bg-blue-700 text-white shadow-md shadow-blue-500/20"
              }
            `}
          >
            {mutation.isPending ? "Uploading..." : "Upload Questions"}
          </button>
        </div>

        {uploadResult && uploadResult.type === "success" && (
          <div className="mt-8 bg-green-50 border border-green-200 rounded-xl p-4 flex gap-4 dark:bg-green-900/20 dark:border-green-800">
            <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-green-800 dark:text-green-300">{uploadResult.data.message}</h4>
              <p className="text-green-700 dark:text-green-400 text-sm mt-1">
                Successfully inserted {uploadResult.data.uploaded} questions.
              </p>
              {uploadResult.data.failed > 0 && (
                <div className="mt-2 text-red-600 dark:text-red-400 text-sm">
                  <p className="font-semibold">Failed rows ({uploadResult.data.failed}):</p>
                  <ul className="list-disc pl-5 mt-1 max-h-32 overflow-y-auto">
                    {uploadResult.data.failedRows.map((f, i) => (
                      <li key={i}>Row {f.row}: {f.error}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {uploadResult && uploadResult.type === "error" && (
          <div className="mt-8 bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3 dark:bg-red-900/20 dark:border-red-800">
            <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 shrink-0" />
            <p className="font-bold text-red-800 dark:text-red-300">{uploadResult.message}</p>
          </div>
        )}
      </div>
    </div>
  );
}

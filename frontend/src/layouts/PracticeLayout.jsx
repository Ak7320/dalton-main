import React from "react";
import { Outlet } from "react-router-dom";

export function PracticeLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-background text-primaryText font-sans">
      <aside className="hidden w-[260px] flex-col border-r border-divider bg-white md:flex">
        <div className="flex h-14 items-center gap-2 border-b border-divider px-4 font-bold text-primaryBlue">
           Topic Practice
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
           <div className="rounded bg-header p-3 text-[14px] font-semibold text-primaryBlue">Algebra</div>
           <div className="rounded p-3 text-[14px] text-secondaryText hover:bg-header cursor-pointer">Advanced Math</div>
           <div className="rounded p-3 text-[14px] text-secondaryText hover:bg-header cursor-pointer">Geometry</div>
        </div>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-14 items-center justify-between border-b border-divider bg-white px-4 md:px-6">
          <div className="font-semibold md:hidden">Dalton Prep</div>
          <div className="hidden font-medium text-secondaryText md:block">
            Foundations of Algebra - Practice
          </div>
          <div className="flex gap-4">
             <button className="text-[14px] font-semibold text-reviewFlag hover:underline">Report Issue</button>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          <main className="flex-1 overflow-y-auto p-6 md:p-8">
            <Outlet />
          </main>

          <aside className="hidden w-[280px] flex-col border-l border-divider bg-white lg:flex relative">
            <div className="p-6">
                <h3 className="font-bold text-primaryText mb-6">Session Stats</h3>
                <div className="space-y-4">
                   <div className="flex justify-between items-center bg-header p-3 rounded text-[14px]">
                      <span className="text-secondaryText">Questions</span>
                      <span className="font-semibold text-primaryBlue">12 / 20</span>
                   </div>
                   <div className="flex justify-between items-center bg-header p-3 rounded text-[14px]">
                      <span className="text-secondaryText">Accuracy</span>
                      <span className="font-semibold text-green-600">85%</span>
                   </div>
                </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

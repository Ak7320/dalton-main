import React from "react";
import { Outlet } from "react-router-dom";

export function ExamLayout() {
  return (
    <div className="flex h-screen w-screen flex-col bg-background text-primaryText font-sans overflow-hidden">
      <main className="flex-1 overflow-hidden w-full relative">
        <Outlet />
      </main>
    </div>
  );
}

import React from "react";
import { Card, CardContent } from "@/ui/Card.jsx";
import { Button } from "@/ui/Button.jsx";
import { Badge } from "@/ui/Badge.jsx";
import { Input } from "@/ui/Input.jsx";

export function QuestionBank() {
  return (
    <div className="flex flex-col h-full gap-6 p-6">
       <div className="flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-bold text-darkBlue mb-1">Question Bank</h1>
            <p className="text-secondaryText text-sm">Browse and filter thousands of distinct problems.</p>
          </div>
       </div>

       {/* Filters */}
       <div className="flex gap-4 p-4 rounded-xl border border-divider bg-white">
          <Input placeholder="Search questions..." className="max-w-xs" />
          <select className="h-10 rounded-md border border-[#767676] bg-transparent px-3 py-2 text-[16px] text-secondaryText">
             <option>All Subjects</option>
             <option>Math</option>
             <option>Reading</option>
          </select>
          <select className="h-10 rounded-md border border-[#767676] bg-transparent px-3 py-2 text-[16px] text-secondaryText">
             <option>Difficulty</option>
             <option>Easy</option>
             <option>Hard</option>
          </select>
          <Button variant="secondary" className="ml-auto">Display Results</Button>
       </div>

       {/* Question List */}
       <div className="flex flex-col gap-4 overflow-y-auto">
          {[1,2,3,4,5].map((item) => (
             <Card key={item} className="hover:border-primaryBlue transition-colors group">
                <CardContent className="p-5 flex justify-between items-center">
                   <div className="flex-1">
                      <div className="flex gap-2 mb-2">
                         <Badge variant="secondary">Math</Badge>
                         <Badge variant="outline">Advanced Algebra</Badge>
                      </div>
                      <p className="font-medium text-primaryText line-clamp-2">
                        If a perfectly spherical balloon is inflated at a constant rate, what is the relative expansion...
                      </p>
                   </div>
                   <Button variant="outline" className="ml-6 group-hover:bg-primaryBlue group-hover:text-white transition-colors">
                      Attempt
                   </Button>
                </CardContent>
             </Card>
          ))}
       </div>
    </div>
  )
}

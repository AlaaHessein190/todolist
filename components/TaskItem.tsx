"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { deleteTask, updateTask } from "@/app/actions/Actions"; 

export default function TaskItem({ t, index }: { t: string, index: number }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  return (
    <li className="group relative overflow-hidden transition-all duration-300 hover:bg-linear-to-r hover:from-purple-50 hover:to-pink-50">
      {/* Animated background effect */}
      <div className="absolute inset-0 bg-linear-to-r from-purple-100 to-pink-100 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
      
      <div className="relative flex items-center justify-between p-5">
        {/* Left side with checkbox and task */}
        <div className="flex items-center gap-4 flex-1">
          {/* Custom Checkbox */}
          <button
            onClick={() => setIsCompleted(!isCompleted)}
            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
              isCompleted 
                ? 'bg-linear-to-r from-green-400 to-green-500 border-green-500' 
                : 'border-gray-300 hover:border-purple-400'
            }`}
          >
            {isCompleted && (
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>

          {/* Task Text or Edit Form */}
          {!isEditing ? (
            <span 
              className={`text-gray-800 text-lg transition-all duration-200 ${
                isCompleted 
                  ? 'line-through text-gray-400' 
                  : ''
              }`}
            >
              {t}
            </span>
          ) : (
            <form
              action={async (formData) => {
                await updateTask(index, formData); 
                setIsEditing(false);
              }}
              className="flex gap-2 flex-1"
            >
              <Input 
                name="taskName" 
                defaultValue={t} 
                className="flex-1 px-3 py-2 border-2 border-purple-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                autoFocus
              />
              <Button 
                type="submit" 
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-all duration-200"
              >
                💾 Save
              </Button>
            </form>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 ml-4">
          {!isEditing && (
            <Button 
              onClick={() => setIsEditing(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              ✏️ Edit
            </Button>
          )}
          
          <Button 
            variant="destructive" 
            onClick={async () => await deleteTask(index)}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all duration-200 transform hover:scale-105"
          >
            🗑️ Delete
          </Button>
        </div>
      </div>
    </li>
  );
}
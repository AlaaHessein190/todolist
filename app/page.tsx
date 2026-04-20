import { addTask, getTask } from "./actions/Actions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import TaskItem from "@/components/TaskItem";

export default async function Home() {
  const task = await getTask();

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-pink-50 to-orange-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="inline-block p-3 bg-white rounded-full shadow-lg mb-4">
            <span className="text-4xl">✅</span>
          </div>
          <h1 className="text-5xl font-bold bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            TaskMaster
          </h1>
          <p className="text-gray-600 text-lg">Stay organized, stay productive</p>
        </div>

        {/* Add Task Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 mb-8 border border-white/20">
          <form action={addTask} className="flex gap-3">
            <Input
              type="text"
              name="taskName"
              placeholder="What needs to be done? 📝"
              required
              className="flex-1 px-4 py-3 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-200 transition-all duration-200"
            />
            <Button 
              type="submit" 
              className="bg-linear-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              ✨ Add Task
            </Button>
          </form>
        </div>

        {/* Tasks List */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-linear-to-r from-purple-500 to-pink-500 px-6 py-3">
            <h2 className="text-white font-semibold text-lg">
              Your Tasks ({task.length})
            </h2>
          </div>
          
          {task.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🎉</div>
              <p className="text-gray-500 text-lg">No tasks yet! Add your first task above.</p>
              <p className="text-gray-400 text-sm mt-2">Your productivity journey starts here</p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-100">
              {task.map((t, index) => (
                <TaskItem
                  key={index}
                  t={t}
                  index={index}
                />
              ))}
            </ul>
          )}
        </div>

        {/* Motivation Footer */}
        {task.length > 0 && (
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              💪 You have {task.length} task{task.length !== 1 ? 's' : ''} to complete. Keep going!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
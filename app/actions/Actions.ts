"use server"
import { revalidatePath } from "next/cache";

const task : string [] = [];
//داله بتستقبل بيانات الفورم
export async function addTask(formData: FormData) {
    const taskName = formData.get("taskName") as string;
    if (taskName) {
        task.push(taskName);
    }
    revalidatePath("/");
    console.log(task);
   
}

export async function getTask(){
    return task;
}

export async function updateTask(index: number, formData: FormData) {
    const taskName = formData.get("taskName") as string;
    if (taskName && index >= 0 && index < task.length) {
        task[index] = taskName;
    }
    revalidatePath("/")
    console.log(task);
   
}

export async function deleteTask(index: number) {
    if (index >= 0 && index < task.length) {
        task.splice(index, 1);
    }
    revalidatePath("/")
    console.log(task);
   
}
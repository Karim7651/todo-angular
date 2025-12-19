import { Injectable } from "@angular/core";
import { NewTaskData } from "./task/task.model";
@Injectable({providedIn:'root'}) //this make it available for DI 
// we'll know what provided in means later
export class TasksService{
  constructor(){
    const tasks = localStorage.getItem('tasks');
    if(tasks){
      //local storage only stores strings (JSON) so we need to parse it
      this.tasks = JSON.parse(tasks);
    }

  }
    private tasks = [
    {
      id: 't1',
      userId: 'u1',
      title: 'Finish Angular Course',
      summary: 'Complete the Angular course by Maxmillian',
      dueDate: '2025-12-31',
      completed: false,
    },
    {
      id: 't2',
      userId: 'u3',
      title: 'Build first prototype',
      summary: 'Complete the Angular course by Maxmillian',
      dueDate: '2024-12-31',
      completed: false,
    },
    {
      id: 't3',
      userId: 'u3',
      title: 'Finish Angular Course',
      summary: 'Complete the Angular course by Maxmillian',
      dueDate: '2025-12-31',
      completed: false,
    },
  ];

  getUserTasks(userId:string){
    return this.tasks.filter(task => task.userId === userId);
  }

  addTask(taskData:NewTaskData,userId:string){
    const newTask = {
      id: 't' + (this.tasks.length + 1),
      userId: userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.dueDate,
      completed: false,
    };
    this.tasks.push(newTask);
    this.saveTasksToStorage();
  }
  removeTask(taskId:string){
    this.tasks = this.tasks.filter(task => task.id !== taskId);
    this.saveTasksToStorage();
  }
  private saveTasksToStorage(){
    localStorage.setItem('tasks',JSON.stringify(this.tasks));
  }
}
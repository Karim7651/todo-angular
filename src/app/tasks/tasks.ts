import { Component, Input } from '@angular/core';
import { Task } from './task/task';
import { NewTask } from './new-task/new-task';
import { NewTaskData } from './task/task.model';
import { TasksService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  imports: [Task,NewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  @Input({required: false})
  name?: string; // ? : means it might not be initialized
  @Input({required: false})
  userId!:string;
  isAddingTask = false;

  //we don't instantiate service using new keyword rather we use dependency injection 
  //because that would create multiple instances of service if we used it somewhere else but we don't have to 
  // (and also changes wouldn't be reflected everywhere in other instances)
  constructor(private tasksService:TasksService){
  }
  
  get selectedUserTasks(){
    return this.tasksService.getUserTasks(this.userId);
  }


  
  onCompleteTask(taskId:string){
    this.tasksService.removeTask(taskId);
  }
  onStartAddTask(){
    this.isAddingTask = true;
  }
  onCloseAddTask(){
    this.isAddingTask = false;
  }
}

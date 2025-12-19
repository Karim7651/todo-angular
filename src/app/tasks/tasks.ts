import { Component, Input } from '@angular/core';
import { Task } from './task/task';

@Component({
  selector: 'app-tasks',
  imports: [Task],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  @Input({required: false})
  name?: string; // ? : means it might not be initialized
  @Input({required: false})
  userId!:string;

  get selectedUserTasks(){
    return this.tasks.filter(task => task.userId === this.userId);
  }

  tasks = [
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
}

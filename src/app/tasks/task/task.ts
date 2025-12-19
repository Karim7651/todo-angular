import { Component, Input } from '@angular/core';
import { type TaskModel } from './task.model';

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input({required: false})
  task!:TaskModel;
}

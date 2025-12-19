import { Component, EventEmitter, Input, Output } from '@angular/core';
import { type TaskModel } from './task.model';
import { Card } from "../../shared/card/card";
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-task',
  imports: [Card,DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input({required: false})
  task!:TaskModel;
  @Output()
  complete = new EventEmitter<string>();

  onCompleteTask(){
    this.complete.emit(this.task.id);
  }

}

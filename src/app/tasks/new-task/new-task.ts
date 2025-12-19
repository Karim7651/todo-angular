import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NewTaskData } from '../task/task.model';
import { TasksService } from '../tasks.service';
@Component({
  selector: 'app-new-task',
  imports: [FormsModule], //FormsModule : for ngModel, also FormsModule prevents default form submission behavior
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  @Input({required:true})
  userId!:string;
  @Output()
  close = new EventEmitter<void>();
  
  //singals work with two-way binding they exact same way
  //when using them in html don't use () to setup two-way binding
  // enteredTitle = signal('');
  // enteredSummary = signal('');
  // enteredDate = signal('');
  private tasksService = inject(TasksService); //either this or constructor injection work

  enteredTitle = '';
  enteredSummary = '';
  enteredDate = '';

  onCancel(){
    this.close.emit();
  }
  onSubmit(){
    this.tasksService.addTask({
      title: this.enteredTitle,
      summary: this.enteredSummary,
      dueDate: this.enteredDate
    },this.userId);
    this.close.emit
  }
}

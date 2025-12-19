import { Component, EventEmitter, input, Input, output, Output} from '@angular/core';
import { type UserInterface } from './user.model';

// type UserType = {
//   id: string,
//   name: string,
//   avatar: string
// }



@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  @Input({required: true})
  user!:UserInterface;

  @Output()
  select = new EventEmitter<string>(); //allows to emit events to parent component

  //same as code above
  // select = output<string>();

  get imagePath(){
    return '/users/' + this.user.avatar;
  }
  
  onSelectUser(){
    this.select.emit(this.user.id);
  }

}

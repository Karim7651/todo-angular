import { Component, EventEmitter, input, Input, output, Output } from '@angular/core';
import { type UserInterface } from './user.model';
import { Card } from "../shared/card/card";

// type UserType = {
//   id: string,
//   name: string,
//   avatar: string
// }

@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  @Input({ required: true })
  user!: UserInterface;
  
  @Input({ required: true })
  selected!: boolean;

  @Output()
  select = new EventEmitter<string>(); //allows to emit events to parent component

  //same as code above
  // select = output<string>();

  get imagePath() {
    return '/users/' + this.user.avatar;
  }

  onSelectUser() {
    this.select.emit(this.user.id);
  }
}

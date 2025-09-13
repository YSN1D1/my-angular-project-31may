import { Component, OnInit } from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {

  userForm = new FormGroup({
    userName: new FormControl('', [Validators.required]),
    userAge: new FormControl('', [Validators.required]),
    userNumber: new FormControl('', [Validators.required]),
    id: new FormControl('', [Validators.required]),
  })

  userList: any = []

  constructor() { }

  ngOnInit(): void {
  }

  saveUser() {
    const user=this.userForm.value;
    if (user) {
      this.userList.push(user);
      this.userForm.reset();
  }

  }

}

import { Component, OnInit } from '@angular/core';
import {UntypedFormControl, UntypedFormGroup, Validators} from "@angular/forms";

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {

  userForm = new UntypedFormGroup({
    userName: new UntypedFormControl('', [Validators.required]),
    userAge: new UntypedFormControl('', [Validators.required]),
    userNumber: new UntypedFormControl('', [Validators.required]),
    id: new UntypedFormControl('', [Validators.required]),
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

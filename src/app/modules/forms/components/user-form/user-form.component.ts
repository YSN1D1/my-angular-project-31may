import { Component, OnInit } from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {

  idCounter = 1

  userForm = new FormGroup({
    userName: new FormControl(''),
    userPhone: new FormControl(''),
    userAge: new FormControl(0),
    id: new FormControl(''),
  })

  userList: any = []

  constructor() { }

  ngOnInit(): void {
  }

  saveUser(): void {
    this.idCounter = this.idCounter + 1;

    const formData = this.userForm.value;
    formData.id = this.idCounter

    this.userList.push(formData)
    this.userForm.reset()
  }

  deleteUser(userToDelete: any): void {

    this.userList = this.userList.filter((user: any) => {
      return user.id !== userToDelete.id
    })

  }

}

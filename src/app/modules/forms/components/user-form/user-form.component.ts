import { Component, OnInit } from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {

  idCounter: number = 1;

  userList:any = [];

  userForm = new FormGroup({
    userName: new FormControl('', Validators.required),
    userEmail: new FormControl('', Validators.required),
    userPhone: new FormControl('', Validators.required),
  })

  constructor() { }

  ngOnInit(): void {
  }

  saveForm(): void {
    const saveData = this.userForm.value;
      this.idCounter = this.idCounter + 1;

    this.userList.push(saveData);
    this.userForm.reset();
    saveData.id = this.idCounter;
  }

  deleteToData(dataDelete:any): void {
    this.userList = this.userList.filter((user:any)=>{
      return user.id !== dataDelete.id;
    })
  }
}

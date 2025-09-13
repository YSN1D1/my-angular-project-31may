import { Component, OnInit } from '@angular/core';
import {fullUsersList, IFullUser, ISimpleUser, simpleUsersList} from "../../../../data/simple-users";

@Component({
  selector: 'app-simple-user',
  templateUrl: './simple-user.component.html',
  styleUrls: ['./simple-user.component.scss']
})
export class SimpleUserComponent implements OnInit {

  usersList: ISimpleUser[] = simpleUsersList
  newfullUsersList: IFullUser[] = fullUsersList


  constructor() { }

  ngOnInit(): void {
  }
  showStarForElite(fullUser: IFullUser): boolean {
    return fullUser.status==='Elite';
  }
  showAgeForUsers(fullUser: IFullUser): string {
    return (fullUser.age > 18) ? 'Взрослый':'Балашка'
  }
}

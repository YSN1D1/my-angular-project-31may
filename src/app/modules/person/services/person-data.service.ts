import { Injectable } from '@angular/core';
import {IPerson} from "../types/person.type";
import {personList} from "../data/person.data";

@Injectable({
  providedIn: 'any'
})
export class PersonDataService {

  // оригинальный список всех карточек.
  personListArray: IPerson[] = personList;

  // тип сущности - city,country,status.
  entityType: string;

  // сама выбранная сущность - Уругвай,Краснодар,Элит.
  choosenEntity: string = 'not-selected';

  constructor() { }

  getChoosenEntity():string{
    return this.choosenEntity;
  }

  getEntityType():string{
    return this.entityType;
  }

   chooseItem(itemArgument:string, entityTypeArgument: string):void{
    this.choosenEntity = itemArgument;
    this.entityType = entityTypeArgument;
  }

  itemsToSelect(entityType:string):string[]{
    let itemsToSelect: string[] = []

    switch (entityType) {
      case 'country':
        itemsToSelect=this.personListArray.map(person=>{
          return person.adreess.country;
        });
        break;
      case 'city':
        itemsToSelect=this.personListArray.map(person=>{
          return person.adreess.city;
        });
        break;
      case 'subscribtionStatus':
        itemsToSelect=this.personListArray.map(person=>{
          return person.subscribtionStatus;
        });
        break;
      case 'economicActorStatus':
        itemsToSelect=this.personListArray.map(person=>{
          return person.economicActorStatus;
        });
        break;
      case 'familyStatus':
        itemsToSelect=this.personListArray.map(person=>{
          return person.familyStatus;
        });
        break;
      // case 'university':
      //   itemsToSelect=this.personListArray.map(person=>{
      //     return person.education.map(education=>{
      //       return education.name
      //     });
      //   });
      //   break;
    }
    const uniqeItems = [...new Set(itemsToSelect)];
    return uniqeItems;
  }

  filteredPersonList():IPerson[] {
    if (this.choosenEntity === 'not-selected') {
      return this.personListArray;
    }
    else
    {
      let filteredPersons:IPerson[]=[]

      switch(this.entityType) {
        case 'country':
          filteredPersons = this.personListArray.filter(person=>{
            return person.adreess.country === this.choosenEntity;
          });
          break;
        case 'city':
          filteredPersons = this.personListArray.filter(person=>{
            return person.adreess.city === this.choosenEntity;
          });
          break;
        case 'subscribtionStatus':
          filteredPersons = this.personListArray.filter(person=>{
            return person.subscribtionStatus === this.choosenEntity;
          });
          break;
        case 'economicActorStatus':
          filteredPersons = this.personListArray.filter(person=>{
            return person.economicActorStatus === this.choosenEntity;
          });
          break;
        case 'familyStatus':
          filteredPersons = this.personListArray.filter(person=>{
            return person.familyStatus === this.choosenEntity;
          })
      }
      return filteredPersons;
    }
  }

}

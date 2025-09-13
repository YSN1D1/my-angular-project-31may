import {IFullUser} from "./simple-users";

export interface ICar{
  name:string;
  age:number;
  brand:string;
  status: EngineType;

}

type EngineType = 'GAS' | 'Diesel' | 'Electric';

export const carsList: ICar[]=[
  {
    name: 'Bob',
    age: 45,
    brand: 'Jeep',
    status: 'Diesel'
  },
  {
    name: 'Alice',
    age: 17,
    brand: 'Tesla',
    status: 'Electric'
  },
  {
    name: 'Jake',
    age: 32,
    brand: 'Ford',
    status: 'GAS'
  },
  {
    name: 'Mia',
    age: 15,
    brand: 'Nissan',
    status: 'Electric'
  },
  {
    name: 'Liam',
    age: 28,
    brand: 'BMW',
    status: 'Diesel'
  },
  {
    name: 'Sophie',
    age: 22,
    brand: 'Toyota',
    status: 'GAS'
  },
  {
    name: 'Noah',
    age: 13,
    brand: 'Kia',
    status: 'Electric'
  },
  {
    name: 'Emma',
    age: 39,
    brand: 'Chevrolet',
    status: 'Diesel'
  },
  {
    name: 'Ava',
    age: 18,
    brand: 'Hyundai',
    status: 'GAS'
  },
  {
    name: 'Ethan',
    age: 41,
    brand: 'Mercedes-Benz',
    status: 'Diesel'
  },
  {
    name: 'Olivia',
    age: 16,
    brand: 'Volkswagen',
    status: 'Electric'
  }
]

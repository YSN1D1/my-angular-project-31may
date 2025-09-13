
export interface ISimpleUser {
  name: string;
  city: string;
  age: number;
  status: SubscriptionStatus;
}

export interface IFullUser {
  name: string;
  surname: string;
  age: number;
  city: string;
  company: string;
  familyStatus:FamilyStatus;
  status: SubscriptionStatus;
}

type SubscriptionStatus = 'Business' | 'Premium' | 'Elite';
type FamilyStatus= 'Single'| 'Married'|'Divorced'|'Widowed';

export const fullUsersList: IFullUser[] = [
  {
    name: 'Bob',
    surname: 'Donald',
    age: 25,
    city: 'Ashhabad',
    company: 'Coca-Cola',
    familyStatus: 'Single',
    status: 'Business',
  },
  {
    name: 'Anna',
    surname: 'Petrova',
    age: 16,
    city: 'Moscow',
    company: 'Google',
    familyStatus: 'Married',
    status: 'Elite',
  },
  {
    name: 'John',
    surname: 'Smith',
    age: 29,
    city: 'New York',
    company: 'Amazon',
    familyStatus: 'Single',
    status: 'Business',
  },
  {
    name: 'Mehmet',
    surname: 'Yilmaz',
    age: 35,
    city: 'Istanbul',
    company: 'Turkcell',
    familyStatus: 'Divorced',
    status: 'Premium',
  },
  {
    name: 'Linda',
    surname: 'Schneider',
    age: 27,
    city: 'Berlin',
    company: 'Siemens',
    familyStatus: 'Married',
    status: 'Business',
  },
  {
    name: 'Carlos',
    surname: 'Ramirez',
    age: 12,
    city: 'Madrid',
    company: 'Santander',
    familyStatus: 'Widowed',
    status: 'Elite',
  }
]


export const simpleUsersList: ISimpleUser[] = [
  {
    name: 'Алексей',
    city: 'Казань',
    age: 23,
    status: 'Business',
  },
  {
    name: 'Михаил',
    city: 'Москва',
    age: 24,
    status: 'Premium',
  },
  {
    name: 'Иван',
    city: 'Челябинск',
    age: 25,
    status: 'Elite',
  },
  {
    name: 'Александр',
    city: 'Краснодар',
    age: 26,
    status: 'Business',
  },

]

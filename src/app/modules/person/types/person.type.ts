export interface IPerson {
  id: number;
  name: string;
  surname: string;
  age: number;
  birthDate: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  income: number;
  adreess: IAddress;
  workActivity: IWorkActivity[];
  education: IEducation[];
  economicActorStatus: EconomicActorStatus;
  familyStatus: FamilyStatus;
  subscribtionStatus: SubscribtionStatus;
}

export interface IAddress {
  country: string;
  city: string;
  street: string;
  suite: string;
  zipcode: string;
  geo: IAddressGeo
}


export interface IAddressGeo {
  lat: string;
  lng: string;
}

export interface IWorkActivity {
  companyName: string;
  catchPhrase: string;
  economicSector: string;
}

export interface IEducation {
  level: EducationLevel;
  name: string;
}

export type EducationLevel =
  | "NoFormalEducation"
  | "PrimaryGeneralEducation"
  | "BasicGeneralEducation"
  | "SecondaryGeneralEducation"
  | "SecondaryVocationalEducation"
  | "IncompleteHigherEducation"
  | "BachelorsDegree"
  | "SpecialistDegree"
  | "MastersDegree"
  | "AspirantDegree"
  | "CandidateOfSciences"
  | "DoctorOfSciences"
  | "Other";

export type EconomicActorStatus =
  | "PhysicalPerson"
  | "LegalPerson"
  | "IndividualEntrepreneur"
  | "SelfEmployed"
  | "GovernmentEmployee"
  | "Partnership";


export type FamilyStatus =
  | "Single"
  | "Married"
  | "Widowed"
  | "Divorced"
  | "Separated"
  | "Cohabiting"
  | "Engaged";

export type SubscribtionStatus =
  | 'Basic'
  | 'Business'
  | 'Premium'
  | 'Elite';



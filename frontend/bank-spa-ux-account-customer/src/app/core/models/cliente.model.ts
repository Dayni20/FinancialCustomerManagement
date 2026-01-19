export interface Cliente {
  customerId: number;
  name: string;
  address: string;
  phone: string;
  password: string;
  status: boolean;
}
// Modelo alineado a la tabla customers/persons
export interface Cliente {
  customerId: number;
  personId: number;
  name: string;
  gender: string;
  age: number;
  identification: string;
  address: string;
  phone: string;
  password: string;
  status: boolean;
}

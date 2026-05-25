import { faker } from "@faker-js/faker";

export interface UserData {
  name: string;
  email: string;
  password: string;
}

export const generateUser = (): UserData => {
  return {
    name: faker.person.fullName(),
    email: faker.internet.email(),
    password: faker.internet.password(),
  };
};

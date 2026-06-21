import { faker } from '@faker-js/faker';

export interface EmployeeData {
  firstName: string;
  lastName: string;
  employeeId: string;
  middleName?: string;
}

export interface BookingData {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: {
    checkin: string;
    checkout: string;
  };
  additionalneeds: string;
}

export class DataGenerator {
  static generateEmployee(): EmployeeData {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      employeeId: faker.number.int({ min: 1000, max: 9999 }).toString(),
    };
  }

  static generateBooking(): BookingData {
    return {
      firstname: faker.person.firstName(),
      lastname: faker.person.lastName(),
      totalprice: faker.number.int({ min: 100, max: 1000 }),
      depositpaid: faker.datatype.boolean(),
      bookingdates: {
        checkin: '2026-07-01',
        checkout: '2026-07-10',
      },
      additionalneeds: faker.helpers.arrayElement(['Breakfast', 'Wi-Fi', 'Late Check-out']),
    };
  }
}
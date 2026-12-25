import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import * as fs from 'fs';

const email = faker.internet.email();
const password = 'Heyat@9099';

test.describe.serial('API Tests', () => {
  test.beforeEach(async ({ request }) => {
    const registrationResponse = await request.post(
      'https://api.practicesoftwaretesting.com/users/register',
      {
        data: {
          first_name: faker.person.firstName(),
          last_name: faker.person.lastName(),
          phone: faker.phone.number({ style: 'mobile' }),
          dob: '2000-05-07',
          email,
          password,
          address: {
            street: faker.location.streetAddress(),
            house_number: '96',
            city: faker.location.city(),
            state: faker.location.state(),
            country: faker.location.country(),
            postal_code: faker.location.zipCode(),
          },
        },
      },
    );

    expect(registrationResponse.status()).toBe(201);
  });

  test('API login test', async ({ request }) => {
    const loginResponse = await request.post(
      'https://api.practicesoftwaretesting.com/users/login',
      {
        data: {
          email,
          password,
        },
      },
    );

    expect(loginResponse.ok()).toBeTruthy();

    const loginBody = await loginResponse.json();
    fs.writeFileSync('./data/auth-token.json', JSON.stringify({ token: loginBody.access_token }));
  });
});
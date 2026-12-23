import { test, expect, request } from '@playwright/test';
import { faker } from '@faker-js/faker';
import * as fs from 'fs';

const email: string = faker.internet.email();
const password: string = "Heyat@9099";


test.describe.serial('API Tests', () => {

  test('API POST Test', async ({ request }) => {
    const response = await request.post(
      'https://api.practicesoftwaretesting.com/users/register',
      {
        data: {
          "first_name": faker.person.firstName(),
          "last_name": faker.person.lastName(),
          "phone": faker.phone.number({ style: 'mobile' }),
          "dob": '2000-05-07',
          "email": email,
          "password": password,
          "address": {
            "street": faker.location.streetAddress(),
            "house_number": "96",
            "city": faker.location.city(),
            "state": faker.location.state(),
            "country": faker.location.country(),
            "postal_code": faker.location.zipCode(),
          },
        },
      },
    )
    const responseBody = await response.json();
    console.log(responseBody);
  });


  test('API GET Test', async ({ request }) => {
    const response = await request.post(
      'https://api.practicesoftwaretesting.com/users/login',
      {
        data: {
          email,
          password
        },
      })
    console.log('Login status:', response.status())
    const token = (await response.json()).access_token;
    fs.writeFileSync('./data/auth-token.json', JSON.stringify({ 'token': `${ token }` }));


  })
})
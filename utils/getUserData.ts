import fs from 'fs'
import { faker } from '@faker-js/faker'

const email = faker.internet.email()

 export function getRegisterUserData() {
  const userData = JSON.parse(fs.readFileSync('./data/userRegistration.json', 'utf8'))
  const newUserData = structuredClone(userData)
  newUserData.email = email
  return newUserData;

 }

 export function getLoginUserData() {
  const userData = JSON.parse(
    fs.readFileSync('./data/userLogin.json', 'utf8'),
  )
  const newUserData = structuredClone(userData)
  newUserData.email = email
  

  return newUserData
 }

 export function getProduct() {
   const product = JSON.parse(fs.readFileSync('./data/product.json', 'utf8'))
   const newProduct = structuredClone(product)


   return newProduct
 }




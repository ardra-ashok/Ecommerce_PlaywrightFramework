import { test, expect } from '@playwright/test'
import { RequestHandler } from '../../utils/RequestHandler'
import {validateSchema} from '../../utils/schema-validator'


let baseURL = 'https://api.practicesoftwaretesting.com/'

test('Get Products', async ({ request }) => {
 const req = new RequestHandler(request, baseURL)
 const response = await req.path('products').params({ "page": 1, "between": "price,1,100", "is_rental": false })
  .getRequest()
 
 const jsonResponse = await response.json()
 await validateSchema(jsonResponse)
 expect(jsonResponse.data[0].id).toEqual('01MAH22JWA0XBG68RQ4MS11PR8')
 expect(jsonResponse.data[0].price).toEqual(14.15)
 expect(jsonResponse.data[0].id).toEqual(expect.any(String))
 expect(jsonResponse.data[0].product_image.by_url).toEqual(
   'https://unsplash.com/@fantin'
 )
})
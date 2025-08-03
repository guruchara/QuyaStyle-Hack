const axios = require('axios');
const FormData = require('form-data');

const API_URL =
  'https://quyastyle.com/apps/exchange-returns/api/exchange/create?osId=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJvcmRlcklkIjoiZ2lkOi8vc2hvcGlmeS9PcmRlci82MjgyMzgwNzA2MDQ3IiwiaWF0IjoxNzU0MTE5OTMzLCJleHAiOjE3NTQxMjU5MzN9.pWYTeMUL3D2pYg5Uprf-Wvf_OgX_zaWmp_ixi70t5LQ';

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function callApi(index) {
  const form = new FormData();

  // Required form data
  form.append('orderId', 'gid://shopify/Order/6282380706047');
  form.append('returnMethod[method]', 'carrier');
  form.append('refundMethod', 'true');
  form.append('items[0][itemId]', 'gid://shopify/FulfillmentLineItem/13398637379839');
  form.append('items[0][qty]', '1');
  form.append('items[0][reasonId]', '678baa7cc6c28112d5d2cc05');
  form.append('items[0][description]', 'Reason: Size Doesn’t Fit');
  form.append('items[0][exchangeVariantId]', 'gid://shopify/ProductVariant/45135746138367');
  form.append(
    'items[0][imageUrl]',
    'https://cdn.shopify.com/s/files/1/0339/4361/7673/files/WhatsApp_Image_2025-02-07_at_2.56.43_PM_1.jpg?v=1738920978'
  );
  form.append(
    'photos[gid://shopify/FulfillmentLineItem/13398637379839][0]',
    'https://cdn.shopify.com/s/files/1/0339/4361/7673/files/WhatsApp_Image_2025-02-07_at_2.56.43_PM_1.jpg?v=1738920978'
  );
  form.append('pickAddress[id]', 'gid://shopify/MailingAddress/18887230783743?model_name=Address');
  form.append('pickAddress[name]', 'Gurucharan Chouhan');
  form.append('pickAddress[company]', '');
  form.append('pickAddress[phone]', '+917970279927');
  form.append('pickAddress[address1]', 'Deep Residency F-27g shushant lok');
  form.append('pickAddress[address2]', 'F-27G , Behind Hong kong bazar');
  form.append('pickAddress[city]', 'Gurgaon');
  form.append('pickAddress[zip]', '122003');
  form.append('pickAddress[province]', 'Haryana');
  form.append('pickAddress[provinceCode]', 'HR');
  form.append('pickAddress[country]', 'India');
  form.append('pickAddress[countryCodeV2]', 'IN');
  form.append('pickAddress[formatted][0]', 'Deep Residency F-27g shushant lok');
  form.append('pickAddress[formatted][1]', 'F-27G , Behind Hong kong bazar');
  form.append('pickAddress[formatted][2]', '122003 Gurgaon HR');
  form.append('pickAddress[formatted][3]', 'India');
  form.append('automationApprove', '');
  form.append('automationExchange', '');

  try {
    const response = await axios.post(API_URL, form, {
      headers: {
        ...form.getHeaders(),
        'accept': '*/*',
        'accept-language': 'en-US,en;q=0.9,hi;q=0.8',
        'cache-control': 'no-cache',
        'origin': 'https://quyastyle.com',
        'pragma': 'no-cache',
        'referer': 'https://quyastyle.com/apps/exchange-returns/exchange',
        'user-agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36',
      },
    });

    console.log(`✅ Request ${index} success:`, response.data);
  } catch (error) {
    console.error(`❌ Request ${index} failed:`, error.response?.data || error.message);
  }
}

async function main() {
  const totalRequests = 100;
  for (let i = 1; i <= totalRequests; i++) {
    console.log(`📤 Sending request ${i}...`);
    await callApi(i);
    await delay(1000); // ⏱ Delay of 1 second between requests
  }
  console.log('🎉 All 100 requests completed');
}

main();

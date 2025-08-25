import { test, expect } from '@playwright/test';
import { textBox } from '../pageObjects/textBox';
import { uploadDownload } from '../pageObjects/uploadDownload';
import * as fs from 'fs';

test.describe('Text Box Form Tests', () => {
  let tb;
  test.beforeEach(async ({ page }) => {
    tb = new textBox(page);
    await page.goto('https://demoqa.com/text-box');
  });

  test('Submit valid data', async () => {
    // Test data
    const name = 'Lan';
    const email = 'vubichlan@gmail.com';
    const currentAddress = '123 Main St, City, Country';
    const permanentAddress = '456 Another St, City, Country';
    // Fill the form
    await tb.enterFullName(name);
    await tb.enterEmail(email);
    await tb.enterCurrentAddress(currentAddress);
    await tb.enterPermanentAddress(permanentAddress);
    await tb.clickSubmit();
    // Verify the output
    await tb.verifyOutput(name, email, currentAddress, permanentAddress);
  });
  test('Submit blank data', async () => {
    const name='';
    const email='';
    const currentAddress='';
    const permanentAddress='';
    await tb.clickSubmit();
    await tb.verifyOutput(name, email, currentAddress, permanentAddress);
});
  test.only('Submit invalid email', async () => {
    const name = 'Lan';
    const email = 'invalid-email';
    const currentAddress = '123 Main St, City, Country';
    const permanentAddress = '456 Another St, City, Country';
    await tb.enterFullName(name);
    await tb.enterEmail(email);
    await tb.enterCurrentAddress(currentAddress);
    await tb.enterPermanentAddress(permanentAddress);
    await tb.clickSubmit();
    // Verify that the email field has the error class
    await expect(tb.email).toHaveClass(/field-error/);
  });
})
  //test.use({ viewport: {width: 300, height: 300} }); 
  //test.use( {headless: false}); 
test.describe("upload download file",()=> {
  let ud;
  test.beforeEach(async({page})=>{
    ud=new uploadDownload(page);
    await page.goto('https://demoqa.com/upload-download');
  })
  //test data
  const downloadfile='C:\\Users\\lan_vu\\Downloads\\sampleFile.jpeg';
  //test cases
  test.skip('check file downloaded',async({page})=>{
    await ud.downloadfile();
    // Verify the file is downloaded 
    expect(fs.existsSync(downloadfile)).toBeTruthy();
  });
  test.skip('check file uploaded',async({page})=>{
    //test data
    const filepath='C:\\Users\\lan_vu\\Downloads\\sampleFile.jpeg';
    //upoad file
    await ud.uploadinput.setInputFiles(filepath);
    // Verify the file is uploaded
    await expect(ud.uploadedfile).toHaveText(/sampleFile.jpeg/);
  });
})
import { expect, test, type Page } from '@playwright/test';
export class textBox {
    page: any;
    fullName: any;
    email: any;
    currentAddress: any;
    permanentAddress: any;
    submitBtn: any;
    outputName: any;
    outputEmail: any;
    outputCurrentAddress: any;
    outputPermanentAddress: any;
    // Defining locators
    constructor(page) {
        this.page = page;
        this.fullName = page.locator('#userName'); // Input field for full name
        this.email = page.locator('#userEmail'); // Input field for email
        this.currentAddress = page.locator('#currentAddress'); // Input field for current address
        this.permanentAddress = page.locator('//textarea[@id="permanentAddress"]'); // Input field for permanent address
        this.submitBtn = page.locator('#submit'); // Submit button

        this.outputName = page.locator('p#name');//oput field for name
        this.outputEmail = page.locator('p#email');//put field for email
        this.outputCurrentAddress = page.locator('p#currentAddress'); // Correct selector for current address output
        this.outputPermanentAddress = page.locator('p#permanentAddress'); // Correct selector for permanent address output
    }

    // Defining methods
    async enterFullName(name) {
        await this.fullName.fill(name);
    }

    async enterEmail(email) {
        await this.email.fill(email);
    }

    async enterCurrentAddress(address) {
        await this.currentAddress.fill(address);
    }

    async enterPermanentAddress(address) {
        await this.permanentAddress.fill(address);
    }

    async clickSubmit() {
        await this.submitBtn.click();
    }

    async verifyOutput(name, email, currentAddress, permanentAddress) {
        // Validate output values on the page
        await expect(this.outputName).toHaveText('Name:' + name);
        await expect(this.outputEmail).toHaveText('Email:' + email);
        await expect(this.outputCurrentAddress).toHaveText('Current Address :' + currentAddress);
        await expect(this.outputPermanentAddress).toHaveText('Permanent Address :' + permanentAddress); // Fixed typo
    }
}
import { Page, FrameLocator, Locator, expect } from '@playwright/test';

export class DemoFormPage {

    readonly page: Page;
    readonly frameLocator: FrameLocator;
    readonly submitButton: Locator;
    readonly firstNameField: Locator;
    readonly firstNameErrorLabel: Locator;
    readonly lastNameField: Locator;
    readonly lastNameErrorLabel: Locator;
    readonly emailField: Locator;
    readonly emailErrorLabel: Locator;
    readonly phoneField: Locator;
    readonly phoneErrorLabel: Locator;
    readonly companyField: Locator;
    readonly companyErrorLabel: Locator;
    readonly countryDropDown: Locator;
    readonly countryErrorLabel: Locator;
    readonly messageTestArea: Locator;
    readonly messageErrorLabel: Locator;
    readonly consentCheckbox: Locator;
    readonly consentErrorLabel: Locator;

    readonly errorMessageRequired = 'Please complete this required field.';
    readonly errorMessageEmail = 'Email must be formatted correctly.';
    readonly errorMessagePhone = 'A valid phone number may only contain numbers, +()-. or x';

    constructor(page: Page) {
        this.page = page;
        this.frameLocator = page.frameLocator('#hs-form-iframe-0');
        this.submitButton = this.frameLocator.locator('input[type="submit"]');
        this.firstNameField = this.frameLocator.locator('div.hs_firstname input');
        this.firstNameErrorLabel = this.frameLocator.locator('div.hs_firstname ul.hs-error-msgs li');
        this.lastNameField = this.frameLocator.locator('div.hs_lastname input');
        this.lastNameErrorLabel = this.frameLocator.locator('div.hs_lastname ul.hs-error-msgs li');
        this.emailField = this.frameLocator.locator('div.hs_email input');
        this.emailErrorLabel = this.frameLocator.locator('div.hs_email ul.hs-error-msgs li');
        this.phoneField = this.frameLocator.locator('div.hs_phone input');
        this.phoneErrorLabel = this.frameLocator.locator('div.hs_phone ul.hs-error-msgs li');
        this.companyField = this.frameLocator.locator('div.hs_company input');
        this.companyErrorLabel = this.frameLocator.locator('div.hs_company ul.hs-error-msgs li');
        this.countryDropDown = this.frameLocator.locator('div.hs_country select');
        this.countryErrorLabel = this.frameLocator.locator('div.hs_country ul.hs-error-msgs li');
        this.messageTestArea = this.frameLocator.locator('div.hs_message textarea');
        this.messageErrorLabel = this.frameLocator.locator('div.hs_message ul.hs-error-msgs li');
        this.consentCheckbox = this.frameLocator.locator('div.hs-dependent-field input');
        this.consentErrorLabel = this.frameLocator.locator('div.hs-dependent-field ul.hs-error-msgs li');
    }

    async fillFirstNameField(input: string) {
        await this.firstNameField.fill(input);
    }

    async validateFirstNameErrorLabelRequired() {
        await expect(this.firstNameErrorLabel).toHaveText(this.errorMessageRequired);
    }

    async fillLastNameField(input: string) {
        await this.lastNameField.fill(input);
    }

    async validateLastNameErrorLabelRequired() {
        await expect(this.lastNameErrorLabel).toHaveText(this.errorMessageRequired);
    }

    async fillEmailField(input: string) {
        await this.emailField.fill(input);
    }

    async validateEmailErrorLabelRequired() {
        await expect(this.emailErrorLabel).toHaveText(this.errorMessageRequired);
    }

    async validateEmailErrorLabelInvalidInput() {
        await expect(this.emailErrorLabel).toHaveText(this.errorMessageEmail);
    }

    async fillPhoneField(input: string) {
        await this.phoneField.fill(input);
    }

    async validatePhoneErrorLabelRequired() {
        await expect(this.phoneErrorLabel).toHaveText(this.errorMessageRequired);
    }

    async validatePhoneErrorLabelInvalidInput() {
        await expect(this.phoneErrorLabel).toHaveText(this.errorMessagePhone);
    }

    async fillCompanyField(input: string) {
        await this.companyField.fill(input);
    }

    async validateCompanyErrorLabelRequired() {
        await expect(this.companyErrorLabel).toHaveText(this.errorMessageRequired);
    }

    async selectCountry(input: string) {
        await this.countryDropDown.selectOption(input);
    }

    async validateCountryErrorLabelRequired() {
        await expect(this.countryErrorLabel).toHaveText(this.errorMessageRequired);
    }

    async fillMessageTextarea(input: string) {
        await this.messageTestArea.fill(input);
    }

    async validateMessageErrorLabelRequired() {
        await expect(this.messageErrorLabel).toHaveText(this.errorMessageRequired);
    }

    async checkConsent() {
        await this.consentCheckbox.check();
    }

    async validateConsentErrorLabelRequired() {
        await expect(this.consentErrorLabel).toHaveText(this.errorMessageRequired);
    }

    async submit() {
        await this.submitButton.click();
    }

}


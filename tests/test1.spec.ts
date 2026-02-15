import { test } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { DemoFormPage } from '../pages/demoForm.page';
import { expectUrlContains, goToHomePageJedox } from '../utils/urlHelper';
import { acceptCookies } from '../utils/cookieHelper';

test.describe('Demo form', () => {

    let home: HomePage;
    let demoForm: DemoFormPage;

    test.beforeEach(async ({ page }) => {
        home = new HomePage(page);
        demoForm = new DemoFormPage(page);
        await goToHomePageJedox(page);
        await acceptCookies(page);
        await home.openDemo();
    })

    test("Submit form with empty required fields", async ({ page }) => {
        await demoForm.submit();
        await demoForm.validateFirstNameErrorLabelRequired();
        await demoForm.validateLastNameErrorLabelRequired();
        await demoForm.validateEmailErrorLabelRequired();
        await demoForm.validatePhoneErrorLabelRequired();
        await demoForm.validateCompanyErrorLabelRequired();
        await demoForm.validateCountryErrorLabelRequired();
        await demoForm.validateMessageErrorLabelRequired();
        await demoForm.validateConsentErrorLabelRequired();
        await expectUrlContains(page, '/demo');
    });

    test("Email field with missing top-level domain TLP", async ({ page }) => {
        await demoForm.fillFirstNameField('Robert');
        await demoForm.fillLastNameField('Djeri');
        await demoForm.fillEmailField('robertdjeri@test')
        await demoForm.fillPhoneField('38160555333');
        await demoForm.fillCompanyField('KOMBINAT');
        await demoForm.selectCountry('Serbia');
        await demoForm.fillMessageTextarea('TEST TEST TEST');
        await demoForm.checkConsent();
        await demoForm.submit();
        await demoForm.validateEmailErrorLabelInvalidInput();
        await expectUrlContains(page, '/demo');
    });

    test("Work Phone field with alphabetic characters", async ({ page }) => {
        await demoForm.fillFirstNameField('Robert');
        await demoForm.fillLastNameField('Djeri');
        await demoForm.fillEmailField('robertdjeri@test.qa')
        await demoForm.fillPhoneField('blabla');
        await demoForm.fillCompanyField('KOMBINAT');
        await demoForm.selectCountry('Serbia');
        await demoForm.fillMessageTextarea('TEST TEST TEST');
        await demoForm.checkConsent();
        await demoForm.submit();
        await demoForm.validatePhoneErrorLabelInvalidInput();
        await expectUrlContains(page, '/demo');
    });

    test("Company Name field with whitespace-only input", async ({ page }) => {
        await demoForm.fillFirstNameField('Robert');
        await demoForm.fillLastNameField('Djeri');
        await demoForm.fillEmailField('robertdjeri@test.qa')
        await demoForm.fillPhoneField('38160555333');
        await demoForm.fillCompanyField(' ');
        await demoForm.selectCountry('Serbia');
        await demoForm.fillMessageTextarea('TEST TEST TEST');
        await demoForm.checkConsent();
        await demoForm.submit();
        await demoForm.validateCompanyErrorLabelRequired();
        await expectUrlContains(page, '/demo');
    });

    test("Form submission when Consent checkbox is not selected", async ({ page }) => {
        await demoForm.fillFirstNameField('Robert');
        await demoForm.fillLastNameField('Djeri');
        await demoForm.fillEmailField('robertdjeri@test.qa')
        await demoForm.fillPhoneField('38160555333');
        await demoForm.fillCompanyField('KOMBINAT');
        await demoForm.selectCountry('Serbia');
        await demoForm.fillMessageTextarea('TEST TEST TEST');
        await demoForm.submit();
        await demoForm.validateConsentErrorLabelRequired();
        await expectUrlContains(page, '/demo');
    });

});





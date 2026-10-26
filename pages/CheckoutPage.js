class CheckoutPage{
    constructor(page){
        this.page = page;
         this.firstNameField = page.locator('[data-test="firstName"]');
         this.lastNameField = page.locator('[data-test="lastName"]');
         this.postalCodeField = page.locator('[data-test="postalCode"]');
         this.continueButton = page.locator('[data-test="continue"]');
         this.finishButton = page.locator('[data-test="finish"]');
         this.completeHeader = page.locator('[data-test="complete-header"]');
         this.errorMessage = page.locator('[data-test="error"]');
    }

    async fillinCheckoutFields(firstName,lastName,postalCode){
            await this.firstNameField.fill(firstName);
            await this.lastNameField.fill(lastName);
            await this.postalCodeField.fill(postalCode);

            await this.continueButton.click();

    }

    async pressFinishButton(){
        await this.finishButton.click();
    }

}

module.exports = {CheckoutPage};
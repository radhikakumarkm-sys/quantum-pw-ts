import { expect, test } from '../customFixtures/crmFixtures';
import { ExcelReader } from '../utils/excelUtils';
import { FakerData } from '../utils/fakerUtils';
import { appConstants } from '../constants/appConstants';


test('Edit Contact and Verify', async ({ addContactDetailsPage, contactsLeadsPage }) => {
    test.info().annotations.push(
        { type: 'Author', description: 'Pravin' },
        { type: 'TestCase', description: 'Merge contact and verify its updated' },
        { type: 'Test Description', description: "Verifying merge contact details are updated in contact leads page" }
    );

    const excelReader = new ExcelReader('.../resources/testdata.xlsx');
    const excelData = excelReader.getRowByTestcase('contact', 'TC_ID', 'TC_004');

    const contactName = FakerData.getFirstName();
    await addContactDetailsPage.enterName(contactName);
    await addContactDetailsPage.enterEmail(FakerData.getEmail());
    await addContactDetailsPage.enterPhoneNumber(excelData.PHONE_NUMBER);

    await addContactDetailsPage.clickAddButton();

    const contactsPage = await contactsLeadsPage.switchBackToContactsPage();

    // const actualContactName = await contactsPage.getFirstContactName();
    // expect(actualContactName).toContain(contactName);

    await expect(await contactsPage.getFirstContactName()).toHaveText(contactName);
    //await page.pause();
});


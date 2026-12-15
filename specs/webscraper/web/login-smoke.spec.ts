import { expect, test } from "@fixtures/common.fixture";
import { webscraperLogin } from "@constants/test.constants";
import { processEnv } from "@helpers/processEnv/processEnv.helper";
import { testHelper } from "@helpers/test/test.helper";

const { username, path } = webscraperLogin;

testHelper.runSuite({
  name: "Login, smoke",
  type: "web",
  tests: [
    {
      testCaseId: "WEBSCRAPER-LOGIN-1",
      name: "Valid credentials open the protected page",
      test: async ({ web }) => {
        const { login } = web.app.webscraper;
        const password = processEnv.WEBSCRAPER_PASSWORD;
        expect(password, "Set WEBSCRAPER_PASSWORD in .env").toBeTruthy();

        await test.step("Open the login page", async () => {
          await login.openLoginPage();
          expect(await login.isFormDisplayed()).toBe(true);
        });
        await test.step("Enter the username", async () => {
          await login.enterUsername(username);
          expect(await login.getUsername()).toBe(username);
        });
        await test.step("Enter the valid password", async () => {
          await login.enterPassword(password);
          // Compared as a boolean so that a failure never prints the password.
          expect((await login.getPassword()) === password).toBe(true);
          expect(await login.isPasswordMasked()).toBe(true);
        });
        await test.step("Click Submit", async () => {
          await login.submit();
          await expect.poll(() => login.getPath()).toBe(path.protected);
          expect(await login.isLogoutDisplayed()).toBe(true);
          expect(await login.hasSession()).toBe(true);
        });
        await test.step("Reload the page", async () => {
          await web.browser.refresh();
          expect(await login.isLogoutDisplayed()).toBe(true);
          expect(login.getPath()).toBe(path.protected);
        });
      },
    },
    {
      testCaseId: "WEBSCRAPER-LOGIN-2",
      name: "The protected page redirects a visitor without a session",
      test: async ({ web }) => {
        const { login } = web.app.webscraper;

        await test.step("Open the protected page by URL", async () => {
          await login.openProtectedPage();
          await expect.poll(() => login.getPath()).toBe(path.login);
          expect(await login.isFormDisplayed()).toBe(true);
        });
      },
    },
  ],
});

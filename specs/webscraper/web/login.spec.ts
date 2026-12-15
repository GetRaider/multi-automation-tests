import { expect, test } from "@fixtures/common.fixture";
import { webscraperLogin } from "@constants/test.constants";
import { processEnv } from "@helpers/processEnv/processEnv.helper";
import { testHelper } from "@helpers/test/test.helper";

const { username, path, message } = webscraperLogin;

const requirePassword = (): string => {
  const password = processEnv.WEBSCRAPER_PASSWORD;
  expect(password, "Set WEBSCRAPER_PASSWORD in .env").toBeTruthy();
  return password;
};

testHelper.runSuite({
  name: "Login",
  type: "web",
  tests: [
    {
      testCaseId: "WEBSCRAPER-LOGIN-3",
      name: "A wrong password is rejected",
      test: async ({ web }) => {
        const { login } = web.app.webscraper;
        const wrongPassword = "wrong-password";

        await test.step("Open the login page", async () => {
          await login.openLoginPage();
          expect(await login.isFormDisplayed()).toBe(true);
        });
        await test.step("Enter the username and a wrong password", async () => {
          await login.enterUsername(username);
          await login.enterPassword(wrongPassword);
          expect(await login.getUsername()).toBe(username);
          expect(await login.getPassword()).toBe(wrongPassword);
        });
        await test.step("Click Submit", async () => {
          await login.submit();
          expect(await login.getPasswordError()).toBe(message.passwordInvalid);
          expect(await login.getUsernameError()).toBe("");
          expect(login.getPath()).toBe(path.login);
          expect(await login.hasSession()).toBe(false);
        });
      },
    },
    {
      testCaseId: "WEBSCRAPER-LOGIN-4",
      name: "A wrong username is rejected",
      test: async ({ web }) => {
        const { login } = web.app.webscraper;
        const password = requirePassword();

        await test.step("Open the login page", async () => {
          await login.openLoginPage();
          expect(await login.isFormDisplayed()).toBe(true);
        });
        await test.step("Enter a wrong username and the password", async () => {
          await login.enterUsername("nobody");
          await login.enterPassword(password);
          expect(await login.getUsername()).toBe("nobody");
          expect((await login.getPassword()) === password).toBe(true);
        });
        await test.step("Click Submit", async () => {
          await login.submit();
          expect(await login.getUsernameError()).toBe(message.usernameInvalid);
          expect(await login.getPasswordError()).toBe("");
          expect(login.getPath()).toBe(path.login);
          expect(await login.hasSession()).toBe(false);
        });
      },
    },
    {
      testCaseId: "WEBSCRAPER-LOGIN-5",
      name: "An empty form shows both required-field messages",
      test: async ({ web }) => {
        const { login } = web.app.webscraper;

        await test.step("Open the login page", async () => {
          await login.openLoginPage();
          expect(await login.getUsername()).toBe("");
          expect(await login.getPassword()).toBe("");
          expect(await login.getUsernameError()).toBe("");
          expect(await login.getPasswordError()).toBe("");
        });
        await test.step("Click Submit", async () => {
          await login.submit();
          expect(await login.getUsernameError()).toBe(message.usernameRequired);
          expect(await login.getPasswordError()).toBe(message.passwordRequired);
          expect(login.getPath()).toBe(path.login);
          expect(await login.hasSession()).toBe(false);
        });
      },
    },
    {
      testCaseId: "WEBSCRAPER-LOGIN-6",
      name: "Logout ends the session",
      test: async ({ web }) => {
        const { login } = web.app.webscraper;
        const password = requirePassword();

        await test.step("Precondition: log in", async () => {
          await login.openLoginPage();
          await login.enterUsername(username);
          await login.enterPassword(password);
          await login.submit();
          await expect.poll(() => login.getPath()).toBe(path.protected);
        });
        await test.step("Click the logout control", async () => {
          await login.logout();
          await expect.poll(() => login.getPath()).toBe(path.login);
          await expect.poll(() => login.hasSession()).toBe(false);
        });
        await test.step("Open the protected page by URL", async () => {
          await login.openProtectedPage();
          await expect.poll(() => login.getPath()).toBe(path.login);
        });
      },
    },
  ],
});

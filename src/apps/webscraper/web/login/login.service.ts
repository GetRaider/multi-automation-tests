import { LoginPage } from "./login.page";
import { ProtectedPage } from "./protected.page";
import { ILoginServiceArgs } from "./login.types";
import { BaseService } from "@shared-web/services/base/base.service";
import { LabelElement } from "@shared-web/elements/index.elements";
import { envHelper } from "@helpers/env/env.helper";
import { webscraperLogin } from "@constants/test.constants";
import { timeouts } from "@constants/timeouts.constants";
import { ClassLog } from "../../../../decorators/logger.decorator";

@ClassLog
export class LoginService extends BaseService {
  public override page: LoginPage = null;
  private readonly protectedPage: ProtectedPage = null;

  constructor(args: ILoginServiceArgs) {
    const { page, protectedPage } = args;
    super(args);
    this.page = page;
    this.protectedPage = protectedPage;
  }

  async openLoginPage(): Promise<void> {
    await this.open(webscraperLogin.path.login);
    await this.declineCookiesIfShown();
  }

  async openProtectedPage(): Promise<void> {
    await this.open(webscraperLogin.path.protected);
  }

  async enterUsername(text: string): Promise<void> {
    return this.page.usernameInput.fill(text);
  }

  async enterPassword(text: string): Promise<void> {
    return this.page.passwordInput.fill(text);
  }

  async getUsername(): Promise<string> {
    return this.page.usernameInput.getValue();
  }

  async getPassword(): Promise<string> {
    return this.page.passwordInput.getValue();
  }

  async isPasswordMasked(): Promise<boolean> {
    return (await this.page.passwordInput.getType()) === "password";
  }

  async submit(): Promise<void> {
    return this.page.submitButton.click();
  }

  async logout(): Promise<void> {
    return this.protectedPage.logoutButton.click();
  }

  async isFormDisplayed(): Promise<boolean> {
    return this.page.isOpen();
  }

  async isLogoutDisplayed(): Promise<boolean> {
    return this.protectedPage.isOpen();
  }

  async getUsernameError(): Promise<string> {
    return this.getShownText(this.page.usernameError);
  }

  async getPasswordError(): Promise<string> {
    return this.getShownText(this.page.passwordError);
  }

  getPath(): string {
    return new URL(this.browserHelper.pwPage.url()).pathname;
  }

  async hasSession(): Promise<boolean> {
    const cookies = await this.browserHelper.context.cookies();
    return cookies.some(
      ({ name, value }) =>
        name === webscraperLogin.sessionCookie && value === "1",
    );
  }

  private async open(path: string): Promise<void> {
    await this.browserHelper.openUrl(`${envHelper.getBaseWebUrl()}${path}`);
  }

  private async declineCookiesIfShown(): Promise<void> {
    const isShown = await this.page.declineCookiesButton.waitUntilDisplayed(
      timeouts.cookieBanner,
      { throwError: false },
    );
    if (isShown) await this.page.declineCookiesButton.click();
  }

  private async getShownText(label: LabelElement): Promise<string> {
    return (await label.isDisplayed()) ? (await label.getText()).trim() : "";
  }
}

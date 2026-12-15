import { ElementFinderHelper } from "@helpers/element-finder/element-finder.helper";
import {
  ButtonElement,
  InputElement,
  LabelElement,
} from "@shared-web/elements/index.elements";
import { BasePage } from "@shared-web/pages/index.pages";

export class LoginPage extends BasePage {
  constructor(protected override elementFinder: ElementFinderHelper) {
    super(elementFinder);
  }

  usernameInput = new InputElement(this.elementFinder.id("username-input"));
  passwordInput = new InputElement(this.elementFinder.id("password-input"));
  submitButton = new ButtonElement(this.elementFinder.id("wss-login-submit"));
  usernameError = new LabelElement(
    this.elementFinder.class("username-error", { exact: false }),
  );
  passwordError = new LabelElement(
    this.elementFinder.class("password-error", { exact: false }),
  );
  declineCookiesButton = new ButtonElement(
    this.elementFinder.role("button", { name: "Decline", exact: true }),
  );

  staticElements = [this.usernameInput, this.passwordInput, this.submitButton];
}

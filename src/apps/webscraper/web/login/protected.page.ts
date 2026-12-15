import { ElementFinderHelper } from "@helpers/element-finder/element-finder.helper";
import { ButtonElement } from "@shared-web/elements/index.elements";
import { BasePage } from "@shared-web/pages/index.pages";

export class ProtectedPage extends BasePage {
  constructor(protected override elementFinder: ElementFinderHelper) {
    super(elementFinder);
  }

  logoutButton = new ButtonElement(
    this.elementFinder.class("wss-logout-btn", { exact: false }),
  );

  staticElements = [this.logoutButton];
}

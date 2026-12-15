import { Locator } from "@playwright/test";

import { BaseElement } from "../base/base.element";

export class ButtonElement extends BaseElement {
  constructor(protected override element: Locator) {
    super(element);
  }
}

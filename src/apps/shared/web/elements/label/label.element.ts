import { Locator } from "@playwright/test";

import { BaseElement } from "../base/base.element";

export class LabelElement extends BaseElement {
  constructor(protected override element: Locator) {
    super(element);
  }
}

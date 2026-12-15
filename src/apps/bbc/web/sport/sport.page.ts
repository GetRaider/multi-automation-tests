import { ElementFinderHelper } from "@helpers/element-finder/element-finder.helper";
import {
  LabelElement,
  ElementsList,
  ButtonElement,
} from "@shared-web/elements/index.elements";
import { BasePage } from "@shared-web/pages/base/base.page";

export class SportPage extends BasePage {
  constructor(protected override elementFinder: ElementFinderHelper) {
    super(elementFinder);
  }

  header = new LabelElement(this.elementFinder.testId("masthead"));
  matchButtons = new ElementsList(
    ButtonElement,
    // The hash before the name changes on BBC rebuilds. The trailing space skips "...Wrapper".
    this.elementFinder.class("-StyledHeadToHead ", { exact: false }),
  );

  staticElements = [this.header];
}

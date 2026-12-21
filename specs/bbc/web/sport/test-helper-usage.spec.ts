import { expect } from "@fixtures/common.fixture";
import { envHelper } from "@helpers/env/env.helper";
import { testHelper } from "@helpers/test/test.helper";

testHelper.runSuite({
  name: "Sport section",
  beforeEach: async ({ web }) =>
    await web.browser.openUrl(
      `${envHelper.getBaseUrl()}/sport/football/scores-fixtures`,
    ),
  tests: [
    {
      name: "Some matches are present",
      testCaseId: "1",
      test: async ({ web }) => {
        const allCurrentMatches =
          await web.app.bbc.sport.getAllCurrentMatches();
        expect(allCurrentMatches.length).toBeGreaterThan(0);
        console.debug({ allCurrentMatches });
      },
    },
    {
      name: `Header is present`,
      testCaseId: "1",
      test: async ({ web }) => {
        expect(await web.app.bbc.sport.isHeaderDisplayed()).toBeTruthy();
      },
    },
  ],
});

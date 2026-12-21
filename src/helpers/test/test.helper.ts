import { TestDetails } from "@playwright/test";

import {
  ISuiteArgs as IRunSuiteArgs,
  ITest,
  IDisable,
} from "@helpers/test/test.helper.types";
import { loggerHelper } from "@helpers/logger/logger.helper";
import { envHelper } from "@helpers/env/env.helper";
import { test as testFixture } from "@fixtures/common.fixture";

const log = loggerHelper.get("SuiteHelper");

class TestHelper {
  runSuite({
    name: suiteName,
    tests,
    beforeAll,
    beforeEach,
    afterEach,
    afterAll,
    retries,
    tags: rawTags = [],
    disable,
  }: IRunSuiteArgs) {
    const tags = this.composeTags(rawTags);
    const isSkipped = this.isDisabled(disable);
    const describe = isSkipped
      ? testFixture.describe.skip
      : testFixture.describe;
    const details = {
      tag: tags,
      ...(isSkipped && this.getDisableDetailsOnStart(disable)),
    };

    describe(suiteName, details, () => {
      if (retries !== undefined) testFixture.describe.configure({ retries });

      testFixture.beforeAll(async ({ api }) => {
        this.logRunDetails(suiteName);
        if (beforeAll) await beforeAll({ api });
      });

      if (afterAll) testFixture.afterAll(async ({ api }) => afterAll({ api }));
      if (beforeEach) testFixture.beforeEach(beforeEach);
      if (afterEach) testFixture.afterEach(afterEach);

      tests.forEach(params => this.runTest(params));
    });
  }

  runTest({
    test,
    name: testName,
    disable,
    testCaseId,
    timeout,
    tags: rawTags = [],
  }: ITest): void {
    const tags = this.composeTags([...rawTags, testCaseId]);

    this.isDisabled(disable)
      ? testFixture.skip(
          testName,
          {
            tag: tags,
            ...this.getDisableDetailsOnStart(disable),
          },
          test,
        )
      : testFixture.describe(() => {
          timeout && testFixture.describe.configure({ timeout });
          testFixture(testName, { tag: tags }, test);
        });
  }

  skipInRuntime(disable: IDisable, beforeSkipLogMessage?: string): void {
    if (beforeSkipLogMessage) {
      log.warn(`❗️ Disabled in runtime because of: ${beforeSkipLogMessage}`);
    }
    this.addDisableDetailsInRuntime(disable);
    testFixture.skip(true, `Please check the disable details above ⬆️`);
  }

  private isDisabled(disable?: IDisable): boolean {
    if (!disable) return false;
    if (!disable.env) return true;
    return disable.env === envHelper.getEnv();
  }

  private addDisableDetailsInRuntime(disable: IDisable): void {
    testFixture.info().annotations.push({
      type: "❕ Reason",
      description: disable.reason,
    });
    if (disable.link) {
      testFixture.info().annotations.push({
        type: "🔗 Link",
        description: disable.link,
      });
    }
    if (disable.env) {
      testFixture.info().annotations.push({
        type: "🌐 Environment",
        description: disable.env,
      });
    }
  }

  private getDisableDetailsOnStart(disable?: IDisable): TestDetails {
    if (!disable) {
      return { annotation: [] };
    }
    return {
      annotation: [
        {
          type: "❕ Reason",
          description: `️${disable.reason}`,
        },
        {
          type: "🔗 Link",
          description: `${disable.link || "---"}`,
        },
      ],
    };
  }

  private logRunDetails(suiteName: string): void {
    const url = envHelper.getBaseWebUrl();
    const env = envHelper.getEnv();
    const config = `\n        ENV: ${env}\n        URL: ${url}\n        `;
    log.info(`Running '${suiteName}' suite with configuration: ${config}`);
  }

  private composeTags(tags: string[]): string[] {
    return tags?.map(tag => `@${tag}`);
  }
}

export const testHelper = new TestHelper();

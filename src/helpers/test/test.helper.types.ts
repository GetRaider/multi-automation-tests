import { IFixtures } from "@fixtures/common.fixture.types";

export interface ISuiteArgs {
  name: string;
  tests: ITest[];
  beforeEach?: (fixtures: IFixtures) => Promise<void>;
  afterEach?: (fixtures: IFixtures) => Promise<void>;
  // Only API is available because web inits in beforeEach per each test
  beforeAll?: (fixtures: Pick<IFixtures, "api">) => Promise<void>;
  // Only API is available because web inits in beforeEach per each test
  afterAll?: (fixtures: Pick<IFixtures, "api">) => Promise<void>;
  tags?: string[];
  retries?: number;
  disable?: IDisable;
}

export interface ITest {
  name: string;
  testCaseId: string;
  test: (fixtures: IFixtures) => Promise<void>;
  disable?: IDisable;
  tags?: string[];
  timeout?: number;
}

export interface IDisable {
  reason: string;
  link?: string;
  env?: string;
}

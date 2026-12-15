import { processEnv } from "@helpers/processEnv/processEnv.helper";

const { TEST_TIMEOUT, TEST_RUN_TIMEOUT } = processEnv;

export const timeouts = {
  get test(): number {
    return Number(TEST_TIMEOUT) ?? timeouts.xl;
  },
  get testRun(): number {
    return Number(TEST_RUN_TIMEOUT) ?? timeouts.minute * 60;
  },
  get isPageOpen(): number {
    return this.s;
  },
  get action(): number {
    return this.xxxs;
  },
  cookieBanner: 4_000,
  animation: 250,
  xxxxs: 500,
  xxxs: 1_000,
  xxs: 2_000,
  xs: 4_000,
  s: 8_000,
  m: 14_000,
  l: 20_000,
  xl: 30_000,
  xxl: 60_000,
  xxxl: 1.5 * 60_000,
  xxxxl: 2.5 * 60_000,
  xxxxxl: 4 * 60_000,
  second: 1000,
  minute: 60_000,
  hour: 60 * 60_000,
};

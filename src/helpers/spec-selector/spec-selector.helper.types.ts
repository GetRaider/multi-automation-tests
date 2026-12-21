export interface ISpecSelector {
  regex: RegExp;
  isTags: boolean;
}

export interface ISpecSelectorHelper {
  get: () => string[];
  getDir: () => string;
  getGrep: () => RegExp | undefined;
  getGrepInvert: () => RegExp | undefined;
}

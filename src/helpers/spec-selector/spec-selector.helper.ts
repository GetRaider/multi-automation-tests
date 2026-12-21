import path from "node:path";

import { fileHelper } from "../file/file.helper";
import { magicStrings } from "@constants/magic-strings.constants";
import { processEnv } from "../processEnv/processEnv.helper";
import { configHelper } from "../config/config.helper";
import { loggerHelper } from "../logger/logger.helper";
import {
  ISpecSelector,
  ISpecSelectorHelper,
} from "./spec-selector.helper.types";

const { SPECS_REGEX, EXCLUDE_SPECS_REGEX, SPECS_TYPE, SPECS_FOLDER_NAME } =
  processEnv;
const log = loggerHelper.get("SpecSelectorHelper");

class SpecSelectorHelper implements ISpecSelectorHelper {
  private readonly excludeTextOnParallelRun = "";

  get(): string[] {
    const include = this.parse("SPECS_REGEX", SPECS_REGEX);
    const exclude = this.parse("EXCLUDE_SPECS_REGEX", EXCLUDE_SPECS_REGEX);
    return this.getAllNamesByDir(this.getDir()).filter(
      fileName =>
        (include?.isTags !== false || include.regex.test(fileName)) &&
        (exclude?.isTags !== false || !exclude.regex.test(fileName)),
    );
  }

  getGrep(): RegExp | undefined {
    const include = this.parse("SPECS_REGEX", SPECS_REGEX);
    return include?.isTags ? include.regex : undefined;
  }

  getGrepInvert(): RegExp | undefined {
    const exclude = this.parse("EXCLUDE_SPECS_REGEX", EXCLUDE_SPECS_REGEX);
    return exclude?.isTags ? exclude.regex : undefined;
  }

  getDir(): string {
    return `${this.getRootDirByType(SPECS_TYPE)}${
      SPECS_FOLDER_NAME?.length ? `/${SPECS_FOLDER_NAME}` : ""
    }`;
  }

  // Entries starting with "@" select tests by tag, the others select spec files
  private parse(variable: string, value?: string): ISpecSelector | undefined {
    const entries = (value ?? "")
      .split(",")
      .map(entry => entry.trim())
      .filter(Boolean);
    if (!entries.length) return undefined;

    const isTags = entries.every(entry => entry.startsWith("@"));
    if (!isTags && entries.some(entry => entry.startsWith("@"))) {
      throw new Error(`${variable} takes file names or @tags, not both`);
    }

    const regex = new RegExp(entries.join("|"));
    log.trace(`${variable}: ${isTags ? "tags" : "file names"} ${regex}`);
    return { regex, isTags };
  }

  private getAllNamesByDir(dir: string): string[] {
    return fileHelper
      .getFilePathsFromDirSync(dir, {
        excludeText:
          configHelper.isParallelRun() && this.excludeTextOnParallelRun,
        errorMessage: `Unable to get specs by this path - check your .env config!
Path: ${dir}`,
      })
      .map(specFilePath => path.basename(specFilePath));
  }

  private getRootDirByType(type: string): string {
    switch (type) {
      case "web":
        return magicStrings.path.webSpecs;
      case "api":
        return magicStrings.path.apiSpecs;
      default:
        throw new Error(`Please specify SPECS_TYPE via: web or api`);
    }
  }
}

export const specSelectorHelper = new SpecSelectorHelper();

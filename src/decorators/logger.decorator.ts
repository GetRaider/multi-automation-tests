import { loggerHelper } from "@helpers/logger/logger.helper";

const secretInMethodName =
  /password|passwd|secret|token|api[-_]?key|authorization|credential/i;
const secretKey =
  /password|passwd|secret|token|api[-_]?key|authorization|credential|cookie/i;

// eslint-disable-next-line @typescript-eslint/ban-types
export function ClassLog(target: Function) {
  const logger = loggerHelper.get(target.name);

  for (const propertyKey of Object.getOwnPropertyNames(target.prototype)) {
    const descriptor = Object.getOwnPropertyDescriptor(
      target.prototype,
      propertyKey,
    );

    if (
      descriptor &&
      typeof descriptor.value === "function" &&
      propertyKey !== "constructor"
    ) {
      const originalMethod = descriptor.value;

      descriptor.value = function (...args: unknown[]) {
        logger.trace(
          `${String(propertyKey)} ${stringifyForLog(propertyKey, args)}`,
        );
        return originalMethod.apply(this, args);
      };

      Object.defineProperty(target.prototype, propertyKey, descriptor);
    }
  }
}

function stringifyForLog(methodName: string, args: unknown[]): string {
  try {
    return JSON.stringify(redactForLog(methodName, args));
  } catch {
    return "[unserializable args]";
  }
}

function redactForLog(methodName: string, args: unknown[]): unknown[] {
  if (secretInMethodName.test(methodName)) return args.map(() => "***");
  return args.map(redactValue);
}

function redactValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(redactValue);
  if (!isPlainObject(value)) return value;

  return Object.fromEntries(
    Object.entries(value).map(([key, nested]) => [
      key,
      secretKey.test(key) ? "***" : redactValue(nested),
    ]),
  );
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Object.prototype.toString.call(value) === "[object Object]";
}

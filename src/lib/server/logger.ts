import "server-only";

// Decision D18: this is the only file that may call console.*.
// Never pass passwords, tokens, cookies, verification codes or links, or
// whole personal records. Log an event name and non-sensitive context only.

type Context = Record<string, string | number | boolean | null | undefined>;

function write(
  level: "info" | "warn" | "error",
  message: string,
  context?: Context,
) {
  const line = { level, message, ...context, time: new Date().toISOString() };
  console[level](JSON.stringify(line));
}

export const logger = {
  info: (message: string, context?: Context) => write("info", message, context),
  warn: (message: string, context?: Context) => write("warn", message, context),
  error: (message: string, context?: Context) =>
    write("error", message, context),
};

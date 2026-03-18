export type QorexConfigValue = string | number | boolean | QorexConfigValue[] | QorexConfigObject;

export type QorexConfigObject = { [key: string]: QorexConfigValue };

export type QorexOptions = {
  qorexPathOverride?: string;
  baseUrl?: string;
  apiKey?: string;
  /**
   * Additional `--config key=value` overrides to pass to the Qorex CLI.
   *
   * Provide a JSON object and the SDK will flatten it into dotted paths and
   * serialize values as TOML literals so they are compatible with the CLI's
   * `--config` parsing.
   */
  config?: QorexConfigObject;
  /**
   * Environment variables passed to the Qorex CLI process. When provided, the SDK
   * will not inherit variables from `process.env`.
   */
  env?: Record<string, string>;
};

import "react";

declare module "react" {
  // Interface merging needs an index signature here, not a Record.
  // eslint-disable-next-line @typescript-eslint/consistent-indexed-object-style
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}

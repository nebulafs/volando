/* eslint-disable @typescript-eslint/no-explicit-any */
export {};

declare global {
  module "*.scss";
  interface Window {
    api: {
      simStatus: any;
      planeData: any;
    };
  }
}

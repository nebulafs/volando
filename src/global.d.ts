export {};

declare global {
  interface Window {
    api: {
      simStatus: any;
      planeData: any;
    };
  }
}

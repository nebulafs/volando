import type { Configuration } from "webpack";
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import { rules } from "./webpack.rules";

export const mainConfig: Configuration = {
  /**
   * This is the main entry point for your application, it's the first file
   * that runs in the main process.
   */
  entry: "./src/index.ts",
  // Put your normal webpack config below here
  module: {
    rules,
  },
  resolve: {
    extensions: [".js", ".ts", ".jsx", ".tsx", ".css", ".json"],
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@front': path.resolve(__dirname, 'src/front'),
      '@api': path.resolve(__dirname, 'src/front/api'),
      '@components': path.resolve(__dirname, 'src/front/components'),
      '@features': path.resolve(__dirname, 'src/front/features'),
      '@hooks': path.resolve(__dirname, 'src/front/hooks'),
      '@types': path.resolve(__dirname, 'src/front/types'),
      '@utils': path.resolve(__dirname, 'src/front/utils'),
      '@helpers': path.resolve(__dirname, 'src/front/helpers'),
      '@assets': path.resolve(__dirname, 'src/front/assets'),
      '@store': path.resolve(__dirname, 'src/front/store'),
      '@theme': path.resolve(__dirname, 'src/front/theme'),
      '@simconnect': path.resolve(__dirname, 'src/simconnect'),
      '@ipc': path.resolve(__dirname, 'src/ipcHandlers'),
      '@main': path.resolve(__dirname, 'src'),
    },
  },
};

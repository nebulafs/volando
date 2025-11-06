import type { Configuration } from 'webpack';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import { rules } from './webpack.rules';
import { plugins } from './webpack.plugins';

rules.push(
  {
    test: /\.css$/,
    use: [{ loader: 'style-loader' }, { loader: 'css-loader' }],
  },
  {
    test: /\.(jpe?g|png|gif|svg)$/i,
    // use: [{ loader: 'file-loader' }],
    type: 'asset/inline',
  }
);

export const rendererConfig: Configuration = {
  module: {
    rules,
  },
  plugins,
  resolve: {
    extensions: ['.js', '.ts', '.jsx', '.tsx', '.css'],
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

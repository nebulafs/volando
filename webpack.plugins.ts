/* eslint-disable @typescript-eslint/no-var-requires */
const webpack = require('webpack');
import type IForkTsCheckerWebpackPlugin from 'fork-ts-checker-webpack-plugin';

const ForkTsCheckerWebpackPlugin: typeof IForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin');

// Load environment variables using dotenv
require('dotenv').config();

export const plugins = [
  new ForkTsCheckerWebpackPlugin({
    logger: 'webpack-infrastructure',
  }),
];

if (process.env.NODE_ENV === 'production' || process.env.ELECTRON_NO_ASAR) {
  // https://github.com/electron/forge/issues/3558#issuecomment-2421466842
  plugins.push(
    new webpack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV),
    })
  );
}

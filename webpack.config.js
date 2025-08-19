const path = require('path');
// const NodePolyfillPlugin = require('node-polyfill-webpack-plugin');
module.exports = {
  // mode: 'development', // или 'production'
  // resolve: {
  //   fallback: {
  //     fs: false,
  //     path: require.resolve('path-browserify'),
  //     buffer: require.resolve('buffer/'),
  //     process: require.resolve('process/browser'),
  //     os: require.resolve('os-browserify/browser'),
  //     url: require.resolve('url/'),
  //     util: require.resolve('util/'),
  //     child_process: false,
  //     'fs/promises': false,
  //   },
  // },
  // plugins: [new NodePolyfillPlugin()],

  context: path.resolve(__dirname, 'src'),
  entry: './index.js',
  output: {
    filename: 'js/main.js',
    path: path.resolve(__dirname, 'dist'),
  },
  devServer: {
    hot: true,
    static: {
      directory: './',
      watch: true,
    },
  },
};

const Dotenv = require('dotenv-webpack');

module.exports = {
  // ...
  module: {
    rules: [
      {
        test: /\.scss$/,
        use: ['style-loader', 'css-loader', 'sass-loader'],
      },
      // ... other rules
    ],
  },
  // ...
}

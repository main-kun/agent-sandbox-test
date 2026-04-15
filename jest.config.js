module.exports = {
  testEnvironment: 'node',
  collectCoverageFrom: [
    '**/*.js',
    '!**/*.test.js',
    '!node_modules/**',
    '!jest.config.js'
  ],
  testMatch: ['**/*.test.js']
};

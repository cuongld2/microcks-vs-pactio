// jest.config.js
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/*.test.(ts|js)'], // Use a specific pattern for pact tests
  watchPathIgnorePatterns: ['pact/logs/*', 'pact/pacts/*'],
};

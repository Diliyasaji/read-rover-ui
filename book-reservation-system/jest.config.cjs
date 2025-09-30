module.exports = {
  preset: "ts-jest",
  testEnvironment: "jest-environment-jsdom",
  setupFilesAfterEnv: ["<rootDir>/src/testSetup.ts"], // <- correct path
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
  roots: ["<rootDir>/src"], // look for tests in src
  testMatch: ["**/?(*.)+(spec|test).[tj]s?(x)"],
};

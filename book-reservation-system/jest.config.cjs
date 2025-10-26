module.exports = {
  preset: "ts-jest",
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/src/testSetup.ts"],
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
  extensionsToTreatAsEsm: [".ts", ".tsx"],
  transform: {
    "^.+\\.(ts|tsx)$": [
      "ts-jest",
      {
        tsconfig: "tsconfig.jest.json",
        useESM: true,
        isolatedModules: true,
        diagnostics: { warnOnly: true },
      },
    ],
  },
  transformIgnorePatterns: [
    "node_modules/(?!(@react-router|react-router|react-router-dom)/)",
  ],
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
  },
  collectCoverage: false,
  collectCoverageFrom: [
    "src/**/*.{tsx}",
    "!src/**/*.d.ts",
    "!src/main.tsx",
    "!src/testSetup.ts",
    "!src/**/*.test.{tsx}",
    "!src/**/*.spec.{tsx}",
    "!src/types/**/*",
    "!src/**/__tests__/**/*",
    "!src/**/__mocks__/**/*",
    "src/**/*.tsx",
    "!src/**/*.test.tsx",
    "!src/**/*.spec.tsx",
  ],
  coverageDirectory: 'coverage',
  reporters: ['default'],
  coverageReporters: ['cobertura', 'lcov', 'text-summary'],
  coveragePathIgnorePatterns: ['/node_modules/', '/test/', '/dist/', '/build/'],
};

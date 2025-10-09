import { expect } from "@jest/globals";
import matchers from "@testing-library/jest-dom/matchers";
import dotenv from "dotenv";
dotenv.config({ path: ".env.test" });
expect.extend(matchers);



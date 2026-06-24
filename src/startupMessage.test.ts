import { describe, expect, it } from "vitest";

import { getStartupMessage } from "./startupMessage.js";

describe("getStartupMessage", () => {
  it("returns the prototype startup message", () => {
    expect(getStartupMessage()).toBe("Founders & Fools prototype starting...");
  });
});

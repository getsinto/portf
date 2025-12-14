import { expect, test } from "vitest";
import { cn } from "../cn";

test("cn utility combines class names", () => {
  expect(cn("bg-red-500", "text-white")).toBe("bg-red-500 text-white");
});

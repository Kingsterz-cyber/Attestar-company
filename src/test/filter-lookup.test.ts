import { describe, expect, it } from "vitest";
import { catalogueFilterMatches, normalizePartNumber } from "../lib/filter-lookup";

describe("Filter part-number lookup", () => {
  it("ignores case, spaces, dashes and dots when comparing part numbers", () => {
    expect(normalizePartNumber(" p55-5.095 ")).toBe("P555095");
  });
  it("finds a supplied catalogue filter by its exact part number", () => {
    expect(catalogueFilterMatches("p555095").map((p) => p.part)).toEqual(["P555095"]);
  });
  it("does not invent matches for unknown or partial part numbers", () => {
    expect(catalogueFilterMatches("P5550")).toEqual([]);
    expect(catalogueFilterMatches("ZZ-000")).toEqual([]);
    expect(catalogueFilterMatches("")).toEqual([]);
  });
});

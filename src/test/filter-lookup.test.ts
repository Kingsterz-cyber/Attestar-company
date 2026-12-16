import { describe, expect, it } from "vitest";
import { catalogueFilterMatches, normalizePartNumber } from "../lib/filter-lookup";

describe("Filter part-number lookup", () => {
  it("ignores case, spaces, dashes and dots when comparing part numbers", () => {
    expect(normalizePartNumber(" p55-5.095 ")).toBe("P555095");
  });
  it("finds a supplied catalogue filter by its exact part number", () => {
    expect(catalogueFilterMatches("p555095").map((p) => p.part)).toEqual(["P555095"]);
  });
  it.each([
    ["hf6604", "HF6604", "part-08"],
    ["w71294", "W 712/94", "part-10"],
    ["p551553", "P551553", "part-11"],
    ["1220833", "122-0833", "part-12"],
    ["p502149", "P502149", "part-24"],
  ])("finds image-labelled filter %s without guessing an alternative", (query, part, id) => {
    expect(catalogueFilterMatches(query).map((p) => ({ id: p.id, part: p.part }))).toEqual([
      { id, part },
    ]);
  });
  it("does not invent matches for unknown or partial part numbers", () => {
    expect(catalogueFilterMatches("P5550")).toEqual([]);
    expect(catalogueFilterMatches("ZZ-000")).toEqual([]);
    expect(catalogueFilterMatches("")).toEqual([]);
  });
});

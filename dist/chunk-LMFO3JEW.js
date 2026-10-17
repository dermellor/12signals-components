import {
  UNKNOWN_JOB_FUNCTION_CODE
} from "./chunk-7P3TCSGI.js";

// src/competitor/role-families.ts
var ROLE_FAMILIES = [
  { family: "engineering", codes: ["eng", "it", "qa"], pageEligible: true },
  { family: "sales", codes: ["sale", "bd"], pageEligible: true },
  { family: "marketing", codes: ["mrkt", "advr", "pr"], pageEligible: true },
  { family: "product", codes: ["prdm", "dsgn"], pageEligible: true },
  { family: "data", codes: ["anls", "rsch", "sci"], pageEligible: true },
  { family: "finance", codes: ["fin", "acct"], pageEligible: true },
  { family: "hr", codes: ["hr", "trng"], pageEligible: true },
  {
    family: "operations",
    codes: ["supl", "mnfc", "prod", "dist", "prch"],
    pageEligible: true
  },
  {
    family: "other",
    codes: [
      "adm",
      "cnsl",
      "cust",
      "edu",
      "genb",
      "hcpr",
      "lgl",
      "mgmt",
      "othr",
      "prjm",
      "stra",
      "wrt",
      UNKNOWN_JOB_FUNCTION_CODE
    ],
    pageEligible: false
  }
];
var CODE_TO_FAMILY = /* @__PURE__ */ new Map();
for (const { family, codes } of ROLE_FAMILIES) {
  for (const code of codes) CODE_TO_FAMILY.set(code, family);
}
var PAGE_ELIGIBLE_FAMILIES = ROLE_FAMILIES.filter(
  (f) => f.pageEligible
).map((f) => f.family);
function familyForCode(code) {
  var _a;
  return (_a = CODE_TO_FAMILY.get(code || UNKNOWN_JOB_FUNCTION_CODE)) != null ? _a : "other";
}
function isPageEligibleFamily(family) {
  return PAGE_ELIGIBLE_FAMILIES.includes(family);
}
function codesForFamily(family) {
  var _a, _b;
  return (_b = (_a = ROLE_FAMILIES.find((f) => f.family === family)) == null ? void 0 : _a.codes) != null ? _b : [];
}
function groupCountsByFamily(counts) {
  const result = ROLE_FAMILIES.map(({ family, codes }) => ({
    family,
    count: codes.reduce((sum, code) => {
      var _a;
      return sum + ((_a = counts[code]) != null ? _a : 0);
    }, 0)
  }));
  const unknown = Object.entries(counts).reduce(
    (sum, [code, count]) => CODE_TO_FAMILY.has(code) ? sum : sum + count,
    0
  );
  const other = result.find((r) => r.family === "other");
  other.count += unknown;
  return result;
}

export {
  ROLE_FAMILIES,
  PAGE_ELIGIBLE_FAMILIES,
  familyForCode,
  isPageEligibleFamily,
  codesForFamily,
  groupCountsByFamily
};
//# sourceMappingURL=chunk-LMFO3JEW.js.map
// Role families group LinkedIn's 36 job-function codes into the ~8 buckets people
// actually ask about. "How many developers is X hiring" spans eng + it + qa; no
// single LinkedIn code answers it, so the taxonomy has to be remapped before the
// number is quotable.
//
// This module is the canonical TypeScript source. The backend serves the same
// taxonomy from netlify/functions/_lib/hiring/families.js (plain JS, deployed
// without a build step) — keep both lists in sync.
//
// Labels live in the frontend i18n files — this module only groups codes.

export type RoleFamily =
  | "engineering"
  | "sales"
  | "marketing"
  | "product"
  | "data"
  | "finance"
  | "hr"
  | "operations"
  | "other";

export type RoleFamilyDefinition = {
  family: RoleFamily;
  /** LinkedIn `linkedin_job_function_code` values rolled up into this family. */
  codes: string[];
  /**
   * `false` marks buckets that exist purely so per-family counts reconcile with
   * the company total. They never get their own page.
   */
  pageEligible: boolean;
};

import { UNKNOWN_JOB_FUNCTION_CODE } from "./job-functions";

/** Ordered so the frontend can render the breakdown without re-sorting. */
export const ROLE_FAMILIES: RoleFamilyDefinition[] = [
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
    pageEligible: true,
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
      UNKNOWN_JOB_FUNCTION_CODE,
    ],
    pageEligible: false,
  },
];

const CODE_TO_FAMILY = new Map<string, RoleFamily>();
for (const { family, codes } of ROLE_FAMILIES) {
  for (const code of codes) CODE_TO_FAMILY.set(code, family);
}

export const PAGE_ELIGIBLE_FAMILIES: RoleFamily[] = ROLE_FAMILIES.filter(
  (f) => f.pageEligible,
).map((f) => f.family);

/** Unrecognised and null codes land in `other` so per-family counts always sum to the total. */
export function familyForCode(code: string | null | undefined): RoleFamily {
  return CODE_TO_FAMILY.get(code || UNKNOWN_JOB_FUNCTION_CODE) ?? "other";
}

export function isPageEligibleFamily(family: RoleFamily | string): boolean {
  return (PAGE_ELIGIBLE_FAMILIES as string[]).includes(family);
}

export function codesForFamily(family: RoleFamily | string): string[] {
  return ROLE_FAMILIES.find((f) => f.family === family)?.codes ?? [];
}

/**
 * Groups raw per-code counts into ordered family counts. Codes not present in
 * `counts` contribute zero; codes unknown to the taxonomy are folded into
 * `other` so the family counts always sum to the input total.
 */
export function groupCountsByFamily(
  counts: Record<string, number>,
): Array<{ family: RoleFamily; count: number }> {
  const result = ROLE_FAMILIES.map(({ family, codes }) => ({
    family,
    count: codes.reduce((sum, code) => sum + (counts[code] ?? 0), 0),
  }));
  const unknown = Object.entries(counts).reduce(
    (sum, [code, count]) => (CODE_TO_FAMILY.has(code) ? sum : sum + count),
    0,
  );
  const other = result.find((r) => r.family === "other")!;
  other.count += unknown;
  return result;
}

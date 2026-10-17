type RoleFamily = "engineering" | "sales" | "marketing" | "product" | "data" | "finance" | "hr" | "operations" | "other";
type RoleFamilyDefinition = {
    family: RoleFamily;
    /** LinkedIn `linkedin_job_function_code` values rolled up into this family. */
    codes: string[];
    /**
     * `false` marks buckets that exist purely so per-family counts reconcile with
     * the company total. They never get their own page.
     */
    pageEligible: boolean;
};
/** Ordered so the frontend can render the breakdown without re-sorting. */
declare const ROLE_FAMILIES: RoleFamilyDefinition[];
declare const PAGE_ELIGIBLE_FAMILIES: RoleFamily[];
/** Unrecognised and null codes land in `other` so per-family counts always sum to the total. */
declare function familyForCode(code: string | null | undefined): RoleFamily;
declare function isPageEligibleFamily(family: RoleFamily | string): boolean;
declare function codesForFamily(family: RoleFamily | string): string[];
/**
 * Groups raw per-code counts into ordered family counts. Codes not present in
 * `counts` contribute zero; codes unknown to the taxonomy are folded into
 * `other` so the family counts always sum to the input total.
 */
declare function groupCountsByFamily(counts: Record<string, number>): Array<{
    family: RoleFamily;
    count: number;
}>;

export { PAGE_ELIGIBLE_FAMILIES, ROLE_FAMILIES, type RoleFamily, type RoleFamilyDefinition, codesForFamily, familyForCode, groupCountsByFamily, isPageEligibleFamily };

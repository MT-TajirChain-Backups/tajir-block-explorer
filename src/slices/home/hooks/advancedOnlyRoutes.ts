// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

/** Routes that belong to Advanced-only nav (Developers). Visiting them in Simple auto-promotes. */
export const ADVANCED_ONLY_PATH_PREFIXES = [ '/developers', '/api-docs' ] as const;

export function isAdvancedOnlyPath(pathname: string): boolean {
  return ADVANCED_ONLY_PATH_PREFIXES.some(
    (path) => pathname === path || pathname.startsWith(`${ path }/`),
  );
}

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

export default function getStatsLabelFromTitle(title: string) {
  return title.replace(/\s*\([^)]*\)\s*$/, '');
}

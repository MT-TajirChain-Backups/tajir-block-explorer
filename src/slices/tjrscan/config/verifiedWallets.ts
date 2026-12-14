// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

/** Official TJR allocation wallets (Ethereum), mirrored from tjrscan-frontend. */

export type VerifiedWallet = {
  nameAr: string;
  nameEn: string;
  address: string;
  amount: number;
  purposeAr: string;
  purposeEn: string;
  ruleAr: string;
  ruleEn: string;
};

export const TJR_TOTAL_SUPPLY = 650_000_000;

export const VERIFIED_AS_OF = '2026-12-04';

export const TRANSPARENCY_URL = 'https://www.tajirchain.com/treasury-transparency';

export const VERIFIED_WALLETS: Array<VerifiedWallet> = [
  {
    nameAr: 'فريق العمل والمستشارون',
    nameEn: 'Team & Advisors',
    address: '0xe07DDA58d4d3B5950429FB2105D679D9ADfa842d',
    amount: 130_000_000,
    purposeAr: 'حصة الفريق والمستشارين والشركاء',
    purposeEn: 'Allocation for the team, advisors and stakeholders',
    ruleAr: 'استحقاق على 4 سنوات بعد 12 شهراً من الإغلاق ثم صرف شهري',
    ruleEn: '4 year vesting with a 12 month cliff, then monthly unlocks',
  },
  {
    nameAr: 'برنامج الولاء والحاملين القدامى',
    nameEn: 'Loyalty & Legacy Program',
    address: '0x54aE97d2D208eC38B7FabC7F090719AE015701E2',
    amount: 130_000_000,
    purposeAr: 'حصة حاملي العملة القدامى وبرنامج الولاء',
    purposeEn: 'Allocation for loyalty and legacy holders',
    ruleAr: 'صرف على مراحل للحاملين المؤهلين',
    ruleEn: 'Phased releases for eligible holders',
  },
  {
    nameAr: 'نمو المنظومة',
    nameEn: 'Ecosystem Growth',
    address: '0x0A11e5691260bD7B27Be615eA4f128f35E369778',
    amount: 110_500_000,
    purposeAr: 'منح وشراكات لتنمية المنظومة',
    purposeEn: 'Grants and partnerships that grow the ecosystem',
    ruleAr: 'صرف على مراحل يتماشى مع الانتشار',
    ruleEn: 'Phased releases aligned with adoption',
  },
  {
    nameAr: 'البنية التحتية وعمليات الشبكة',
    nameEn: 'Infrastructure & Network Operations',
    address: '0x79e0Fa35266E5E7Bc97022803a01753a8E5443eD',
    amount: 97_478_000,
    purposeAr: 'تشغيل الشبكة وبنيتها التحتية',
    purposeEn: 'Running the network and its infrastructure',
    ruleAr: 'صرف تشغيلي على مراحل بإنفاق مضبوط',
    ruleEn: 'Phased operational allocation with controlled spending',
  },
  {
    nameAr: 'الخزينة',
    nameEn: 'Treasury Release',
    address: '0x5a77164e05C8Ea3EBaf0B984f3e26059D00DC47f',
    amount: 90_984_000,
    purposeAr: 'خزينة المشروع',
    purposeEn: 'The project treasury',
    ruleAr: 'محفظة متعددة التواقيع وصرف مرتبط بالإنجازات',
    ruleEn: 'Multi-sig controlled with milestone based allocations',
  },
  {
    nameAr: 'السيولة وعمليات السوق',
    nameEn: 'Liquidity & Market Operations',
    address: '0x118Fdd96698d634071917D174e560e671b7d1ACe',
    amount: 50_000_000,
    purposeAr: 'توفير السيولة وعمليات السوق',
    purposeEn: 'Liquidity provision and market operations',
    ruleAr: 'إدارة متعددة التواقيع مع تقارير شفافة',
    ruleEn: 'Managed through a multi-sig with transparent reporting',
  },
  {
    nameAr: 'مكافآت المجتمع',
    nameEn: 'Community Rewards',
    address: '0x8874197f47C71f7Dd5821B23d1D4014600Dba26A',
    amount: 26_000_000,
    purposeAr: 'مكافآت الحملات والنشاط على الشبكة',
    purposeEn: 'Rewards for campaigns and on-chain activity',
    ruleAr: 'توزيع عبر برامج وحملات',
    ruleEn: 'Distributed through programs and campaigns',
  },
  {
    nameAr: 'إصدار استراتيجي مستقبلي',
    nameEn: 'Future Strategic Issuance',
    address: '0x1d85E15630C5E7e28Ed75c3EFD91A396FE49d652',
    amount: 13_000_000,
    purposeAr: 'احتياطي لقرارات استراتيجية مستقبلية',
    purposeEn: 'Reserve for future strategic decisions',
    ruleAr: 'يخضع لاستراتيجية الشبكة وإطار الحوكمة',
    ruleEn: 'Subject to network strategy and the governance framework',
  },
  {
    nameAr: 'مجمعات السيولة',
    nameEn: 'Liquidity Pools',
    address: '0x7a665F3Bd6CD30a5D1389cA43d3942Db42B3Eb4D',
    amount: 1_763_897.63,
    purposeAr: 'سيولة منصات التداول اللامركزية',
    purposeEn: 'Liquidity for decentralized exchanges',
    ruleAr: 'تدار حسب حاجة السوق',
    ruleEn: 'Managed according to market needs',
  },
];

export function getAllocatedSupply(wallets: Array<VerifiedWallet> = VERIFIED_WALLETS): number {
  return wallets.reduce((sum, wallet) => sum + wallet.amount, 0);
}

export function getWalletShare(amount: number, supply: number = TJR_TOTAL_SUPPLY): number {
  if (!supply) {
    return 0;
  }
  return (amount / supply) * 100;
}

export function getVerifiedWalletByIndex(index: number): VerifiedWallet | undefined {
  return VERIFIED_WALLETS[index];
}

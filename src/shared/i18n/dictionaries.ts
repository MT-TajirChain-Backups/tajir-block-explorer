// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import type { Locale } from './types';

/** Pair is [ar, en] — same order as tjrscan-frontend `T`. */
type Pair = readonly [ string, string ];

const DICT = {
  // Shell / mode
  simple: [ 'مبسط', 'Simple' ],
  adv: [ 'متقدم', 'Advanced' ],
  modeTip: [
    'المبسط يعرض كل شيء بكلمات يومية، والمتقدم يضيف البيانات التقنية الكاملة للمطورين',
    'Simple shows everything in everyday words, Advanced adds the full technical data for developers',
  ],
  info: [ 'شرح', 'Explain' ],
  theme: [ 'تبديل المظهر', 'Switch theme' ],
  connect: [ 'اربط المحفظة', 'Connect wallet' ],
  language: [ 'اللغة', 'Language' ],

  // Nav (labels for common groups / footer)
  home: [ 'الرئيسية', 'Home' ],
  txs: [ 'المعاملات', 'Transactions' ],
  blocks: [ 'البلوكات', 'Blocks' ],
  tokens: [ 'التوكنات', 'Tokens' ],
  learn: [ 'تعلم', 'Learn' ],
  developers: [ 'المطورون', 'Developers' ],
  bugBounty: [ 'مكافآت الثغرات', 'Bug bounty' ],
  handoff: [ 'ملاحظات المطور', 'Developer notes' ],
  privacy: [ 'سياسة الخصوصية', 'Privacy policy' ],
  terms: [ 'شروط الاستخدام', 'Terms of use' ],
  foot: [
    'مستكشف شبكة تاجر تشين، تشغيل Tajir Protocol Ltd',
    'The explorer of Tajir Chain, operated by Tajir Protocol Ltd',
  ],
  legal: [
    'هذا الموقع للمعلومات فقط ولا يعد نصيحة استثمارية أو مالية',
    'This site is for information only and is not investment or financial advice',
  ],

  // Home hero
  eyebrow: [ 'مستكشف شبكة تاجر تشين', 'TAJIR CHAIN EXPLORER' ],
  h1Before: [ 'كل عملية تجارية', 'Every trade,' ],
  h1Accent: [ 'موثقة أمامك', 'verified in front of you' ],
  lead: [
    'ابحث عن أي معاملة أو محفظة أو توكن وتحقق منها خلال ثوانٍ، بلا حساب وبلا خبرة تقنية',
    'Look up any transaction, wallet or token and verify it in seconds, with no account and no technical background',
  ],
  ph: [
    'الصق رقم المعاملة أو عنوان المحفظة أو اسم التوكن',
    'Paste a transaction number, wallet address or token name',
  ],
  search: [ 'ابحث', 'Search' ],

  // Home tasks
  tasksH: [ 'ماذا تريد أن تفعل؟', 'What would you like to do?' ],
  tasksT: [ 'اختر وسنأخذك إلى هناك', 'Choose one and we take you there' ],
  t1: [ 'تأكد من وصول حوالة', 'Confirm a payment arrived' ],
  t1p: [
    'الصق رقم المعاملة واقرأ إيصالاً واضحاً يبين من دفع ومن استلم وكم المبلغ',
    'Paste the transaction number and read a clear receipt showing who paid, who received and how much',
  ],
  t2: [ 'انظر داخل محفظة', 'Look inside a wallet' ],
  t2p: [
    'شاهد الرصيد والتوكنات وكل حركة لأي عنوان',
    'See the balance, the tokens and every movement of any address',
  ],
  t3: [ 'أضف تاجر تشين إلى محفظتك', 'Add Tajir Chain to your wallet' ],
  t3p: [ 'ضغطة واحدة تربط محفظتك بالشبكة', 'One click connects your wallet to the network' ],
  open: [ 'افتح', 'Open' ],

  // Home commerce
  bizH: [ 'مبنية للتجارة', 'Built for commerce' ],
  bizT: [ 'ما الذي يثبته المستكشف لتجارتك', 'What the explorer proves for your business' ],
  b1: [ 'إثبات الدفع', 'Proof of payment' ],
  b1p: [
    'لكل حوالة إيصال دائم برابط واحد، ترسله لعميلك أو موردك فينتهي السؤال',
    'Every payment has a permanent receipt behind one link, send it to your customer or supplier and the question is settled',
  ],
  b2: [ 'تسوية خلال ثوانٍ', 'Settlement in seconds' ],
  b2p: [
    'تتأكد الحوالة خلال نحو 2 ثانية برسوم ضئيلة وتظهر هنا لحظة حدوثها',
    'A payment confirms in about 2 seconds for a tiny fee and appears here the moment it happens',
  ],
  b3: [ 'سجل لا يعدل', 'A record nobody can edit' ],
  b3p: [
    'نقاط الولاء وسجلات المنتجات محفوظة على الشبكة ومتاحة لأي طرف يريد مراجعتها دون وسيط',
    'Loyalty points and product records live on the network, open for any party to check without a middleman',
  ],

  // Home activity
  latestTx: [ 'أحدث المعاملات', 'Latest transactions' ],
  latestBl: [ 'أحدث البلوكات', 'Latest blocks' ],
  allTx: [ 'عرض كل المعاملات', 'View all transactions' ],
  allBl: [ 'عرض كل البلوكات', 'View all blocks' ],

  // Tx receipt / list
  receipt: [ 'إيصال معاملة', 'Transaction receipt' ],
  from: [ 'من', 'From' ],
  to: [ 'إلى', 'To' ],
  when: [ 'التاريخ والوقت', 'When' ],
  fee: [ 'الرسوم', 'Fee' ],
  feePaid: [ 'رسوم مدفوعة', 'fee paid' ],
  amount: [ 'المبلغ', 'Amount' ],
  txno: [ 'رقم المعاملة', 'Tx hash' ],
  pending: [ 'قيد التأكيد', 'Pending' ],
  ok: [ 'ناجحة', 'Successful' ],
  fail: [ 'فشلت', 'Failed' ],
  copyLink: [ 'نسخ رابط الإيصال', 'Copy receipt link' ],
  copied: [ 'تم النسخ', 'Copied' ],
  saveImg: [ 'حفظ الإيصال كصورة', 'Save receipt as image' ],
  saving: [ 'جارٍ الحفظ…', 'Saving…' ],
  qaif: [ 'تتبع المسار عبر قائف', 'Trace the path with Qaif' ],
  techD: [ 'التفاصيل التقنية', 'Technical details' ],
  techLead: [
    'الحقول التقنية الكاملة لهذه المعاملة',
    'Full technical fields for this transaction',
  ],
  txsP: [
    'كل معاملة على الشبكة من الأحدث إلى الأقدم',
    'Every transaction on the network, newest first',
  ],
  emptyTx: [ 'لا توجد معاملات للعرض', 'There are no transactions.' ],
  emptyBl: [ 'لا توجد بلوكات.', 'There are no blocks.' ],

  // Secondary
  wallet: [ 'محفظة', 'Wallet' ],
  contract: [ 'عقد ذكي', 'Smart contract' ],
  bal: [ 'الرصيد', 'Balance' ],
  addrL: [ 'العنوان', 'Address' ],
} as const satisfies Record<string, Pair>;

export type MessageKey = keyof typeof DICT;

export function translate(locale: Locale, key: MessageKey, vars?: Record<string, string | number>): string {
  const pair = DICT[key];
  let text: string = locale === 'ar' ? pair[0] : pair[1];
  if (vars) {
    Object.entries(vars).forEach(([ name, value ]) => {
      text = text.replaceAll(`{${ name }}`, String(value));
    });
  }
  return text;
}

export function isRtl(locale: Locale): boolean {
  return locale === 'ar';
}

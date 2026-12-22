// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

// SPDX-License-Identifier: LicenseRef-Blockscout

import type { Locale } from './types';

import { EXTRA_LOCALES } from './extraLocales';

/** Pair is [ar, en] — same order as tjrscan-frontend `T`. */
type Pair = readonly [ string, string ];

const DICT = {
  // Shell / mode
  simple: [ 'مبسط', 'Simple' ],
  adv: [ 'متقدم', 'Advanced' ],
  mode: [ 'الوضع', 'Mode' ],
  modeTip: [
    'المبسط يعرض كل شيء بكلمات يومية، والمتقدم يضيف البيانات التقنية الكاملة للمطورين',
    'Simple shows everything in everyday words, Advanced adds the full technical data for developers',
  ],
  advOn: [
    'الوضع المتقدم مفعل، التفاصيل التقنية ظاهرة الآن',
    'Advanced mode is on, technical details are now visible',
  ],
  simOn: [ 'الوضع المبسط مفعل', 'Simple mode is on' ],
  info: [ 'شرح', 'Explain' ],
  theme: [ 'تبديل المظهر', 'Switch theme' ],
  connect: [ 'اربط المحفظة', 'Connect wallet' ],
  ago_s: [ 'قبل {n} ثانية', '{n}s ago' ],
  ago_m: [ 'قبل {n} دقيقة', '{n}m ago' ],
  ago_h: [ 'قبل {n} ساعة', '{n}h ago' ],
  ago_d: [ 'قبل {n} يوم', '{n}d ago' ],
  moreIn: [ 'وصلت {n} معاملات أخرى', '{n} more transactions have come in' ],
  moreIn1: [ 'وصلت معاملة أخرى', '{n} more transaction has come in' ],
  language: [ 'اللغة', 'Language' ],

  // Nav (labels for common groups / footer)
  home: [ 'الرئيسية', 'Home' ],
  txs: [ 'المعاملات', 'Transactions' ],
  blocks: [ 'البلوكات', 'Blocks' ],
  tokens: [ 'التوكنات', 'Tokens' ],
  verified: [ 'الموثقة', 'Verified' ],
  learn: [ 'تعلم', 'Learn' ],
  learnP: [
    'كل مصطلح ستراه هنا مشروح في سطر واحد',
    'Every term you will meet here, explained in one line',
  ],
  howH: [ 'كيف أتأكد أن حوالتي وصلت؟', 'How do I confirm my payment arrived?' ],
  h1s: [ 'انسخ رقم المعاملة', 'Copy the transaction number' ],
  h1p: [
    'تجده في محفظتك بعد الإرسال ويبدأ بالرمز 0x',
    'You find it in your wallet after sending, it starts with 0x',
  ],
  h2s: [ 'الصقه في خانة البحث', 'Paste it into the search box' ],
  h2p: [
    'الخانة في أعلى الصفحة الرئيسية',
    'The box sits at the top of the home page',
  ],
  h3s: [ 'اقرأ الإيصال', 'Read the receipt' ],
  h3p: [
    'إذا ظهرت كلمة ناجحة فقد وصل المبلغ إلى المستلم المذكور',
    'If it says Successful, the amount reached the recipient shown',
  ],
  glH: [ 'قاموس المصطلحات', 'Glossary' ],
  g1: [ 'المعاملة', 'Transaction' ],
  g1p: [
    'أي عملية تسجل على الشبكة مثل إرسال مبلغ أو تحويل توكن',
    'Any operation recorded on the network, such as sending money or moving a token',
  ],
  g2: [ 'البلوك', 'Block' ],
  g2p: [
    'صفحة في دفتر الشبكة تضم مجموعة معاملات مؤكدة',
    'A page in the network ledger that holds a group of confirmed transactions',
  ],
  g3: [ 'عنوان المحفظة', 'Wallet address' ],
  g3p: [
    'مثل رقم الحساب البنكي، يبدأ بالرمز 0x ومشاركته آمنة',
    'Like a bank account number, it starts with 0x and is safe to share',
  ],
  g4: [ 'الرسوم', 'Fee' ],
  g4p: [
    'مبلغ صغير من TJR يدفع للشبكة مقابل تسجيل معاملتك',
    'A small amount of TJR paid to the network for recording your transaction',
  ],
  g5: [ 'العقد الذكي', 'Smart contract' ],
  g5p: [
    'برنامج على الشبكة ينفذ الاتفاق تلقائياً دون وسيط',
    'A program on the network that carries out an agreement automatically, with no middleman',
  ],
  g6: [ 'التوكن', 'Token' ],
  g6p: [
    'أصل رقمي يصدر على الشبكة مثل نقاط الولاء أو عملة مشروع',
    'A digital asset issued on the network, such as loyalty points or a project currency',
  ],
  developers: [ 'المطورون', 'Developers' ],
  stats: [ 'الإحصاءات', 'Statistics' ],
  netStatsH: [ 'إحصاءات الشبكة', 'Network stats' ],
  netStatsI: [
    'أرقام حية عن نشاط هذه الشبكة',
    'Live figures for activity on this network',
  ],
  // TJR supply card
  supH: [ 'إجمالي معروض TJR', 'TJR total supply' ],
  supI: [
    'العدد الكلي لعملات TJR الموجودة، وهو ثابت عند 650,000,000',
    'The total number of TJR that exist, fixed at 650,000,000',
  ],
  supA: [ 'في محافظ التوزيع الرسمية', 'In the official allocation wallets' ],
  supR: [ 'خارج محافظ التوزيع', 'Outside the allocation wallets' ],
  onEth: [ 'على شبكة إيثيريوم', 'On Ethereum' ],
  verNone: [
    'محافظ التوزيع هذه على إيثيريوم الرئيسية، وعلى شبكة الاختبار الأرصدة 0',
    'These allocation wallets are on Ethereum mainnet. On this testnet the balances are 0',
  ],
  asOf: [ 'الأرصدة كما في {d}', 'Balances as of {d}' ],
  allocI: [
    'محافظ التوزيع الرسمية هي محافظ المشروع مقسمة حسب الهيكل الاقتصادي للعملة، وجميعها محافظ ' +
      'متعددة التوقيع وحركاتها موضحة في صفحة الشفافية على tajirchain.com',
    'The official allocation wallets belong to the project and are divided according to its ' +
      'tokenomics structure, all of them are multi signature wallets and their movements are ' +
      'shown on the transparency page of tajirchain.com',
  ],
  allocL: [ 'افتح صفحة الشفافية', 'Open the transparency page' ],
  // Verified wallets
  verH: [ 'المحافظ الموثقة', 'Verified wallets' ],
  verP2: [
    'المحافظ الرسمية لتوزيع عملة TJR، ولكل واحدة اسمها الموثق ورصيدها والغرض منها',
    'The official wallets that hold the TJR allocation, each with its verified name, its balance and what it is for',
  ],
  verD2: [
    'هذه المحافظ عرّفتها Tajir Protocol Ltd كمحافظ توزيع TJR، والأرصدة لقطة بتاريخ محدد وقد تتغير، ' +
      'وأوصاف الغرض وقواعد الصرف للتعريف فقط وليست التزاماً أو وعداً، ولا يعد أي شيء في هذه الصفحة عرضاً أو نصيحة مالية أو استثمارية',
    'These wallets are identified by Tajir Protocol Ltd as TJR allocation wallets, the balances ' +
      'are a snapshot on the date shown and may change, the purpose and release descriptions are ' +
      'for information only and are not a commitment or a promise, and nothing on this page is an ' +
      'offer or financial or investment advice',
  ],
  verOff2: [
    'محفظة رسمية لتوزيع TJR باسم موثق على Etherscan',
    'An official TJR allocation wallet with a verified name on Etherscan',
  ],
  verName: [ 'اسم موثق', 'Verified name' ],
  nameL: [ 'الاسم', 'Name' ],
  purpose: [ 'الغرض', 'Purpose' ],
  rule: [ 'قاعدة الصرف', 'Release rule' ],
  share: [ 'الحصة من إجمالي المعروض', 'Share of total supply' ],
  shareI: [
    'نسبة ما تملكه هذه المحفظة من أصل 650,000,000 TJR وهو إجمالي المعروض',
    'How much of the 650,000,000 TJR total supply this wallet holds',
  ],
  balI: [
    'رصيد هذه المحفظة من TJR في تاريخ اللقطة',
    'How much TJR this wallet held on the snapshot date',
  ],
  viewEs: [ 'افتح على Etherscan', 'View on Etherscan' ],
  network: [ 'الشبكة', 'Network' ],
  verHow: [ 'كيف توثق محفظتك؟', 'How to get your wallet verified' ],
  v1s: [ 'أرسل الطلب', 'Send a request' ],
  v1p: [
    'اكتب اسم الجهة وعنوان المحفظة والموقع الرسمي',
    'Enter the entity name, the wallet address and the official website',
  ],
  v2s: [ 'أثبت الملكية', 'Prove ownership' ],
  v2p: [
    'وقع رسالة قصيرة من المحفظة نفسها دون مشاركة أي مفتاح',
    'Sign a short message from the wallet itself without sharing any key',
  ],
  v3s: [ 'يظهر الاسم بعد المراجعة', 'The name appears after review' ],
  v3p: [
    'يظهر الاسم وعلامة التوثيق على المحفظة وعلى كل معاملاتها',
    'The name and the badge appear on the wallet and on all of its transactions',
  ],
  reqVer: [ 'اطلب توثيق محفظتك', 'Request verification' ],
  copyReq: [ 'نسخ تفاصيل الطلب', 'Copy request details' ],
  okDemo: [
    'نسخة تجريبية، النموذج غير مربوط بالخادم بعد، راسل الدعم بالتفاصيل أدناه',
    'Preview build, this form is not connected to a server yet, email support with the details below',
  ],

  statsP: [
    'نشاط الشبكة عبر الوقت، مرر المؤشر أو اضغط على أي نقطة في الرسم لقراءة قيمتها',
    'Network activity over time, hover or tap any point on a chart to read its value',
  ],
  sTot: [ 'إجمالي المعاملات', 'Total transactions' ],
  sWal: [ 'المحافظ على الشبكة', 'Wallets on the network' ],
  sBl: [ 'إجمالي البلوكات', 'Total blocks' ],
  sGas: [ 'سعر الغاز', 'Gas price' ],
  sWalI: [
    'عدد العناوين التي ظهرت على الشبكة مرة واحدة على الأقل',
    'How many addresses have appeared on the network at least once',
  ],
  n2: [ 'زمن التأكيد', 'Time to confirm' ],
  n2I: [
    'بعد أن تضغط إرسال تحتاج الشبكة نحو 2 ثانية لتسجل معاملتك بشكل نهائي',
    'After you press send, the network needs about 2 seconds to record your transaction for good',
  ],
  n3: [ 'رسوم كل تحويل', 'Fee per transfer' ],
  n1: [ 'المعاملات اليوم', 'Transactions today' ],
  walletAddresses: [ 'عناوين المحافظ', 'Wallet addresses' ],
  confirmTime: [ 'زمن التأكيد', 'Time to confirm' ],
  gasAvg: [ 'الغاز (متوسط)', 'Gas (average)' ],
  gasFast: [ 'الغاز (سريع)', 'Gas (fast)' ],
  gasSlow: [ 'الغاز (بطيء)', 'Gas (slow)' ],
  blockchain: [ 'سلسلة الكتل', 'Blockchain' ],
  other: [ 'أخرى', 'Other' ],
  handoff: [ 'ملاحظات المطور', 'Developer notes' ],
  hideSys: [ 'إخفاء معاملات النظام', 'Hide system transactions' ],
  latestTr: [ 'أحدث التحويلات', 'Latest transfers' ],
  latestTrT: [ 'آخر تحويلات التوكنات على الشبكة', 'The most recent token transfers on the network' ],
  tokenTransfer: [ 'تحويل توكن', 'Token transfer' ],
  back: [ 'رجوع', 'Back' ],
  backToTxs: [ 'العودة إلى المعاملات', 'Back to Transactions' ],
  backToWithdrawals: [ 'العودة إلى السحوبات', 'Back to Withdrawals' ],
  backToTokenTransfers: [ 'العودة إلى تحويلات التوكن', 'Back to Token transfers' ],
  backToDeposits: [ 'العودة إلى الإيداعات', 'Back to Deposits' ],
  receipt: [ 'إيصال المعاملة', 'Transaction receipt' ],
  revertReason: [ 'سبب الرفض', 'Revert reason' ],
  n3I: [
    'تأخذ الشبكة مبلغاً صغيراً جداً من TJR مقابل كل تحويل، ويدفعه المرسل',
    'The network takes a very small amount of TJR for each transfer, and the sender pays it',
  ],
  n1I: [
    'كل حوالة أو إجراء يسجل على الشبكة يحسب معاملة واحدة',
    'Every payment or action recorded on the network counts as one transaction',
  ],
  sBlI: [
    'كل بلوك مجموعة من المعاملات تُغلق معاً على الشبكة',
    'Each block is a batch of transactions sealed together on the network',
  ],
  chTx: [ 'المعاملات اليومية', 'Daily transactions' ],
  chTxD: [ 'عدد المعاملات التي سجلتها الشبكة في كل يوم', 'How many transactions the network recorded each day' ],
  uTx: [ 'معاملة', 'transactions' ],
  uS: [ 'ثانية', 'seconds' ],
  uG: [ 'Gwei', 'Gwei' ],
  accounts: [ 'أكبر المحافظ', 'Top wallets' ],
  gas: [ 'متتبع الرسوم', 'Fee tracker' ],
  advLinksH: [ 'للإطلاع المتقدم', 'Explore further' ],
  advLinksT: [ 'إحصاءات الشبكة وأدوات المطورين', 'Network statistics and developer tools' ],
  bugBounty: [ 'مكافآت الثغرات', 'Bug bounty' ],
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
  poweredBy: [ 'مدعوم من', 'Powered by' ],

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
  latestT: [ 'تحدث الآن على الشبكة', 'Happening on the network right now' ],
  txTransfer: [ 'تحويل', 'Transfer' ],
  txToken: [ 'تحويل توكن', 'Token transfer' ],
  txCall: [ 'تنفيذ عقد', 'Contract action' ],
  txSystem: [ 'نظام', 'System' ],
  txCreate: [ 'إنشاء عقد', 'Contract creation' ],
  latestBl: [ 'أحدث البلوكات', 'Latest blocks' ],
  allTx: [ 'عرض كل المعاملات', 'View all transactions' ],
  allBl: [ 'عرض كل البلوكات', 'View all blocks' ],

  // Tx receipt / list
  from: [ 'من', 'From' ],
  to: [ 'إلى', 'To' ],
  when: [ 'التاريخ والوقت', 'Date and time' ],
  fee: [ 'الرسوم', 'Fee' ],
  feePaid: [ 'مدفوعة بعملة {symbol}', 'paid in {symbol}' ],
  amount: [ 'المبلغ', 'Amount' ],
  txno: [ 'رقم المعاملة', 'Transaction number' ],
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
  details: [ 'التفاصيل', 'Details' ],
  tokMovesTx: [ 'تحويلات التوكنات في هذه المعاملة', 'Token transfers in this transaction' ],
  internal: [ 'المعاملات الداخلية', 'Internal transactions' ],
  logs: [ 'سجلات الأحداث', 'Event logs' ],
  txState: [ 'تغييرات الحالة', 'State' ],
  rawTrace: [ 'التتبع الخام', 'Raw trace' ],
  userOps: [ 'عمليات المستخدم', 'User operations' ],
  blobs: [ 'البلوبات', 'Blobs' ],
  assetFlows: [ 'تدفقات الأصول', 'Asset flows' ],
  authorizations: [ 'التفويضات', 'Authorizations' ],
  fheOps: [ 'عمليات FHE', 'FHE operations' ],
  wrappedTx: [ 'تفاصيل المعاملة العادية', 'Regular tx details' ],
  confidentialTx: [ 'تفاصيل الحوسبة السرية', 'Confidential compute tx details' ],
  txsP: [
    'كل معاملة على الشبكة من الأحدث إلى الأقدم، اضغط أي سطر لفتح إيصاله',
    'Every transaction on the network, newest first, tap any line to open its receipt',
  ],
  sysTx: [ 'نظام', 'System' ],
  txsPS: [
    'تحويلات التوكنات على الشبكة من الأحدث إلى الأقدم، اضغط أي سطر لفتح إيصاله',
    'Token transfers on the network, newest first, tap any line to open its receipt',
  ],
  allAct: [ 'كل المعاملات', 'All transactions' ],
  tokTr: [ 'تحويلات التوكنات', 'Token transfers' ],
  loadMore: [ 'عرض المزيد', 'Show more' ],
  loading: [ 'جارٍ التحميل', 'Loading' ],
  prev: [ 'السابق', 'Previous' ],
  emptyTr: [ 'لا توجد تحويلات حتى الآن', 'No transfers yet' ],
  emptySys: [
    'هذه الدفعة تحتوي معاملات نظام فقط، اعرض المزيد أو أوقف الإخفاء',
    'This batch holds only system transactions, show more or turn the filter off',
  ],
  errH: [ 'تعذر تحميل البيانات', 'We could not load the data' ],
  retry: [ 'حاول مرة أخرى', 'Try again' ],
  emptyTx: [ 'لا توجد معاملات للعرض', 'There are no transactions.' ],
  noTx: [ 'لا توجد معاملات للعرض', 'No transactions to show' ],
  emptyBl: [ 'لا توجد بلوكات.', 'There are no blocks.' ],

  // Secondary
  wallet: [ 'محفظة', 'Wallet' ],
  contract: [ 'عقد ذكي', 'Smart contract' ],
  bal: [ 'الرصيد', 'Balance' ],
  addrL: [ 'العنوان', 'Address' ],

  // Developers
  devP: [
    'كل ما تحتاجه لربط تطبيقك أو محفظتك بشبكة تاجر تشين',
    'Everything you need to connect an app or a wallet to Tajir Chain',
  ],
  netH: [ 'بيانات الشبكة', 'Network details' ],
  netName: [ 'اسم الشبكة', 'Network name' ],
  rpc: [ 'رابط RPC', 'RPC URL' ],
  cid: [ 'معرف السلسلة', 'Chain ID' ],
  sym: [ 'رمز العملة', 'Currency symbol' ],
  explorer: [ 'المستكشف', 'Explorer' ],
  anBtn: [ 'أضف إلى المحفظة', 'Add to wallet' ],
  toolsH: [ 'أدوات المطور', 'Developer tools' ],
  d1: [ 'واجهة البيانات API', 'Data API' ],
  d1p: [ 'اقرأ البلوكات والمعاملات والأرصدة من تطبيقك', 'Read blocks, transactions and balances from your app' ],
  d2: [ 'توثيق عقد ذكي', 'Verify a contract' ],
  d2p: [ 'انشر الكود المصدري ليثق المستخدمون بعقدك', 'Publish the source code so users can trust your contract' ],
  d3: [ 'الجسر', 'Bridge' ],
  d3p: [ 'انقل الأصول بين إيثيريوم وتاجر تشين', 'Move assets between Ethereum and Tajir Chain' ],
  d4: [ 'متتبع الرسوم', 'Fee tracker' ],
  d4p: [ 'تكلفة كل نوع من المعاملات الآن بعملة TJR', 'What each kind of transaction costs right now, in TJR' ],
  d5: [ 'العقود المنشورة', 'Published contracts' ],
  d5p: [ 'عقود ذكية نشر أصحابها كودها ليقرأه الجميع', 'Smart contracts whose owners published the code for everyone to read' ],
  d6: [ 'أكبر المحافظ', 'Top wallets' ],
  d6p: [ 'المحافظ الأكبر رصيداً من TJR وحصة كل منها', 'The wallets holding the most TJR and the share of each' ],

  // Bug bounty
  bbP: [
    'ساعدنا في إبقاء TJRscan آمناً، أبلغ عن أي مشكلة أمنية بطريقة مسؤولة وسنشكرك عليها',
    'Help us keep TJRscan safe, report a security issue responsibly and we will thank you for it',
  ],
  bbG: [ 'الإرشادات', 'Guidelines' ],
  bbG1: [
    'تجنب انتهاك الخصوصية وتعطيل الخدمة وإتلاف البيانات أثناء الاختبار',
    'Avoid privacy violations, disruption of the service and destruction of data while testing',
  ],
  bbG2: [
    'أبلغ عبر القناة المذكورة أدناه فقط، وفور اكتشاف المشكلة',
    'Report only through the channel below, and as soon as you find the issue',
  ],
  bbG3: [
    'أبق المشكلة سرية بينك وبيننا حتى يتم إصلاحها',
    'Keep the issue confidential between you and us until it is fixed',
  ],
  bbG4: [
    'امنحنا 7 أيام عمل على الأقل للتحقق والرد',
    'Give us at least 7 working days to investigate and reply',
  ],
  bbR: [ 'المكافآت', 'Rewards' ],
  bbRP: [
    'إذا كنت أول من أبلغ عن مشكلة وأجرينا تعديلاً على الكود أو الإعدادات بسببها، نعترف بمساهمتك ونكافئك حسب خطورتها',
    'If you are the first to report an issue and we change code or configuration because of it, ' +
      'we recognise your contribution and reward you according to its severity',
  ],
  bbR1: [ 'حرجة', 'Critical' ],
  bbR2: [ 'عالية', 'High' ],
  bbR3: [ 'متوسطة', 'Medium' ],
  bbR4: [ 'منخفضة', 'Low' ],
  bbRV: [ 'يحددها الفريق', 'Decided by the team' ],
  bbRV4: [ 'إدراج في قائمة الشرف', 'Hall of fame entry' ],
  bbRN: [
    'مستوى الخطورة يحدده الفريق وفق تقديره، وتدفع المكافآت بعملة TJR إلى عنوان محفظة تزودنا به بعد الإصلاح',
    'The severity level is decided at our discretion, and rewards are paid in TJR to a wallet ' +
      'address you provide after the fix',
  ],
  bbS: [ 'ضمن النطاق', 'In scope' ],
  bbSP: [
    'TJRscan (tjrscan.com) وواجهة بياناته العامة، والجسر (bridge.tajirchain.com)، ومحفظة تاجر ' +
      '(tajirwallet.io)، وموقع تاجر تشين (tajirchain.com)، ونهتم بما يلي',
    'TJRscan (tjrscan.com) and its public API, the bridge (bridge.tajirchain.com), Tajir Wallet ' +
      '(tajirwallet.io) and the Tajir Chain website (tajirchain.com), we are interested in',
  ],
  bbS1: [ 'مشاكل منطق العمل', 'Business logic issues' ],
  bbS2: [ 'تنفيذ الأوامر عن بعد', 'Remote code execution' ],
  bbS3: [ 'ثغرات قواعد البيانات وحقن SQL', 'Database vulnerabilities and SQL injection' ],
  bbS4: [ 'مشاكل التحكم بالصلاحيات مثل رفع الامتيازات', 'Access control issues such as privilege escalation' ],
  bbS5: [ 'تسريب المعلومات الحساسة', 'Leakage of sensitive information' ],
  bbS6: [ 'تزوير الطلبات من جهة الخادم', 'Server side request forgery' ],
  bbS7: [ 'أي ثغرة أخرى لها خسارة محتملة واضحة', 'Any other vulnerability with a clear potential loss' ],
  bbO: [ 'خارج النطاق', 'Out of scope' ],
  bbOP: [
    'هذه البلاغات لا تكافأ عادة إلا إذا شكلت خطراً جدياً',
    'These reports are generally not rewarded unless they present a serious risk',
  ],
  bbO1: [
    'الأخطاء الإملائية والأخطاء الشكلية أو أخطاء سهولة الاستخدام',
    'Typos, spelling mistakes and visual or usability bugs',
  ],
  bbO2: [
    'النتائج المبنية على الهندسة الاجتماعية أو التصيد',
    'Findings based on social engineering or phishing',
  ],
  bbO3: [
    'التطبيقات أو الأنظمة غير المذكورة ضمن النطاق',
    'Applications or systems not listed under In scope',
  ],
  bbO4: [ 'هجمات حجب الخدمة على مستوى الشبكة', 'Network level denial of service attacks' ],
  bbO5: [
    'مشاكل TLS و DNS وإعدادات الخادم مثل المنافذ المفتوحة أو غياب ترويسات الأمان',
    'TLS, DNS and server configuration issues such as open ports or missing security headers',
  ],
  bbO6: [
    'الثغرات الأمنية في تطبيقات أو خدمات طرف ثالث',
    'Security bugs in third party applications or services',
  ],
  bbO7: [
    'ثغرات XSS الذاتية وما لا يشكل خطراً على المستخدمين الآخرين',
    'Self XSS and other issues that pose no risk to other users',
  ],
  bbO8: [ 'هجمات التخمين المتكرر وملاحظات أفضل الممارسات', 'Brute force attacks and best practice concerns' ],
  bbH: [ 'كيف تبلغ', 'How to report' ],
  bbH1: [ 'مكان الثغرة وأثرها المحتمل', 'The location of the vulnerability and its potential impact' ],
  bbH2: [
    'خطوات مفصلة لإعادة إنتاجها، والسكربتات ولقطات الشاشة وتسجيلات الشاشة كلها مفيدة',
    'Detailed steps to reproduce it, scripts, screenshots and screen recordings all help',
  ],
  bbH3: [ 'اسمك أو معرفك ورابط لقائمة الشرف', 'Your name or handle and a link for the hall of fame' ],
  bbHE: [ 'أرسل بلاغك بالبريد إلى', 'Send your report by email to' ],
  bbF: [ 'قائمة الشرف', 'Hall of fame' ],
  bbFP: [
    'شكراً للباحثين الذين يساعدون في جعل TJRscan أكثر أماناً، وستظهر أول الأسماء هنا',
    'Thank you to the researchers who help make TJRscan safer, the first names will appear here',
  ],

  tokensP: [
    'أصول رقمية صادرة على تاجر تشين، اضغط أحدها لترى ما هو ومن يحمله',
    'Digital assets issued on Tajir Chain, tap one to see what it is and who holds it',
  ],
  tokDesc: [ 'أصل رقمي صادر على تاجر تشين', 'A digital asset issued on Tajir Chain' ],
  tHold: [ 'الحاملون', 'Holders' ],
  tSup: [ 'المعروض الكلي', 'Total supply' ],
  tTr: [ 'التحويلات', 'Transfers' ],
  tokMoves: [ 'آخر الحركات', 'Latest movements' ],
  holdersTop: [ 'أكبر المالكين', 'Top holders' ],
  tAddr: [ 'عنوان العقد', 'Contract address' ],
  tType: [ 'النوع', 'Type' ],
  dec: [ 'الخانات العشرية', 'Decimals' ],
  codePub: [ 'الرمز منشور', 'Code published' ],
  backTok: [ 'العودة إلى التوكنات', 'Back to Tokens' ],
  backBl: [ 'العودة إلى البلوكات', 'Back to Blocks' ],
  blkOf: [ 'بلوك', 'Block' ],
  blocksP: [
    'صفحات دفتر الشبكة، كل بلوك يجمع معاملات مؤكدة',
    'Pages of the network ledger, each block holds a group of confirmed transactions',
  ],
  usage: [ 'الاستخدام', 'Usage' ],
  walletSay: [
    'رصيد هذه المحفظة وما تحمله وآخر ما جرى عليها',
    'This wallet’s balance, the tokens it holds and its recent activity',
  ],
  showQr: [ 'رمز QR', 'QR code' ],
  txCount: [ 'المعاملات', 'Transactions' ],
  holds: [ 'التوكنات التي تحملها', 'Tokens it holds' ],
  hist: [ 'النشاط الأخير', 'Recent activity' ],
  noTok: [ 'لا تحمل توكنات بعد', 'It does not hold any tokens yet' ],
  sentTo: [ 'أُرسل إلى', 'Sent to' ],
  recvFrom: [ 'استُلم من', 'Received from' ],
  actOn: [ 'إجراء على', 'Action on' ],
  sayT: [ 'أُرسل {v} من {f} إلى {t}', '{v} was sent from {f} to {t}' ],
  sayF: [ 'فشلت هذه المعاملة', 'This transaction failed' ],
  sayP: [ 'هذه المعاملة بانتظار التأكيد', 'This transaction is waiting to be confirmed' ],
  sayC: [ 'استدعى {f} عقداً لدى {t}', '{f} called a contract at {t}' ],
  sayN: [ 'أنشأ {f} عقداً جديداً', '{f} created a new contract' ],
  sayS: [ 'معاملة نظام تسجلها الشبكة بنفسها', 'A system transaction recorded by the network itself' ],
  techBlock: [ 'البلوك', 'Block' ],
  conf: [ 'التأكيدات', 'Confirmations' ],
  methodL: [ 'الدالة', 'Method' ],
  nonceL: [ 'نونس', 'Nonce' ],
  gasUsed: [ 'الغاز المستخدم', 'Gas used' ],
  gasLimit: [ 'حد الغاز', 'Gas limit' ],
  gasPrice: [ 'سعر الغاز', 'Gas price' ],
  blkHash: [ 'تجزئة البلوك', 'Block hash' ],
  parentHash: [ 'تجزئة البلوك الأب', 'Parent hash' ],
  blkSize: [ 'الحجم', 'Size' ],
  l1fee: [ 'رسوم بيانات إيثيريوم', 'Ethereum data fee' ],
  rawIn: [ 'المدخل الخام', 'Raw input' ],
  brP: [
    'انقل أصولك بين شبكة إيثيريوم وشبكة تاجر تشين في ثلاث خطوات',
    'Move your assets between Ethereum and Tajir Chain in three steps',
  ],
  brQ1: [ 'أين عملاتك الآن؟', 'Where are your tokens now?' ],
  brOnE: [ 'على شبكة إيثيريوم', 'On Ethereum' ],
  brOnT: [ 'على شبكة تاجر تشين', 'On Tajir Chain' ],
  brGo: [ 'سننقلها إلى {n}', 'We will move them to {n}' ],
  brQ2: [ 'كم تريد أن تنقل؟', 'How much do you want to move?' ],
  brAmt: [ 'المبلغ', 'Amount' ],
  brQ3: [ 'راجع ثم انقل', 'Check, then move' ],
  brSum: [
    'ترسل {a} من {f} وتستلم {b} على {t}',
    'You send {a} from {f} and receive {b} on {t}',
  ],
  brSum0: [ 'اكتب المبلغ لتظهر الخلاصة هنا', 'Enter an amount and the summary appears here' ],
  brCont: [ 'أكمل على الجسر', 'Continue on the bridge' ],
  brContN: [
    'تفتح صفحة الجسر الرسمية في تبويب جديد لتأكيد التحويل من محفظتك',
    'The official bridge opens in a new tab, where you confirm the transfer from your wallet',
  ],
  brWhat: [ 'ما هو الجسر؟', 'What is a bridge?' ],
  brWhatP: [
    'الجسر ينقل عملاتك من شبكة إلى أخرى ويبقى المبلغ كما هو',
    'A bridge moves your tokens from one network to another, and the amount stays the same',
  ],
  brTime: [ 'كم يستغرق؟', 'How long does it take?' ],
  brTimeP: [
    'من إيثيريوم إلى تاجر تشين دقائق قليلة عادة، والاتجاه المعاكس يحتاج وقتاً أطول',
    'From Ethereum to Tajir Chain usually takes a few minutes, the other direction takes longer',
  ],
  brCost: [ 'كم يكلف؟', 'What does it cost?' ],
  brCostP: [
    'تدفع رسوم الشبكة التي ترسل منها فقط، وتظهر في محفظتك قبل التأكيد',
    'You only pay the fee of the network you send from, and your wallet shows it before you confirm',
  ],

  contractsP: [
    'عقود نُشر رمزها على الشبكة، اضغط أحدها لترى العنوان والكود',
    'Contracts whose code is published on the network, tap one to see the address and source',
  ],
  backContracts: [ 'العودة إلى العقود المنشورة', 'Back to verified contracts' ],
  contractSay: [
    'رصيد هذا العقد وآخر ما جرى عليه',
    'This contract’s balance and recent activity',
  ],
  srcCode: [ 'رمز العقد', 'Source code' ],
  copyAbi: [ 'نسخ ABI', 'Copy ABI' ],
  compilerL: [ 'المترجم', 'Compiler' ],
  licL: [ 'الرخصة', 'License' ],
  verifiedAt: [ 'تاريخ النشر', 'Verified at' ],
  optL: [ 'التحسين', 'Optimization' ],
  readWrite: [ 'القراءة والكتابة', 'Read and write' ],
  searchContracts: [ 'ابحث باسم العقد أو العنوان', 'Search by contract name or address' ],
  noContracts: [ 'لا توجد عقود منشورة', 'There are no verified contracts.' ],
  implL: [ 'عقد التنفيذ', 'Implementation' ],

  batches: [ 'دفعات المعاملات', 'Txn batches' ],
  batchP: [
    'دفعات معاملات تُرسل إلى إيثيريوم لإثبات حالة الشبكة',
    'Groups of transactions posted to Ethereum to prove the chain state',
  ],
  backBat: [ 'العودة إلى دفعات المعاملات', 'Back to txn batches' ],
  batchOf: [ 'دفعة', 'Batch' ],
  storageL: [ 'التخزين', 'Storage' ],
  noBatch: [ 'لا توجد دفعات معاملات', 'There are no txn batches.' ],
  batchData: [ 'بيانات الدفعة', 'Batch data' ],
  prevBatch: [ 'الدفعة السابقة', 'Previous batch' ],
  nextBatch: [ 'الدفعة التالية', 'Next batch' ],

} as const satisfies Record<string, Pair>;

export type MessageKey = keyof typeof DICT;

export function translate(locale: Locale, key: MessageKey, vars?: Record<string, string | number>): string {
  const pair = DICT[key];
  const table = locale === 'en' || locale === 'ar' ? undefined : EXTRA_LOCALES[locale];
  const aliased = key === 'developers' ? table?.dev : undefined;
  const extra = table?.[key] || aliased;
  let text: string = extra || (locale === 'ar' ? pair[0] : pair[1]);
  if (vars) {
    Object.entries(vars).forEach(([ name, value ]) => {
      text = text.replaceAll(`{${ name }}`, String(value));
    });
  }
  return text;
}

export function isRtl(locale: Locale): boolean {
  return locale === 'ar' || locale === 'ur';
}

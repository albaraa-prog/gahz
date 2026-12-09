import type { Lesson } from './types';

export const subnettingDhcpDns: Lesson = {
  id: 'subnetting-dhcp-dns',
  tag: 'Networking',
  title: { en: 'Subnetting, DHCP and DNS', ar: 'تقسيم الشبكات و DHCP و DNS' },
  summary: {
    en: 'Read /24 and /26 at a glance, count hosts with code, and see how a laptop gets an address and finds a website.',
    ar: 'اقرأ /24 و /26 بنظرة، واحسب عدد الأجهزة بالكود، واعرف كيف يحصل الحاسوب على عنوان ويجد موقعاً.',
  },
  minutes: 15,
  roadmapSteps: ['networking_fundamentals'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'An IPv4 address has 32 bits, written as four numbers such as `192.168.1.40`. The **prefix** (`/24`) says how many bits name the network; the rest name the device.\n\n`/24` leaves 8 bits: 2⁸ = 256 addresses. Two are reserved (the network address and the broadcast address), so **254 hosts**.\n`/26` leaves 6 bits: 64 addresses, so **62 hosts**.',
        ar: 'لعنوان IPv4 ‏32 بت، يُكتب كأربعة أرقام مثل `192.168.1.40`. و**البادئة** (`/24`) تحدد عدد البتات التي تسمّي الشبكة، والباقي يسمّي الجهاز.\n\n`/24` تترك 8 بتات: 2⁸ = 256 عنواناً. اثنان محجوزان (عنوان الشبكة وعنوان البث)، فيبقى **254 جهازاً**.\n`/26` تترك 6 بتات: 64 عنواناً، أي **62 جهازاً**.',
      },
      code: '192.168.1.0/24\nmask      255.255.255.0\nnetwork   192.168.1.0\nhosts     192.168.1.1 - 192.168.1.254\nbroadcast 192.168.1.255',
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'Write `usable_hosts(prefix)` that returns how many devices fit in a subnet with that prefix. Assume prefixes from 8 to 30.',
        ar: 'اكتب `usable_hosts(prefix)` التي تعيد عدد الأجهزة التي تتسع لها شبكة فرعية بهذه البادئة. افترض أن البادئات من 8 إلى 30.',
      },
      starter: 'def usable_hosts(prefix):\n    return 2 ** (32 - prefix)\n',
      solution: 'def usable_hosts(prefix):\n    return 2 ** (32 - prefix) - 2\n',
      tests: [
        { call: 'usable_hosts(24)', expect: 254 },
        { call: 'usable_hosts(26)', expect: 62 },
        { call: 'usable_hosts(30)', expect: 2 },
      ],
      hint: {
        en: 'The starter counts every address. Which two cannot be given to a device?',
        ar: 'الكود الأولي يعدّ كل العناوين. أي عنوانين لا يمكن إعطاؤهما لجهاز؟',
      },
      explain: {
        en: 'Host bits = 32 − prefix, addresses = 2 to that power, and you subtract the network and broadcast addresses. A /30 gives exactly two hosts, which is why it is used for links between two routers.',
        ar: 'بتات الأجهزة = 32 − البادئة، والعناوين = 2 مرفوعة لها، ثم تطرح عنواني الشبكة والبث. و /30 تعطي جهازين بالضبط، ولهذا تُستخدم للربط بين موجّهين.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Which mask matches `/26`?',
        ar: 'أي قناع يطابق `/26`؟',
      },
      options: ['255.255.255.192', '255.255.255.128', '255.255.255.224', '255.255.255.0'],
      answer: 0,
      hint: {
        en: '26 bits = 24 bits (255.255.255) plus 2 more bits in the last number: 128 + 64.',
        ar: '26 بت = 24 بت (255.255.255) وبتّان إضافيان في الرقم الأخير: 128 + 64.',
      },
      explain: {
        en: 'The last octet has its two top bits set: 128 + 64 = 192. /25 would be 128 and /27 would be 224. Learn the ladder 128, 192, 224, 240, 248, 252.',
        ar: 'الثُّمانية الأخيرة فيها أعلى بتّين مفعّلين: 128 + 64 = 192. و /25 تكون 128، و /27 تكون 224. احفظ السلّم 128، 192، 224، 240، 248، 252.',
      },
    },
    {
      kind: 'order',
      text: {
        en: 'A laptop joins Wi-Fi with no address. Put the DHCP steps in order (often remembered as DORA).',
        ar: 'ينضم حاسوب إلى Wi-Fi بلا عنوان. رتّب خطوات DHCP (تُحفظ غالباً باسم DORA).',
      },
      lines: ['Discover: laptop broadcasts "any DHCP server?"', 'Offer: server offers 192.168.1.40', 'Request: laptop asks to use 192.168.1.40', 'Acknowledge: server confirms the lease'],
      hint: { en: 'D, O, R, A.', ar: 'D ثم O ثم R ثم A.' },
      explain: {
        en: 'With the lease the laptop also gets the subnet mask, the gateway and the DNS server. If DHCP fails, Windows picks a 169.254.x.x address, a sign to check the DHCP server.',
        ar: 'مع العنوان يحصل الحاسوب أيضاً على قناع الشبكة والبوابة وخادم DNS. وإن فشل DHCP يختار ويندوز عنواناً من 169.254.x.x، وهذه علامة لفحص خادم DHCP.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'You want `www.gahz.app` to point to the same place as `gahz.web.app`. Which DNS record do you add?',
        ar: 'تريد أن يشير `www.gahz.app` إلى المكان نفسه الذي يشير إليه `gahz.web.app`. أي سجل DNS تضيف؟',
      },
      options: [
        { en: 'CNAME, an alias for another name', ar: 'CNAME، اسم مستعار لاسم آخر' },
        { en: 'MX, which routes the domain\'s email', ar: 'MX، يوجّه البريد الإلكتروني للنطاق' },
        { en: 'TXT, which holds free text for checks', ar: 'TXT، يحمل نصاً حراً للتحقق' },
      ],
      answer: 0,
      hint: { en: 'You are pointing a name at another name, not at an IP.', ar: 'أنت توجّه اسماً إلى اسم آخر، لا إلى عنوان IP.' },
      explain: {
        en: 'A maps a name to an IPv4 address, AAAA to IPv6, CNAME to another name, MX to mail servers and TXT holds verification text. Hosting providers usually ask for a CNAME on `www`.',
        ar: 'السجل A يربط اسماً بعنوان IPv4، و AAAA بـ IPv6، و CNAME باسم آخر، و MX بخوادم البريد، و TXT يحمل نص التحقق. ومزوّدو الاستضافة يطلبون عادةً CNAME لـ `www`.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Two groups share one switch, but finance must not see the other group\'s traffic. What do you configure?',
        ar: 'مجموعتان تتشاركان مبدّلاً واحداً، لكن يجب ألّا يرى قسم المالية حركة المجموعة الأخرى. ماذا تضبط؟',
      },
      options: [
        { en: 'Two VLANs, one per group, on the same switch', ar: 'شبكتين افتراضيتين VLAN، واحدة لكل مجموعة' },
        { en: 'A faster switch with more ports for finance', ar: 'مبدّلاً أسرع بمنافذ أكثر لقسم المالية' },
        { en: 'A second DHCP server for the finance team', ar: 'خادم DHCP ثانياً لفريق المالية' },
      ],
      answer: 0,
      hint: { en: 'You need separate networks on one physical box.', ar: 'تحتاج شبكات منفصلة على جهاز مادي واحد.' },
      explain: {
        en: 'A VLAN splits one switch into separate broadcast domains. Traffic between VLANs must then pass through a router or firewall, where you control what is allowed.',
        ar: 'تقسم VLAN المبدّل الواحد إلى نطاقات بث منفصلة. ثم يجب أن تمر الحركة بين الشبكات الافتراضية عبر موجّه أو جدار ناري، حيث تتحكم فيما يُسمح به.',
      },
    },
  ],
};

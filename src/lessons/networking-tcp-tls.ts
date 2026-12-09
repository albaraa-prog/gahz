import type { Lesson } from './types';

export const networkingTcpTls: Lesson = {
  id: 'networking-tcp-tls',
  tag: 'Networking',
  title: { en: 'TCP, UDP, TLS and NAT', ar: 'TCP و UDP و TLS و NAT' },
  summary: {
    en: 'Follow a request through the layers, choose TCP or UDP, see what HTTPS protects, and write a private-IP checker.',
    ar: 'تتبّع طلباً عبر الطبقات، واختر بين TCP و UDP، واعرف ما الذي يحميه HTTPS، واكتب أداة تكشف العناوين الخاصة.',
  },
  minutes: 15,
  roadmapSteps: ['networking'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'When you open a website, each layer adds its own part:\n**Application:** HTTP says what you want.\n**Transport:** TCP (or UDP) splits it into segments and uses ports, such as 443.\n**Network:** IP adds the source and destination addresses and routes the packet.\n**Link:** Ethernet or Wi-Fi moves it to the next device.\n\nThe OSI model names seven layers, but these four are the ones you use daily.',
        ar: 'عندما تفتح موقعاً، تضيف كل طبقة جزءها:\n**التطبيق:** يحدد HTTP ما تريده.\n**النقل:** يقسمه TCP (أو UDP) إلى مقاطع ويستخدم المنافذ، مثل 443.\n**الشبكة:** يضيف IP عنواني المصدر والوجهة ويوجّه الحزمة.\n**الربط:** تنقلها Ethernet أو Wi-Fi إلى الجهاز التالي.\n\nنموذج OSI يسمّي سبع طبقات، لكن هذه الأربع هي التي تستخدمها يومياً.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A live video call would rather drop a frame than wait for it. Which transport fits?',
        ar: 'مكالمة فيديو مباشرة تفضّل إسقاط إطار على انتظاره. أي بروتوكول نقل يناسبها؟',
      },
      options: [
        { en: 'UDP: no handshake and no re-sending', ar: 'UDP: بلا مصافحة وبلا إعادة إرسال' },
        { en: 'TCP: every byte arrives, in order', ar: 'TCP: كل بايت يصل وبالترتيب' },
        { en: 'FTP: built for sending large files', ar: 'FTP: مصمم لإرسال الملفات الكبيرة' },
      ],
      answer: 0,
      hint: { en: 'A late frame is useless. Which protocol does not wait for lost data?', ar: 'الإطار المتأخر بلا فائدة. أي بروتوكول لا ينتظر البيانات المفقودة؟' },
      explain: {
        en: 'TCP re-sends lost segments and holds back later ones until the gap is filled, which causes freezes in live media. UDP sends and moves on, which is why calls, games and DNS use it.',
        ar: 'يعيد TCP إرسال المقاطع المفقودة ويؤخر اللاحقة حتى يُسدّ النقص، فيسبب تجمّداً في الوسائط المباشرة. أما UDP فيرسل ويمضي، ولهذا تستخدمه المكالمات والألعاب و DNS.',
      },
    },
    {
      kind: 'order',
      text: {
        en: 'Put the TCP three-way handshake in order.',
        ar: 'رتّب مصافحة TCP الثلاثية.',
      },
      lines: ['client -> server: SYN', 'server -> client: SYN-ACK', 'client -> server: ACK', 'client -> server: GET / HTTP/1.1'],
      hint: { en: 'Ask, answer and confirm, then send data.', ar: 'اطلب، ثم أجب، ثم أكّد، ثم أرسل البيانات.' },
      explain: {
        en: 'SYN opens, SYN-ACK agrees, ACK confirms, and only then does data flow. This round trip is one reason HTTP/3 moved to QUIC over UDP.',
        ar: 'SYN يفتح، و SYN-ACK يوافق، و ACK يؤكد، وبعدها فقط تتدفق البيانات. وهذه الرحلة الإضافية أحد أسباب انتقال HTTP/3 إلى QUIC فوق UDP.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'You visit `https://bank.example/account?id=5` on café Wi-Fi. What can someone else on that Wi-Fi still see?',
        ar: 'تزور `https://bank.example/account?id=5` على شبكة Wi-Fi في مقهى. ما الذي يستطيع شخص آخر على الشبكة رؤيته؟',
      },
      options: [
        { en: 'The site\'s name, but not the path or the page content', ar: 'اسم الموقع، لكن ليس المسار ولا محتوى الصفحة' },
        { en: 'The full address with `?id=5`, but not the page', ar: 'العنوان كاملاً مع `?id=5`، لكن ليس الصفحة' },
        { en: 'Nothing at all, not even which site you opened', ar: 'لا شيء إطلاقاً، ولا حتى أي موقع فتحت' },
      ],
      answer: 0,
      hint: { en: 'TLS encrypts the HTTP request, but the connection still has to reach a named server.', ar: 'يشفّر TLS طلب HTTP، لكن الاتصال يجب أن يصل إلى خادم باسم معيّن.' },
      explain: {
        en: 'TLS hides the path, query string, headers and body. The server name still shows in DNS lookups and the TLS handshake (SNI), and the IP address is always visible.',
        ar: 'يخفي TLS المسار وسلسلة الاستعلام والترويسات والمحتوى. لكن اسم الخادم يظهر في استعلامات DNS وفي مصافحة TLS (SNI)، وعنوان IP ظاهر دائماً.',
      },
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'Home routers use NAT: devices get private addresses that the internet never sees. Write `is_private(ip)` that returns `True` for `10.x.x.x`, `192.168.x.x` and `172.16.x.x` to `172.31.x.x`.',
        ar: 'تستخدم أجهزة التوجيه المنزلية NAT: تحصل الأجهزة على عناوين خاصة لا يراها الإنترنت أبداً. اكتب `is_private(ip)` التي تعيد `True` للعناوين `10.x.x.x` و `192.168.x.x` ومن `172.16.x.x` إلى `172.31.x.x`.',
      },
      starter: 'def is_private(ip):\n    return ip.startswith("192.168.")\n',
      solution:
        'def is_private(ip):\n    a, b, _, _ = (int(part) for part in ip.split("."))\n    return a == 10 or (a == 192 and b == 168) or (a == 172 and 16 <= b <= 31)\n',
      tests: [
        { call: 'is_private("10.0.0.5")', expect: true },
        { call: 'is_private("172.20.1.1")', expect: true },
        { call: 'is_private("172.32.0.1")', expect: false },
        { call: 'is_private("8.8.8.8")', expect: false },
      ],
      hint: {
        en: 'Split on dots and turn the first two parts into numbers. The 172 range needs `16 <= b <= 31`.',
        ar: 'قسّم على النقاط وحوّل الجزأين الأولين إلى أرقام. ونطاق 172 يحتاج `16 <= b <= 31`.',
      },
      explain: {
        en: 'These ranges come from RFC 1918. Your router swaps the private source address for its one public address on the way out (NAT), which is why many homes share one public IP.',
        ar: 'هذه النطاقات من RFC 1918. ويستبدل جهاز التوجيه عنوان المصدر الخاص بعنوانه العام الوحيد عند الخروج (NAT)، ولهذا تتشارك بيوت كثيرة عنوان IP عاماً واحداً.',
      },
    },
  ],
};

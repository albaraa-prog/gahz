import type { Lesson } from './types';

export const apiRateLimitsCaching: Lesson = {
  id: 'api-rate-limits-caching',
  tag: 'APIs',
  title: { en: 'Caching, rate limits and real-time APIs', ar: 'التخزين المؤقت وتحديد المعدل والواجهات الفورية' },
  summary: {
    en: 'Choose between REST, GraphQL, gRPC and WebSockets, use ETags, and build the rate limiter behind HTTP 429.',
    ar: 'اختر بين REST و GraphQL و gRPC و WebSockets، واستخدم ETag، وابنِ محدّد المعدل الذي يقف خلف HTTP 429.',
  },
  minutes: 15,
  roadmapSteps: ['apis'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'Four common ways for programs to talk:\n**REST:** resources over HTTP and JSON. Simple and cache-friendly.\n**GraphQL:** one endpoint; the client asks for exactly the fields it needs.\n**gRPC:** fast binary calls between services, with a strict contract.\n**WebSockets:** a connection that stays open so the server can push updates.',
        ar: 'أربع طرق شائعة لتتحدث البرامج مع بعضها:\n**REST:** موارد عبر HTTP و JSON. بسيطة وتناسب التخزين المؤقت.\n**GraphQL:** نقطة وصول واحدة؛ يطلب العميل الحقول التي يحتاجها بالضبط.\n**gRPC:** استدعاءات ثنائية سريعة بين الخدمات، بعقد صارم.\n**WebSockets:** اتصال يبقى مفتوحاً ليتمكن الخادم من دفع التحديثات.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A chat app must show new messages the moment they arrive. Which fits best?',
        ar: 'تطبيق دردشة يجب أن يعرض الرسائل الجديدة لحظة وصولها. أيها الأنسب؟',
      },
      options: [
        { en: 'WebSockets, so the server pushes each message', ar: 'WebSockets، ليدفع الخادم كل رسالة' },
        { en: 'REST, with the app asking every 30 seconds', ar: 'REST، مع سؤال التطبيق كل 30 ثانية' },
        { en: 'gRPC, called once when the app starts up', ar: 'gRPC، يُستدعى مرة واحدة عند بدء التطبيق' },
      ],
      answer: 0,
      hint: { en: 'Who should speak first when a message arrives?', ar: 'من يجب أن يبدأ الكلام عندما تصل رسالة؟' },
      explain: {
        en: 'Polling every 30 seconds is slow and wastes requests. A WebSocket stays open so the server can push at once. Server-Sent Events also work when only the server needs to push.',
        ar: 'السؤال كل 30 ثانية بطيء ويهدر الطلبات. أما WebSocket فيبقى مفتوحاً ليدفع الخادم فوراً. وتصلح Server-Sent Events أيضاً عندما يحتاج الخادم وحده إلى الدفع.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'The browser sends `If-None-Match: "v42"` and the data has not changed since version 42. What should the server answer?',
        ar: 'يرسل المتصفح `If-None-Match: "v42"` والبيانات لم تتغير منذ النسخة 42. بماذا يجيب الخادم؟',
      },
      options: [
        { en: '304 Not Modified, with no body', ar: '304 Not Modified، بلا محتوى' },
        { en: '200 OK, with the full data again', ar: '200 OK، مع البيانات كاملة مجدداً' },
        { en: '412 Precondition Failed, with an error', ar: '412 Precondition Failed، مع رسالة خطأ' },
      ],
      answer: 0,
      hint: { en: 'The browser already has the data. What saves the most bytes?', ar: 'المتصفح لديه البيانات أصلاً. ما الذي يوفّر أكثر؟' },
      explain: {
        en: 'An ETag is a version label. When it still matches, 304 tells the browser to reuse its copy, so nothing is sent again. It is the cheapest response an API can give.',
        ar: 'ETag هو وسم للنسخة. وعندما يطابق، يخبر 304 المتصفح بإعادة استخدام نسخته، فلا يُرسل شيء مجدداً. إنه أرخص رد يمكن أن تعطيه الواجهة.',
      },
    },
    {
      kind: 'code',
      text: {
        en: 'Build a sliding-window rate limiter. `allow(history, now, limit, windowMs)` gets the times of earlier accepted requests and returns `true` if fewer than `limit` of them fall inside the last `windowMs` milliseconds.',
        ar: 'ابنِ محدّد معدل بنافذة منزلقة. تستقبل `allow(history, now, limit, windowMs)` أوقات الطلبات المقبولة سابقاً، وتعيد `true` إن كان عدد ما يقع منها داخل آخر `windowMs` ملّي ثانية أقل من `limit`.',
      },
      starter: 'function allow(history, now, limit, windowMs) {\n  return history.length < limit;\n}\n',
      solution:
        'function allow(history, now, limit, windowMs) {\n  const recent = history.filter((time) => now - time < windowMs);\n  return recent.length < limit;\n}\n',
      tests: [
        { call: 'allow([0, 100, 200], 300, 3, 1000)', expect: false },
        { call: 'allow([0, 100, 200], 1150, 3, 1000)', expect: true },
        { call: 'allow([], 0, 1, 1000)', expect: true },
      ],
      hint: {
        en: 'Keep only the times where `now - time < windowMs`, then compare how many are left with `limit`.',
        ar: 'أبقِ فقط الأوقات التي يتحقق فيها `now - time < windowMs`، ثم قارن عددها بـ `limit`.',
      },
      explain: {
        en: 'When `allow` returns false the API answers **429 Too Many Requests**, ideally with a `Retry-After` header. Old requests slide out of the window, so the client can try again soon.',
        ar: 'عندما تعيد `allow` القيمة false تجيب الواجهة بـ **429 Too Many Requests**، ويفضّل مع ترويسة `Retry-After`. والطلبات القديمة تنزلق خارج النافذة، فيستطيع العميل المحاولة قريباً.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A mobile screen needs a user\'s name and their last three orders, and the REST version takes four requests. What does GraphQL change?',
        ar: 'شاشة جوال تحتاج اسم المستخدم وآخر ثلاثة طلبات له، ونسخة REST تحتاج أربعة طلبات. ما الذي يغيّره GraphQL؟',
      },
      options: [
        { en: 'One request that names exactly the fields needed', ar: 'طلب واحد يسمّي الحقول المطلوبة بالضبط' },
        { en: 'The data is always cached on the phone for free', ar: 'البيانات تُخزَّن دائماً على الهاتف مجاناً' },
        { en: 'The server no longer needs a database at all', ar: 'لم يعد الخادم يحتاج قاعدة بيانات إطلاقاً' },
      ],
      answer: 0,
      hint: { en: 'GraphQL fixes over-fetching and too many round trips.', ar: 'GraphQL يعالج جلب بيانات زائدة وكثرة الطلبات.' },
      explain: {
        en: 'The client describes the shape it wants and gets it in one response. The trade-off: HTTP caching is harder, and the server must guard against very expensive queries.',
        ar: 'يصف العميل الشكل الذي يريده فيحصل عليه في رد واحد. والمقابل: التخزين المؤقت عبر HTTP أصعب، ويجب أن يحمي الخادم نفسه من الاستعلامات المكلفة جداً.',
      },
    },
  ],
};

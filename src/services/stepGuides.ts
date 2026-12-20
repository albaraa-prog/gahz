/**
 * Study guide for each roadmap step: what to learn and in what order, a
 * hands-on task to try, and free videos in Arabic and English. The roadmap
 * shows it as "1. Learn" and "2. Practice", before the step's quiz.
 *
 * Rules for this list:
 *   - Videos are free YouTube videos. `id` is the video id (the `v=` value of
 *     the watch URL). Open the video before adding it, and copy its title and
 *     channel as YouTube shows them.
 *   - Every step has at least one English and, where a good one exists, one
 *     Arabic video. `npm test` checks the entries.
 *   - Guide text is short and in both languages. Supports **bold** and `code`.
 *
 * TypeScript reports a step that has no guide.
 */

import type { Localized } from '../lessons/types';
import type { StepId } from './roadmap';

export type VideoLanguage = 'en' | 'ar';

export interface Video {
  /** YouTube video id. */
  id: string;
  title: string;
  channel: string;
  lang: VideoLanguage;
  /** Length as YouTube shows it, for example "1:02:06". Left out when it could not be checked. */
  length?: string;
}

export interface StepGuide {
  /** What to learn, in order. */
  learn: readonly Localized[];
  /** A hands-on task to do before the quiz. */
  practice: Localized;
  videos: readonly Video[];
}

type Pair = readonly [en: string, ar: string];

const loc = ([en, ar]: Pair): Localized => ({ en, ar });

const guide = (learn: readonly Pair[], practice: Pair, videos: readonly Video[]): StepGuide => ({
  learn: learn.map(loc),
  practice: loc(practice),
  videos,
});

const en = (id: string, title: string, channel: string, length?: string): Video => ({ id, title, channel, lang: 'en', ...(length ? { length } : {}) });
const ar = (id: string, title: string, channel: string, length?: string): Video => ({ id, title, channel, lang: 'ar', ...(length ? { length } : {}) });

export function videoUrl(video: Video): string {
  return `https://www.youtube.com/watch?v=${video.id}`;
}

export const STEP_GUIDES: Record<StepId, StepGuide> = {
  basics: guide(
    [
      ['Variables and types: store a number, a string and a true/false value.', 'المتغيرات والأنواع: خزّن رقماً ونصاً وقيمة صح/خطأ.'],
      ['Operators: arithmetic, comparison (`==`, `<`) and logic (`and`, `or`).', 'العوامل: الحسابية والمقارنة (`==` و `<`) والمنطقية (`and` و `or`).'],
      ['Conditions with `if` / `else`, then loops with `for` and `while`.', 'الشروط باستخدام `if` / `else`، ثم الحلقات باستخدام `for` و `while`.'],
      ['Arrays (lists): add, read and loop over items.', 'المصفوفات (القوائم): أضف العناصر واقرأها وكرّر عليها.'],
      ['Functions: give a name to a piece of code and pass it inputs.', 'الدوال: أعطِ اسماً لجزء من الكود ومرّر له مدخلات.'],
    ],
    [
      'Write a program that prints the numbers 1 to 20, but prints **Fizz** for multiples of 3, **Buzz** for multiples of 5 and **FizzBuzz** for both.',
      'اكتب برنامجاً يطبع الأرقام من 1 إلى 20، لكنه يطبع **Fizz** لمضاعفات 3 و **Buzz** لمضاعفات 5 و **FizzBuzz** لمضاعفاتهما معاً.',
    ],
    [
      en('zOjov-2OZ0E', 'Introduction to Programming and Computer Science - Full Course', 'freeCodeCamp.org', '1:59:09'),
      ar('06h470AiBZ4', 'كورس مقدمة عن أساسيات البرمجة للمبتدئين || محو الأمية البرمجية', 'غريب الشيخ || Ghareeb Elshaikh', '2:12:34'),
    ],
  ),
  fundamentals: guide(
    [
      ['Big O: count how the work grows when the input doubles.', 'Big O: احسب كيف يزداد العمل عندما يتضاعف حجم المدخلات.'],
      ['Recursion: a base case and a smaller call. Trace factorial by hand.', 'الاستدعاء الذاتي: حالة توقف واستدعاء أصغر. تتبّع حساب المضروب بيدك.'],
      ['Hash tables: why lookup by key is O(1) on average.', 'جداول التجزئة: لماذا يكون البحث بالمفتاح O(1) في المتوسط.'],
      ['Graphs: nodes and edges, then breadth-first and depth-first search.', 'المخططات: العُقد والحواف، ثم البحث بالعرض وبالعمق.'],
      ['OOP and SOLID: classes, objects, and the five SOLID rules in one line each.', 'OOP و SOLID: الأصناف والكائنات، وقواعد SOLID الخمس في سطر لكل منها.'],
    ],
    [
      'Write a function that counts how many times each word appears in a sentence using a dictionary (hash table). Then say its Big O.',
      'اكتب دالة تعدّ مرات ظهور كل كلمة في جملة باستخدام قاموس (جدول تجزئة). ثم حدّد تعقيدها Big O.',
    ],
    [
      en('UuIEbpQms8o', 'CS50x - Lecture 0 - Scratch', 'CS50', '2:00:53'),
      ar('baLMODtYFog', 'كورس [week0 - 1] cs50 بالعربي | ما هي علوم الحاسوب', 'Abdelrahman Gamal', '13:59'),
    ],
  ),
  dsa: guide(
    [
      ['Arrays and strings, then two pointers and sliding window.', 'المصفوفات والنصوص، ثم أسلوب المؤشرين والنافذة المنزلقة.'],
      ['Stacks and queues: when last-in-first-out beats first-in-first-out.', 'المكدس والطابور: متى يكون "آخر داخل أول خارج" أفضل من "أول داخل أول خارج".'],
      ['Linked lists, then binary trees and binary search trees.', 'القوائم المترابطة، ثم الأشجار الثنائية وأشجار البحث الثنائية.'],
      ['Sorting and binary search, with the Big O of each.', 'الترتيب والبحث الثنائي، مع تعقيد Big O لكل منهما.'],
      ['Solve one easy problem a day and explain your solution out loud.', 'حلّ مسألة سهلة كل يوم واشرح حلك بصوت مسموع.'],
    ],
    [
      'Use a stack to check if brackets are balanced: `([]{})` is valid, `([)]` is not. Test it on five inputs of your own.',
      'استخدم مكدساً لتتحقق من توازن الأقواس: `([]{})` صحيحة و `([)]` غير صحيحة. اختبرها على خمسة مدخلات من عندك.',
    ],
    [
      en('8hly31xKli0', 'Algorithms and Data Structures Tutorial - Full Course for Beginners', 'freeCodeCamp.org', '5:22:09'),
      ar('Ndc67sUKMsg', 'هياكل البيانات للمبتدئين', 'Ali Shahin', '15:41'),
    ],
  ),
  logic: guide(
    [
      ['Number sequences: look at the differences, then the ratios.', 'المتتاليات العددية: انظر إلى الفروق أولاً، ثم إلى النسب.'],
      ['Statements and conclusions: what must be true, not what might be.', 'المقدمات والاستنتاجات: ما يجب أن يكون صحيحاً، لا ما قد يكون.'],
      ['Puzzles: draw a table or a diagram before you guess.', 'الألغاز: ارسم جدولاً أو مخططاً قبل أن تخمّن.'],
      ['Time yourself: about one minute per question, skip and come back.', 'وقّت نفسك: دقيقة تقريباً لكل سؤال، تجاوز السؤال الصعب وعُد إليه.'],
    ],
    [
      'Find the next number in 2, 6, 12, 20, 30, … and write the rule in one sentence. Then make up a sequence of your own and ask a friend.',
      'جد العدد التالي في 2، 6، 12، 20، 30، … واكتب القاعدة في جملة واحدة. ثم اصنع متتالية خاصة بك واطلب من صديق حلّها.',
    ],
    [
      en('C2P4CMYEicM', 'How to pass the Logical Reasoning test FIRST TIME: with Questions, Answers and Tips!', 'Graduate Scheme Success', '4:05'),
      ar('TEwBkE4bmcM', 'اختبار التفكير المنطقي Logical Reasoning Assesment Test', 'Ghada Edu', '13:04'),
    ],
  ),
  systems: guide(
    [
      ['How an operating system runs programs: processes, threads and scheduling.', 'كيف يشغّل نظام التشغيل البرامج: العمليات والخيوط والجدولة.'],
      ['Concurrency: race conditions, locks and deadlocks.', 'التزامن: حالات السباق والأقفال والجمود (deadlock).'],
      ['Memory: stack, heap, virtual memory and caching.', 'الذاكرة: المكدس والكومة والذاكرة الافتراضية والتخزين المؤقت.'],
      ['Shortest paths (Dijkstra) and amortized cost (why a dynamic array grows by doubling).', 'أقصر المسارات (Dijkstra) والتكلفة المطفأة (لماذا تتضاعف المصفوفة الديناميكية).'],
    ],
    [
      'Start two threads that each add 1 to a shared counter 100,000 times. Run it without a lock, then with one, and compare the totals.',
      'شغّل خيطين يضيف كل منهما 1 إلى عدّاد مشترك 100,000 مرة. شغّله من دون قفل ثم بقفل، وقارن النتيجتين.',
    ],
    [
      en('26QPDBe-NB8', 'Operating Systems: Crash Course Computer Science #18', 'CrashCourse', '13:36'),
      ar('NzyuxPtrRRM', '01–Operating Systems | Ch1-1 | Introduction | نظم التشغيل | مقدمة + أهداف الكورس', 'Dr. Ahmed Hagag', '25:57'),
    ],
  ),
  javascript: guide(
    [
      ['`let`, `const` and types, then functions and arrow functions.', '`let` و `const` والأنواع، ثم الدوال والدوال السهمية.'],
      ['Arrays and objects: `map`, `filter`, `reduce` and destructuring.', 'المصفوفات والكائنات: `map` و `filter` و `reduce` والتفكيك.'],
      ['Scope and closures, then how `this` is decided.', 'النطاق والإغلاق (closures)، ثم كيف تُحدَّد قيمة `this`.'],
      ['The DOM: select an element, listen for a click, change the page.', 'DOM: اختر عنصراً واستمع للنقر وغيّر الصفحة.'],
      ['Async code: promises, `async` / `await` and the event loop.', 'الكود غير المتزامن: الوعود و `async` / `await` وحلقة الأحداث.'],
    ],
    [
      'Build a to-do list page: an input, an Add button, and a list where clicking an item marks it done. Save the list in `localStorage`.',
      'ابنِ صفحة قائمة مهام: حقل إدخال وزر إضافة وقائمة، والنقر على عنصر يعلّمه كمنجز. احفظ القائمة في `localStorage`.',
    ],
    [
      en('PkZNo7MFNFg', 'Learn JavaScript - Full Course for Beginners', 'freeCodeCamp.org', '3:26:43'),
      ar('gIGGhFlGgLI', '[Arabic] Learn JavaScript In One Video - Part One', 'Elzero Web School', '10:10:57'),
    ],
  ),
  frontend: guide(
    [
      ['Semantic HTML: headings, lists, forms, and labels for accessibility.', 'HTML الدلالي: العناوين والقوائم والنماذج، والتسميات (labels) لإتاحة الوصول.'],
      ['CSS: the box model, specificity, then Flexbox and Grid.', 'CSS: نموذج الصندوق والأولوية (specificity)، ثم Flexbox و Grid.'],
      ['Responsive design: media queries and mobile-first layouts.', 'التصميم المتجاوب: استعلامات الوسائط والتصميم للجوال أولاً.'],
      ['React: components, props, `useState` and `useEffect`.', 'React: المكوّنات و props و `useState` و `useEffect`.'],
    ],
    [
      'Build a profile card with HTML and CSS that stacks on a phone and sits side by side on a laptop. Then rebuild it as a React component that takes the name as a prop.',
      'ابنِ بطاقة تعريف بـ HTML و CSS تكون عناصرها فوق بعض على الجوال وبجانب بعض على الحاسوب. ثم أعد بناءها كمكوّن React يستقبل الاسم كـ prop.',
    ],
    [
      en('SqcY0GlETPk', 'React Tutorial for Beginners', 'Programming with Mosh', '1:20:04'),
      ar('Pwatx1n1Ws0', 'كورس شرح اساسيات بناء صفحات الويب - ابدأ من الصفر - HTML & CSS in 90 Mins From Scratch (Arabic)', 'Yehia Tech يحيى تك', '1:24:03'),
    ],
  ),
  fullstack: guide(
    [
      ['How a page loads: URL, DNS, HTTP request, HTML, then CSS and JavaScript.', 'كيف تُحمَّل الصفحة: الرابط ثم DNS ثم طلب HTTP ثم HTML ثم CSS و JavaScript.'],
      ['Cookies, localStorage and sessions: what to keep where.', 'ملفات تعريف الارتباط و localStorage والجلسات: ماذا تحفظ وأين.'],
      ['A small server with Node.js and Express that returns JSON.', 'خادم صغير بـ Node.js و Express يعيد بيانات JSON.'],
      ['Rendering: server-side, client-side and static pages.', 'طرق العرض: على الخادم، وفي المتصفح، والصفحات الثابتة.'],
      ['Web security basics: XSS, CSRF and HTTPS.', 'أساسيات أمن الويب: XSS و CSRF و HTTPS.'],
    ],
    [
      'Make a notes app: an Express server with `GET /notes` and `POST /notes`, and a page that lists and adds notes with `fetch`.',
      'اصنع تطبيق ملاحظات: خادم Express فيه `GET /notes` و `POST /notes`، وصفحة تعرض الملاحظات وتضيفها باستخدام `fetch`.',
    ],
    [
      en('nu_pCVPKzTk', 'Full Stack Web Development for Beginners (Full Course on HTML, CSS, JavaScript, Node.js, MongoDB)', 'freeCodeCamp.org', '7:29:12'),
      ar('zW9FN36It9A', 'مراحل تعلم برمجة الويب ٢٠٢٤', 'Ali Shahin', '17:11'),
    ],
  ),
  backend_language: guide(
    [
      ['Pick one language (Java, C#, PHP or Python) and learn its syntax and types.', 'اختر لغة واحدة (Java أو C# أو PHP أو Python) وتعلّم صياغتها وأنواعها.'],
      ['Collections: lists, maps and sets, and when to use each.', 'المجموعات: القوائم والخرائط والمجموعات، ومتى تستخدم كلاً منها.'],
      ['Classes, interfaces and exceptions.', 'الأصناف والواجهات والاستثناءات.'],
      ['Under the hood: value vs reference, garbage collection, string immutability.', 'ما تحت الغطاء: القيمة مقابل المرجع، وجمع المهملات، وثبات النصوص.'],
      ['Read and write a file, then call an HTTP API.', 'اقرأ ملفاً واكتب فيه، ثم استدعِ واجهة HTTP.'],
    ],
    [
      'In your chosen language, read a CSV file of students and grades, then print each student\'s average and the top student.',
      'باللغة التي اخترتها، اقرأ ملف CSV فيه طلاب ودرجات، ثم اطبع متوسط كل طالب واسم الطالب الأول.',
    ],
    [
      en('eIrMbAQSU34', 'Java Full Course for Beginners', 'Programming with Mosh', '2:30:48'),
      ar('mvZHDpCHphk', "Learn Python in Arabic #001 - Introduction And What's Python", 'Elzero Web School', '11:54'),
    ],
  ),
  backend_frameworks: guide(
    [
      ['Pick one framework: Spring Boot (Java), ASP.NET Core (C#) or Laravel (PHP).', 'اختر إطار عمل واحداً: Spring Boot (Java) أو ASP.NET Core (C#) أو Laravel (PHP).'],
      ['Routing and controllers: map a URL to a function.', 'التوجيه والمتحكمات: اربط رابطاً بدالة.'],
      ['Dependency injection: let the framework create your services.', 'حقن الاعتماديات: دع الإطار ينشئ خدماتك.'],
      ['Data access: an ORM model, a migration and a repository.', 'الوصول إلى البيانات: نموذج ORM وملف ترحيل (migration) ومستودع.'],
      ['Validation, error handling and authentication.', 'التحقق من المدخلات ومعالجة الأخطاء والمصادقة.'],
    ],
    [
      'Build a small books API with your framework: list, add, edit and delete books stored in a database, and return 404 for a missing book.',
      'ابنِ واجهة برمجية صغيرة للكتب بالإطار الذي اخترته: عرض وإضافة وتعديل وحذف كتب محفوظة في قاعدة بيانات، وأعِد 404 لكتاب غير موجود.',
    ],
    [
      en('gJrjgg1KVL4', 'Spring Boot Tutorial for Beginners [2025]', 'Programming with Mosh', '1:11:22'),
      ar('v6Vtn84gvzU', 'كورس لارافل - PHP Laravel | قواعد البيانات | migrations | auth token | request response | API', 'أكاديمية ترميز', '3:59:00'),
    ],
  ),
  sql: guide(
    [
      ['`SELECT`, `WHERE`, `ORDER BY` and `LIMIT` on one table.', '`SELECT` و `WHERE` و `ORDER BY` و `LIMIT` على جدول واحد.'],
      ['`GROUP BY` with `COUNT`, `SUM` and `HAVING`.', '`GROUP BY` مع `COUNT` و `SUM` و `HAVING`.'],
      ['Joins: inner, left, and what happens to rows with no match.', 'الربط (Joins): الداخلي واليساري، وماذا يحدث للصفوف التي لا تطابق.'],
      ['Window functions: `ROW_NUMBER`, `RANK` and running totals.', 'دوال النوافذ: `ROW_NUMBER` و `RANK` والمجاميع التراكمية.'],
      ['Indexes, transactions (ACID) and reading a query plan.', 'الفهارس والمعاملات (ACID) وقراءة خطة تنفيذ الاستعلام.'],
    ],
    [
      'Create two tables, `customers` and `orders`, add ten rows, then write queries for: each customer\'s total spend, customers with no orders, and each customer\'s latest order.',
      'أنشئ جدولين `customers` و `orders` وأضف عشرة صفوف، ثم اكتب استعلامات لـ: مجموع إنفاق كل عميل، والعملاء بلا طلبات، وآخر طلب لكل عميل.',
    ],
    [
      en('HXV3zeQKqGY', 'SQL Tutorial - Full Database Course for Beginners', 'freeCodeCamp.org', '4:20:39'),
      ar('N-WPYk417yE', 'تعلم أساسيات SQL | كورس كامل + مشروع عملي', 'كورسات في البرمجة - Korsat X Parmaga', '1:36:05'),
    ],
  ),
  plsql: guide(
    [
      ['The PL/SQL block: `DECLARE`, `BEGIN`, `EXCEPTION`, `END`.', 'كتلة PL/SQL: `DECLARE` و `BEGIN` و `EXCEPTION` و `END`.'],
      ['Variables, `%TYPE` and `%ROWTYPE`.', 'المتغيرات و `%TYPE` و `%ROWTYPE`.'],
      ['Cursors: implicit, explicit and cursor `FOR` loops.', 'المؤشرات (Cursors): الضمنية والصريحة وحلقات `FOR`.'],
      ['Procedures, functions and packages.', 'الإجراءات والدوال والحزم (packages).'],
      ['Triggers and built-ins such as `NVL`, `DECODE` and `TO_CHAR`.', 'المشغّلات (Triggers) والدوال الجاهزة مثل `NVL` و `DECODE` و `TO_CHAR`.'],
    ],
    [
      'On Oracle Live SQL (free), write a procedure that gives every employee in a department a raise and logs each change to an audit table.',
      'على Oracle Live SQL (مجاني)، اكتب إجراءً يرفع رواتب موظفي قسم معيّن ويسجّل كل تغيير في جدول تدقيق.',
    ],
    [
      en('iY0akm4ejAY', 'PL/SQL Tutorial for Beginners', 'uzit', '1:51:05'),
      ar('0_5QlSuEoow', '01- Oracle PL/SQL Arabic Course – Introduction مقدمة فى شرح PL/SQL', 'Ask Gad', '15:23'),
    ],
  ),
  rest: guide(
    [
      ['HTTP methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) and status codes.', 'أفعال HTTP (`GET` و `POST` و `PUT` و `PATCH` و `DELETE`) ورموز الحالة.'],
      ['REST rules: resources in URLs, statelessness, safe and idempotent methods.', 'قواعد REST: الموارد في الروابط، وعدم حفظ الحالة، والأفعال الآمنة وغير المتكررة الأثر.'],
      ['Headers, JSON bodies and CORS.', 'الترويسات وأجسام JSON و CORS.'],
      ['SOAP and WSDL: what they are and where you still meet them.', 'SOAP و WSDL: ما هما وأين ما زلت تقابلهما.'],
    ],
    [
      'Call a free public API (for example `https://jsonplaceholder.typicode.com/posts`) with `curl` or Postman: list posts, create one, and note the status code of each call.',
      'استدعِ واجهة عامة مجانية (مثل `https://jsonplaceholder.typicode.com/posts`) باستخدام `curl` أو Postman: اعرض المنشورات وأنشئ واحداً، ودوّن رمز الحالة لكل طلب.',
    ],
    [
      en('lsMQRaeKNDk', 'What is a REST API?', 'IBM Technology', '9:12'),
      ar('WiwR0Cgzuww', 'REST API شرح + REST API و API الفرق بين', 'SamerPro', '5:47'),
    ],
  ),
  apis: guide(
    [
      ['REST, GraphQL, gRPC and WebSockets: what each is good at.', 'REST و GraphQL و gRPC و WebSockets: فيمَ يتفوّق كل منها.'],
      ['Caching with `ETag` and `Cache-Control`.', 'التخزين المؤقت باستخدام `ETag` و `Cache-Control`.'],
      ['Rate limiting, pagination and file uploads.', 'تحديد معدل الطلبات والتقسيم إلى صفحات ورفع الملفات.'],
      ['Webhooks and real-time updates.', 'Webhooks والتحديثات الفورية.'],
    ],
    [
      'Write a script that pages through a public API 10 items at a time, waits when it gets HTTP 429, and saves the results to a JSON file.',
      'اكتب سكربتاً يمرّ على واجهة عامة 10 عناصر في كل مرة، وينتظر عندما يتلقى HTTP 429، ويحفظ النتائج في ملف JSON.',
    ],
    [
      en('PTfZcN20fro', 'GraphQL vs REST: Which is Better for APIs?', 'IBM Technology', '7:31'),
      ar('rq7DvjN1Gco', 'ما هو الـ API و ما فائدته في البرمجة؟ و كيف يعمل؟', 'أكاديمية ترميز', '5:27'),
    ],
  ),
  networking: guide(
    [
      ['The OSI and TCP/IP models, layer by layer.', 'نموذجا OSI و TCP/IP، طبقة بطبقة.'],
      ['TCP vs UDP: the handshake, reliability and when speed wins.', 'TCP مقابل UDP: المصافحة والموثوقية ومتى تكون السرعة أهم.'],
      ['TLS and HTTPS: certificates and encryption in transit.', 'TLS و HTTPS: الشهادات والتشفير أثناء النقل.'],
      ['NAT, proxies, load balancers and firewalls.', 'NAT والوكلاء وموزعات الحمل والجدران النارية.'],
    ],
    [
      'Run `ping`, `tracert` (or `traceroute`) and `nslookup` on a website. Write down its IP address, how many hops it took, and which layer each tool works at.',
      'شغّل `ping` و `tracert` (أو `traceroute`) و `nslookup` على موقع. دوّن عنوان IP الخاص به وعدد القفزات، وفي أي طبقة يعمل كل أمر.',
    ],
    [
      en('IPvYjXCsTg8', 'Computer Networking Full Course - OSI Model Deep Dive with Real Life Examples', 'Kunal Kushwaha', '4:06:56'),
      ar('ctojbQH5apc', 'فهم الشبكات من الصفر — أسهل شرح ممكن', 'Ali Shahin', '15:01'),
    ],
  ),
  networking_fundamentals: guide(
    [
      ['IP addresses and subnet masks: what `/24` means.', 'عناوين IP وأقنعة الشبكة الفرعية: ماذا تعني `/24`.'],
      ['Subnetting: split a network and count its hosts.', 'تقسيم الشبكات: قسّم شبكة واحسب عدد الأجهزة فيها.'],
      ['DHCP and DNS: how a device gets an address and finds a name.', 'DHCP و DNS: كيف يحصل الجهاز على عنوان وكيف يجد الاسم.'],
      ['Switches, routers and VLANs.', 'المبدّلات والموجّهات والشبكات الافتراضية VLAN.'],
    ],
    [
      'Run `ipconfig` (Windows) or `ip addr` (Linux/Mac). Find your IP, subnet mask and gateway, then work out how many devices your subnet can hold.',
      'شغّل `ipconfig` (ويندوز) أو `ip addr` (لينكس/ماك). جد عنوان IP وقناع الشبكة والبوابة، ثم احسب كم جهازاً تتسع له شبكتك الفرعية.',
    ],
    [
      en('CRdL1PcherM', 'what is TCP/IP and OSI? // FREE CCNA // EP 3', 'NetworkChuck', '12:04'),
      ar('61kRxdZ5p-o', 'شرح ال OSI Model وال 7 مراحل شرح مبسط بالعربي في 20 دقيقة فقط', 'IT Dose', '20:11'),
    ],
  ),
  flutter_basics: guide(
    [
      ['Install Flutter and run the counter app on an emulator or in the browser.', 'ثبّت Flutter وشغّل تطبيق العدّاد على محاكٍ أو في المتصفح.'],
      ['Stateless vs stateful widgets, and `setState`.', 'الودجات عديمة الحالة وذات الحالة، و `setState`.'],
      ['Layout: `Row`, `Column`, `Expanded`, `Padding` and `ListView`.', 'التخطيط: `Row` و `Column` و `Expanded` و `Padding` و `ListView`.'],
      ['Async Dart: `Future`, `async` / `await` and `FutureBuilder`.', 'Dart غير المتزامن: `Future` و `async` / `await` و `FutureBuilder`.'],
    ],
    [
      'Build a tip calculator: a field for the bill, buttons for 10%, 15% and 20%, and the total shown as you tap. Try it on DartPad if you have no emulator.',
      'ابنِ حاسبة إكرامية: حقل للفاتورة وأزرار 10% و 15% و 20%، ويظهر المجموع عند النقر. جرّبها على DartPad إن لم يكن لديك محاكٍ.',
    ],
    [
      en('1xipg02Wu8s', 'Flutter Basic Training - 12 Minute Bootcamp', 'Fireship', '12:09'),
      ar('D1Go5WAw6Z0', 'كورس fluuter كامل|| من الصفر الى انشاء تطبيق كامل فى فيديو واحد', 'adham saber', '4:46:30'),
    ],
  ),
  flutter_core: guide(
    [
      ['Dart 3: null safety, records and pattern matching with `switch`.', 'Dart 3: الأمان من القيم الفارغة والسجلات (records) ومطابقة الأنماط بـ `switch`.'],
      ['Streams: `StreamController`, `listen` and `StreamBuilder`.', 'التدفقات: `StreamController` و `listen` و `StreamBuilder`.'],
      ['Keys and the element tree: why lists sometimes lose their state.', 'المفاتيح وشجرة العناصر: لماذا تفقد القوائم حالتها أحياناً.'],
      ['How Flutter renders: build, layout and paint.', 'كيف يرسم Flutter: البناء ثم التخطيط ثم الرسم.'],
    ],
    [
      'Make a countdown timer using a `Stream` that emits every second, show it with `StreamBuilder`, and add Pause and Reset buttons.',
      'اصنع مؤقتاً تنازلياً باستخدام `Stream` يُصدر قيمة كل ثانية، واعرضه بـ `StreamBuilder`، وأضف زرّي إيقاف وإعادة ضبط.',
    ],
    [
      en('Ej_Pcr4uC2Q', 'Dart Programming Tutorial - Full Course', 'freeCodeCamp.org', '1:41:53'),
      ar('g4BqS4E2sXI', 'كورس Dart | ١٢٠ دقيقة', 'اتعلم ببساطة', '2:06:57'),
    ],
  ),
  flutter_architecture: guide(
    [
      ['Clean architecture layers: presentation, domain and data.', 'طبقات المعمارية النظيفة: العرض والمجال والبيانات.'],
      ['Use cases and repositories: keep business rules out of widgets.', 'حالات الاستخدام والمستودعات: أبعد قواعد العمل عن الودجات.'],
      ['State management with Provider and `ChangeNotifier`.', 'إدارة الحالة باستخدام Provider و `ChangeNotifier`.'],
      ['Unit tests for use cases and widget tests for screens.', 'اختبارات الوحدة لحالات الاستخدام، واختبارات الودجات للشاشات.'],
    ],
    [
      'Refactor a to-do app into three folders (`presentation`, `domain`, `data`), move the list into a `ChangeNotifier`, and write one unit test for "add task".',
      'أعد هيكلة تطبيق مهام إلى ثلاثة مجلدات (`presentation` و `domain` و `data`)، وانقل القائمة إلى `ChangeNotifier`، واكتب اختبار وحدة واحداً لـ "إضافة مهمة".',
    ],
    [
      en('7V_P6dovixg', "Flutter Clean Architecture - Learn By A Project | Full Beginner's Tutorial", 'Dev Branch', '40:53'),
      ar('o1e5LKnh4aw', 'اقوي كورس Clean architecture in flutter بالعربي | Happy Tech', 'Happy Tech', '1:09:14'),
    ],
  ),
  flutter_performance: guide(
    [
      ['Find jank with Flutter DevTools: the performance view and rebuild counts.', 'اكتشف التقطّع باستخدام Flutter DevTools: عرض الأداء وعدد مرات إعادة البناء.'],
      ['`const` widgets, `ListView.builder` and image caching.', 'الودجات `const` و `ListView.builder` والتخزين المؤقت للصور.'],
      ['Local storage: `shared_preferences`, secure storage and a local database.', 'التخزين المحلي: `shared_preferences` والتخزين الآمن وقاعدة بيانات محلية.'],
      ['Flavors (dev / prod) and platform channels to call native code.', 'النكهات (dev / prod) وقنوات المنصة لاستدعاء الكود الأصلي.'],
    ],
    [
      'Show a list of 1,000 network images. Profile it in DevTools, then switch to `ListView.builder` and a cached image widget, and compare frame times.',
      'اعرض قائمة من 1,000 صورة من الإنترنت. حلّل أداءها في DevTools، ثم انتقل إلى `ListView.builder` وودجت صور بتخزين مؤقت، وقارن زمن الإطارات.',
    ],
    [
      en('PKGguGUwSYE', 'Flutter performance tips - Flutter in Focus', 'Flutter', '4:30'),
      ar('PJfKtk2k9bg', 'حسن من اداء تطبيقك بخطوه واحده || Improve Performance in Flutter', 'ثروت سامي | Tharwat Samy', '13:01'),
    ],
  ),
  fintech_security: guide(
    [
      ['The OWASP Mobile Top 10: the risks every banking app must cover.', 'قائمة OWASP Mobile Top 10: المخاطر التي يجب أن يعالجها كل تطبيق بنكي.'],
      ['Secure storage, certificate pinning and biometrics.', 'التخزين الآمن وتثبيت الشهادات (pinning) والبصمة.'],
      ['Payments: idempotency keys, so a retry never charges twice.', 'المدفوعات: مفاتيح منع التكرار (idempotency) حتى لا تخصم إعادة المحاولة مرتين.'],
      ['QR payments and OTP flows: what to check on the server.', 'الدفع بـ QR وخطوات OTP: ما الذي يجب التحقق منه على الخادم.'],
    ],
    [
      'Draw the steps of a "send money" request from tap to bank, and mark where you would add pinning, an idempotency key and an OTP check.',
      'ارسم خطوات طلب "تحويل مال" من النقر حتى البنك، وحدّد أين تضيف تثبيت الشهادة ومفتاح منع التكرار والتحقق بـ OTP.',
    ],
    [
      en('DG9IySbCBRc', 'What Is The OWASP Mobile Top 10?', 'UnderSecured', '21:02'),
      ar('bX54s-ulg8I', 'شرح OWASP Top 10 كامل – 31 Slide بوضوح وبطريقة مبسّطة | أقوى شرح للثغرات الأمنية', 'TechnoWizard', '9:56'),
    ],
  ),
  enterprise_backend: guide(
    [
      ['PostgreSQL and Oracle: schemas, data types and constraints.', 'PostgreSQL و Oracle: المخططات وأنواع البيانات والقيود.'],
      ['Transactions, isolation levels and locking under heavy load.', 'المعاملات ومستويات العزل والأقفال تحت الضغط العالي.'],
      ['ERP integration: batch files, APIs and message queues.', 'التكامل مع ERP: الملفات الدفعية والواجهات البرمجية وطوابير الرسائل.'],
      ['Partitioning, indexes and archiving for large tables.', 'التقسيم والفهارس والأرشفة للجداول الكبيرة.'],
    ],
    [
      'In PostgreSQL, create an `accounts` table and write a transfer as one transaction. Open two sessions and try to transfer from the same account at the same time with `SELECT ... FOR UPDATE`.',
      'في PostgreSQL، أنشئ جدول `accounts` واكتب عملية تحويل كمعاملة واحدة. افتح جلستين وحاول التحويل من الحساب نفسه في الوقت نفسه باستخدام `SELECT ... FOR UPDATE`.',
    ],
    [
      en('qw--VYLpxG4', 'Learn PostgreSQL Tutorial - Full Course for Beginners', 'freeCodeCamp.org', '4:19:34'),
      ar('gc5pXsDPrzs', 'مقدمة إلى PostgreSQL - التنصيب وإنشاء السكيمات وأنواع البيانات', 'Fullstack Yazan', '20:52'),
    ],
  ),
  enterprise_operations: guide(
    [
      ['The incident process: detect, contain, fix, then write a blameless post-mortem.', 'خطوات إدارة الحوادث: الاكتشاف ثم الاحتواء ثم الإصلاح، ثم تقرير ما بعد الحادث دون لوم.'],
      ['Monitoring: logs, metrics, alerts and dashboards.', 'المراقبة: السجلات والمقاييس والتنبيهات ولوحات المتابعة.'],
      ['Security judgment: least privilege, secrets and audit trails.', 'الحكم الأمني: أقل صلاحية ممكنة، والأسرار، وسجلات التدقيق.'],
      ['Resilience: retries, timeouts, circuit breakers and peak days such as salary day.', 'المرونة: إعادة المحاولة والمهلات وقواطع الدائرة وأيام الذروة مثل يوم الرواتب.'],
    ],
    [
      'Write a one-page post-mortem for an imagined outage ("payments failed for 20 minutes on salary day"): timeline, root cause, impact and three follow-up actions.',
      'اكتب تقرير ما بعد الحادث في صفحة واحدة لعطل متخيَّل ("فشلت المدفوعات 20 دقيقة يوم الرواتب"): التسلسل الزمني والسبب الجذري والأثر وثلاثة إجراءات متابعة.',
    ],
    [
      en('aZRhzea_nas', 'Incident Management Process: A Step by Step guide', 'Prabh Nair', '10:33'),
      ar('UTUAAlo0nnM', 'إدارة الحوادث السيبرانية Incident Management بالعربي', 'Ahmed Elhefny - Network & Cybersecurity بالعربي', '8:29'),
    ],
  ),
  enterprise_communication: guide(
    [
      ['Start with the outcome, then the reason, then the detail.', 'ابدأ بالنتيجة، ثم السبب، ثم التفاصيل.'],
      ['Replace jargon with the business effect: time, money, risk.', 'استبدل المصطلحات التقنية بأثرها على العمل: الوقت والمال والمخاطر.'],
      ['Give options with trade-offs and a recommendation.', 'قدّم خيارات مع مزايا وعيوب كل منها، ومعها توصيتك.'],
      ['Status updates and saying "no" or "not yet" politely.', 'تحديثات الحالة، وقول "لا" أو "ليس الآن" بلباقة.'],
    ],
    [
      'Explain to a non-technical manager, in five sentences, why a release must move one week. Then ask a friend who is not a developer if it made sense.',
      'اشرح لمدير غير تقني، في خمس جمل، لماذا يجب تأجيل الإصدار أسبوعاً. ثم اسأل صديقاً ليس مبرمجاً إن كان الشرح واضحاً.',
    ],
    [
      en('lOvEOlCcMBI', 'How to Communicate as a Software Developer', 'Peter Elbaum', '5:25'),
      ar('HJl3sAuk2jk', 'ضروري جداً تتعلم المهارات الناعمة حالاً', 'دروس أونلاين', '14:30'),
    ],
  ),
  ai_fundamentals: guide(
    [
      ['What AI, machine learning and deep learning mean, and how they differ.', 'ما معنى الذكاء الاصطناعي وتعلّم الآلة والتعلّم العميق، وما الفرق بينها.'],
      ['Training data, models and predictions.', 'بيانات التدريب والنماذج والتنبؤات.'],
      ['Supervised, unsupervised and reinforcement learning.', 'التعلّم الموجَّه وغير الموجَّه والتعلّم المعزَّز.'],
      ['Where AI fails: bias, overfitting and missing data.', 'أين يخطئ الذكاء الاصطناعي: التحيّز والإفراط في التخصيص ونقص البيانات.'],
    ],
    [
      'Train an image classifier with Google Teachable Machine (free, no code): teach it two hand signs, then find a case where it gets them wrong and explain why.',
      'درّب مصنّف صور باستخدام Google Teachable Machine (مجاني ومن دون كود): علّمه إشارتين باليد، ثم جد حالة يخطئ فيها واشرح السبب.',
    ],
    [
      en('JPcx9qHzzgk', 'AI for Everyone by Andrew Ng', 'DeepLearningAI', '7:41'),
      ar('0I9qt2YQlvM', 'تعلم الذكاء الاصطناعي و تعلم الالة', 'Ali Shahin', '13:29'),
    ],
  ),
  llms: guide(
    [
      ['Tokens and next-token prediction.', 'الرموز (tokens) والتنبؤ بالرمز التالي.'],
      ['Context windows: what the model can see at once.', 'نافذة السياق: ما يستطيع النموذج رؤيته في وقت واحد.'],
      ['Training, fine-tuning and why models hallucinate.', 'التدريب والضبط الدقيق، ولماذا تختلق النماذج معلومات.'],
      ['What LLMs do well and where you must check them.', 'ما تجيده النماذج اللغوية، وأين يجب أن تتحقق منها.'],
    ],
    [
      'Ask an AI chat a question with a known answer from a niche topic you know well. Mark what it got right and wrong, then ask it again with the source text pasted in.',
      'اسأل محادثة ذكاء اصطناعي سؤالاً تعرف جوابه من موضوع متخصص تعرفه جيداً. حدّد ما أصاب فيه وما أخطأ، ثم اسأله مجدداً بعد لصق النص المصدر.',
    ],
    [
      en('zjkBMFhNj_g', '[1hr Talk] Intro to Large Language Models', 'Andrej Karpathy', '59:48'),
      ar('Q0JT8PKJwcA', 'Large Language Models (LLMs) | شرح عربي', 'Ahmad Alseirafi', '3:08'),
    ],
  ),
  prompt_engineering: guide(
    [
      ['Be specific: the task, the audience and the format you want.', 'كن محدداً: المهمة والجمهور والشكل الذي تريده.'],
      ['Give context and examples (few-shot).', 'أعطِ سياقاً وأمثلة (few-shot).'],
      ['Structure long prompts with headings or tags.', 'نظّم الأوامر الطويلة بعناوين أو وسوم.'],
      ['Ask it to think step by step, then check the output yourself.', 'اطلب منه التفكير خطوة بخطوة، ثم تحقّق من النتيجة بنفسك.'],
    ],
    [
      'Take one vague prompt ("write about Python") and improve it three times. Save each version and its answer, and note what changed.',
      'خذ أمراً مبهماً ("اكتب عن بايثون") وحسّنه ثلاث مرات. احفظ كل نسخة وجوابها، ودوّن ما الذي تغيّر.',
    ],
    [
      en('_ZvnD73m40o', 'Prompt Engineering Tutorial – Master ChatGPT and LLM Responses', 'freeCodeCamp.org', '41:36'),
      ar('gZv5hFW3OF8', 'كورس هندسة التلقين | Prompt Engineering MasterClass', 'Python Arabic Community', '47:50'),
    ],
  ),
  ai_skills_plugins: guide(
    [
      ['Tool use: how a model calls a function you describe.', 'استخدام الأدوات: كيف يستدعي النموذج دالة تصفها له.'],
      ['MCP: servers, tools and resources, and how an app connects to them.', 'MCP: الخوادم والأدوات والموارد، وكيف يتصل بها التطبيق.'],
      ['Agent skills: a `SKILL.md` file with instructions and scripts.', 'مهارات الوكيل: ملف `SKILL.md` فيه تعليمات وسكربتات.'],
      ['Safety: permissions, secrets and untrusted content.', 'الأمان: الصلاحيات والأسرار والمحتوى غير الموثوق.'],
    ],
    [
      'Write a `SKILL.md` for a task you repeat (for example "write my weekly report"): when to use it, the steps, and an example output.',
      'اكتب ملف `SKILL.md` لمهمة تكررها (مثل "اكتب تقريري الأسبوعي"): متى تُستخدم، والخطوات، ومثال على النتيجة.',
    ],
    [
      en('eur8dUO9mvE', 'What is MCP? Integrate AI Agents with Databases & APIs', 'IBM Technology', '3:46'),
      ar('XbicJP1AXfI', 'شرح MCP من الصفر في 15 دقيقة | Model Context Protocol ببساطة', 'Heba Ahmed - هبة احمد', '15:27'),
    ],
  ),
  csharp: guide(
    [
      ['Syntax, types and control flow in C#.', 'الصياغة والأنواع وتدفق التحكم في C#.'],
      ['Classes vs structs, and properties.', 'الأصناف مقابل البُنى (structs)، والخصائص.'],
      ['Collections and LINQ: `Where`, `Select`, `OrderBy`.', 'المجموعات و LINQ: `Where` و `Select` و `OrderBy`.'],
      ['`async` / `await`, `Task`, and how the garbage collector works.', '`async` / `await` و `Task`، وكيف يعمل جامع المهملات.'],
    ],
    [
      'Write a console app that keeps a list of products, then uses LINQ to show the five cheapest, the average price, and products grouped by category.',
      'اكتب تطبيق Console يحتفظ بقائمة منتجات، ثم يستخدم LINQ ليعرض أرخص خمسة منتجات ومتوسط السعر والمنتجات مجمّعة حسب الفئة.',
    ],
    [
      en('GhQdlIFylQ8', 'C# Tutorial - Full Course for Beginners', 'freeCodeCamp.org', '4:31:09'),
      ar('ELglVujXcNQ', 'تعلم سي شارب في فيديو واحد | C# (حصري 🔥) 3 ساعات فقط - learn C# in one video', 'راكوان للبرمجة - CodeRK', '3:19:45'),
    ],
  ),
  unity: guide(
    [
      ['The editor: scenes, GameObjects, components and the Inspector.', 'المحرر: المشاهد والكائنات والمكوّنات ونافذة Inspector.'],
      ['Scripts: `Start`, `Update` and moving with input.', 'السكربتات: `Start` و `Update` والحركة بالإدخال.'],
      ['Physics: Rigidbody, colliders and triggers.', 'الفيزياء: Rigidbody والمصادمات والمشغّلات (triggers).'],
      ['Prefabs, coroutines and UI.', 'القوالب الجاهزة (Prefabs) و coroutines وواجهة المستخدم.'],
      ['Profile your game and fix the slowest frame.', 'حلّل أداء لعبتك وأصلح أبطأ إطار.'],
    ],
    [
      'Make a small game: a ball you move with the arrow keys that collects five coins (prefabs) and shows a score. Build it for your computer and send it to a friend.',
      'اصنع لعبة صغيرة: كرة تحرّكها بالأسهم تجمع خمس عملات (Prefabs) وتعرض النقاط. ابنِها لحاسوبك وأرسلها لصديق.',
    ],
    [
      en('XtQMytORBmM', 'The Unity Tutorial For Complete Beginners', "Game Maker's Toolkit", '46:39'),
      ar('7tapssv3Hh8', 'إنشاء أول مشروع وشرح نافذات يونيتي: تعلم Unity من الصفر للإحتراف', 'OctuCode', '16:16'),
    ],
  ),
  tech_art_shaders: guide(
    [
      ['The rendering pipeline: vertex and fragment stages.', 'خط الرسم: مرحلتا الرؤوس (vertex) والبكسلات (fragment).'],
      ['Shader Graph in URP: your first lit and unlit shader.', 'Shader Graph في URP: أول شيدر مُضاء وغير مُضاء.'],
      ['PBR materials: albedo, normal, metallic and smoothness maps.', 'مواد PBR: خرائط اللون والنورمال والمعدنية والنعومة.'],
      ['Transparency, post-processing and shader variants.', 'الشفافية والمعالجة اللاحقة ومتغيّرات الشيدر.'],
    ],
    [
      'In Shader Graph, make a material whose colour pulses over time and that glows at the edges (fresnel). Expose the colour and speed in the Inspector.',
      'في Shader Graph، اصنع مادة يتغيّر لونها نبضاً مع الوقت وتتوهّج حوافها (fresnel). اجعل اللون والسرعة قابلين للتعديل من Inspector.',
    ],
    [
      en('Ar9eIn4z6XE', 'Basics of Shader Graph - Unity Tutorial', 'Brackeys', '12:29'),
      en('TbZYoSu1w8Y', 'Unity Shader Graph Basics (Part 1 - Your First Shader)', 'Daniel Ilett', '7:40'),
    ],
  ),
  tech_art_pipeline: guide(
    [
      ['Particles and VFX Graph: spawn, update and output.', 'الجسيمات و VFX Graph: الإطلاق والتحديث والإخراج.'],
      ['Blender basics: modelling, UVs and exporting to Unity.', 'أساسيات Blender: النمذجة و UV والتصدير إلى Unity.'],
      ['Python and editor tools that save artists time.', 'أدوات Python والمحرر التي توفّر وقت الفنانين.'],
      ['Profiling: draw calls, overdraw and texture memory.', 'تحليل الأداء: استدعاءات الرسم والرسم الزائد وذاكرة الصور.'],
    ],
    [
      'Model a simple prop in Blender, export it as FBX with the right scale, import it into Unity, and check its draw calls in the Frame Debugger.',
      'صمّم مجسماً بسيطاً في Blender، وصدّره بصيغة FBX بالمقياس الصحيح، واستورده في Unity، وتحقّق من استدعاءات الرسم في Frame Debugger.',
    ],
    [
      en('TJGYXUoTmSU', 'The Complete Beginner’s Guide to VFX Graph in Unity 6', 'Cam Ayres', '13:19'),
      ar('IJl-5Db90cA', '😁 تعلم بلندر بأسهل طريقة ممكنة | 1 Blender Tutorial in Arabic 😁', 'GEME', '22:26'),
    ],
  ),
  game_interview: guide(
    [
      ['Game maths out loud: deltaTime, the 16.7 ms frame, dot and cross products, lerp and quaternions.', 'رياضيات الألعاب بصوت عالٍ: deltaTime وإطار الـ16.7 ملّي ثانية والضرب النقطي والاتجاهي و lerp والـquaternions.'],
      ['Classic systems: state machines, A* pathfinding, collisions with a broad phase, object pooling and events.', 'الأنظمة الكلاسيكية: آلات الحالات، و A* لإيجاد المسارات، والتصادم بمرحلة عامة، وتجميع الكائنات، والأحداث.'],
      ['Performance: find whether you are CPU- or GPU-bound, then talk about draw calls, overdraw, LODs and garbage.', 'الأداء: اعرف هل أنت مقيّد بالمعالج المركزي أم الرسومي، ثم تحدّث عن استدعاءات الرسم والرسم الزائد و LOD والمهملات.'],
      ['Technical artists: be ready to walk through one shader and one tool from your portfolio, with its cost.', 'للفنانين التقنيين: كن مستعداً لشرح shader واحد وأداة واحدة من معرض أعمالك، مع تكلفتهما.'],
      ['Portfolio and take-home tests: small finished projects, short videos, clean code and a readme of your choices.', 'معرض الأعمال والاختبارات المنزلية: مشاريع صغيرة مكتملة، وفيديوهات قصيرة، وشيفرة نظيفة، وملف readme يشرح اختياراتك.'],
    ],
    [
      'Do a mock interview: pick one project from your portfolio and explain it in two minutes (goal, your role, one hard problem, what you would improve). Then answer three questions from this step aloud without notes, and record yourself.',
      'أجرِ مقابلة تجريبية: اختر مشروعاً واحداً من معرض أعمالك واشرحه في دقيقتين (الهدف ودورك ومشكلة صعبة واحدة وما كنت ستحسّنه). ثم أجب عن ثلاثة أسئلة من هذه الخطوة بصوت عالٍ دون ملاحظات، وسجّل نفسك.',
    ],
    [
      en('610hPduMLtE', 'Unity Interview Preparation Tips', 'Terresquall'),
      en('Shqvcva7VGs', 'Game Developer Interview Tips - How To Become A Game Dev', 'The Game Dev Channel'),
      en('646ehnNKlMs', 'How a recruiter judges technical artist portfolio', 'Lighting Bot'),
      en('hdSJ61XmU2w', 'A Games Recruiter Reveals How to Actually Get Hired', 'Freaking Cool Indies with Mike Arnone'),
      ar('e-06oa4BMPs', 'Game Developer || كيف تصبح مطور ألعاب 2021', 'طوّرني Twrni'),
    ],
  ),
  job_aptitude: guide(
    [
      ['Percentages, ratios and averages: the three most common question types.', 'النسب المئوية والنسب والمتوسطات: أكثر ثلاثة أنواع أسئلة تكراراً.'],
      ['Word problems on age, money, speed and time.', 'المسائل الكلامية عن العمر والمال والسرعة والزمن.'],
      ['Shortcuts: estimate first, then eliminate wrong options.', 'الاختصارات: قدّر الجواب أولاً، ثم استبعد الخيارات الخاطئة.'],
      ['Practise under a timer: one minute per question.', 'تدرّب مع مؤقت: دقيقة لكل سؤال.'],
    ],
    [
      'Solve without a calculator: a shirt costs 80 after a 20% discount. What was the original price? Then write five similar questions with different numbers and solve them in five minutes.',
      'حلّ من دون آلة حاسبة: سعر قميص 80 بعد خصم 20%. كم كان سعره الأصلي؟ ثم اكتب خمسة أسئلة مشابهة بأرقام مختلفة وحلّها في خمس دقائق.',
    ],
    [
      en('XWnr_ksRRCI', '7 Numerical Reasoning Test Tips, Tricks & Questions!', 'CareerVidz', '14:43'),
      ar('PSRaQbEzVb4', 'كيف تحل أسئلة الكمي في أقل من دقيقة؟ أهم 4 اختصارات', 'اختصارات القدرات', '17:10'),
    ],
  ),
  job_it: guide(
    [
      ['Computer basics: hardware, operating systems and file systems.', 'أساسيات الحاسوب: العتاد وأنظمة التشغيل وأنظمة الملفات.'],
      ['Information systems: databases, ERP and how businesses use them.', 'نظم المعلومات: قواعد البيانات و ERP وكيف تستخدمها الشركات.'],
      ['Security basics: passwords, phishing, backups and encryption.', 'أساسيات الأمن: كلمات المرور والتصيّد والنسخ الاحتياطي والتشفير.'],
      ['Cloud and the software development life cycle.', 'الحوسبة السحابية ودورة حياة تطوير البرمجيات.'],
    ],
    [
      'Make a one-page cheat sheet with 20 IT terms you meet in job tests (for example RAM, DBMS, SaaS, phishing) and a one-line meaning for each. Quiz yourself tomorrow.',
      'اصنع ورقة مراجعة من صفحة واحدة فيها 20 مصطلحاً تقنياً تتكرر في اختبارات التوظيف (مثل RAM و DBMS و SaaS والتصيّد) ومعنى كل منها في سطر. اختبر نفسك غداً.',
    ],
    [
      en('WWbP246ZWck', 'CompTIA IT Fundamentals (ITF+) FC0-U61 - Full Course', 'Technical Institute of America', '6:02:46'),
      ar('9Gf5f8xvnis', 'مقدمة دورة أساسيات تكنولوجيا المعلومات | Fundamentals of Information Technology', 'تكناوي دوت نيت', '9:46'),
    ],
  ),
  oop_patterns: guide(
    [
      ['The four pillars: encapsulation, abstraction, inheritance and polymorphism.', 'الركائز الأربع: التغليف والتجريد والوراثة وتعدد الأشكال.'],
      ['SOLID, with one small example for each letter.', 'مبادئ SOLID، مع مثال صغير لكل حرف.'],
      ['Composition over inheritance.', 'التركيب بدلاً من الوراثة.'],
      ['The patterns asked most: Singleton, Factory, Strategy, Observer and Adapter.', 'الأنماط الأكثر سؤالاً: Singleton و Factory و Strategy و Observer و Adapter.'],
    ],
    [
      'Write a payment class with a long `if` / `else` for card, cash and wallet. Refactor it with the Strategy pattern, then add a new payment type without touching the old code.',
      'اكتب صنف دفع فيه `if` / `else` طويلة للبطاقة والنقد والمحفظة. أعد كتابته بنمط Strategy، ثم أضف نوع دفع جديداً دون تعديل الكود القديم.',
    ],
    [
      en('NU_1StN5Tkk', 'Design Patterns in Plain English | Mosh Hamedani', 'Programming with Mosh', '1:20:01'),
      ar('iRkMczWBdyw', 'Design Patterns: الملخص المتكامل 🥸', 'Yehia Tech يحيى تك', '33:12'),
      ar('A9kSngn7254', 'Python Object Oriented Programming - شرح للبرمجة كائنية التوجه في بايثون', 'Codezilla', '2:41:26'),
    ],
  ),
  system_design: guide(
    [
      ['Start every design with requirements and rough numbers (users, requests per second).', 'ابدأ كل تصميم بالمتطلبات وأرقام تقريبية (عدد المستخدمين والطلبات في الثانية).'],
      ['Scaling: vertical vs horizontal, load balancers and stateless servers.', 'التوسّع: الرأسي مقابل الأفقي، وموزعات الحمل والخوادم عديمة الحالة.'],
      ['Caching and CDNs, then databases: replication and sharding.', 'التخزين المؤقت و CDN، ثم قواعد البيانات: النسخ المتماثل والتجزئة (sharding).'],
      ['Queues and async work, then the classic exercises (URL shortener, chat, feed).', 'الطوابير والعمل غير المتزامن، ثم التمارين الكلاسيكية (مختصر روابط، دردشة، خلاصة أخبار).'],
    ],
    [
      'Design a URL shortener on paper: the API, the database table, how you make short codes, and what you cache. Explain it out loud in ten minutes as if in an interview.',
      'صمّم مختصر روابط على الورق: الواجهة البرمجية وجدول قاعدة البيانات وطريقة توليد الرموز القصيرة وما الذي تخزّنه مؤقتاً. اشرحه بصوت عالٍ في عشر دقائق كأنك في مقابلة.',
    ],
    [
      en('m8Icp_Cid5o', 'System Design for Beginners Course', 'freeCodeCamp.org', '1:25:07'),
      ar('bk88MjoYzb8', '1- Introduction to system design | مصعب خنيجر', 'Musab Khunaijir', '1:25:59'),
    ],
  ),
  engineering_practices: guide(
    [
      ['Unit vs integration tests, and arrange / act / assert.', 'اختبارات الوحدة مقابل اختبارات التكامل، وخطوات arrange / act / assert.'],
      ['TDD: write a failing test, make it pass, then clean up.', 'TDD: اكتب اختباراً فاشلاً، ثم اجعله ينجح، ثم نظّف الكود.'],
      ['Code review: what to look for and how to comment kindly.', 'مراجعة الكود: ما الذي تبحث عنه وكيف تعلّق بلطف.'],
      ['Agile and Scrum: sprints, stand-ups, the backlog and retrospectives.', 'Agile و Scrum: السباقات والاجتماع اليومي وقائمة الأعمال والمراجعات الختامية.'],
    ],
    [
      'Write a function that checks if a password is strong, test-first: write five failing tests (length, digit, capital, …) and then the code that makes them pass.',
      'اكتب دالة تتحقق من قوة كلمة المرور بأسلوب الاختبار أولاً: اكتب خمسة اختبارات فاشلة (الطول، رقم، حرف كبير، …) ثم الكود الذي يجعلها تنجح.',
    ],
    [
      en('3kzHmaeozDI', 'What is Unit Testing? Why YOU Should Learn It + Easy to Understand Examples', 'Andy Sterkowitz', '10:43'),
      ar('ozqQbCmtNdI', 'أساسيات إدارة المشاريع بمنهجية أجايل سكرم Agile Scrum', 'Heba Alshehhi', '6:33'),
    ],
  ),
  behavioral: guide(
    [
      ['The STAR method: Situation, Task, Action, Result.', 'طريقة STAR: الموقف، المهمة، الإجراء، النتيجة.'],
      ['Prepare five stories: a success, a failure, a conflict, leadership and learning fast.', 'جهّز خمس قصص: نجاح، وفشل، وخلاف، وقيادة، وتعلّم سريع.'],
      ['"Tell me about yourself", strengths and weaknesses, and salary.', '"عرّفنا بنفسك"، ونقاط القوة والضعف، والراتب.'],
      ['Questions to ask the interviewer at the end.', 'أسئلة تطرحها على من يقابلك في النهاية.'],
    ],
    [
      'Write one STAR answer for "Tell me about a time you made a mistake". Record yourself answering in under two minutes, watch it, and improve it once.',
      'اكتب إجابة بطريقة STAR لسؤال "حدّثنا عن موقف أخطأت فيه". سجّل نفسك وأنت تجيب في أقل من دقيقتين، وشاهد التسجيل، وحسّن الإجابة مرة.',
    ],
    [
      en('uQEuo7woEEk', 'STAR INTERVIEW QUESTIONS & ANSWERS! (The STAR TECHNIQUE for Behavioural Interview Questions!)', 'CareerVidz', '11:10'),
      ar('IcyJVOVIO3A', 'هتندم لو معملتش كده في الـInterview ! (خطوات تعدي بيها اي انترفيو شغل)', 'Yehia Tech يحيى تك', '14:25'),
    ],
  ),
  git_github: guide(
    [
      ['`git init`, `add`, `commit` and `log`: save snapshots of your work.', '`git init` و `add` و `commit` و `log`: احفظ لقطات من عملك.'],
      ['Branches: create, switch and merge, then fix a merge conflict.', 'الفروع: أنشئ وانتقل وادمج، ثم حلّ تعارض دمج.'],
      ['GitHub: push, pull, forks and pull requests.', 'GitHub: الرفع والسحب والنسخ (forks) وطلبات الدمج.'],
      ['Rebase vs merge, and writing good commit messages.', 'Rebase مقابل merge، وكتابة رسائل commit جيدة.'],
    ],
    [
      'Create a repository on GitHub, make a branch, change a file, open a pull request and merge it. Then make two branches edit the same line and resolve the conflict.',
      'أنشئ مستودعاً على GitHub، واصنع فرعاً، وعدّل ملفاً، وافتح طلب دمج وادمجه. ثم اجعل فرعين يعدّلان السطر نفسه وحلّ التعارض.',
    ],
    [
      en('RGOj5yH7evk', 'Git and GitHub for Beginners - Crash Course', 'freeCodeCamp.org', '1:08:30'),
      ar('N7qWNQxFq90', 'Git & GitHub in 45 mins 🟠| كورس أساسيات جيت وجيتهاب في 45 دقيقة للمبتدئين', 'Yehia Tech يحيى تك', '46:43'),
    ],
  ),
  cicd: guide(
    [
      ['What CI and CD are, and why every pull request should run tests.', 'ما هما CI و CD، ولماذا يجب أن يشغّل كل طلب دمج الاختبارات.'],
      ['A workflow file: triggers (`on:`), jobs and steps.', 'ملف سير العمل: المشغّلات (`on:`) والمهام والخطوات.'],
      ['Secrets and environment variables.', 'الأسرار ومتغيرات البيئة.'],
      ['Required checks and automatic deploy on merge.', 'الفحوص الإلزامية والنشر التلقائي عند الدمج.'],
    ],
    [
      'Add `.github/workflows/test.yml` to one of your repositories so it runs your tests on every push. Break a test on purpose and watch the check turn red.',
      'أضف `.github/workflows/test.yml` إلى أحد مستودعاتك ليشغّل اختباراتك مع كل رفع. أفسد اختباراً عن قصد وشاهد الفحص يتحوّل إلى الأحمر.',
    ],
    [
      en('R8_veQiYBjI', 'GitHub Actions Tutorial - Basic Concepts and CI/CD Pipeline with Docker', 'TechWorld with Nana', '32:31'),
      ar('QDlIo97ibxY', 'Continuous Integration with Github Actions شرح', 'JohnyDev', '15:24'),
    ],
  ),
  docker: guide(
    [
      ['Images vs containers: `docker run`, `ps` and `stop`.', 'الصور مقابل الحاويات: `docker run` و `ps` و `stop`.'],
      ['Write a Dockerfile: `FROM`, `COPY`, `RUN`, `CMD`.', 'اكتب Dockerfile: `FROM` و `COPY` و `RUN` و `CMD`.'],
      ['Ports and volumes: reach your app and keep its data.', 'المنافذ ووحدات التخزين: الوصول إلى تطبيقك والاحتفاظ ببياناته.'],
      ['Docker Compose for an app and its database, then multi-stage builds.', 'Docker Compose لتطبيق وقاعدة بياناته، ثم البناء متعدد المراحل.'],
    ],
    [
      'Put a small web app in a container: write its Dockerfile, run it on port 8080, then add a Postgres service with Docker Compose and a volume for its data.',
      'ضع تطبيق ويب صغيراً في حاوية: اكتب Dockerfile الخاص به وشغّله على المنفذ 8080، ثم أضف خدمة Postgres باستخدام Docker Compose مع وحدة تخزين لبياناتها.',
    ],
    [
      en('pTFZFxd4hOI', 'Docker Tutorial for Beginners', 'Programming with Mosh', '56:04'),
      ar('Xnu-zoqopNM', 'كيف غيرت ال containers بناء البرمجيات عالميا | كورس دوكر | Docker - Containers - Images - Volumes', 'أكاديمية ترميز', '1:34:38'),
    ],
  ),
  firebase: guide(
    [
      ['Create a Firebase project and add it to a web app.', 'أنشئ مشروع Firebase وأضفه إلى تطبيق ويب.'],
      ['Authentication: sign in with email and with Google.', 'المصادقة: تسجيل الدخول بالبريد وبحساب Google.'],
      ['Firestore: collections, documents and real-time listeners.', 'Firestore: المجموعات والمستندات والاستماع الفوري للتغييرات.'],
      ['Security rules, then deploy with Firebase Hosting.', 'قواعد الأمان، ثم النشر عبر Firebase Hosting.'],
    ],
    [
      'Build a guestbook: signed-in users add a message to Firestore, everyone sees new messages live, and a rule stops users from editing other people\'s messages. Deploy it to Hosting.',
      'ابنِ دفتر زوار: المستخدم المسجّل يضيف رسالة إلى Firestore، والجميع يرى الرسائل الجديدة فوراً، وقاعدة أمان تمنع تعديل رسائل الآخرين. انشره على Hosting.',
    ],
    [
      en('9kRgVxULbag', "Firebase - Ultimate Beginner's Guide", 'Fireship', '21:45'),
      ar('mB9Q_jnKepE', '1. المحاضرة الأولى فى Firebase (مقدمة للفايربيز ومعرفة الخدمات)', 'ELPRINCE', '48:17'),
    ],
  ),
  supabase: guide(
    [
      ['Create a project, then a table in the Postgres editor.', 'أنشئ مشروعاً، ثم جدولاً في محرر Postgres.'],
      ['The client library: select, insert, update and delete.', 'مكتبة العميل: القراءة والإضافة والتعديل والحذف.'],
      ['Auth and Row Level Security policies.', 'المصادقة وسياسات أمان مستوى الصف (RLS).'],
      ['Storage, realtime and edge functions.', 'التخزين والتحديث الفوري ودوال الحافة (edge functions).'],
    ],
    [
      'Make a notes table where each user sees only their own notes: turn on RLS, write the policy, and prove it by signing in as two different users.',
      'اصنع جدول ملاحظات يرى فيه كل مستخدم ملاحظاته فقط: فعّل RLS واكتب السياسة، وأثبت ذلك بتسجيل الدخول بمستخدمين مختلفين.',
    ],
    [
      en('zBZgdTb-dns', 'Supabase in 100 Seconds', 'Fireship', '2:37'),
      ar('nL1xExyuPyU', 'دوره تعلم supabase من الصفر - 1', 'MustCode', '4:47'),
    ],
  ),
  netlify: guide(
    [
      ['Deploy a site by dragging its folder, then from a Git repository.', 'انشر موقعاً بسحب مجلده، ثم من مستودع Git.'],
      ['Build settings: the build command and the publish folder.', 'إعدادات البناء: أمر البناء ومجلد النشر.'],
      ['Deploy previews for pull requests, redirects and environment variables.', 'معاينات النشر لطلبات الدمج، والتحويلات، ومتغيرات البيئة.'],
      ['Netlify Functions for a small backend.', 'دوال Netlify لخادم صغير.'],
    ],
    [
      'Connect a GitHub repository to Netlify, open a pull request and look at its deploy preview, then add a `_redirects` rule that sends `/old` to `/new`.',
      'اربط مستودع GitHub بـ Netlify، وافتح طلب دمج وشاهد معاينة النشر الخاصة به، ثم أضف قاعدة في `_redirects` تحوّل `/old` إلى `/new`.',
    ],
    [
      en('0P53S34zm44', 'How to Deploy a Website on Netlify', 'Tiiny Tips', '2:55'),
      ar('mrxncppnwfM', 'نشر موقعك على Netlify | طريقة سهلة لنشر مشاريع الويب', 'Menawer Tech', '8:17'),
    ],
  ),
  ai_python: guide(
    [
      ['Set up an AI assistant in your editor (VS Code, PyCharm or Cursor).', 'جهّز مساعد ذكاء اصطناعي في محررك (VS Code أو PyCharm أو Cursor).'],
      ['Ask for small pieces, and read every line before you accept it.', 'اطلب أجزاء صغيرة، واقرأ كل سطر قبل أن تقبله.'],
      ['Ask it to explain code and errors, not only to write code.', 'اطلب منه شرح الكود والأخطاء، لا كتابة الكود فقط.'],
      ['Write tests to check its code, and never paste secrets into a prompt.', 'اكتب اختبارات لتتحقق من كوده، ولا تلصق الأسرار في الأوامر أبداً.'],
    ],
    [
      'Ask the assistant for a Python function that validates an email address. Write three tests of your own it fails, then fix the function with or without its help.',
      'اطلب من المساعد دالة Python تتحقق من صحة البريد الإلكتروني. اكتب ثلاثة اختبارات من عندك تفشل فيها، ثم أصلح الدالة بمساعدته أو من دونها.',
    ],
    [
      en('ygXn5nV5qFc', 'Python for AI - Full Beginner Course', 'Dave Ebbelaar', '5:15:31'),
      ar('aM9fVRqm7XY', 'كورس بايثون كامل بالعربي | من الصفر إلى كتابة الكود بالذكاء الاصطناعي', 'فيزياء ورياضيات ببساطة', '2:40:29'),
    ],
  ),
  claude_code: guide(
    [
      ['Use the Claude app first: projects, files and clear requests.', 'استخدم تطبيق Claude أولاً: المشاريع والملفات والطلبات الواضحة.'],
      ['Install Claude Code and run it in a project folder.', 'ثبّت Claude Code وشغّله داخل مجلد مشروع.'],
      ['`CLAUDE.md`, plan mode and permissions.', '`CLAUDE.md` ووضع التخطيط والصلاحيات.'],
      ['Keep the context small, and review every change before you commit.', 'أبقِ السياق صغيراً، وراجع كل تغيير قبل أن تحفظه في commit.'],
    ],
    [
      'In a small project, write a `CLAUDE.md` with how to run the tests, ask Claude Code in plan mode to add one feature, review the diff, and run the tests yourself.',
      'في مشروع صغير، اكتب ملف `CLAUDE.md` يشرح طريقة تشغيل الاختبارات، واطلب من Claude Code في وضع التخطيط إضافة ميزة واحدة، وراجع التغييرات، وشغّل الاختبارات بنفسك.',
    ],
    [
      en('ntDIxaeo3Wg', 'Claude Code - Full Tutorial for Beginners', 'Tech With Tim', '35:49'),
      ar('egs9TADvV2A', 'Claude Code | كورس من الصفر', 'اتعلم ببساطة', '28:11'),
    ],
  ),
  vibe_coding: guide(
    [
      ['What vibe coding is, and which tool fits which job (Cursor, Lovable, Bolt, v0, Replit).', 'ما هو الـ vibe coding، وأي أداة تناسب أي مهمة (Cursor و Lovable و Bolt و v0 و Replit).'],
      ['Describe the app in small steps and test after each one.', 'صِف التطبيق بخطوات صغيرة واختبر بعد كل خطوة.'],
      ['Keep your code in Git so you can undo a bad change.', 'احفظ كودك في Git لتتمكن من التراجع عن تغيير سيئ.'],
      ['Before launch: check auth, database rules, secrets and costs.', 'قبل الإطلاق: افحص المصادقة وقواعد قاعدة البيانات والأسرار والتكاليف.'],
    ],
    [
      'Build a one-page habit tracker with an AI app builder. Then go through a launch checklist: Is any API key visible in the browser? Can one user read another user\'s data?',
      'ابنِ متتبّع عادات من صفحة واحدة بأداة بناء تطبيقات بالذكاء الاصطناعي. ثم راجع قائمة الإطلاق: هل يظهر أي مفتاح API في المتصفح؟ هل يستطيع مستخدم قراءة بيانات مستخدم آخر؟',
    ],
    [
      en('iLCDSY2XX7E', 'Vibe Coding Fundamentals In 33 minutes', 'Tina Huang', '33:23'),
      ar('6aHaaSKR3Cw', 'تعالوا نجرب الفايب كودنج ونعرف عيوبه ومميزاته', 'Elzero Web School', '34:06'),
    ],
  ),
};

export function guideForStep(stepId: StepId): StepGuide {
  return STEP_GUIDES[stepId];
}

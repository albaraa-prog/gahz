import type { Lesson } from './types';

export const restApiBasics: Lesson = {
  id: 'rest-api-basics',
  tag: 'REST',
  title: { en: 'Design a REST API', ar: 'صمّم واجهة REST' },
  summary: {
    en: 'Pick the right method and status code for each action, then write a tiny router that answers like a real API.',
    ar: 'اختر الفعل ورمز الحالة الصحيحين لكل عملية، ثم اكتب موجّهاً صغيراً يجيب كواجهة حقيقية.',
  },
  minutes: 14,
  roadmapSteps: ['rest'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'In REST, URLs name **things** (resources) and HTTP methods say **what to do** with them:\n`GET /books` lists books. `GET /books/7` reads one.\n`POST /books` creates one. `PUT` or `PATCH /books/7` changes it. `DELETE /books/7` removes it.\n\nStatus codes report the outcome: **2xx** success, **4xx** the client made a mistake, **5xx** the server failed.',
        ar: 'في REST، تسمّي الروابط **الأشياء** (الموارد) وتحدد أفعال HTTP **ما يجب فعله** بها:\n`GET /books` تعرض الكتب. `GET /books/7` تقرأ كتاباً واحداً.\n`POST /books` تنشئ كتاباً. `PUT` أو `PATCH /books/7` تعدّله. `DELETE /books/7` تحذفه.\n\nرموز الحالة تخبر بالنتيجة: **2xx** نجاح، **4xx** خطأ من العميل، **5xx** فشل في الخادم.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A request creates a new book successfully. Which status code fits best?',
        ar: 'طلب أنشأ كتاباً جديداً بنجاح. أي رمز حالة هو الأنسب؟',
      },
      options: ['201 Created', '200 OK', '204 No Content', '202 Accepted'],
      answer: 0,
      hint: { en: 'There is a code made exactly for "a new thing now exists".', ar: 'يوجد رمز مخصص تماماً لـ "وُجد شيء جديد الآن".' },
      explain: {
        en: '201 means a resource was created, usually with a `Location` header pointing at it. 200 is not wrong, but 201 tells the client more. 204 is typical for a successful delete.',
        ar: 'الرمز 201 يعني إنشاء مورد، وعادةً مع ترويسة `Location` تشير إليه. و 200 ليس خطأً لكن 201 يخبر العميل أكثر. أما 204 فمعتاد للحذف الناجح.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A user is logged in but asks to delete someone else\'s order. What should the API return?',
        ar: 'مستخدم مسجّل الدخول يطلب حذف طلب يخص شخصاً آخر. ماذا يجب أن تعيد الواجهة؟',
      },
      options: ['403 Forbidden', '401 Unauthorized', '400 Bad Request', '500 Server Error'],
      answer: 0,
      hint: {
        en: 'We know who they are. The problem is what they are allowed to do.',
        ar: 'نعرف من هو. المشكلة فيما يُسمح له بفعله.',
      },
      explain: {
        en: '401 means "we do not know who you are" (log in). 403 means "we know you, and you may not do this". Mixing the two up is one of the most common interview slips.',
        ar: '401 تعني "لا نعرف من أنت" (سجّل الدخول). و 403 تعني "نعرفك، وليس مسموحاً لك بهذا". والخلط بينهما من أكثر الزلّات شيوعاً في المقابلات.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A payment request times out and the app sends it again. Which method can be retried without risking a double payment?',
        ar: 'انتهت مهلة طلب دفع فأعاد التطبيق إرساله. أي فعل يمكن إعادته دون خطر الدفع مرتين؟',
      },
      options: [
        { en: '`PUT /payments/abc123`, which is idempotent', ar: '`PUT /payments/abc123`، لأنه غير متكرر الأثر' },
        { en: '`POST /payments`, which creates a new payment', ar: '`POST /payments`، الذي ينشئ دفعة جديدة' },
        { en: 'Any method, since HTTP removes duplicates', ar: 'أي فعل، لأن HTTP تزيل التكرار تلقائياً' },
      ],
      answer: 0,
      hint: { en: 'Which method gives the same result whether it runs once or twice?', ar: 'أي فعل يعطي النتيجة نفسها سواء نُفّذ مرة أو مرتين؟' },
      explain: {
        en: 'PUT to a known id sets that payment to one state, so repeating it changes nothing. POST creates a new resource each time; payment APIs fix that with an idempotency key header.',
        ar: 'PUT إلى رقم معروف يضبط تلك الدفعة على حالة واحدة، فتكراره لا يغيّر شيئاً. أما POST فينشئ مورداً جديداً في كل مرة، وتعالج واجهات الدفع ذلك بترويسة مفتاح منع التكرار.',
      },
    },
    {
      kind: 'code',
      text: {
        en: 'Write `route(method, path)` that returns the status code a books API would send. Known ids are 1 and 2. Lists: `GET /books` 200, `POST /books` 201. One book: `GET` 200, `DELETE` 204, unknown id 404. Any other method on a known path: 405.',
        ar: 'اكتب `route(method, path)` التي تعيد رمز الحالة الذي ترسله واجهة كتب. الأرقام المعروفة 1 و 2. القائمة: `GET /books` ‏200، و `POST /books` ‏201. الكتاب الواحد: `GET` ‏200، و `DELETE` ‏204، والرقم غير المعروف 404. وأي فعل آخر على مسار معروف: 405.',
      },
      starter: "const BOOKS = [1, 2];\n\nfunction route(method, path) {\n  return 200;\n}\n",
      solution:
        "const BOOKS = [1, 2];\n\nfunction route(method, path) {\n  if (path === '/books') {\n    if (method === 'GET') return 200;\n    if (method === 'POST') return 201;\n    return 405;\n  }\n  const match = /^\\/books\\/(\\d+)$/.exec(path);\n  if (!match) return 404;\n  if (!BOOKS.includes(Number(match[1]))) return 404;\n  if (method === 'GET') return 200;\n  if (method === 'DELETE') return 204;\n  return 405;\n}\n",
      tests: [
        { call: "route('GET', '/books')", expect: 200 },
        { call: "route('POST', '/books')", expect: 201 },
        { call: "route('DELETE', '/books/2')", expect: 204 },
        { call: "route('GET', '/books/9')", expect: 404 },
        { call: "route('PATCH', '/books')", expect: 405 },
      ],
      hint: {
        en: 'Handle `/books` first. Then match `/books/<number>` with a regular expression, check the id, and pick the code from the method.',
        ar: 'عالج `/books` أولاً. ثم طابق `/books/<رقم>` بتعبير نمطي، وافحص الرقم، واختر الرمز حسب الفعل.',
      },
      explain: {
        en: 'This is what frameworks such as Express or Spring do for you: match the path, find the resource, then choose the response by method. 405 tells the client the path exists but not for that method.',
        ar: 'هذا ما تفعله أطر مثل Express أو Spring نيابة عنك: تطابق المسار، وتجد المورد، ثم تختار الرد حسب الفعل. والرمز 405 يخبر العميل أن المسار موجود لكن ليس لهذا الفعل.',
      },
    },
  ],
};

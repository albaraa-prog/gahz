import type { Lesson } from './types';

export const systemDesignFirstSteps: Lesson = {
  id: 'system-design-first-steps',
  tag: 'System design',
  title: { en: 'Design a URL shortener', ar: 'صمّم مختصر روابط' },
  summary: {
    en: 'Walk through a classic design interview: estimate the load, make short codes, add a cache and scale out.',
    ar: 'امشِ خطوة بخطوة في سؤال تصميم كلاسيكي: قدّر الحمل، وولّد الرموز القصيرة، وأضف ذاكرة مؤقتة، ووسّع النظام.',
  },
  minutes: 15,
  roadmapSteps: ['system_design'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'Every design interview follows the same shape:\n1. **Requirements:** what must it do, and how many users?\n2. **Estimates:** requests per second and storage.\n3. **API and data:** the endpoints and the tables.\n4. **High-level design:** boxes and arrows.\n5. **Scale:** caches, more servers, replicas, and what fails first.\n\nOur system turns `https://gahz.web.app/roadmap/web` into `https://gz.io/aB3x9` and redirects back.',
        ar: 'كل مقابلة تصميم تتبع الشكل نفسه:\n1. **المتطلبات:** ماذا يجب أن يفعل، وكم عدد المستخدمين؟\n2. **التقديرات:** الطلبات في الثانية والتخزين.\n3. **الواجهة والبيانات:** نقاط الوصول والجداول.\n4. **التصميم العام:** صناديق وأسهم.\n5. **التوسّع:** الذاكرة المؤقتة والخوادم الإضافية والنسخ، وما الذي يتعطل أولاً.\n\nنظامنا يحوّل `https://gahz.web.app/roadmap/web` إلى `https://gz.io/aB3x9` ثم يعيد التوجيه إليه.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'There are 100 million redirects a day. About how many is that per second?',
        ar: 'هناك 100 مليون عملية إعادة توجيه في اليوم. كم تساوي تقريباً في الثانية؟',
      },
      options: ['About 1,200', 'About 12,000', 'About 120', 'About 120,000'],
      answer: 0,
      hint: {
        en: 'A day has about 86,400 seconds. Round it to 100,000 for quick maths.',
        ar: 'في اليوم نحو 86,400 ثانية. قرّبها إلى 100,000 لحساب سريع.',
      },
      explain: {
        en: '100,000,000 ÷ 86,400 ≈ 1,160 per second on average, and you plan for peaks of 2 to 5 times that. Saying the rounding out loud is part of what interviewers want to hear.',
        ar: '100,000,000 ÷ 86,400 ≈ 1,160 في الثانية في المتوسط، وتخطط لذروات تبلغ 2 إلى 5 أضعاف ذلك. وقول التقريب بصوت مسموع جزء مما يريد المقابِل سماعه.',
      },
    },
    {
      kind: 'code',
      text: {
        en: 'Short codes come from turning a number (the row id) into base 62: digits, lowercase and uppercase letters. Write `toBase62(n)` using the given `ALPHABET`. `toBase62(0)` is `"0"`.',
        ar: 'تأتي الرموز القصيرة من تحويل رقم (رقم الصف) إلى الأساس 62: الأرقام والحروف الصغيرة والكبيرة. اكتب `toBase62(n)` باستخدام `ALPHABET` المعطى. و `toBase62(0)` تساوي `"0"`.',
      },
      starter:
        "const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';\n\nfunction toBase62(n) {\n  return String(n);\n}\n",
      solution:
        "const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';\n\nfunction toBase62(n) {\n  if (n === 0) return '0';\n  let code = '';\n  while (n > 0) {\n    code = ALPHABET[n % 62] + code;\n    n = Math.floor(n / 62);\n  }\n  return code;\n}\n",
      tests: [
        { call: 'toBase62(0)', expect: '0' },
        { call: 'toBase62(61)', expect: 'Z' },
        { call: 'toBase62(62)', expect: '10' },
        { call: 'toBase62(125)', expect: '21' },
      ],
      hint: {
        en: 'Like turning a number into binary: take `n % 62` for the last character, then divide by 62 and repeat.',
        ar: 'مثل تحويل رقم إلى الثنائي: خذ `n % 62` للحرف الأخير، ثم اقسم على 62 وكرّر.',
      },
      explain: {
        en: 'Seven base-62 characters give 62⁷ ≈ 3.5 trillion codes, so short codes never run out. Because ids are unique, codes are unique too, with no collisions to check.',
        ar: 'سبعة حروف بالأساس 62 تعطي 62⁷ ≈ 3.5 تريليون رمز، فلا تنفد الرموز القصيرة. ولأن أرقام الصفوف فريدة، تكون الرموز فريدة أيضاً بلا تصادمات تحتاج فحصاً.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Most traffic is redirects, and a few popular links get most of the clicks. What helps most?',
        ar: 'معظم الحركة إعادة توجيه، وعدد قليل من الروابط الشائعة يحصل على معظم النقرات. ما الذي يفيد أكثر؟',
      },
      options: [
        { en: 'A cache such as Redis in front of the database', ar: 'ذاكرة مؤقتة مثل Redis أمام قاعدة البيانات' },
        { en: 'A bigger database server with more disk space', ar: 'خادم قاعدة بيانات أكبر بمساحة قرص أكبر' },
        { en: 'A message queue for every redirect request', ar: 'طابور رسائل لكل طلب إعادة توجيه' },
      ],
      answer: 0,
      hint: { en: 'The same few answers are asked for again and again.', ar: 'الإجابات القليلة نفسها تُطلب مرة بعد مرة.' },
      explain: {
        en: 'Reads of hot keys are the perfect case for a cache: answer from memory in under a millisecond and keep the database for misses. A queue adds delay to something the user waits for.',
        ar: 'قراءة المفاتيح الشائعة هي الحالة المثالية للذاكرة المؤقتة: أجب من الذاكرة في أقل من جزء من الألف من الثانية واترك قاعدة البيانات لما لا يوجد فيها. أما الطابور فيضيف تأخيراً لشيء ينتظره المستخدم.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'One web server can no longer keep up. How do you add more servers safely?',
        ar: 'لم يعد خادم ويب واحد يكفي. كيف تضيف خوادم أخرى بأمان؟',
      },
      options: [
        { en: 'Keep servers stateless and put a load balancer in front', ar: 'اجعل الخوادم عديمة الحالة وضع أمامها موزّع حمل' },
        { en: 'Store each user\'s session in that server\'s own memory', ar: 'احفظ جلسة كل مستخدم في ذاكرة خادمه الخاصة' },
        { en: 'Give each server its own copy of the database to write', ar: 'أعطِ كل خادم نسخته الخاصة من قاعدة البيانات للكتابة' },
      ],
      answer: 0,
      hint: {
        en: 'Any server should be able to answer any request.',
        ar: 'يجب أن يستطيع أي خادم الرد على أي طلب.',
      },
      explain: {
        en: 'If no server keeps its own state, the load balancer can send a request anywhere and you can add or remove servers freely. Shared state belongs in the database or cache.',
        ar: 'إن لم يحتفظ أي خادم بحالته الخاصة، يستطيع موزّع الحمل إرسال الطلب إلى أي خادم، وتستطيع إضافة الخوادم وإزالتها بحرية. والحالة المشتركة مكانها قاعدة البيانات أو الذاكرة المؤقتة.',
      },
    },
  ],
};

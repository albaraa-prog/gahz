import type { Lesson } from './types';

export const testingTddReview: Lesson = {
  id: 'testing-tdd-review',
  tag: 'Testing',
  title: { en: 'Unit tests, TDD and code review', ar: 'اختبارات الوحدة و TDD ومراجعة الكود' },
  summary: {
    en: 'Write code test-first, spot the test that is missing, and review a pull request the way good teams do.',
    ar: 'اكتب الكود بأسلوب الاختبار أولاً، واكتشف الاختبار الناقص، وراجع طلب دمج كما تفعل الفرق الجيدة.',
  },
  minutes: 14,
  roadmapSteps: ['engineering_practices'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'A **unit test** checks one small piece of code on its own. It has three parts: **arrange** the input, **act** by calling the code, **assert** the result.\n\n**TDD** (test-driven development) runs in a loop: write a test that fails (**red**), write just enough code to pass it (**green**), then tidy the code while the tests stay green (**refactor**).',
        ar: '**اختبار الوحدة** يفحص جزءاً صغيراً من الكود وحده. وله ثلاثة أجزاء: **جهّز** المدخلات، ثم **نفّذ** باستدعاء الكود، ثم **تحقّق** من النتيجة.\n\n**TDD** (التطوير المقاد بالاختبارات) يدور في حلقة: اكتب اختباراً يفشل (**أحمر**)، ثم اكتب كوداً يكفي لنجاحه فقط (**أخضر**)، ثم نظّف الكود والاختبارات ما زالت ناجحة (**إعادة هيكلة**).',
      },
      code: "// arrange\nconst cart = [{ price: 10 }, { price: 5 }];\n// act\nconst total = cartTotal(cart);\n// assert\nexpect(total).toBe(15);",
    },
    {
      kind: 'code',
      text: {
        en: 'The tests are already written (that is the red step). Make them green: `isStrongPassword(pw)` is true only when the password has at least 8 characters, a digit and an uppercase letter.',
        ar: 'الاختبارات مكتوبة مسبقاً (هذه خطوة الأحمر). اجعلها خضراء: `isStrongPassword(pw)` تعيد true فقط عندما تكون كلمة المرور 8 أحرف على الأقل وفيها رقم وحرف كبير.',
      },
      starter: 'function isStrongPassword(pw) {\n  return pw.length >= 8;\n}\n',
      solution: 'function isStrongPassword(pw) {\n  return pw.length >= 8 && /[0-9]/.test(pw) && /[A-Z]/.test(pw);\n}\n',
      tests: [
        { call: "isStrongPassword('Gahz2026!')", expect: true },
        { call: "isStrongPassword('G2short')", expect: false },
        { call: "isStrongPassword('nouppercase1')", expect: false },
        { call: "isStrongPassword('NoDigitsHere')", expect: false },
      ],
      hint: {
        en: 'Combine three checks with `&&`. `/[0-9]/.test(pw)` finds a digit and `/[A-Z]/.test(pw)` an uppercase letter.',
        ar: 'اجمع ثلاثة فحوص بـ `&&`. `/[0-9]/.test(pw)` تجد رقماً و `/[A-Z]/.test(pw)` تجد حرفاً كبيراً.',
      },
      explain: {
        en: 'Each test names one rule, so when one fails you know which rule broke. Writing them first also made you decide what "strong" means before writing any code.',
        ar: 'كل اختبار يسمّي قاعدة واحدة، فعندما يفشل تعرف أي قاعدة انكسرت. وكتابتها أولاً جعلتك تقرّر معنى "قوية" قبل كتابة أي كود.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A `discount(total)` function gives 10% off orders of 100 or more. It has tests for 50 and for 200. Which test is most worth adding?',
        ar: 'الدالة `discount(total)` تعطي خصم 10% للطلبات من 100 فأكثر. لها اختبارات لـ 50 و 200. أي اختبار يستحق الإضافة أكثر؟',
      },
      options: [
        { en: 'Exactly 100, the edge where the rule changes', ar: '100 تماماً، الحدّ الذي تتغير عنده القاعدة' },
        { en: 'A huge order of 1,000,000 to test big numbers', ar: 'طلب ضخم بقيمة 1,000,000 لاختبار الأعداد الكبيرة' },
        { en: 'Another normal order, such as 300 or 400', ar: 'طلب عادي آخر، مثل 300 أو 400' },
      ],
      answer: 0,
      hint: { en: 'Bugs hide where `>` and `>=` differ.', ar: 'الأخطاء تختبئ حيث يختلف `>` عن `>=`.' },
      explain: {
        en: 'Boundary values catch off-by-one bugs such as writing `> 100` instead of `>= 100`. Good test sets cover each side of every edge: 99, 100 and 101.',
        ar: 'قيم الحدود تكشف أخطاء الفرق بواحد، مثل كتابة `> 100` بدلاً من `>= 100`. ومجموعات الاختبار الجيدة تغطي جانبي كل حدّ: 99 و 100 و 101.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A test passes on your laptop but fails on CI about one time in five. What is the most likely cause?',
        ar: 'اختبار ينجح على حاسوبك لكنه يفشل في CI مرة من كل خمس تقريباً. ما السبب الأرجح؟',
      },
      options: [
        { en: 'It depends on timing, order or the current date', ar: 'يعتمد على التوقيت أو الترتيب أو التاريخ الحالي' },
        { en: 'The CI server has a slower CPU than the laptop', ar: 'خادم CI معالجه أبطأ من معالج الحاسوب' },
        { en: 'The test file is too long for the CI runner', ar: 'ملف الاختبار أطول مما يحتمله مشغّل CI' },
      ],
      answer: 0,
      hint: { en: 'Same code, different result: something outside the code changes.', ar: 'الكود نفسه والنتيجة مختلفة: شيء خارج الكود يتغير.' },
      explain: {
        en: 'This is a flaky test. Typical causes are `setTimeout`-style waits, tests that share state and run in a different order, and real clocks or random numbers. Fix the cause; do not just re-run until green.',
        ar: 'هذا اختبار متقلّب (flaky). أسبابه المعتادة: الانتظار بمؤقتات، واختبارات تتشارك الحالة وتعمل بترتيب مختلف، والساعة الحقيقية أو الأرقام العشوائية. أصلح السبب ولا تكتفِ بإعادة التشغيل حتى ينجح.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'You review a pull request and find that a function can crash on an empty list. Which comment is best?',
        ar: 'تراجع طلب دمج ووجدت أن دالة قد تتعطل عند قائمة فارغة. أي تعليق هو الأفضل؟',
      },
      options: [
        {
          en: '"This crashes for `[]` (line 12). Could we return 0 and add a test?"',
          ar: '"هذا يتعطل مع `[]` (السطر 12). هل نعيد 0 ونضيف اختباراً؟"',
        },
        { en: '"This is wrong. Please be more careful next time."', ar: '"هذا خطأ. أرجو أن تكون أكثر حذراً في المرة القادمة."' },
        { en: '"Looks good to me." and approve it to save time', ar: '"يبدو جيداً." والموافقة عليه لتوفير الوقت' },
      ],
      answer: 0,
      hint: {
        en: 'A useful comment says what, where and a way forward, about the code, not the person.',
        ar: 'التعليق المفيد يقول ماذا وأين وما الحل، ويتحدث عن الكود لا عن الشخص.',
      },
      explain: {
        en: 'Good review comments are specific, point at the line, suggest a fix and stay about the code. Asking a question ("could we…?") invites discussion instead of an argument.',
        ar: 'تعليقات المراجعة الجيدة محددة، وتشير إلى السطر، وتقترح حلاً، وتبقى عن الكود. وصيغة السؤال ("هل نـ…؟") تفتح نقاشاً بدلاً من جدال.',
      },
    },
  ],
};

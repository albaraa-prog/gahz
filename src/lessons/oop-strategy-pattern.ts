import type { Lesson } from './types';

export const oopStrategyPattern: Lesson = {
  id: 'oop-strategy-pattern',
  tag: 'OOP',
  title: { en: 'OOP pillars and the Strategy pattern', ar: 'ركائز OOP ونمط Strategy' },
  summary: {
    en: 'Turn a long if/else into small classes that share one interface, and see the SOLID rule it follows.',
    ar: 'حوّل سلسلة if/else طويلة إلى أصناف صغيرة تشترك في واجهة واحدة، وتعرّف على قاعدة SOLID التي يتبعها ذلك.',
  },
  minutes: 15,
  roadmapSteps: ['oop_patterns'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'The four pillars of OOP:\n**Encapsulation:** keep data and the code that changes it together, and hide the details.\n**Abstraction:** show what an object does, not how.\n**Inheritance:** a class reuses another class.\n**Polymorphism:** different objects answer the same call in their own way.\n\nInterviewers rarely want the definitions alone. They want to see you use them, so this lesson refactors real code.',
        ar: 'ركائز OOP الأربع:\n**التغليف:** اجمع البيانات مع الكود الذي يغيّرها، وأخفِ التفاصيل.\n**التجريد:** أظهر ماذا يفعل الكائن، لا كيف يفعله.\n**الوراثة:** صنف يعيد استخدام صنف آخر.\n**تعدد الأشكال:** كائنات مختلفة تستجيب للاستدعاء نفسه كلٌّ بطريقته.\n\nنادراً ما يريد المقابِل التعريفات وحدها، بل يريد أن يراك تستخدمها، لذا يعيد هذا الدرس كتابة كود حقيقي.',
      },
      code: "function fee(method, amount) {\n  if (method === 'card') return amount * 0.02;\n  else if (method === 'wallet') return 1;\n  else if (method === 'cash') return 0;\n  // every new method means editing this function again\n}",
    },
    {
      kind: 'choice',
      text: {
        en: 'Adding "bank transfer" means editing `fee` again. Which SOLID rule does that break?',
        ar: 'إضافة "تحويل بنكي" تعني تعديل `fee` مرة أخرى. أي قاعدة من SOLID يخالفها ذلك؟',
      },
      options: [
        { en: 'Open/closed: open to extension, closed to change', ar: 'المفتوح/المغلق: مفتوح للتوسعة ومغلق للتعديل' },
        { en: 'Liskov substitution: subtypes must fit in', ar: 'إحلال ليسكوف: الأنواع الفرعية يجب أن تحلّ محلها' },
        { en: 'Interface segregation: keep interfaces small', ar: 'فصل الواجهات: اجعل الواجهات صغيرة' },
      ],
      answer: 0,
      hint: {
        en: 'The problem is having to change working code to add something new.',
        ar: 'المشكلة هي الاضطرار لتعديل كود يعمل من أجل إضافة شيء جديد.',
      },
      explain: {
        en: 'The open/closed principle says you should add behaviour by adding code, not by editing code that already works and is tested. Strategy is the usual fix.',
        ar: 'مبدأ المفتوح/المغلق يقول إنك تضيف سلوكاً بإضافة كود، لا بتعديل كود يعمل ومُختبَر. ونمط Strategy هو الحل المعتاد.',
      },
    },
    {
      kind: 'code',
      text: {
        en: 'Write the Strategy version. Each payment method is an object with a `fee(amount)` method, kept in `strategies`. `totalWithFee(method, amount)` looks the method up and returns `amount + fee`. Add `transfer` with a flat fee of 0.5.',
        ar: 'اكتب نسخة Strategy. كل طريقة دفع كائن له الدالة `fee(amount)`، ومحفوظ في `strategies`. والدالة `totalWithFee(method, amount)` تبحث عن الطريقة وتعيد `amount + fee`. أضف `transfer` برسوم ثابتة 0.5.',
      },
      starter:
        "const strategies = {\n  card: { fee: (amount) => amount * 0.02 },\n  wallet: { fee: () => 1 },\n  cash: { fee: () => 0 },\n};\n\nfunction totalWithFee(method, amount) {\n  return amount;\n}\n",
      solution:
        "const strategies = {\n  card: { fee: (amount) => amount * 0.02 },\n  wallet: { fee: () => 1 },\n  cash: { fee: () => 0 },\n  transfer: { fee: () => 0.5 },\n};\n\nfunction totalWithFee(method, amount) {\n  return amount + strategies[method].fee(amount);\n}\n",
      tests: [
        { call: "totalWithFee('card', 100)", expect: 102 },
        { call: "totalWithFee('wallet', 50)", expect: 51 },
        { call: "totalWithFee('cash', 20)", expect: 20 },
        { call: "totalWithFee('transfer', 10)", expect: 10.5 },
      ],
      hint: {
        en: 'Use `strategies[method].fee(amount)`, and add a `transfer` entry that returns 0.5.',
        ar: 'استخدم `strategies[method].fee(amount)`، وأضف مدخلاً باسم `transfer` يعيد 0.5.',
      },
      explain: {
        en: '`totalWithFee` no longer knows any payment method. A new method is one new entry, and nothing that already works is touched. That is polymorphism (each strategy answers `fee` its own way) serving the open/closed rule.',
        ar: 'لم تعد `totalWithFee` تعرف أي طريقة دفع. والطريقة الجديدة مدخل واحد جديد، ولا يُمَسّ شيء يعمل. هذا هو تعدد الأشكال (كل استراتيجية تجيب عن `fee` بطريقتها) في خدمة قاعدة المفتوح/المغلق.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A `Penguin` class extends `Bird`, and `Bird` has a `fly()` method. Penguins cannot fly. What is the better design?',
        ar: 'الصنف `Penguin` يرث من `Bird`، و `Bird` فيه الدالة `fly()`. البطاريق لا تطير. ما التصميم الأفضل؟',
      },
      options: [
        { en: 'Give flying birds a separate ability, used by composition', ar: 'اجعل الطيران قدرة منفصلة تُضاف بالتركيب للطيور الطائرة' },
        { en: 'Override `fly()` in `Penguin` to throw an error', ar: 'أعد تعريف `fly()` في `Penguin` لترمي خطأ' },
        { en: 'Keep it, and never call `fly()` on a penguin', ar: 'أبقِه كما هو، ولا تستدعِ `fly()` على بطريق أبداً' },
      ],
      answer: 0,
      hint: {
        en: 'Code that works with any `Bird` should not crash when it gets a penguin.',
        ar: 'الكود الذي يعمل مع أي `Bird` يجب ألّا يتعطل عندما يتلقى بطريقاً.',
      },
      explain: {
        en: 'Throwing breaks Liskov substitution: a penguin can no longer stand in for a bird. Composition over inheritance fixes it: give a `canFly` part only to the birds that fly.',
        ar: 'رمي الخطأ يخالف مبدأ إحلال ليسكوف: لم يعد البطريق يصلح بديلاً عن الطائر. والتركيب بدل الوراثة يحلّ ذلك: أعطِ جزء الطيران فقط للطيور التي تطير.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'You need exactly one shared connection pool for the whole app. Which pattern do interviewers expect you to name?',
        ar: 'تحتاج مجمّع اتصالات واحداً فقط مشتركاً في التطبيق كله. أي نمط يتوقع المقابِل أن تذكره؟',
      },
      options: ['Singleton', 'Observer', 'Adapter', 'Factory'],
      answer: 0,
      hint: { en: 'The pattern\'s name says how many instances there are.', ar: 'اسم النمط يدل على عدد النسخ.' },
      explain: {
        en: 'Singleton guarantees one instance. Mention its cost too: it is global state, which makes testing harder, so many teams pass the pool in with dependency injection instead.',
        ar: 'Singleton يضمن نسخة واحدة. واذكر عيبه أيضاً: إنه حالة عامة تجعل الاختبار أصعب، لذا تمرّر فرق كثيرة المجمّع عبر حقن الاعتماديات بدلاً منه.',
      },
    },
  ],
};

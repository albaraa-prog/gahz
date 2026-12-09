import type { Lesson } from './types';

export const backendFrameworkBasics: Lesson = {
  id: 'backend-framework-basics',
  tag: 'Backend',
  title: { en: 'How backend frameworks work', ar: 'كيف تعمل أطر الخادم' },
  summary: {
    en: 'Controllers, dependency injection, ORMs and validation, the same ideas in Spring Boot, ASP.NET Core and Laravel.',
    ar: 'المتحكمات وحقن الاعتماديات و ORM والتحقق من المدخلات: الأفكار نفسها في Spring Boot و ASP.NET Core و Laravel.',
  },
  minutes: 14,
  roadmapSteps: ['backend_frameworks'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'Spring Boot, ASP.NET Core and Laravel look different but share one shape:\n**Controller:** maps a URL to a method and turns the result into a response.\n**Service:** holds the business rules.\n**Repository / ORM:** talks to the database.\n\nThe framework creates these objects and passes them to each other. That is **dependency injection**.',
        ar: 'تبدو Spring Boot و ASP.NET Core و Laravel مختلفة لكنها تشترك في شكل واحد:\n**المتحكم:** يربط رابطاً بدالة ويحوّل النتيجة إلى رد.\n**الخدمة:** تحمل قواعد العمل.\n**المستودع / ORM:** يتحدث مع قاعدة البيانات.\n\nالإطار ينشئ هذه الكائنات ويمرّرها لبعضها. وهذا هو **حقن الاعتماديات**.',
      },
      code: '@RestController\nclass BookController {\n  private final BookService books;\n  BookController(BookService books) { this.books = books; } // injected\n\n  @GetMapping("/books/{id}")\n  Book get(@PathVariable long id) { return books.find(id); }\n}',
    },
    {
      kind: 'choice',
      text: {
        en: 'Why does `BookController` receive `BookService` in its constructor instead of writing `new BookService()` itself?',
        ar: 'لماذا يستقبل `BookController` الكائن `BookService` في المُنشئ بدلاً من كتابة `new BookService()` بنفسه؟',
      },
      options: [
        { en: 'Tests can pass in a fake service, and parts stay loosely coupled', ar: 'تستطيع الاختبارات تمرير خدمة وهمية، وتبقى الأجزاء غير مترابطة بشدة' },
        { en: 'Constructors run faster than the `new` keyword in Java', ar: 'المُنشئات تعمل أسرع من الكلمة `new` في Java' },
        { en: 'Java does not allow `new` inside a controller class', ar: 'لا تسمح Java باستخدام `new` داخل صنف متحكم' },
      ],
      answer: 0,
      hint: { en: 'Think about testing the controller without a real database.', ar: 'فكّر في اختبار المتحكم دون قاعدة بيانات حقيقية.' },
      explain: {
        en: 'With injection the controller depends on "a BookService", not on how it is built. In tests you hand it a fake; in production the framework hands it the real one.',
        ar: 'مع الحقن يعتمد المتحكم على "خدمة كتب ما"، لا على طريقة بنائها. في الاختبارات تعطيه نسخة وهمية، وفي الإنتاج يعطيه الإطار النسخة الحقيقية.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A page lists 50 authors and shows each one\'s books. The logs show 51 SQL queries. What is this problem called?',
        ar: 'صفحة تعرض 50 مؤلفاً وكتب كل منهم. تُظهر السجلات 51 استعلام SQL. ما اسم هذه المشكلة؟',
      },
      options: [
        { en: 'The N+1 query problem, fixed with eager loading or a join', ar: 'مشكلة استعلامات N+1، وتُحل بالتحميل المسبق أو بالربط' },
        { en: 'A deadlock between the two tables, fixed with a lock', ar: 'جمود بين الجدولين، ويُحل بقفل' },
        { en: 'A missing primary key, fixed by adding an id column', ar: 'غياب المفتاح الأساسي، ويُحل بإضافة عمود id' },
      ],
      answer: 0,
      hint: { en: 'One query for the list, then one more for each item.', ar: 'استعلام واحد للقائمة، ثم استعلام إضافي لكل عنصر.' },
      explain: {
        en: 'The ORM loads authors (1 query), then lazily loads books per author (50 more). `JOIN FETCH` in JPA, `Include()` in Entity Framework or `with()` in Laravel loads them together.',
        ar: 'يحمّل ORM المؤلفين (استعلام واحد)، ثم يحمّل كتب كل مؤلف عند الحاجة (50 استعلاماً آخر). و `JOIN FETCH` في JPA أو `Include()` في Entity Framework أو `with()` في Laravel تحمّلها معاً.',
      },
    },
    {
      kind: 'code',
      text: {
        en: 'Frameworks validate request bodies before your code runs. Write `validateBook(body)` that returns a list of error messages: `"title is required"` when the title is missing or blank, and `"year must be 1450 or later"` when the year is below 1450. A valid book gives `[]`.',
        ar: 'تتحقق الأطر من جسم الطلب قبل أن يعمل كودك. اكتب `validateBook(body)` التي تعيد قائمة برسائل الأخطاء: `"title is required"` عندما يكون العنوان مفقوداً أو فارغاً، و `"year must be 1450 or later"` عندما تكون السنة أقل من 1450. والكتاب الصحيح يعطي `[]`.',
      },
      starter: 'function validateBook(body) {\n  const errors = [];\n  return errors;\n}\n',
      solution:
        "function validateBook(body) {\n  const errors = [];\n  if (!body.title || body.title.trim() === '') errors.push('title is required');\n  if (body.year < 1450) errors.push('year must be 1450 or later');\n  return errors;\n}\n",
      tests: [
        { call: "validateBook({ title: 'Clean Code', year: 2008 })", expect: [] },
        { call: "validateBook({ title: '  ', year: 2008 })", expect: ['title is required'] },
        { call: "validateBook({ year: 1200 })", expect: ['title is required', 'year must be 1450 or later'] },
      ],
      hint: {
        en: 'Check `!body.title || body.title.trim() === ""` for the title, then `body.year < 1450`, pushing a message for each problem.',
        ar: 'افحص `!body.title || body.title.trim() === ""` للعنوان، ثم `body.year < 1450`، وأضف رسالة لكل مشكلة.',
      },
      explain: {
        en: 'Returning every error at once (not just the first) lets the client fix the whole form. The API sends them with **400 Bad Request**. In Spring this is `@Valid`, in ASP.NET Core model validation, in Laravel `$request->validate()`.',
        ar: 'إعادة كل الأخطاء معاً (لا أولها فقط) تتيح للعميل إصلاح النموذج كاملاً. وترسلها الواجهة مع **400 Bad Request**. وفي Spring هذا هو `@Valid`، وفي ASP.NET Core التحقق من النموذج، وفي Laravel `$request->validate()`.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Where should the rule "members may borrow at most 3 books" live?',
        ar: 'أين يجب أن توضع القاعدة "يستطيع العضو استعارة 3 كتب كحد أقصى"؟',
      },
      options: [
        { en: 'In the service layer, so every caller follows it', ar: 'في طبقة الخدمة، ليلتزم بها كل من يستدعيها' },
        { en: 'In the controller, next to the URL mapping', ar: 'في المتحكم، بجانب ربط الرابط' },
        { en: 'In the HTML form, as a JavaScript check only', ar: 'في نموذج HTML، كفحص JavaScript فقط' },
      ],
      answer: 0,
      hint: { en: 'A mobile app and a web page may both call the same logic.', ar: 'قد يستدعي تطبيق الجوال وصفحة الويب المنطق نفسه.' },
      explain: {
        en: 'Business rules belong in services: controllers just translate HTTP, and browser checks can be skipped by anyone. Then a new API endpoint or a batch job gets the same rule for free.',
        ar: 'قواعد العمل مكانها الخدمات: المتحكمات تترجم HTTP فقط، وفحوص المتصفح يمكن لأي أحد تجاوزها. وهكذا تحصل أي نقطة وصول جديدة أو مهمة دفعية على القاعدة نفسها مجاناً.',
      },
    },
  ],
};

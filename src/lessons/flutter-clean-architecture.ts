import type { Lesson } from './types';

export const flutterCleanArchitecture: Lesson = {
  id: 'flutter-clean-architecture',
  tag: 'Flutter',
  title: { en: 'Clean architecture with Provider', ar: 'المعمارية النظيفة مع Provider' },
  summary: {
    en: 'Split an app into presentation, domain and data, write a use case that is easy to test, and wire it up with Provider.',
    ar: 'قسّم التطبيق إلى طبقات العرض والمجال والبيانات، واكتب حالة استخدام سهلة الاختبار، واربطها بـ Provider.',
  },
  minutes: 15,
  roadmapSteps: ['flutter_architecture'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'Clean architecture keeps three layers apart:\n**Presentation:** widgets and state (Provider, Bloc). Shows data, sends user actions.\n**Domain:** entities and use cases such as `AddTask`. Pure Dart: no Flutter, no HTTP.\n**Data:** repositories that talk to an API or a local database.\n\nDependencies point inwards: presentation and data know about the domain, and the domain knows about neither.',
        ar: 'تفصل المعمارية النظيفة بين ثلاث طبقات:\n**العرض:** الودجات والحالة (Provider أو Bloc). تعرض البيانات وترسل أفعال المستخدم.\n**المجال:** الكيانات وحالات الاستخدام مثل `AddTask`. Dart خالصة: بلا Flutter وبلا HTTP.\n**البيانات:** المستودعات التي تتحدث مع واجهة برمجية أو قاعدة بيانات محلية.\n\nالاعتماديات تتجه إلى الداخل: العرض والبيانات يعرفان المجال، والمجال لا يعرف أياً منهما.',
      },
      code: 'lib/\n  presentation/  tasks_page.dart, tasks_notifier.dart\n  domain/        task.dart, task_repository.dart (abstract), add_task.dart\n  data/          api_task_repository.dart',
    },
    {
      kind: 'choice',
      text: {
        en: 'Where should `abstract class TaskRepository` (the interface) live?',
        ar: 'أين يجب أن يوجد `abstract class TaskRepository` (الواجهة)؟',
      },
      options: [
        { en: 'In the domain layer, implemented in the data layer', ar: 'في طبقة المجال، ويُنفَّذ في طبقة البيانات' },
        { en: 'In the data layer, next to the HTTP client code', ar: 'في طبقة البيانات، بجانب كود عميل HTTP' },
        { en: 'In the presentation layer, inside the widget', ar: 'في طبقة العرض، داخل الودجت' },
      ],
      answer: 0,
      hint: { en: 'The use case needs the interface, and the domain must not depend on data.', ar: 'حالة الاستخدام تحتاج الواجهة، والمجال يجب ألّا يعتمد على البيانات.' },
      explain: {
        en: 'The domain declares what it needs, and the data layer provides it. This is dependency inversion: you can swap the API for a local database, or a fake in tests, without touching the use case.',
        ar: 'يعلن المجال ما يحتاجه، وتوفّره طبقة البيانات. هذا هو عكس الاعتماديات: يمكنك استبدال الواجهة البرمجية بقاعدة بيانات محلية، أو بنسخة وهمية في الاختبارات، دون لمس حالة الاستخدام.',
      },
    },
    {
      kind: 'code',
      text: {
        en: 'Write the `addTask(repo, title)` use case. It trims the title, refuses an empty one by returning `"empty"`, refuses a title already in `repo.titles()` by returning `"duplicate"`, otherwise calls `repo.save(title)` and returns `"ok"`.',
        ar: 'اكتب حالة الاستخدام `addTask(repo, title)`. تقصّ المسافات من العنوان، وترفض العنوان الفارغ بإعادة `"empty"`، وترفض العنوان الموجود في `repo.titles()` بإعادة `"duplicate"`، وإلا تستدعي `repo.save(title)` وتعيد `"ok"`.',
      },
      starter: "function addTask(repo, title) {\n  repo.save(title);\n  return 'ok';\n}\n\nfunction fakeRepo(existing) {\n  const saved = [...existing];\n  return { titles: () => saved, save: (t) => saved.push(t), saved };\n}\n",
      solution:
        "function addTask(repo, title) {\n  const clean = title.trim();\n  if (clean === '') return 'empty';\n  if (repo.titles().includes(clean)) return 'duplicate';\n  repo.save(clean);\n  return 'ok';\n}\n\nfunction fakeRepo(existing) {\n  const saved = [...existing];\n  return { titles: () => saved, save: (t) => saved.push(t), saved };\n}\n",
      tests: [
        { call: "addTask(fakeRepo([]), '  Buy milk ')", expect: 'ok' },
        { call: "(() => { const r = fakeRepo([]); addTask(r, '  Buy milk '); return r.saved; })()", expect: ['Buy milk'] },
        { call: "addTask(fakeRepo(['Gym']), 'Gym')", expect: 'duplicate' },
        { call: "addTask(fakeRepo([]), '   ')", expect: 'empty' },
      ],
      hint: {
        en: 'Trim first, then check empty, then check `repo.titles().includes(clean)`, and only then save.',
        ar: 'قصّ المسافات أولاً، ثم افحص الفراغ، ثم افحص `repo.titles().includes(clean)`، وبعدها فقط احفظ.',
      },
      explain: {
        en: '`fakeRepo` is the kind of fake you inject in tests. The use case never knows whether it talks to an API, SQLite or a fake, so its rules are tested in milliseconds without a device.',
        ar: '`fakeRepo` هو نوع النسخ الوهمية التي تحقنها في الاختبارات. حالة الاستخدام لا تعرف أبداً هل تتحدث مع واجهة برمجية أم SQLite أم نسخة وهمية، فتُختبر قواعدها في أجزاء من الثانية دون جهاز.',
      },
    },
    {
      kind: 'blank',
      text: {
        en: 'Complete the Provider wiring: the notifier tells listeners when tasks change, and the page rebuilds.',
        ar: 'أكمل ربط Provider: يُخطر الـ notifier المستمعين عندما تتغير المهام، فيُعاد بناء الصفحة.',
      },
      template:
        'class TasksNotifier extends ___ {\n  final List<Task> tasks = [];\n\n  void add(Task task) {\n    tasks.add(task);\n    ___();\n  }\n}\n\n// in the widget\nfinal tasks = context.watch<TasksNotifier>().tasks;',
      answers: ['ChangeNotifier', 'notifyListeners'],
      distractors: ['StatelessWidget', 'setState', 'StreamController'],
      hint: {
        en: 'Provider\'s simplest state class, and the method that announces a change.',
        ar: 'أبسط صنف حالة في Provider، والدالة التي تعلن عن التغيير.',
      },
      explain: {
        en: '`notifyListeners()` makes every widget that called `context.watch<TasksNotifier>()` rebuild. Use `context.read` in button handlers, where you want to call a method without rebuilding.',
        ar: '`notifyListeners()` تجعل كل ودجت استدعى `context.watch<TasksNotifier>()` يُعاد بناؤه. واستخدم `context.read` في معالجات الأزرار حيث تريد استدعاء دالة دون إعادة بناء.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Which test checks the "duplicate title" rule fastest and most reliably?',
        ar: 'أي اختبار يفحص قاعدة "العنوان المكرر" بأسرع وأوثق طريقة؟',
      },
      options: [
        { en: 'A unit test of the use case with a fake repository', ar: 'اختبار وحدة لحالة الاستخدام مع مستودع وهمي' },
        { en: 'An integration test on a real phone and real API', ar: 'اختبار تكامل على هاتف حقيقي وواجهة حقيقية' },
        { en: 'A widget test that taps through the whole page', ar: 'اختبار ودجت ينقر على الصفحة كاملة' },
      ],
      answer: 0,
      hint: { en: 'The rule lives in the domain layer.', ar: 'القاعدة تعيش في طبقة المجال.' },
      explain: {
        en: 'Test each rule at the lowest layer that owns it. Add a few widget tests for screens and one or two integration tests for whole flows: the testing pyramid.',
        ar: 'اختبر كل قاعدة في أدنى طبقة تملكها. ثم أضف بعض اختبارات الودجات للشاشات، واختبار تكامل أو اثنين للمسارات الكاملة: هذا هو هرم الاختبارات.',
      },
    },
  ],
};

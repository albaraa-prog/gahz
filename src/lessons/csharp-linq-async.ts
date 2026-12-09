import type { Lesson } from './types';

export const csharpLinqAsync: Lesson = {
  id: 'csharp-linq-async',
  tag: 'C#',
  title: { en: 'C# essentials: types, LINQ and async', ar: 'أساسيات C#: الأنواع و LINQ و async' },
  summary: {
    en: 'Structs versus classes, querying lists with LINQ, and async/await without freezing the app.',
    ar: 'البُنى مقابل الأصناف، والاستعلام عن القوائم بـ LINQ، و async/await دون تجميد التطبيق.',
  },
  minutes: 14,
  roadmapSteps: ['csharp'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'C# has two kinds of types:\n**Classes** are reference types. Assigning one copies the reference, so both variables point at the same object.\n**Structs** are value types. Assigning one copies the whole value.\n\nTry every snippet in this lesson on dotnetfiddle.net or with `dotnet new console`.',
        ar: 'في C# نوعان من الأنواع:\n**الأصناف** أنواع مرجعية. إسناد أحدها ينسخ المرجع، فيشير المتغيّران إلى الكائن نفسه.\n**البُنى (structs)** أنواع قيمية. إسناد إحداها ينسخ القيمة كاملة.\n\nجرّب كل مقتطف في هذا الدرس على dotnetfiddle.net أو بـ `dotnet new console`.',
      },
      code: 'struct Point { public int X; }\nclass Box { public int X; }\n\nvar p1 = new Point { X = 1 }; var p2 = p1; p2.X = 9;\nvar b1 = new Box { X = 1 };   var b2 = b1; b2.X = 9;\n\nConsole.WriteLine($"{p1.X} {b1.X}");',
    },
    {
      kind: 'choice',
      text: { en: 'What does the code above print?', ar: 'ماذا يطبع الكود أعلاه؟' },
      options: ['1 9', '9 9', '1 1', '9 1'],
      answer: 0,
      hint: { en: 'Which assignment copied the value, and which copied a reference?', ar: 'أي إسناد نسخ القيمة، وأيهما نسخ مرجعاً؟' },
      explain: {
        en: '`p2` is a separate copy of the struct, so `p1.X` stays 1. `b2` points at the same Box as `b1`, so the change shows through both. Use structs for small, immutable values such as a point or a money amount.',
        ar: '`p2` نسخة منفصلة من البنية، فيبقى `p1.X` مساوياً 1. أما `b2` فيشير إلى الصندوق نفسه الذي يشير إليه `b1`، فيظهر التغيير في الاثنين. استخدم البُنى للقيم الصغيرة الثابتة مثل نقطة أو مبلغ مالي.',
      },
    },
    {
      kind: 'blank',
      text: {
        en: 'Complete the LINQ query: the names of the three cheapest products in stock.',
        ar: 'أكمل استعلام LINQ: أسماء أرخص ثلاثة منتجات متوفرة.',
      },
      template: 'var names = products\n    .___(p => p.InStock)\n    .___(p => p.Price)\n    .Take(3)\n    .___(p => p.Name)\n    .ToList();',
      answers: ['Where', 'OrderBy', 'Select'],
      distractors: ['Filter', 'SortBy', 'Map'],
      hint: {
        en: 'LINQ uses SQL-like names: filter with one, sort with another, pick a field with a third.',
        ar: 'تستخدم LINQ أسماء تشبه SQL: واحد للتصفية، وآخر للترتيب، وثالث لاختيار حقل.',
      },
      explain: {
        en: '`Where` filters, `OrderBy` sorts, `Select` maps. `Filter`, `SortBy` and `Map` are the JavaScript-style names, not C#. Nothing runs until `ToList()`: LINQ is lazy until you ask for the results.',
        ar: '`Where` تصفّي، و `OrderBy` ترتّب، و `Select` تحوّل. أما `Filter` و `SortBy` و `Map` فأسماء على طريقة JavaScript لا C#. ولا يُنفَّذ شيء حتى `ToList()`: فـ LINQ كسولة حتى تطلب النتائج.',
      },
    },
    {
      kind: 'order',
      text: {
        en: 'Put this async method in order. It downloads a page and returns its length without blocking the thread.',
        ar: 'رتّب هذه الدالة غير المتزامنة. إنها تنزّل صفحة وتعيد طولها دون حجب الخيط.',
      },
      lines: [
        'static async Task<int> PageLengthAsync(string url)',
        '{',
        '    using var client = new HttpClient();',
        '    string html = await client.GetStringAsync(url);',
        '    return html.Length;',
        '}',
      ],
      hint: { en: 'Signature, open brace, create the client, await the download, return.', ar: 'التوقيع، ثم القوس، ثم إنشاء العميل، ثم انتظار التنزيل، ثم الإرجاع.' },
      explain: {
        en: 'An `async` method returns a `Task<T>`, and `await` frees the thread while waiting for the network. In real apps share one `HttpClient` (or use `IHttpClientFactory`) instead of creating one per call.',
        ar: 'تعيد الدالة `async` قيمة `Task<T>`، و `await` تحرّر الخيط أثناء انتظار الشبكة. وفي التطبيقات الحقيقية شارك `HttpClient` واحداً (أو استخدم `IHttpClientFactory`) بدلاً من إنشاء واحد لكل استدعاء.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A button handler calls `LoadData().Result` and the window freezes forever. Why?',
        ar: 'معالج زر يستدعي `LoadData().Result` فتتجمد النافذة إلى الأبد. لماذا؟',
      },
      options: [
        { en: '`.Result` blocks the UI thread the task needs to finish', ar: '`.Result` تحجب خيط الواجهة الذي تحتاجه المهمة لتنتهي' },
        { en: '`LoadData` was missing the `static` keyword', ar: '`LoadData` كانت تنقصها الكلمة `static`' },
        { en: 'Tasks cannot be started from a button handler', ar: 'لا يمكن بدء المهام من معالج زر' },
      ],
      answer: 0,
      hint: { en: 'The task wants to come back to the UI thread, which is waiting for the task.', ar: 'المهمة تريد العودة إلى خيط الواجهة، الذي ينتظر المهمة.' },
      explain: {
        en: 'This is the classic sync-over-async deadlock. Make the handler `async void` and write `await LoadData()`. "Async all the way down" is the rule.',
        ar: 'هذا هو الجمود الكلاسيكي لاستخدام المتزامن فوق غير المتزامن. اجعل المعالج `async void` واكتب `await LoadData()`. والقاعدة: "غير متزامن على طول الطريق".',
      },
    },
    {
      kind: 'code',
      text: {
        en: 'LINQ\'s `GroupBy` has a direct JavaScript cousin. Write `countByCategory(products)` that returns an object mapping each category to how many products it has, like `GroupBy(p => p.Category).ToDictionary(g => g.Key, g => g.Count())`.',
        ar: 'لدالة `GroupBy` في LINQ قريب مباشر في JavaScript. اكتب `countByCategory(products)` التي تعيد كائناً يربط كل فئة بعدد منتجاتها، مثل `GroupBy(p => p.Category).ToDictionary(g => g.Key, g => g.Count())`.',
      },
      starter: 'function countByCategory(products) {\n  return {};\n}\n',
      solution:
        'function countByCategory(products) {\n  const counts = {};\n  for (const p of products) counts[p.category] = (counts[p.category] ?? 0) + 1;\n  return counts;\n}\n',
      tests: [
        { call: "countByCategory([{ category: 'books' }, { category: 'games' }, { category: 'books' }])", expect: { books: 2, games: 1 } },
        { call: 'countByCategory([])', expect: {} },
      ],
      hint: { en: 'Loop once and add 1 to `counts[p.category]`, starting from 0.', ar: 'كرّر مرة واحدة وأضف 1 إلى `counts[p.category]` بدءاً من 0.' },
      explain: {
        en: 'Grouping and counting is one of the most common LINQ questions. Knowing the idea in both languages helps when an interview lets you pick the language.',
        ar: 'التجميع والعدّ من أكثر أسئلة LINQ شيوعاً. ومعرفة الفكرة في اللغتين تفيدك عندما تسمح لك المقابلة باختيار اللغة.',
      },
    },
  ],
};

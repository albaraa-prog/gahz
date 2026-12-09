import type { Lesson } from './types';

export const systemsConcurrencyPaths: Lesson = {
  id: 'systems-concurrency-paths',
  tag: 'Systems',
  title: { en: 'Concurrency, memory and shortest paths', ar: 'التزامن والذاكرة وأقصر المسارات' },
  summary: {
    en: 'Race conditions and deadlocks, why dynamic arrays double, and Dijkstra\'s algorithm written by you.',
    ar: 'حالات السباق والجمود، ولماذا تتضاعف المصفوفات الديناميكية، وخوارزمية Dijkstra تكتبها بنفسك.',
  },
  minutes: 16,
  roadmapSteps: ['systems'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'A **process** is a running program with its own memory. A **thread** runs inside a process and shares that memory with the other threads.\n\nSharing is fast but risky: `count += 1` is really three steps (read, add, write). If two threads interleave those steps, one update is lost. That is a **race condition**, and a **lock** makes the three steps happen as one.',
        ar: '**العملية** برنامج قيد التشغيل له ذاكرته الخاصة. و**الخيط** يعمل داخل العملية ويتشارك ذاكرتها مع الخيوط الأخرى.\n\nالمشاركة سريعة لكنها خطرة: `count += 1` هي في الحقيقة ثلاث خطوات (قراءة، جمع، كتابة). وإن تداخلت خطوات خيطين ضاع أحد التحديثين. هذه **حالة سباق**، و**القفل** يجعل الخطوات الثلاث تحدث كخطوة واحدة.',
      },
      code: 'thread A: read count (5)\nthread B: read count (5)\nthread A: write 6\nthread B: write 6   # one increment is lost',
    },
    {
      kind: 'choice',
      text: {
        en: 'Thread 1 holds lock A and waits for lock B. Thread 2 holds lock B and waits for lock A. What is the standard fix?',
        ar: 'الخيط 1 يمسك القفل A وينتظر القفل B. والخيط 2 يمسك القفل B وينتظر القفل A. ما الحل المعتاد؟',
      },
      options: [
        { en: 'Make every thread take the locks in the same order', ar: 'اجعل كل الخيوط تأخذ الأقفال بالترتيب نفسه' },
        { en: 'Add more threads so one of them can finish first', ar: 'أضف خيوطاً أكثر ليتمكن أحدها من الانتهاء أولاً' },
        { en: 'Remove the locks so neither thread ever waits', ar: 'أزل الأقفال حتى لا ينتظر أي خيط أبداً' },
      ],
      answer: 0,
      hint: { en: 'The wait forms a circle. How do you stop a circle from forming?', ar: 'الانتظار يشكّل دائرة. كيف تمنع تشكّل الدائرة؟' },
      explain: {
        en: 'This is a deadlock. If all threads lock A before B, no thread can hold B while waiting for A, so the circle cannot form. Removing the locks brings the race condition back.',
        ar: 'هذا جمود (deadlock). إن أخذت كل الخيوط القفل A قبل B، فلن يمسك أي خيط B وهو ينتظر A، فلا تتشكّل الدائرة. أما إزالة الأقفال فتعيد حالة السباق.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A dynamic array (like a Python list) doubles its capacity when full. Copying is O(n). What is the average cost of one append?',
        ar: 'المصفوفة الديناميكية (مثل قائمة Python) تضاعف سعتها عندما تمتلئ. والنسخ كلفته O(n). ما متوسط كلفة إضافة عنصر واحد؟',
      },
      options: ['O(1) amortized', 'O(n) every time', 'O(log n)', 'O(n²) overall'],
      answer: 0,
      hint: { en: 'Copies happen at sizes 1, 2, 4, 8, … Add them up for n appends.', ar: 'يحدث النسخ عند الأحجام 1، 2، 4، 8، … اجمعها لـ n إضافة.' },
      explain: {
        en: 'For n appends the copies total 1 + 2 + 4 + … < 2n, so spread over n appends that is a constant each. If the array grew by a fixed 10 slots instead, the total would be O(n²).',
        ar: 'لـ n إضافة يكون مجموع النسخ 1 + 2 + 4 + … < 2n، فإذا وُزّع على n إضافة صار ثابتاً لكل منها. ولو كبرت المصفوفة بعشر خانات ثابتة بدلاً من ذلك لصار المجموع O(n²).',
      },
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'Write Dijkstra\'s algorithm. `shortest(graph, start, goal)` gets a dict like `{"A": {"B": 4, "C": 1}}` (edge weights) and returns the length of the shortest path, or `-1` if there is none. `heapq` is imported for you.',
        ar: 'اكتب خوارزمية Dijkstra. تستقبل `shortest(graph, start, goal)` قاموساً مثل `{"A": {"B": 4, "C": 1}}` (أوزان الحواف) وتعيد طول أقصر مسار، أو `-1` إن لم يوجد. وقد استوردنا `heapq` لك.',
      },
      starter:
        'import heapq\n\ndef shortest(graph, start, goal):\n    # keep a heap of (distance, node) and always expand the closest node\n    return -1\n',
      solution:
        'import heapq\n\ndef shortest(graph, start, goal):\n    heap = [(0, start)]\n    seen = set()\n    while heap:\n        dist, node = heapq.heappop(heap)\n        if node == goal:\n            return dist\n        if node in seen:\n            continue\n        seen.add(node)\n        for neighbour, weight in graph.get(node, {}).items():\n            if neighbour not in seen:\n                heapq.heappush(heap, (dist + weight, neighbour))\n    return -1\n',
      tests: [
        { call: 'shortest({"A": {"B": 4, "C": 1}, "C": {"B": 2}, "B": {"D": 1}}, "A", "D")', expect: 4 },
        { call: 'shortest({"A": {"B": 1}}, "A", "Z")', expect: -1 },
        { call: 'shortest({"A": {"B": 7}}, "A", "A")', expect: 0 },
      ],
      hint: {
        en: 'Pop the smallest `(dist, node)` from the heap. Stop when it is the goal; skip nodes you have seen; push each neighbour with `dist + weight`.',
        ar: 'أخرج أصغر `(dist, node)` من الكومة. توقف عندما يكون الهدف، وتجاوز العقد التي رأيتها، وأضف كل جار مع `dist + weight`.',
      },
      explain: {
        en: 'Because the heap always gives the closest unvisited node, the first time you pop the goal its distance is final. With a heap this runs in O((V + E) log V). It only works with non-negative weights.',
        ar: 'لأن الكومة تعطي دائماً أقرب عقدة لم تُزر، فأول مرة تُخرج فيها الهدف تكون مسافته نهائية. ومع الكومة يعمل في O((V + E) log V). ولا يصلح إلا مع الأوزان غير السالبة.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A web server handles 1,000 slow network calls. Why do many servers use async I/O instead of one thread per call?',
        ar: 'خادم ويب يعالج 1,000 استدعاء شبكي بطيء. لماذا تستخدم خوادم كثيرة الإدخال/الإخراج غير المتزامن بدلاً من خيط لكل استدعاء؟',
      },
      options: [
        { en: 'Waiting threads cost memory; async waits without a thread each', ar: 'الخيوط المنتظرة تستهلك ذاكرة؛ والانتظار غير المتزامن لا يحتاج خيطاً لكل استدعاء' },
        { en: 'Async code makes each network call travel faster', ar: 'الكود غير المتزامن يجعل كل استدعاء شبكي ينتقل أسرع' },
        { en: 'Threads cannot make network calls in most languages', ar: 'الخيوط لا تستطيع إجراء استدعاءات شبكية في معظم اللغات' },
      ],
      answer: 0,
      hint: { en: 'Most of the time is spent waiting, not computing.', ar: 'معظم الوقت يُقضى في الانتظار لا في الحساب.' },
      explain: {
        en: 'Each thread needs its own stack (often around 1 MB), so 1,000 waiting threads waste memory and switching time. An event loop parks waiting calls and runs whichever is ready. The network is not any faster.',
        ar: 'كل خيط يحتاج مكدساً خاصاً (نحو 1 ميغابايت غالباً)، فتهدر 1,000 خيط منتظر الذاكرة ووقت التبديل. أما حلقة الأحداث فتركن الاستدعاءات المنتظرة وتشغّل الجاهز منها. والشبكة نفسها لا تصبح أسرع.',
      },
    },
  ],
};

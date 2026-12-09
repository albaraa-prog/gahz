import type { Lesson } from './types';

export const frontendHtmlCssReact: Lesson = {
  id: 'frontend-html-css-react',
  tag: 'Frontend',
  title: { en: 'HTML, CSS and React essentials', ar: 'أساسيات HTML و CSS و React' },
  summary: {
    en: 'Accessible forms, Flexbox layout, CSS specificity and React state: the frontend topics interviews test most.',
    ar: 'النماذج سهلة الوصول وتخطيط Flexbox وأولوية CSS وحالة React: أكثر مواضيع الواجهات الأمامية في المقابلات.',
  },
  minutes: 15,
  roadmapSteps: ['frontend'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'A web page has three layers:\n**HTML** says what things are (a heading, a button, a form).\n**CSS** says how they look and where they sit.\n**JavaScript** (often with React) says how they react to the user.\n\nGood HTML comes first: screen readers, search engines and keyboards all depend on it.',
        ar: 'لصفحة الويب ثلاث طبقات:\n**HTML** تحدد ماهية العناصر (عنوان، زر، نموذج).\n**CSS** تحدد شكلها ومكانها.\n**JavaScript** (ومعها React غالباً) تحدد كيف تستجيب للمستخدم.\n\nتأتي HTML الجيدة أولاً: قارئات الشاشة ومحركات البحث ولوحة المفاتيح كلها تعتمد عليها.',
      },
      code: '<label for="email">Email</label>\n<input id="email" type="email" required>\n<button type="submit">Sign up</button>',
    },
    {
      kind: 'choice',
      text: {
        en: 'A clickable `<div>` opens a menu. Why do accessibility reviews ask for a `<button>` instead?',
        ar: 'عنصر `<div>` قابل للنقر يفتح قائمة. لماذا تطلب مراجعات إتاحة الوصول استخدام `<button>` بدلاً منه؟',
      },
      options: [
        { en: 'A button works with the keyboard and screen readers by default', ar: 'الزر يعمل مع لوحة المفاتيح وقارئات الشاشة تلقائياً' },
        { en: 'A button always renders faster than a div in every browser', ar: 'الزر يُرسم دائماً أسرع من div في كل المتصفحات' },
        { en: 'A div cannot have a click listener attached to it in HTML5', ar: 'لا يمكن ربط مستمع نقر بعنصر div في HTML5' },
      ],
      answer: 0,
      hint: { en: 'Try reaching a div with the Tab key.', ar: 'جرّب الوصول إلى div بمفتاح Tab.' },
      explain: {
        en: 'A `<button>` can be focused with Tab, pressed with Enter or Space, and is announced as a button. A div needs `tabindex`, a role and key handlers to match it, and usually some are forgotten.',
        ar: 'يمكن الوصول إلى `<button>` بمفتاح Tab والضغط عليه بـ Enter أو المسافة، ويُعلن عنه كزر. أما div فيحتاج `tabindex` ودوراً ومعالجات للمفاتيح ليضاهيه، وغالباً يُنسى بعضها.',
      },
    },
    {
      kind: 'blank',
      text: {
        en: 'Complete the CSS so the three cards sit in a row, spaced evenly, and wrap onto a new line on narrow screens.',
        ar: 'أكمل CSS لتصطف البطاقات الثلاث في صف بمسافات متساوية، وتنتقل إلى سطر جديد على الشاشات الضيقة.',
      },
      template: '.cards {\n  display: ___;\n  flex-wrap: ___;\n  gap: 16px;\n}\n.card { flex: 1 1 240px; }',
      answers: ['flex', 'wrap'],
      distractors: ['block', 'nowrap', 'inline'],
      hint: {
        en: 'Turn the container into a flex container, then allow it to wrap.',
        ar: 'حوّل الحاوية إلى حاوية flex، ثم اسمح لها بالالتفاف.',
      },
      explain: {
        en: '`display: flex` lines the children up in a row, `flex-wrap: wrap` lets them move to a new line, and `flex: 1 1 240px` means "start at 240px, grow and shrink as needed". That is a responsive layout without a single media query.',
        ar: '`display: flex` يصفّ العناصر في صف، و `flex-wrap: wrap` يسمح بانتقالها إلى سطر جديد، و `flex: 1 1 240px` تعني "ابدأ بعرض 240px وتمدد وتقلّص حسب الحاجة". هذا تخطيط متجاوب دون أي استعلام وسائط.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Which colour does the paragraph get?',
        ar: 'أي لون تأخذه الفقرة؟',
      },
      code: '<p id="intro" class="note">Hello</p>\n\n#intro { color: blue; }\n.note  { color: green; }\np      { color: red; }',
      options: [
        { en: 'Blue, because an id is the most specific selector', ar: 'أزرق، لأن id هو المحدّد الأكثر أولوية' },
        { en: 'Red, because the last rule in the file always wins', ar: 'أحمر، لأن القاعدة الأخيرة في الملف تفوز دائماً' },
        { en: 'Green, because a class beats both ids and tags', ar: 'أخضر، لأن الصنف يتفوق على id والوسوم معاً' },
      ],
      answer: 0,
      hint: {
        en: 'Specificity: ids beat classes, and classes beat element names. Order only breaks ties.',
        ar: 'الأولوية: id يتفوق على الصنف، والصنف يتفوق على اسم العنصر. والترتيب يحسم التعادل فقط.',
      },
      explain: {
        en: 'Specificity is compared before order: id (1,0,0) beats class (0,1,0), which beats element (0,0,1). "Last rule wins" only applies when two selectors have the same specificity.',
        ar: 'تُقارَن الأولوية قبل الترتيب: id (1,0,0) يتفوق على الصنف (0,1,0) الذي يتفوق على العنصر (0,0,1). و"القاعدة الأخيرة تفوز" تنطبق فقط عند تساوي الأولوية.',
      },
    },
    {
      kind: 'code',
      text: {
        en: 'In React you keep the to-do list and the chosen filter in state, and work out what to show from them. Write `visibleTodos(todos, filter)` where filter is `"all"`, `"done"` or `"open"`.',
        ar: 'في React تحفظ قائمة المهام والتصفية المختارة في الحالة، وتستنتج منهما ما يُعرض. اكتب `visibleTodos(todos, filter)` حيث التصفية `"all"` أو `"done"` أو `"open"`.',
      },
      starter: 'function visibleTodos(todos, filter) {\n  return todos;\n}\n',
      solution:
        "function visibleTodos(todos, filter) {\n  if (filter === 'done') return todos.filter((todo) => todo.done);\n  if (filter === 'open') return todos.filter((todo) => !todo.done);\n  return todos;\n}\n",
      tests: [
        { call: "visibleTodos([{ text: 'a', done: true }, { text: 'b', done: false }], 'done').length", expect: 1 },
        { call: "visibleTodos([{ text: 'a', done: true }, { text: 'b', done: false }], 'open')[0].text", expect: 'b' },
        { call: "visibleTodos([{ text: 'a', done: true }, { text: 'b', done: false }], 'all').length", expect: 2 },
      ],
      hint: {
        en: 'Use `todos.filter(...)` with `todo.done` for "done" and `!todo.done` for "open".',
        ar: 'استخدم `todos.filter(...)` مع `todo.done` لـ "done" و `!todo.done` لـ "open".',
      },
      explain: {
        en: 'Keep only the source data in `useState` and derive the rest while rendering. Storing the filtered list in state too is a common bug: the two copies drift apart.',
        ar: 'احفظ البيانات الأصلية فقط في `useState` واستنتج الباقي أثناء العرض. وحفظ القائمة المصفّاة في الحالة أيضاً خطأ شائع: تبتعد النسختان عن بعضهما مع الوقت.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'This effect fetches the user whenever `userId` changes. What belongs in the empty array?',
        ar: 'هذا التأثير يجلب المستخدم كلما تغيّر `userId`. ماذا يوضع في المصفوفة الفارغة؟',
      },
      code: 'useEffect(() => {\n  fetch(`/api/users/${userId}`).then(/* … */);\n}, [ /* ? */ ]);',
      options: [
        { en: '`userId`, so it runs again when the id changes', ar: '`userId`، ليعمل مجدداً عندما يتغيّر الرقم' },
        { en: 'Nothing, so it runs exactly once on first render', ar: 'لا شيء، ليعمل مرة واحدة فقط عند أول عرض' },
        { en: '`fetch`, so it reruns when the network changes', ar: '`fetch`، ليعمل مجدداً عندما تتغير الشبكة' },
      ],
      answer: 0,
      hint: { en: 'List every value from the component that the effect reads.', ar: 'اذكر كل قيمة من المكوّن يقرؤها التأثير.' },
      explain: {
        en: 'The dependency array tells React when to re-run the effect. With `[]` it would keep showing the first user after `userId` changes, a stale-data bug interviewers like to ask about.',
        ar: 'مصفوفة الاعتماديات تخبر React متى يعيد تشغيل التأثير. ومع `[]` سيستمر في عرض المستخدم الأول بعد تغيّر `userId`، وهو خطأ بيانات قديمة يحب المقابلون السؤال عنه.',
      },
    },
  ],
};

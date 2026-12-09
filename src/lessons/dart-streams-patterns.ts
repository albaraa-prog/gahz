import type { Lesson } from './types';

export const dartStreamsPatterns: Lesson = {
  id: 'dart-streams-patterns',
  tag: 'Dart',
  title: { en: 'Dart 3 patterns, records and streams', ar: 'الأنماط والسجلات والتدفقات في Dart 3' },
  summary: {
    en: 'Return two values with a record, branch with switch patterns, and build a countdown with a Stream.',
    ar: 'أعد قيمتين بسجل، وتفرّع بأنماط switch، وابنِ عدّاً تنازلياً بـ Stream.',
  },
  minutes: 14,
  roadmapSteps: ['flutter_core'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'Dart 3 added **records**, small groups of values with no class needed, and **patterns**, which take them apart, as in the code below.\n\nA **Future** gives one value later. A **Stream** gives many values over time: clicks, chat messages, a timer.',
        ar: 'أضافت Dart 3 **السجلات**، وهي مجموعات صغيرة من القيم دون حاجة إلى صنف، و**الأنماط** التي تفكّكها، كما في الكود أدناه.\n\n**Future** يعطي قيمة واحدة لاحقاً. و**Stream** يعطي قيماً كثيرة مع الوقت: نقرات، رسائل دردشة، مؤقت.',
      },
      code: "(String, int) user() => ('Sara', 24);\n\nfinal (name, age) = user();\nprint('$name is $age'); // Sara is 24",
    },
    {
      kind: 'choice',
      text: { en: 'What does this print?', ar: 'ماذا يطبع هذا الكود؟' },
      code: "String describe(Object value) => switch (value) {\n  int n when n < 0 => 'negative',\n  int() => 'number',\n  String s => 'text of ${s.length}',\n  _ => 'other',\n};\n\nprint(describe('Gahz'));",
      options: ['text of 4', 'number', 'other', 'negative'],
      answer: 0,
      hint: { en: 'Cases are tried from the top. Which one matches a String?', ar: 'تُجرَّب الحالات من الأعلى. أيها يطابق String؟' },
      explain: {
        en: '`String s` matches and binds the value to `s`, so it prints "text of 4". `_` is the catch-all, and `when` adds an extra condition (a guard) to a case.',
        ar: '`String s` يطابق ويربط القيمة بـ `s`، فيطبع "text of 4". و `_` تلتقط كل ما تبقى، و `when` تضيف شرطاً إضافياً (حارساً) للحالة.',
      },
    },
    {
      kind: 'blank',
      text: {
        en: 'Complete a stream that counts down from `from` to 0, one number per second.',
        ar: 'أكمل تدفقاً يعدّ تنازلياً من `from` إلى 0، رقماً كل ثانية.',
      },
      template:
        'Stream<int> countdown(int from) ___ {\n  for (var i = from; i >= 0; i--) {\n    await Future.delayed(const Duration(seconds: 1));\n    ___ i;\n  }\n}',
      answers: ['async*', 'yield'],
      distractors: ['async', 'return', 'sync*'],
      hint: {
        en: 'A function that produces a Stream is marked with a star, and sends each value with a keyword other than return.',
        ar: 'الدالة التي تنتج Stream تُعلَّم بنجمة، وترسل كل قيمة بكلمة غير return.',
      },
      explain: {
        en: '`async*` makes a stream generator and `yield` emits one value without ending the function. `return` would stop after the first number. Show it on screen with `StreamBuilder`.',
        ar: '`async*` تجعل الدالة مولّد تدفق، و `yield` تُصدر قيمة واحدة دون إنهاء الدالة. أما `return` فتتوقف بعد الرقم الأول. واعرضه على الشاشة بـ `StreamBuilder`.',
      },
    },
    {
      kind: 'code',
      text: {
        en: 'Streams are often transformed before they reach the UI. Using plain arrays to practise the same idea, write `evenSquares(values)` that keeps the even numbers and returns their squares, in order.',
        ar: 'غالباً ما تُحوَّل التدفقات قبل أن تصل إلى الواجهة. وللتدرّب على الفكرة نفسها بمصفوفات عادية، اكتب `evenSquares(values)` التي تُبقي الأعداد الزوجية وتعيد مربعاتها بالترتيب.',
      },
      starter: 'function evenSquares(values) {\n  return values.map((v) => v * v);\n}\n',
      solution: 'function evenSquares(values) {\n  return values.filter((v) => v % 2 === 0).map((v) => v * v);\n}\n',
      tests: [
        { call: 'evenSquares([1, 2, 3, 4])', expect: [4, 16] },
        { call: 'evenSquares([5, 7])', expect: [] },
        { call: 'evenSquares([0, 6])', expect: [0, 36] },
      ],
      hint: { en: '`filter` first, then `map`.', ar: '`filter` أولاً، ثم `map`.' },
      explain: {
        en: 'Dart streams have the same tools: `stream.where((v) => v.isEven).map((v) => v * v)`. Each value flows through as it arrives instead of all at once.',
        ar: 'لتدفقات Dart الأدوات نفسها: `stream.where((v) => v.isEven).map((v) => v * v)`. وتمر كل قيمة عند وصولها بدلاً من مرورها دفعة واحدة.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'You reorder a list of stateful items and their checkboxes stay in the old positions. What fixes it?',
        ar: 'أعدت ترتيب قائمة عناصر ذات حالة فبقيت خانات الاختيار في مواضعها القديمة. ما الحل؟',
      },
      options: [
        { en: 'Give each item a `ValueKey` with its id', ar: 'أعطِ كل عنصر `ValueKey` يحمل رقمه' },
        { en: 'Call `setState` twice after reordering', ar: 'استدعِ `setState` مرتين بعد إعادة الترتيب' },
        { en: 'Make every item a `StatelessWidget`', ar: 'اجعل كل عنصر `StatelessWidget`' },
      ],
      answer: 0,
      hint: { en: 'Flutter matches old and new widgets by type and position unless told otherwise.', ar: 'يطابق Flutter الودجات القديمة والجديدة بالنوع والموضع ما لم يُخبَر بغير ذلك.' },
      explain: {
        en: 'Without keys, Flutter reuses the State at each position, so the state stays put while the data moves. A `ValueKey(item.id)` tells it which State belongs to which item.',
        ar: 'دون مفاتيح يعيد Flutter استخدام الحالة في كل موضع، فتبقى الحالة مكانها بينما تتحرك البيانات. و `ValueKey(item.id)` يخبره أي حالة تخص أي عنصر.',
      },
    },
  ],
};

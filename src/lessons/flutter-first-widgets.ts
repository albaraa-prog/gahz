import type { Lesson } from './types';

export const flutterFirstWidgets: Lesson = {
  id: 'flutter-first-widgets',
  tag: 'Flutter',
  title: { en: 'Your first Flutter widgets', ar: 'أولى ودجات Flutter' },
  summary: {
    en: 'Stateless and stateful widgets, Row and Column, setState and async Dart, practised on a tip calculator.',
    ar: 'الودجات عديمة الحالة وذات الحالة، و Row و Column، و setState و Dart غير المتزامن، بالتطبيق على حاسبة إكرامية.',
  },
  minutes: 15,
  roadmapSteps: ['flutter_basics'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'In Flutter **everything on screen is a widget**: text, padding, a button, the whole page.\nA **StatelessWidget** only shows what it is given.\nA **StatefulWidget** keeps data that can change, and calls `setState` to redraw.\n\nYou can run every snippet here on dartpad.dev without installing anything.',
        ar: 'في Flutter **كل ما على الشاشة ودجت**: النص والهوامش والزر والصفحة كلها.\n**StatelessWidget** يعرض فقط ما يُعطى له.\n**StatefulWidget** يحتفظ ببيانات قابلة للتغيير، ويستدعي `setState` لإعادة الرسم.\n\nيمكنك تشغيل كل مقتطف هنا على dartpad.dev دون تثبيت أي شيء.',
      },
      code: "class Greeting extends StatelessWidget {\n  const Greeting({super.key, required this.name});\n  final String name;\n\n  @override\n  Widget build(BuildContext context) => Text('Hello $name');\n}",
    },
    {
      kind: 'blank',
      text: {
        en: 'Complete the counter so the number on screen goes up when the button is pressed.',
        ar: 'أكمل العدّاد ليزيد الرقم على الشاشة عند الضغط على الزر.',
      },
      template:
        "class _CounterState extends State<Counter> {\n  int count = 0;\n\n  @override\n  Widget build(BuildContext context) {\n    return ElevatedButton(\n      onPressed: () => ___(() => count++),\n      child: Text('$count'),\n    );\n  }\n}",
      answers: ['setState'],
      distractors: ['build', 'notify', 'refresh'],
      hint: { en: 'Changing `count` alone does not redraw. Which call tells Flutter to rebuild?', ar: 'تغيير `count` وحده لا يعيد الرسم. أي استدعاء يخبر Flutter بإعادة البناء؟' },
      explain: {
        en: '`setState` runs your change and marks the widget as dirty, so Flutter calls `build` again on the next frame. Changing the field without it leaves the old number on screen.',
        ar: '`setState` تنفّذ التغيير وتعلّم الودجت كمتسخ، فيستدعي Flutter الدالة `build` مجدداً في الإطار التالي. وتغيير الحقل من دونها يُبقي الرقم القديم على الشاشة.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'You want a label on the left and a price on the right, on one line, with the space between them filled. Which layout fits?',
        ar: 'تريد عنواناً على اليسار وسعراً على اليمين في سطر واحد، مع ملء المسافة بينهما. أي تخطيط يناسب؟',
      },
      options: [
        { en: '`Row` with `Expanded` around the label', ar: '`Row` مع `Expanded` حول العنوان' },
        { en: '`Column` with the label above the price', ar: '`Column` مع العنوان فوق السعر' },
        { en: '`Stack` with both placed on top of each other', ar: '`Stack` مع وضع الاثنين فوق بعضهما' },
      ],
      answer: 0,
      hint: { en: 'Row is horizontal, Column is vertical. Expanded takes the free space.', ar: 'Row أفقي و Column عمودي. و Expanded يأخذ المساحة الفارغة.' },
      explain: {
        en: '`Row` lays children out horizontally, and `Expanded` makes the label take all remaining width, pushing the price to the end. In Arabic the row flips automatically: label on the right.',
        ar: '`Row` يرتّب العناصر أفقياً، و `Expanded` يجعل العنوان يأخذ كل العرض المتبقي فيدفع السعر إلى النهاية. وفي العربية ينعكس الصف تلقائياً: العنوان على اليمين.',
      },
    },
    {
      kind: 'code',
      text: {
        en: 'The logic of a tip calculator belongs outside the widget so it is easy to test. Write `tipTotal(bill, percent)` that returns the bill plus the tip, rounded to 2 decimal places.',
        ar: 'منطق حاسبة الإكرامية مكانه خارج الودجت ليسهل اختباره. اكتب `tipTotal(bill, percent)` التي تعيد الفاتورة مع الإكرامية، مقرّبة إلى منزلتين عشريتين.',
      },
      starter: 'function tipTotal(bill, percent) {\n  return bill + percent;\n}\n',
      solution: 'function tipTotal(bill, percent) {\n  return Math.round(bill * (1 + percent / 100) * 100) / 100;\n}\n',
      tests: [
        { call: 'tipTotal(100, 15)', expect: 115 },
        { call: 'tipTotal(42.5, 10)', expect: 46.75 },
        { call: 'tipTotal(19.99, 20)', expect: 23.99 },
      ],
      hint: { en: 'Multiply by `1 + percent / 100`, then round with `Math.round(x * 100) / 100`.', ar: 'اضرب في `1 + percent / 100`، ثم قرّب بـ `Math.round(x * 100) / 100`.' },
      explain: {
        en: 'In Dart it is the same one line. Keep it in a plain function: the widget calls it inside `setState`, and a unit test can check it without building any UI.',
        ar: 'في Dart هو السطر نفسه. احفظه في دالة عادية: يستدعيها الودجت داخل `setState`، ويستطيع اختبار الوحدة فحصها دون بناء أي واجهة.',
      },
    },
    {
      kind: 'order',
      text: {
        en: 'Put this async Dart function in order. It loads a user and returns their name.',
        ar: 'رتّب دالة Dart غير المتزامنة هذه. إنها تحمّل مستخدماً وتعيد اسمه.',
      },
      lines: [
        'Future<String> loadName(int id) async {',
        "  final response = await http.get(Uri.parse('https://api.example.com/users/$id'));",
        '  final data = jsonDecode(response.body);',
        "  return data['name'];",
        '}',
      ],
      hint: { en: 'Fetch first, decode the body, then return the field.', ar: 'اجلب أولاً، ثم فكّ ترميز المحتوى، ثم أعد الحقل.' },
      explain: {
        en: '`await` pauses this function, not the app, so the screen stays responsive. In a widget you show the result with `FutureBuilder`, which draws a spinner until the future finishes.',
        ar: '`await` توقف هذه الدالة لا التطبيق، فتبقى الشاشة متجاوبة. وفي الودجت تعرض النتيجة بـ `FutureBuilder` الذي يرسم مؤشر تحميل حتى يكتمل الـ Future.',
      },
    },
  ],
};

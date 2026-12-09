import type { Lesson } from './types';

export const flutterPerformanceStorage: Lesson = {
  id: 'flutter-performance-storage',
  tag: 'Flutter',
  title: { en: 'Smooth frames, storage and native code', ar: 'إطارات سلسة وتخزين وكود أصلي' },
  summary: {
    en: 'Find janky frames with code, fix long lists, pick the right local storage and call native code through a platform channel.',
    ar: 'اكتشف الإطارات المتقطعة بالكود، وأصلح القوائم الطويلة، واختر التخزين المحلي المناسب، واستدعِ الكود الأصلي عبر قناة المنصة.',
  },
  minutes: 15,
  roadmapSteps: ['flutter_performance'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'At 60 frames per second each frame has **16.7 ms** to build, lay out and paint. A frame that takes longer is dropped and the user sees a stutter (**jank**). At 120 Hz the budget is 8.3 ms.\n\nFlutter DevTools shows each frame as a bar: green is on time, red is too slow. Always profile in **profile mode** on a real device, not in debug mode.',
        ar: 'بمعدل 60 إطاراً في الثانية يملك كل إطار **16.7 ملّي ثانية** للبناء والتخطيط والرسم. والإطار الذي يتأخر يُسقَط فيرى المستخدم تقطعاً (**jank**). وعند 120 هرتز تكون الميزانية 8.3 ملّي ثانية.\n\nيعرض Flutter DevTools كل إطار كعمود: الأخضر في الوقت، والأحمر بطيء جداً. حلّل الأداء دائماً في **وضع profile** على جهاز حقيقي، لا في وضع debug.',
      },
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'Write `janky_frames(times_ms, fps)` that returns how many frame times are over the budget for that refresh rate (1000 / fps milliseconds).',
        ar: 'اكتب `janky_frames(times_ms, fps)` التي تعيد عدد الإطارات التي تجاوز زمنها الميزانية لمعدل التحديث هذا (1000 / fps ملّي ثانية).',
      },
      starter: 'def janky_frames(times_ms, fps):\n    return 0\n',
      solution: 'def janky_frames(times_ms, fps):\n    budget = 1000 / fps\n    return sum(1 for t in times_ms if t > budget)\n',
      tests: [
        { call: 'janky_frames([10, 16, 17, 40], 60)', expect: 2 },
        { call: 'janky_frames([10, 16, 17, 40], 120)', expect: 4 },
        { call: 'janky_frames([], 60)', expect: 0 },
      ],
      hint: { en: 'Work out the budget once, then count the times above it.', ar: 'احسب الميزانية مرة واحدة، ثم عدّ الأزمنة التي تتجاوزها.' },
      explain: {
        en: 'At 60 fps, 17 ms and 40 ms miss the 16.7 ms budget. On a 120 Hz phone all four do, so an app that felt smooth can stutter on a better screen. Measure against the device\'s real rate.',
        ar: 'عند 60 إطاراً، يتجاوز 17 و 40 ملّي ثانية ميزانية 16.7. وعلى هاتف 120 هرتز تتجاوزها الأربعة كلها، فقد يتقطع تطبيق كان سلساً على شاشة أفضل. قِس على المعدل الحقيقي للجهاز.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A screen shows 5,000 products with `ListView(children: products.map(...).toList())` and scrolling stutters. What is the main fix?',
        ar: 'شاشة تعرض 5,000 منتج باستخدام `ListView(children: products.map(...).toList())` والتمرير متقطع. ما الحل الأساسي؟',
      },
      options: [
        { en: '`ListView.builder`, which only builds visible rows', ar: '`ListView.builder`، الذي يبني الصفوف الظاهرة فقط' },
        { en: '`SingleChildScrollView` around a long `Column`', ar: '`SingleChildScrollView` حول `Column` طويل' },
        { en: 'Run the app in debug mode to see more detail', ar: 'شغّل التطبيق في وضع debug لرؤية تفاصيل أكثر' },
      ],
      answer: 0,
      hint: { en: 'How many of the 5,000 rows are on screen at once?', ar: 'كم صفاً من 5,000 يظهر على الشاشة في وقت واحد؟' },
      explain: {
        en: 'The plain constructor builds all 5,000 widgets up front. `ListView.builder` builds rows lazily as they scroll into view and recycles them. A `Column` in a scroll view has the same problem as the original.',
        ar: 'المُنشئ العادي يبني الودجات الخمسة آلاف كلها مسبقاً. أما `ListView.builder` فيبني الصفوف عند ظهورها ويعيد استخدامها. و `Column` داخل عرض قابل للتمرير له المشكلة الأصلية نفسها.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Where should a banking app keep the user\'s refresh token?',
        ar: 'أين يجب أن يحفظ تطبيق بنكي رمز التحديث (refresh token) الخاص بالمستخدم؟',
      },
      options: [
        { en: '`flutter_secure_storage` (Keychain / Keystore)', ar: '`flutter_secure_storage` (سلسلة مفاتيح الهاتف)' },
        { en: '`shared_preferences`, as a plain string value', ar: '`shared_preferences`، كقيمة نصية عادية' },
        { en: 'A JSON file in the app\'s documents folder', ar: 'ملف JSON في مجلد مستندات التطبيق' },
      ],
      answer: 0,
      hint: { en: 'Which option encrypts the value with the phone\'s own key store?', ar: 'أي خيار يشفّر القيمة بمخزن مفاتيح الهاتف نفسه؟' },
      explain: {
        en: '`shared_preferences` is fine for settings like theme or language, but it stores plain text. Secrets go in secure storage. Larger structured data belongs in a local database such as SQLite (sqflite or drift).',
        ar: '`shared_preferences` مناسب لإعدادات مثل السمة أو اللغة، لكنه يحفظ نصاً عادياً. والأسرار مكانها التخزين الآمن. أما البيانات المنظمة الكبيرة فمكانها قاعدة بيانات محلية مثل SQLite (‏sqflite أو drift).',
      },
    },
    {
      kind: 'blank',
      text: {
        en: 'Complete the Dart side of a platform channel that asks Android or iOS for the battery level.',
        ar: 'أكمل جانب Dart من قناة المنصة التي تسأل Android أو iOS عن مستوى البطارية.',
      },
      template:
        "const channel = ___('app.gahz/battery');\n\nFuture<int> batteryLevel() async {\n  final level = await channel.___<int>('getBatteryLevel');\n  return level ?? -1;\n}",
      answers: ['MethodChannel', 'invokeMethod'],
      distractors: ['EventChannel', 'callNative', 'Isolate'],
      hint: {
        en: 'One class names the channel; one method sends a call and waits for the answer.',
        ar: 'صنف يسمّي القناة، ودالة ترسل الاستدعاء وتنتظر الجواب.',
      },
      explain: {
        en: 'The native side (Kotlin or Swift) registers a handler under the same channel name and answers "getBatteryLevel". Use `EventChannel` when native code needs to send a stream of events instead.',
        ar: 'يسجّل الجانب الأصلي (Kotlin أو Swift) معالجاً بالاسم نفسه للقناة ويجيب عن "getBatteryLevel". واستخدم `EventChannel` عندما يحتاج الكود الأصلي إلى إرسال تدفق من الأحداث.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'You need a "dev" app that talks to a test server and a "prod" app for the store, installed side by side. What do you set up?',
        ar: 'تحتاج تطبيق "dev" يتصل بخادم اختبار وتطبيق "prod" للمتجر، مثبتين جنباً إلى جنب. ماذا تجهّز؟',
      },
      options: [
        { en: 'Flavors, with a different app id and config each', ar: 'نكهات (flavors)، لكل منها معرّف تطبيق وإعدادات مختلفة' },
        { en: 'Two copies of the project kept in two folders', ar: 'نسختين من المشروع في مجلدين منفصلين' },
        { en: 'An `if` on a hard-coded server URL in main.dart', ar: 'جملة `if` على رابط خادم مكتوب مباشرة في main.dart' },
      ],
      answer: 0,
      hint: { en: 'One codebase, several builds.', ar: 'كود واحد، وعدة نسخ مبنية.' },
      explain: {
        en: 'Flavors (product flavors on Android, schemes on iOS) build the same code with a different app id, name, icon and settings, run with `flutter run --flavor dev`. Two copies of the project drift apart quickly.',
        ar: 'النكهات (product flavors في Android و schemes في iOS) تبني الكود نفسه بمعرّف واسم وأيقونة وإعدادات مختلفة، وتُشغَّل بـ `flutter run --flavor dev`. أما نسختا المشروع فتبتعدان عن بعضهما بسرعة.',
      },
    },
  ],
};

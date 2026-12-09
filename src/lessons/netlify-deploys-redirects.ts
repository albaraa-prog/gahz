import type { Lesson } from './types';

export const netlifyDeploysRedirects: Lesson = {
  id: 'netlify-deploys-redirects',
  tag: 'Netlify',
  title: { en: 'Deploys, previews and redirects on Netlify', ar: 'النشر والمعاينات والتحويلات على Netlify' },
  summary: {
    en: 'Set build settings, use deploy previews, write redirect rules and test how they match, then add a function.',
    ar: 'اضبط إعدادات البناء، واستخدم معاينات النشر، واكتب قواعد التحويل واختبر كيف تتطابق، ثم أضف دالة.',
  },
  minutes: 13,
  roadmapSteps: ['netlify'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'Netlify builds your site from Git: on every push it runs the **build command** (for example `npm run build`) and publishes the **publish directory** (for example `dist`).\n\nEvery pull request also gets a **deploy preview**, a private URL with that branch\'s version, so reviewers can click through before merging.',
        ar: 'يبني Netlify موقعك من Git: مع كل رفع يشغّل **أمر البناء** (مثل `npm run build`) وينشر **مجلد النشر** (مثل `dist`).\n\nويحصل كل طلب دمج أيضاً على **معاينة نشر**، وهي رابط خاص بنسخة ذلك الفرع، ليتصفحها المراجعون قبل الدمج.',
      },
      code: '# netlify.toml\n[build]\n  command = "npm run build"\n  publish = "dist"',
    },
    {
      kind: 'choice',
      text: {
        en: 'A React app works on the home page, but refreshing `/roadmap` shows "Page not found". What fixes it?',
        ar: 'تطبيق React يعمل في الصفحة الرئيسية، لكن تحديث `/roadmap` يعرض "Page not found". ما الحل؟',
      },
      options: [
        { en: 'A rewrite `/* /index.html 200` so the app handles routes', ar: 'إعادة كتابة `/* /index.html 200` ليعالج التطبيق المسارات' },
        { en: 'A 301 redirect from `/roadmap` back to the home page', ar: 'تحويل 301 من `/roadmap` إلى الصفحة الرئيسية' },
        { en: 'Rename the publish folder from `dist` to `public`', ar: 'إعادة تسمية مجلد النشر من `dist` إلى `public`' },
      ],
      answer: 0,
      hint: { en: 'There is no `roadmap.html` file. Only index.html knows about that route.', ar: 'لا يوجد ملف `roadmap.html`. وحده index.html يعرف هذا المسار.' },
      explain: {
        en: 'Single-page apps route in the browser. The 200 rewrite serves index.html for any path while keeping the URL, and the app then shows the right screen. A 301 would lose the page the user asked for.',
        ar: 'تطبيقات الصفحة الواحدة توجّه المسارات في المتصفح. وإعادة الكتابة بـ 200 تقدّم index.html لأي مسار مع الإبقاء على الرابط، ثم يعرض التطبيق الشاشة الصحيحة. أما 301 فيضيّع الصفحة التي طلبها المستخدم.',
      },
    },
    {
      kind: 'code',
      text: {
        en: 'Netlify checks redirect rules from top to bottom and uses the first match. Write `resolve(rules, path)`: each rule is `{ from, to }`, where `from` is an exact path or ends in `/*` to match anything under it. Return the first matching `to`, or `path` if none match.',
        ar: 'يفحص Netlify قواعد التحويل من الأعلى إلى الأسفل ويستخدم أول تطابق. اكتب `resolve(rules, path)`: كل قاعدة `{ from, to }`، و `from` إما مسار مطابق تماماً أو ينتهي بـ `/*` ليطابق كل ما تحته. أعد `to` لأول قاعدة مطابقة، أو `path` إن لم تطابق أي قاعدة.',
      },
      starter: 'function resolve(rules, path) {\n  return path;\n}\n',
      solution:
        "function resolve(rules, path) {\n  for (const rule of rules) {\n    if (rule.from.endsWith('/*')) {\n      const prefix = rule.from.slice(0, -1);\n      if (path.startsWith(prefix)) return rule.to;\n    } else if (rule.from === path) {\n      return rule.to;\n    }\n  }\n  return path;\n}\n",
      tests: [
        { call: "resolve([{ from: '/old', to: '/new' }], '/old')", expect: '/new' },
        { call: "resolve([{ from: '/blog/*', to: '/news' }], '/blog/2026/hello')", expect: '/news' },
        { call: "resolve([{ from: '/a', to: '/first' }, { from: '/*', to: '/index.html' }], '/a')", expect: '/first' },
        { call: "resolve([{ from: '/old', to: '/new' }], '/other')", expect: '/other' },
      ],
      hint: {
        en: 'Loop in order. For a `/*` rule, drop the `*` and use `startsWith`; otherwise compare exactly. Return on the first match.',
        ar: 'كرّر بالترتيب. لقاعدة `/*` احذف `*` واستخدم `startsWith`، وإلا فقارن تماماً. وأعد عند أول تطابق.',
      },
      explain: {
        en: 'Order matters: put specific rules above catch-alls such as `/* /index.html 200`, or the catch-all swallows everything. The same first-match rule applies to `_redirects` and `netlify.toml`.',
        ar: 'الترتيب مهم: ضع القواعد المحددة فوق القواعد العامة مثل `/* /index.html 200`، وإلا ابتلعت القاعدة العامة كل شيء. وقاعدة أول تطابق نفسها تنطبق على `_redirects` و `netlify.toml`.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'The build needs an API URL that differs between preview and production. Where do you set it?',
        ar: 'يحتاج البناء رابط واجهة برمجية يختلف بين المعاينة والإنتاج. أين تضبطه؟',
      },
      options: [
        { en: 'Environment variables in Netlify, scoped by deploy context', ar: 'متغيرات البيئة في Netlify، محددة حسب سياق النشر' },
        { en: 'Hard-coded in the source, changed by hand before merging', ar: 'مكتوبة في الكود، وتُغيَّر يدوياً قبل الدمج' },
        { en: 'In the README, so developers remember to change it', ar: 'في ملف README، ليتذكر المطورون تغييره' },
      ],
      answer: 0,
      hint: { en: 'Netlify knows whether it is building a preview or production.', ar: 'يعرف Netlify هل يبني معاينة أم إنتاجاً.' },
      explain: {
        en: 'Netlify can give the same variable different values for production, deploy previews and branch deploys. Remember that values used in frontend code end up public; real secrets belong in functions.',
        ar: 'يستطيع Netlify إعطاء المتغير نفسه قيماً مختلفة للإنتاج ولمعاينات النشر ولنشر الفروع. وتذكّر أن القيم المستخدمة في كود الواجهة الأمامية تصبح عامة، والأسرار الحقيقية مكانها الدوال.',
      },
    },
    {
      kind: 'blank',
      text: {
        en: 'Complete a Netlify Function that answers `/.netlify/functions/hello` with JSON.',
        ar: 'أكمل دالة Netlify تجيب عن `/.netlify/functions/hello` بـ JSON.',
      },
      template:
        "// netlify/functions/hello.mjs\nexport default async (request) => {\n  return new ___(JSON.stringify({ message: 'Hello from Gahz' }), {\n    headers: { 'Content-Type': 'application/___' },\n  });\n};",
      answers: ['Response', 'json'],
      distractors: ['Request', 'html', 'fetch'],
      hint: {
        en: 'Modern Netlify Functions use the web standard object you get back from `fetch`.',
        ar: 'تستخدم دوال Netlify الحديثة الكائن القياسي للويب نفسه الذي تعيده `fetch`.',
      },
      explain: {
        en: 'Functions run on Netlify\'s servers, so they can read secret environment variables and call other APIs safely. Files in `netlify/functions/` deploy automatically with the site.',
        ar: 'تعمل الدوال على خوادم Netlify، فتستطيع قراءة متغيرات البيئة السرية واستدعاء واجهات أخرى بأمان. والملفات في `netlify/functions/` تُنشر تلقائياً مع الموقع.',
      },
    },
  ],
};

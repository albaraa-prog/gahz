import type { Lesson } from './types';

export const supabaseRls: Lesson = {
  id: 'supabase-rls',
  tag: 'Supabase',
  title: { en: 'Supabase tables and Row Level Security', ar: 'جداول Supabase وأمان مستوى الصف' },
  summary: {
    en: 'Query Postgres from the browser with supabase-js, then lock each row to its owner with a policy.',
    ar: 'استعلم عن Postgres من المتصفح بـ supabase-js، ثم اقصر كل صف على مالكه بسياسة.',
  },
  minutes: 14,
  roadmapSteps: ['supabase'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'Supabase gives you a real **Postgres** database with an API in front of it. The browser uses the **anon key**, which is public, so what protects your data is **Row Level Security (RLS)**: SQL policies that run on every row.\n\nIf RLS is off on a table, anyone with the anon key can read and change all of it.',
        ar: 'يعطيك Supabase قاعدة بيانات **Postgres** حقيقية أمامها واجهة برمجية. ويستخدم المتصفح **مفتاح anon** وهو عام، فما يحمي بياناتك هو **أمان مستوى الصف (RLS)**: سياسات SQL تعمل على كل صف.\n\nإن كان RLS معطّلاً على جدول، يستطيع أي شخص يملك مفتاح anon قراءته وتغييره كله.',
      },
      code: "const { data, error } = await supabase\n  .from('notes')\n  .select('id, text')\n  .order('created_at', { ascending: false })\n  .limit(10);",
    },
    {
      kind: 'blank',
      text: {
        en: 'Turn on RLS and complete the policy so each user can only read their own notes.',
        ar: 'فعّل RLS وأكمل السياسة ليقرأ كل مستخدم ملاحظاته فقط.',
      },
      template:
        "alter table notes enable row level security;\n\ncreate policy \"read own notes\"\non notes for ___\nusing ( ___() = user_id );",
      answers: ['select', 'auth.uid'],
      distractors: ['insert', 'current_user', 'session_id'],
      hint: {
        en: 'Reading is the SQL verb for queries. Supabase exposes the signed-in user\'s id through a function in the auth schema.',
        ar: 'القراءة هي فعل SQL للاستعلامات. ويوفّر Supabase رقم المستخدم المسجّل عبر دالة في مخطط auth.',
      },
      explain: {
        en: '`using (...)` filters which existing rows a user can see. For inserts use `with check (auth.uid() = user_id)`, which checks the new row instead.',
        ar: '`using (...)` تصفّي الصفوف الموجودة التي يستطيع المستخدم رؤيتها. وللإضافة استخدم `with check (auth.uid() = user_id)` التي تفحص الصف الجديد بدلاً من ذلك.',
      },
    },
    {
      kind: 'code',
      text: {
        en: 'Simulate what the policy does. `visibleRows(rows, uid)` returns only the rows whose `user_id` equals `uid`; a guest (`uid` is null) sees nothing.',
        ar: 'حاكِ ما تفعله السياسة. تعيد `visibleRows(rows, uid)` الصفوف التي يساوي فيها `user_id` قيمة `uid` فقط، والزائر (`uid` فارغ) لا يرى شيئاً.',
      },
      starter: 'function visibleRows(rows, uid) {\n  return rows;\n}\n',
      solution: 'function visibleRows(rows, uid) {\n  if (uid === null) return [];\n  return rows.filter((row) => row.user_id === uid);\n}\n',
      tests: [
        { call: "visibleRows([{ id: 1, user_id: 'a' }, { id: 2, user_id: 'b' }], 'a').map((r) => r.id)", expect: [1] },
        { call: "visibleRows([{ id: 1, user_id: 'a' }], null)", expect: [] },
        { call: "visibleRows([{ id: 1, user_id: 'a' }, { id: 3, user_id: 'a' }], 'a').length", expect: 2 },
      ],
      hint: { en: 'Return `[]` for a guest, otherwise `filter` on `row.user_id === uid`.', ar: 'أعد `[]` للزائر، وإلا استخدم `filter` على `row.user_id === uid`.' },
      explain: {
        en: 'With RLS, `select * from notes` quietly returns only your rows, with no error. That is why a missing policy shows up as "my query returns nothing", a common first-day Supabase puzzle.',
        ar: 'مع RLS يعيد `select * from notes` صفوفك فقط بصمت، دون أي خطأ. ولهذا تظهر السياسة المفقودة على شكل "استعلامي لا يعيد شيئاً"، وهو لغز شائع في أول يوم مع Supabase.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Your Supabase project has an anon key and a service_role key. Which may go into the frontend code?',
        ar: 'لمشروعك في Supabase مفتاح anon ومفتاح service_role. أيهما يجوز وضعه في كود الواجهة الأمامية؟',
      },
      options: [
        { en: 'Only the anon key; service_role skips RLS', ar: 'مفتاح anon فقط؛ فـ service_role يتجاوز RLS' },
        { en: 'Only service_role, because it is the stronger key', ar: 'service_role فقط، لأنه المفتاح الأقوى' },
        { en: 'Both keys, as long as the site uses HTTPS', ar: 'كلاهما، ما دام الموقع يستخدم HTTPS' },
      ],
      answer: 0,
      hint: { en: 'One key respects your policies, the other ignores them.', ar: 'مفتاح يحترم سياساتك، والآخر يتجاهلها.' },
      explain: {
        en: 'service_role bypasses Row Level Security, so it belongs only on a server or in an edge function. If it ever lands in a browser bundle, rotate it straight away.',
        ar: 'مفتاح service_role يتجاوز أمان مستوى الصف، فمكانه الخادم أو دالة الحافة فقط. وإن وصل يوماً إلى حزمة المتصفح، فغيّره فوراً.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'You need to call a payment API with a secret key when a user upgrades. Where does that code run?',
        ar: 'تحتاج استدعاء واجهة دفع بمفتاح سري عندما يرقّي المستخدم اشتراكه. أين يعمل هذا الكود؟',
      },
      options: [
        { en: 'In a Supabase Edge Function, with the key as a secret', ar: 'في Supabase Edge Function، مع المفتاح كسرّ' },
        { en: 'In the React app, with the key in a .env file', ar: 'في تطبيق React، مع المفتاح في ملف .env' },
        { en: 'In a database trigger that stores the key in a column', ar: 'في مشغّل قاعدة بيانات يحفظ المفتاح في عمود' },
      ],
      answer: 0,
      hint: { en: 'Anything bundled into the frontend, .env included, ends up in the browser.', ar: 'أي شيء يُحزم في الواجهة الأمامية، بما فيه .env، ينتهي في المتصفح.' },
      explain: {
        en: 'Vite and similar tools copy `VITE_*` variables into the public bundle. Edge Functions run on the server side, read secrets set with `supabase secrets set`, and can verify the user\'s token first.',
        ar: 'تنسخ Vite والأدوات المشابهة متغيرات `VITE_*` إلى الحزمة العامة. أما Edge Functions فتعمل على جانب الخادم، وتقرأ الأسرار المضبوطة بـ `supabase secrets set`، ويمكنها التحقق من رمز المستخدم أولاً.',
      },
    },
  ],
};

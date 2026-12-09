import type { Lesson } from './types';

export const enterpriseTransactions: Lesson = {
  id: 'enterprise-transactions',
  tag: 'Enterprise',
  title: { en: 'Safe money transfers in Oracle and PostgreSQL', ar: 'تحويلات مالية آمنة في Oracle و PostgreSQL' },
  summary: {
    en: 'Transactions, row locks and isolation levels for banking-scale systems, plus how ERP data moves between systems.',
    ar: 'المعاملات وأقفال الصفوف ومستويات العزل لأنظمة بحجم البنوك، وكيف تنتقل بيانات ERP بين الأنظمة.',
  },
  minutes: 15,
  roadmapSteps: ['enterprise_backend'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'A transfer is two updates: take money from one account, add it to another. If the system crashes in between, money disappears. A **transaction** makes both updates happen together or not at all (**atomicity**, the A in ACID).\n\nWhen two transfers touch the same account at once, **row locks** make the second wait until the first commits.',
        ar: 'التحويل تحديثان: خصم المال من حساب، وإضافته إلى آخر. وإن تعطّل النظام بينهما يختفي المال. و**المعاملة** تجعل التحديثين يحدثان معاً أو لا يحدث أي منهما (**الذرّية**، حرف A في ACID).\n\nوعندما يلمس تحويلان الحساب نفسه في الوقت نفسه، تجعل **أقفال الصفوف** الثاني ينتظر حتى يُثبَّت الأول.',
      },
      code: "BEGIN;\nSELECT balance FROM accounts WHERE id = 1 FOR UPDATE;  -- lock the row\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;",
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'Write the rule the transaction protects. `transfer(balances, src, dst, amount)` returns a new dict with the money moved, or the original dict unchanged if `amount` is not positive or `src` has too little money.',
        ar: 'اكتب القاعدة التي تحميها المعاملة. تعيد `transfer(balances, src, dst, amount)` قاموساً جديداً بعد نقل المال، أو القاموس الأصلي دون تغيير إن لم يكن `amount` موجباً أو لم يكن في `src` مال كافٍ.',
      },
      starter: 'def transfer(balances, src, dst, amount):\n    balances[src] -= amount\n    balances[dst] += amount\n    return balances\n',
      solution:
        'def transfer(balances, src, dst, amount):\n    if amount <= 0 or balances[src] < amount:\n        return balances\n    result = dict(balances)\n    result[src] -= amount\n    result[dst] += amount\n    return result\n',
      tests: [
        { call: 'transfer({"a": 500, "b": 0}, "a", "b", 100)', expect: { a: 400, b: 100 } },
        { call: 'transfer({"a": 50, "b": 0}, "a", "b", 100)', expect: { a: 50, b: 0 } },
        { call: 'transfer({"a": 50, "b": 0}, "a", "b", -20)', expect: { a: 50, b: 0 } },
      ],
      hint: { en: 'Check first, and only then change both balances, in a copy.', ar: 'افحص أولاً، ثم غيّر الرصيدين معاً فقط بعد ذلك، في نسخة.' },
      explain: {
        en: 'Checking before changing, and changing both or neither, is what `BEGIN … COMMIT` (or `ROLLBACK` on failure) gives you in the database. A negative amount is a classic bug that turns a transfer into a theft.',
        ar: 'الفحص قبل التغيير، وتغيير الاثنين معاً أو لا شيء، هو ما يعطيك إياه `BEGIN … COMMIT` (أو `ROLLBACK` عند الفشل) في قاعدة البيانات. والمبلغ السالب خطأ كلاسيكي يحوّل التحويل إلى سرقة.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Two sessions read the same balance of 100, each subtracts 80 and saves. Without locks, what is the final balance?',
        ar: 'جلستان قرأتا الرصيد نفسه 100، وخصمت كل منهما 80 وحفظت. دون أقفال، ما الرصيد النهائي؟',
      },
      options: ['20, and 160 was paid out', '-60, both debits applied', '100, nothing changes', '0, both are rejected'],
      answer: 0,
      hint: { en: 'Each session writes 100 − 80 based on what it read.', ar: 'كل جلسة تكتب 100 − 80 بناءً على ما قرأته.' },
      explain: {
        en: 'This is a lost update: both write 20, so 160 left the account while only 80 was recorded. `SELECT … FOR UPDATE`, or `UPDATE … SET balance = balance - 80 WHERE balance >= 80`, prevents it.',
        ar: 'هذا تحديث ضائع: كلتاهما تكتب 20، فخرج 160 من الحساب بينما سُجّل 80 فقط. ويمنعه `SELECT … FOR UPDATE` أو `UPDATE … SET balance = balance - 80 WHERE balance >= 80`.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A month-end report must see one consistent snapshot even while transfers keep running. Which isolation level fits?',
        ar: 'تقرير نهاية الشهر يجب أن يرى لقطة متسقة واحدة حتى أثناء استمرار التحويلات. أي مستوى عزل يناسبه؟',
      },
      options: [
        { en: 'Repeatable read (or serializable) for the report', ar: 'القراءة المتكررة (أو التسلسلي) للتقرير' },
        { en: 'Read uncommitted, to see changes even sooner', ar: 'القراءة غير المثبّتة، لرؤية التغييرات أسرع' },
        { en: 'No transaction at all, to avoid any locking', ar: 'دون معاملة إطلاقاً، لتجنّب أي أقفال' },
      ],
      answer: 0,
      hint: { en: 'The report runs many queries. They should all agree with each other.', ar: 'التقرير يشغّل استعلامات كثيرة، ويجب أن تتفق كلها مع بعضها.' },
      explain: {
        en: 'Under read committed (the default in Oracle and PostgreSQL) each query sees the latest commits, so totals from two queries may not match. Repeatable read keeps one snapshot for the whole transaction, without blocking writers in either database.',
        ar: 'في القراءة المثبّتة (الافتراضية في Oracle و PostgreSQL) يرى كل استعلام أحدث التثبيتات، فقد لا تتطابق مجاميع استعلامين. أما القراءة المتكررة فتحفظ لقطة واحدة للمعاملة كلها، دون حجب الكتّاب في أي من القاعدتين.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Every night the bank must send 2 million ledger lines to the ERP. Which approach is the most robust?',
        ar: 'كل ليلة يجب أن يرسل البنك مليوني سطر من دفتر الأستاذ إلى نظام ERP. أي طريقة هي الأمتن؟',
      },
      options: [
        { en: 'Batches with ids, so a failed batch can be re-sent safely', ar: 'دفعات برقم تعريف، ليمكن إعادة إرسال الدفعة الفاشلة بأمان' },
        { en: 'One huge API call with every line inside it', ar: 'استدعاء ضخم واحد للواجهة يضم كل الأسطر' },
        { en: 'One API call per line, retried until it works', ar: 'استدعاء لكل سطر، مع إعادة المحاولة حتى ينجح' },
      ],
      answer: 0,
      hint: { en: 'Think about what happens when line 1,300,000 fails.', ar: 'فكّر فيما يحدث عندما يفشل السطر رقم 1,300,000.' },
      explain: {
        en: 'Batches with a batch id (and line ids) let the ERP skip what it already has, so a retry never posts twice. Add a reconciliation step that compares counts and totals on both sides.',
        ar: 'الدفعات برقم دفعة (وأرقام أسطر) تتيح لنظام ERP تجاوز ما لديه، فلا تُرحَّل إعادة المحاولة مرتين. وأضف خطوة مطابقة تقارن الأعداد والمجاميع على الجانبين.',
      },
    },
  ],
};

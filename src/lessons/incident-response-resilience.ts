import type { Lesson } from './types';

export const incidentResponseResilience: Lesson = {
  id: 'incident-response-resilience',
  tag: 'Operations',
  title: { en: 'Incidents, retries and resilience', ar: 'الحوادث وإعادة المحاولة والمرونة' },
  summary: {
    en: 'Handle a production incident in the right order, write exponential backoff, and keep one failing service from taking down the rest.',
    ar: 'تعامل مع حادث في بيئة الإنتاج بالترتيب الصحيح، واكتب التراجع الأسي، وامنع خدمة متعطلة من إسقاط البقية.',
  },
  minutes: 15,
  roadmapSteps: ['enterprise_operations'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'When production breaks, the order matters:\n1. **Detect** and declare the incident, with one person in charge.\n2. **Mitigate:** stop the harm first (roll back, turn a feature off, add capacity).\n3. **Fix** the root cause once users are safe.\n4. **Learn:** a blameless post-mortem with a timeline and follow-up actions.\n\nThe most common mistake is debugging for an hour while users still cannot pay.',
        ar: 'عندما يتعطّل الإنتاج، يهم الترتيب:\n1. **اكتشف** الحادث وأعلنه، مع شخص واحد مسؤول.\n2. **خفّف الضرر:** أوقف الأذى أولاً (تراجع عن الإصدار، أطفئ ميزة، أضف سعة).\n3. **أصلح** السبب الجذري بعد أن يصبح المستخدمون بأمان.\n4. **تعلّم:** تقرير ما بعد الحادث دون لوم، مع تسلسل زمني وإجراءات متابعة.\n\nالخطأ الأكثر شيوعاً هو التنقيب عن الخطأ ساعة كاملة بينما لا يستطيع المستخدمون الدفع.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Payments started failing 10 minutes after today\'s release. What do you do first?',
        ar: 'بدأت المدفوعات تفشل بعد 10 دقائق من إصدار اليوم. ماذا تفعل أولاً؟',
      },
      options: [
        { en: 'Roll back the release, then investigate', ar: 'تراجع عن الإصدار، ثم ابحث في السبب' },
        { en: 'Read the new code to find the exact bug', ar: 'اقرأ الكود الجديد لتجد الخطأ بالضبط' },
        { en: 'Wait to see whether it fixes itself', ar: 'انتظر لترى إن كان سيُصلح نفسه' },
      ],
      answer: 0,
      hint: { en: 'The release is the most likely cause, and undoing it is quick.', ar: 'الإصدار هو السبب الأرجح، والتراجع عنه سريع.' },
      explain: {
        en: 'Mitigate before you diagnose. A rollback usually takes minutes and restores service; you can find the bug calmly afterwards with logs from the bad version.',
        ar: 'خفّف الضرر قبل التشخيص. التراجع عادةً يستغرق دقائق ويعيد الخدمة، ويمكنك إيجاد الخطأ بهدوء بعد ذلك من سجلات النسخة المعطوبة.',
      },
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'Retrying at once makes an overloaded service worse. Write `backoff_delays(base, attempts, cap)` that returns the wait before each retry: `base`, then doubled each time, never above `cap`.',
        ar: 'إعادة المحاولة فوراً تزيد سوء خدمة مثقلة. اكتب `backoff_delays(base, attempts, cap)` التي تعيد مدة الانتظار قبل كل إعادة محاولة: `base`، ثم تتضاعف كل مرة، دون أن تتجاوز `cap`.',
      },
      starter: 'def backoff_delays(base, attempts, cap):\n    return [base] * attempts\n',
      solution: 'def backoff_delays(base, attempts, cap):\n    return [min(base * 2 ** i, cap) for i in range(attempts)]\n',
      tests: [
        { call: 'backoff_delays(1, 5, 10)', expect: [1, 2, 4, 8, 10] },
        { call: 'backoff_delays(0.5, 3, 60)', expect: [0.5, 1, 2] },
        { call: 'backoff_delays(2, 0, 10)', expect: [] },
      ],
      hint: { en: 'Delay number i is `base * 2 ** i`, capped with `min(..., cap)`.', ar: 'الانتظار رقم i هو `base * 2 ** i`، مع سقف بـ `min(..., cap)`.' },
      explain: {
        en: 'Exponential backoff gives a struggling service room to recover. Real clients also add random **jitter** so thousands of phones do not all retry at the same second, which is exactly what happens on salary day.',
        ar: 'التراجع الأسي يعطي الخدمة المتعثرة مجالاً للتعافي. والعملاء الحقيقيون يضيفون أيضاً **تذبذباً** عشوائياً حتى لا تعيد آلاف الهواتف المحاولة في الثانية نفسها، وهذا ما يحدث تماماً يوم الرواتب.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'The SMS provider is down and every request waits 30 seconds for it, so the whole app slows down. What pattern stops this?',
        ar: 'مزوّد الرسائل القصيرة متعطّل وكل طلب ينتظره 30 ثانية، فيتباطأ التطبيق كله. أي نمط يوقف ذلك؟',
      },
      options: [
        { en: 'A circuit breaker with a short timeout', ar: 'قاطع دائرة (circuit breaker) مع مهلة قصيرة' },
        { en: 'More retries for every SMS request', ar: 'مزيد من إعادة المحاولة لكل طلب رسالة' },
        { en: 'A bigger thread pool for all requests', ar: 'مجمّع خيوط أكبر لكل الطلبات' },
      ],
      answer: 0,
      hint: { en: 'After enough failures, stop calling the broken service for a while.', ar: 'بعد عدد كافٍ من الإخفاقات، توقف عن استدعاء الخدمة المعطلة لفترة.' },
      explain: {
        en: 'A circuit breaker "opens" after repeated failures and fails fast (or queues the SMS for later) instead of waiting. After a pause it lets a test request through to see if the provider is back.',
        ar: 'قاطع الدائرة "يُفتح" بعد إخفاقات متكررة فيفشل بسرعة (أو يضع الرسالة في طابور لوقت لاحق) بدلاً من الانتظار. وبعد استراحة يمرّر طلب اختبار ليرى إن عاد المزوّد.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A reporting service needs to read the transactions table. Which database access should it get?',
        ar: 'خدمة تقارير تحتاج قراءة جدول المعاملات. أي صلاحية على قاعدة البيانات يجب أن تحصل عليها؟',
      },
      options: [
        { en: 'Read-only on that table, with its own account', ar: 'قراءة فقط على ذلك الجدول، بحساب خاص بها' },
        { en: 'The shared admin account, to keep things simple', ar: 'حساب المدير المشترك، لتبقى الأمور بسيطة' },
        { en: 'Read and write on all tables, just in case', ar: 'قراءة وكتابة على كل الجداول، احتياطاً' },
      ],
      answer: 0,
      hint: { en: 'If this service is hacked, what should the attacker be able to do?', ar: 'إن اختُرقت هذه الخدمة، ماذا يجب أن يستطيع المهاجم فعله؟' },
      explain: {
        en: 'Least privilege limits the damage of a bug or breach, and a separate account makes the audit log show who did what. Auditors in banks check exactly this.',
        ar: 'أقل صلاحية ممكنة تحدّ من ضرر الخطأ أو الاختراق، والحساب المنفصل يجعل سجل التدقيق يُظهر من فعل ماذا. ومدققو البنوك يفحصون هذا بالضبط.',
      },
    },
  ],
};

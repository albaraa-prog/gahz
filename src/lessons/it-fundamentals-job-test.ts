import type { Lesson } from './types';

export const itFundamentalsJobTest: Lesson = {
  id: 'it-fundamentals-job-test',
  tag: 'IT',
  title: { en: 'IT basics for job tests', ar: 'أساسيات تقنية المعلومات لاختبارات التوظيف' },
  summary: {
    en: 'Hardware, storage units, security and the cloud: the IT questions written tests ask most, with the reasoning behind each answer.',
    ar: 'العتاد ووحدات التخزين والأمن والسحابة: أكثر أسئلة تقنية المعلومات تكراراً في الاختبارات المكتوبة، مع سبب كل إجابة.',
  },
  minutes: 12,
  roadmapSteps: ['job_it'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'A computer has four jobs: **input** (keyboard, mouse), **processing** (the CPU), **storage** (RAM while it runs, a disk when it is off) and **output** (screen, printer).\n\n**RAM** is fast and loses its data when the power goes. **A disk** (SSD or HDD) is slower and keeps its data. Many job-test questions are really asking which of these two they mean.',
        ar: 'للحاسوب أربع وظائف: **الإدخال** (لوحة المفاتيح والفأرة)، و**المعالجة** (المعالج CPU)، و**التخزين** (RAM أثناء التشغيل، والقرص عند الإطفاء)، و**الإخراج** (الشاشة والطابعة).\n\n**RAM** سريعة وتفقد بياناتها عند انقطاع الكهرباء. و**القرص** (SSD أو HDD) أبطأ ويحتفظ ببياناته. كثير من أسئلة اختبارات التوظيف تسأل في الحقيقة: أيّ الاثنين يقصد السؤال؟',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A document you were typing disappears when the power cuts before you save. Where was it kept?',
        ar: 'اختفى مستند كنت تكتبه عندما انقطعت الكهرباء قبل الحفظ. أين كان محفوظاً؟',
      },
      options: [
        { en: 'In RAM, which is volatile memory', ar: 'في RAM، وهي ذاكرة متطايرة' },
        { en: 'On the SSD, which is permanent storage', ar: 'على SSD، وهو تخزين دائم' },
        { en: 'In ROM, which holds the start-up code', ar: 'في ROM، التي تحمل كود الإقلاع' },
      ],
      answer: 0,
      hint: { en: 'Which memory loses its contents without power?', ar: 'أي ذاكرة تفقد محتواها من دون كهرباء؟' },
      explain: {
        en: 'Unsaved work lives in RAM. Saving copies it to the disk, which keeps data without power. ROM is read-only and holds firmware, not your documents.',
        ar: 'العمل غير المحفوظ يكون في RAM. والحفظ ينسخه إلى القرص الذي يحتفظ بالبيانات من دون كهرباء. أما ROM فللقراءة فقط وتحمل البرامج الثابتة لا مستنداتك.',
      },
    },
    {
      kind: 'blank',
      text: {
        en: 'Complete the storage units from smallest to largest. Each step is 1,024 times the one before (1,000 in many tests).',
        ar: 'أكمل وحدات التخزين من الأصغر إلى الأكبر. كل وحدة تساوي 1,024 ضعف السابقة (1,000 في كثير من الاختبارات).',
      },
      template: 'bit < ___ < kilobyte < ___ < gigabyte < ___',
      answers: ['byte', 'megabyte', 'terabyte'],
      distractors: ['petabit', 'nibblebyte', 'hertz'],
      hint: {
        en: 'Eight bits make the first unit. After giga comes tera.',
        ar: 'ثماني bits تصنع الوحدة الأولى. وبعد giga تأتي tera.',
      },
      explain: {
        en: '8 bits = 1 byte, then KB, MB, GB, TB. Hertz measures speed (cycles per second), not storage, which is a common distractor.',
        ar: '8 bits = 1 byte، ثم KB ثم MB ثم GB ثم TB. أما hertz فتقيس السرعة (دورات في الثانية) لا التخزين، وهي خيار مضلّل شائع.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'You get an email from "your bank" asking you to confirm your password through a link. What kind of attack is this?',
        ar: 'وصلك بريد من "بنكك" يطلب تأكيد كلمة المرور عبر رابط. ما نوع هذا الهجوم؟',
      },
      options: [
        { en: 'Phishing, which tricks people into giving data', ar: 'التصيّد، وهو خداع الناس لإعطاء بياناتهم' },
        { en: 'Ransomware, which locks files for payment', ar: 'برامج الفدية، التي تقفل الملفات مقابل المال' },
        { en: 'Denial of service, which floods a server', ar: 'حجب الخدمة، الذي يُغرق الخادم بالطلبات' },
      ],
      answer: 0,
      hint: { en: 'The attacker wants you to hand something over yourself.', ar: 'المهاجم يريدك أن تسلّمه شيئاً بنفسك.' },
      explain: {
        en: 'Phishing uses a fake message to make you reveal data. Banks never ask for your password by email. Check the sender and open the bank\'s site yourself instead of the link.',
        ar: 'التصيّد يستخدم رسالة مزيفة ليجعلك تكشف بياناتك. البنوك لا تطلب كلمة المرور عبر البريد أبداً. افحص المرسل وافتح موقع البنك بنفسك بدلاً من الرابط.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A company uses Gmail and Microsoft 365 in the browser and never installs or manages the software. Which cloud model is that?',
        ar: 'شركة تستخدم Gmail و Microsoft 365 في المتصفح ولا تثبّت البرامج ولا تديرها أبداً. أي نموذج سحابي هذا؟',
      },
      options: [
        { en: 'SaaS: software as a service', ar: 'SaaS: البرمجيات كخدمة' },
        { en: 'PaaS: platform as a service', ar: 'PaaS: المنصة كخدمة' },
        { en: 'IaaS: infrastructure as a service', ar: 'IaaS: البنية التحتية كخدمة' },
      ],
      answer: 0,
      hint: {
        en: 'Ask how much the company manages: servers, a platform, or nothing but its data?',
        ar: 'اسأل: ماذا تدير الشركة؟ خوادم، أم منصة، أم لا شيء سوى بياناتها؟',
      },
      explain: {
        en: 'With SaaS you only use the finished app. PaaS gives you a platform to run your own code (such as Firebase), and IaaS gives you virtual machines you manage yourself.',
        ar: 'في SaaS تستخدم التطبيق الجاهز فقط. وتعطيك PaaS منصة لتشغيل كودك (مثل Firebase)، وتعطيك IaaS أجهزة افتراضية تديرها بنفسك.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'In the software development life cycle, which phase comes right after gathering requirements?',
        ar: 'في دورة حياة تطوير البرمجيات، أي مرحلة تأتي مباشرة بعد جمع المتطلبات؟',
      },
      options: [
        { en: 'Design', ar: 'التصميم' },
        { en: 'Testing', ar: 'الاختبار' },
        { en: 'Deployment', ar: 'النشر' },
      ],
      answer: 0,
      hint: { en: 'You decide what to build, then how to build it.', ar: 'تقرّر ماذا تبني، ثم كيف تبنيه.' },
      explain: {
        en: 'The classic order is requirements, design, implementation (coding), testing, deployment and maintenance. Tests ask for this order often, sometimes as "planning, analysis, design…".',
        ar: 'الترتيب الكلاسيكي: المتطلبات، ثم التصميم، ثم التنفيذ (البرمجة)، ثم الاختبار، ثم النشر، ثم الصيانة. تسأل الاختبارات عن هذا الترتيب كثيراً.',
      },
    },
  ],
};

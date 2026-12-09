import type { Lesson } from './types';

export const stakeholderCommunication: Lesson = {
  id: 'stakeholder-communication',
  tag: 'Communication',
  title: { en: 'Explain technical work to non-engineers', ar: 'اشرح العمل التقني لغير المهندسين' },
  summary: {
    en: 'Lead with the outcome, turn jargon into business impact, offer options, and say "not yet" without losing trust.',
    ar: 'ابدأ بالنتيجة، وحوّل المصطلحات إلى أثر على العمل، وقدّم خيارات، وقل "ليس الآن" دون أن تفقد الثقة.',
  },
  minutes: 12,
  roadmapSteps: ['enterprise_communication'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'Managers and business teams decide with three questions in mind: **what happens, what does it cost, and what do you need from me?**\n\nA simple shape works for emails, stand-ups and interviews:\n**Outcome** first (one sentence).\n**Why**, in business terms: time, money, risk, customers.\n**Options** with a recommendation.\n**The ask:** what decision or help you need, and by when.',
        ar: 'يقرّر المديرون وفرق العمل وفي أذهانهم ثلاثة أسئلة: **ماذا يحدث، وكم يكلّف، وماذا تحتاج مني؟**\n\nشكل بسيط ينجح في الرسائل والاجتماعات اليومية والمقابلات:\n**النتيجة** أولاً (جملة واحدة).\n**السبب**، بلغة العمل: الوقت والمال والمخاطر والعملاء.\n**الخيارات** مع توصية.\n**الطلب:** أي قرار أو مساعدة تحتاج، ومتى.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Which opening line works best for an update to a non-technical manager?',
        ar: 'أي جملة افتتاحية هي الأنسب لتحديث يُرسَل إلى مدير غير تقني؟',
      },
      options: [
        {
          en: '"The salary-day release will be 3 days late; payments are not at risk."',
          ar: '"إصدار يوم الرواتب سيتأخر 3 أيام؛ والمدفوعات ليست في خطر."',
        },
        {
          en: '"We hit a race condition in the ledger service\'s locking logic."',
          ar: '"واجهنا حالة سباق في منطق الأقفال في خدمة دفتر الأستاذ."',
        },
        {
          en: '"So, on Monday we started looking into some flaky tests."',
          ar: '"إذن، يوم الاثنين بدأنا النظر في بعض الاختبارات المتقلّبة."',
        },
      ],
      answer: 0,
      hint: { en: 'Which line tells them what it means for them, straight away?', ar: 'أي جملة تخبرهم مباشرة بما يعنيه الأمر بالنسبة لهم؟' },
      explain: {
        en: 'Lead with the impact and the reassurance. The technical cause can follow for those who want it, and the story of Monday is not needed at all.',
        ar: 'ابدأ بالأثر وبما يطمئن. ويمكن أن يأتي السبب التقني بعد ذلك لمن يريده، أما قصة يوم الاثنين فلا حاجة لها إطلاقاً.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'How would you explain "we need to add database indexes" to the finance director?',
        ar: 'كيف تشرح "نحتاج إلى إضافة فهارس لقاعدة البيانات" للمدير المالي؟',
      },
      options: [
        {
          en: '"Month-end reports take 40 minutes; this cuts them to about 2."',
          ar: '"تقارير نهاية الشهر تستغرق 40 دقيقة؛ وهذا يقلّصها إلى دقيقتين تقريباً."',
        },
        {
          en: '"Indexes are B-tree structures that speed up WHERE clauses."',
          ar: '"الفهارس هياكل B-tree تسرّع جمل WHERE في الاستعلامات."',
        },
        {
          en: '"It is a standard best practice that all good teams follow."',
          ar: '"إنها ممارسة قياسية تتبعها كل الفرق الجيدة."',
        },
      ],
      answer: 0,
      hint: { en: 'Translate the change into something they already measure.', ar: 'ترجم التغيير إلى شيء يقيسونه أصلاً.' },
      explain: {
        en: 'A concrete before-and-after in their own terms beats a correct definition. "Best practice" sounds like a reason, but it gives them nothing to weigh against cost.',
        ar: 'المقارنة الملموسة بين قبل وبعد بلغتهم أفضل من التعريف الصحيح. أما "الممارسة القياسية" فتبدو سبباً، لكنها لا تعطيهم شيئاً يوازنونه بالكلفة.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Sales asks for a new feature by Thursday. It would take two weeks to do safely. What is the best reply?',
        ar: 'يطلب فريق المبيعات ميزة جديدة بحلول الخميس، وتنفيذها بأمان يحتاج أسبوعين. ما أفضل رد؟',
      },
      options: [
        {
          en: 'Offer a smaller version by Thursday and the full one in two weeks',
          ar: 'اعرض نسخة أصغر بحلول الخميس والنسخة الكاملة خلال أسبوعين',
        },
        { en: 'Agree to Thursday and work late to make it happen', ar: 'وافق على الخميس واعمل لساعات متأخرة لتحقيقه' },
        { en: 'Say no, because the request is not technically realistic', ar: 'ارفض، لأن الطلب غير واقعي تقنياً' },
      ],
      answer: 0,
      hint: { en: 'Look for what they really need on Thursday.', ar: 'ابحث عما يحتاجونه فعلاً يوم الخميس.' },
      explain: {
        en: '"Not yet, but here is what I can do" keeps trust on both sides. A rushed yes risks a broken release, and a flat no ends the conversation without solving their problem.',
        ar: '"ليس الآن، لكن هذا ما أستطيع فعله" تحافظ على الثقة من الطرفين. والموافقة المتسرّعة تخاطر بإصدار معطوب، والرفض القاطع ينهي الحديث دون حل مشكلتهم.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'You must choose between two vendors and your manager will decide. How do you present it?',
        ar: 'يجب الاختيار بين مزوّدين، ومديرك هو من سيقرّر. كيف تعرض الأمر؟',
      },
      options: [
        {
          en: 'A short table of cost, risk and time for each, then your pick',
          ar: 'جدول قصير بالكلفة والمخاطر والوقت لكل منهما، ثم اختيارك',
        },
        { en: 'Every technical detail you found, so nothing is missed', ar: 'كل التفاصيل التقنية التي وجدتها، حتى لا يفوت شيء' },
        { en: 'Just your pick, since you know the topic best', ar: 'اختيارك فقط، لأنك الأعرف بالموضوع' },
      ],
      answer: 0,
      hint: { en: 'Make the decision easy, and make your reasoning visible.', ar: 'اجعل القرار سهلاً، واجعل منطقك ظاهراً.' },
      explain: {
        en: 'Options with trade-offs plus a recommendation respect the manager\'s role and show your judgement. Keep the deep detail in an appendix for anyone who asks.',
        ar: 'الخيارات مع مزاياها وعيوبها وتوصيتك تحترم دور المدير وتُظهر حكمك. واحفظ التفاصيل العميقة في ملحق لمن يسأل.',
      },
    },
  ],
};

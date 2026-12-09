import type { Lesson } from './types';

export const logicSequencesPuzzles: Lesson = {
  id: 'logic-sequences-puzzles',
  tag: 'Logic',
  title: { en: 'Sequences and logic puzzles', ar: 'المتتاليات والألغاز المنطقية' },
  summary: {
    en: 'Find the rule behind a sequence, read statements carefully, then write code that finds the next term for you.',
    ar: 'اكتشف القاعدة خلف المتتالية، واقرأ المقدمات بدقة، ثم اكتب كوداً يجد الحدّ التالي بدلاً منك.',
  },
  minutes: 12,
  roadmapSteps: ['logic'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'Most sequence questions use one of three rules:\n**Add** a fixed number (2, 5, 8, 11: +3).\n**Multiply** by a fixed number (3, 6, 12, 24: ×2).\n**Growing gaps**, where the differences themselves follow a rule (1, 2, 4, 7, 11: +1, +2, +3, +4).\n\nAlways write the differences under the numbers first. If they are not equal, look at the ratios.',
        ar: 'تعتمد معظم أسئلة المتتاليات على إحدى ثلاث قواعد:\n**الجمع** بعدد ثابت (2، 5، 8، 11: +3).\n**الضرب** في عدد ثابت (3، 6، 12، 24: ×2).\n**فروق متزايدة**، أي أن الفروق نفسها تتبع قاعدة (1، 2، 4، 7، 11: +1، +2، +3، +4).\n\nاكتب الفروق تحت الأعداد دائماً أولاً. وإن لم تكن متساوية، فانظر إلى النسب.',
      },
      code: '2   6   12   20   30   ?\n  +4  +6   +8  +10  +12',
    },
    {
      kind: 'choice',
      text: { en: 'What comes next: 5, 10, 20, 40, …', ar: 'ما العدد التالي: 5، 10، 20، 40، …' },
      options: ['80', '60', '50', '45'],
      answer: 0,
      hint: {
        en: 'The differences grow (5, 10, 20), so check the ratio between neighbours.',
        ar: 'الفروق تكبر (5، 10، 20)، فافحص النسبة بين كل عددين متجاورين.',
      },
      explain: {
        en: 'Each term is the one before times 2, so 40 × 2 = 80. 60 would be the answer only if the gap stayed at 20.',
        ar: 'كل حدّ يساوي الحدّ السابق مضروباً في 2، إذن 40 × 2 = 80. ويكون الجواب 60 فقط لو بقي الفرق 20.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'All developers on the team use Git. Lina uses Git. What can you be sure of?',
        ar: 'كل المطوّرين في الفريق يستخدمون Git. لينا تستخدم Git. ما الذي يمكنك التأكد منه؟',
      },
      options: [
        { en: 'Nothing new: Lina may or may not be on the team.', ar: 'لا شيء جديد: قد تكون لينا في الفريق وقد لا تكون.' },
        { en: 'Lina must be a developer on this team.', ar: 'لينا لا بد أن تكون مطوّرة في هذا الفريق.' },
        { en: 'Lina cannot be a developer on this team.', ar: 'لينا لا يمكن أن تكون مطوّرة في هذا الفريق.' },
      ],
      answer: 0,
      hint: {
        en: 'The statement says every developer uses Git. Does it say every Git user is a developer here?',
        ar: 'تقول المقدمة إن كل مطوّر يستخدم Git. هل تقول إن كل من يستخدم Git مطوّر هنا؟',
      },
      explain: {
        en: '"All A are B" does not mean "all B are A". Many people outside the team use Git too. This trap, called affirming the consequent, appears in almost every reasoning test.',
        ar: 'عبارة "كل أ هو ب" لا تعني "كل ب هو أ". فكثيرون خارج الفريق يستخدمون Git أيضاً. هذا الفخ يظهر في كل اختبار استدلال تقريباً.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Three friends sit in a row. Sara is not at either end. Omar sits to the right of Sara. Who sits on the left end?',
        ar: 'ثلاثة أصدقاء يجلسون في صف. سارة ليست في أي طرف. عمر يجلس على يمين سارة. من يجلس في الطرف الأيسر؟',
      },
      options: [
        { en: 'The third friend, Yusuf', ar: 'الصديق الثالث، يوسف' },
        { en: 'Omar, next to Sara', ar: 'عمر، بجانب سارة' },
        { en: 'Sara, in the left seat', ar: 'سارة، في المقعد الأيسر' },
      ],
      answer: 0,
      hint: {
        en: 'Draw three seats. Put Sara in the only seat that is not an end.',
        ar: 'ارسم ثلاثة مقاعد. ضع سارة في المقعد الوحيد الذي ليس طرفاً.',
      },
      explain: {
        en: 'Sara is in the middle, Omar is on her right, so the left seat is left for Yusuf. Drawing the seats turns a puzzle into a quick check.',
        ar: 'سارة في الوسط وعمر على يمينها، فيبقى المقعد الأيسر ليوسف. رسم المقاعد يحوّل اللغز إلى تحقق سريع.',
      },
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'Let the computer find the rule. Write `next_term(seq)` that returns the next number when the differences are equal (an arithmetic sequence), and otherwise uses the ratio (a geometric sequence).',
        ar: 'دع الحاسوب يجد القاعدة. اكتب `next_term(seq)` التي تعيد العدد التالي عندما تكون الفروق متساوية (متتالية حسابية)، وإلا فتستخدم النسبة (متتالية هندسية).',
      },
      starter: 'def next_term(seq):\n    # compare the gaps between neighbours\n    return seq[-1]\n',
      solution:
        'def next_term(seq):\n    gaps = [b - a for a, b in zip(seq, seq[1:])]\n    if all(g == gaps[0] for g in gaps):\n        return seq[-1] + gaps[0]\n    ratio = seq[1] // seq[0]\n    return seq[-1] * ratio\n',
      tests: [
        { call: 'next_term([2, 5, 8, 11])', expect: 14 },
        { call: 'next_term([3, 6, 12, 24])', expect: 48 },
        { call: 'next_term([10, 7, 4])', expect: 1 },
      ],
      hint: {
        en: 'Build the list of gaps with `zip(seq, seq[1:])`. If every gap equals the first one, add it; otherwise multiply by `seq[1] // seq[0]`.',
        ar: 'ابنِ قائمة الفروق باستخدام `zip(seq, seq[1:])`. إن كانت كل الفروق تساوي الفرق الأول فأضفه، وإلا فاضرب في `seq[1] // seq[0]`.',
      },
      explain: {
        en: 'This is the same check you do on paper: gaps first, then ratios. Writing it as code makes you state the rule exactly, which is the skill the test is measuring.',
        ar: 'هذا هو الفحص نفسه الذي تجريه على الورق: الفروق أولاً، ثم النسب. وكتابته ككود تجبرك على صياغة القاعدة بدقة، وهي المهارة التي يقيسها الاختبار.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'You have 20 questions in 20 minutes. Question 4 has taken you two minutes and you are still stuck. What is the best move?',
        ar: 'أمامك 20 سؤالاً في 20 دقيقة. استغرق منك السؤال الرابع دقيقتين وما زلت عالقاً. ما أفضل خطوة؟',
      },
      options: [
        { en: 'Mark your best guess, flag it and come back later', ar: 'اختر أفضل تخمين وعلّم السؤال وعُد إليه لاحقاً' },
        { en: 'Keep working on it until you are completely sure', ar: 'استمر فيه حتى تتأكد تماماً من الإجابة' },
        { en: 'Leave it blank and never return to that question', ar: 'اتركه فارغاً ولا تعُد إلى هذا السؤال أبداً' },
      ],
      answer: 0,
      hint: {
        en: 'Every question is usually worth the same. Which choice keeps time for the easy ones?',
        ar: 'كل الأسئلة غالباً لها الدرجة نفسها. أي خيار يحفظ الوقت للأسئلة السهلة؟',
      },
      explain: {
        en: 'A guess has a chance of being right and a blank has none, and the minutes you save can win several easier questions. Come back to flagged ones at the end if time is left.',
        ar: 'التخمين له فرصة في أن يكون صحيحاً والفراغ لا فرصة له، والدقائق التي توفّرها قد تكسبك عدة أسئلة أسهل. عُد إلى الأسئلة المعلّمة في النهاية إن بقي وقت.',
      },
    },
  ],
};

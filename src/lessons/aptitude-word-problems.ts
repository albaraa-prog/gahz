import type { Lesson } from './types';

export const aptitudeWordProblems: Lesson = {
  id: 'aptitude-word-problems',
  tag: 'Aptitude',
  title: { en: 'Percentages and word problems', ar: 'النسب المئوية والمسائل الكلامية' },
  summary: {
    en: 'The question types that fill written job tests: discounts, averages, speed and age. Solve them fast, then check them with code.',
    ar: 'أنواع الأسئلة التي تملأ اختبارات التوظيف المكتوبة: الخصومات والمتوسطات والسرعة والأعمار. حلّها بسرعة، ثم تحقّق منها بالكود.',
  },
  minutes: 14,
  roadmapSteps: ['job_aptitude'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'Three tools solve most percentage questions:\n**Part = percent × whole.** 20% of 150 is 0.2 × 150 = 30.\n**A change multiplies.** +10% means × 1.1, and −25% means × 0.75.\n**Going back divides.** If a price after a 20% discount is 80, the original is 80 ÷ 0.8 = 100, not 80 + 16.\n\nWrite the multiplier before you calculate. It stops the most common mistake.',
        ar: 'ثلاث أدوات تحلّ معظم أسئلة النسب المئوية:\n**الجزء = النسبة × الكل.** 20% من 150 تساوي 0.2 × 150 = 30.\n**التغيّر يعني الضرب.** +10% تعني × 1.1، و −25% تعني × 0.75.\n**الرجوع يعني القسمة.** إن كان السعر بعد خصم 20% هو 80، فالسعر الأصلي 80 ÷ 0.8 = 100، وليس 80 + 16.\n\nاكتب المُضاعِف قبل أن تحسب، فهذا يمنع أكثر خطأ شائع.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A phone costs 200. Its price goes up 10%, then down 10%. What is the price now?',
        ar: 'سعر هاتف 200. ارتفع سعره 10% ثم انخفض 10%. كم سعره الآن؟',
      },
      options: ['198', '200', '202', '180'],
      answer: 0,
      hint: { en: 'Multiply by 1.1, then by 0.9.', ar: 'اضرب في 1.1، ثم في 0.9.' },
      explain: {
        en: '200 × 1.1 = 220, and 220 × 0.9 = 198. The 10% drop is taken from a bigger number, so you do not get back to 200. Test writers love this trap.',
        ar: '200 × 1.1 = 220، و 220 × 0.9 = 198. الانخفاض 10% يُحسب من عدد أكبر، فلا تعود إلى 200. واضعو الاختبارات يحبون هذا الفخ.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'The average of four test scores is 70. What must the fifth score be to raise the average to 72?',
        ar: 'متوسط أربع درجات هو 70. كم يجب أن تكون الدرجة الخامسة ليصبح المتوسط 72؟',
      },
      options: ['80', '72', '74', '76'],
      answer: 0,
      hint: {
        en: 'Work with totals, not averages: the total of four, then the total needed for five.',
        ar: 'اعمل بالمجاميع لا بالمتوسطات: مجموع الأربع، ثم المجموع المطلوب للخمس.',
      },
      explain: {
        en: 'Four scores total 4 × 70 = 280. Five scores at 72 total 5 × 72 = 360. The fifth score is 360 − 280 = 80.',
        ar: 'مجموع الأربع 4 × 70 = 280. ومجموع خمس درجات بمتوسط 72 هو 5 × 72 = 360. فالدرجة الخامسة 360 − 280 = 80.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A car drives 60 km at 60 km/h and the next 60 km at 30 km/h. What is its average speed for the whole trip?',
        ar: 'تقطع سيارة 60 كم بسرعة 60 كم/س، ثم 60 كم أخرى بسرعة 30 كم/س. ما متوسط سرعتها للرحلة كلها؟',
      },
      options: ['40 km/h', '45 km/h', '50 km/h', '35 km/h'],
      answer: 0,
      hint: {
        en: 'Average speed is total distance divided by total time. Find each part\'s time first.',
        ar: 'متوسط السرعة = المسافة الكلية ÷ الزمن الكلي. احسب زمن كل جزء أولاً.',
      },
      explain: {
        en: 'The first part takes 1 hour and the second 2 hours, so 120 km in 3 hours is 40 km/h. The tempting 45 is the average of the two speeds, which is wrong because the car spends longer at the slow speed.',
        ar: 'الجزء الأول يستغرق ساعة والثاني ساعتين، فتكون 120 كم في 3 ساعات = 40 كم/س. أما 45 المغرية فهي متوسط السرعتين، وهو خطأ لأن السيارة تقضي وقتاً أطول بالسرعة البطيئة.',
      },
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'Write `original_price(final, discount_percent)` that returns the price before the discount, rounded to 2 decimal places. For example a final price of 80 after a 20% discount was 100.',
        ar: 'اكتب `original_price(final, discount_percent)` التي تعيد السعر قبل الخصم، مقرّباً إلى منزلتين عشريتين. مثلاً سعر نهائي 80 بعد خصم 20% كان 100.',
      },
      starter: 'def original_price(final, discount_percent):\n    return final + final * discount_percent / 100\n',
      solution: 'def original_price(final, discount_percent):\n    return round(final / (1 - discount_percent / 100), 2)\n',
      tests: [
        { call: 'original_price(80, 20)', expect: 100 },
        { call: 'original_price(75, 25)', expect: 100 },
        { call: 'original_price(45, 10)', expect: 50 },
      ],
      hint: {
        en: 'The final price is the original times `(1 - discount / 100)`. Divide instead of adding.',
        ar: 'السعر النهائي = السعر الأصلي × `(1 - discount / 100)`. اقسم بدلاً من أن تضيف.',
      },
      explain: {
        en: 'The starter makes the classic mistake: it adds 20% of 80, which gives 96. A discount is taken from the original price, so going back means dividing by the multiplier.',
        ar: 'الكود الأولي يقع في الخطأ الشائع: يضيف 20% من 80 فيعطي 96. الخصم يُحسب من السعر الأصلي، لذا فالرجوع يعني القسمة على المُضاعِف.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A father is 3 times as old as his son. In 10 years he will be twice as old. How old is the son now?',
        ar: 'عمر الأب ثلاثة أضعاف عمر ابنه. بعد 10 سنوات سيصبح ضعفه. كم عمر الابن الآن؟',
      },
      options: ['10', '15', '20', '5'],
      answer: 0,
      hint: {
        en: 'Try each option: is the father 3 times older now and 2 times older in 10 years?',
        ar: 'جرّب كل خيار: هل الأب ثلاثة أضعاف الآن، وضعفان بعد 10 سنوات؟',
      },
      explain: {
        en: 'Son 10, father 30. In 10 years: 20 and 40, and 40 is twice 20. Testing the options is often faster than writing equations in a timed test.',
        ar: 'الابن 10 والأب 30. بعد 10 سنوات: 20 و 40، و 40 ضعف 20. تجربة الخيارات غالباً أسرع من كتابة المعادلات في اختبار محدود الوقت.',
      },
    },
  ],
};

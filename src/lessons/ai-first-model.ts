import type { Lesson } from './types';

export const aiFirstModel: Lesson = {
  id: 'ai-first-model',
  tag: 'AI',
  title: { en: 'How a model learns from examples', ar: 'كيف يتعلّم النموذج من الأمثلة' },
  summary: {
    en: 'Build a tiny nearest-neighbour classifier, measure its accuracy, and spot overfitting and bias.',
    ar: 'ابنِ مصنّفاً صغيراً بطريقة أقرب جار، وقِس دقته، واكتشف الإفراط في التخصيص والتحيّز.',
  },
  minutes: 15,
  roadmapSteps: ['ai_fundamentals'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: '**Machine learning** means a program learns a pattern from examples instead of following rules you wrote.\n**Supervised learning:** every example has the right answer (a label), such as emails marked spam or not spam.\n**Unsupervised learning:** no labels; the model finds groups by itself.\n**Reinforcement learning:** the model tries actions and learns from rewards.\n\nThe simplest supervised model: to label a new point, copy the label of the closest example you have seen.',
        ar: '**تعلّم الآلة** يعني أن البرنامج يتعلّم نمطاً من الأمثلة بدلاً من اتباع قواعد كتبتها أنت.\n**التعلّم الموجَّه:** لكل مثال إجابة صحيحة (وسم)، مثل رسائل معلَّمة بأنها مزعجة أو لا.\n**التعلّم غير الموجَّه:** بلا وسوم؛ يجد النموذج المجموعات بنفسه.\n**التعلّم المعزَّز:** يجرّب النموذج أفعالاً ويتعلّم من المكافآت.\n\nأبسط نموذج موجَّه: لتوسم نقطة جديدة، انسخ وسم أقرب مثال رأيته.',
      },
      code: '# (hours studied, hours slept) -> result\ntraining = [((8, 7), "pass"), ((1, 4), "fail"), ((6, 8), "pass"), ((2, 5), "fail")]\n\n# new student (7, 6): the closest example is (8, 7) -> "pass"',
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'Write `predict(training, point)` that returns the label of the training example closest to `point`. Use squared distance: (x1 − x2)² + (y1 − y2)².',
        ar: 'اكتب `predict(training, point)` التي تعيد وسم أقرب مثال تدريب إلى `point`. استخدم مربع المسافة: (x1 − x2)² + (y1 − y2)².',
      },
      starter: 'def predict(training, point):\n    return training[0][1]\n',
      solution:
        'def predict(training, point):\n    def distance(example):\n        (x, y), _ = example\n        return (x - point[0]) ** 2 + (y - point[1]) ** 2\n    return min(training, key=distance)[1]\n',
      tests: [
        { call: 'predict([((8, 7), "pass"), ((1, 4), "fail")], (7, 6))', expect: 'pass' },
        { call: 'predict([((8, 7), "pass"), ((1, 4), "fail")], (2, 3))', expect: 'fail' },
        { call: 'predict([((0, 0), "a"), ((5, 5), "b"), ((9, 9), "c")], (6, 4))', expect: 'b' },
      ],
      hint: { en: 'Use `min(training, key=...)` with a function that measures the distance to `point`.', ar: 'استخدم `min(training, key=...)` مع دالة تقيس المسافة إلى `point`.' },
      explain: {
        en: 'This is k-nearest neighbours with k = 1. Real models learn weights instead of keeping every example, but the idea is the same: similar inputs should get similar answers.',
        ar: 'هذه خوارزمية أقرب الجيران مع k = 1. والنماذج الحقيقية تتعلّم أوزاناً بدلاً من الاحتفاظ بكل مثال، لكن الفكرة واحدة: المدخلات المتشابهة يجب أن تحصل على إجابات متشابهة.',
      },
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'Now measure it. Write `accuracy(predicted, actual)` that returns the share of predictions that match, from 0 to 1, rounded to 2 decimal places.',
        ar: 'الآن قِسه. اكتب `accuracy(predicted, actual)` التي تعيد نسبة التوقعات المطابقة، من 0 إلى 1، مقرّبة إلى منزلتين عشريتين.',
      },
      starter: 'def accuracy(predicted, actual):\n    return 1.0\n',
      solution:
        'def accuracy(predicted, actual):\n    right = sum(1 for p, a in zip(predicted, actual) if p == a)\n    return round(right / len(actual), 2)\n',
      tests: [
        { call: 'accuracy(["pass", "fail", "pass"], ["pass", "pass", "pass"])', expect: 0.67 },
        { call: 'accuracy(["a", "b"], ["a", "b"])', expect: 1 },
      ],
      hint: { en: 'Count matching pairs with `zip`, then divide by the total.', ar: 'عدّ الأزواج المتطابقة بـ `zip`، ثم اقسم على العدد الكلي.' },
      explain: {
        en: 'Always measure on examples the model did **not** train on (a test set). Accuracy on the training data says little: our 1-nearest-neighbour model scores 100% there by copying.',
        ar: 'قِس دائماً على أمثلة **لم** يتدرّب عليها النموذج (مجموعة اختبار). فالدقة على بيانات التدريب لا تقول الكثير: نموذج أقرب جار يحصل فيها على 100% بالنسخ.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A model scores 99% on its training data and 60% on new data. What is happening?',
        ar: 'نموذج يحصل على 99% على بيانات تدريبه و 60% على بيانات جديدة. ماذا يحدث؟',
      },
      options: [
        { en: 'Overfitting: it memorised the examples', ar: 'إفراط في التخصيص: حفظ الأمثلة عن ظهر قلب' },
        { en: 'Underfitting: it is too simple to learn', ar: 'نقص في التخصيص: أبسط من أن يتعلّم' },
        { en: 'Nothing: 60% is normal for any model', ar: 'لا شيء: 60% طبيعية لأي نموذج' },
      ],
      answer: 0,
      hint: { en: 'Great on what it has seen, poor on what it has not.', ar: 'ممتاز فيما رآه، وضعيف فيما لم يره.' },
      explain: {
        en: 'Overfitting is learning the noise of the training set. More data, a simpler model or regularisation help. Underfitting shows up as poor scores on both sets.',
        ar: 'الإفراط في التخصيص هو تعلّم ضجيج بيانات التدريب. وتساعد البيانات الأكثر أو النموذج الأبسط أو التنظيم (regularisation). أما نقص التخصيص فيظهر كدرجات ضعيفة في المجموعتين.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A hiring model was trained on ten years of past hires, most of them men. What is the main risk?',
        ar: 'نموذج توظيف تدرّب على عشر سنوات من التعيينات السابقة، ومعظمها رجال. ما الخطر الأساسي؟',
      },
      options: [
        { en: 'It repeats the old bias and ranks women lower', ar: 'يكرّر التحيّز القديم ويضع النساء في مرتبة أدنى' },
        { en: 'It runs too slowly to rank many applicants', ar: 'يعمل ببطء شديد لترتيب متقدمين كثيرين' },
        { en: 'It needs a GPU to make any predictions', ar: 'يحتاج معالج رسوميات ليقدّم أي توقع' },
      ],
      answer: 0,
      hint: { en: 'A model learns whatever patterns are in its data, fair or not.', ar: 'النموذج يتعلّم كل الأنماط الموجودة في بياناته، عادلة كانت أم لا.' },
      explain: {
        en: 'Models copy patterns, including unfair ones. Check results per group, remove features that stand in for protected traits, and keep a human in the loop for high-stakes decisions.',
        ar: 'النماذج تنسخ الأنماط، بما فيها غير العادلة. افحص النتائج لكل فئة، وأزل الخصائص التي تنوب عن صفات محمية، وأبقِ إنساناً في الحلقة للقرارات المهمة.',
      },
    },
  ],
};

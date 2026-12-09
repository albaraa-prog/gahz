import type { Lesson } from './types';

export const llmTokensContext: Lesson = {
  id: 'llm-tokens-context',
  tag: 'LLMs',
  title: { en: 'Tokens, context windows and hallucinations', ar: 'الرموز ونافذة السياق والهلوسة' },
  summary: {
    en: 'See how an LLM picks the next token, estimate what fits in its context, and ground its answers to cut hallucinations.',
    ar: 'اعرف كيف يختار النموذج اللغوي الرمز التالي، وقدّر ما يتسع له سياقه، واربط إجاباته بمصادر لتقلّ الهلوسة.',
  },
  minutes: 14,
  roadmapSteps: ['llms'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'A large language model reads text as **tokens**, pieces of words. In English one token is about 4 characters or ¾ of a word; Arabic usually needs more tokens for the same text.\n\nIt answers by predicting **the next token**, again and again. It has no database of facts: it produces what sounds likely, which is usually right and sometimes confidently wrong (a **hallucination**).',
        ar: 'يقرأ النموذج اللغوي الكبير النص على شكل **رموز (tokens)**، وهي أجزاء من الكلمات. في الإنجليزية يعادل الرمز نحو 4 أحرف أو ¾ كلمة، والعربية تحتاج عادةً رموزاً أكثر للنص نفسه.\n\nويجيب بتوقّع **الرمز التالي** مرة بعد مرة. ليس لديه قاعدة بيانات للحقائق: إنه ينتج ما يبدو محتملاً، وهو صحيح غالباً وخاطئ بثقة أحياناً (**هلوسة**).',
      },
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'Write `fits(chars, reply_tokens, window)` that estimates the prompt\'s tokens as `chars / 4` (rounded up) and returns `True` if the prompt plus the reply fit in the context window.',
        ar: 'اكتب `fits(chars, reply_tokens, window)` التي تقدّر رموز الأمر بـ `chars / 4` (مقرّبة للأعلى) وتعيد `True` إن اتسعت نافذة السياق للأمر مع الرد.',
      },
      starter: 'def fits(chars, reply_tokens, window):\n    return chars <= window\n',
      solution:
        'import math\n\ndef fits(chars, reply_tokens, window):\n    prompt_tokens = math.ceil(chars / 4)\n    return prompt_tokens + reply_tokens <= window\n',
      tests: [
        { call: 'fits(4000, 500, 2000)', expect: true },
        { call: 'fits(8000, 500, 2000)', expect: false },
        { call: 'fits(1999, 0, 500)', expect: true },
      ],
      hint: { en: 'Convert characters to tokens with `math.ceil(chars / 4)`, add the reply, compare with the window.', ar: 'حوّل الأحرف إلى رموز بـ `math.ceil(chars / 4)`، وأضف الرد، وقارن بالنافذة.' },
      explain: {
        en: 'The window holds the prompt **and** the answer. Fill it with a long document and the model has no room to reply, or older parts get cut. Use a real tokenizer when the count matters.',
        ar: 'النافذة تتسع للأمر **و**للإجابة معاً. إن ملأتها بمستند طويل لن يجد النموذج مساحة للرد، أو تُقطع الأجزاء الأقدم. واستخدم أداة ترميز حقيقية عندما يهم العدد.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'You want the same, predictable answer every time for a data-extraction task. What do you set?',
        ar: 'تريد الإجابة نفسها المتوقعة في كل مرة لمهمة استخراج بيانات. ماذا تضبط؟',
      },
      options: [
        { en: 'A low temperature, close to 0', ar: 'درجة حرارة منخفضة، قريبة من 0' },
        { en: 'A high temperature, close to 1', ar: 'درجة حرارة مرتفعة، قريبة من 1' },
        { en: 'A much longer maximum reply length', ar: 'طول أقصى أكبر بكثير للرد' },
      ],
      answer: 0,
      hint: { en: 'Temperature controls how often the model picks less likely tokens.', ar: 'درجة الحرارة تتحكم في عدد مرات اختيار النموذج لرموز أقل احتمالاً.' },
      explain: {
        en: 'Low temperature makes the model choose the most likely token, so output is stable. Higher temperature adds variety, which suits brainstorming or creative writing.',
        ar: 'درجة الحرارة المنخفضة تجعل النموذج يختار الرمز الأكثر احتمالاً، فتثبت النتيجة. والأعلى تضيف تنوعاً يناسب العصف الذهني أو الكتابة الإبداعية.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A support bot must answer questions about your company\'s own policies, and it keeps inventing rules. What helps most?',
        ar: 'روبوت دعم يجب أن يجيب عن أسئلة سياسات شركتك، ويستمر في اختراع قواعد. ما الذي يفيد أكثر؟',
      },
      options: [
        { en: 'Retrieve the right policy text and put it in the prompt', ar: 'استرجع نص السياسة المناسب وضعه في الأمر' },
        { en: 'Tell the model to be more confident in its answers', ar: 'اطلب من النموذج أن يكون أكثر ثقة في إجاباته' },
        { en: 'Raise the temperature so it tries other answers', ar: 'ارفع درجة الحرارة ليجرّب إجابات أخرى' },
      ],
      answer: 0,
      hint: { en: 'The model cannot know a document it has never seen.', ar: 'لا يستطيع النموذج معرفة مستند لم يره قط.' },
      explain: {
        en: 'This is retrieval-augmented generation (RAG): search your documents, paste the relevant parts into the prompt, and tell the model to answer only from them and to say "I don\'t know" otherwise.',
        ar: 'هذا هو التوليد المعزَّز بالاسترجاع (RAG): ابحث في مستنداتك، والصق الأجزاء المتعلقة في الأمر، واطلب من النموذج أن يجيب منها فقط وأن يقول "لا أعرف" فيما عداها.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Which task is the riskiest to hand to an LLM without checking its output?',
        ar: 'أي مهمة هي الأخطر عند تسليمها لنموذج لغوي دون مراجعة ناتجه؟',
      },
      options: [
        { en: 'Quoting exact legal citations and figures', ar: 'اقتباس مراجع قانونية وأرقام دقيقة' },
        { en: 'Rewriting a paragraph in a friendlier tone', ar: 'إعادة صياغة فقرة بنبرة أكثر ودّاً' },
        { en: 'Suggesting names for a new side project', ar: 'اقتراح أسماء لمشروع جانبي جديد' },
      ],
      answer: 0,
      hint: { en: 'Where does a plausible-sounding mistake cost the most?', ar: 'أين يكلّف الخطأ الذي يبدو معقولاً أكثر؟' },
      explain: {
        en: 'LLMs are strong at language tasks and weak at exact recall. Invented case numbers and statistics look real, so always verify facts, quotes and numbers against a source.',
        ar: 'النماذج اللغوية قوية في مهام اللغة وضعيفة في التذكّر الدقيق. وأرقام القضايا والإحصاءات المخترعة تبدو حقيقية، فتحقّق دائماً من الحقائق والاقتباسات والأرقام من مصدر.',
      },
    },
  ],
};

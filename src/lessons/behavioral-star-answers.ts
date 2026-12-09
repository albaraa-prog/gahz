import type { Lesson } from './types';

export const behavioralStarAnswers: Lesson = {
  id: 'behavioral-star-answers',
  tag: 'Interview',
  title: { en: 'Answer behavioral questions with STAR', ar: 'أجب عن الأسئلة السلوكية بطريقة STAR' },
  summary: {
    en: 'Build answers from your own stories, spot weak ones, and prepare the questions you ask at the end.',
    ar: 'ابنِ إجاباتك من قصصك الخاصة، واكتشف الإجابات الضعيفة، وجهّز الأسئلة التي تطرحها في النهاية.',
  },
  minutes: 12,
  roadmapSteps: ['behavioral'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'Questions such as "Tell me about a time you…" want a real story, told in four parts:\n**Situation:** where and when, in one or two sentences.\n**Task:** what you had to achieve.\n**Action:** what **you** did. This is the longest part.\n**Result:** what happened, with a number if you can, and what you learned.\n\nAim for about two minutes. Prepare five stories you can bend to fit most questions.',
        ar: 'أسئلة مثل "حدّثنا عن موقف…" تريد قصة حقيقية تُروى في أربعة أجزاء:\n**الموقف (Situation):** أين ومتى، في جملة أو اثنتين.\n**المهمة (Task):** ما كان عليك تحقيقه.\n**الإجراء (Action):** ماذا فعلت **أنت**. وهو الجزء الأطول.\n**النتيجة (Result):** ماذا حدث، برقم إن أمكن، وماذا تعلّمت.\n\nاستهدف دقيقتين تقريباً. وجهّز خمس قصص يمكنك تكييفها لمعظم الأسئلة.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Which sentence belongs in the **Action** part of a STAR answer?',
        ar: 'أي جملة تنتمي إلى جزء **الإجراء** في إجابة STAR؟',
      },
      options: [
        { en: '"I wrote a script that checked every file before upload."', ar: '"كتبتُ سكربتاً يفحص كل ملف قبل رفعه."' },
        { en: '"Our team was building a new app for a bank in Muscat."', ar: '"كان فريقنا يبني تطبيقاً جديداً لبنك في مسقط."' },
        { en: '"Upload errors dropped by 80% over the next month."', ar: '"انخفضت أخطاء الرفع 80% خلال الشهر التالي."' },
      ],
      answer: 0,
      hint: { en: 'Action is what you personally did.', ar: 'الإجراء هو ما فعلته أنت شخصياً.' },
      explain: {
        en: 'The bank sentence sets the Situation and the 80% is the Result. Action uses "I" and a concrete step. Many candidates say "we" all the way through and the interviewer cannot tell what they did.',
        ar: 'جملة البنك تحدد الموقف، و 80% هي النتيجة. أما الإجراء فيستخدم "أنا" وخطوة ملموسة. كثير من المتقدمين يقولون "نحن" طوال الإجابة فلا يعرف المقابِل ماذا فعلوا هم.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: '"What is your biggest weakness?" Which answer works best?',
        ar: '"ما أكبر نقطة ضعف لديك؟" أي إجابة هي الأفضل؟',
      },
      options: [
        {
          en: 'A real but fixable weakness, and what you are doing about it',
          ar: 'نقطة ضعف حقيقية قابلة للتحسين، وما تفعله لمعالجتها',
        },
        { en: '"I am a perfectionist and I just work too hard."', ar: '"أنا شخص مثالي جداً وأعمل أكثر من اللازم."' },
        { en: '"I honestly do not think I have any weaknesses."', ar: '"بصراحة لا أظن أن لدي أي نقاط ضعف."' },
      ],
      answer: 0,
      hint: {
        en: 'The interviewer is testing self-awareness, not looking for a flaw to reject you.',
        ar: 'المقابِل يختبر وعيك بذاتك، ولا يبحث عن عيب ليرفضك.',
      },
      explain: {
        en: 'For example: "I used to stay quiet in meetings when I disagreed. Now I write my point down first and raise it before the meeting ends." Disguised strengths sound rehearsed, and "none" sounds unaware.',
        ar: 'مثال: "كنت أصمت في الاجتماعات عندما أختلف. الآن أكتب رأيي أولاً وأطرحه قبل نهاية الاجتماع." أما نقاط القوة المتنكرة فتبدو محفوظة، و"لا شيء" تبدو قلة وعي.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'You are asked about a conflict with a teammate. What should the story show?',
        ar: 'سُئلت عن خلاف مع زميل. ماذا يجب أن تُظهر القصة؟',
      },
      options: [
        { en: 'How you listened, found common ground and moved forward', ar: 'كيف استمعت ووجدت أرضية مشتركة وتقدّمتم' },
        { en: 'How you proved that you were right and they were wrong', ar: 'كيف أثبتّ أنك على حق وأنه كان مخطئاً' },
        { en: 'How you reported the teammate to your manager quickly', ar: 'كيف أبلغت مديرك عن الزميل بسرعة' },
      ],
      answer: 0,
      hint: { en: 'They want to know what you will be like to work with.', ar: 'يريدون أن يعرفوا كيف سيكون العمل معك.' },
      explain: {
        en: 'Conflict questions test teamwork. A good story keeps respect for the other person, focuses on the shared goal and ends with a result and a lesson.',
        ar: 'أسئلة الخلاف تختبر العمل الجماعي. والقصة الجيدة تحافظ على احترام الطرف الآخر، وتركّز على الهدف المشترك، وتنتهي بنتيجة ودرس.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'At the end the interviewer asks: "Do you have any questions for us?" Which question is strongest?',
        ar: 'في النهاية يسألك المقابِل: "هل لديك أي أسئلة لنا؟" أي سؤال هو الأقوى؟',
      },
      options: [
        {
          en: '"What would a great first three months in this role look like?"',
          ar: '"كيف تبدو الأشهر الثلاثة الأولى الممتازة في هذا الدور؟"',
        },
        { en: '"No, I think you have covered everything already."', ar: '"لا، أظن أنكم غطّيتم كل شيء بالفعل."' },
        { en: '"How many days of holiday do I get in the first year?"', ar: '"كم يوم إجازة أحصل عليه في السنة الأولى؟"' },
      ],
      answer: 0,
      hint: { en: 'Show interest in doing the job well.', ar: 'أظهر اهتمامك بأداء العمل جيداً.' },
      explain: {
        en: 'It shows you are already thinking about succeeding, and the answer tells you what they really expect. Holidays and pay are fair questions, but better asked once you have an offer.',
        ar: 'يُظهر أنك تفكر مسبقاً في النجاح، والجواب يخبرك بما يتوقعونه فعلاً. أسئلة الإجازات والراتب مشروعة، لكن الأفضل طرحها بعد حصولك على عرض.',
      },
    },
  ],
};

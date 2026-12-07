import type { Lesson } from './types';

export const projectProfileUnityScene: Lesson = {
  id: 'project-profile-unity-scene',
  tag: 'Unity · Project',
  title: { en: 'Project: profile and speed up a Unity scene', ar: 'مشروع: قِس أداء مشهد Unity وسرّعه' },
  summary: {
    en: 'A step-by-step guide to follow with Unity open. You make a slow scene on purpose, find the bottleneck with the Profiler and Frame Debugger, fix it and write a before-and-after report.',
    ar: 'دليل خطوة بخطوة تتبعه و Unity مفتوح أمامك. تصنع مشهداً بطيئاً عمداً، وتجد الاختناق بالـProfiler و Frame Debugger، ثم تصلحه وتكتب تقريراً قبل وبعد.',
  },
  minutes: 60,
  roadmapSteps: ['tech_art_pipeline', 'unity'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: '**You need:** a Unity 6 URP project. A phone with a USB cable makes the results more realistic, but a PC build works too.\n\n**Why this project:** "How would you optimize this scene?" is the most common technical artist interview question. A written case study with real numbers is the best possible answer.',
        ar: '**تحتاج:** مشروع Unity 6 بـURP. والهاتف مع كابل USB يجعل النتائج أقرب للواقع، لكن نسخة للحاسوب تكفي أيضاً.\n\n**لماذا هذا المشروع:** "كيف ستحسّن أداء هذا المشهد؟" هو أشهر سؤال في مقابلات الفنان التقني. ودراسة حالة مكتوبة بأرقام حقيقية هي أفضل إجابة ممكنة.',
      },
    },
    {
      kind: 'explain',
      text: {
        en: '**Step 1: build a slow scene on purpose**\nCreate an empty GameObject with this script and press Play. It spawns 3,000 shadow-casting cubes, each with its own material copy.',
        ar: '**الخطوة 1: ابنِ مشهداً بطيئاً عمداً**\nأنشئ GameObject فارغاً عليه هذا السكربت واضغط Play. ينشئ 3,000 مكعب تُلقي ظلالاً، لكل منها نسخة مادة خاصة.',
      },
      code:
        'using UnityEngine;\n\npublic class SlowScene : MonoBehaviour\n{\n    void Start()\n    {\n        for (int i = 0; i < 3000; i++)\n        {\n            var cube = GameObject.CreatePrimitive(PrimitiveType.Cube);\n            cube.transform.position = Random.insideUnitSphere * 40f;\n            // .material creates a new material copy for every cube\n            cube.GetComponent<Renderer>().material.color = Random.ColorHSV();\n        }\n    }\n}',
    },
    {
      kind: 'choice',
      text: {
        en: 'Checkpoint. Your target is 60 frames per second. How many milliseconds can one frame take?',
        ar: 'نقطة تحقق. هدفك 60 إطاراً في الثانية. كم ميلي ثانية يمكن أن يستغرق الإطار الواحد؟',
      },
      options: ['About 16.7 ms', '60 ms', '33.3 ms', '6 ms'],
      answer: 0,
      hint: {
        en: 'One second is 1,000 ms. Divide it by the number of frames.',
        ar: 'الثانية 1,000 ميلي ثانية. اقسمها على عدد الإطارات.',
      },
      explain: {
        en: '1000 / 60 ≈ 16.7 ms, and 30 FPS gives 33.3 ms. Budgets are always talked about in milliseconds because costs add up in ms, while FPS does not add.',
        ar: '1000 / 60 ≈ 16.7 ميلي ثانية، و30 إطاراً تعطي 33.3. ويُتحدث عن الميزانيات دائماً بالميلي ثانية لأن الكلفة تُجمع بالميلي ثانية، أما عدد الإطارات فلا يُجمع.',
      },
    },
    {
      kind: 'explain',
      text: {
        en: '**Step 2: measure**\n1. Open **Window > Analysis > Profiler** and press Play. Click a frame in the CPU graph and switch the lower panel to **Timeline**. Note the frame time in ms.\n2. Open **Window > Analysis > Frame Debugger** and click **Enable**. Count the draw calls and read why batches could not be combined.\n3. For real numbers, open **File > Build Profiles**, tick **Development Build** and **Autoconnect Profiler**, and build to your phone or PC. Profile that build, because the editor adds its own cost.\n4. Write down: frame time, CPU main thread time, render thread time, draw calls / batches.',
        ar: '**الخطوة 2: قِس**\n1. افتح **Window > Analysis > Profiler** واضغط Play. اضغط على إطار في رسم CPU واجعل اللوحة السفلى **Timeline**. سجّل زمن الإطار بالميلي ثانية.\n2. افتح **Window > Analysis > Frame Debugger** واضغط **Enable**. عُدّ الـdraw calls واقرأ لماذا لم تُدمج الدفعات.\n3. للأرقام الحقيقية افتح **File > Build Profiles** وفعّل **Development Build** و **Autoconnect Profiler**، وابنِ للهاتف أو الحاسوب. قِس أداء هذه النسخة لأن المحرّر يضيف كلفته الخاصة.\n4. سجّل: زمن الإطار، وزمن الخيط الرئيسي للمعالج المركزي، وزمن خيط التصيير، وعدد الـdraw calls أو الدفعات.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Checkpoint. A frame takes 28 ms. The CPU main thread takes 25 ms, the render thread 9 ms and the GPU 7 ms. Where is the bottleneck?',
        ar: 'نقطة تحقق. يستغرق الإطار 28 ميلي ثانية: الخيط الرئيسي للمعالج المركزي 25، وخيط التصيير 9، والمعالج الرسومي 7. أين الاختناق؟',
      },
      options: [
        { en: 'The CPU main thread', ar: 'الخيط الرئيسي للمعالج المركزي' },
        { en: 'The GPU', ar: 'المعالج الرسومي' },
        { en: 'The render thread', ar: 'خيط التصيير' },
      ],
      answer: 0,
      hint: {
        en: 'The frame cannot finish before the slowest part finishes.',
        ar: 'لا يمكن أن ينتهي الإطار قبل أن ينتهي أبطأ جزء فيه.',
      },
      explain: {
        en: 'The main thread is the longest bar, so making shaders cheaper would change almost nothing. Open its Timeline or Hierarchy view and sort by time to see which scripts or systems use it. Always fix the side that is actually slow.',
        ar: 'الخيط الرئيسي هو الأطول، فجعل الـshaders أرخص لن يغيّر شيئاً تقريباً. افتح عرض Timeline أو Hierarchy له ورتّب حسب الزمن لترى أي السكربتات أو الأنظمة تستهلكه. أصلح دائماً الجانب البطيء فعلاً.',
      },
    },
    {
      kind: 'explain',
      text: {
        en: '**Step 3: change one thing at a time, and measure after each**\nTry these on your scene and write down the four numbers after every change:\n1. Replace `.material` with `.sharedMaterial`, picking from a palette of about 8 materials made once. 3,000 material copies become 8, which saves memory and setup work.\n2. On the cubes, set **Cast Shadows** to Off. Every shadow-casting object is drawn again into the shadow map.\n3. Lower the shadow distance in the URP asset, or remove cubes far from the camera.\nKeep only the changes that moved the numbers.\n\n**Step 4: write the case study (your portfolio piece)**\nOne page: the scene, the target device and budget, the before numbers, what the tools showed, what you changed and why, the after numbers, and one thing you would try next. Add Profiler and Frame Debugger screenshots. This page is what you talk through in interviews.',
        ar: '**الخطوة 3: غيّر شيئاً واحداً في كل مرة، وقِس بعد كل تغيير**\nجرّب ما يلي على مشهدك وسجّل الأرقام الأربعة بعد كل تغيير:\n1. استبدل `.material` بـ`.sharedMaterial` مع الاختيار من لوحة من نحو 8 مواد تُنشأ مرة واحدة. فتصبح 3,000 نسخة مادة 8 فقط، وهذا يوفّر الذاكرة وعمل التجهيز.\n2. اجعل **Cast Shadows** على Off في المكعبات. فكل جسم يُلقي ظلاً يُرسم مرة أخرى في خريطة الظلال.\n3. اخفض مسافة الظلال في إعدادات URP، أو احذف المكعبات البعيدة عن الكاميرا.\nاحتفظ فقط بالتغييرات التي حرّكت الأرقام.\n\n**الخطوة 4: اكتب دراسة الحالة (عملك لمعرض الأعمال)**\nصفحة واحدة: المشهد، والجهاز المستهدف والميزانية، والأرقام قبل، وما أظهرته الأدوات، وما غيّرته ولماذا، والأرقام بعد، وشيء واحد ستجرّبه لاحقاً. أضف لقطات من الـProfiler و Frame Debugger. هذه الصفحة هي ما تتحدث عنه في المقابلات.',
      },
    },
  ],
};

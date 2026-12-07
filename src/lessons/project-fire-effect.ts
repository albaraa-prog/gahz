import type { Lesson } from './types';

export const projectFireEffect: Lesson = {
  id: 'project-fire-effect',
  tag: 'Unity · Project',
  title: { en: 'Project: a magic fire orb with the Particle System', ar: 'مشروع: كرة نار سحرية بنظام الجسيمات' },
  summary: {
    en: 'A step-by-step guide to follow with Unity open. You build a glowing fire orb that leaves a trail, then check its cost like a technical artist.',
    ar: 'دليل خطوة بخطوة تتبعه و Unity مفتوح أمامك. تبني كرة نار متوهّجة تترك أثراً خلفها، ثم تفحص كلفتها كما يفعل الفنان التقني.',
  },
  minutes: 40,
  roadmapSteps: ['tech_art_pipeline'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: '**You need:** a Unity 6 project made from the **Universal 3D** template, and a soft round particle texture (any white circle that fades to transparent; make one in any paint program or use the default particle texture).\n\n**What you will build:** an orb of fire that glows, flickers and leaves a smoke trail when it moves. It uses the built-in Particle System, which runs on every platform including phones.',
        ar: '**تحتاج:** مشروع Unity 6 من قالب **Universal 3D**، و texture دائرية ناعمة للجسيمات (أي دائرة بيضاء تتلاشى إلى الشفافية؛ اصنعها في أي برنامج رسم أو استخدم texture الجسيمات الافتراضية).\n\n**ما ستبنيه:** كرة نار تتوهّج وتتراقص وتترك أثراً من الدخان عندما تتحرك. وتستخدم نظام الجسيمات المدمج الذي يعمل على كل المنصات بما فيها الهواتف.',
      },
    },
    {
      kind: 'explain',
      text: {
        en: '**Step 1: the material**\n1. Project window: right-click > **Create > Material**, name it `M_Fire`.\n2. Set its Shader to **Universal Render Pipeline > Particles > Unlit**.\n3. Surface Type: **Transparent**. Blending Mode: **Additive**.\n4. Put your soft circle texture in **Base Map** and pick an orange colour.\n\n**Step 2: the core**\n1. **GameObject > Effects > Particle System**. Rename it `FX_FireOrb`.\n2. In the **Renderer** module, set Material to `M_Fire`.\n3. Main module: Start Lifetime **0.5 to 0.9** (click the small arrow > Random Between Two Constants), Start Speed **0.3**, Start Size **0.3 to 0.6**.\n4. **Shape**: Sphere, Radius **0.15**. **Emission**: Rate over Time **40**.',
        ar: '**الخطوة 1: المادة**\n1. نافذة Project: انقر بالزر الأيمن ثم **Create > Material** وسمّها `M_Fire`.\n2. اجعل الـShader الخاص بها **Universal Render Pipeline > Particles > Unlit**.\n3. Surface Type: **Transparent**. و Blending Mode: **Additive**.\n4. ضع texture الدائرة الناعمة في **Base Map** واختر لوناً برتقالياً.\n\n**الخطوة 2: القلب**\n1. **GameObject > Effects > Particle System**. سمّه `FX_FireOrb`.\n2. في وحدة **Renderer** اجعل Material هي `M_Fire`.\n3. الوحدة الرئيسية: Start Lifetime **من 0.5 إلى 0.9** (اضغط السهم الصغير ثم Random Between Two Constants)، و Start Speed **0.3**، و Start Size **من 0.3 إلى 0.6**.\n4. **Shape**: Sphere بنصف قطر **0.15**. و **Emission**: Rate over Time **40**.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Checkpoint. Why does Additive blending suit fire?',
        ar: 'نقطة تحقق. لماذا يناسب المزج الإضافي (Additive) النار؟',
      },
      options: [
        {
          en: 'It adds the particle colour to what is behind, so overlapping particles get brighter, like light.',
          ar: 'يضيف لون الجسيم إلى ما خلفه، فتزداد الجسيمات المتداخلة سطوعاً مثل الضوء.',
        },
        { en: 'It makes particles cast shadows.', ar: 'يجعل الجسيمات تُلقي ظلالاً.' },
        { en: 'It makes particles darker as they overlap.', ar: 'يجعل الجسيمات أغمق كلما تداخلت.' },
      ],
      answer: 0,
      hint: {
        en: 'Fire emits light. What happens when you add light to light?',
        ar: 'النار تبعث الضوء. ماذا يحدث عندما تضيف ضوءاً إلى ضوء؟',
      },
      explain: {
        en: 'Additive never darkens, and black pixels add nothing, so it is ideal for fire, sparks and magic. Smoke is not a light source, so it uses normal Alpha blending instead.',
        ar: 'المزج الإضافي لا يُعتم أبداً، والبكسلات السوداء لا تضيف شيئاً، فهو مثالي للنار والشرر والسحر. أما الدخان فليس مصدر ضوء فيستخدم مزج Alpha العادي.',
      },
    },
    {
      kind: 'explain',
      text: {
        en: '**Step 3: make it alive**\n1. Tick **Color over Lifetime**: a gradient from yellow to orange to dark red, with alpha going from 255 to 0 at the end.\n2. Tick **Size over Lifetime**: a curve that starts at 1 and shrinks to 0.\n3. Tick **Noise**: Strength **0.3**, Frequency **2**. The flames now flicker.\n\n**Step 4: the trail**\n1. Right-click `FX_FireOrb` > **Effects > Particle System** to add a child, name it `Smoke`.\n2. Give it its own material with **Blending Mode: Alpha** and a grey colour.\n3. Main module: Start Lifetime **1.5**, Start Speed **0**, **Simulation Space: World**.\n4. Add a script or an Animation that moves the orb, press Play and watch the smoke stay behind.',
        ar: '**الخطوة 3: امنحه الحياة**\n1. فعّل **Color over Lifetime**: تدرّج من الأصفر إلى البرتقالي إلى الأحمر الداكن، مع alpha تنزل من 255 إلى 0 في النهاية.\n2. فعّل **Size over Lifetime**: منحنى يبدأ من 1 ويصغر إلى 0.\n3. فعّل **Noise**: Strength **0.3** و Frequency **2**. الآن تتراقص الألسنة.\n\n**الخطوة 4: الأثر**\n1. انقر بالزر الأيمن على `FX_FireOrb` ثم **Effects > Particle System** لإضافة نظام فرعي وسمّه `Smoke`.\n2. أعطه مادة خاصة بـ**Blending Mode: Alpha** ولون رمادي.\n3. الوحدة الرئيسية: Start Lifetime **1.5**، و Start Speed **0**، و **Simulation Space: World**.\n4. أضف سكربتاً أو Animation يحرّك الكرة، واضغط Play وراقب الدخان يبقى خلفها.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Checkpoint. Your smoke moves along with the orb instead of staying behind. What did you forget?',
        ar: 'نقطة تحقق. الدخان يتحرك مع الكرة بدل أن يبقى خلفها. ماذا نسيت؟',
      },
      options: [
        { en: 'Simulation Space: World on the Smoke system.', ar: 'ضبط Simulation Space على World في نظام الدخان.' },
        { en: 'Additive blending on the smoke.', ar: 'المزج الإضافي على الدخان.' },
        { en: 'A higher Rate over Time.', ar: 'قيمة أعلى لـRate over Time.' },
      ],
      answer: 0,
      hint: {
        en: 'In Local space, particles live inside the moving object\'s coordinates.',
        ar: 'في المساحة المحلية تعيش الجسيمات داخل إحداثيات الجسم المتحرك.',
      },
      explain: {
        en: 'World space leaves each particle where it was born, which is what makes a trail. The core keeps Local space so the flames stay wrapped around the orb.',
        ar: 'مساحة العالم تترك كل جسيم حيث وُلد، وهذا ما يصنع الأثر. ويبقى القلب في المساحة المحلية حتى تبقى الألسنة ملتفّة حول الكرة.',
      },
    },
    {
      kind: 'explain',
      text: {
        en: '**Step 5: check the cost**\n1. Open **Window > Analysis > Rendering Debugger**, and under Rendering turn on the **Overdraw** view. Bright areas are pixels drawn many times.\n2. Move the camera into the effect. If the screen goes white, lower Start Size, the number of particles or Max Particles.\n3. Open the Profiler and note how many milliseconds the effect costs.\n\n**Make it portfolio-ready:** add sparks (a third system with **Trails** turned on) and a point light that flickers with the fire. Record a clip, and in your breakdown say how many particles it uses at most and how you kept overdraw down.',
        ar: '**الخطوة 5: افحص الكلفة**\n1. افتح **Window > Analysis > Rendering Debugger**، وتحت Rendering فعّل عرض **Overdraw**. المناطق الساطعة بكسلات تُرسم مرات عديدة.\n2. حرّك الكاميرا داخل المؤثر. وإذا ابيضّت الشاشة فاخفض Start Size أو عدد الجسيمات أو Max Particles.\n3. افتح الـProfiler وسجّل كم ميلي ثانية يكلّف المؤثر.\n\n**اجعله جاهزاً لمعرض أعمالك:** أضف شرراً (نظام ثالث مع تفعيل **Trails**) وضوءاً نقطياً يتراقص مع النار. سجّل مقطعاً، واذكر في شرحك أقصى عدد للجسيمات وكيف خفّضت الـoverdraw.',
      },
    },
  ],
};

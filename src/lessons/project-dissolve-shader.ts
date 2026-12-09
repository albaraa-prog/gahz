import type { Lesson } from './types';

export const projectDissolveShader: Lesson = {
  id: 'project-dissolve-shader',
  tag: 'Unity · Project',
  title: { en: 'Project: a dissolve shader in Shader Graph', ar: 'مشروع: shader للذوبان في Shader Graph' },
  summary: {
    en: 'A step-by-step guide to follow with Unity open. You build a dissolve effect with a glowing edge, the most common first portfolio shader.',
    ar: 'دليل خطوة بخطوة تتبعه و Unity مفتوح أمامك. تبني مؤثر ذوبان بحافة متوهّجة، وهو أشهر shader أول في معارض الأعمال.',
  },
  minutes: 45,
  roadmapSteps: ['tech_art_shaders'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: '**You need:** Unity 6 (free Personal licence from Unity Hub). In Unity Hub create a new project from the **Universal 3D** template, so it uses URP.\n\n**What you will build:** a material whose surface burns away through noise, with a glowing edge, controlled by one slider from 0 to 1.\n\nKeep Unity open next to this page and do each step before you press Next.',
        ar: '**تحتاج:** Unity 6 (رخصة Personal مجانية من Unity Hub). أنشئ في Unity Hub مشروعاً جديداً من قالب **Universal 3D** حتى يستخدم URP.\n\n**ما ستبنيه:** مادة يحترق سطحها ويختفي عبر نمط ضوضاء (noise) بحافة متوهّجة، ويتحكم فيه شريط واحد من 0 إلى 1.\n\nأبقِ Unity مفتوحاً بجانب هذه الصفحة ونفّذ كل خطوة قبل أن تضغط التالي.',
      },
    },
    {
      kind: 'explain',
      text: {
        en: '**Step 1: create the shader and its properties**\n1. In the Project window: right-click > **Create > Shader Graph > URP > Lit Shader Graph**. Name it `SG_Dissolve` and double-click it.\n2. In the **Blackboard** (left panel) press **+** and add:\n- `Base Map` (Texture2D)\n- `Dissolve` (Float, Mode: Slider, 0 to 1)\n- `Edge Width` (Float, default 0.05)\n- `Edge Color` (Color, Mode: HDR, orange, intensity about 3)\n3. Drag each property onto the graph.',
        ar: '**الخطوة 1: أنشئ الـshader وخصائصه**\n1. في نافذة Project: انقر بالزر الأيمن ثم **Create > Shader Graph > URP > Lit Shader Graph**. سمّه `SG_Dissolve` وانقر عليه مرتين.\n2. في **Blackboard** (اللوحة اليسرى) اضغط **+** وأضف:\n- `Base Map` (من نوع Texture2D)\n- `Dissolve` (من نوع Float، الوضع Slider، من 0 إلى 1)\n- `Edge Width` (من نوع Float، القيمة الافتراضية 0.05)\n- `Edge Color` (من نوع Color، الوضع HDR، برتقالي بشدّة نحو 3)\n3. اسحب كل خاصية إلى الرسم (graph).',
      },
    },
    {
      kind: 'explain',
      text: {
        en: '**Step 2: cut the surface away with noise**\n1. Right-click the graph > **Create Node**, search **Simple Noise**. Set Scale to 30.\n2. In the **Graph Inspector > Graph Settings**, tick **Alpha Clipping**.\n3. Connect the noise output to the master stack\'s **Alpha**, and `Dissolve` to **Alpha Clip Threshold**.\n4. Add a **Sample Texture 2D** node, connect `Base Map` to its Texture input and its RGBA output to **Base Color**.\n5. Press **Save Asset**. Pixels whose noise value is below `Dissolve` are now discarded.',
        ar: '**الخطوة 2: اقطع السطح باستخدام الضوضاء**\n1. انقر بالزر الأيمن على الرسم ثم **Create Node** وابحث عن **Simple Noise**. اضبط Scale على 30.\n2. في **Graph Inspector > Graph Settings** فعّل **Alpha Clipping**.\n3. صِل مخرج الضوضاء بخانة **Alpha** في الـmaster stack، وصِل `Dissolve` بخانة **Alpha Clip Threshold**.\n4. أضف عقدة **Sample Texture 2D**، وصِل `Base Map` بمدخل Texture فيها، ومخرج RGBA بخانة **Base Color**.\n5. اضغط **Save Asset**. البكسلات التي تقل قيمة الضوضاء فيها عن `Dissolve` تُحذف الآن.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Checkpoint. Why use Alpha Clipping here instead of making the material Transparent?',
        ar: 'نقطة تحقق. لماذا نستخدم Alpha Clipping هنا بدلاً من جعل المادة شفافة (Transparent)؟',
      },
      options: [
        {
          en: 'Clipped pixels are fully kept or removed, so the object stays opaque, writes depth and sorts correctly.',
          ar: 'البكسلات المقطوعة إما تبقى كاملة أو تُحذف، فيبقى الجسم معتماً ويكتب العمق ويُرتَّب بشكل صحيح.',
        },
        { en: 'Transparent materials cannot use textures.', ar: 'المواد الشفافة لا تستطيع استخدام الـtextures.' },
        { en: 'Alpha Clipping makes the noise move.', ar: 'الـAlpha Clipping يجعل الضوضاء تتحرك.' },
      ],
      answer: 0,
      hint: {
        en: 'Think about the sorting problems of transparent objects.',
        ar: 'فكّر في مشكلات ترتيب الأجسام الشفافة.',
      },
      explain: {
        en: 'A dissolve does not need half-see-through pixels: each pixel is either there or gone. Clipping keeps the shader in the opaque queue, so it writes depth, casts correct shadows and avoids transparency sorting.',
        ar: 'لا يحتاج الذوبان إلى بكسلات نصف شفافة: كل بكسل إما موجود أو مختفٍ. والقطع يُبقي الـshader في طابور الأجسام المعتمة، فيكتب العمق ويُلقي ظلالاً صحيحة ويتجنب مشكلات ترتيب الشفافية.',
      },
    },
    {
      kind: 'explain',
      text: {
        en: '**Step 3: add the glowing edge**\n1. Add an **Add** node: `Dissolve` + `Edge Width`.\n2. Add a **Step** node: connect the noise to **Edge** and the Add result to **In**. It outputs 1 where the noise is below `Dissolve + Edge Width`, which is a thin band just before the cut.\n3. Add a **Multiply** node: Step result × `Edge Color`. Connect it to **Emission**.\n4. Save, then right-click `SG_Dissolve` in the Project window > **Create > Material**. Put the material on a sphere and drag the `Dissolve` slider in the Inspector.',
        ar: '**الخطوة 3: أضف الحافة المتوهّجة**\n1. أضف عقدة **Add**: `Dissolve` + `Edge Width`.\n2. أضف عقدة **Step**: صِل الضوضاء بخانة **Edge** ونتيجة Add بخانة **In**. تُخرج 1 حيث تقل الضوضاء عن `Dissolve + Edge Width`، وهي شريحة رفيعة قبل القطع مباشرة.\n3. أضف عقدة **Multiply**: نتيجة Step × `Edge Color`. وصِلها بخانة **Emission**.\n4. احفظ، ثم انقر بالزر الأيمن على `SG_Dissolve` في نافذة Project ثم **Create > Material**. ضع المادة على كرة وحرّك شريط `Dissolve` في الـInspector.',
      },
    },
    {
      kind: 'blank',
      text: {
        en: 'Step 4: animate it from a script. Complete the code so the object dissolves over two seconds.',
        ar: 'الخطوة 4: حرّكه من سكربت. أكمل الكود ليذوب الجسم خلال ثانيتين.',
      },
      template:
        'using UnityEngine;\n\npublic class Dissolver : MonoBehaviour\n{\n    static readonly int DissolveId = Shader.PropertyToID("_Dissolve");\n    Material mat;\n    float t;\n\n    void Awake() => mat = GetComponent<Renderer>().material;\n\n    void Update()\n    {\n        t += Time.___ / 2f;\n        mat.___(DissolveId, Mathf.Clamp01(t));\n    }\n}',
      answers: ['deltaTime', 'SetFloat'],
      distractors: ['fixedTime', 'SetColor', 'GetFloat'],
      hint: {
        en: 'You need the seconds since the last frame, and the Material method that writes a number.',
        ar: 'تحتاج الثواني منذ الإطار السابق، ودالة الـMaterial التي تكتب رقماً.',
      },
      explain: {
        en: '`Time.deltaTime / 2` makes `t` reach 1 after two seconds. `_Dissolve` is the property\'s Reference name in the Blackboard (check it in the Graph Inspector). `.material` makes a copy per object, so each one can dissolve on its own.',
        ar: '`Time.deltaTime / 2` تجعل `t` تصل إلى 1 بعد ثانيتين. و`_Dissolve` هو اسم المرجع (Reference) للخاصية في الـBlackboard (تحقق منه في Graph Inspector). و`.material` تنشئ نسخة لكل جسم، فيذوب كل جسم وحده.',
      },
    },
    {
      kind: 'explain',
      text: {
        en: '**Make it portfolio-ready**\n- Record a short clip (Unity Recorder package, free) of the effect on a character or prop, not just a sphere.\n- Add one twist: a world-space dissolve that sweeps from bottom to top (use Position instead of noise), or a second noise for burnt-looking edges.\n- Post a breakdown: a screenshot of the graph, what each part does, and the cost (one texture sample plus one noise).\n- Put the project on GitHub and link it.',
        ar: '**اجعله جاهزاً لمعرض أعمالك**\n- سجّل مقطعاً قصيراً (حزمة Unity Recorder المجانية) للمؤثر على شخصية أو أداة، لا على كرة فقط.\n- أضف لمسة خاصة: ذوبان في إحداثيات العالم يمسح من الأسفل إلى الأعلى (استخدم Position بدل الضوضاء)، أو ضوضاء ثانية لحواف تبدو محترقة.\n- انشر شرحاً تفصيلياً: لقطة من الرسم، وما يفعله كل جزء، والكلفة (قراءة texture واحدة وضوضاء واحدة).\n- ضع المشروع على GitHub وأضف رابطه.',
      },
    },
  ],
};

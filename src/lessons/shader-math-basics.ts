import type { Lesson } from './types';

export const shaderMathBasics: Lesson = {
  id: 'shader-math-basics',
  tag: 'Technical Art',
  title: { en: 'Shader maths for technical artists', ar: 'رياضيات الـshaders للفنان التقني' },
  summary: {
    en: 'The three functions behind most dissolve, fade and glow effects: lerp, saturate and smoothstep. Then write smoothstep yourself.',
    ar: 'الدوال الثلاث وراء معظم مؤثرات الذوبان والتلاشي والتوهّج: lerp و saturate و smoothstep. ثم اكتب smoothstep بنفسك.',
  },
  minutes: 15,
  roadmapSteps: ['tech_art_shaders'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'Shaders work with numbers between **0 and 1** all the time: colour channels, masks, UVs and blend amounts. Three small functions do most of the work, in HLSL and as nodes in Shader Graph:\n\n**lerp(a, b, t)** blends from `a` to `b`. **saturate(x)** clamps `x` into 0 to 1. **smoothstep(e0, e1, x)** gives 0 below `e0`, 1 above `e1` and a soft S-curve in between.',
        ar: 'تتعامل الـshaders طوال الوقت مع أرقام بين **0 و 1**: قنوات الألوان والأقنعة وإحداثيات UV ومقادير المزج. وثلاث دوال صغيرة تقوم بمعظم العمل، في HLSL وكعُقد في Shader Graph:\n\n**lerp(a, b, t)** تمزج من `a` إلى `b`. و**saturate(x)** تحصر `x` بين 0 و 1. و**smoothstep(e0, e1, x)** تعطي 0 تحت `e0` و 1 فوق `e1` ومنحنى ناعماً على شكل S بينهما.',
      },
      code: 'float3 col  = lerp(rock, moss, mask);        // blend two colours by a mask\nfloat  glow = saturate(height * 2.0);         // keep it between 0 and 1\nfloat  edge = smoothstep(0.45, 0.55, noise);  // a soft dissolve edge',
    },
    {
      kind: 'choice',
      text: { en: 'What does `lerp(10, 20, 0.25)` return?', ar: 'ماذا تُرجع `lerp(10, 20, 0.25)`؟' },
      options: ['12.5', '15', '5', '22.5'],
      answer: 0,
      hint: {
        en: 'lerp starts at `a` and moves a fraction `t` of the way towards `b`.',
        ar: 'تبدأ lerp عند `a` وتتحرك جزءاً `t` من المسافة نحو `b`.',
      },
      explain: {
        en: '`lerp(a, b, t) = a + (b - a) * t`, so 10 + 10 * 0.25 = 12.5. With `t = 0` you get `a`, with `t = 1` you get `b`.',
        ar: '`lerp(a, b, t) = a + (b - a) * t`، أي 10 + 10 * 0.25 = 12.5. ومع `t = 0` تحصل على `a`، ومع `t = 1` تحصل على `b`.',
      },
    },
    {
      kind: 'blank',
      text: {
        en: 'Complete these Python versions of the shader functions.',
        ar: 'أكمل نسخ Python التالية من دوال الـshader.',
      },
      template:
        'def lerp(a, b, t):\n    return a + (b ___ a) * t\n\ndef saturate(x):\n    return ___(0.0, min(1.0, x))',
      answers: ['-', 'max'],
      distractors: ['+', 'min', 'abs'],
      hint: {
        en: 'lerp needs the distance from `a` to `b`. saturate first caps the value at 1, then must stop it going below 0.',
        ar: 'تحتاج lerp المسافة من `a` إلى `b`. وتحدّ saturate القيمة أولاً عند 1، ثم يجب أن تمنعها من النزول تحت 0.',
      },
      explain: {
        en: '`b - a` is the distance to travel. `min(1.0, x)` removes values above 1 and `max(0.0, ...)` removes values below 0, which is exactly what `saturate` does on the GPU, where it is usually free.',
        ar: '`b - a` هي المسافة المطلوب قطعها. و`min(1.0, x)` تزيل القيم فوق 1، و`max(0.0, ...)` تزيل القيم تحت 0، وهذا تماماً ما تفعله `saturate` على المعالج الرسومي حيث تكون غالباً بلا كلفة.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A dissolve effect uses `step(0.5, noise)` and the edge looks jagged and aliased. Which change gives a soft edge?',
        ar: 'مؤثر ذوبان يستخدم `step(0.5, noise)` والحافة تبدو مسنّنة. أي تغيير يعطي حافة ناعمة؟',
      },
      options: [
        { en: 'Use `smoothstep(0.45, 0.55, noise)` instead.', ar: 'استخدم `smoothstep(0.45, 0.55, noise)` بدلاً منها.' },
        { en: 'Use `saturate(noise)` instead.', ar: 'استخدم `saturate(noise)` بدلاً منها.' },
        { en: 'Multiply the noise by 10.', ar: 'اضرب الـnoise في 10.' },
        { en: 'Raise the texture resolution of the noise.', ar: 'ارفع دقة texture الـnoise.' },
      ],
      answer: 0,
      hint: {
        en: '`step` jumps from 0 to 1 at one value. You want a short ramp instead of a jump.',
        ar: 'تقفز `step` من 0 إلى 1 عند قيمة واحدة. وأنت تريد انحداراً قصيراً بدلاً من القفزة.',
      },
      explain: {
        en: '`step` is a hard on/off switch. `smoothstep` with two close edges makes a short, smooth ramp, so the edge is anti-aliased. The gap between the edges sets how soft it is.',
        ar: '`step` مفتاح تشغيل وإطفاء حادّ. أما `smoothstep` مع حدّين متقاربين فتصنع انحداراً قصيراً ناعماً، فتصبح الحافة بلا تسنين. والمسافة بين الحدّين تحدد درجة النعومة.',
      },
    },
    {
      kind: 'order',
      text: {
        en: 'Put the steps of `smoothstep(e0, e1, x)` in order.',
        ar: 'رتّب خطوات `smoothstep(e0, e1, x)`.',
      },
      lines: [
        'def smoothstep(e0, e1, x):',
        '    t = (x - e0) / (e1 - e0)',
        '    t = max(0.0, min(1.0, t))',
        '    return t * t * (3 - 2 * t)',
      ],
      hint: {
        en: 'First find how far `x` is between the edges, then clamp it, then shape the curve.',
        ar: 'أولاً جِد موقع `x` بين الحدّين، ثم احصره، ثم شكّل المنحنى.',
      },
      explain: {
        en: 'Remap `x` to 0..1 between the edges, clamp it like `saturate`, then apply `3t² - 2t³`. That polynomial starts and ends flat, which is what makes the transition look smooth.',
        ar: 'حوّل `x` إلى مدى 0..1 بين الحدّين، واحصره مثل `saturate`، ثم طبّق `3t² - 2t³`. هذا الحدّ متعدد الحدود يبدأ وينتهي مستوياً، وهذا ما يجعل الانتقال ناعماً.',
      },
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'Your turn, in real Python. Write `smoothstep(e0, e1, x)`: 0 when `x` is at or below `e0`, 1 when it is at or above `e1`, and `t * t * (3 - 2 * t)` in between, where `t` is how far `x` is from `e0` to `e1`.',
        ar: 'دورك الآن، بلغة Python حقيقية. اكتب `smoothstep(e0, e1, x)`: تُرجع 0 عندما تكون `x` عند `e0` أو تحتها، و1 عندما تكون عند `e1` أو فوقها، و`t * t * (3 - 2 * t)` بينهما، حيث `t` هي موقع `x` بين `e0` و`e1`.',
      },
      starter: 'def smoothstep(e0, e1, x):\n    # your code here\n    return 0\n\nprint(smoothstep(0, 1, 0.5))',
      solution:
        'def smoothstep(e0, e1, x):\n    t = (x - e0) / (e1 - e0)\n    t = max(0.0, min(1.0, t))\n    return t * t * (3 - 2 * t)\n\nprint(smoothstep(0, 1, 0.5))',
      tests: [
        { call: 'smoothstep(0, 1, 0.5)', expect: 0.5 },
        { call: 'smoothstep(0, 2, 1)', expect: 0.5 },
        { call: 'smoothstep(0, 1, -3)', expect: 0 },
        { call: 'smoothstep(0, 1, 5)', expect: 1 },
        { call: 'smoothstep(0, 4, 1)', expect: 0.15625 },
      ],
      hint: {
        en: 'Compute `t = (x - e0) / (e1 - e0)`, clamp it with `max` and `min`, then return the curve.',
        ar: 'احسب `t = (x - e0) / (e1 - e0)`، واحصرها باستخدام `max` و`min`، ثم أرجِع المنحنى.',
      },
      explain: {
        en: 'This is the same formula HLSL and Shader Graph use. Writing these helpers in Python is also useful outside shaders: technical artists use them in Blender and Maya tools to remap weights, falloffs and animation curves.',
        ar: 'هذه هي الصيغة نفسها التي يستخدمها HLSL و Shader Graph. وكتابة هذه الدوال بـPython مفيدة خارج الـshaders أيضاً: يستخدمها الفنانون التقنيون في أدوات Blender و Maya لإعادة ضبط الأوزان ومقدار التلاشي ومنحنيات الحركة.',
      },
    },
  ],
};

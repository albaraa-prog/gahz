import type { Lesson } from './types';

export const vectorMathsTechArt: Lesson = {
  id: 'vector-maths-tech-art',
  tag: 'Technical Art',
  title: { en: 'Vector maths for lighting and shaders', ar: 'رياضيات المتّجهات للإضاءة والـshaders' },
  summary: {
    en: 'Dot and cross products, normalizing, and how basic lighting and rim glow are built from them. Asked in almost every technical artist interview.',
    ar: 'الضرب النقطي والضرب الاتجاهي وتحويل المتّجه إلى متّجه وحدة، وكيف تُبنى منها الإضاءة الأساسية وتوهّج الحافة. تُسأل في كل مقابلة فنان تقني تقريباً.',
  },
  minutes: 20,
  roadmapSteps: ['tech_art_shaders'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'A vector is a direction with a length, like `(0, 1, 0)` for "up". Three operations power most shaders:\n\n**Length**: `sqrt(x² + y² + z²)`. **Normalize**: divide by the length so it becomes 1, keeping only the direction.\n**Dot product**: `a·b = ax*bx + ay*by + az*bz`. For two unit vectors it is the cosine of the angle between them: 1 when they point the same way, 0 at 90 degrees, -1 when opposite.\n**Cross product**: a new vector at right angles to both, used to build tangents and the "right" direction of a camera.',
        ar: 'المتّجه اتجاه له طول، مثل `(0, 1, 0)` للأعلى. وثلاث عمليات تشغّل معظم الـshaders:\n\n**الطول**: `sqrt(x² + y² + z²)`. **التحويل إلى وحدة (normalize)**: القسمة على الطول ليصبح 1 مع الإبقاء على الاتجاه فقط.\n**الضرب النقطي (dot)**: `a·b = ax*bx + ay*by + az*bz`. ولمتّجهي وحدة يساوي جيب تمام الزاوية بينهما: 1 عندما يتجهان الاتجاه نفسه، و0 عند 90 درجة، و-1 عندما يتعاكسان.\n**الضرب الاتجاهي (cross)**: متّجه جديد عمودي على الاثنين، يُستخدم لبناء الـtangents والاتجاه "يمين" للكاميرا.',
      },
      code: 'up    = (0, 1, 0)\nright = (1, 0, 0)\n\ndot(up, up)       # 1  same direction\ndot(up, right)    # 0  at 90 degrees\ndot(up, (0,-1,0)) # -1 opposite',
    },
    {
      kind: 'choice',
      text: { en: 'What is the length of the vector `(3, 4, 0)`?', ar: 'ما طول المتّجه `(3, 4, 0)`؟' },
      options: ['5', '7', '12', '25'],
      answer: 0,
      hint: {
        en: 'Square each part, add them, then take the square root.',
        ar: 'ربّع كل جزء، واجمعها، ثم خذ الجذر التربيعي.',
      },
      explain: {
        en: '3² + 4² = 9 + 16 = 25, and the square root of 25 is 5. Normalizing it gives `(0.6, 0.8, 0)`, which has length 1.',
        ar: '3² + 4² = 9 + 16 = 25، والجذر التربيعي لـ25 هو 5. وتحويله إلى وحدة يعطي `(0.6, 0.8, 0)` وطوله 1.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Basic (Lambert) diffuse lighting is `max(0, dot(N, L))`, where N is the surface normal and L points towards the light. A surface faces straight up and the light is straight overhead. What is the result?',
        ar: 'الإضاءة المنتشرة الأساسية (Lambert) هي `max(0, dot(N, L))`، حيث N هو الـnormal للسطح و L يتجه نحو الضوء. السطح يواجه الأعلى تماماً والضوء فوقه مباشرة. ما النتيجة؟',
      },
      options: ['1, fully lit', '0, dark', '0.5, half lit', '-1'],
      answer: 0,
      hint: {
        en: 'N and L are the same direction. What is the dot product of a unit vector with itself?',
        ar: 'N و L بالاتجاه نفسه. كم يساوي الضرب النقطي لمتّجه وحدة مع نفسه؟',
      },
      explain: {
        en: 'Same direction gives 1. As the light moves to the side, the dot product falls towards 0, and `max(0, ...)` keeps faces that point away from the light at 0 instead of negative.',
        ar: 'الاتجاه نفسه يعطي 1. وعندما يتحرك الضوء إلى الجانب يقل الضرب النقطي نحو 0، و`max(0, ...)` تُبقي الأوجه المعاكسة للضوء عند 0 بدلاً من قيمة سالبة.',
      },
    },
    {
      kind: 'blank',
      text: {
        en: 'Complete the dot product and the rim (Fresnel) mask. The rim is strongest where the surface turns away from the camera.',
        ar: 'أكمل الضرب النقطي وقناع الحافة (Fresnel). يكون التوهّج أقوى حيث يبتعد السطح عن مواجهة الكاميرا.',
      },
      template:
        'def dot(a, b):\n    return a[0]*b[0] + a[1]*b[1] ___ a[2]*b[2]\n\ndef rim(normal, view_dir):\n    return ___ - max(0.0, dot(normal, view_dir))',
      answers: ['+', '1'],
      distractors: ['*', '0', '-'],
      hint: {
        en: 'The dot product adds the products of each pair. Facing the camera gives a dot of 1, and the rim should be 0 there.',
        ar: 'الضرب النقطي يجمع حواصل ضرب كل زوج. ومواجهة الكاميرا تعطي 1، ويجب أن يكون التوهّج 0 هناك.',
      },
      explain: {
        en: 'The dot product sums all three products. `1 - dot(N, V)` is 0 where the surface faces the camera and close to 1 on the silhouette. Raising it to a power makes the rim thinner, exactly like the Fresnel Effect node in Shader Graph.',
        ar: 'الضرب النقطي يجمع حواصل الضرب الثلاثة. و`1 - dot(N, V)` تساوي 0 حيث يواجه السطح الكاميرا وتقترب من 1 عند حدود الشكل. ورفعها إلى أُس يجعل الحافة أرفع، تماماً مثل عقدة Fresnel Effect في Shader Graph.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'In Unity, `Vector3.Cross(Vector3.up, Vector3.forward)` returns which direction? (Unity uses a left-handed system: x right, y up, z forward.)',
        ar: 'في Unity، أي اتجاه تُرجعه `Vector3.Cross(Vector3.up, Vector3.forward)`؟ (يستخدم Unity نظاماً أيسر: x لليمين و y للأعلى و z للأمام.)',
      },
      options: ['Right (1, 0, 0)', 'Left (-1, 0, 0)', 'Up (0, 1, 0)', 'Zero (0, 0, 0)'],
      answer: 0,
      hint: {
        en: 'cross(a, b) = (ay*bz - az*by, az*bx - ax*bz, ax*by - ay*bx). Put in up = (0,1,0) and forward = (0,0,1).',
        ar: 'cross(a, b) = (ay*bz - az*by, az*bx - ax*bz, ax*by - ay*bx). عوّض up = (0,1,0) و forward = (0,0,1).',
      },
      explain: {
        en: 'The formula gives (1*1 - 0*0, 0*0 - 0*1, 0*0 - 1*0) = (1, 0, 0), which is right. The result is at 90 degrees to both inputs. Swapping the inputs flips it, so order matters.',
        ar: 'تعطي الصيغة (1*1 - 0*0، 0*0 - 0*1، 0*0 - 1*0) = (1, 0, 0)، أي اليمين. والنتيجة عمودية على المدخلين. وتبديل المدخلين يعكسها، فالترتيب مهم.',
      },
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'Your turn. Write `lambert(normal, light_dir)`: the dot product of the two vectors (each a list of 3 numbers), but never below 0.',
        ar: 'دورك الآن. اكتب `lambert(normal, light_dir)`: الضرب النقطي للمتّجهين (كل منهما قائمة من 3 أرقام)، دون أن ينزل تحت 0.',
      },
      starter: 'def lambert(normal, light_dir):\n    # your code here\n    return 0\n\nprint(lambert([0, 1, 0], [0.6, 0.8, 0]))',
      solution:
        'def lambert(normal, light_dir):\n    d = normal[0] * light_dir[0] + normal[1] * light_dir[1] + normal[2] * light_dir[2]\n    return max(0, d)\n\nprint(lambert([0, 1, 0], [0.6, 0.8, 0]))',
      tests: [
        { call: 'lambert([0, 1, 0], [0, 1, 0])', expect: 1 },
        { call: 'lambert([0, 1, 0], [0.6, 0.8, 0])', expect: 0.8 },
        { call: 'lambert([0, 1, 0], [0, -1, 0])', expect: 0 },
        { call: 'lambert([1, 0, 0], [0, 0, 1])', expect: 0 },
        { call: 'lambert([0, 0, 1], [0, 0.6, 0.8])', expect: 0.8 },
      ],
      hint: {
        en: 'Multiply the matching parts and add them up, then return `max(0, ...)` of that.',
        ar: 'اضرب الأجزاء المتقابلة واجمعها، ثم أرجِع `max(0, ...)` للنتيجة.',
      },
      explain: {
        en: 'This one line is the heart of diffuse lighting in every engine. In HLSL it is `saturate(dot(N, L))`, and in Shader Graph a Dot Product node into a Saturate node. Multiply it by the light colour and the base colour and you have a working lit shader.',
        ar: 'هذا السطر الواحد هو قلب الإضاءة المنتشرة في كل محرك. وفي HLSL يُكتب `saturate(dot(N, L))`، وفي Shader Graph عقدة Dot Product متصلة بعقدة Saturate. اضربه في لون الضوء واللون الأساسي فيصبح لديك shader مضاء يعمل.',
      },
    },
  ],
};

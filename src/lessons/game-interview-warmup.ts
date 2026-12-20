import type { Lesson } from './types';

export const gameInterviewWarmup: Lesson = {
  id: 'game-interview-warmup',
  tag: 'Game dev · Interview',
  title: { en: 'Game dev interview warm-up', ar: 'تحمية قبل مقابلة تطوير الألعاب' },
  summary: {
    en: 'The questions game studios ask again and again: frame-rate independent movement, "is the enemy in front of me?", box collisions and object pooling. Finish by writing a collision check in Python.',
    ar: 'الأسئلة التي تكررها استوديوهات الألعاب: الحركة المستقلة عن معدل الإطارات، و"هل العدو أمامي؟"، وتصادم الصناديق، وتجميع الكائنات. وتنتهي بكتابة فحص تصادم بلغة Python.',
  },
  minutes: 20,
  roadmapSteps: ['game_interview'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'Game programming interviews mix normal coding questions with a few classics that come up at almost every studio:\n\n**The frame**: at 60 FPS you have about 16.7 ms for everything. Movement is multiplied by `deltaTime` so it does not depend on frame rate.\n**Vector maths**: the dot product tells you if something is in front, behind or to the side.\n**Collisions**: a cheap box test first, exact shapes only when the boxes touch.\n**Memory**: creating and destroying objects every frame causes garbage collection spikes, so games reuse them.\n\nAlways say *why*, and mention the cost. Interviewers care more about your reasoning than the exact API name.',
        ar: 'تمزج مقابلات برمجة الألعاب بين أسئلة البرمجة العادية وبضعة أسئلة كلاسيكية تظهر في كل استوديو تقريباً:\n\n**الإطار**: عند 60 إطاراً في الثانية لديك حوالي 16.7 ملّي ثانية لكل شيء. وتُضرب الحركة في `deltaTime` حتى لا تعتمد على معدل الإطارات.\n**رياضيات المتّجهات**: الضرب النقطي يخبرك هل الشيء أمامك أم خلفك أم بجانبك.\n**التصادم**: فحص رخيص بالصناديق أولاً، ثم الأشكال الدقيقة فقط عندما تتلامس الصناديق.\n**الذاكرة**: إنشاء الكائنات وحذفها في كل إطار يسبب قفزات في جمع المهملات، لذلك تعيد الألعاب استخدامها.\n\nاذكر *السبب* دائماً، وتحدّث عن التكلفة. فالمقابِلون يهتمون بطريقة تفكيرك أكثر من اسم الدالة بالضبط.',
      },
      code: '// Unity, C#\nvoid Update()\n{\n    Vector3 input = new Vector3(Input.GetAxis("Horizontal"), 0, Input.GetAxis("Vertical"));\n    input = Vector3.ClampMagnitude(input, 1f);            // no faster diagonals\n    transform.position += input * speed * Time.deltaTime; // units per second\n}',
    },
    {
      kind: 'choice',
      text: {
        en: 'A player moves at `speed = 5` with `position += direction * speed` in `Update`, without `deltaTime`. What happens on a 144 Hz monitor compared with a 60 Hz one?',
        ar: 'يتحرك لاعب بـ `speed = 5` عبر `position += direction * speed` داخل `Update` دون `deltaTime`. ماذا يحدث على شاشة 144 هرتز مقارنة بشاشة 60 هرتز؟',
      },
      options: [
        { en: 'The player moves about 2.4 times faster', ar: 'يتحرك اللاعب أسرع بحوالي 2.4 مرة' },
        { en: 'The player moves at the same speed', ar: 'يتحرك اللاعب بالسرعة نفسها' },
        { en: 'The player moves about 2.4 times slower', ar: 'يتحرك اللاعب أبطأ بحوالي 2.4 مرة' },
      ],
      answer: 0,
      hint: {
        en: 'Update runs once per frame. How many frames per second does each monitor show?',
        ar: 'تعمل Update مرة لكل إطار. كم إطاراً في الثانية تعرض كل شاشة؟',
      },
      explain: {
        en: 'Without deltaTime the step is per frame: 144 steps a second instead of 60, so 144 / 60 = 2.4 times faster. Multiplying by `Time.deltaTime` makes it 5 units per second on every machine.',
        ar: 'دون deltaTime تكون الخطوة لكل إطار: 144 خطوة في الثانية بدل 60، أي أسرع بـ 144 ÷ 60 = 2.4 مرة. والضرب في `Time.deltaTime` يجعلها 5 وحدات في الثانية على كل جهاز.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'The player faces `forward = (0, 0, 1)`. The direction to an enemy, normalized, is `(0, 0, -1)`. What is `dot(forward, toEnemy)` and where is the enemy?',
        ar: 'يواجه اللاعب `forward = (0, 0, 1)`. والاتجاه إلى العدو بعد تحويله إلى وحدة هو `(0, 0, -1)`. كم يساوي `dot(forward, toEnemy)` وأين العدو؟',
      },
      options: [
        { en: '1, straight in front', ar: '1، أمامه مباشرة' },
        { en: '0, exactly to the side', ar: '0، بجانبه تماماً' },
        { en: '-1, straight behind', ar: '-1، خلفه مباشرة' },
      ],
      answer: 2,
      hint: {
        en: 'Multiply the matching parts and add them: 0*0 + 0*0 + 1*(-1).',
        ar: 'اضرب الأجزاء المتقابلة واجمعها: 0*0 + 0*0 + 1*(-1).',
      },
      explain: {
        en: 'The dot product is -1, so the vectors point in opposite directions and the enemy is directly behind. Above 0 means in front; compare with `cos(fov / 2)` to check a vision cone.',
        ar: 'الضرب النقطي يساوي -1، فالمتّجهان متعاكسان والعدو خلفه مباشرة. والقيمة فوق 0 تعني أمامه؛ وقارنها بـ `cos(fov / 2)` لتتحقق من مخروط الرؤية.',
      },
    },
    {
      kind: 'blank',
      text: {
        en: 'Two axis-aligned boxes overlap on the x axis when each one starts before the other ends. Complete the check.',
        ar: 'يتداخل صندوقان محاذيان للمحاور على المحور x عندما يبدأ كل منهما قبل أن ينتهي الآخر. أكمل الفحص.',
      },
      template: 'def overlap_x(a, b):\n    return a["min_x"] ___ b["max_x"] and b["min_x"] ___ a["max_x"]',
      answers: ['<=', '<='],
      distractors: ['>=', '=='],
      hint: {
        en: 'Box a must start at or before the point where b ends, and the same the other way round.',
        ar: 'يجب أن يبدأ الصندوق a عند نقطة نهاية b أو قبلها، والعكس كذلك.',
      },
      explain: {
        en: 'If either box starts after the other ends, there is a gap between them. Run the same test on every axis; the boxes collide only if all axes overlap. This is the broad-phase test physics engines run before exact shapes.',
        ar: 'إذا بدأ أي صندوق بعد نهاية الآخر فبينهما فجوة. أجرِ الفحص نفسه على كل محور؛ فلا يتصادم الصندوقان إلا إذا تداخلت كل المحاور. وهذا هو فحص المرحلة العامة الذي تجريه محركات الفيزياء قبل الأشكال الدقيقة.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A shooter creates a bullet with `Instantiate` on every shot and calls `Destroy` when it hits. The game stutters every few seconds. What do you suggest in the interview?',
        ar: 'لعبة تصويب تنشئ رصاصة بـ `Instantiate` مع كل طلقة وتستدعي `Destroy` عند الإصابة. واللعبة تتقطع كل بضع ثوانٍ. ماذا تقترح في المقابلة؟',
      },
      options: [
        { en: 'An object pool that reuses bullets', ar: 'تجميع كائنات (pool) يعيد استخدام الرصاص' },
        { en: 'Calling GC.Collect() after each shot', ar: 'استدعاء GC.Collect() بعد كل طلقة' },
        { en: 'A bigger physics time step', ar: 'خطوة زمنية أكبر للفيزياء' },
      ],
      answer: 0,
      hint: {
        en: 'The stutter comes from memory being allocated and then cleaned up. How can you avoid allocating at all?',
        ar: 'التقطّع سببه حجز الذاكرة ثم تنظيفها. كيف تتجنب الحجز من الأساس؟',
      },
      explain: {
        en: 'A pool creates bullets once and switches them on and off, so gameplay allocates almost nothing and the garbage collector has nothing to clean. Unity ships `UnityEngine.Pool.ObjectPool<T>` for this. Mention the Profiler\'s GC Alloc column as your proof.',
        ar: 'الـpool ينشئ الرصاص مرة واحدة ثم يفعّله ويعطّله، فلا يحجز اللعب تقريباً أي ذاكرة ولا يجد جامع المهملات ما ينظّفه. ويوفّر Unity لذلك `UnityEngine.Pool.ObjectPool<T>`. واذكر عمود GC Alloc في الـProfiler دليلاً على كلامك.',
      },
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'Your turn: a classic whiteboard question. Write `boxes_collide(a, b)` for 2D boxes given as `(min_x, min_y, max_x, max_y)`. Return `True` when they overlap or touch, otherwise `False`.',
        ar: 'دورك الآن، وهذا سؤال سبورة كلاسيكي. اكتب `boxes_collide(a, b)` لصناديق ثنائية الأبعاد معطاة بالشكل `(min_x, min_y, max_x, max_y)`. أرجِع `True` عندما تتداخل أو تتلامس، وإلا `False`.',
      },
      starter: 'def boxes_collide(a, b):\n    # your code here\n    return False\n\nprint(boxes_collide((0, 0, 2, 2), (1, 1, 3, 3)))',
      solution:
        'def boxes_collide(a, b):\n    return a[0] <= b[2] and b[0] <= a[2] and a[1] <= b[3] and b[1] <= a[3]\n\nprint(boxes_collide((0, 0, 2, 2), (1, 1, 3, 3)))',
      tests: [
        { call: 'boxes_collide((0, 0, 2, 2), (1, 1, 3, 3))', expect: true },
        { call: 'boxes_collide((0, 0, 1, 1), (2, 2, 3, 3))', expect: false },
        { call: 'boxes_collide((0, 0, 1, 1), (1, 0, 2, 1))', expect: true },
        { call: 'boxes_collide((0, 0, 4, 1), (1, 2, 2, 3))', expect: false },
        { call: 'boxes_collide((0, 0, 10, 10), (3, 3, 4, 4))', expect: true },
      ],
      hint: {
        en: 'Check the x range the same way as in the blank exercise, then the y range with indexes 1 and 3. Both must overlap.',
        ar: 'افحص مدى x بالطريقة نفسها التي في تمرين الفراغات، ثم مدى y بالفهرسين 1 و3. ويجب أن يتداخل الاثنان.',
      },
      explain: {
        en: 'Four comparisons, no square roots: that is why engines use boxes for the broad phase. In an interview, add that the box would be recomputed when the object rotates, and that a grid or tree avoids testing every pair, which is O(n²).',
        ar: 'أربع مقارنات دون جذور تربيعية: لهذا تستخدم المحركات الصناديق في المرحلة العامة. وفي المقابلة أضِف أن الصندوق يُعاد حسابه عند دوران الكائن، وأن الشبكة أو الشجرة تتجنب فحص كل الأزواج الذي تعقيده O(n²).',
      },
    },
  ],
};

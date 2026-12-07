import type { Lesson } from './types';

export const pythonAssetChecker: Lesson = {
  id: 'python-asset-checker',
  tag: 'Technical Art',
  title: { en: 'Build an asset checker in Python', ar: 'ابنِ أداة فحص للأصول بلغة Python' },
  summary: {
    en: 'The kind of pipeline tool technical artists write every week: check texture names and sizes before they reach the game.',
    ar: 'نوع أدوات خط الإنتاج التي يكتبها الفنانون التقنيون كل أسبوع: فحص أسماء الـtextures وأحجامها قبل أن تصل إلى اللعبة.',
  },
  minutes: 15,
  roadmapSteps: ['tech_art_pipeline'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'Studios agree on **rules** for assets: textures start with `T_`, meshes with `SM_`, materials with `M_`, and texture sizes are **powers of two** (256, 512, 1024, 2048) so they compress and mipmap well.\n\nPeople forget rules, so technical artists write small Python checks that run in Blender, Maya or before a commit and list what is wrong.',
        ar: 'تتفق الاستوديوهات على **قواعد** للأصول: تبدأ الـtextures بـ`T_` والمجسّمات بـ`SM_` والمواد بـ`M_`، وتكون أحجام الـtextures **قوى للعدد اثنين** (256 و512 و1024 و2048) حتى تُضغط وتُولَّد لها mipmaps بشكل جيد.\n\nوالناس ينسون القواعد، لذلك يكتب الفنانون التقنيون فحوصاً صغيرة بـPython تعمل في Blender أو Maya أو قبل الـcommit وتعرض ما هو خاطئ.',
      },
      code: 'textures = [\n    ("T_Rock_D", 1024, 1024),\n    ("rock_normal", 1024, 1024),   # wrong name\n    ("T_Sky", 1000, 500),          # not a power of two\n]',
    },
    {
      kind: 'choice',
      text: { en: 'Which of these sizes is a power of two?', ar: 'أي من هذه الأحجام قوة للعدد اثنين؟' },
      options: ['2048', '1000', '1536', '3000'],
      answer: 0,
      hint: {
        en: 'Start at 1 and keep doubling: 1, 2, 4, 8 ...',
        ar: 'ابدأ من 1 واستمر في المضاعفة: 1، 2، 4، 8 ...',
      },
      explain: {
        en: '2048 is 2 to the power of 11. 1536 is 1024 + 512, which is common in photos but not a power of two.',
        ar: '2048 هي 2 أُس 11. أما 1536 فهي 1024 + 512، وهي شائعة في الصور لكنها ليست قوة للعدد اثنين.',
      },
    },
    {
      kind: 'blank',
      text: {
        en: 'A neat trick: a positive number is a power of two when it has exactly one bit set. Complete the check.',
        ar: 'حيلة أنيقة: العدد الموجب قوة للعدد اثنين عندما يكون فيه بت واحد فقط مضبوطاً. أكمل الفحص.',
      },
      template: 'def is_power_of_two(n):\n    return n > 0 and (n ___ (n - 1)) == ___',
      answers: ['&', '0'],
      distractors: ['|', '1', '%'],
      hint: {
        en: 'Subtracting 1 from 1000 (binary) gives 0111. Which bitwise operator gives 0 when the two share no bits?',
        ar: 'طرح 1 من 1000 (بالثنائي) يعطي 0111. أي عامل على مستوى البتات يعطي 0 عندما لا يشترك العددان في أي بت؟',
      },
      explain: {
        en: '`n & (n - 1)` clears the lowest set bit. If nothing is left, `n` had only one bit, so it is a power of two. `n > 0` rules out 0, which would pass otherwise.',
        ar: '`n & (n - 1)` تمسح أدنى بت مضبوط. فإذا لم يبقَ شيء كان في `n` بت واحد فقط، فهو قوة للعدد اثنين. و`n > 0` تستبعد الصفر الذي كان سينجح لولاها.',
      },
    },
    {
      kind: 'order',
      text: {
        en: 'Arrange a loop that collects the names of textures that break the naming rule.',
        ar: 'رتّب حلقة تجمع أسماء الـtextures التي تخالف قاعدة التسمية.',
      },
      lines: [
        'bad = []',
        'for name, width, height in textures:',
        '    if not name.startswith("T_"):',
        '        bad.append(name)',
        'print(bad)',
      ],
      hint: {
        en: 'Create the list first, loop, check, add, then print once after the loop.',
        ar: 'أنشئ القائمة أولاً، ثم الحلقة، ثم الفحص، ثم الإضافة، ثم اطبع مرة واحدة بعد الحلقة.',
      },
      explain: {
        en: 'Each texture is a tuple, so the loop unpacks it into three names. Only names that fail the check are added, and the result is printed after the loop ends.',
        ar: 'كل texture عبارة عن tuple، فتفكّها الحلقة إلى ثلاثة أسماء. ولا يُضاف إلا ما يفشل في الفحص، وتُطبع النتيجة بعد انتهاء الحلقة.',
      },
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'Your turn. Write `find_bad_textures(textures)`. It takes a list of `(name, width, height)` and returns, in order, the names that do not start with `T_` **or** whose width or height is not a power of two.',
        ar: 'دورك الآن. اكتب `find_bad_textures(textures)`. تأخذ قائمة من `(name, width, height)` وتُرجع بالترتيب الأسماء التي لا تبدأ بـ`T_` **أو** التي عرضها أو ارتفاعها ليس قوة للعدد اثنين.',
      },
      starter:
        'def is_power_of_two(n):\n    return n > 0 and (n & (n - 1)) == 0\n\ndef find_bad_textures(textures):\n    bad = []\n    # your code here\n    return bad\n\nprint(find_bad_textures([("T_Rock_D", 1024, 1024), ("rock_N", 512, 512), ("T_Sky", 1000, 500)]))',
      solution:
        'def is_power_of_two(n):\n    return n > 0 and (n & (n - 1)) == 0\n\ndef find_bad_textures(textures):\n    bad = []\n    for name, width, height in textures:\n        if not name.startswith("T_") or not is_power_of_two(width) or not is_power_of_two(height):\n            bad.append(name)\n    return bad\n\nprint(find_bad_textures([("T_Rock_D", 1024, 1024), ("rock_N", 512, 512), ("T_Sky", 1000, 500)]))',
      tests: [
        { call: 'find_bad_textures([("T_Rock_D", 1024, 1024), ("rock_N", 512, 512), ("T_Sky", 1000, 500)])', expect: ['rock_N', 'T_Sky'] },
        { call: 'find_bad_textures([("T_A", 256, 2048), ("T_B", 64, 64)])', expect: [] },
        { call: 'find_bad_textures([("T_Wide", 2048, 1536)])', expect: ['T_Wide'] },
        { call: 'find_bad_textures([])', expect: [] },
      ],
      hint: {
        en: 'Loop with `for name, width, height in textures:`. A texture is bad if any one of the three checks fails, so join them with `or`.',
        ar: 'استخدم الحلقة `for name, width, height in textures:`. وتكون الـtexture خاطئة إذا فشل أي فحص من الثلاثة، فاربطها بـ`or`.',
      },
      explain: {
        en: 'In Blender the same function would read `bpy.data.images` (each has `.name` and `.size`), and in Unity an `AssetPostprocessor` could run the same rules on import. Writing the rule once and running it everywhere is the heart of pipeline work.',
        ar: 'في Blender ستقرأ الدالة نفسها `bpy.data.images` (لكل صورة `.name` و`.size`)، وفي Unity يستطيع `AssetPostprocessor` تطبيق القواعد نفسها عند الاستيراد. وكتابة القاعدة مرة واحدة وتشغيلها في كل مكان هي جوهر عمل خط الإنتاج.',
      },
    },
  ],
};

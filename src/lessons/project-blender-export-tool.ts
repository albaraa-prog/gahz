import type { Lesson } from './types';

export const projectBlenderExportTool: Lesson = {
  id: 'project-blender-export-tool',
  tag: 'Blender · Project',
  title: { en: 'Project: a Blender batch-export tool for Unity', ar: 'مشروع: أداة تصدير جماعي من Blender إلى Unity' },
  summary: {
    en: 'A step-by-step guide to follow with Blender and Unity open. You write a Python script that checks names and exports every selected mesh as a clean FBX for Unity.',
    ar: 'دليل خطوة بخطوة تتبعه و Blender و Unity مفتوحان أمامك. تكتب سكربت Python يفحص الأسماء ويصدّر كل مجسّم محدّد كملف FBX نظيف لـUnity.',
  },
  minutes: 45,
  roadmapSteps: ['tech_art_pipeline'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: '**You need:** Blender 4 or newer (free from blender.org) and a Unity project.\n\n**The problem it solves:** exporting props one by one is slow, and every manual export risks the wrong scale, the -90 degree rotation or a bad name. Studios hand this job to a script, and a script you wrote is strong evidence in a technical artist portfolio.\n\n**Setup:** in Blender add three cubes or props, name them `SM_Crate`, `SM_Barrel` and `crate_old`, then **save the .blend file** (the script exports next to it).',
        ar: '**تحتاج:** Blender 4 أو أحدث (مجاني من blender.org) ومشروع Unity.\n\n**المشكلة التي يحلّها:** تصدير الأدوات واحدة تلو الأخرى بطيء، وكل تصدير يدوي قد يخطئ في المقياس أو يُدخل دوران -90 درجة أو اسماً خاطئاً. وتسلّم الاستوديوهات هذه المهمة لسكربت، والسكربت الذي كتبته دليل قوي في معرض أعمال الفنان التقني.\n\n**التجهيز:** أضف في Blender ثلاثة مكعبات أو أدوات وسمّها `SM_Crate` و `SM_Barrel` و `crate_old`، ثم **احفظ ملف .blend** (يصدّر السكربت بجانبه).',
      },
    },
    {
      kind: 'explain',
      text: {
        en: '**Step 1: open the scripting tools**\n1. Click the **Scripting** tab at the top of Blender.\n2. In the Text Editor press **New**, and name the text `export_to_unity.py`.\n3. Select your three objects in the 3D viewport.\n4. The **Python Console** in the same tab lets you try lines one at a time. Type `bpy.context.selected_objects` and press Enter to see your selection.',
        ar: '**الخطوة 1: افتح أدوات البرمجة**\n1. اضغط تبويب **Scripting** في أعلى Blender.\n2. في محرّر النصوص (Text Editor) اضغط **New** وسمّ النص `export_to_unity.py`.\n3. حدّد الكائنات الثلاثة في نافذة العرض ثلاثية الأبعاد.\n4. تتيح **Python Console** في التبويب نفسه تجربة الأسطر واحداً تلو الآخر. اكتب `bpy.context.selected_objects` واضغط Enter لترى ما حددته.',
      },
    },
    {
      kind: 'blank',
      text: {
        en: 'Step 2: the name check. Complete the loop that collects meshes without the `SM_` prefix.',
        ar: 'الخطوة 2: فحص الأسماء. أكمل الحلقة التي تجمع المجسّمات التي لا تبدأ بالبادئة `SM_`.',
      },
      template:
        'import bpy\n\nbad = []\nfor obj in bpy.context.___:\n    if obj.type == "MESH" and not obj.name.___("SM_"):\n        bad.append(obj.name)\n\nif bad:\n    print("Rename first:", bad)',
      answers: ['selected_objects', 'startswith'],
      distractors: ['active_object', 'endswith', 'find'],
      hint: {
        en: 'You want every selected object, and a string method that checks the beginning of the name.',
        ar: 'تريد كل الكائنات المحدّدة، ودالة نصية تفحص بداية الاسم.',
      },
      explain: {
        en: '`bpy.context.selected_objects` is the selection, and `obj.type == "MESH"` skips lights and cameras. Run it with **Alt+P** (or the Run Script button) and open **Window > Toggle System Console** on Windows to see the printout: it should list `crate_old`.',
        ar: '`bpy.context.selected_objects` هي الكائنات المحدّدة، و`obj.type == "MESH"` تتخطى الأضواء والكاميرات. شغّله بـ**Alt+P** (أو زر Run Script) وافتح **Window > Toggle System Console** في Windows لترى المخرجات: يجب أن تعرض `crate_old`.',
      },
    },
    {
      kind: 'explain',
      text: {
        en: '**Step 3: export each mesh on its own**\nAdd this below the check. It exports one FBX per object into an `export` folder next to the .blend file, with the axis and scale settings Unity expects.',
        ar: '**الخطوة 3: صدّر كل مجسّم وحده**\nأضف هذا تحت الفحص. يصدّر ملف FBX لكل كائن في مجلد `export` بجانب ملف .blend، بإعدادات المحاور والمقياس التي يتوقعها Unity.',
      },
      code:
        'import os\n\nout_dir = bpy.path.abspath("//export")\nos.makedirs(out_dir, exist_ok=True)\nselection = [o for o in bpy.context.selected_objects if o.type == "MESH"]\n\nfor obj in selection:\n    bpy.ops.object.select_all(action="DESELECT")\n    obj.select_set(True)\n    bpy.ops.export_scene.fbx(\n        filepath=os.path.join(out_dir, obj.name + ".fbx"),\n        use_selection=True,\n        apply_scale_options="FBX_SCALE_ALL",\n        axis_forward="-Z",\n        axis_up="Y",\n        bake_space_transform=True,\n    )\n\nfor obj in selection:\n    obj.select_set(True)\nprint("Exported", len(selection), "files to", out_dir)',
    },
    {
      kind: 'choice',
      text: {
        en: 'Checkpoint. Why does the script deselect everything and select one object before each export?',
        ar: 'نقطة تحقق. لماذا يلغي السكربت تحديد كل شيء ويحدّد كائناً واحداً قبل كل تصدير؟',
      },
      options: [
        {
          en: 'Because `use_selection=True` exports whatever is selected, so selecting one object gives one file per object.',
          ar: 'لأن `use_selection=True` تصدّر كل ما هو محدّد، فتحديد كائن واحد يعطي ملفاً لكل كائن.',
        },
        { en: 'Because Blender can only export one object per session.', ar: 'لأن Blender لا يصدّر إلا كائناً واحداً في كل جلسة.' },
        { en: 'To make the export faster.', ar: 'لجعل التصدير أسرع.' },
      ],
      answer: 0,
      hint: {
        en: 'Look at the `use_selection` argument.',
        ar: 'انظر إلى الوسيط `use_selection`.',
      },
      explain: {
        en: 'Without that, every file would contain all the selected objects. The last loop restores the selection, so the tool leaves the artist\'s scene the way it found it, a small detail interviewers notice.',
        ar: 'دون ذلك سيحتوي كل ملف على كل الكائنات المحدّدة. والحلقة الأخيرة تعيد التحديد، فتترك الأداة مشهد الفنان كما كان، وهي تفصيلة صغيرة يلاحظها المقابِلون.',
      },
    },
    {
      kind: 'order',
      text: {
        en: 'Step 4: from memory, put the heart of the export loop back in order.',
        ar: 'الخطوة 4: من الذاكرة، أعد ترتيب قلب حلقة التصدير.',
      },
      lines: [
        'for obj in selection:',
        '    bpy.ops.object.select_all(action="DESELECT")',
        '    obj.select_set(True)',
        '    bpy.ops.export_scene.fbx(filepath=os.path.join(out_dir, obj.name + ".fbx"), use_selection=True)',
      ],
      hint: {
        en: 'Clear the selection, select one object, then export what is selected.',
        ar: 'ألغِ التحديد، وحدّد كائناً واحداً، ثم صدّر ما هو محدّد.',
      },
      explain: {
        en: 'Now try it in Unity: rename `crate_old` to `SM_CrateOld`, run the script, copy the `export` folder into the Unity project\'s `Assets` folder and drag each FBX into the scene. Rotation should read 0 and scale 1. If a prop still arrives rotated or scaled, apply its transforms in Blender first (**Ctrl+A > All Transforms**).',
        ar: 'جرّبه الآن في Unity: أعد تسمية `crate_old` إلى `SM_CrateOld`، وشغّل السكربت، وانسخ مجلد `export` إلى مجلد `Assets` في مشروع Unity، واسحب كل ملف FBX إلى المشهد. يجب أن يكون الدوران 0 والمقياس 1. وإذا وصلت أداة ما مُدارة أو بمقياس خاطئ، فطبّق تحويلاتها في Blender أولاً (**Ctrl+A > All Transforms**).',
      },
    },
    {
      kind: 'explain',
      text: {
        en: '**Make it portfolio-ready**\n- Turn the script into a small add-on with a button in the N panel (the Blender manual\'s "Add-on Tutorial" shows how).\n- Add checks for unapplied scale, missing UVs and triangle count over a budget.\n- Put it on GitHub with a README and a 30-second video: messy scene in, clean files in Unity out.\n- In interviews, explain the time it saves: "50 props went from 20 minutes of manual export to one click."',
        ar: '**اجعله جاهزاً لمعرض أعمالك**\n- حوّل السكربت إلى إضافة (add-on) صغيرة بزر في لوحة N (يشرح "Add-on Tutorial" في دليل Blender الطريقة).\n- أضف فحوصاً للمقياس غير المطبّق، و UV المفقودة، وعدد المثلثات فوق الميزانية.\n- ضعه على GitHub مع README وفيديو مدته 30 ثانية: مشهد فوضوي يدخل، وملفات نظيفة في Unity تخرج.\n- في المقابلات اشرح الوقت الذي يوفّره: "50 أداة انتقلت من 20 دقيقة من التصدير اليدوي إلى نقرة واحدة."',
      },
    },
  ],
};

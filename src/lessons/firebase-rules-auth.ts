import type { Lesson } from './types';

export const firebaseRulesAuth: Lesson = {
  id: 'firebase-rules-auth',
  tag: 'Firebase',
  title: { en: 'Firestore, Auth and security rules', ar: 'Firestore والمصادقة وقواعد الأمان' },
  summary: {
    en: 'Model data in collections, sign users in, and write the security rules that keep one user out of another\'s data.',
    ar: 'نظّم البيانات في مجموعات، وسجّل دخول المستخدمين، واكتب قواعد الأمان التي تمنع مستخدماً من بيانات غيره.',
  },
  minutes: 15,
  roadmapSteps: ['firebase'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'Firebase lets the browser talk to the database directly, with no server of your own in between. That is fast to build, and it means **security rules are your only guard**.\n\nFirestore stores **documents** (JSON-like objects) in **collections**, for example `notes/{noteId}`. Authentication gives each signed-in user a `uid`, and the rules can see it as `request.auth.uid`.',
        ar: 'يتيح Firebase للمتصفح التحدث مع قاعدة البيانات مباشرة، دون خادم خاص بك بينهما. هذا يسرّع البناء، ويعني أن **قواعد الأمان هي حارسك الوحيد**.\n\nيحفظ Firestore **المستندات** (كائنات تشبه JSON) في **مجموعات**، مثل `notes/{noteId}`. وتعطي المصادقة كل مستخدم مسجّل `uid`، وتستطيع القواعد رؤيته عبر `request.auth.uid`.',
      },
      code: "import { addDoc, collection } from 'firebase/firestore';\n\nawait addDoc(collection(db, 'notes'), {\n  owner: auth.currentUser.uid,\n  text: 'Practise SQL joins',\n  createdAt: serverTimestamp(),\n});",
    },
    {
      kind: 'blank',
      text: {
        en: 'Complete the rule: anyone signed in may read notes, but only the owner may update or delete one.',
        ar: 'أكمل القاعدة: أي مستخدم مسجّل يستطيع قراءة الملاحظات، لكن المالك وحده يستطيع تعديل ملاحظته أو حذفها.',
      },
      template:
        "match /notes/{noteId} {\n  allow read: if request.auth != ___;\n  allow update, delete: if request.auth.uid == resource.data.___;\n}",
      answers: ['null', 'owner'],
      distractors: ['true', 'uid', 'admin'],
      hint: {
        en: '`request.auth` is null for guests. The stored document keeps the owner\'s uid in a field.',
        ar: '`request.auth` تكون null للزوار. والمستند المحفوظ يحتفظ بـ uid المالك في حقل.',
      },
      explain: {
        en: '`resource.data` is the document as it is now. On create, check `request.resource.data.owner == request.auth.uid` too, or users could create notes in someone else\'s name.',
        ar: '`resource.data` هو المستند كما هو الآن. وعند الإنشاء افحص أيضاً `request.resource.data.owner == request.auth.uid`، وإلا يستطيع المستخدمون إنشاء ملاحظات باسم غيرهم.',
      },
    },
    {
      kind: 'code',
      text: {
        en: 'Model the rule as a function to test it. `canEdit(auth, note)` returns true only when `auth` is not null and `auth.uid` equals `note.owner`.',
        ar: 'صِغ القاعدة كدالة لتختبرها. تعيد `canEdit(auth, note)` القيمة true فقط عندما لا يكون `auth` فارغاً ويساوي `auth.uid` قيمة `note.owner`.',
      },
      starter: 'function canEdit(auth, note) {\n  return auth !== null;\n}\n',
      solution: 'function canEdit(auth, note) {\n  return auth !== null && auth.uid === note.owner;\n}\n',
      tests: [
        { call: "canEdit({ uid: 'u1' }, { owner: 'u1' })", expect: true },
        { call: "canEdit({ uid: 'u2' }, { owner: 'u1' })", expect: false },
        { call: "canEdit(null, { owner: 'u1' })", expect: false },
      ],
      hint: { en: 'Two checks joined with `&&`. Check null first.', ar: 'فحصان مجموعان بـ `&&`. افحص null أولاً.' },
      explain: {
        en: 'The starter is the most common Firebase mistake: "signed in" is not "allowed". Test real rules with the Firebase Emulator and `@firebase/rules-unit-testing` before you deploy.',
        ar: 'الكود الأولي هو أكثر أخطاء Firebase شيوعاً: "مسجّل الدخول" لا يعني "مسموحاً له". واختبر القواعد الحقيقية بمحاكي Firebase و `@firebase/rules-unit-testing` قبل النشر.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'The Firebase config (apiKey and project id) is visible in your website\'s JavaScript. Is that a leak?',
        ar: 'إعدادات Firebase (‏apiKey ورقم المشروع) ظاهرة في JavaScript موقعك. هل هذا تسريب؟',
      },
      options: [
        { en: 'No: it only identifies the project; rules guard the data', ar: 'لا: إنه يعرّف المشروع فقط، والقواعد تحمي البيانات' },
        { en: 'Yes: anyone with it can read the whole database', ar: 'نعم: أي شخص يملكه يستطيع قراءة القاعدة كاملة' },
        { en: 'Yes: it must be moved into a hidden HTML field', ar: 'نعم: يجب نقله إلى حقل HTML مخفي' },
      ],
      answer: 0,
      hint: { en: 'The browser needs it to connect at all.', ar: 'يحتاجه المتصفح ليتصل أصلاً.' },
      explain: {
        en: 'The web apiKey is a public identifier. What protects you is good rules, App Check and API key restrictions. Service-account keys and admin SDK secrets, on the other hand, must never reach the browser.',
        ar: 'مفتاح apiKey للويب معرّف عام. وما يحميك هو القواعد الجيدة و App Check وتقييد مفاتيح API. أما مفاتيح حساب الخدمة وأسرار admin SDK فيجب ألّا تصل إلى المتصفح أبداً.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'You want the list of notes to update on every open tab as soon as anyone adds one. Which call do you use?',
        ar: 'تريد أن تتحدّث قائمة الملاحظات في كل تبويب مفتوح فور إضافة أي شخص ملاحظة. أي استدعاء تستخدم؟',
      },
      options: [
        { en: '`onSnapshot`, which listens for changes', ar: '`onSnapshot`، الذي يستمع للتغييرات' },
        { en: '`getDocs`, called again every few seconds', ar: '`getDocs`، يُستدعى مجدداً كل بضع ثوانٍ' },
        { en: '`setDoc`, which writes the list again', ar: '`setDoc`، الذي يكتب القائمة مجدداً' },
      ],
      answer: 0,
      hint: { en: 'One call reads once, another keeps listening.', ar: 'استدعاء يقرأ مرة واحدة، وآخر يستمر في الاستماع.' },
      explain: {
        en: '`onSnapshot` sends the current results and then every change. Call the function it returns to stop listening when the page closes, or you keep paying for reads.',
        ar: '`onSnapshot` ترسل النتائج الحالية ثم كل تغيير. واستدعِ الدالة التي تعيدها لإيقاف الاستماع عند إغلاق الصفحة، وإلا تستمر في دفع كلفة القراءات.',
      },
    },
    {
      kind: 'order',
      text: {
        en: 'Put the commands in order to publish a site with Firebase Hosting for the first time.',
        ar: 'رتّب الأوامر لنشر موقع على Firebase Hosting أول مرة.',
      },
      lines: ['npm install -g firebase-tools', 'firebase login', 'firebase init hosting', 'npm run build', 'firebase deploy --only hosting'],
      hint: { en: 'Install the tool, sign in, set up the project, build, deploy.', ar: 'ثبّت الأداة، ثم سجّل الدخول، ثم جهّز المشروع، ثم ابنِ، ثم انشر.' },
      explain: {
        en: 'Gahz itself deploys this way, except a GitHub Action runs the last two commands on every merge to main, which you saw in the CI/CD step.',
        ar: 'تُنشر Gahz نفسها بهذه الطريقة، لكن GitHub Action يشغّل الأمرين الأخيرين مع كل دمج في main، كما رأيت في خطوة CI/CD.',
      },
    },
  ],
};

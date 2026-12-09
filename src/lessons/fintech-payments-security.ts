import type { Lesson } from './types';

export const fintechPaymentsSecurity: Lesson = {
  id: 'fintech-payments-security',
  tag: 'Security',
  title: { en: 'Safe payments in a mobile app', ar: 'مدفوعات آمنة في تطبيق جوال' },
  summary: {
    en: 'Stop double charges with idempotency keys, check one-time codes properly, and see what pinning and biometrics protect.',
    ar: 'امنع الخصم المزدوج بمفاتيح منع التكرار، وتحقّق من الرموز لمرة واحدة كما يجب، واعرف ما يحميه التثبيت والبصمة.',
  },
  minutes: 15,
  roadmapSteps: ['fintech_security'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'A payment app must assume the worst: the network drops, users tap twice, and someone may be watching the traffic.\n\nThe golden rule: **the phone asks, the server decides.** Anything checked only in the app (a limit, a balance, an OTP) can be bypassed by a modified app. The server must check it again.',
        ar: 'يجب أن يفترض تطبيق الدفع الأسوأ: تنقطع الشبكة، وينقر المستخدم مرتين، وقد يراقب أحدهم الحركة.\n\nالقاعدة الذهبية: **الهاتف يطلب، والخادم يقرّر.** أي شيء يُفحص في التطبيق فقط (حدّ، رصيد، رمز OTP) يمكن تجاوزه بتطبيق معدّل. ويجب أن يفحصه الخادم مجدداً.',
      },
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'The app sends an `Idempotency-Key` with each payment and re-sends the same key if it retries. Write `pay(processed, key, amount)`: if the key is already in the `processed` dict, return the stored result; otherwise record `"charged <amount>"` for that key and return it.',
        ar: 'يرسل التطبيق `Idempotency-Key` مع كل دفعة، ويعيد إرسال المفتاح نفسه عند إعادة المحاولة. اكتب `pay(processed, key, amount)`: إن كان المفتاح موجوداً في القاموس `processed` فأعد النتيجة المحفوظة، وإلا فسجّل `"charged <amount>"` لهذا المفتاح وأعدها.',
      },
      starter: 'def pay(processed, key, amount):\n    return f"charged {amount}"\n',
      solution:
        'def pay(processed, key, amount):\n    if key in processed:\n        return processed[key]\n    result = f"charged {amount}"\n    processed[key] = result\n    return result\n',
      tests: [
        { call: 'pay({}, "k1", 50)', expect: 'charged 50' },
        { call: '(lambda seen: [pay(seen, "k1", 50), pay(seen, "k1", 50), len(seen)])({})', expect: ['charged 50', 'charged 50', 1] },
        { call: '(lambda seen: [pay(seen, "k1", 50), pay(seen, "k2", 20), len(seen)])({})', expect: ['charged 50', 'charged 20', 2] },
      ],
      hint: { en: 'Look the key up first. Only charge when it is new, and save the result under the key.', ar: 'ابحث عن المفتاح أولاً. لا تخصم إلا إن كان جديداً، واحفظ النتيجة تحت المفتاح.' },
      explain: {
        en: 'A retry with the same key gets the first answer back and nothing is charged twice. Real systems store keys in the database with the result and an expiry, often 24 hours.',
        ar: 'إعادة المحاولة بالمفتاح نفسه تعيد الجواب الأول ولا يُخصم شيء مرتين. والأنظمة الحقيقية تحفظ المفاتيح في قاعدة البيانات مع النتيجة ومدة صلاحية، غالباً 24 ساعة.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'What does certificate pinning protect against?',
        ar: 'مِمَّ يحمي تثبيت الشهادة (certificate pinning)؟',
      },
      options: [
        { en: 'A fake certificate letting someone read HTTPS traffic', ar: 'شهادة مزيفة تتيح لأحدهم قراءة حركة HTTPS' },
        { en: 'Someone who unlocks the phone and opens the app', ar: 'شخص يفتح قفل الهاتف ويفتح التطبيق' },
        { en: 'A server that is slow to answer under heavy load', ar: 'خادم بطيء في الرد تحت الضغط العالي' },
      ],
      answer: 0,
      hint: { en: 'Think of a proxy on public Wi-Fi with its own trusted certificate.', ar: 'فكّر في وكيل على Wi-Fi عامة يملك شهادته الموثوقة الخاصة.' },
      explain: {
        en: 'Normally the app trusts any certificate signed by any trusted authority on the phone. Pinning makes it accept only your server\'s known key, so an intercepting proxy is rejected. Plan for key rotation, or a renewal can lock users out.',
        ar: 'عادةً يثق التطبيق بأي شهادة موقّعة من أي جهة موثوقة على الهاتف. أما التثبيت فيجعله يقبل مفتاح خادمك المعروف فقط، فيُرفض أي وكيل اعتراض. وخطّط لتدوير المفاتيح، وإلا قد يُقفل التجديد المستخدمين خارج التطبيق.',
      },
    },
    {
      kind: 'code',
      language: 'python',
      text: {
        en: 'Write `otp_ok(entered, stored, sent_at, now, attempts)` for the server. Accept only if the code matches, fewer than 3 attempts were used, and no more than 300 seconds have passed since `sent_at`.',
        ar: 'اكتب `otp_ok(entered, stored, sent_at, now, attempts)` للخادم. اقبل فقط إن تطابق الرمز، وكانت المحاولات المستخدمة أقل من 3، ولم يمضِ أكثر من 300 ثانية منذ `sent_at`.',
      },
      starter: 'def otp_ok(entered, stored, sent_at, now, attempts):\n    return entered == stored\n',
      solution:
        'def otp_ok(entered, stored, sent_at, now, attempts):\n    return entered == stored and attempts < 3 and now - sent_at <= 300\n',
      tests: [
        { call: 'otp_ok("4821", "4821", 1000, 1100, 0)', expect: true },
        { call: 'otp_ok("4821", "4821", 1000, 1400, 0)', expect: false },
        { call: 'otp_ok("4821", "4821", 1000, 1100, 3)', expect: false },
        { call: 'otp_ok("1111", "4821", 1000, 1100, 0)', expect: false },
      ],
      hint: { en: 'Join the three conditions with `and`.', ar: 'اجمع الشروط الثلاثة بـ `and`.' },
      explain: {
        en: 'A 4-digit code has only 10,000 values, so without an attempt limit it can be guessed. The expiry stops an old code from being reused. Production code also compares with `hmac.compare_digest` to avoid timing leaks.',
        ar: 'للرمز ذي الأرقام الأربعة 10,000 قيمة فقط، فدون حدّ للمحاولات يمكن تخمينه. وانتهاء الصلاحية يمنع إعادة استخدام رمز قديم. وفي الإنتاج يُقارن أيضاً بـ `hmac.compare_digest` لتجنب تسريب التوقيت.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'A merchant\'s QR code holds the merchant id and amount. What must the server check before taking the money?',
        ar: 'رمز QR للتاجر يحمل رقم التاجر والمبلغ. ماذا يجب أن يفحص الخادم قبل أخذ المال؟',
      },
      options: [
        { en: 'That the QR data is signed and the merchant is real and active', ar: 'أن بيانات QR موقّعة وأن التاجر حقيقي ونشط' },
        { en: 'That the QR code image is sharp enough to read', ar: 'أن صورة رمز QR واضحة بما يكفي للقراءة' },
        { en: 'That the amount was typed by the customer', ar: 'أن المبلغ أدخله العميل بنفسه' },
      ],
      answer: 0,
      hint: { en: 'Anyone can print a QR sticker and paste it over the real one.', ar: 'أي شخص يستطيع طباعة ملصق QR ولصقه فوق الملصق الحقيقي.' },
      explain: {
        en: 'QR swap fraud is common. Signing the payload (or using a server-issued dynamic code) and checking the merchant on the server stop a fake code from routing money elsewhere. Show the merchant name to the user before they confirm.',
        ar: 'احتيال استبدال رموز QR شائع. وتوقيع البيانات (أو استخدام رمز ديناميكي يصدره الخادم) وفحص التاجر على الخادم يمنعان الرمز المزيف من تحويل المال إلى جهة أخرى. واعرض اسم التاجر للمستخدم قبل أن يؤكد.',
      },
    },
  ],
};

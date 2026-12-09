import type { Lesson } from './types';

export const plsqlFirstBlocks: Lesson = {
  id: 'plsql-first-blocks',
  tag: 'PL/SQL',
  title: { en: 'Your first PL/SQL blocks', ar: 'أولى كتل PL/SQL' },
  summary: {
    en: 'Blocks, variables with %TYPE, cursor loops, exceptions and procedures, read and written step by step.',
    ar: 'الكتل والمتغيرات مع %TYPE وحلقات المؤشرات والاستثناءات والإجراءات، قراءةً وكتابةً خطوة بخطوة.',
  },
  minutes: 14,
  roadmapSteps: ['plsql'],
  steps: [
    {
      kind: 'explain',
      text: {
        en: 'PL/SQL is Oracle\'s language for code that runs inside the database. Everything lives in a **block**:\n`DECLARE` for variables (optional),\n`BEGIN` for the statements,\n`EXCEPTION` for handling errors (optional),\n`END;` to close it.\n\nYou can try every example in this lesson for free on Oracle Live SQL.',
        ar: 'PL/SQL هي لغة Oracle للكود الذي يعمل داخل قاعدة البيانات. وكل شيء يعيش في **كتلة**:\n`DECLARE` للمتغيرات (اختياري)،\n`BEGIN` للتعليمات،\n`EXCEPTION` لمعالجة الأخطاء (اختياري)،\n`END;` لإغلاقها.\n\nيمكنك تجربة كل أمثلة هذا الدرس مجاناً على Oracle Live SQL.',
      },
      code: "DECLARE\n  v_name employees.name%TYPE;\nBEGIN\n  SELECT name INTO v_name FROM employees WHERE id = 1;\n  DBMS_OUTPUT.PUT_LINE('Hello ' || v_name);\nEND;",
    },
    {
      kind: 'order',
      text: {
        en: 'Put this block in order. It prints how many employees work in IT.',
        ar: 'رتّب هذه الكتلة. إنها تطبع عدد الموظفين في قسم IT.',
      },
      lines: [
        'DECLARE',
        '  v_count NUMBER;',
        'BEGIN',
        "  SELECT COUNT(*) INTO v_count FROM employees WHERE dept = 'IT';",
        "  DBMS_OUTPUT.PUT_LINE('IT staff: ' || v_count);",
        'END;',
      ],
      hint: { en: 'Declarations first, then BEGIN, the work, and END.', ar: 'التعريفات أولاً، ثم BEGIN، ثم العمل، ثم END.' },
      explain: {
        en: '`SELECT ... INTO` puts a query result into a variable, which plain SQL cannot do. `||` joins strings in Oracle.',
        ar: '`SELECT ... INTO` تضع نتيجة الاستعلام في متغير، وهذا ما لا تستطيعه SQL العادية. و `||` تدمج النصوص في Oracle.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'Why declare `v_salary employees.salary%TYPE` instead of `v_salary NUMBER(8,2)`?',
        ar: 'لماذا نعرّف `v_salary employees.salary%TYPE` بدلاً من `v_salary NUMBER(8,2)`؟',
      },
      options: [
        { en: 'It follows the column\'s type if the table changes', ar: 'يتبع نوع العمود إن تغيّر الجدول' },
        { en: 'It makes the variable faster to read and write', ar: 'يجعل قراءة المتغير وكتابته أسرع' },
        { en: 'It stops the variable from ever holding NULL', ar: 'يمنع المتغير من حمل NULL أبداً' },
      ],
      answer: 0,
      hint: { en: 'What happens to your code if the DBA widens the column?', ar: 'ماذا يحدث لكودك إن وسّع مدير القاعدة العمود؟' },
      explain: {
        en: '`%TYPE` copies the column\'s current type, so the code keeps working after `NUMBER(8,2)` becomes `NUMBER(10,2)`. `%ROWTYPE` does the same for a whole row.',
        ar: '`%TYPE` ينسخ نوع العمود الحالي، فيستمر الكود في العمل بعد أن يصبح `NUMBER(8,2)` هو `NUMBER(10,2)`. و `%ROWTYPE` يفعل الشيء نفسه لصف كامل.',
      },
    },
    {
      kind: 'blank',
      text: {
        en: 'Complete the cursor `FOR` loop that gives every IT employee a 5% raise.',
        ar: 'أكمل حلقة المؤشر `FOR` التي ترفع راتب كل موظف في IT بنسبة 5%.',
      },
      template:
        "BEGIN\n  ___ emp IN (SELECT id FROM employees WHERE dept = 'IT') LOOP\n    UPDATE employees SET salary = salary * 1.05 WHERE id = emp.id;\n  END ___;\n  COMMIT;\nEND;",
      answers: ['FOR', 'LOOP'],
      distractors: ['WHILE', 'CURSOR', 'NEXT'],
      hint: {
        en: 'A cursor FOR loop opens, fetches and closes the cursor for you.',
        ar: 'حلقة FOR للمؤشر تفتح المؤشر وتجلب صفوفه وتغلقه نيابة عنك.',
      },
      explain: {
        en: 'This is the simplest cursor form. For many rows a single `UPDATE ... WHERE dept = \'IT\'` is faster still; use a loop when each row needs its own logic.',
        ar: 'هذا أبسط أشكال المؤشر. ولعدد كبير من الصفوف يكون أمر `UPDATE ... WHERE dept = \'IT\'` واحد أسرع؛ استخدم الحلقة عندما يحتاج كل صف منطقاً خاصاً.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: '`SELECT name INTO v_name FROM employees WHERE id = 99;` finds no row. What happens?',
        ar: '`SELECT name INTO v_name FROM employees WHERE id = 99;` لم يجد أي صف. ماذا يحدث؟',
      },
      options: [
        { en: 'It raises the NO_DATA_FOUND exception', ar: 'يرفع الاستثناء NO_DATA_FOUND' },
        { en: 'v_name quietly becomes NULL and it goes on', ar: 'يصبح v_name قيمة NULL بصمت ويكمل' },
        { en: 'It raises the TOO_MANY_ROWS exception', ar: 'يرفع الاستثناء TOO_MANY_ROWS' },
      ],
      answer: 0,
      hint: { en: '`SELECT INTO` expects exactly one row.', ar: '`SELECT INTO` يتوقع صفاً واحداً بالضبط.' },
      explain: {
        en: 'No row raises `NO_DATA_FOUND`; more than one raises `TOO_MANY_ROWS`. Handle them in the `EXCEPTION` section with `WHEN NO_DATA_FOUND THEN ...`.',
        ar: 'عدم وجود صف يرفع `NO_DATA_FOUND`، ووجود أكثر من صف يرفع `TOO_MANY_ROWS`. عالجهما في قسم `EXCEPTION` بـ `WHEN NO_DATA_FOUND THEN ...`.',
      },
    },
    {
      kind: 'choice',
      text: {
        en: 'What does `NVL(commission, 0)` return when commission is NULL?',
        ar: 'ماذا تعيد `NVL(commission, 0)` عندما تكون العمولة NULL؟',
      },
      options: ['0', 'NULL', 'An error', 'commission'],
      answer: 0,
      hint: { en: 'NVL swaps NULL for a default value.', ar: 'NVL تستبدل NULL بقيمة افتراضية.' },
      explain: {
        en: 'NVL returns the second argument when the first is NULL, otherwise the first. It stops `salary + commission` from turning NULL for employees with no commission.',
        ar: 'تعيد NVL المعامل الثاني عندما يكون الأول NULL، وإلا فتعيد الأول. وهي تمنع `salary + commission` من أن يصبح NULL للموظفين بلا عمولة.',
      },
    },
  ],
};

/**
 * Interface translations (English and Arabic).
 *
 * - `t('key', { n: 3 })` returns the string for the active language.
 * - Static markup in index.html is translated through `data-i18n` attributes,
 *   see `applyStaticTranslations`.
 * - To add a language: add a dictionary with the same keys, add it to
 *   `DICTIONARIES` and `LOCALES`, and list it in `RTL_LOCALES` if needed.
 *
 * This module has no imports on purpose, so services can use it for error
 * messages without creating import cycles. Question content is not translated
 * here; it lives in the JSON banks (Arabic text in /src/data/ar, see
 * services/questionText.ts).
 */

export type Locale = 'en' | 'ar';

export const LOCALES: readonly Locale[] = ['en', 'ar'];
const RTL_LOCALES: readonly Locale[] = ['ar'];

const en = {
  'app.title': 'Gahz جاهز · Programming and interview practice',

  // Header
  'nav.signIn': 'Sign in',
  'nav.signOut': 'Sign out',
  'nav.themeLight': 'Light',
  'nav.themeDark': 'Dark',
  'nav.themeToLight': 'Switch to the light theme',
  'nav.themeToDark': 'Switch to the dark theme',
  'nav.otherLanguage': 'العربية',
  'nav.otherLanguageHint': 'عرض الواجهة باللغة العربية',
  'nav.account': 'Account',
  'status.guest': 'Guest mode',
  'status.syncing': 'Syncing…',
  'status.synced': 'Synced',
  'status.offline': 'Offline',
  'status.error': 'Sync error · Retry',
  'statusHint.disabled': 'Your progress is saved in this browser. Cloud sync is not configured for this build.',
  'statusHint.guest': 'Your progress is saved in this browser. Sign in to back it up and use it on other devices.',
  'statusHint.syncing': 'Saving your progress to the cloud.',
  'statusHint.synced': 'Your progress is backed up to your account.',
  'statusHint.offline': 'You are offline. Progress is saved on this device and will sync when you reconnect.',
  'statusHint.error': 'Cloud sync failed. Click to retry. Your progress is still saved on this device.',
  'signOut.title': 'Sign out?',
  'signOut.body':
    'Your history is backed up to your account. It will be removed from this device and will come back when you sign in again.',
  'signOut.confirm': 'Sign out',
  'signOut.cancel': 'Stay signed in',
  'signOut.done': 'Signed out. You are now in guest mode.',

  // Home
  'home.eyebrow': 'Open-source interview practice',
  'home.headline': 'Be ready before you walk in.',
  'home.loading': 'Loading the question bank…',
  'home.lead':
    '{count:question} across {topics:topic}: Flutter and fintech, APIs and networking, databases, CS fundamentals, AI and prompt engineering, logic, Arabic, and an Oman and GCC enterprise track. Timed, randomized every session, with an explanation for every answer.',
  'home.studyLabel': 'Study mode.',
  'home.studyText': 'Show whether you were right, and why, when you check each answer.',
  'home.start': 'Start mixed exam · 25 min',
  'home.custom': 'Build a custom quiz',
  'home.focused': 'Focused practice',
  'search.label': 'Search Gahz',
  'search.placeholder': 'Search lessons, paths, topics…',
  'search.shortcut': 'Press / to search',
  'search.empty': 'Nothing matches “{query}”. Try a technology, such as SQL, Python or Flutter.',
  'search.results': '{n:result}',
  'search.clear': 'Clear search',
  'search.kind.lesson': 'Lesson',
  'search.kind.path': 'Path',
  'search.kind.step': 'Roadmap step',
  'search.kind.topic': 'Topic quiz',
  'search.kind.practice': 'Practice',
  'search.topicMeta': '{n:question} · 10-question quiz',
  'chip.questions': '{n:question}',
  'chip.minutes': '{n} min',
  'bank.error': 'The question bank could not be loaded. Check your connection and try again.',
  'bank.partial': 'Some topics could not be loaded ({list}). The rest of the question bank is available.',
  'bank.retry': 'Retry',

  // Presets
  'preset.standard.mode': 'Mixed exam',
  'preset.oman_enterprise.title': 'Oman Enterprise & Banking Tech',
  'preset.oman_enterprise.desc':
    'Scenario-based interview questions modelled on what banks, telecom operators, consulting firms and government entities in Oman and the GCC look for: enterprise backends and ERP integration, Oracle and PostgreSQL, production incidents and security judgment, resilience, and stakeholder communication.',
  'preset.oman_enterprise.chip': 'GCC interview track',
  'preset.flutter_fintech.title': 'Senior Flutter Engineer (Thawani Fintech)',
  'preset.flutter_fintech.desc':
    'Complete mastery pack: junior-to-senior Flutter and Dart, Clean Architecture, Provider, mobile security (SSL pinning, biometrics, JWT), Hive and SQLite, QR and NFC payments, deep links, flavors and performance.',
  'preset.flutter_fintech.chip': 'Fintech special',
  'preset.networking_apis.title': 'APIs, REST & Networking Protocols',
  'preset.networking_apis.desc':
    'RESTful design, HTTP/2 and HTTP/3, WebSockets, gRPC, TLS 1.3, TCP/IP, DNS, caching, CORS, rate limiting and webhooks.',
  'preset.cs_basics.title': 'CS Fundamentals & Systems',
  'preset.cs_basics.desc':
    'Core foundations: algorithms, data structures (trees, graphs, hash tables), memory allocation, concurrency and OOP principles.',
  'preset.dsa.title': 'Data Structures & Algorithms',
  'preset.dsa.desc':
    'The coding-interview core: Big-O analysis, arrays and hashing, stacks, heaps, trees, graphs, sorting, sliding window and dynamic programming.',
  'preset.dsa.chip': 'Coding interviews',
  'preset.sql.title': 'SQL & Databases',
  'preset.sql.desc':
    'Joins, grouping, NULL pitfalls, window functions, subqueries, indexes, normalization, transactions and isolation levels.',
  'preset.ai.title': 'AI & LLM Fundamentals',
  'preset.ai.desc':
    'Machine learning basics (training, overfitting, precision and recall) and how large language models work: tokens, context windows, hallucinations, RAG, tool use, cost and security.',
  'preset.ai.chip': 'New track',
  'preset.prompt_engineering.title': 'Prompt Engineering, Skills & Plugins',
  'preset.prompt_engineering.desc':
    'Write prompts that work: clear instructions, examples, roles, delimiters, structured output, grounding answers in sources, testing prompts and defending against prompt injection. Then go beyond the prompt: tool use, MCP servers, agent skills (SKILL.md) and plugins.',
  'preset.prompt_engineering.chip': 'New track',
  'preset.ai_python.title': 'Python with AI Assistants',
  'preset.ai_python.desc':
    'Write Python with an AI assistant in VS Code, PyCharm or Cursor: prompting with comments, reviewing suggestions, spotting the bugs and security holes that generated code repeats, and testing before you accept.',
  'preset.ai_python.chip': 'New track',
  'preset.vibe_coding.title': 'Claude & Vibe Coding',
  'preset.vibe_coding.desc':
    'Claude and Claude Code (CLAUDE.md, plan mode, permissions, context), then Cursor, Windsurf, Lovable, Bolt, v0 and Replit: clear prompts, small steps, and the secrets, access and validation checks AI-built apps often miss.',
  'preset.vibe_coding.chip': 'New track',
  'preset.game_dev.title': 'Unity & C# Game Development',
  'preset.game_dev.desc':
    'The Unity game loop, physics and collisions, coroutines, prefabs, ScriptableObjects and object pooling, plus the C# behind them.',
  'preset.game_dev.chip': 'Game development',
  'preset.tech_art.title': 'Unity & Technical Art',
  'preset.tech_art.desc':
    'Unity plus the technical artist toolkit: shaders and Shader Graph, URP rendering and lighting, PBR textures and normal maps, VFX Graph and particles, Python and editor tools, rigging and animation, and keeping art inside performance budgets.',
  'preset.tech_art.chip': 'New track',
  'preset.game_interview.title': 'Game Dev & Tech Art Interview',
  'preset.game_interview.desc':
    'Real interview questions for Unity programmers and technical artists: deltaTime and FixedUpdate, vectors and quaternions, A* and state machines, pooling and garbage, multiplayer, profiling, portfolios and take-home tests.',
  'preset.game_interview.chip': 'Interview prep',
  'preset.spring_boot.title': 'Java & Spring Boot',
  'preset.spring_boot.desc':
    'Dependency injection, REST controllers, transactions, Spring Data JPA, validation, profiles and Actuator, with core Java questions.',
  'preset.spring_boot.chip': 'Backend',
  'preset.dotnet.title': 'C# & .NET',
  'preset.dotnet.desc':
    'ASP.NET Core middleware and dependency injection, EF Core, configuration, async pitfalls and minimal APIs, with core C# questions.',
  'preset.dotnet.chip': 'Backend',
  'preset.php_laravel.title': 'PHP & Laravel',
  'preset.php_laravel.desc':
    'Eloquent, the service container, middleware, validation, queues and Blade, plus modern PHP 8 features such as enums and readonly properties.',
  'preset.php_laravel.chip': 'Backend',
  'preset.networks.title': 'Computer Networks',
  'preset.networks.desc':
    'Subnetting, DHCP and DNS, switches, routers and VLANs, TCP and UDP, firewalls and everyday troubleshooting.',
  'preset.networks.chip': 'Networks',
  'preset.git_github.title': 'Git, GitHub & CI/CD',
  'preset.git_github.desc':
    'Commits, branches, merges and rebases, pull requests and branch protection, contributing to open source (including Gahz itself) and automating checks and deployment with GitHub Actions.',
  'preset.git_github.chip': 'New track',
  'preset.docker.title': 'Docker & Containers',
  'preset.docker.desc':
    'Images and containers, Dockerfiles and layer caching, ports, volumes, Compose, multi-stage builds, registries and container security.',
  'preset.docker.chip': 'New track',
  'preset.cloud_platforms.title': 'Firebase, Supabase & Netlify',
  'preset.cloud_platforms.desc':
    'Ship without running servers: Firestore and security rules, Supabase Postgres and Row Level Security, and Netlify builds, deploy previews, redirects and functions.',
  'preset.cloud_platforms.chip': 'New track',
  'preset.iq.title': 'Logic & IQ Drill',
  'preset.iq.desc': 'Test your problem-solving speed with 15 logical reasoning and puzzle questions.',
  'preset.job_test.title': 'Job Test Practice',
  'preset.job_test.desc':
    'Practice for written job tests in Oman: math word problems and reasoning, plus IT, information systems and security basics.',
  'preset.job_test.chip': 'Job tests',
  'preset.interview_essentials.title': 'Interview Essentials',
  'preset.interview_essentials.desc':
    'The topics that come up in most software interviews: OOP and design patterns, system design, frontend, testing and code review, and behavioral questions.',
  'preset.interview_essentials.chip': 'Most asked',
  'preset.arabic.title': 'الأسئلة باللغة العربية',
  'preset.arabic.desc': 'أسئلة تدريبية باللغة العربية تختبر أساسيات البرمجة وعلم الحاسوب.',
  'mode.custom': 'Custom ({n:question})',

  // Practice my mistakes
  'mistakes.title': 'Practice my mistakes',
  'mistakes.desc': 'A quiz made only of the questions you last answered wrong. Get one right in any quiz and it leaves the list.',
  'mistakes.empty': 'Nothing to review yet. Questions you answer wrong will be collected here.',
  'mistakes.chip': 'From your history',
  'mistakes.count': '{n} to review',
  'mistakes.again': 'Practice my mistakes ({n})',

  // Learning roadmap
  'roadmap.title': 'Learning roadmap',
  'roadmap.intro':
    'Pick a path and follow it step by step. Each step is a short quiz on one topic, and your progress fills in as you answer its questions correctly.',
  'roadmap.back': 'Back to home',
  'roadmap.steps': '{done} of {total} steps complete',
  'roadmap.percent': '{n}% complete',
  'roadmap.mastered': '{n} of {total} questions answered correctly',
  'roadmap.stepLabel': 'Step {n}',
  'roadmap.start': 'Start quiz',
  'roadmap.continue': 'Continue quiz',
  'roadmap.again': 'Retake quiz',
  'roadmap.done': 'Complete',
  'roadmap.next': 'Up next',
  'roadmap.pathDone': 'Path complete',
  'roadmap.rule':
    'A step is complete once you have answered {percent}% of its questions correctly, in any quiz. Progress is worked out from your history, so it follows your account.',
  'roadmap.mode': 'Roadmap: {step}',
  'results.nextStep': 'Next step: {step}',
  'results.backToPath': 'Back to {path}',
  'results.retryStep': 'Practice this step again',
  'continue.title': 'Continue learning',
  'continue.quizTitle': 'Quiz in progress',
  'continue.quizDesc': '{answered} of {total} questions answered',
  'continue.resumeQuiz': 'Resume quiz',
  'continue.lessonDesc': 'Lesson · step {n} of {total}',
  'continue.resumeLesson': 'Resume lesson',
  'continue.nextUp': 'Up next: step {n}, {step}',
  'continue.stepQuiz': 'Take the step quiz',
  'continue.viewPath': 'Open the path',

  // Interactive lessons
  'lesson.title': 'Learn by doing',
  'lesson.intro':
    'Short lessons where you do the work: predict what code prints, fill the gaps, put lines in order and write JavaScript or Python that runs right here in the browser.',
  'lesson.steps': '{n} steps',
  'lesson.progress': '{n} of {total} steps',
  'lesson.done': 'Complete',
  'lesson.backRoadmap': 'Back to the roadmap',
  'lesson.stepOf': 'Step {n} of {total}',
  'lesson.kind.explain': 'Read',
  'lesson.kind.choice': 'Choose',
  'lesson.kind.blank': 'Fill the gaps',
  'lesson.kind.order': 'Put in order',
  'lesson.kind.code': 'Write code',
  'lesson.check': 'Check',
  'lesson.run': 'Run and check',
  'lesson.running': 'Running…',
  'lesson.loadingPython': 'Loading Python…',
  'lesson.continue': 'Continue',
  'lesson.finish': 'Finish lesson',
  'lesson.skip': 'Skip',
  'lesson.showHint': 'Show a hint',
  'lesson.showAnswer': 'Show the answer',
  'lesson.hint': 'Hint',
  'lesson.right': 'Correct',
  'lesson.wrong': 'Not quite',
  'lesson.wrongBody': 'Have another look and try again.',
  'lesson.wrongCode': 'Some checks did not pass. Read the results above, change your code and run it again.',
  'lesson.tokens': 'Pieces to choose from',
  'lesson.gapEmpty': 'Gap {n}, empty',
  'lesson.gapFilled': 'Gap {n}: {token}. Press to clear it.',
  'lesson.moveUp': 'Move line {n} up',
  'lesson.moveDown': 'Move line {n} down',
  'lesson.editor': 'Your code',
  'lesson.editorNote': 'Your code runs in your browser. Press Ctrl + Enter to run it.',
  'lesson.editorNotePython':
    'Your Python runs in your browser. Press Ctrl + Enter to run it. Python is downloaded the first time (about 13 MB), then runs instantly.',
  'lesson.output': 'Output',
  'lesson.error': 'Error',
  'lesson.tests': 'Checks: {passed} of {total} passed',
  'lesson.expected': 'expected',
  'lesson.got': 'but got',
  'lesson.timedOut': 'Your code ran for too long and was stopped. Look for a loop that never ends.',
  'lesson.runnerDown': 'The code runner could not start. Check your connection, reload the page and try again.',
  'lesson.finishedEyebrow': 'Lesson complete',
  'lesson.finishedTitle': 'You finished “{title}”.',
  'lesson.finishedBody': 'Nicely done. Pick another lesson, or go through this one again whenever you like.',
  'lesson.finishedPractice': 'Nicely done. Lock it in with a short quiz on the same topic.',
  'lesson.practice': 'Practice with a quiz',
  'lesson.next': 'Next lesson: {title}',
  'lesson.restart': 'Go through it again',
  'lesson.roadmapLink': 'Lesson: {title}',
  'plan.summary': 'Learn, practice, then quiz',
  'plan.learn': 'Learn',
  'plan.learnIntro': 'Go through these in order:',
  'plan.watch': 'Watch',
  'plan.videoLang.en': 'English',
  'plan.videoLang.ar': 'Arabic',
  'plan.practice': 'Practice',
  'plan.practiceIntro': 'Hands-on lessons in Gahz. Write and run code, with instant feedback:',
  'plan.task': 'Try it yourself:',
  'plan.quiz': 'Quiz',
  'plan.quizText': 'When you are ready, take the {n}-question quiz. The step is complete once you have answered {percent}% of its questions correctly.',
  'plan.videoNote': 'Videos open on YouTube, which is not part of Gahz.',
  'resources.title': 'Free courses and certificates',
  'resources.certificate': 'Free certificate',
  'resources.course': 'Free course',
  'resources.note':
    'These links open other websites that are not part of Gahz. They were free when we checked; providers can change their terms.',
  'path.foundations.title': 'Programming foundations',
  'path.foundations.desc': 'Start here if you are new: core programming ideas, then data structures, logic and how systems work.',
  'path.web.title': 'Web developer',
  'path.web.desc': 'From JavaScript to full-stack apps, the APIs that connect them and the databases behind them.',
  'path.backend.title': 'Backend developer',
  'path.backend.desc': 'A server-side language, databases and PL/SQL, API design and the networking every backend relies on.',
  'path.mobile.title': 'Flutter and fintech mobile',
  'path.mobile.desc': 'Dart and Flutter from the basics to clean architecture, performance and payment-grade security.',
  'path.ai.title': 'AI and prompt engineering',
  'path.ai.desc': 'How modern AI models work, how to write prompts that get reliable results from them, and how to extend them with tools, skills and plugins.',
  'path.ai_coding.title': 'Coding with AI',
  'path.ai_coding.desc':
    'Learn Python with an AI assistant in your IDE, write better prompts, then build with Claude Code and vibe coding tools while keeping the code reviewed, tested and safe.',
  'path.game.title': 'Unity game developer & technical artist',
  'path.game.desc':
    'Programming basics and C#, building games with Unity, then the technical artist side: shaders, rendering, VFX, pipeline tools and performance, and finally interview prep for game studios.',
  'path.networks.title': 'Networks',
  'path.networks.desc': 'Addressing and subnetting, the devices that move traffic, then the protocols and APIs that run on top.',
  'path.devops.title': 'Git, DevOps and cloud',
  'path.devops.desc':
    'Work like a team: version control and pull requests, automated checks and deployment, containers, then the platforms that host your app.',
  'path.job_test.title': 'Job test preparation',
  'path.job_test.desc':
    'Get ready for the written tests in public-sector and university hiring in Oman: aptitude and reasoning first, then IT and networking basics.',
  'path.tech_interview.title': 'Software engineer interview',
  'path.tech_interview.desc':
    'The rounds most companies run: data structures, OOP and design patterns, system design, engineering practices, then the behavioral interview.',
  'path.interview.title': 'GCC enterprise interview',
  'path.interview.desc':
    'Get ready for banks, telecom operators and government employers in Oman and the GCC: reasoning, systems, then real enterprise scenarios.',
  'step.basics.title': 'Programming basics',
  'step.basics.desc': 'Variables, operators, types, loops and arrays.',
  'step.fundamentals.title': 'CS and programming fundamentals',
  'step.fundamentals.desc': 'Complexity, recursion, hash tables, graphs, OOP and SOLID.',
  'step.dsa.title': 'Data structures and algorithms',
  'step.dsa.desc': 'The structures and algorithms interviewers ask about most.',
  'step.logic.title': 'Logic and problem solving',
  'step.logic.desc': 'Sequences, puzzles and reasoning under time pressure.',
  'step.systems.title': 'Advanced systems',
  'step.systems.desc': 'Amortized cost, shortest paths, concurrency and queueing.',
  'step.javascript.title': 'JavaScript',
  'step.javascript.desc': 'Closures, `this`, promises and the tricky corners of the language.',
  'step.fullstack.title': 'Full-stack web',
  'step.fullstack.desc': 'HTML and URLs, cookies and browser storage, rendering strategies and web security.',
  'step.backend_language.title': 'A backend language',
  'step.backend_language.desc': 'Java, C#, PHP and Python: how each one behaves under the hood.',
  'step.sql.title': 'SQL & databases',
  'step.sql.desc': 'Queries, joins and window functions, then indexes, transactions and query plans.',
  'step.plsql.title': 'Oracle PL/SQL',
  'step.plsql.desc': 'Cursors, packages, functions and Oracle built-ins.',
  'step.rest.title': 'REST and SOAP',
  'step.rest.desc': 'HTTP methods, statelessness, CORS and web-service contracts.',
  'step.apis.title': 'APIs and data integration',
  'step.apis.desc': 'Caching, gRPC, rate limiting, uploads and real-time channels.',
  'step.networking.title': 'Networking',
  'step.networking.desc': 'TCP and UDP, the OSI model, TLS, NAT and proxies.',
  'step.csharp.title': 'The C# language',
  'step.csharp.desc': 'Structs and classes, LINQ, async code and memory management.',
  'step.unity.title': 'Unity game development',
  'step.unity.desc': 'The game loop, physics, coroutines, prefabs and performance.',
  'step.tech_art_shaders.title': 'Technical art: shaders and rendering',
  'step.tech_art_shaders.desc': 'Shader stages, Shader Graph, PBR materials, URP lighting and post-processing, transparency and shader variants.',
  'step.tech_art_pipeline.title': 'Technical art: VFX, tools and optimization',
  'step.tech_art_pipeline.desc': 'Particles and VFX Graph, Python and editor tools, rigging and animation, the Blender to Unity pipeline and profiling.',
  'step.game_interview.title': 'Game dev and tech art interview prep',
  'step.game_interview.desc': 'Game maths, the game loop, AI and pathfinding, patterns, multiplayer, performance questions, portfolios and take-home tests.',
  'step.backend_frameworks.title': 'A backend framework',
  'step.backend_frameworks.desc': 'Spring Boot, ASP.NET Core and Laravel: dependency injection, data access and request handling.',
  'step.networking_fundamentals.title': 'Networking fundamentals',
  'step.networking_fundamentals.desc': 'IP addressing and subnetting, DHCP, DNS records, switches, routers and VLANs.',
  'step.job_aptitude.title': 'Aptitude and reasoning',
  'step.job_aptitude.desc': 'Word problems on age, money, time and percentages, and reasoning puzzles like those in written job tests.',
  'step.job_it.title': 'IT and information systems',
  'step.job_it.desc': 'Computer basics, information systems, security, cloud and software development, as asked in IT job tests.',
  'step.oop_patterns.title': 'OOP and design patterns',
  'step.oop_patterns.desc': 'The four pillars, SOLID, composition over inheritance and the patterns interviewers name most.',
  'step.system_design.title': 'System design basics',
  'step.system_design.desc': 'Scaling, caching, load balancing, queues, replication and sharding, with the classic design exercises.',
  'step.frontend.title': 'Frontend: HTML, CSS and React',
  'step.frontend.desc': 'Semantic HTML and accessibility, the box model, specificity, layout, events and React hooks.',
  'step.engineering_practices.title': 'Testing, code review and Agile',
  'step.engineering_practices.desc': 'Unit and integration tests, TDD, flaky tests, reviewing pull requests and how Agile teams work.',
  'step.behavioral.title': 'Behavioral and HR interview',
  'step.behavioral.desc': 'STAR answers, strengths and weaknesses, conflict, failure, salary and the questions you should ask.',
  'step.git_github.title': 'Git and GitHub',
  'step.git_github.desc': 'Commits, branches, merging and rebasing, pull requests, forks and how to contribute to a project such as Gahz.',
  'step.cicd.title': 'CI/CD with GitHub Actions',
  'step.cicd.desc': 'Workflows, triggers, jobs and secrets, required checks and automatic deployment on merge.',
  'step.docker.title': 'Docker and containers',
  'step.docker.desc': 'Images, Dockerfiles, ports, volumes, Compose and multi-stage builds.',
  'step.firebase.title': 'Firebase',
  'step.firebase.desc': 'Firestore, security rules, Authentication and Hosting.',
  'step.supabase.title': 'Supabase',
  'step.supabase.desc': 'Postgres, Row Level Security, API keys, storage, realtime and edge functions.',
  'step.netlify.title': 'Netlify',
  'step.netlify.desc': 'Builds from Git, deploy previews, redirects, environment variables and functions.',
  'step.ai_python.title': 'Python with an AI assistant',
  'step.ai_python.desc': 'Completions and chat in VS Code, PyCharm or Cursor: prompt well, review, test and stay secure.',
  'step.claude_code.title': 'Claude and Claude Code',
  'step.claude_code.desc': 'The Claude app, then Claude Code: CLAUDE.md, plan mode, permissions, context and reviewing its work.',
  'step.vibe_coding.title': 'Vibe coding and AI app builders',
  'step.vibe_coding.desc': 'Cursor, Windsurf, Lovable, Bolt, v0 and Replit: when to use them, and the security checks before you launch.',
  'step.flutter_basics.title': 'Flutter and Dart fundamentals',
  'step.flutter_basics.desc': 'Widget lifecycle, layout and asynchronous Dart.',
  'step.flutter_core.title': 'Flutter and Dart core mastery',
  'step.flutter_core.desc': 'Dart 3 patterns and records, streams and rendering.',
  'step.flutter_architecture.title': 'Clean architecture and Provider',
  'step.flutter_architecture.desc': 'Layers, use cases, state management and widget tests.',
  'step.flutter_performance.title': 'Performance, storage and native code',
  'step.flutter_performance.desc': 'Jank-free frames, image caching, flavors and platform channels.',
  'step.fintech_security.title': 'Fintech security and payments',
  'step.fintech_security.desc': 'Certificate pinning, biometrics, idempotency, QR payments and OTP flows.',
  'step.ai_fundamentals.title': 'AI fundamentals',
  'step.ai_fundamentals.desc': 'What models are, how they are trained and where they fail.',
  'step.llms.title': 'LLMs and generative AI',
  'step.llms.desc': 'Tokens, context windows, hallucinations and what large language models can and cannot do.',
  'step.prompt_engineering.title': 'Prompt engineering',
  'step.prompt_engineering.desc': 'Clear instructions, examples, structure and checking the output.',
  'step.ai_skills_plugins.title': 'Skills, tools and plugins',
  'step.ai_skills_plugins.desc': 'Tool use, MCP servers, agent skills (SKILL.md), plugins and using them safely.',
  'step.enterprise_backend.title': 'Enterprise backends and databases',
  'step.enterprise_backend.desc': 'ERP integration, Oracle and PostgreSQL in banking-scale systems.',
  'step.enterprise_operations.title': 'Incidents, security and resilience',
  'step.enterprise_operations.desc': 'Production incidents, security judgment and systems that survive salary day.',
  'step.enterprise_communication.title': 'Stakeholder communication',
  'step.enterprise_communication.desc': 'Explaining technical decisions to people who are not engineers.',

  // Custom quiz
  'custom.title': 'Build a custom quiz',
  'custom.count': 'Number of questions',
  'custom.minutes': 'Time limit (minutes)',
  'custom.selectAll': 'Select all categories',
  'custom.include': 'Include categories',
  'custom.cancel': 'Cancel',
  'custom.start': 'Start custom quiz',

  // History
  'history.title': 'Your history',
  'history.clear': 'Clear history',
  'history.empty': 'No attempts yet. Your results will appear here.',
  'history.date': 'Date',
  'history.mode': 'Mode',
  'history.questions': 'Questions',
  'history.score': 'Score',
  'history.correct': 'Correct',
  'history.result': 'Result',
  'history.pass': 'Pass',
  'history.fail': 'Fail',
  'history.streak': '{n}-day streak',
  'history.clearTitle': 'Clear history?',
  'history.clearLocal': 'Are you sure you want to clear the history saved on this device? This cannot be undone.',
  'history.clearCloud': 'This permanently deletes your attempt history from this device and from your cloud account.',
  'history.cleared': 'History cleared.',

  // Quiz
  'quiz.prev': 'Previous',
  'quiz.next': 'Next',
  'quiz.check': 'Check answer',
  'quiz.reviewFinish': 'Review and finish',
  'quiz.flag': 'Flag for review',
  'quiz.map': 'Question map',
  'quiz.finish': 'Finish and submit',
  'quiz.studySidebar': 'Study mode (instant feedback)',
  'quiz.explanation': 'Explanation',
  'quiz.timeRemaining': 'Time remaining',
  'legend.unanswered': 'Unanswered',
  'legend.answered': 'Answered',
  'legend.flagged': 'Flagged',
  'difficulty.easy': 'Easy',
  'difficulty.medium': 'Medium',
  'difficulty.hard': 'Hard',
  'map.question': 'Question {n}',
  'map.correct': 'correct',
  'map.incorrect': 'incorrect',
  'map.answered': 'answered',
  'map.unanswered': 'unanswered',
  'map.flagged': 'flagged',
  'submit.title': 'Submit exam?',
  'submit.unanswered': 'You have <strong>{n} unanswered</strong> question(s). Are you sure you want to finish and submit?',
  'submit.allAnswered': 'All questions have been answered. Would you like to submit and grade your exam now?',
  'submit.confirm': 'Submit and finish',
  'dialog.back': 'Go back',
  'dialog.ok': 'OK',
  'resume.title': 'Resume your quiz?',
  'resume.body': 'You have an unfinished quiz. Would you like to pick up where you left off?',
  'resume.confirm': 'Resume',
  'resume.discard': 'Discard',
  'timeUp.title': "Time's up!",
  'timeUp.body': 'Your exam was submitted automatically.',

  // Results
  'verdict.pass': 'Pass. Solid mid-level developer.',
  'verdict.junior': 'Passed. Associate or junior level.',
  'verdict.fail': 'Review required. Keep practicing.',
  'results.counts': '{correct} of {total} correct',
  'results.again': 'Try another exam',
  'results.byTopic': 'By topic',
  'results.intro': 'See which topics are solid and which ones need another pass.',
  'review.title': 'Review',
  'review.subtitle': 'Every question with the correct answer and its explanation',
  'review.question': 'Question {n}',
  'review.correct': '✓ Correct',
  'review.incorrect': '✗ Incorrect',
  'review.skipped': 'Skipped',
  'review.flagged': 'Flagged',
  'review.correctAnswer': 'Correct answer',
  'review.yourAnswer': 'Your answer',
  'filter.all': 'All ({n})',
  'filter.correct': 'Correct ({n})',
  'filter.incorrect': 'Incorrect or skipped ({n})',
  'filter.flagged': 'Flagged ({n})',

  // Sign-in
  'auth.title': 'Sign in to sync your progress',
  'auth.tabSignIn': 'Sign in',
  'auth.tabRegister': 'Create account',
  'auth.name': 'Name',
  'auth.email': 'Email',
  'auth.password': 'Password',
  'auth.or': 'or',
  'auth.google': 'Continue with Google',
  'auth.forgot': 'Forgot password?',
  'auth.guest': 'Continue as guest',
  'auth.needEmail': 'Please enter your email address.',
  'auth.shortPassword': 'Please enter a password with at least 6 characters.',
  'auth.resetNeedEmail': 'Enter your email address above first, then choose "Forgot password?".',
  'auth.resetSent': 'If an account exists for that address, a password reset email is on its way.',
  'auth.signedIn': 'Signed in as {name}. Syncing your history…',
  'auth.yourAccount': 'your account',
  'authError.invalidEmail': 'That email address does not look right.',
  'authError.missingPassword': 'Please enter your password.',
  'authError.invalidCredential': 'Email or password is incorrect.',
  'authError.userDisabled': 'This account has been disabled.',
  'authError.emailInUse': 'An account with this email already exists. Try signing in.',
  'authError.weakPassword': 'Please choose a password with at least 6 characters.',
  'authError.tooManyRequests': 'Too many attempts. Please wait a few minutes and try again.',
  'authError.network': 'No connection. Check your internet and try again.',
  'authError.popupBlocked': 'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.',
  'authError.notAllowed': 'This sign-in method is not enabled for this project yet.',
  'authError.unauthorizedDomain': 'This domain is not authorized for sign-in in the Firebase console.',
  'authError.generic': 'Sign-in failed. Please try again.',
  'authError.status': 'Could not check your sign-in status.',

  // Errors and notices
  'error.generic': 'Something went wrong. Your progress is still saved.',
  'error.view': 'A part of the page failed to update.',
  'error.storageFull': 'Browser storage is full. New progress may not be saved on this device.',
  'error.storageWrite': 'Could not save to browser storage.',
  'error.storageUnavailable': 'Browser storage is unavailable, so progress will not be kept after you close this tab.',
  'error.sync': 'Cloud sync failed. Your progress is still saved on this device.',
  'error.signOut': 'Could not sign out. Please try again.',
  'error.clearCloud': 'Could not clear your cloud history. Please try again.',
  'error.startQuiz': 'Could not start the quiz. Please try again.',
  'start.title': 'Cannot start this quiz',
  'start.loading': 'The question bank is still loading. Please try again in a moment.',
  'start.presetEmpty': 'The questions for this exam could not be loaded.',
  'start.noCategory': 'Please select at least one category.',
  'start.noQuestions': 'No questions found in the selected categories.',
  'start.noMistakes': 'You have no mistakes to practice right now.',

  // Footer
  'footer.license': '© 2026 Gahz جاهز. Open source under the MIT License.',
  'footer.count': '{count:question} in {topics:category}',
  'footer.privacy': 'Privacy',
  'footer.terms': 'Terms',
  'footer.analytics': 'Analytics choice',
  'footer.deleteAccount': 'Delete my account',
  'legal.privacyLink': 'privacy policy',
  'legal.termsLink': 'terms of use',
  'consent.label': 'Analytics consent',
  'consent.text':
    'May Gahz count visits with Google Analytics? It sends anonymous usage events to Google servers outside Oman, never your answers. Gahz works the same either way. See the {privacy}.',
  'consent.accept': 'Accept',
  'consent.decline': 'No thanks',
  'consent.saved': 'Saved. You can change this at any time from the bottom of the page.',
  'auth.consent':
    'I am 18 or older, or my parent or guardian has approved. I agree to the {privacy} and the {terms}, including storing my account data on Google servers outside Oman.',
  'auth.needConsent': 'Please tick the box to agree before creating an account.',
  'auth.legalNote': 'By signing in you agree to the {privacy} and the {terms}. Your account data is stored on Google servers outside Oman.',
  'deleteAccount.title': 'Delete your account?',
  'deleteAccount.body':
    'This permanently deletes your sign-in, profile, settings and quiz history from the cloud, and removes the history from this device. It cannot be undone.',
  'deleteAccount.confirm': 'Delete everything',
  'deleteAccount.cancel': 'Keep my account',
  'deleteAccount.done': 'Your account and its data were deleted.',
  'deleteAccount.offline': 'You are offline. Connect to the internet, then try again.',
  'deleteAccount.reauth':
    'For your security, deleting an account needs a fresh sign-in. Sign out, sign in again, then choose "Delete my account" straight away.',
  'deleteAccount.failed': 'Could not delete the account. Please try again, or write to {email}.',
} as const;

export type TranslationKey = keyof typeof en;

const ar: Record<TranslationKey, string> = {
  'app.title': 'جاهز Gahz · تدرّب على البرمجة والمقابلات التقنية',

  'nav.signIn': 'تسجيل الدخول',
  'nav.signOut': 'تسجيل الخروج',
  'nav.themeLight': 'فاتح',
  'nav.themeDark': 'داكن',
  'nav.themeToLight': 'التبديل إلى المظهر الفاتح',
  'nav.themeToDark': 'التبديل إلى المظهر الداكن',
  'nav.otherLanguage': 'English',
  'nav.otherLanguageHint': 'Show the interface in English',
  'nav.account': 'الحساب',
  'status.guest': 'وضع الضيف',
  'status.syncing': 'جارٍ المزامنة…',
  'status.synced': 'تمت المزامنة',
  'status.offline': 'غير متصل',
  'status.error': 'خطأ في المزامنة · أعد المحاولة',
  'statusHint.disabled': 'يُحفظ تقدّمك في هذا المتصفح. المزامنة السحابية غير مفعّلة في هذه النسخة.',
  'statusHint.guest': 'يُحفظ تقدّمك في هذا المتصفح. سجّل الدخول لحفظه احتياطياً واستخدامه على أجهزة أخرى.',
  'statusHint.syncing': 'جارٍ حفظ تقدّمك في السحابة.',
  'statusHint.synced': 'تقدّمك محفوظ احتياطياً في حسابك.',
  'statusHint.offline': 'أنت غير متصل بالإنترنت. يُحفظ تقدّمك على هذا الجهاز وستتم المزامنة عند عودة الاتصال.',
  'statusHint.error': 'تعذّرت المزامنة السحابية. انقر لإعادة المحاولة. تقدّمك ما زال محفوظاً على هذا الجهاز.',
  'signOut.title': 'تسجيل الخروج؟',
  'signOut.body': 'سجلّك محفوظ احتياطياً في حسابك. سيُزال من هذا الجهاز ويعود عند تسجيل الدخول مرة أخرى.',
  'signOut.confirm': 'تسجيل الخروج',
  'signOut.cancel': 'البقاء مسجّلاً',
  'signOut.done': 'تم تسجيل الخروج. أنت الآن في وضع الضيف.',

  'home.eyebrow': 'منصة مفتوحة المصدر للتحضير للمقابلات',
  'home.headline': 'كن جاهزاً قبل أن تدخل المقابلة.',
  'home.loading': 'جارٍ تحميل بنك الأسئلة…',
  'home.lead':
    '{count:question} في {topics:topic}: Flutter والتقنية المالية، واجهات البرمجة والشبكات، قواعد البيانات، أساسيات علوم الحاسوب، الذكاء الاصطناعي وهندسة الأوامر، المنطق، أسئلة بالعربية، ومسار خاص بمؤسسات عُمان والخليج. اختبارات مؤقتة وعشوائية في كل مرة، مع شرح لكل إجابة.',
  'home.studyLabel': 'وضع الدراسة.',
  'home.studyText': 'اعرف إن كانت إجابتك صحيحة، ولماذا، عند التحقق من كل إجابة.',
  'home.start': 'ابدأ اختباراً منوّعاً · 25 دقيقة',
  'home.custom': 'أنشئ اختباراً مخصصاً',
  'home.focused': 'تدريب مركّز',
  'search.label': 'ابحث في جاهز',
  'search.placeholder': 'ابحث عن درس أو مسار أو موضوع…',
  'search.shortcut': 'اضغط / للبحث',
  'search.empty': 'لا نتائج لـ «{query}». جرّب اسم تقنية مثل SQL أو Python أو Flutter.',
  'search.results': '{n:result}',
  'search.clear': 'مسح البحث',
  'search.kind.lesson': 'درس',
  'search.kind.path': 'مسار',
  'search.kind.step': 'خطوة في الخارطة',
  'search.kind.topic': 'اختبار موضوع',
  'search.kind.practice': 'تدريب',
  'search.topicMeta': '{n:question} · اختبار من 10 أسئلة',
  'chip.questions': '{n:question}',
  'chip.minutes': '{n:minute}',
  'bank.error': 'تعذّر تحميل بنك الأسئلة. تحقّق من اتصالك ثم أعد المحاولة.',
  'bank.partial': 'تعذّر تحميل بعض المواضيع ({list}). بقية بنك الأسئلة متاحة.',
  'bank.retry': 'إعادة المحاولة',

  'preset.standard.mode': 'اختبار منوّع',
  'preset.oman_enterprise.title': 'تقنيات المؤسسات والبنوك في عُمان',
  'preset.oman_enterprise.desc':
    'أسئلة مقابلات مبنية على مواقف واقعية، على غرار ما تبحث عنه البنوك وشركات الاتصالات والشركات الاستشارية والجهات الحكومية في عُمان والخليج: أنظمة المؤسسات والتكامل مع ERP، Oracle و PostgreSQL، حوادث الإنتاج والحسّ الأمني، مرونة الأنظمة، والتواصل مع أصحاب المصلحة.',
  'preset.oman_enterprise.chip': 'مسار مقابلات الخليج',
  'preset.flutter_fintech.title': 'مهندس Flutter أول (التقنية المالية · ثواني)',
  'preset.flutter_fintech.desc':
    'حزمة إتقان كاملة: Flutter و Dart من المبتدئ إلى الخبير، Clean Architecture، Provider، أمن تطبيقات الجوال (SSL Pinning والقياسات الحيوية و JWT)، Hive و SQLite، مدفوعات QR و NFC، الروابط العميقة، Flavors والأداء.',
  'preset.flutter_fintech.chip': 'خاص بالتقنية المالية',
  'preset.networking_apis.title': 'واجهات البرمجة و REST وبروتوكولات الشبكات',
  'preset.networking_apis.desc':
    'تصميم REST، HTTP/2 و HTTP/3، WebSockets، gRPC، TLS 1.3، TCP/IP، DNS، التخزين المؤقت، CORS، تحديد المعدّل و Webhooks.',
  'preset.cs_basics.title': 'أساسيات علوم الحاسوب والأنظمة',
  'preset.cs_basics.desc':
    'الأسس الجوهرية: الخوارزميات، هياكل البيانات (الأشجار والرسوم البيانية وجداول التجزئة)، إدارة الذاكرة، التزامن ومبادئ البرمجة الكائنية.',
  'preset.dsa.title': 'هياكل البيانات والخوارزميات',
  'preset.dsa.desc':
    'أساس مقابلات البرمجة: تحليل التعقيد Big-O، المصفوفات والتجزئة، المكدّسات، الكومات، الأشجار، الرسوم البيانية، الترتيب، النافذة المنزلقة والبرمجة الديناميكية.',
  'preset.dsa.chip': 'مقابلات البرمجة',
  'preset.sql.title': 'SQL وقواعد البيانات',
  'preset.sql.desc':
    'الربط بين الجداول، التجميع، مزالق NULL، دوال النوافذ، الاستعلامات الفرعية، الفهارس، التطبيع، المعاملات ومستويات العزل.',
  'preset.ai.title': 'أساسيات الذكاء الاصطناعي والنماذج اللغوية',
  'preset.ai.desc':
    'أساسيات تعلّم الآلة (التدريب، فرط التخصيص، الـ precision والـ recall) وكيف تعمل النماذج اللغوية الكبيرة: الـ tokens، نافذة السياق، الهلوسة، RAG، استخدام الأدوات، التكلفة والأمان.',
  'preset.ai.chip': 'مسار جديد',
  'preset.prompt_engineering.title': 'هندسة الأوامر والمهارات والإضافات (Prompts, Skills & Plugins)',
  'preset.prompt_engineering.desc':
    'اكتب prompts تؤدي الغرض: تعليمات واضحة، أمثلة، أدوار، محدِّدات، مخرجات منظَّمة، إسناد الإجابات إلى المصادر، اختبار الـ prompts والحماية من حقن الأوامر. ثم ما بعد الـ prompt: استخدام الأدوات، خوادم MCP، مهارات الـ agent (SKILL.md) والـ plugins.',
  'preset.prompt_engineering.chip': 'مسار جديد',
  'preset.ai_python.title': 'Python مع مساعدات الذكاء الاصطناعي',
  'preset.ai_python.desc':
    'اكتب Python مع مساعد ذكاء اصطناعي في VS Code أو PyCharm أو Cursor: التوجيه بالتعليقات، ومراجعة الاقتراحات، وكشف الأخطاء والثغرات الأمنية التي تكرّرها الشيفرة المولَّدة، والاختبار قبل القبول.',
  'preset.ai_python.chip': 'مسار جديد',
  'preset.vibe_coding.title': 'Claude والـ Vibe Coding',
  'preset.vibe_coding.desc':
    'Claude و Claude Code (ملف CLAUDE.md ووضع التخطيط والأذونات والسياق)، ثم Cursor و Windsurf و Lovable و Bolt و v0 و Replit: prompts واضحة وخطوات صغيرة، وفحوص الأسرار والوصول والتحقق التي تغفل عنها التطبيقات المبنية بالذكاء الاصطناعي.',
  'preset.vibe_coding.chip': 'مسار جديد',
  'preset.game_dev.title': 'تطوير الألعاب بـUnity و C#',
  'preset.game_dev.desc':
    'حلقة اللعبة في Unity، الفيزياء والتصادمات، الـcoroutines، الـprefabs، ScriptableObject وتجميع الكائنات، مع أساسيات C# التي تقوم عليها.',
  'preset.game_dev.chip': 'تطوير الألعاب',
  'preset.tech_art.title': 'Unity والفن التقني',
  'preset.tech_art.desc':
    'Unity مع أدوات الفنان التقني: الـshaders و Shader Graph، والتصيير والإضاءة في URP، و textures الـPBR والـnormal maps، و VFX Graph والجسيمات، وأدوات Python والمحرّر، والـrigging والحركة، وإبقاء الفن ضمن ميزانيات الأداء.',
  'preset.tech_art.chip': 'مسار جديد',
  'preset.game_interview.title': 'مقابلات تطوير الألعاب والفن التقني',
  'preset.game_interview.desc':
    'أسئلة مقابلات حقيقية لمبرمجي Unity والفنانين التقنيين: deltaTime و FixedUpdate، والمتّجهات والـquaternions، و A* وآلات الحالات، وتجميع الكائنات والمهملات، واللعب الجماعي، وتحليل الأداء، ومعرض الأعمال والاختبارات المنزلية.',
  'preset.game_interview.chip': 'تحضير للمقابلة',
  'preset.spring_boot.title': 'Java و Spring Boot',
  'preset.spring_boot.desc':
    'حقن الاعتماديات، الـREST controllers، المعاملات، Spring Data JPA، التحقق من المدخلات، الـprofiles و Actuator، مع أسئلة Java الأساسية.',
  'preset.spring_boot.chip': 'الواجهة الخلفية',
  'preset.dotnet.title': 'C# و .NET',
  'preset.dotnet.desc':
    'الـmiddleware وحقن الاعتماديات في ASP.NET Core، و EF Core، والإعدادات، ومزالق البرمجة غير المتزامنة، والـminimal APIs، مع أسئلة C# الأساسية.',
  'preset.dotnet.chip': 'الواجهة الخلفية',
  'preset.php_laravel.title': 'PHP و Laravel',
  'preset.php_laravel.desc':
    'Eloquent، الـservice container، الـmiddleware، التحقق من المدخلات، الـqueues و Blade، مع مزايا PHP 8 الحديثة مثل الـenums وخصائص readonly.',
  'preset.php_laravel.chip': 'الواجهة الخلفية',
  'preset.networks.title': 'شبكات الحاسوب',
  'preset.networks.desc':
    'تقسيم الشبكات (subnetting)، DHCP و DNS، الـswitches والـrouters والـVLAN، TCP و UDP، الجدران النارية وتشخيص الأعطال اليومية.',
  'preset.networks.chip': 'الشبكات',
  'preset.git_github.title': 'Git و GitHub و CI/CD',
  'preset.git_github.desc':
    'الـ commits والفروع والدمج والـ rebase، وطلبات السحب وحماية الفروع، والمساهمة في المشاريع المفتوحة المصدر (ومنها Gahz نفسه)، وأتمتة الفحوص والنشر بـ GitHub Actions.',
  'preset.git_github.chip': 'مسار جديد',
  'preset.docker.title': 'Docker والحاويات',
  'preset.docker.desc':
    'الصور والحاويات، وملفات Dockerfile وتخزين الطبقات، والمنافذ ووحدات التخزين، و Compose، والبناء متعدد المراحل، والسجلات وأمن الحاويات.',
  'preset.docker.chip': 'مسار جديد',
  'preset.cloud_platforms.title': 'Firebase و Supabase و Netlify',
  'preset.cloud_platforms.desc':
    'انشر تطبيقك دون إدارة خوادم: Firestore وقواعد الأمان، و Postgres في Supabase مع Row Level Security، والبناء ومعاينات النشر والتحويلات والدوال في Netlify.',
  'preset.cloud_platforms.chip': 'مسار جديد',
  'preset.iq.title': 'تمرين المنطق والذكاء',
  'preset.iq.desc': 'اختبر سرعتك في حل المشكلات عبر 15 سؤالاً في الاستدلال المنطقي والألغاز.',
  'preset.job_test.title': 'التدريب على اختبارات التوظيف',
  'preset.job_test.desc':
    'تدرّب على اختبارات التوظيف التحريرية في عُمان: مسائل رياضية واستدلال منطقي، وأساسيات تقنية المعلومات ونظم المعلومات والأمن.',
  'preset.job_test.chip': 'اختبارات التوظيف',
  'preset.interview_essentials.title': 'أساسيات المقابلات',
  'preset.interview_essentials.desc':
    'المواضيع التي تتكرر في معظم مقابلات البرمجيات: البرمجة الكائنية وأنماط التصميم، وتصميم الأنظمة، والواجهة الأمامية، والاختبار ومراجعة الكود، والأسئلة السلوكية.',
  'preset.interview_essentials.chip': 'الأكثر تكراراً',
  'preset.arabic.title': 'الأسئلة باللغة العربية',
  'preset.arabic.desc': 'أسئلة تدريبية باللغة العربية تختبر أساسيات البرمجة وعلم الحاسوب.',
  'mode.custom': 'مخصص ({n:question})',

  'mistakes.title': 'تدرّب على أخطائي',
  'mistakes.desc': 'اختبار من الأسئلة التي أخطأت فيها في آخر إجابة لك فقط. أجب عن السؤال إجابة صحيحة في أي اختبار فيخرج من القائمة.',
  'mistakes.empty': 'لا شيء للمراجعة بعد. الأسئلة التي تخطئ فيها ستُجمع هنا.',
  'mistakes.chip': 'من سجلّك',
  'mistakes.count': '{n} للمراجعة',
  'mistakes.again': 'تدرّب على أخطائي ({n})',

  'roadmap.title': 'خارطة التعلّم',
  'roadmap.intro':
    'اختر مساراً واتبعه خطوة بخطوة. كل خطوة اختبار قصير في موضوع واحد، ويتقدّم مؤشّرك كلما أجبت عن أسئلتها إجابة صحيحة.',
  'roadmap.back': 'العودة إلى الرئيسية',
  'roadmap.steps': 'اكتملت {done} من {total} خطوات',
  'roadmap.percent': 'اكتمل {n}%',
  'roadmap.mastered': 'أجبت إجابة صحيحة عن {n} من {total} سؤالاً',
  'roadmap.stepLabel': 'الخطوة {n}',
  'roadmap.start': 'ابدأ الاختبار',
  'roadmap.continue': 'تابع الاختبار',
  'roadmap.again': 'أعد الاختبار',
  'roadmap.done': 'مكتملة',
  'roadmap.next': 'الخطوة التالية',
  'roadmap.pathDone': 'اكتمل المسار',
  'roadmap.rule':
    'تكتمل الخطوة عندما تجيب إجابة صحيحة عن {percent}% من أسئلتها في أي اختبار. يُحسب التقدّم من سجلّك، لذلك ينتقل مع حسابك.',
  'roadmap.mode': 'خارطة التعلّم: {step}',
  'results.nextStep': 'الخطوة التالية: {step}',
  'results.backToPath': 'العودة إلى {path}',
  'results.retryStep': 'تدرّب على هذه الخطوة مجدداً',
  'continue.title': 'تابع التعلّم',
  'continue.quizTitle': 'اختبار لم يكتمل',
  'continue.quizDesc': 'أجبت عن {answered} من {total} سؤالاً',
  'continue.resumeQuiz': 'تابع الاختبار',
  'continue.lessonDesc': 'درس · الخطوة {n} من {total}',
  'continue.resumeLesson': 'تابع الدرس',
  'continue.nextUp': 'التالي: الخطوة {n}، {step}',
  'continue.stepQuiz': 'ابدأ اختبار الخطوة',
  'continue.viewPath': 'افتح المسار',

  // Interactive lessons
  'lesson.title': 'تعلّم بالتطبيق',
  'lesson.intro':
    'دروس قصيرة تطبّق فيها بنفسك: توقّع ما تطبعه الشيفرة، املأ الفراغات، رتّب الأسطر، واكتب JavaScript أو Python تعمل هنا في المتصفح مباشرة.',
  'lesson.steps': '{n} خطوات',
  'lesson.progress': '{n} من {total} خطوات',
  'lesson.done': 'مكتمل',
  'lesson.backRoadmap': 'العودة إلى خارطة التعلّم',
  'lesson.stepOf': 'الخطوة {n} من {total}',
  'lesson.kind.explain': 'اقرأ',
  'lesson.kind.choice': 'اختر',
  'lesson.kind.blank': 'املأ الفراغات',
  'lesson.kind.order': 'رتّب الأسطر',
  'lesson.kind.code': 'اكتب الشيفرة',
  'lesson.check': 'تحقّق',
  'lesson.run': 'شغّل وتحقّق',
  'lesson.running': 'جارٍ التشغيل…',
  'lesson.loadingPython': 'جارٍ تحميل Python…',
  'lesson.continue': 'متابعة',
  'lesson.finish': 'إنهاء الدرس',
  'lesson.skip': 'تخطَّ',
  'lesson.showHint': 'أظهر تلميحاً',
  'lesson.showAnswer': 'أظهر الإجابة',
  'lesson.hint': 'تلميح',
  'lesson.right': 'إجابة صحيحة',
  'lesson.wrong': 'ليس تماماً',
  'lesson.wrongBody': 'راجع إجابتك وحاول مرة أخرى.',
  'lesson.wrongCode': 'لم تنجح بعض الاختبارات. اقرأ النتائج في الأعلى، عدّل شيفرتك ثم شغّلها مجدداً.',
  'lesson.tokens': 'القطع المتاحة للاختيار',
  'lesson.gapEmpty': 'الفراغ {n}، فارغ',
  'lesson.gapFilled': 'الفراغ {n}: {token}. اضغط لإفراغه.',
  'lesson.moveUp': 'انقل السطر {n} إلى الأعلى',
  'lesson.moveDown': 'انقل السطر {n} إلى الأسفل',
  'lesson.editor': 'شيفرتك',
  'lesson.editorNote': 'تعمل شيفرتك داخل متصفحك. اضغط Ctrl + Enter لتشغيلها.',
  'lesson.editorNotePython':
    'تعمل شيفرة Python داخل متصفحك. اضغط Ctrl + Enter لتشغيلها. يُحمَّل Python في المرة الأولى (نحو 13 ميغابايت)، ثم يعمل فوراً.',
  'lesson.output': 'المخرجات',
  'lesson.error': 'خطأ',
  'lesson.tests': 'الاختبارات: نجح {passed} من {total}',
  'lesson.expected': 'المتوقع',
  'lesson.got': 'لكن الناتج',
  'lesson.timedOut': 'استغرقت شيفرتك وقتاً طويلاً فتم إيقافها. ابحث عن حلقة لا تنتهي.',
  'lesson.runnerDown': 'تعذّر تشغيل منفّذ الشيفرة. تحقّق من اتصالك، أعد تحميل الصفحة ثم حاول مجدداً.',
  'lesson.finishedEyebrow': 'اكتمل الدرس',
  'lesson.finishedTitle': 'أنهيت درس «{title}».',
  'lesson.finishedBody': 'أحسنت. اختر درساً آخر، أو أعد هذا الدرس متى شئت.',
  'lesson.finishedPractice': 'أحسنت. ثبّت ما تعلّمته باختبار قصير في الموضوع نفسه.',
  'lesson.practice': 'تدرّب باختبار',
  'lesson.next': 'الدرس التالي: {title}',
  'lesson.restart': 'أعد الدرس من البداية',
  'lesson.roadmapLink': 'درس: {title}',
  'plan.summary': 'تعلّم، ثم تدرّب، ثم اختبر نفسك',
  'plan.learn': 'تعلّم',
  'plan.learnIntro': 'مرّ على هذه النقاط بالترتيب:',
  'plan.watch': 'شاهد',
  'plan.videoLang.en': 'إنجليزي',
  'plan.videoLang.ar': 'عربي',
  'plan.practice': 'تدرّب',
  'plan.practiceIntro': 'دروس تطبيقية في Gahz. اكتب الكود وشغّله واحصل على النتيجة فوراً:',
  'plan.task': 'جرّب بنفسك:',
  'plan.quiz': 'اختبر نفسك',
  'plan.quizText': 'عندما تكون جاهزاً، أجب عن اختبار من {n} أسئلة. تكتمل الخطوة عندما تجيب إجابة صحيحة عن {percent}% من أسئلتها.',
  'plan.videoNote': 'تُفتح الفيديوهات على YouTube، وهو ليس جزءاً من Gahz.',
  'resources.title': 'دورات وشهادات مجانية',
  'resources.certificate': 'شهادة مجانية',
  'resources.course': 'دورة مجانية',
  'resources.note':
    'هذه الروابط تفتح مواقع أخرى ليست جزءاً من Gahz. كانت مجانية عند تحقّقنا منها، وقد يغيّر مقدّموها شروطهم.',
  'path.foundations.title': 'أساسيات البرمجة',
  'path.foundations.desc': 'ابدأ من هنا إن كنت جديداً: مفاهيم البرمجة الأساسية، ثم هياكل البيانات والمنطق وطريقة عمل الأنظمة.',
  'path.web.title': 'مطوّر ويب',
  'path.web.desc': 'من JavaScript إلى تطبيقات الويب المتكاملة، وواجهات API التي تربطها، وقواعد البيانات التي تقف خلفها.',
  'path.backend.title': 'مطوّر الواجهة الخلفية',
  'path.backend.desc': 'لغة لجهة الخادم، ثم قواعد البيانات و PL/SQL، وتصميم واجهات API، والشبكات التي يعتمد عليها كل نظام خلفي.',
  'path.mobile.title': 'تطبيقات Flutter والتقنية المالية',
  'path.mobile.desc': 'Dart و Flutter من الأساسيات إلى المعمارية النظيفة والأداء والأمان بمستوى أنظمة الدفع.',
  'path.ai.title': 'الذكاء الاصطناعي وهندسة الأوامر',
  'path.ai.desc': 'كيف تعمل نماذج الذكاء الاصطناعي الحديثة، وكيف تكتب أوامر تحصل بها على نتائج موثوقة، ثم كيف توسّعها بالأدوات والمهارات والإضافات.',
  'path.ai_coding.title': 'البرمجة مع الذكاء الاصطناعي',
  'path.ai_coding.desc':
    'تعلّم Python مع مساعد ذكاء اصطناعي في بيئة التطوير، واكتب prompts أفضل، ثم ابنِ بـ Claude Code وأدوات الـ vibe coding مع إبقاء الشيفرة مُراجَعة ومُختبَرة وآمنة.',
  'path.game.title': 'مطوّر ألعاب Unity وفنان تقني',
  'path.game.desc':
    'أساسيات البرمجة و C#، وبناء الألعاب بـUnity، ثم جانب الفنان التقني: الـshaders والتصيير والمؤثرات البصرية وأدوات خط الإنتاج والأداء، وأخيراً التحضير لمقابلات استوديوهات الألعاب.',
  'path.networks.title': 'الشبكات',
  'path.networks.desc': 'العنونة وتقسيم الشبكات، والأجهزة التي تنقل البيانات، ثم البروتوكولات وواجهات API التي تعمل فوقها.',
  'path.devops.title': 'Git و DevOps والسحابة',
  'path.devops.desc':
    'اعمل كما تعمل الفرق: إدارة النسخ وطلبات السحب، ثم الفحوص والنشر الآليان، ثم الحاويات، ثم المنصّات التي تستضيف تطبيقك.',
  'path.job_test.title': 'الاستعداد لاختبارات التوظيف',
  'path.job_test.desc':
    'استعدّ للاختبارات التحريرية في التوظيف الحكومي والجامعي في عُمان: القدرات والاستدلال أولًا، ثم أساسيات تقنية المعلومات والشبكات.',
  'path.tech_interview.title': 'مقابلة مهندس البرمجيات',
  'path.tech_interview.desc':
    'الجولات التي تجريها معظم الشركات: هياكل البيانات، والبرمجة الكائنية وأنماط التصميم، وتصميم الأنظمة، والممارسات الهندسية، ثم المقابلة السلوكية.',
  'path.interview.title': 'مقابلات المؤسسات في الخليج',
  'path.interview.desc':
    'استعدّ لمقابلات البنوك وشركات الاتصالات والجهات الحكومية في عُمان والخليج: التفكير المنطقي، ثم الأنظمة، ثم مواقف واقعية من بيئة المؤسسات.',
  'step.basics.title': 'أساسيات البرمجة',
  'step.basics.desc': 'المتغيرات والعوامل والأنواع والحلقات والمصفوفات.',
  'step.fundamentals.title': 'أساسيات علوم الحاسوب والبرمجة',
  'step.fundamentals.desc': 'التعقيد الزمني والاستدعاء الذاتي وجداول التجزئة والمخططات و OOP و SOLID.',
  'step.dsa.title': 'هياكل البيانات والخوارزميات',
  'step.dsa.desc': 'الهياكل والخوارزميات الأكثر تكراراً في أسئلة المقابلات.',
  'step.logic.title': 'المنطق وحل المشكلات',
  'step.logic.desc': 'المتتاليات والألغاز والتفكير تحت ضغط الوقت.',
  'step.systems.title': 'الأنظمة المتقدمة',
  'step.systems.desc': 'التكلفة المُطفأة وأقصر المسارات والتزامن ونظرية الطوابير.',
  'step.javascript.title': 'JavaScript',
  'step.javascript.desc': 'الإغلاقات (closures) و `this` والوعود (promises) والزوايا الخادعة في اللغة.',
  'step.fullstack.title': 'تطوير الويب المتكامل',
  'step.fullstack.desc': 'HTML والروابط، وملفات الارتباط وتخزين المتصفح، وأساليب التصيير وأمان الويب.',
  'step.backend_language.title': 'لغة للواجهة الخلفية',
  'step.backend_language.desc': 'Java و C# و PHP و Python: كيف تتصرف كل لغة من الداخل.',
  'step.sql.title': 'SQL وقواعد البيانات',
  'step.sql.desc': 'الاستعلامات والربط ودوال النوافذ، ثم الفهارس والمعاملات وخطط تنفيذ الاستعلام.',
  'step.plsql.title': 'Oracle PL/SQL',
  'step.plsql.desc': 'المؤشرات (cursors) والحزم والدوال ودوال Oracle الجاهزة.',
  'step.rest.title': 'REST و SOAP',
  'step.rest.desc': 'طرق HTTP وانعدام الحالة و CORS وعقود خدمات الويب.',
  'step.apis.title': 'واجهات API وتكامل البيانات',
  'step.apis.desc': 'التخزين المؤقت و gRPC وتحديد المعدّل ورفع الملفات وقنوات الوقت الحقيقي.',
  'step.networking.title': 'الشبكات',
  'step.networking.desc': 'TCP و UDP ونموذج OSI و TLS و NAT والخوادم الوسيطة.',
  'step.csharp.title': 'لغة C#',
  'step.csharp.desc': 'الـstruct والـclass، و LINQ، والكود غير المتزامن وإدارة الذاكرة.',
  'step.unity.title': 'تطوير الألعاب بـUnity',
  'step.unity.desc': 'حلقة اللعبة والفيزياء والـcoroutines والـprefabs والأداء.',
  'step.tech_art_shaders.title': 'الفن التقني: الـshaders والتصيير',
  'step.tech_art_shaders.desc': 'مراحل الـshader، و Shader Graph، ومواد PBR، والإضاءة والمعالجة اللاحقة في URP، والشفافية ونسخ الـshader.',
  'step.tech_art_pipeline.title': 'الفن التقني: المؤثرات والأدوات والتحسين',
  'step.tech_art_pipeline.desc': 'الجسيمات و VFX Graph، وأدوات Python والمحرّر، والـrigging والحركة، وخط الإنتاج من Blender إلى Unity، وقياس الأداء.',
  'step.game_interview.title': 'التحضير لمقابلات تطوير الألعاب والفن التقني',
  'step.game_interview.desc': 'رياضيات الألعاب، وحلقة اللعبة، والذكاء الاصطناعي وإيجاد المسارات، والأنماط، واللعب الجماعي، وأسئلة الأداء، ومعرض الأعمال والاختبارات المنزلية.',
  'step.backend_frameworks.title': 'إطار عمل للواجهة الخلفية',
  'step.backend_frameworks.desc': 'Spring Boot و ASP.NET Core و Laravel: حقن الاعتماديات والوصول إلى البيانات ومعالجة الطلبات.',
  'step.networking_fundamentals.title': 'أساسيات الشبكات',
  'step.networking_fundamentals.desc': 'عناوين IP وتقسيم الشبكات، و DHCP، وسجلات DNS، والـswitches والـrouters والـVLAN.',
  'step.job_aptitude.title': 'القدرات والاستدلال',
  'step.job_aptitude.desc': 'مسائل كلامية في الأعمار والمال والوقت والنسب، وألغاز استدلال مثل التي تأتي في اختبارات التوظيف.',
  'step.job_it.title': 'تقنية المعلومات ونظم المعلومات',
  'step.job_it.desc': 'أساسيات الحاسوب ونظم المعلومات والأمن والحوسبة السحابية وتطوير البرمجيات، كما تأتي في اختبارات وظائف تقنية المعلومات.',
  'step.oop_patterns.title': 'البرمجة الكائنية وأنماط التصميم',
  'step.oop_patterns.desc': 'الأركان الأربعة، ومبادئ SOLID، وتفضيل التركيب على الوراثة، والأنماط التي يذكرها المحاورون أكثر.',
  'step.system_design.title': 'أساسيات تصميم الأنظمة',
  'step.system_design.desc': 'التوسعة والـcaching وتوزيع الحمل والطوابير والنسخ والتقسيم، مع تمارين التصميم المعروفة.',
  'step.frontend.title': 'الواجهة الأمامية: HTML و CSS و React',
  'step.frontend.desc': 'HTML الدلالي وإمكانية الوصول، ونموذج الصندوق، والخصوصية، والتخطيط، والأحداث، و hooks في React.',
  'step.engineering_practices.title': 'الاختبار ومراجعة الكود و Agile',
  'step.engineering_practices.desc': 'اختبارات الوحدة والتكامل، و TDD، والاختبارات المتقلبة، ومراجعة الـpull requests، وطريقة عمل فرق Agile.',
  'step.behavioral.title': 'المقابلة السلوكية ومقابلة الموارد البشرية',
  'step.behavioral.desc': 'إجابات STAR، ونقاط القوة والضعف، والخلاف، والإخفاق، والراتب، والأسئلة التي ينبغي أن تطرحها.',
  'step.git_github.title': 'Git و GitHub',
  'step.git_github.desc': 'الـ commits والفروع والدمج والـ rebase، وطلبات السحب والـ forks، وكيف تساهم في مشروع مثل Gahz.',
  'step.cicd.title': 'CI/CD بـ GitHub Actions',
  'step.cicd.desc': 'الـ workflows والمشغّلات والمهام والأسرار، والفحوص الإلزامية والنشر التلقائي عند الدمج.',
  'step.docker.title': 'Docker والحاويات',
  'step.docker.desc': 'الصور وملفات Dockerfile والمنافذ ووحدات التخزين و Compose والبناء متعدد المراحل.',
  'step.firebase.title': 'Firebase',
  'step.firebase.desc': 'Firestore وقواعد الأمان والمصادقة والاستضافة.',
  'step.supabase.title': 'Supabase',
  'step.supabase.desc': 'Postgres و Row Level Security ومفاتيح الـ API والتخزين والتحديث اللحظي والدوال الطرفية.',
  'step.netlify.title': 'Netlify',
  'step.netlify.desc': 'البناء من Git ومعاينات النشر والتحويلات ومتغيّرات البيئة والدوال.',
  'step.ai_python.title': 'Python مع مساعد ذكاء اصطناعي',
  'step.ai_python.desc': 'الإكمال والمحادثة في VS Code أو PyCharm أو Cursor: وجّه جيداً، وراجع، واختبر، وحافظ على الأمان.',
  'step.claude_code.title': 'Claude و Claude Code',
  'step.claude_code.desc': 'تطبيق Claude ثم Claude Code: ملف CLAUDE.md ووضع التخطيط والأذونات والسياق ومراجعة عمله.',
  'step.vibe_coding.title': 'الـ Vibe coding وأدوات بناء التطبيقات',
  'step.vibe_coding.desc': 'Cursor و Windsurf و Lovable و Bolt و v0 و Replit: متى تستخدمها، والفحوص الأمنية قبل الإطلاق.',
  'step.flutter_basics.title': 'أساسيات Flutter و Dart',
  'step.flutter_basics.desc': 'دورة حياة الودجت والتخطيط والبرمجة غير المتزامنة في Dart.',
  'step.flutter_core.title': 'إتقان Flutter و Dart',
  'step.flutter_core.desc': 'أنماط وسجلات Dart 3 والتدفقات (streams) والتصيير.',
  'step.flutter_architecture.title': 'المعمارية النظيفة و Provider',
  'step.flutter_architecture.desc': 'الطبقات وحالات الاستخدام وإدارة الحالة واختبارات الودجت.',
  'step.flutter_performance.title': 'الأداء والتخزين والتكامل مع المنصة',
  'step.flutter_performance.desc': 'إطارات سلسة بلا تقطّع، وتخزين الصور مؤقتاً، والنُّسخ (flavors) وقنوات المنصة.',
  'step.fintech_security.title': 'أمان التقنية المالية والمدفوعات',
  'step.fintech_security.desc': 'تثبيت الشهادات والقياسات الحيوية وعدم تكرار العمليات ومدفوعات QR ورموز OTP.',
  'step.ai_fundamentals.title': 'أساسيات الذكاء الاصطناعي',
  'step.ai_fundamentals.desc': 'ما هي النماذج، وكيف تُدرَّب، وأين تخطئ.',
  'step.llms.title': 'النماذج اللغوية والذكاء الاصطناعي التوليدي',
  'step.llms.desc': 'الرموز (tokens) ونافذة السياق والهلوسة، وما تستطيعه النماذج اللغوية الكبيرة وما لا تستطيعه.',
  'step.prompt_engineering.title': 'هندسة الأوامر',
  'step.prompt_engineering.desc': 'تعليمات واضحة وأمثلة وبنية منظّمة، ثم التحقق من الناتج.',
  'step.ai_skills_plugins.title': 'المهارات والأدوات والإضافات',
  'step.ai_skills_plugins.desc': 'استخدام الأدوات، وخوادم MCP، ومهارات الـ agent (SKILL.md)، والـ plugins، واستخدامها بأمان.',
  'step.enterprise_backend.title': 'أنظمة المؤسسات الخلفية وقواعد بياناتها',
  'step.enterprise_backend.desc': 'تكامل ERP، و Oracle و PostgreSQL في أنظمة بحجم البنوك.',
  'step.enterprise_operations.title': 'الحوادث والأمان والمتانة',
  'step.enterprise_operations.desc': 'حوادث بيئة الإنتاج، والحكم الأمني، وأنظمة تصمد يوم الرواتب.',
  'step.enterprise_communication.title': 'التواصل مع أصحاب المصلحة',
  'step.enterprise_communication.desc': 'شرح القرارات التقنية لغير المهندسين.',

  'custom.title': 'أنشئ اختباراً مخصصاً',
  'custom.count': 'عدد الأسئلة',
  'custom.minutes': 'المدة (بالدقائق)',
  'custom.selectAll': 'تحديد كل الفئات',
  'custom.include': 'الفئات المشمولة',
  'custom.cancel': 'إلغاء',
  'custom.start': 'ابدأ الاختبار المخصص',

  'history.title': 'سجلّك',
  'history.clear': 'مسح السجل',
  'history.empty': 'لا توجد محاولات بعد. ستظهر نتائجك هنا.',
  'history.date': 'التاريخ',
  'history.mode': 'النوع',
  'history.questions': 'الأسئلة',
  'history.score': 'النتيجة',
  'history.correct': 'الصحيحة',
  'history.result': 'الحالة',
  'history.pass': 'ناجح',
  'history.fail': 'لم ينجح',
  'history.streak': 'سلسلة {n:day}',
  'history.clearTitle': 'مسح السجل؟',
  'history.clearLocal': 'هل أنت متأكد من مسح السجل المحفوظ على هذا الجهاز؟ لا يمكن التراجع عن ذلك.',
  'history.clearCloud': 'سيُحذف سجل محاولاتك نهائياً من هذا الجهاز ومن حسابك السحابي.',
  'history.cleared': 'تم مسح السجل.',

  'quiz.prev': 'السابق',
  'quiz.next': 'التالي',
  'quiz.check': 'تحقق من الإجابة',
  'quiz.reviewFinish': 'راجع وأنهِ',
  'quiz.flag': 'علّم للمراجعة',
  'quiz.map': 'خريطة الأسئلة',
  'quiz.finish': 'إنهاء وتسليم',
  'quiz.studySidebar': 'وضع الدراسة (تصحيح فوري)',
  'quiz.explanation': 'الشرح',
  'quiz.timeRemaining': 'الوقت المتبقي',
  'legend.unanswered': 'بلا إجابة',
  'legend.answered': 'تمت الإجابة',
  'legend.flagged': 'معلَّم',
  'difficulty.easy': 'سهل',
  'difficulty.medium': 'متوسط',
  'difficulty.hard': 'صعب',
  'map.question': 'السؤال {n}',
  'map.correct': 'صحيح',
  'map.incorrect': 'خاطئ',
  'map.answered': 'تمت الإجابة',
  'map.unanswered': 'بلا إجابة',
  'map.flagged': 'معلَّم',
  'submit.title': 'تسليم الاختبار؟',
  'submit.unanswered': 'لديك <strong>{n}</strong> من الأسئلة بلا إجابة. هل أنت متأكد من الإنهاء والتسليم؟',
  'submit.allAnswered': 'أجبت عن جميع الأسئلة. هل تريد تسليم الاختبار وتصحيحه الآن؟',
  'submit.confirm': 'تسليم وإنهاء',
  'dialog.back': 'رجوع',
  'dialog.ok': 'حسناً',
  'resume.title': 'متابعة الاختبار؟',
  'resume.body': 'لديك اختبار لم يكتمل. هل تريد المتابعة من حيث توقفت؟',
  'resume.confirm': 'متابعة',
  'resume.discard': 'تجاهل',
  'timeUp.title': 'انتهى الوقت!',
  'timeUp.body': 'تم تسليم اختبارك تلقائياً.',

  'verdict.pass': 'ناجح. مستوى مطوّر متوسط متمكّن.',
  'verdict.junior': 'ناجح. مستوى مبتدئ أو مساعد.',
  'verdict.fail': 'تحتاج إلى مراجعة. واصل التدريب.',
  'results.counts': '{correct} صحيحة من {total}',
  'results.again': 'جرّب اختباراً آخر',
  'results.byTopic': 'حسب الموضوع',
  'results.intro': 'اعرف المواضيع التي أتقنتها والمواضيع التي تحتاج إلى مراجعة أخرى.',
  'review.title': 'المراجعة',
  'review.subtitle': 'كل سؤال مع إجابته الصحيحة وشرحها',
  'review.question': 'السؤال {n}',
  'review.correct': '✓ صحيحة',
  'review.incorrect': '✗ خاطئة',
  'review.skipped': 'لم تُجب',
  'review.flagged': 'معلَّم',
  'review.correctAnswer': 'الإجابة الصحيحة',
  'review.yourAnswer': 'إجابتك',
  'filter.all': 'الكل ({n})',
  'filter.correct': 'الصحيحة ({n})',
  'filter.incorrect': 'الخاطئة أو المتروكة ({n})',
  'filter.flagged': 'المعلَّمة ({n})',

  'auth.title': 'سجّل الدخول لمزامنة تقدّمك',
  'auth.tabSignIn': 'تسجيل الدخول',
  'auth.tabRegister': 'إنشاء حساب',
  'auth.name': 'الاسم',
  'auth.email': 'البريد الإلكتروني',
  'auth.password': 'كلمة المرور',
  'auth.or': 'أو',
  'auth.google': 'المتابعة باستخدام Google',
  'auth.forgot': 'نسيت كلمة المرور؟',
  'auth.guest': 'المتابعة كضيف',
  'auth.needEmail': 'يرجى إدخال بريدك الإلكتروني.',
  'auth.shortPassword': 'يرجى إدخال كلمة مرور من 6 أحرف على الأقل.',
  'auth.resetNeedEmail': 'أدخل بريدك الإلكتروني في الأعلى أولاً، ثم اختر «نسيت كلمة المرور؟».',
  'auth.resetSent': 'إذا كان هناك حساب بهذا البريد، فستصلك رسالة لإعادة تعيين كلمة المرور.',
  'auth.signedIn': 'تم تسجيل الدخول باسم {name}. جارٍ مزامنة سجلّك…',
  'auth.yourAccount': 'حسابك',
  'authError.invalidEmail': 'عنوان البريد الإلكتروني غير صحيح.',
  'authError.missingPassword': 'يرجى إدخال كلمة المرور.',
  'authError.invalidCredential': 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
  'authError.userDisabled': 'تم تعطيل هذا الحساب.',
  'authError.emailInUse': 'يوجد حساب بهذا البريد الإلكتروني. جرّب تسجيل الدخول.',
  'authError.weakPassword': 'يرجى اختيار كلمة مرور من 6 أحرف على الأقل.',
  'authError.tooManyRequests': 'محاولات كثيرة. انتظر بضع دقائق ثم أعد المحاولة.',
  'authError.network': 'لا يوجد اتصال. تحقّق من الإنترنت ثم أعد المحاولة.',
  'authError.popupBlocked': 'حظر متصفحك نافذة تسجيل الدخول. اسمح بالنوافذ المنبثقة لهذا الموقع ثم أعد المحاولة.',
  'authError.notAllowed': 'طريقة تسجيل الدخول هذه غير مفعّلة لهذا المشروع بعد.',
  'authError.unauthorizedDomain': 'هذا النطاق غير مصرّح له بتسجيل الدخول في لوحة Firebase.',
  'authError.generic': 'تعذّر تسجيل الدخول. يرجى المحاولة مرة أخرى.',
  'authError.status': 'تعذّر التحقق من حالة تسجيل الدخول.',

  'error.generic': 'حدث خطأ ما. تقدّمك ما زال محفوظاً.',
  'error.view': 'تعذّر تحديث جزء من الصفحة.',
  'error.storageFull': 'مساحة التخزين في المتصفح ممتلئة. قد لا يُحفظ التقدّم الجديد على هذا الجهاز.',
  'error.storageWrite': 'تعذّر الحفظ في مساحة تخزين المتصفح.',
  'error.storageUnavailable': 'مساحة تخزين المتصفح غير متاحة، لذلك لن يُحفظ التقدّم بعد إغلاق هذه الصفحة.',
  'error.sync': 'تعذّرت المزامنة السحابية. تقدّمك ما زال محفوظاً على هذا الجهاز.',
  'error.signOut': 'تعذّر تسجيل الخروج. يرجى المحاولة مرة أخرى.',
  'error.clearCloud': 'تعذّر مسح سجلّك السحابي. يرجى المحاولة مرة أخرى.',
  'error.startQuiz': 'تعذّر بدء الاختبار. يرجى المحاولة مرة أخرى.',
  'start.title': 'تعذّر بدء هذا الاختبار',
  'start.loading': 'بنك الأسئلة ما زال قيد التحميل. حاول مرة أخرى بعد لحظات.',
  'start.presetEmpty': 'تعذّر تحميل أسئلة هذا الاختبار.',
  'start.noCategory': 'يرجى اختيار فئة واحدة على الأقل.',
  'start.noQuestions': 'لا توجد أسئلة في الفئات المحددة.',
  'start.noMistakes': 'لا توجد أخطاء للتدرّب عليها الآن.',

  'footer.license': '© 2026 جاهز Gahz. مفتوح المصدر برخصة MIT.',
  'footer.count': '{count:question} في {topics:category}',
  'footer.privacy': 'الخصوصية',
  'footer.terms': 'الشروط',
  'footer.analytics': 'خيار التحليلات',
  'footer.deleteAccount': 'حذف حسابي',
  'legal.privacyLink': 'سياسة الخصوصية',
  'legal.termsLink': 'شروط الاستخدام',
  'consent.label': 'الموافقة على التحليلات',
  'consent.text':
    'هل تسمح لجاهز بإحصاء الزيارات عبر Google Analytics؟ تُرسل أحداث استخدام مجهولة إلى خوادم Google خارج عُمان، ولا تُرسل إجاباتك أبداً. يعمل جاهز بالطريقة نفسها في الحالتين. راجع {privacy}.',
  'consent.accept': 'موافق',
  'consent.decline': 'لا، شكراً',
  'consent.saved': 'تم الحفظ. يمكنك تغيير اختيارك في أي وقت من أسفل الصفحة.',
  'auth.consent':
    'عمري 18 سنة أو أكثر، أو وافق وليّ أمري. أوافق على {privacy} و{terms}، ومن ذلك تخزين بيانات حسابي على خوادم Google خارج عُمان.',
  'auth.needConsent': 'يرجى وضع علامة في المربع للموافقة قبل إنشاء الحساب.',
  'auth.legalNote': 'بتسجيل الدخول فإنك توافق على {privacy} و{terms}. تُخزَّن بيانات حسابك على خوادم Google خارج عُمان.',
  'deleteAccount.title': 'حذف حسابك؟',
  'deleteAccount.body':
    'سيُحذف نهائياً تسجيل دخولك وملفك وإعداداتك وسجلّ اختباراتك من السحابة، ويُزال السجلّ من هذا الجهاز. لا يمكن التراجع عن ذلك.',
  'deleteAccount.confirm': 'حذف كل شيء',
  'deleteAccount.cancel': 'الإبقاء على حسابي',
  'deleteAccount.done': 'تم حذف حسابك وبياناته.',
  'deleteAccount.offline': 'أنت غير متصل. اتصل بالإنترنت ثم حاول مرة أخرى.',
  'deleteAccount.reauth':
    'حفاظاً على أمانك، يتطلب حذف الحساب تسجيل دخول حديثاً. سجّل الخروج ثم سجّل الدخول من جديد، ثم اختر «حذف حسابي» مباشرة.',
  'deleteAccount.failed': 'تعذّر حذف الحساب. حاول مرة أخرى أو راسلنا على {email}.',
};

const DICTIONARIES: Record<Locale, Record<TranslationKey, string>> = { en, ar };

let active: Locale = 'en';

export function getLocale(): Locale {
  return active;
}

export function isRtl(locale: Locale = active): boolean {
  return RTL_LOCALES.includes(locale);
}

export function parseLocale(value: unknown): Locale | null {
  return LOCALES.find((locale) => locale === value) ?? null;
}

/** The browser's language if we support it, otherwise English. */
export function detectLocale(languages: readonly string[]): Locale {
  for (const language of languages) {
    const match = parseLocale(language.toLowerCase().split('-')[0]);
    if (match) return match;
  }
  return 'en';
}

/** Sets the language used by `t`. Call through preferences.setLocale so the UI re-renders. */
export function setActiveLocale(locale: Locale): void {
  active = locale;
}

export function hasKey(key: string): key is TranslationKey {
  return key in en;
}

/** Nouns that can follow a number. A template counts one with `{name:noun}`, e.g. `{n:question}`. */
export type CountNoun = 'question' | 'topic' | 'category' | 'minute' | 'day' | 'result';

/**
 * The forms a counted noun takes, keyed by the CLDR plural category of the
 * number. `{n}` is the number; forms without it spell the number out.
 * Arabic: 1 and 2 have their own forms, 3 to 10 take the plural, 11 to 99 the
 * accusative singular, and hundreds the plain singular.
 */
const COUNT_FORMS: Record<Locale, Record<CountNoun, Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }>> = {
  en: {
    question: { one: '{n} question', other: '{n} questions' },
    topic: { one: '{n} topic', other: '{n} topics' },
    category: { one: '{n} category', other: '{n} categories' },
    minute: { one: '{n} minute', other: '{n} minutes' },
    day: { one: '{n} day', other: '{n} days' },
    result: { one: '{n} result', other: '{n} results' },
  },
  ar: {
    question: { one: 'سؤال واحد', two: 'سؤالان', few: '{n} أسئلة', many: '{n} سؤالاً', other: '{n} سؤال' },
    topic: { one: 'موضوع واحد', two: 'موضوعان', few: '{n} مواضيع', many: '{n} موضوعاً', other: '{n} موضوع' },
    category: { one: 'فئة واحدة', two: 'فئتان', few: '{n} فئات', many: '{n} فئة', other: '{n} فئة' },
    minute: { one: 'دقيقة واحدة', two: 'دقيقتان', few: '{n} دقائق', many: '{n} دقيقة', other: '{n} دقيقة' },
    day: { one: 'يوم واحد', two: 'يومان', few: '{n} أيام', many: '{n} يوماً', other: '{n} يوم' },
    result: { one: 'نتيجة واحدة', two: 'نتيجتان', few: '{n} نتائج', many: '{n} نتيجة', other: '{n} نتيجة' },
  },
};

const pluralRules = new Map<Locale, Intl.PluralRules>();

/** "3 questions" / "3 أسئلة": a number with its noun in the right grammatical form. */
export function countNoun(noun: CountNoun, n: number, locale: Locale = active): string {
  let rules = pluralRules.get(locale);
  if (!rules) {
    rules = new Intl.PluralRules(locale);
    pluralRules.set(locale, rules);
  }
  const forms = COUNT_FORMS[locale][noun];
  return (forms[rules.select(n)] ?? forms.other).replace('{n}', String(n));
}

function isCountNoun(value: string): value is CountNoun {
  return value in COUNT_FORMS.en;
}

/**
 * Looks up a string and fills its placeholders: `{name}` inserts the value,
 * `{name:noun}` inserts the value as a counted noun (see `countNoun`).
 */
export function t(key: TranslationKey, params?: Record<string, string | number>): string {
  return translateIn(active, key, params);
}

/** Like `t`, in a given language instead of the active one. Search uses it to match words in both languages. */
export function translateIn(locale: Locale, key: TranslationKey, params?: Record<string, string | number>): string {
  const template = DICTIONARIES[locale][key] ?? en[key];
  if (!params) return template;
  return template.replace(/\{(\w+)(?::(\w+))?\}/g, (match, name: string, noun?: string) => {
    if (!(name in params)) return match;
    const value = params[name];
    if (noun && isCountNoun(noun) && typeof value === 'number') return countNoun(noun, value, locale);
    return String(value);
  });
}

/**
 * Translates the static shell. Elements opt in with:
 *   data-i18n="key"             sets textContent
 *   data-i18n-aria-label="key"  sets aria-label
 * Also sets <html lang dir> and the document title.
 */
export function applyStaticTranslations(root: Document = document): void {
  root.documentElement.lang = active;
  root.documentElement.dir = isRtl() ? 'rtl' : 'ltr';
  root.title = t('app.title');

  root.querySelectorAll<HTMLElement>('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n ?? '';
    if (hasKey(key)) element.textContent = t(key);
  });
  root.querySelectorAll<HTMLElement>('[data-i18n-aria-label]').forEach((element) => {
    const key = element.dataset.i18nAriaLabel ?? '';
    if (hasKey(key)) element.setAttribute('aria-label', t(key));
  });
}

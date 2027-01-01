const github = 'https://github.com/Vipul-2906';

export const projects = [
  {
    id: 'securesphere',
    name: 'SecureSphere',
    categories: ['devops', 'security'],
    featured: true,
    label: 'DEVSECOPS',
    description: 'An eight-stage verification platform for the software supply chain.',
    summary: 'SecureSphere records evidence from source through runtime and applies release policies before a workload can be admitted to Kubernetes.',
    highlights: [
      'Tracks evidence for source, dependencies, SBOMs, builds, signing, containers, deployment, and runtime.',
      'Checks the exact image digest at admission and correlates Falco events with deployed workloads.',
      'Includes a separate workspace for static repository assessment and a read-only demo of a sample report.',
    ],
    stack: ['Python', 'Kubernetes', 'Cosign', 'Falco'],
    repository: `${github}/SecureSphere`,
    demo: 'https://securesphere.sopm-console.duckdns.org/demo/',
    demoLabel: 'Open demo · Google sign-in',
  },
  {
    id: 'sopm',
    name: 'Serverless Process Manager',
    categories: ['devops', 'machine-learning', 'systems'],
    featured: true,
    label: 'CLOUD INFRASTRUCTURE',
    description: 'An asynchronous job platform with a web console and composable workflows.',
    summary: 'SOPM accepts JSON requests, queues them as function jobs, and exposes their status and results in a web console.',
    highlights: [
      'Uses PostgreSQL to claim work, track job leases, and retry jobs interrupted during execution.',
      'Runs 80 local operations, including language detection and sentiment analysis, and supports saved workflows of up to five steps.',
      'Provides Docker Compose and local Kubernetes deployments, with a public console for sample jobs.',
    ],
    stack: ['Python', 'Flask', 'PostgreSQL', 'Docker'],
    repository: `${github}/ML-Enabled-Serverless-Operating-System-Process-Manager-SOPM-`,
    demo: 'https://sopm-console.duckdns.org/',
    demoLabel: 'Open live console',
  },
  {
    id: 'finance',
    name: 'Personal Finance Advisor',
    categories: ['web', 'machine-learning'],
    featured: true,
    label: 'FULL STACK · APPLIED ML',
    description: 'A budgeting app with expense forecasting and savings goal insights.',
    summary: 'The advisor brings transactions, budgets, and savings goals into a single dashboard with predictive analytics for planning ahead.',
    highlights: [
      'Tracks income, expenses, budgets, savings goals, and emergency funds.',
      'Estimates next-month spending from recent recorded transactions and supports what-if planning.',
      'Keeps optional machine learning experiments separate from the live budgeting workflow.',
    ],
    stack: ['Flask', 'MySQL', 'scikit-learn', 'XGBoost'],
    repository: `${github}/Intelligent-Personal-Finance-Advisor-with-Predictive-Analytics`,
    demo: 'https://finance.sopm-console.duckdns.org/',
    demoLabel: 'Open live app',
  },
  {
    id: 'hostel',
    name: 'Hostel Attendance System',
    categories: ['web'],
    label: 'FULL STACK',
    description: 'QR-based attendance and leave management for student housing.',
    summary: 'The hostel system digitizes attendance and leave requests through separate views for students, wardens, parents, and administrators.',
    highlights: [
      'Supports QR-based check-ins and attendance records.',
      'Organizes student leave requests and warden review in a web workflow.',
      'Uses Express and MongoDB to manage users, hostels, rooms, and attendance data.',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'JavaScript'],
    repository: `${github}/QR-based-Hostel-Attendance-and-Leave-Management`,
  },
  {
    id: 'goal-tracker',
    name: 'Goal Tracker',
    categories: ['web'],
    label: 'FULL STACK',
    description: 'An employee goal tracker with progress dashboards and manager reviews.',
    summary: 'Goal Tracker gives employees a place to record and track goals, and gives managers a dashboard for reviewing submitted goal sheets.',
    highlights: [
      'Employees track quarterly progress and submit their goal sheets for review.',
      'Managers can assign shared goals and approve or return submitted sheets.',
      'Role-specific dashboards surface progress trends and submission activity.',
    ],
    stack: ['JavaScript', 'Node.js', 'Express', 'MongoDB'],
    repository: `${github}/Goal-Tracker`,
    previewSteps: ['Set goals', 'Track progress', 'Review'],
  },
  {
    id: 'mathdsl',
    name: 'MathDSL Compiler Workbench',
    categories: ['systems'],
    label: 'COMPILERS',
    description: 'A mathematical language with a bytecode compiler, virtual machine, and visual debugger.',
    summary: 'MathDSL compiles numerical programs to stack bytecode and runs them in a Python virtual machine. A Flask workbench visualizes the compiler and execution stages.',
    highlights: [
      'Displays syntax trees and disassembled bytecode beside the source.',
      'Replays instruction traces with stack values, local variables, and source highlighting.',
      'Runs the same program with multiple inputs and compares optimized and unoptimized execution.',
    ],
    stack: ['Python', 'Flask', 'Bytecode', 'Virtual machine'],
    repository: `${github}/Mathematical-DSL`,
    previewSteps: ['Parse', 'Emit bytecode', 'Execute'],
  },
  {
    id: 'botnet-detection',
    name: 'Botnet Detection Using ML',
    categories: ['security', 'machine-learning'],
    label: 'NETWORK SECURITY · APPLIED ML',
    description: 'A notebook study comparing classifiers on labeled software-defined network traffic.',
    summary: 'This defensive machine learning project evaluates how well several classifiers distinguish normal traffic from botnet activity using labeled network flow data.',
    highlights: [
      'Uses packet, byte, and flow statistics as input features.',
      'Compares logistic regression, random forest, Extra Trees, and multinomial naive Bayes.',
      'Documents preprocessing and model evaluation in Jupyter notebooks.',
    ],
    stack: ['Python', 'Jupyter', 'pandas', 'scikit-learn'],
    repository: `${github}/Botnet-Detection-Using-ML`,
    previewSteps: ['Flow data', 'Features', 'Classify'],
  },
  {
    id: 'timetable',
    name: 'Automated Class Timetable Scheduler',
    categories: ['systems'],
    label: 'SCHEDULING ALGORITHMS',
    description: 'A C++ tool that uses graph coloring to schedule classes without teacher conflicts.',
    summary: 'The scheduler assigns classes to time slots across multiple sections and routes generated timetables through a department approval workflow.',
    highlights: [
      'Applies a greedy graph-coloring algorithm to avoid scheduling conflicts.',
      'Reads teaching assignments and exports section timetables as CSV files.',
      'Supports timetable generation, review, and approval through role-based views.',
    ],
    stack: ['C++17', 'Graph coloring', 'CSV'],
    repository: `${github}/Automated-Class-Timetable-Scheduler`,
    previewSteps: ['Assignments', 'Resolve conflicts', 'Timetable'],
  },
  {
    id: 'portfolio-site',
    name: 'Developer Portfolio',
    categories: ['web'],
    label: 'FRONTEND',
    description: 'A responsive project portfolio with a WebGL hero and filterable case studies.',
    summary: 'This site brings together technical case studies, source repositories, and public demos in a static portfolio hosted on GitHub Pages.',
    highlights: [
      'Combines a pointer-responsive WebGL background with a draggable, keyboard-controlled sculpture.',
      'Lets visitors browse projects across overlapping categories and open case study dialogs.',
      'Includes responsive layouts and support for reduced-motion preferences.',
    ],
    stack: ['JavaScript', 'CSS', 'WebGL', 'GitHub Pages'],
    repository: `${github}/Vipul-2906.github.io`,
    demo: 'https://vipul-2906.github.io/',
    demoLabel: 'Open portfolio',
    previewSteps: ['Explore', 'Filter', 'Read case studies'],
  },
];

const secureStages = ['Source', 'Dependencies', 'SBOM', 'Build', 'Signing', 'Container', 'Deployment', 'Runtime'];

export const projectArt = {
  securesphere: `
    <div class="art-grid"></div>
    <div class="pipeline-preview">
      <div class="preview-bar"><span class="preview-lights"><i></i><i></i><i></i></span><span>securesphere / release pipeline</span></div>
      <div class="pipeline-body">
        <div class="pipeline-heading"><div><small>SOFTWARE SUPPLY CHAIN</small><strong>Release verification</strong></div><span class="check-label">● Evidence ready</span></div>
        <div class="pipeline-stages">${secureStages.map(stage => `<span><i>✓</i>${stage}</span>`).join('')}</div>
        <div class="pipeline-footer">SOURCE <span></span> BUILD <span></span> ADMISSION <span></span> RUNTIME</div>
      </div>
    </div>`,
  sopm: `
    <div class="art-grid"></div>
    <div class="console-preview"><div class="preview-bar"><span class="preview-lights"><i></i><i></i><i></i></span><span>sopm / console</span></div><img src="assets/sopm-console.png" alt="" loading="lazy" decoding="async"></div>`,
  finance: `
    <div class="art-grid"></div>
    <div class="finance-preview">
      <div class="preview-bar"><span class="preview-lights"><i></i><i></i><i></i></span><span>finance advisor / analytics</span></div>
      <div class="finance-body"><div><small>MONTHLY OUTLOOK</small><strong>Spending forecast</strong></div><span class="forecast-label">↗ PROJECTED</span></div>
      <div class="finance-chart"><i style="--bar:36%"></i><i style="--bar:51%"></i><i style="--bar:43%"></i><i style="--bar:67%"></i><i style="--bar:58%"></i><i style="--bar:79%"></i><i class="forecast" style="--bar:72%"></i><i class="forecast" style="--bar:87%"></i></div>
    </div>`,
  hostel: `
    <div class="art-grid"></div>
    <div class="hostel-preview">
      <div class="preview-bar"><span class="preview-lights"><i></i><i></i><i></i></span><span>hostel / attendance</span></div>
      <div class="hostel-body"><div><small>RESIDENCE MANAGEMENT</small><strong>Attendance &amp; leave</strong><div class="hostel-row"><i>✓</i> QR check-in</div><div class="hostel-row"><i>↗</i> Leave requests</div></div><div class="scan-preview"><span>⌗</span></div></div>
    </div>`,
};

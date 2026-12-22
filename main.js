var before = document.getElementById("before");
var liner = document.getElementById("liner");
var command = document.getElementById("typer");
var textarea = document.getElementById("texter");
var terminal = document.getElementById("terminal")

var git = 0;
var pw = false;
let pwd = false;
var commands = [];

var instagram = "https://www.instagram.com/atish.ojha.404/";
var facebook = "https://www.facebook.com/atish.ojha.404/";
var github = "https://github.com/atishojha-404/";
var linkedin = "https://www.linkedin.com/in/atish-ojha404/";
var stackoverflow = "https://stackoverflow.com/users/14428583/atish-ojha/";
var codepen = "https://codepen.io/atish-ojha-404/";
var email = "https://mail.google.com/mail/u/0/?view=cm&fs=1&tf=1&to=" + encodeURIComponent('ojhaatish11@gmail.com');

// Add projects array - mirrors the Projects section in the GUI
projects = [
    "<br>",
    '<span class="command">Projects:</span>',
    "<br>",
    '<b>Open source</b>',
    '   Everything public lives on GitHub - kept in the open, and better judged by',
    '   reading it than by anything I could say here. Have a look around.',
    '   → <a href="https://github.com/atishojha-404/" target="_blank">github.com/atishojha-404</a>',
    "<br>",
    '<b>Field work · Access Systems</b>  <span class="color2">(proprietary)</span>',
    "<br>",
    '• <b>MCP tool layer</b>',
    '   A Model Context Protocol layer letting AI agents securely orchestrate backend',
    '   services through strongly typed schemas.',
    "<br>",
    '• <b>Multi-tenant platform</b>',
    '   3+ production Spring Boot microservices with JWT auth and RBAC for',
    '   tenant-isolated enterprise data.',
    "<br>",
    '• <b>IoT time-series pipeline</b>',
    '   High-volume sensor ingestion on ClickHouse and TimescaleDB feeding downstream',
    '   reporting and analytics.',
    "<br>"
];

// Add skills array - same six groups as the GUI Toolkit section
skills = [
    "<br>",
    '<span class="command">Technical Skills:</span>',
    "<br>",
    "• <b>Languages:</b>       Java, SQL, Python",
    "• <b>Frameworks:</b>      Spring Boot, Spring Security, Spring Data JPA, Hibernate, RESTful APIs, JWT Authentication, RBAC, JUnit, Mockito",
    "• <b>Cloud & DevOps:</b>  AWS (EC2, RDS, S3, SQS, SNS, SES), Docker, Kubernetes, Jenkins, Git, CI/CD",
    "• <b>Databases:</b>       MySQL, PostgreSQL, ClickHouse, TimescaleDB - query optimization, indexing, schema design, stored procedures",
    "• <b>Architecture:</b>    Microservices, Multi-Tenant Systems, Event-Driven (RabbitMQ), Model Context Protocol, Distributed Systems",
    "• <b>Practices:</b>       Agile/Scrum, Code Review, Unit & Integration Testing, Technical Documentation, Technical Leadership, Mentoring",
    "<br>"
];

// Experience
experience = [
    "<br>",
    '<span class="command">Work Experience:</span>',
    "<br>",
    '<b>Software Engineer (Independent Consultant)</b> - ScleraVDMS Pvt Ltd, Remote',
    'October 2026 - Present',
    "<br>",
    '• Develop and support <b>Sclera VDMS</b>, an AI-driven asset management platform',
    '   enterprises use to track and manage IT and facility assets.',
    '• Build and maintain its Spring Boot microservices and REST APIs.',
    '• Advise on architecture and database design for new features.',
    "<br>",
    '<b>Senior Software Engineer</b> - Access Systems, Kathmandu',
    'August 2025 - October 2026',
    "<br>",
    '• Promoted after taking ownership of backend architecture, technical leadership and',
    '   enterprise platform development.',
    '• Architected an <b>MCP (Model Context Protocol)</b> tool layer letting AI agents',
    '   securely orchestrate backend services through strongly typed schemas.',
    '• Designed and shipped 3+ production Java Spring Boot microservices for multi-tenant',
    '   enterprise platforms.',
    '• Led a team of 4-6 Java and Python engineers, translating business requirements into',
    '   scalable technical solutions.',
    '• Cut API response times by <b>40%+</b> through query optimization, database indexing',
    '   and data-layer refactoring.',
    '• Redesigned MySQL schemas to improve data integrity and optimize complex reporting',
    '   and transactional workloads.',
    '• Implemented JWT authentication and RBAC across distributed microservices for secure',
    '   multi-tenant data access.',
    '• Built time-series data pipelines on ClickHouse and TimescaleDB to ingest high-volume',
    '   IoT and sensor data.',
    '• Built cloud-native services on AWS (EC2, RDS, S3, SQS, SNS, SES) for scalable,',
    '   event-driven applications.',
    '• Managed deployments across QA, UAT, Staging and Production environments.',
    "<br>",
    '<b>Junior Software Engineer</b> - Access Systems, Kathmandu',
    'April 2023 - July 2025',
    "<br>",
    '• Developed and maintained business-critical backend services in Java, Spring Boot,',
    '   Hibernate and MySQL.',
    '• Built and enhanced RESTful APIs, shipping new features and resolving production',
    '   issues.',
    '• Wrote efficient SQL, stored procedures and database migrations while improving',
    '   schema design.',
    '• Integrated RabbitMQ and other third-party services to support asynchronous',
    '   processing.',
    '• Worked with Docker, Git and Jenkins to support CI/CD pipelines and streamline',
    '   deployments.',
    '• Contributed to secure authentication using JWT and Spring Security.',
    "<br>",
    '<b>Java Intern</b> - Access Systems, Lalitpur',
    'January 2023 - April 2023',
    "<br>",
    '• Built Spring Boot applications with RESTful APIs and MySQL, implementing full CRUD',
    '   workflows on a layered architecture.',
    '• Applied the DTO pattern to separate business models from API contracts.',
    '• Integrated AWS S3 for scalable, secure file upload and download.',
    "<br>"
];

// Credentials - mirrors the Credentials block in the GUI
certifications = [
    "<br>",
    '<span class="command">Education:</span>',
    "<br>",
    '🎓 <b>BSc (Hons) Computer Systems Engineering</b>',
    '   University of Sunderland in London / ISMT College, Kathmandu',
    '   November 2018 - November 2022',
    "<br>",
    '<span class="command">Courses & Certificates:</span>',
    "<br>",
    '📜 <b>Kubernetes Certified Application Developer (CKAD) with Tests</b> - Udemy course',
    '   <a href="https://udemy-certificate.s3.amazonaws.com/pdf/UC-b3d428f8-aae4-41d6-9f83-c16dbb064955.pdf" target="_blank" rel="noopener">View Certificate →</a>',
    "<br>",
    '📜 <b>Software Architecture & Design of Modern Large Scale Systems</b> - Udemy course',
    '   <a href="https://udemy-certificate.s3.amazonaws.com/pdf/UC-403d3702-97bb-4eed-b623-d5b85ce3d974.pdf" target="_blank" rel="noopener">View Certificate →</a>',
    "<br>"
];

// Off the clock - mirrors the Off the clock section in the GUI
offclock = [
    "<br>",
    '<span class="command">Off the clock:</span>',
    "<br>",
    '☕ <b>Coffee</b>',
    '   The first pour happens before anything else does. Most of the good decisions',
    '   on that résumé were made somewhere around the second cup.',
    "<br>",
    '🚲 <b>Riding</b>',
    '   Kathmandu traffic is a distributed system with no coordinator. A long ride out',
    '   of the valley is the closest thing I have to a garbage collector.',
    "<br>",
    '📖 <b>Reading</b>',
    '   Mostly non-fiction, some fiction to stay human. I read slowly and re-read the',
    '   good ones - the same way I review code.',
    "<br>",
    '⛰️ <b>Trekking</b>',
    '   Nepal makes it easy to be humbled by elevation. Long walks, thin air, no',
    '   signal - the best debugging environment there is.',
    "<br>"
];

whoareyou = [
    "<br>",
    '<span class="whoareyou">Hey! I\'m <b>Atish Ojha</b> - a Backend Software Engineer based in Kathmandu, Nepal, with <b>3.5+ years</b> of experience building scalable, high-performance microservices and enterprise-grade systems using <b>Java</b> and <b>Spring Boot</b>.<br><br>Since October 2026 I\'ve been working remotely on <b>Sclera VDMS</b>, an AI-driven asset management platform, as an independent consultant.<br><br>Before that I was at <b>Access Systems</b>, where I joined as a Java intern in January 2023 and grew to Senior Software Engineer, taking ownership of the backend architecture. There I built an AI tool layer using <b>Model Context Protocol (MCP)</b>, led a team of 4-6 Java and Python engineers, and cut API response times by 40%+ through query optimization, indexing and data-layer refactoring.<br><br>My cloud toolbelt includes <b>AWS</b> (EC2, RDS, S3, SQS, SNS, SES), <b>Docker</b>, and <b>Kubernetes</b>. I like secure multi-tenant platforms, event-driven architectures, and time-series data at volume (ClickHouse, TimescaleDB).<br><br>I hold a BSc (Hons) in Computer Systems Engineering from the <b>University of Sunderland</b> (via ISMT College, Kathmandu).<br><br>Type <b>experience</b>, <b>skills</b>, <b>projects</b> or <b>offclock</b> to explore more. Or just say hi - I\'m always open to a good conversation.</span>',
    "<br>"
];


// List of whoami
const whoami = [
    '<span class="whoami">  You are a seeker of truth and meaning, constantly exploring the depths of your own consciousness and questioning the world around you. But ultimately, who you are is an ever-evolving journey.</span>',
    '<span class="whoami">  You are shaped by the wisdom passed down through generations, the books you`ve read, the cultures you`ve immersed yourself in, and the conversations you`ve had with diverse individuals. But ultimately, who you are is an ever-evolving journey.</span>',
    '<span class="whoami">  You are a culmination of your past, carrying the imprints of your upbringing, the relationships you`ve nurtured, and the adversities you`ve faced. But ultimately, who you are is an ever-evolving journey.</span>',
    '<span class="whoami">  You are defined by how you have grown from those experiences, embracing resilience, compassion, and empathy as guiding principles. But ultimately, who you are is an ever-evolving journey.</span>',
    '<span class="whoami">  You are a dreamer, driven by aspirations and ambitions that extend beyond the confines of societal expectations. You believe in the power of imagination, creativity, and innovation to bring about positive change in the world. But ultimately, who you are is an ever-evolving journey.</span>',
    '<span class="whoami">  You are a continuous learner, forever curious about the wonders of the universe and the mysteries of life. You find solace in acquiring knowledge, expanding your perspectives, and challenging your own assumptions. But ultimately, who you are is an ever-evolving journey.</span>',
    '<span class="whoami">  You are the product of countless moments of joy, pain, triumph, and resilience. You are the sum of your relationships, the connections you `ve made, and the impact you`ve had on others. You are shaped by the lessons learned from both successes and failures, which have guided your growth and understanding of the world. But ultimately, who you are is an ever-evolving journey.</span>',
    '<span class="whoami">  You are a seeker of knowledge, constantly curious and eager to expand your horizons. You find meaning and purpose in pursuing your passions, whether it be through art, science, or the exploration of the human condition. You strive to make a positive difference, however small, in the lives of those around you. But ultimately, who you are is an ever-evolving journey.</span>',
    '<span class="whoami">  You are a complex blend of contradictions-a mixture of strength and vulnerability, confidence and self-doubt. Embrace your flaws and imperfections, understanding that they contribute to your uniqueness and humanity. But ultimately, who you are is an ever-evolving journey.</span>'
  ];


social = [
    "<br>",
    'instagram         <a href="' + instagram + '"     target="_blank">instagram/atish.ojha.404' + "</a>",
    'facebook          <a href="' + facebook + '"      target="_blank">facebook/atish.ojha.404' + "</a>",
    'github            <a href="' + github + '"        target="_blank">github/atishojha-404' + "</a>",
    'linkedin          <a href="' + linkedin + '"      target="_blank">linkedin/atish-ojha404' + "</a>",
    'stackoverflow     <a href="' + stackoverflow + '" target="_blank">stackoverflow/atish-ojha' + "</a>",
    'codepen           <a href="' + codepen + '"       target="_blank">codepen/atish-ojha-404' + "</a>",
    "<br>"

];

help = [
    "<br>",
    '<span class="command">whoareyou</span>         Who is Atish Ojha?',
    '<span class="command">experience</span>        Work experience & timeline.',
    '<span class="command">skills</span>            Technical skills & stack.',
    '<span class="command">projects</span>          View my projects.',
    '<span class="command">certifications</span>    Education & credentials.',
    '<span class="command">offclock</span>          Coffee, bikes, books, mountains.',
    '<span class="command">social</span>            List of Social Networks.',
    '<span class="command">email</span>             Feel free to email😇',
    '<span class="command">view</span>              View resume in new tab.',
    '<span class="command">download</span>          Download resume.',
    '<span class="command">whoami</span>            Who are you?',
    '<span class="command">welcome</span>           Display welcome message.',
    '<span class="command">gui</span>               Close the terminal, back to the GUI.',
    '<span class="command">history</span>           View command history.',
    '<span class="command">reload</span>            Reload terminal.',
    '<span class="command">clear</span>             Clear terminal.',
    '<span class="command">exit</span>              Close the terminal👾',
    "<br>"
];

welcome = [

    '<span class="index">Hello and Namaste!!</span>',

    '<pre id="tiresult" style="font-size: 9px; background-color: #000000; font-weight: bold; padding: 4px 5px; --fs: 9px;">',
    '<b style="color:#0A0A0A">0</b><b style="color:#090909">0</b><b style="color:#080808">1101</b><b style="color:#090909">0</b><b style="color:#080808">111</b><b style="color:#070707">1</b><b style="color:#060606">1</b><b style="color:#080808">00</b><b style="color:#060606">0</b><b style="color:#090909">0</b><b style="color:#080808">101</b><b style="color:#070707">0</b><b style="color:#080808">0</b><b style="color:#090909">1</b><b style="color:#080808">11</b><b style="color:#060606">001</b><b style="color:#080808">110</b><b style="color:#060606">0110</b><b style="color:#050505">0</b><b style="color:#070707">0</b><b style="color:#090909">01</b><b style="color:#080808">1</b><b style="color:#060606">10</b><b style="color:#090909">0</b><b style="color:#060606">11</b><b style="color:#090909">0</b><b style="color:#080808">1</b><b style="color:#060606">11</b><b style="color:#070707">0</b><b style="color:#080808">1</b>',
    '<b style="color:#070707">10</b><b style="color:#060606">010</b><b style="color:#080808">1</b><b style="color:#090909">0</b><b style="color:#060606">1</b><b style="color:#080808">0</b><b style="color:#090909">0</b><b style="color:#060606">1</b><b style="color:#070707">0</b><b style="color:#090909">0</b><b style="color:#060606">1</b><b style="color:#070707">0</b><b style="color:#080808">11</b><b style="color:#070707">0</b><b style="color:#080808">11</b><b style="color:#070707">1</b><b style="color:#060606">0</b><b style="color:#050505">0</b><b style="color:#0C0C0C">1</b><b style="color:#141414">0</b><b style="color:#121212">0</b><b style="color:#0E0E0E">0</b><b style="color:#0C0C0C">1</b><b style="color:#080808">0</b><b style="color:#060606">0</b><b style="color:#070707">1</b><b style="color:#080808">1</b><b style="color:#060606">0</b><b style="color:#070707">1</b><b style="color:#080808">0</b><b style="color:#060606">1111</b><b style="color:#090909">0</b><b style="color:#080808">11</b><b style="color:#070707">0</b><b style="color:#060606">0</b><b style="color:#080808">00</b><b style="color:#070707">1</b><b style="color:#060606">1</b><b style="color:#080808">1</b><b style="color:#050505">1</b>',
    '<b style="color:#060606">1</b><b style="color:#080808">11011</b><b style="color:#070707">0</b><b style="color:#090909">0</b><b style="color:#080808">0</b><b style="color:#060606">001</b><b style="color:#070707">1</b><b style="color:#060606">1</b><b style="color:#050505">1</b><b style="color:#060606">00</b><b style="color:#090909">1</b><b style="color:#080808">1</b><b style="color:#070707">0</b><b style="color:#060606">0</b><b style="color:#090909">1</b><b style="color:#212121">0</b><b style="color:#262626">1</b><b style="color:#272727">0</b><b style="color:#333333">1</b><b style="color:#313131">1</b><b style="color:#262626">0</b><b style="color:#232323">1</b><b style="color:#0F0F0F">1</b><b style="color:#060606">111</b><b style="color:#050505">0</b><b style="color:#060606">0</b><b style="color:#070707">10</b><b style="color:#080808">1</b><b style="color:#060606">101</b><b style="color:#050505">1</b><b style="color:#080808">000101</b><b style="color:#070707">0</b><b style="color:#060606">0</b>',
    '<b style="color:#0A0A0A">0</b><b style="color:#070707">1</b><b style="color:#060606">1</b><b style="color:#080808">1</b><b style="color:#090909">0</b><b style="color:#070707">11</b><b style="color:#060606">0</b><b style="color:#070707">0</b><b style="color:#080808">1</b><b style="color:#090909">0</b><b style="color:#070707">00</b><b style="color:#060606">0</b><b style="color:#050505">0</b><b style="color:#070707">0</b><b style="color:#060606">1</b><b style="color:#070707">1</b><b style="color:#060606">1</b><b style="color:#070707">1</b><b style="color:#0A0A0A">0</b><b style="color:#252525">1</b><b style="color:#353535">0</b><b style="color:#3C3C3C">1</b><b style="color:#424242">1</b><b style="color:#363636">0</b><b style="color:#313131">1</b><b style="color:#343434">0</b><b style="color:#363636">1</b><b style="color:#2F2F2F">0</b><b style="color:#080808">1</b><b style="color:#060606">0</b><b style="color:#090909">0</b><b style="color:#070707">1</b><b style="color:#050505">1</b><b style="color:#060606">1</b><b style="color:#080808">1</b><b style="color:#060606">010</b><b style="color:#090909">1</b><b style="color:#060606">000</b><b style="color:#090909">1</b><b style="color:#070707">11</b><b style="color:#060606">1</b><b style="color:#050505">11</b>',
    '<b style="color:#080808">0</b><b style="color:#060606">0</b><b style="color:#080808">0</b><b style="color:#070707">1</b><b style="color:#060606">1</b><b style="color:#050505">1</b><b style="color:#060606">1</b><b style="color:#080808">0</b><b style="color:#070707">0</b><b style="color:#060606">1</b><b style="color:#080808">000</b><b style="color:#060606">0</b><b style="color:#070707">1</b><b style="color:#060606">00</b><b style="color:#090909">0</b><b style="color:#070707">1</b><b style="color:#060606">1</b><b style="color:#1F1F1F">0</b><b style="color:#353535">0</b><b style="color:#222222">0</b><b style="color:#191919">1</b><b style="color:#181818">1</b><b style="color:#161616">0</b><b style="color:#101010">0</b><b style="color:#161616">1</b><b style="color:#2A2A2A">0</b><b style="color:#3A3A3A">0</b><b style="color:#202020">1</b><b style="color:#090909">1</b><b style="color:#060606">10</b><b style="color:#070707">100</b><b style="color:#060606">00</b><b style="color:#070707">0</b><b style="color:#060606">1</b><b style="color:#080808">1</b><b style="color:#070707">0</b><b style="color:#060606">0</b><b style="color:#080808">001</b><b style="color:#070707">1</b><b style="color:#080808">1</b><b style="color:#060606">0</b>',
    '<b style="color:#080808">01</b><b style="color:#070707">0</b><b style="color:#060606">110</b><b style="color:#070707">0</b><b style="color:#080808">0</b><b style="color:#070707">1</b><b style="color:#090909">1</b><b style="color:#080808">00</b><b style="color:#060606">01</b><b style="color:#080808">1</b><b style="color:#060606">01</b><b style="color:#080808">0</b><b style="color:#101010">0</b><b style="color:#151515">1</b><b style="color:#111111">0</b><b style="color:#0C0C0C">0</b><b style="color:#050505">1</b><b style="color:#060606">1</b><b style="color:#050505">1</b><b style="color:#070707">1</b><b style="color:#080808">100</b><b style="color:#0E0E0E">0</b><b style="color:#252525">1</b><b style="color:#272727">0</b><b style="color:#080808">0</b><b style="color:#060606">1</b><b style="color:#070707">1</b><b style="color:#060606">01</b><b style="color:#080808">0</b><b style="color:#060606">0</b><b style="color:#070707">11</b><b style="color:#060606">0</b><b style="color:#070707">01</b><b style="color:#080808">1</b><b style="color:#060606">1</b><b style="color:#080808">0</b><b style="color:#070707">1</b><b style="color:#080808">11</b>',
    '<b style="color:#070707">01</b><b style="color:#060606">00</b><b style="color:#070707">0</b><b style="color:#060606">0</b><b style="color:#070707">1</b><b style="color:#080808">10</b><b style="color:#070707">1</b><b style="color:#060606">1100</b><b style="color:#050505">1</b><b style="color:#080808">1</b><b style="color:#060606">0</b><b style="color:#0C0C0C">0</b><b style="color:#2B2B2B">0</b><b style="color:#060606">0</b><b style="color:#070707">00</b><b style="color:#080808">1</b><b style="color:#070707">0</b><b style="color:#060606">1</b><b style="color:#070707">01</b><b style="color:#080808">1</b><b style="color:#060606">01</b><b style="color:#050505">0</b><b style="color:#141414">0</b><b style="color:#111111">0</b><b style="color:#070707">0</b><b style="color:#080808">10</b><b style="color:#060606">0</b><b style="color:#070707">1</b><b style="color:#060606">0110</b><b style="color:#080808">0</b><b style="color:#070707">1</b><b style="color:#060606">0</b><b style="color:#070707">0</b><b style="color:#060606">11</b><b style="color:#080808">1</b><b style="color:#090909">1</b>',
    '<b style="color:#060606">0</b><b style="color:#080808">1</b><b style="color:#070707">01</b><b style="color:#080808">0</b><b style="color:#060606">11</b><b style="color:#080808">0</b><b style="color:#060606">10</b><b style="color:#080808">1</b><b style="color:#070707">1</b><b style="color:#090909">1</b><b style="color:#060606">1</b><b style="color:#040404">1</b><b style="color:#070707">0</b><b style="color:#060606">0</b><b style="color:#0A0A0A">0</b><b style="color:#272727">0</b><b style="color:#0E0E0E">0</b><b style="color:#060606">0</b><b style="color:#070707">0</b><b style="color:#060606">00</b><b style="color:#040404">0</b><b style="color:#060606">10</b><b style="color:#080808">1</b><b style="color:#070707">0</b><b style="color:#080808">1</b><b style="color:#060606">0</b><b style="color:#111111">1</b><b style="color:#0A0A0A">1</b><b style="color:#060606">0</b><b style="color:#040404">1</b><b style="color:#060606">10</b><b style="color:#080808">01</b><b style="color:#060606">0</b><b style="color:#090909">1</b><b style="color:#080808">01</b><b style="color:#060606">0</b><b style="color:#090909">1</b><b style="color:#080808">01</b><b style="color:#070707">0</b><b style="color:#060606">0</b><b style="color:#070707">0</b>',
    '<b style="color:#070707">01</b><b style="color:#050505">0</b><b style="color:#070707">1</b><b style="color:#080808">1</b><b style="color:#070707">1</b><b style="color:#080808">1</b><b style="color:#090909">0</b><b style="color:#060606">0</b><b style="color:#050505">0</b><b style="color:#080808">0</b><b style="color:#070707">1</b><b style="color:#050505">1</b><b style="color:#0C0C0C">1</b><b style="color:#171717">1</b><b style="color:#1D1D1D">1</b><b style="color:#232323">1</b><b style="color:#2F2F2F">01</b><b style="color:#252525">0</b><b style="color:#111111">0</b><b style="color:#060606">10</b><b style="color:#080808">1</b><b style="color:#060606">00</b><b style="color:#080808">0</b><b style="color:#060606">1</b><b style="color:#080808">0</b><b style="color:#111111">0</b><b style="color:#171717">1</b><b style="color:#1D1D1D">0</b><b style="color:#2B2B2B">0</b><b style="color:#1E1E1E">0</b><b style="color:#171717">1</b><b style="color:#161616">1</b><b style="color:#0A0A0A">1</b><b style="color:#060606">001</b><b style="color:#070707">0</b><b style="color:#060606">1</b><b style="color:#050505">1</b><b style="color:#060606">011</b><b style="color:#080808">0</b><b style="color:#060606">0</b><b style="color:#080808">0</b><b style="color:#060606">1</b>',
    '<b style="color:#080808">1</b><b style="color:#070707">1</b><b style="color:#060606">0</b><b style="color:#070707">00</b><b style="color:#060606">1</b><b style="color:#070707">1</b><b style="color:#080808">1</b><b style="color:#060606">01</b><b style="color:#070707">1</b><b style="color:#0C0C0C">0</b><b style="color:#131313">1</b><b style="color:#262626">1</b><b style="color:#313131">1</b><b style="color:#2E2E2E">1</b><b style="color:#2D2D2D">0</b><b style="color:#303030">1</b><b style="color:#2D2D2D">1</b><b style="color:#2E2E2E">1</b><b style="color:#232323">0</b><b style="color:#171717">1</b><b style="color:#080808">0</b><b style="color:#060606">0000</b><b style="color:#0C0C0C">0</b><b style="color:#141414">0</b><b style="color:#282828">1</b><b style="color:#262626">1</b><b style="color:#303030">011</b><b style="color:#3D3D3D">0</b><b style="color:#2A2A2A">0</b><b style="color:#1F1F1F">11</b><b style="color:#0A0A0A">0</b><b style="color:#080808">11</b><b style="color:#060606">11</b><b style="color:#080808">1</b><b style="color:#060606">11</b><b style="color:#080808">00</b><b style="color:#070707">0</b><b style="color:#060606">0</b>',
    '<b style="color:#060606">1</b><b style="color:#070707">0</b><b style="color:#080808">0</b><b style="color:#060606">10</b><b style="color:#080808">1</b><b style="color:#070707">11</b><b style="color:#060606">1</b><b style="color:#050505">0</b><b style="color:#171717">1</b><b style="color:#2E2E2E">0</b><b style="color:#222222">0</b><b style="color:#282828">1</b><b style="color:#2B2B2B">1</b><b style="color:#2E2E2E">01</b><b style="color:#212121">0</b><b style="color:#282828">0</b><b style="color:#2B2B2B">1</b><b style="color:#2E2E2E">0</b><b style="color:#313131">0</b><b style="color:#1F1F1F">0</b><b style="color:#111111">0</b><b style="color:#080808">0</b><b style="color:#090909">0</b><b style="color:#181818">0</b><b style="color:#272727">1</b><b style="color:#2E2E2E">1</b><b style="color:#2D2D2D">0</b><b style="color:#313131">0</b><b style="color:#2D2D2D">0</b><b style="color:#303030">0</b><b style="color:#292929">1</b><b style="color:#282828">1</b><b style="color:#272727">0</b><b style="color:#252525">0</b><b style="color:#2D2D2D">1</b><b style="color:#1F1F1F">0</b><b style="color:#111111">1</b><b style="color:#080808">1</b><b style="color:#060606">1</b><b style="color:#070707">1</b><b style="color:#080808">1</b><b style="color:#060606">0</b><b style="color:#070707">0</b><b style="color:#060606">0</b><b style="color:#080808">1</b><b style="color:#0A0A0A">0</b><b style="color:#090909">1</b>',
    '<b style="color:#080808">11</b><b style="color:#070707">11111</b><b style="color:#090909">0</b><b style="color:#060606">1</b><b style="color:#141414">1</b><b style="color:#313131">0</b><b style="color:#282828">1</b><b style="color:#262626">1</b><b style="color:#202020">0</b><b style="color:#1D1D1D">0</b><b style="color:#282828">1</b><b style="color:#2D2D2D">1</b><b style="color:#2E2E2E">0</b><b style="color:#272727">0</b><b style="color:#1E1E1E">0</b><b style="color:#1F1F1F">1</b><b style="color:#222222">0</b><b style="color:#292929">1</b><b style="color:#1F1F1F">0</b><b style="color:#131313">0</b><b style="color:#171717">1</b><b style="color:#1E1E1E">0</b><b style="color:#202020">1</b><b style="color:#292929">1</b><b style="color:#212121">0</b><b style="color:#1F1F1F">1</b><b style="color:#232323">0</b><b style="color:#272727">0</b><b style="color:#282828">0</b><b style="color:#1B1B1B">1</b><b style="color:#232323">1</b><b style="color:#222222">1</b><b style="color:#282828">0</b><b style="color:#272727">1</b><b style="color:#252525">0</b><b style="color:#0D0D0D">1</b><b style="color:#050505">1</b><b style="color:#060606">111</b><b style="color:#080808">00</b><b style="color:#070707">00</b><b style="color:#090909">0</b>',
    '<b style="color:#070707">0</b><b style="color:#060606">0</b><b style="color:#050505">0</b><b style="color:#060606">01</b><b style="color:#090909">1</b><b style="color:#080808">11</b><b style="color:#0A0A0A">0</b><b style="color:#1B1B1B">1</b><b style="color:#252525">00</b><b style="color:#202020">0</b><b style="color:#232323">1</b><b style="color:#272727">1</b><b style="color:#1B1B1B">1</b><b style="color:#191919">0</b><b style="color:#181818">1</b><b style="color:#161616">1</b><b style="color:#191919">1</b><b style="color:#181818">1</b><b style="color:#151515">1</b><b style="color:#1B1B1B">1</b><b style="color:#1C1C1C">1</b><b style="color:#171717">111</b><b style="color:#1C1C1C">0</b><b style="color:#191919">0</b><b style="color:#141414">0</b><b style="color:#1F1F1F">1</b><b style="color:#1E1E1E">1</b><b style="color:#151515">0</b><b style="color:#171717">00</b><b style="color:#1F1F1F">0</b><b style="color:#1E1E1E">1</b><b style="color:#262626">1</b><b style="color:#1C1C1C">1</b><b style="color:#1E1E1E">1</b><b style="color:#262626">0</b><b style="color:#101010">0</b><b style="color:#060606">0</b><b style="color:#080808">0</b><b style="color:#050505">1</b><b style="color:#070707">11</b><b style="color:#060606">011</b>',
    '<b style="color:#090909">0</b><b style="color:#080808">00</b><b style="color:#060606">10</b><b style="color:#080808">1</b><b style="color:#060606">1</b><b style="color:#090909">0</b><b style="color:#1F1F1F">1</b><b style="color:#232323">0</b><b style="color:#161616">1</b><b style="color:#151515">1</b><b style="color:#0F0F0F">1</b><b style="color:#0A0A0A">1</b><b style="color:#0B0B0B">1</b><b style="color:#080808">1</b><b style="color:#090909">0</b><b style="color:#060606">0</b><b style="color:#0A0A0A">0</b><b style="color:#0B0B0B">1</b><b style="color:#080808">10</b><b style="color:#0A0A0A">11</b><b style="color:#060606">1</b><b style="color:#0A0A0A">1</b><b style="color:#0C0C0C">0</b><b style="color:#080808">011</b><b style="color:#090909">1</b><b style="color:#0A0A0A">00</b><b style="color:#090909">00</b><b style="color:#0C0C0C">1</b><b style="color:#141414">1</b><b style="color:#1E1E1E">0</b><b style="color:#1C1C1C">0</b><b style="color:#131313">1</b><b style="color:#1C1C1C">1</b><b style="color:#232323">1</b><b style="color:#0B0B0B">1</b><b style="color:#080808">1</b><b style="color:#060606">01</b><b style="color:#070707">11</b><b style="color:#080808">1</b><b style="color:#070707">0</b>',
    '<b style="color:#090909">1</b><b style="color:#080808">0</b><b style="color:#060606">001</b><b style="color:#070707">1</b><b style="color:#0B0B0B">1</b><b style="color:#151515">0</b><b style="color:#161616">0</b><b style="color:#1A1A1A">0</b><b style="color:#141414">0</b><b style="color:#161616">1</b><b style="color:#0B0B0B">0</b><b style="color:#080808">0</b><b style="color:#050505">1</b><b style="color:#070707">1</b><b style="color:#090909">0</b><b style="color:#060606">1011</b><b style="color:#050505">1</b><b style="color:#070707">1</b><b style="color:#060606">1</b><b style="color:#050505">0</b><b style="color:#080808">1</b><b style="color:#070707">00</b><b style="color:#080808">01</b><b style="color:#060606">00</b><b style="color:#080808">0</b><b style="color:#060606">0</b><b style="color:#070707">0</b><b style="color:#060606">0</b><b style="color:#141414">0</b><b style="color:#1E1E1E">0</b><b style="color:#161616">0</b><b style="color:#151515">1</b><b style="color:#1E1E1E">1</b><b style="color:#1B1B1B">1</b><b style="color:#111111">0</b><b style="color:#060606">0</b><b style="color:#080808">01</b><b style="color:#060606">011</b><b style="color:#080808">0</b>',
    '<b style="color:#060606">000</b><b style="color:#070707">1</b><b style="color:#060606">1</b><b style="color:#050505">1</b><b style="color:#131313">1</b><b style="color:#1E1E1E">0</b><b style="color:#171717">1</b><b style="color:#151515">00</b><b style="color:#141414">0</b><b style="color:#0B0B0B">0</b><b style="color:#060606">01</b><b style="color:#070707">1</b><b style="color:#060606">0</b><b style="color:#050505">1</b><b style="color:#060606">1000</b><b style="color:#070707">0</b><b style="color:#050505">0</b><b style="color:#060606">11</b><b style="color:#070707">0</b><b style="color:#060606">00</b><b style="color:#080808">1</b><b style="color:#060606">0</b><b style="color:#070707">000</b><b style="color:#060606">01</b><b style="color:#0F0F0F">1</b><b style="color:#131313">0</b><b style="color:#111111">01</b><b style="color:#181818">1</b><b style="color:#1B1B1B">1</b><b style="color:#1A1A1A">0</b><b style="color:#131313">1</b><b style="color:#060606">0</b><b style="color:#080808">1010</b><b style="color:#090909">0</b>',
    '<b style="color:#060606">1</b><b style="color:#080808">0</b><b style="color:#090909">1</b><b style="color:#060606">1</b><b style="color:#080808">1</b><b style="color:#060606">1</b><b style="color:#101010">0</b><b style="color:#121212">1</b><b style="color:#161616">00</b><b style="color:#0E0E0E">0</b><b style="color:#0D0D0D">1</b><b style="color:#0A0A0A">0</b><b style="color:#060606">01</b><b style="color:#080808">1</b><b style="color:#070707">0</b><b style="color:#080808">00</b><b style="color:#060606">0</b><b style="color:#080808">1111</b><b style="color:#060606">1</b><b style="color:#070707">0</b><b style="color:#080808">0</b><b style="color:#070707">11</b><b style="color:#080808">1</b><b style="color:#060606">1</b><b style="color:#080808">0</b><b style="color:#060606">10</b><b style="color:#080808">0</b><b style="color:#060606">1</b><b style="color:#0B0B0B">0</b><b style="color:#131313">1</b><b style="color:#121212">0</b><b style="color:#101010">0</b><b style="color:#121212">0</b><b style="color:#111111">1</b><b style="color:#1B1B1B">0</b><b style="color:#131313">1</b><b style="color:#060606">0</b><b style="color:#080808">101</b><b style="color:#090909">0</b><b style="color:#070707">0</b>',
    '</pre>',

    '<span class="color2">Welcome to Atish Ojha\'s terminal portfolio!!</span>',
    '<span class="color2">Backend Engineer · Java & Spring Boot · AWS · Kubernetes</span>',
    "<span class=\"color2\">Type</span> <span class=\"command\">'help'</span> <span class=\"color2\">for available commands, or</span> <span class=\"command\">'whoareyou'</span> <span class=\"color2\">to learn more about me.</span>",
];








setTimeout(function () {
    loopLines(welcome, "", 80);
    textarea.focus();
}, 100);

window.addEventListener("keyup", enterKey);

// Esc closes the terminal when it is embedded in the GUI overlay. Handled here,
// inside the frame's own document, so it works even when the parent cannot
// reach in to attach a listener (opaque origins, e.g. file://).
window.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && window.parent !== window) {
        e.preventDefault();
        dismissTerminal();
    }
});





textarea.value = "";
command.innerHTML = textarea.value;

function enterKey(e) {
    if (e.keyCode == 181) {
        document.location.reload(true);
    } else {
        if (e.keyCode == 13) {
            commands.push(command.innerHTML);
            git = commands.length;
            addLine("visitor@ojhaatish.com.np:~$ " + command.innerHTML, "no-animation", 0);
            commander(command.innerHTML.toLowerCase());
            command.innerHTML = "";
            textarea.value = "";
        }
        if (e.keyCode == 38 && git != 0) {
            git -= 1;
            textarea.value = commands[git];
            command.innerHTML = textarea.value;
        }
        if (e.keyCode == 40 && git != commands.length) {
            git += 1;
            if (commands[git] === undefined) {
                textarea.value = "";
            } else {
                textarea.value = commands[git];
            }
            command.innerHTML = textarea.value;
        }
    }
}





function newTab(link) {
    setTimeout(function () {
        // Get the current URL's origin and pathname
        const currentPath = window.location.pathname;
        const basePath = currentPath.substring(0, currentPath.lastIndexOf('/') + 1);
        const absoluteLink = window.location.origin + basePath + link;
        window.open(absoluteLink, "_blank");
    }, 500);
}

// Shut the terminal down. Used by both `exit` and `gui`.
// Embedded in the GUI overlay: ask the parent page to close it.
// Standalone tab: window.close() only works when the tab was opened by script,
// so if the browser refuses, fall back to the GUI instead of stranding them.
// Shut the terminal down immediately - no message, no wait.
// Used by Esc, which should feel like an instant dismissal.
function dismissTerminal() {
    if (window.parent !== window) {
        // targetOrigin "*" on purpose: over file:// (and any opaque origin) the
        // frame's origin is "null" and an origin-matched post is silently dropped.
        // The payload is just a close signal, so there is nothing to leak.
        window.parent.postMessage({ type: "close-terminal" }, "*");
        return;
    }

    // Standalone tab: window.close() only works when the tab was opened by
    // script, so fall back to the GUI if the browser refuses.
    window.close();
    setTimeout(function () {
        if (!window.closed) {
            window.location.href =
                window.location.protocol === "file:" ? "index.html" : "/";
        }
    }, 250);
}

// Print a sign-off, let it finish typing, then close. Used by `exit` and `gui`.
var LINE_DELAY = 80;                     // addLine's own scheduling delay
var TYPING_MS = 620;                     // the 0.5s typing animation in style.css, plus a beat

function closeTerminal(message) {
    addLine(message, "color2", LINE_DELAY);
    setTimeout(dismissTerminal, LINE_DELAY + TYPING_MS);
}

function addLine(text, style, time) {
    var t = "";
    for (let i = 0; i < text.length; i++) {
        if (text.charAt(i) == " " && text.charAt(i + 1) == " ") {
            t += "&nbsp;&nbsp;";
            i++;
        } else {
            t += text.charAt(i);
        }
    }
    setTimeout(function () {
        var next = document.createElement("p");
        next.innerHTML = t;
        next.className = style;

        before.parentNode.insertBefore(next, before);

        window.scrollTo(0, document.body.offsetHeight);
    }, time);
}

function loopLines(name, style, time) {
    name.forEach(function (item, index) {
        addLine(item, style, index * time);
    });
}




// Function to get a random whoami paragraph
function getRandomParagraph(whoamiList) {
    const randomIndex = Math.floor(Math.random() * whoamiList.length);
    return whoamiList[randomIndex];
  }
  

  
  



function commander(cmd) {
    const parts = cmd.toLowerCase().split(' ');
    
    switch (parts[0]) {
        case "help":
            loopLines(help, "color2 margin", 80);
            break;
        case "whoareyou":
            loopLines(whoareyou, "color2 margin", 80);
            break;
        case "whoami":
            var randomwhoami = getRandomParagraph(whoami);
            loopLines([randomwhoami], "color2 margin", 80);
            break;
        case "social":
            loopLines(social, "color2 margin", 80);
            break;
        case "email":
            addLine("Opening Email...", "color2", 80);
            newTab(email)
            break;
        case "welcome":
            loopLines(welcome, "", 80);
            break;
        case "gui":
            closeTerminal("Closing terminal, back to the GUI...");
            break;
        case "history":
            addLine("<br>", "", 0);
            loopLines(commands, "color2", 80);
            addLine("<br>", "command", 80 * commands.length + 50);
            break;
        case "projects":
            loopLines(projects, "color2 margin", 80);
            break;
        case "skills":
            loopLines(skills, "color2 margin", 80);
            break;
        case "experience":
            loopLines(experience, "color2 margin", 80);
            break;
        case "certifications":
            loopLines(certifications, "color2 margin", 80);
            break;
        case "offclock":
        case "interests":
            loopLines(offclock, "color2 margin", 80);
            break;
        case "clear":
            setTimeout(function () {
                terminal.innerHTML = '<a id="before"></a>';
                before = document.getElementById("before");
            }, 1);
            break;
        case "reload":
            addLine("Reloading...", 80);
            location.reload();
            break;
        // exit and gui both do exactly what the ✕ button and Esc do
        case "exit":
            closeTerminal("Closing terminal...");
            break;
        // socials
        case "instagram":
            addLine("Opening Instagram...", "color2", 0);
            newTab(instagram);
            break;
        case "facebook":
            addLine("Opening Facebook...", "color2", 0);
            newTab(facebook);
            break;
        case "github":
            addLine("Opening GitHub...", "color2", 0);
            newTab(github);
            break;
        case "linkedin":
            addLine("Opening LinkedIn...", "color2", 0);
            newTab(linkedin);
            break;
        case "stackoverflow":
            addLine("Opening Stack OverFlow...", "color2", 0);
            newTab(stackoverflow);
            break;
        case "codepen":
            addLine("Opening Codepen...", "color2", 0);
            newTab(codepen);
            break;
        case "view":
            addLine("Opening resume in new tab...", "color2", 80);
            const viewResumeLink = "Ojha.pdf";
            window.open(viewResumeLink, '_blank');
            break;
        case "download":
            addLine("Initiating resume download...", "color2", 80);
            const currentPath = window.location.pathname;
            const basePath = currentPath.substring(0, currentPath.lastIndexOf('/') + 1);
            const resumeLink = window.location.origin + basePath + "Ojha.pdf";
            
            // Use fetch to get the file and force download
            fetch(resumeLink)
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                    return response.blob();
                })
                .then(blob => {
                    const url = window.URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.href = url;
                    link.setAttribute('download', 'Atish_Ojha_Resume.pdf');
                    link.style.display = 'none';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    window.URL.revokeObjectURL(url);
                    addLine("Resume download started successfully!", "color2", 80);
                })
                .catch(error => {
                    console.error('Error:', error);
                    addLine("Error downloading resume. Please try the fallback link below.", "error", 80);
                    const clickHere = window.open(resumeLink, '_blank');
                    addLine(`<a href="${clickHere}" download>Click here to download resume</a>`, "color2", 80);
                });
            break;
        default:
            addLine("<span class=\"inherit\"><span class=\"command\">" + cmd + "</span>: command not found. For a list of commands, type <span class=\"command\">'help'</span>.</span>", "error", 100);
            break;
    }
}










function $(elid) {
    return document.getElementById(elid);
}

var cursor;
window.onload = init;

function init() {
    cursor = $("cursor");
    cursor.style.left = "0px";
}

function nl2br(txt) {
    return txt.replace(/\n/g, '');
}

function typeIt(from, e) {
    e = e || window.event;
    var w = $("typer");
    var tw = from.value;
    if (!pw) {
        w.innerHTML = nl2br(tw);
    }
}

function moveIt(count, e) {
    e = e || window.event;
    var keycode = e.keyCode || e.which;
    if (keycode == 37 && parseInt(cursor.style.left) >= (0 - ((count - 1) * 10))) {
        cursor.style.left = parseInt(cursor.style.left) - 10 + "px";
    } else if (keycode == 39 && (parseInt(cursor.style.left) + 10) <= 0) {
        cursor.style.left = parseInt(cursor.style.left) + 10 + "px";
    }
}

function alert(txt) {
    console.log(txt);
}
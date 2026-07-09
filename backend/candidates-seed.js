const initialSeedCandidates = [
  {
    "id": "E01",
    "name": "Aarav Mehta",
    "email": "aarav.mehta@gmail.com",
    "phone": "+91 98765 43210",
    "location": "Delhi, India",
    "education": "B.Tech, Computer Science, IIT Delhi (2022)",
    "experience": "5 years",
    "role": "Senior Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Java",
      "Spring Boot",
      "Microservices",
      "Docker",
      "Kubernetes",
      "AWS",
      "MongoDB",
      "PostgreSQL"
    ],
    "projects": [
      "Enterprise HRMS Platform",
      "Cloud-Based Payroll System"
    ],
    "certifications": [
      "AWS Certified Developer Associate",
      "Oracle Java Professional"
    ],
    "achievements": [
      "Led migration to microservices",
      "Reduced API response time by 40%",
      "Employee Excellence Award (2025)"
    ],
    "score": 98,
    "status": "Technical Interview",
    "match": "High",
    "avatarInitials": "AM",
    "summary": "Lead Developer specializing in backend engineering, database optimizations, and microservices architecture. Experienced in scaling AWS and containerized environments.",
    "atsScore": 98,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Checks every required and preferred tech stack box, possesses elite academics, and demonstrates measurable optimization achievements.",
    "strengths": "5 years experience exceeds the 3-year minimum requirement. Exceptional stack match including all preferred infrastructure skills (Docker, Kubernetes, AWS, Microservices). Proven impact reducing API response times by 40%.",
    "weaknesses": "Heavily anchored to the Java/Spring ecosystem; less exposure to secondary languages mentioned (Go/TypeScript).",
    "missingSkills": "None from the required checklist."
  },
  {
    "id": "E02",
    "name": "Priya Nair",
    "email": "priya.nair@iit.edu",
    "phone": "+91 98111 22233",
    "location": "Chennai, India",
    "education": "M.Tech, Artificial Intelligence, IIT Madras",
    "experience": "6 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "Python",
      "TensorFlow",
      "PyTorch",
      "NLP",
      "LLMs",
      "FastAPI",
      "Azure AI"
    ],
    "projects": [
      "AI Resume Parser",
      "Recruitment Chatbot"
    ],
    "certifications": [
      "Microsoft Azure AI Engineer Associate"
    ],
    "achievements": [
      "Improved resume classification accuracy to 96%",
      "Published two AI research papers"
    ],
    "score": 96,
    "status": "Technical Assessment",
    "match": "High",
    "avatarInitials": "PN",
    "summary": "Artificial Intelligence Specialist with 6 years of expertise in NLP, Large Language Models (LLMs), and framework architectures. Published researcher in deep learning.",
    "atsScore": 96,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Priya Nair is a stellar candidate for AI/ML engineering roles. She has 6 years of dedicated AI experience and a specialized M.Tech from IIT Madras.",
    "strengths": "Improved resume classification accuracy to 96%, Published two AI research papers. Expert in Python, TensorFlow, PyTorch, and NLP.",
    "weaknesses": "Relies heavily on Python stack; less backend framework exposure besides FastAPI.",
    "missingSkills": "Distributed scaling (Spark/Ray)."
  },
  {
    "id": "E03",
    "name": "Rohan Kapoor",
    "email": "rohan.k@kapoortech.com",
    "phone": "+91 97112 33445",
    "location": "Bangalore, India",
    "education": "B.E., Information Technology, BITS Pilani",
    "experience": "7 years",
    "role": "DevOps Engineer",
    "job": "Software Engineer",
    "skills": [
      "Kubernetes",
      "Docker",
      "Jenkins",
      "Terraform",
      "AWS",
      "Linux",
      "Prometheus"
    ],
    "projects": [
      "CI/CD Automation Platform",
      "Kubernetes Cluster Deployment"
    ],
    "certifications": [
      "AWS Solutions Architect Associate",
      "Certified Kubernetes Administrator (CKA)"
    ],
    "achievements": [
      "Reduced deployment time by 70%"
    ],
    "score": 94,
    "status": "Hiring Manager Review",
    "match": "High",
    "avatarInitials": "RK",
    "summary": "Cloud Infrastructure and Site Reliability Specialist with 7 years implementing automated configuration pipelines, Kubernetes clusters, and monitoring networks.",
    "atsScore": 94,
    "recommendation": "Proceed (DevOps Specialist)",
    "recommendationReasoning": "Premium background in orchestration and infrastructure automation. Cut deployment times by 70%.",
    "strengths": "Premium background in orchestration and infrastructure automation. Cut deployment times by 70%.",
    "weaknesses": "Highly specialized on DevOps.",
    "missingSkills": "Product development frameworks"
  },
  {
    "id": "E04",
    "name": "Sneha Verma",
    "email": "sneha.verma@analytics.org",
    "phone": "+91 99990 08877",
    "location": "Mumbai, India",
    "education": "M.Sc. Data Science",
    "experience": "5 years",
    "role": "Data Scientist",
    "job": "AI Engineer",
    "skills": [
      "Python",
      "SQL",
      "Machine Learning",
      "Power BI",
      "Tableau",
      "Scikit-learn"
    ],
    "projects": [
      "Employee Attrition Prediction",
      "Hiring Analytics Dashboard"
    ],
    "certifications": [
      "Google Professional Data Analytics"
    ],
    "achievements": [
      "Increased hiring prediction accuracy by 22%"
    ],
    "score": 88,
    "status": "Applied",
    "match": "High",
    "avatarInitials": "SV",
    "summary": "Data Scientist with 5 years analyzing workforce dynamics, training statistical machine learning pipelines, and deploying interactive Business Intelligence reports.",
    "atsScore": 88,
    "recommendation": "Proceed (Level Calibration Required)",
    "recommendationReasoning": "Excellent technical capability, though her 5 years of Data Science experience makes her highly overqualified for basic data analysis parameters.",
    "strengths": "Possesses an advanced Data Science degree, handles all data visualization preferences (Power BI & Tableau), and satisfies Python and ML preferred requirements.",
    "weaknesses": "Overqualified for an Entry-to-Mid Level Data Analyst role; works primarily at a Data Scientist level.",
    "missingSkills": "Cloud Data Warehouses (Snowflake/BigQuery)"
  },
  {
    "id": "E05",
    "name": "Vikram Singh",
    "email": "vikram.singh@azureexpert.in",
    "phone": "+91 96555 44332",
    "location": "Gurugram, India",
    "education": "B.Tech Computer Engineering",
    "experience": "8 years",
    "role": "Solution Architect",
    "job": "Software Engineer",
    "skills": [
      "Java",
      "Spring Boot",
      "Kafka",
      "MongoDB",
      "Azure",
      "Microservices"
    ],
    "projects": [
      "Banking Platform",
      "Recruitment Portal"
    ],
    "certifications": [
      "Azure Solutions Architect Expert"
    ],
    "achievements": [
      "Designed systems supporting over 5 million users"
    ],
    "score": 90,
    "status": "Offer Stage",
    "match": "High",
    "avatarInitials": "VS",
    "summary": "Enterprise Software Architect with 8 years of experience designing highly concurrent banking and transaction systems. Expert in Azure Cloud integrations.",
    "atsScore": 90,
    "recommendation": "Proceed (Level Calibration Required)",
    "recommendationReasoning": "Technically stellar, though leveling alignment needs verification during screen.",
    "strengths": "Highly experienced (8 years) with deep enterprise architectural skills. Strong fit for Kafka and Microservices requirements. Designed systems handling 5M+ users.",
    "weaknesses": "Potentially overqualified for a Mid-Level L2 role; might expect an L3/Senior title.",
    "missingSkills": "Docker and Kubernetes are not explicitly highlighted."
  },
  {
    "id": "E06",
    "name": "Ananya Sharma",
    "email": "ananya.sharma@gmail.com",
    "phone": "+91 98888 77766",
    "location": "Noida, India",
    "education": "B.Tech Information Technology",
    "experience": "5 years",
    "role": "Full Stack Developer",
    "job": "Software Engineer",
    "skills": [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "TypeScript"
    ],
    "projects": [
      "HR Portal",
      "Employee Self-Service Application"
    ],
    "certifications": [
      "Meta Front-End Developer"
    ],
    "achievements": [
      "Reduced UI load time by 45%"
    ],
    "score": 85,
    "status": "Technical Interview",
    "match": "High",
    "avatarInitials": "AS",
    "summary": "Full Stack Engineer focusing on interactive web clients, Node.js REST services, and database schemas. Certified Meta Frontend Developer.",
    "atsScore": 85,
    "recommendation": "Proceed to Interview",
    "recommendationReasoning": "Meets core software engineering requirements with robust full-stack experience, fulfilling the modern JS ecosystem need.",
    "strengths": "Perfectly covers the TypeScript requirement with strong 5-year full-stack capabilities. Cut UI load times by 45%.",
    "weaknesses": "Missing cloud infrastructure preferences (AWS/Azure) and containerization tools.",
    "missingSkills": "CI/CD frameworks, Docker, Kubernetes."
  },
  {
    "id": "E07",
    "name": "Karan Joshi",
    "email": "karan.joshi@pmp.net",
    "phone": "+91 91234 56789",
    "location": "Pune, India",
    "education": "M.Tech Software Engineering",
    "experience": "9 years",
    "role": "Engineering Manager",
    "job": "Product Manager",
    "skills": [
      "Java",
      "Python",
      "System Design",
      "AWS",
      "Leadership"
    ],
    "projects": [
      "Enterprise ATS",
      "Financial Platform"
    ],
    "certifications": [
      "PMP",
      "AWS Certified Solutions Architect Professional"
    ],
    "achievements": [
      "Managed 20-member engineering team"
    ],
    "score": 92,
    "status": "Hiring Manager Review",
    "match": "High",
    "avatarInitials": "KJ",
    "summary": "Engineering Manager and Architect with 9 years directing agile cross-functional groups. Strong leadership background combined with AWS Pro credentials.",
    "atsScore": 92,
    "recommendation": "Hold for leadership openings",
    "recommendationReasoning": "Broad technical capabilities combined with active management of 20-member teams.",
    "strengths": "Broad technical capabilities combined with active management of 20-member teams.",
    "weaknesses": "Too senior for the standalone Mid-Level Software Engineer or Business Analyst roles.",
    "missingSkills": "Hands-on individual contributor tasks"
  },
  {
    "id": "E08",
    "name": "Neha Iyer",
    "email": "neha.iyer@secops.co.in",
    "phone": "+91 94444 55566",
    "location": "Hyderabad, India",
    "education": "B.Tech Computer Science",
    "experience": "6 years",
    "role": "Cybersecurity Engineer",
    "job": "Software Engineer",
    "skills": [
      "IAM",
      "OAuth2",
      "JWT",
      "SIEM",
      "Cloud Security",
      "Python"
    ],
    "projects": [
      "Identity Management Platform"
    ],
    "certifications": [
      "CISSP",
      "CEH (Certified Ethical Hacker)"
    ],
    "achievements": [
      "Reduced security incidents by 60%"
    ],
    "score": 91,
    "status": "Screening",
    "match": "High",
    "avatarInitials": "NI",
    "summary": "Security Operations Engineer with 6 years experience audit compliance, designing identity federation schemes, and automating incident logs.",
    "atsScore": 91,
    "recommendation": "Proceed for Security Software position",
    "recommendationReasoning": "Expert in identity management, tokenization, and auth principles. Reduced security incidents by 60%.",
    "strengths": "Expert in identity management, tokenization, and auth principles. Reduced security incidents by 60%.",
    "weaknesses": "Narrow focus on security.",
    "missingSkills": "General full stack developer frameworks"
  },
  {
    "id": "E09",
    "name": "Aditya Rao",
    "email": "aditya.rao@backend.io",
    "phone": "+91 95555 66677",
    "location": "Kochi, India",
    "education": "MCA",
    "experience": "5 years",
    "role": "Backend Engineer",
    "job": "Software Engineer",
    "skills": [
      "Java",
      "Spring Boot",
      "Redis",
      "Kafka",
      "PostgreSQL"
    ],
    "projects": [
      "Logistics Platform",
      "Recruitment API Gateway"
    ],
    "certifications": [
      "Oracle Java SE Professional"
    ],
    "achievements": [
      "Built APIs processing 2M requests/day"
    ],
    "score": 86,
    "status": "Technical Assessment",
    "match": "High",
    "avatarInitials": "AR",
    "summary": "Backend Engineer specializing in highly scalable database applications, distributed caching layers, and high-volume message queues.",
    "atsScore": 86,
    "recommendation": "Proceed to Interview",
    "recommendationReasoning": "Solid backend specialist whose core coding and high-traffic API scaling align precisely with L2 backend needs.",
    "strengths": "Hits core Java, API design, relational databases, and Kafka preferences. Built APIs handling 2M requests daily.",
    "weaknesses": "Lacks explicit containerization (Docker/Kubernetes) or cloud platforms on the profile.",
    "missingSkills": "Cloud (AWS/Azure/GCP), Docker, Kubernetes."
  },
  {
    "id": "E10",
    "name": "Meera Kulkarni",
    "email": "meera.kulkarni@mltech.org",
    "phone": "+91 93333 44455",
    "location": "Bangalore, India",
    "education": "B.Tech Computer Science",
    "experience": "7 years",
    "role": "Machine Learning Engineer",
    "job": "AI Engineer",
    "skills": [
      "Python",
      "NLP",
      "LLMs",
      "TensorFlow",
      "AWS SageMaker"
    ],
    "projects": [
      "AI Interview Assistant",
      "Candidate Ranking Engine"
    ],
    "certifications": [
      "TensorFlow Developer Certificate"
    ],
    "achievements": [
      "Improved candidate ranking precision by 30%"
    ],
    "score": 96,
    "status": "Offer Stage",
    "match": "High",
    "avatarInitials": "MK",
    "summary": "Machine Learning Engineer with 7 years modeling complex semantic text parsers and deploying automated neural models on AWS SageMaker pipelines.",
    "atsScore": 96,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Top-tier candidate matching core components, preferred LLM elements, and the target cloud environment (SageMaker).",
    "strengths": "7 years of engineering experience far exceeds the 3-year requirement. Perfect stack matching (Python, TensorFlow, LLMs, NLP) combined with the requested AWS SageMaker cloud platform. Boosted ranking precision by 30%.",
    "weaknesses": "Vector DBs and distributed computing frameworks (Spark/Ray) are missing from the resume text.",
    "missingSkills": "Vector databases (RAG), Spark/Ray."
  },
  {
    "id": "A01",
    "name": "Rahul Sharma",
    "email": "rahul.sharma@mail.com",
    "phone": "+91 98222 33344",
    "location": "Delhi, India",
    "education": "B.Tech Computer Science",
    "experience": "3 years",
    "role": "Software Developer",
    "job": "Software Engineer",
    "skills": [
      "Java",
      "SQL",
      "HTML",
      "CSS"
    ],
    "projects": [
      "Student Management System"
    ],
    "certifications": [
      "Java Fundamentals"
    ],
    "achievements": [
      "Employee of the Month"
    ],
    "score": 70,
    "status": "Technical Interview",
    "match": "Medium",
    "avatarInitials": "RS",
    "summary": "Software Developer with 3 years of experience writing SQL scripts and building desktop/web Java configurations.",
    "atsScore": 70,
    "recommendation": "Hold/Screen if Excellent tier is exhausted",
    "recommendationReasoning": "Meets bare minimums but lacks any preferred stack qualifications to stand out.",
    "strengths": "Hits the exact baseline experience floor (3 years) and covers Java/SQL required skills.",
    "weaknesses": "Minimal depth shown in modern infrastructure, API design, or distributed systems.",
    "missingSkills": "RESTful APIs, Git, Cloud platforms, Docker/Kubernetes."
  },
  {
    "id": "A02",
    "name": "Pooja Gupta",
    "email": "pooja.gupta@webdev.co",
    "phone": "+91 97333 44455",
    "location": "Jaipur, India",
    "education": "BCA",
    "experience": "2 years",
    "role": "Web Developer",
    "job": "Software Engineer",
    "skills": [
      "HTML",
      "CSS",
      "JavaScript",
      "React"
    ],
    "projects": [
      "E-Commerce Website"
    ],
    "certifications": [
      "React Basics"
    ],
    "achievements": [
      "Successfully delivered client website"
    ],
    "score": 68,
    "status": "Screening",
    "match": "Medium",
    "avatarInitials": "PG",
    "summary": "Frontend Web Developer with 2 years of styling responsive web grids and coding interactive components using React.",
    "atsScore": 68,
    "recommendation": "Hold",
    "recommendationReasoning": "Under-tenured for the 3+ years requirement and lacks the required backend or database proficiency.",
    "strengths": "Familiarity with frontend frameworks.",
    "weaknesses": "Under-tenured for the 3+ years requirement and lacks the required backend or database proficiency.",
    "missingSkills": "Backend frameworks, Database management"
  },
  {
    "id": "A03",
    "name": "Sandeep Kumar",
    "email": "sandeep.k@django.org",
    "phone": "+91 95444 55566",
    "location": "Patna, India",
    "education": "MCA",
    "experience": "4 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Python",
      "Django",
      "SQL"
    ],
    "projects": [
      "Inventory Management System"
    ],
    "certifications": [
      "Python Programming"
    ],
    "achievements": [
      "Improved report generation speed"
    ],
    "score": 72,
    "status": "Applied",
    "match": "Medium",
    "avatarInitials": "SK",
    "summary": "Backend Developer with 4 years writing Django database models, optimizing basic query transactions, and coding API views.",
    "atsScore": 72,
    "recommendation": "Hold",
    "recommendationReasoning": "Capable base developer but thin on modern distributed system preferences.",
    "strengths": "4 years of experience satisfies the tenure requirement. Covers Python and SQL fundamentals.",
    "weaknesses": "Profile does not reflect API structures or CI/CD pipelines.",
    "missingSkills": "RESTful APIs, Git, Cloud computing, Docker."
  },
  {
    "id": "A04",
    "name": "Nisha Patel",
    "email": "nisha.patel@qaorg.net",
    "phone": "+91 93555 66677",
    "location": "Ahmedabad, India",
    "education": "B.Tech IT",
    "experience": "3 years",
    "role": "QA Engineer",
    "job": "Software Engineer",
    "skills": [
      "Selenium",
      "Java",
      "Manual Testing"
    ],
    "projects": [
      "Test Automation Framework"
    ],
    "certifications": [
      "ISTQB Foundation"
    ],
    "achievements": [
      "Increased automation coverage"
    ],
    "score": 70,
    "status": "Technical Assessment",
    "match": "Medium",
    "avatarInitials": "NP",
    "summary": "Quality Assurance Tester with 3 years of expertise scripting functional end-to-end Selenium suites and documenting bug reports.",
    "atsScore": 70,
    "recommendation": "Hold",
    "recommendationReasoning": "Fits automation testing but lacks deep development/design requirements for the main Software Engineer role.",
    "strengths": "Fits automation testing with Selenium.",
    "weaknesses": "Lacks deep development/design requirements for the main Software Engineer role.",
    "missingSkills": "REST API design, backend servers"
  },
  {
    "id": "A05",
    "name": "Arjun Malhotra",
    "email": "arjun.malhotra@nodedev.in",
    "phone": "+91 92666 77788",
    "location": "Ludhiana, India",
    "education": "B.E. Computer Engineering",
    "experience": "3 years",
    "role": "Backend Developer",
    "job": "Software Engineer",
    "skills": [
      "Node.js",
      "Express",
      "MongoDB"
    ],
    "projects": [
      "Food Delivery API"
    ],
    "certifications": [
      "Node.js Essentials"
    ],
    "achievements": [
      "Built REST APIs for production"
    ],
    "score": 75,
    "status": "Applied",
    "match": "Medium",
    "avatarInitials": "AM",
    "summary": "Backend Engineer focusing on JavaScript server logic, RESTful API design, and document store data designs.",
    "atsScore": 75,
    "recommendation": "Proceed to Phone Screen",
    "recommendationReasoning": "The explicit REST API experience makes him an option if backend JS engineers are needed.",
    "strengths": "Meets 3-year minimum; explicit background in building RESTful APIs using databases (MongoDB).",
    "weaknesses": "Profile lacks cloud or deployment details.",
    "missingSkills": "Version control (Git), Cloud (AWS/Azure), Docker/Kubernetes."
  },
  {
    "id": "A06",
    "name": "Kavya Menon",
    "email": "kavya.menon@dataanalyst.co",
    "phone": "+91 91777 88899",
    "location": "Kochi, India",
    "education": "B.Sc. Information Technology",
    "experience": "2 years",
    "role": "Data Analyst",
    "job": "AI Engineer",
    "skills": [
      "Excel",
      "SQL",
      "Power BI"
    ],
    "projects": [
      "Sales Dashboard"
    ],
    "certifications": [
      "Power BI Fundamentals"
    ],
    "achievements": [
      "Improved reporting accuracy"
    ],
    "score": 82,
    "status": "Screening",
    "match": "Medium",
    "avatarInitials": "KM",
    "summary": "Data Analyst focusing on corporate dashboard visualization, cleaning tabular sheets, and SQL relational table querying.",
    "atsScore": 82,
    "recommendation": "Proceed to Interview",
    "recommendationReasoning": "A balanced target fit for an entry-to-mid level slot, fulfilling the absolute necessities cleanly.",
    "strengths": "Perfectly situated within the 1-3 years experience target. Hits all mandatory foundational elements: Excel, SQL, and Power BI.",
    "weaknesses": "Lacks any preferred scripting tools or advanced pipeline features.",
    "missingSkills": "Python/R, Cloud Data Warehouses, ETL pipelines."
  },
  {
    "id": "A07",
    "name": "Deepak Verma",
    "email": "deepak.verma@devops.co.in",
    "phone": "+91 96111 44556",
    "location": "Dehradun, India",
    "education": "B.Tech",
    "experience": "4 years",
    "role": "DevOps Engineer",
    "job": "Software Engineer",
    "skills": [
      "Docker",
      "Jenkins",
      "Linux"
    ],
    "projects": [
      "CI/CD Pipeline"
    ],
    "certifications": [
      "Docker Associate"
    ],
    "achievements": [
      "Automated deployment tasks"
    ],
    "score": 73,
    "status": "Hiring Manager Review",
    "match": "Medium",
    "avatarInitials": "DV",
    "summary": "DevOps Engineer with 4 years managing automated build script servers, Linux sysadmin work, and container packaging.",
    "atsScore": 73,
    "recommendation": "Proceed for Internal DevOps Support",
    "recommendationReasoning": "Proceed for internal engineering pipeline automation support.",
    "strengths": "Valid automation support credentials.",
    "weaknesses": "Lacks cloud provisioning or complex architecture scale.",
    "missingSkills": "Terraform, AWS cloud architecture"
  },
  {
    "id": "A08",
    "name": "Ritika Sharma",
    "email": "ritika.sharma@mca.edu",
    "phone": "+91 98555 66633",
    "location": "Bhopal, India",
    "education": "MCA",
    "experience": "3 years",
    "role": "Full Stack Developer",
    "job": "Software Engineer",
    "skills": [
      "Angular",
      "Java",
      "MySQL"
    ],
    "projects": [
      "Library Management System"
    ],
    "certifications": [
      "Angular Essentials"
    ],
    "achievements": [
      "Delivered project before deadline"
    ],
    "score": 71,
    "status": "Technical Interview",
    "match": "Medium",
    "avatarInitials": "RS",
    "summary": "Web Developer with 3 years building component structures in Angular and writing MySQL queries for backend services.",
    "atsScore": 71,
    "recommendation": "Hold",
    "recommendationReasoning": "Meets basic requirements but gets out-competed by candidates with stronger modern stack preferences.",
    "strengths": "Baseline 3 years experience; valid foundational pairing of Java and relational databases (MySQL).",
    "weaknesses": "Lacks advanced microservice or modern infrastructure exposure.",
    "missingSkills": "RESTful APIs, Git, Cloud systems, Docker."
  },
  {
    "id": "A09",
    "name": "Mohit Bansal",
    "email": "mohit.bansal@dotnet.org",
    "phone": "+91 94111 22299",
    "location": "Chandigarh, India",
    "education": "B.Tech",
    "experience": "2 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "C#",
      ".NET",
      "SQL Server"
    ],
    "projects": [
      "HR Leave Management System"
    ],
    "certifications": [
      "Microsoft .NET Fundamentals"
    ],
    "achievements": [
      "Reduced application defects"
    ],
    "score": 58,
    "status": "Screening",
    "match": "Medium",
    "avatarInitials": "MB",
    "summary": "Software Engineer focusing on corporate desktop systems and server solutions in Microsoft .NET environment.",
    "atsScore": 58,
    "recommendation": "Reject",
    "recommendationReasoning": "Does not meet minimum experience tenure or core target programming languages requested.",
    "strengths": "Strong database application foundation.",
    "weaknesses": "Lacks required 3 years of experience; core stack (C#/.NET) does not align natively with stated target languages (Java/Python/Go/TS).",
    "missingSkills": "Java/Python programming, RESTful APIs, Cloud, DevOps toolsets."
  },
  {
    "id": "A10",
    "name": "Simran Kaur",
    "email": "simran.kaur@uidev.in",
    "phone": "+91 93222 33388",
    "location": "Amritsar, India",
    "education": "BCA",
    "experience": "3 years",
    "role": "UI Developer",
    "job": "Software Engineer",
    "skills": [
      "HTML",
      "CSS",
      "Bootstrap",
      "JavaScript"
    ],
    "projects": [
      "Corporate Website"
    ],
    "certifications": [
      "Responsive Web Design"
    ],
    "achievements": [
      "Improved website accessibility"
    ],
    "score": 65,
    "status": "Applied",
    "match": "Medium",
    "avatarInitials": "SK",
    "summary": "UI Developer focusing on semantic HTML styling layouts, standard CSS templates, and responsive viewport sizing.",
    "atsScore": 65,
    "recommendation": "Hold",
    "recommendationReasoning": "Lacks programming depth in requested backend languages or cloud systems.",
    "strengths": "Baseline UI design skills.",
    "weaknesses": "Lacks programming depth in requested backend languages or cloud systems.",
    "missingSkills": "Java/Python, Databases, Docker"
  },
  {
    "id": "W01",
    "name": "Aman Yadav",
    "email": "aman.yadav@gmail.com",
    "phone": "+91 99111 00011",
    "location": "Delhi, India",
    "education": "BCA",
    "experience": "Fresher",
    "role": "Fresher / Intern",
    "job": "Software Engineer",
    "skills": [
      "MS Office",
      "HTML"
    ],
    "projects": [
      "Personal Portfolio Website"
    ],
    "certifications": [
      "None"
    ],
    "achievements": [
      "College Participation Certificate"
    ],
    "score": 25,
    "status": "Applied",
    "match": "Low",
    "avatarInitials": "AY",
    "summary": "Recent Computer Applications graduate seeking entry-level training opportunities in basic web page layout editing.",
    "atsScore": 25,
    "recommendation": "Reject",
    "recommendationReasoning": "Candidates in this classification lack the required domain experience, production system capabilities, and programming proficiencies outlined across all target job descriptions.",
    "strengths": "Basic desktop support or manual tasks skills.",
    "weaknesses": "Lacks required domain experience, production system capabilities, and programming proficiencies.",
    "missingSkills": "Programming languages, Databases, REST APIs, Git, Cloud Systems"
  },
  {
    "id": "W02",
    "name": "Ravi Chauhan",
    "email": "ravi.chauhan@support.net",
    "phone": "+91 98555 44433",
    "location": "Lucknow, India",
    "education": "Diploma in Computer Engineering",
    "experience": "1 year",
    "role": "Support Executive",
    "job": "Software Engineer",
    "skills": [
      "Windows",
      "Basic Networking"
    ],
    "projects": [
      "Helpdesk Ticket Tracker"
    ],
    "certifications": [
      "None"
    ],
    "achievements": [
      "None"
    ],
    "score": 25,
    "status": "Screening",
    "match": "Low",
    "avatarInitials": "RC",
    "summary": "Technical support worker with 1 year of experience resolving OS setup queries and routing network connections.",
    "atsScore": 25,
    "recommendation": "Reject",
    "recommendationReasoning": "Candidates in this classification lack the required domain experience, production system capabilities, and programming proficiencies outlined across all target job descriptions.",
    "strengths": "Basic desktop support or manual tasks skills.",
    "weaknesses": "Lacks required domain experience, production system capabilities, and programming proficiencies.",
    "missingSkills": "Programming languages, Databases, REST APIs, Git, Cloud Systems"
  },
  {
    "id": "W03",
    "name": "Jyoti Singh",
    "email": "jyoti.singh@gmail.com",
    "phone": "+91 97666 55544",
    "location": "Varanasi, India",
    "education": "B.Sc.",
    "experience": "Fresher",
    "role": "Fresher / Intern",
    "job": "AI Engineer",
    "skills": [
      "C Programming",
      "Excel"
    ],
    "projects": [
      "Student Record System"
    ],
    "certifications": [
      "Basic Computer Course"
    ],
    "achievements": [
      "College Seminar Presenter"
    ],
    "score": 25,
    "status": "Applied",
    "match": "Low",
    "avatarInitials": "JS",
    "summary": "Science graduate with training in local C compiler scripts and office document management tools.",
    "atsScore": 25,
    "recommendation": "Reject",
    "recommendationReasoning": "Candidates in this classification lack the required domain experience, production system capabilities, and programming proficiencies outlined across all target job descriptions.",
    "strengths": "Basic desktop support or manual tasks skills.",
    "weaknesses": "Lacks required domain experience, production system capabilities, and programming proficiencies.",
    "missingSkills": "Programming languages, Databases, REST APIs, Git, Cloud Systems"
  },
  {
    "id": "W04",
    "name": "Manish Gupta",
    "email": "manish.g@dataentry.co",
    "phone": "+91 96777 66655",
    "location": "Ghaziabad, India",
    "education": "B.Com",
    "experience": "1 year",
    "role": "Data Entry Operator",
    "job": "AI Engineer",
    "skills": [
      "Excel",
      "Typing"
    ],
    "projects": [
      "Inventory Spreadsheet"
    ],
    "certifications": [
      "None"
    ],
    "achievements": [
      "None"
    ],
    "score": 25,
    "status": "Applied",
    "match": "Low",
    "avatarInitials": "MG",
    "summary": "Clerical worker with 1 year of experience typing operational records and maintaining office files.",
    "atsScore": 25,
    "recommendation": "Reject",
    "recommendationReasoning": "Candidates in this classification lack the required domain experience, production system capabilities, and programming proficiencies outlined across all target job descriptions.",
    "strengths": "Basic desktop support or manual tasks skills.",
    "weaknesses": "Lacks required domain experience, production system capabilities, and programming proficiencies.",
    "missingSkills": "Programming languages, Databases, REST APIs, Git, Cloud Systems"
  },
  {
    "id": "W05",
    "name": "Sonal Jain",
    "email": "sonal.jain@college.edu",
    "phone": "+91 95888 77766",
    "location": "Indore, India",
    "education": "BCA",
    "experience": "Fresher",
    "role": "Fresher / Intern",
    "job": "Software Engineer",
    "skills": [
      "Java Basics",
      "HTML"
    ],
    "projects": [
      "Calculator Application"
    ],
    "certifications": [
      "Java Basics"
    ],
    "achievements": [
      "None"
    ],
    "score": 25,
    "status": "Screening",
    "match": "Low",
    "avatarInitials": "SJ",
    "summary": "Recent graduate with training in fundamental object-oriented Java concepts and simple markup scripts.",
    "atsScore": 25,
    "recommendation": "Reject",
    "recommendationReasoning": "Candidates in this classification lack the required domain experience, production system capabilities, and programming proficiencies outlined across all target job descriptions.",
    "strengths": "Basic desktop support or manual tasks skills.",
    "weaknesses": "Lacks required domain experience, production system capabilities, and programming proficiencies.",
    "missingSkills": "Programming languages, Databases, REST APIs, Git, Cloud Systems"
  },
  {
    "id": "W06",
    "name": "Imran Khan",
    "email": "imran.k@techsupport.in",
    "phone": "+91 94999 88877",
    "location": "Kanpur, India",
    "education": "Diploma in IT",
    "experience": "1 year",
    "role": "Technical Support",
    "job": "Software Engineer",
    "skills": [
      "Hardware Troubleshooting",
      "Windows"
    ],
    "projects": [
      "Computer Lab Maintenance"
    ],
    "certifications": [
      "None"
    ],
    "achievements": [
      "None"
    ],
    "score": 25,
    "status": "Applied",
    "match": "Low",
    "avatarInitials": "IK",
    "summary": "IT Support technician with 1 year of experience maintaining lab hardware setups and troubleshooting OS configurations.",
    "atsScore": 25,
    "recommendation": "Reject",
    "recommendationReasoning": "Candidates in this classification lack the required domain experience, production system capabilities, and programming proficiencies outlined across all target job descriptions.",
    "strengths": "Basic desktop support or manual tasks skills.",
    "weaknesses": "Lacks required domain experience, production system capabilities, and programming proficiencies.",
    "missingSkills": "Programming languages, Databases, REST APIs, Git, Cloud Systems"
  },
  {
    "id": "W07",
    "name": "Pankaj Mishra",
    "email": "pankaj.mishra@gmail.com",
    "phone": "+91 93111 22233",
    "location": "Allahabad, India",
    "education": "B.Sc. Mathematics",
    "experience": "Fresher",
    "role": "Fresher / Intern",
    "job": "AI Engineer",
    "skills": [
      "C++",
      "MS Office"
    ],
    "projects": [
      "Library Database"
    ],
    "certifications": [
      "None"
    ],
    "achievements": [
      "College Sports Certificate"
    ],
    "score": 25,
    "status": "Applied",
    "match": "Low",
    "avatarInitials": "PM",
    "summary": "Mathematics graduate with basic knowledge of C++ and academic database logic concepts.",
    "atsScore": 25,
    "recommendation": "Reject",
    "recommendationReasoning": "Candidates in this classification lack the required domain experience, production system capabilities, and programming proficiencies outlined across all target job descriptions.",
    "strengths": "Basic desktop support or manual tasks skills.",
    "weaknesses": "Lacks required domain experience, production system capabilities, and programming proficiencies.",
    "missingSkills": "Programming languages, Databases, REST APIs, Git, Cloud Systems"
  },
  {
    "id": "W08",
    "name": "Aditi Roy",
    "email": "aditi.roy@events.org",
    "phone": "+91 92222 33344",
    "location": "Kolkata, India",
    "education": "B.A.",
    "experience": "Fresher",
    "role": "Fresher / Coordinator",
    "job": "Product Manager",
    "skills": [
      "Communication",
      "MS Office"
    ],
    "projects": [
      "Event Management Documentation"
    ],
    "certifications": [
      "Basic Excel"
    ],
    "achievements": [
      "Volunteer Coordinator"
    ],
    "score": 25,
    "status": "Screening",
    "match": "Low",
    "avatarInitials": "AR",
    "summary": "Arts graduate with experience coordinating campus events and drafting team spreadsheets.",
    "atsScore": 25,
    "recommendation": "Reject",
    "recommendationReasoning": "Candidates in this classification lack the required domain experience, production system capabilities, and programming proficiencies outlined across all target job descriptions.",
    "strengths": "Basic desktop support or manual tasks skills.",
    "weaknesses": "Lacks required domain experience, production system capabilities, and programming proficiencies.",
    "missingSkills": "Programming languages, Databases, REST APIs, Git, Cloud Systems"
  },
  {
    "id": "W09",
    "name": "Naveen Das",
    "email": "naveen.das@webdev.net",
    "phone": "+91 91333 44455",
    "location": "Ranchi, India",
    "education": "BCA",
    "experience": "1 year",
    "role": "Junior Web Developer",
    "job": "Software Engineer",
    "skills": [
      "HTML",
      "CSS"
    ],
    "projects": [
      "Static Business Website"
    ],
    "certifications": [
      "None"
    ],
    "achievements": [
      "None"
    ],
    "score": 25,
    "status": "Applied",
    "match": "Low",
    "avatarInitials": "ND",
    "summary": "Junior developer with 1 year of experience building static HTML/CSS web portals.",
    "atsScore": 25,
    "recommendation": "Reject",
    "recommendationReasoning": "Candidates in this classification lack the required domain experience, production system capabilities, and programming proficiencies outlined across all target job descriptions.",
    "strengths": "Basic desktop support or manual tasks skills.",
    "weaknesses": "Lacks required domain experience, production system capabilities, and programming proficiencies.",
    "missingSkills": "Programming languages, Databases, REST APIs, Git, Cloud Systems"
  },
  {
    "id": "W10",
    "name": "Harsh Agrawal",
    "email": "harsh.a@pythonbasics.org",
    "phone": "+91 99444 55566",
    "location": "Raipur, India",
    "education": "Diploma in Computer Applications",
    "experience": "Fresher",
    "role": "Fresher / Intern",
    "job": "AI Engineer",
    "skills": [
      "Basic Python",
      "MS Office"
    ],
    "projects": [
      "Expense Tracker"
    ],
    "certifications": [
      "Python Basics"
    ],
    "achievements": [
      "College Coding Competition Participant"
    ],
    "score": 25,
    "status": "Screening",
    "match": "Low",
    "avatarInitials": "HA",
    "summary": "Computer Applications student with training in basic Python variables and simple arithmetic scripts.",
    "atsScore": 25,
    "recommendation": "Reject",
    "recommendationReasoning": "Candidates in this classification lack the required domain experience, production system capabilities, and programming proficiencies outlined across all target job descriptions.",
    "strengths": "Basic desktop support or manual tasks skills.",
    "weaknesses": "Lacks required domain experience, production system capabilities, and programming proficiencies.",
    "missingSkills": "Programming languages, Databases, REST APIs, Git, Cloud Systems"
  },
  {
    "id": "C001",
    "name": "Vikram Bhat",
    "email": "vikram.bhat13@gmail.com",
    "phone": "+91 95410 20769",
    "location": "San Francisco, CA (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, IIT Delhi (2019)",
    "experience": "4 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "AWS",
      "TypeScript",
      "Kubernetes",
      "Spring Boot"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 29%"
    ],
    "score": 87,
    "status": "Offer Stage",
    "match": "High",
    "avatarInitials": "VB",
    "summary": "Motivated and results-driven professional with 4 years of experience specializing in Software Engineer implementations.",
    "atsScore": 87,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 4 years of experience, matching functional requirements. Strong skill stack in AWS, TypeScript, Kubernetes.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Java, Python"
  },
  {
    "id": "C002",
    "name": "Jack Wright",
    "email": "jack.wright92@gmail.com",
    "phone": "+91 99690 58523",
    "location": "New York, NY (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, NIT Trichy (2017)",
    "experience": "6 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Node.js",
      "AWS",
      "Go",
      "Java",
      "PostgreSQL",
      "CI/CD"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 24%"
    ],
    "score": 70,
    "status": "Applied",
    "match": "Medium",
    "avatarInitials": "JW",
    "summary": "Motivated and results-driven professional with 6 years of experience specializing in Software Engineer implementations.",
    "atsScore": 70,
    "recommendation": "Moderate Fit",
    "recommendationReasoning": "Solid resume matches baseline role experience requirements.",
    "strengths": "Possesses 6 years of experience, matching functional requirements. Strong skill stack in Node.js, AWS, Go.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Spring Boot, Python"
  },
  {
    "id": "C003",
    "name": "Siddharth Kulkarni",
    "email": "siddharth.kulkarni49@gmail.com",
    "phone": "+91 99612 87789",
    "location": "Mumbai, India",
    "education": "B.Tech/B.S. in Computer Science, MIT (2021)",
    "experience": "10 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Python",
      "Node.js",
      "Kubernetes",
      "Docker"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 16%"
    ],
    "score": 64,
    "status": "Technical Interview",
    "match": "Low",
    "avatarInitials": "SK",
    "summary": "Motivated and results-driven professional with 10 years of experience specializing in Software Engineer implementations.",
    "atsScore": 64,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 10 years of experience, matching functional requirements. Strong skill stack in Python, Node.js, Kubernetes.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Java, Spring Boot"
  },
  {
    "id": "C004",
    "name": "Ranbir Reddy",
    "email": "ranbir.reddy56@gmail.com",
    "phone": "+91 91779 61408",
    "location": "Delhi, India",
    "education": "B.Tech/B.S. in Computer Science, University of Oxford (2016)",
    "experience": "9 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "CI/CD",
      "Docker",
      "AWS",
      "React",
      "Node.js",
      "PostgreSQL",
      "Kubernetes"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 30%"
    ],
    "score": 92,
    "status": "Offer Stage",
    "match": "High",
    "avatarInitials": "RR",
    "summary": "Motivated and results-driven professional with 9 years of experience specializing in Software Engineer implementations.",
    "atsScore": 92,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Candidate exceeds baseline required skills and possesses premium academic background.",
    "strengths": "Possesses 9 years of experience, matching functional requirements. Strong skill stack in CI/CD, Docker, AWS.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Java, Spring Boot"
  },
  {
    "id": "C005",
    "name": "John Nair",
    "email": "john.nair37@gmail.com",
    "phone": "+91 99149 91973",
    "location": "Austin, TX",
    "education": "B.Tech/B.S. in Computer Science, BITS Pilani (2018)",
    "experience": "10 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Spring Boot",
      "Kubernetes",
      "Docker",
      "Java",
      "React",
      "Go",
      "Node.js",
      "Git"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 14%"
    ],
    "score": 66,
    "status": "Screening",
    "match": "Low",
    "avatarInitials": "JN",
    "summary": "Motivated and results-driven professional with 10 years of experience specializing in Software Engineer implementations.",
    "atsScore": 66,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 10 years of experience, matching functional requirements. Strong skill stack in Spring Boot, Kubernetes, Docker.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, TypeScript"
  },
  {
    "id": "C006",
    "name": "Sameer Clark",
    "email": "sameer.clark58@gmail.com",
    "phone": "+91 92772 28028",
    "location": "London, UK (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, IIT Bombay (2018)",
    "experience": "4 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Python",
      "Node.js",
      "Kubernetes",
      "TypeScript",
      "AWS"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 29%"
    ],
    "score": 60,
    "status": "Technical Interview",
    "match": "Low",
    "avatarInitials": "SC",
    "summary": "Motivated and results-driven professional with 4 years of experience specializing in Software Engineer implementations.",
    "atsScore": 60,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 4 years of experience, matching functional requirements. Strong skill stack in Python, Node.js, Kubernetes.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Java, Spring Boot"
  },
  {
    "id": "C007",
    "name": "David Walker",
    "email": "david.walker93@gmail.com",
    "phone": "+91 91140 15011",
    "location": "Pune, India",
    "education": "B.Tech/B.S. in Computer Science, MIT (2020)",
    "experience": "5 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Docker",
      "Kubernetes",
      "React",
      "Git",
      "AWS",
      "Python"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 10%"
    ],
    "score": 88,
    "status": "Applied",
    "match": "High",
    "avatarInitials": "DW",
    "summary": "Motivated and results-driven professional with 5 years of experience specializing in Software Engineer implementations.",
    "atsScore": 88,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 5 years of experience, matching functional requirements. Strong skill stack in Docker, Kubernetes, React.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Java, Spring Boot"
  },
  {
    "id": "C008",
    "name": "Olivia Nair",
    "email": "olivia.nair19@gmail.com",
    "phone": "+91 92014 22072",
    "location": "Austin, TX",
    "education": "B.Tech/B.S. in Computer Science, NIT Trichy (2020)",
    "experience": "6 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "React",
      "Python",
      "CI/CD",
      "AWS",
      "Java",
      "Git",
      "Kubernetes",
      "Docker"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 11%"
    ],
    "score": 80,
    "status": "Technical Assessment",
    "match": "Medium",
    "avatarInitials": "ON",
    "summary": "Motivated and results-driven professional with 6 years of experience specializing in Software Engineer implementations.",
    "atsScore": 80,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 6 years of experience, matching functional requirements. Strong skill stack in React, Python, CI/CD.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Spring Boot, Go"
  },
  {
    "id": "C009",
    "name": "Anjali Walker",
    "email": "anjali.walker48@gmail.com",
    "phone": "+91 91431 97344",
    "location": "San Francisco, CA (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, NIT Trichy (2022)",
    "experience": "6 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Node.js",
      "Git",
      "React",
      "Python",
      "Kubernetes",
      "AWS",
      "CI/CD",
      "PostgreSQL"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 24%"
    ],
    "score": 95,
    "status": "Applied",
    "match": "High",
    "avatarInitials": "AW",
    "summary": "Motivated and results-driven professional with 6 years of experience specializing in Software Engineer implementations.",
    "atsScore": 95,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Candidate exceeds baseline required skills and possesses premium academic background.",
    "strengths": "Possesses 6 years of experience, matching functional requirements. Strong skill stack in Node.js, Git, React.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Java, Spring Boot"
  },
  {
    "id": "C010",
    "name": "Karan Davis",
    "email": "karan.davis19@gmail.com",
    "phone": "+91 94540 79398",
    "location": "San Francisco, CA (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, Carnegie Mellon University (2020)",
    "experience": "7 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Java",
      "Spring Boot",
      "AWS",
      "Go"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 19%"
    ],
    "score": 72,
    "status": "Applied",
    "match": "Medium",
    "avatarInitials": "KD",
    "summary": "Motivated and results-driven professional with 7 years of experience specializing in Software Engineer implementations.",
    "atsScore": 72,
    "recommendation": "Moderate Fit",
    "recommendationReasoning": "Solid resume matches baseline role experience requirements.",
    "strengths": "Possesses 7 years of experience, matching functional requirements. Strong skill stack in Java, Spring Boot, AWS.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, TypeScript"
  },
  {
    "id": "C011",
    "name": "Kabir Doe",
    "email": "kabir.doe91@gmail.com",
    "phone": "+91 90624 64025",
    "location": "Bangalore, India",
    "education": "B.Tech/B.S. in Computer Science, MIT (2020)",
    "experience": "7 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Docker",
      "Go",
      "Java",
      "Node.js",
      "Spring Boot",
      "Git",
      "Python"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 29%"
    ],
    "score": 88,
    "status": "Offer Stage",
    "match": "High",
    "avatarInitials": "KD",
    "summary": "Motivated and results-driven professional with 7 years of experience specializing in Software Engineer implementations.",
    "atsScore": 88,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 7 years of experience, matching functional requirements. Strong skill stack in Docker, Go, Java.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "TypeScript, React"
  },
  {
    "id": "C012",
    "name": "Rohan Choudhury",
    "email": "rohan.choudhury47@gmail.com",
    "phone": "+91 96080 54299",
    "location": "Delhi, India",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2025)",
    "experience": "10 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Docker",
      "Go",
      "Git",
      "Kubernetes",
      "PostgreSQL",
      "Java",
      "Spring Boot",
      "Python"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 28%"
    ],
    "score": 86,
    "status": "Applied",
    "match": "High",
    "avatarInitials": "RC",
    "summary": "Motivated and results-driven professional with 10 years of experience specializing in Software Engineer implementations.",
    "atsScore": 86,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 10 years of experience, matching functional requirements. Strong skill stack in Docker, Go, Git.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "TypeScript, React"
  },
  {
    "id": "C013",
    "name": "Neha Kapoor",
    "email": "neha.kapoor50@gmail.com",
    "phone": "+91 91203 13363",
    "location": "Pune, India",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2021)",
    "experience": "10 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "AWS",
      "React",
      "Docker",
      "Go",
      "Git",
      "PostgreSQL",
      "Python"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 21%"
    ],
    "score": 64,
    "status": "Applied",
    "match": "Low",
    "avatarInitials": "NK",
    "summary": "Motivated and results-driven professional with 10 years of experience specializing in Software Engineer implementations.",
    "atsScore": 64,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 10 years of experience, matching functional requirements. Strong skill stack in AWS, React, Docker.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Java, Spring Boot"
  },
  {
    "id": "C014",
    "name": "Nikhil Joshi",
    "email": "nikhil.joshi32@gmail.com",
    "phone": "+91 96067 45271",
    "location": "Bangalore, India",
    "education": "B.Tech/B.S. in Computer Science, UC Berkeley (2025)",
    "experience": "6 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Node.js",
      "Python",
      "Spring Boot",
      "CI/CD",
      "Docker",
      "PostgreSQL",
      "Java"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 14%"
    ],
    "score": 90,
    "status": "Hiring Manager Review",
    "match": "High",
    "avatarInitials": "NJ",
    "summary": "Motivated and results-driven professional with 6 years of experience specializing in Software Engineer implementations.",
    "atsScore": 90,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Candidate exceeds baseline required skills and possesses premium academic background.",
    "strengths": "Possesses 6 years of experience, matching functional requirements. Strong skill stack in Node.js, Python, Spring Boot.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Go, TypeScript"
  },
  {
    "id": "C015",
    "name": "Grace Choudhury",
    "email": "grace.choudhury15@gmail.com",
    "phone": "+91 92538 22807",
    "location": "Chennai, India",
    "education": "B.Tech/B.S. in Computer Science, BITS Pilani (2025)",
    "experience": "2 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "TypeScript",
      "Go",
      "React",
      "Java",
      "Docker",
      "Python"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 13%"
    ],
    "score": 89,
    "status": "Hiring Manager Review",
    "match": "High",
    "avatarInitials": "GC",
    "summary": "Motivated and results-driven professional with 2 years of experience specializing in Software Engineer implementations.",
    "atsScore": 89,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 2 years of experience, matching functional requirements. Strong skill stack in TypeScript, Go, React.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Spring Boot, Node.js"
  },
  {
    "id": "C016",
    "name": "Dev Clark",
    "email": "dev.clark17@gmail.com",
    "phone": "+91 93014 18776",
    "location": "Delhi, India",
    "education": "B.Tech/B.S. in Computer Science, University of Oxford (2024)",
    "experience": "3 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "TypeScript",
      "Java",
      "AWS",
      "Python",
      "Node.js",
      "Kubernetes",
      "Spring Boot"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 14%"
    ],
    "score": 62,
    "status": "Applied",
    "match": "Low",
    "avatarInitials": "DC",
    "summary": "Motivated and results-driven professional with 3 years of experience specializing in Software Engineer implementations.",
    "atsScore": 62,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 3 years of experience, matching functional requirements. Strong skill stack in TypeScript, Java, AWS.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Go, React"
  },
  {
    "id": "C017",
    "name": "Sonia Gupta",
    "email": "sonia.gupta66@gmail.com",
    "phone": "+91 94985 43489",
    "location": "Austin, TX",
    "education": "B.Tech/B.S. in Computer Science, BITS Pilani (2022)",
    "experience": "8 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Java",
      "Kubernetes",
      "Docker",
      "AWS",
      "Spring Boot",
      "Go",
      "TypeScript",
      "Node.js"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 12%"
    ],
    "score": 93,
    "status": "Screening",
    "match": "High",
    "avatarInitials": "SG",
    "summary": "Motivated and results-driven professional with 8 years of experience specializing in Software Engineer implementations.",
    "atsScore": 93,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Candidate exceeds baseline required skills and possesses premium academic background.",
    "strengths": "Possesses 8 years of experience, matching functional requirements. Strong skill stack in Java, Kubernetes, Docker.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, React"
  },
  {
    "id": "C018",
    "name": "Karan Patel",
    "email": "karan.patel71@gmail.com",
    "phone": "+91 93734 40211",
    "location": "Mumbai, India",
    "education": "B.Tech/B.S. in Computer Science, UC Berkeley (2018)",
    "experience": "2 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Docker",
      "Node.js",
      "Go",
      "React",
      "CI/CD",
      "Java",
      "Spring Boot",
      "Git"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 19%"
    ],
    "score": 80,
    "status": "Technical Assessment",
    "match": "Medium",
    "avatarInitials": "KP",
    "summary": "Motivated and results-driven professional with 2 years of experience specializing in Software Engineer implementations.",
    "atsScore": 80,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 2 years of experience, matching functional requirements. Strong skill stack in Docker, Node.js, Go.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, TypeScript"
  },
  {
    "id": "C019",
    "name": "Dev Gupta",
    "email": "dev.gupta52@gmail.com",
    "phone": "+91 99609 62470",
    "location": "Pune, India",
    "education": "B.Tech/B.S. in Computer Science, UC Berkeley (2018)",
    "experience": "10 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Git",
      "Kubernetes",
      "Python",
      "Java"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 12%"
    ],
    "score": 66,
    "status": "Technical Interview",
    "match": "Low",
    "avatarInitials": "DG",
    "summary": "Motivated and results-driven professional with 10 years of experience specializing in Software Engineer implementations.",
    "atsScore": 66,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 10 years of experience, matching functional requirements. Strong skill stack in Git, Kubernetes, Python.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Spring Boot, Go"
  },
  {
    "id": "C020",
    "name": "Noah Sharma",
    "email": "noah.sharma66@gmail.com",
    "phone": "+91 93046 81079",
    "location": "Bangalore, India",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2020)",
    "experience": "7 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Git",
      "Go",
      "PostgreSQL",
      "Java"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 30%"
    ],
    "score": 70,
    "status": "Applied",
    "match": "Medium",
    "avatarInitials": "NS",
    "summary": "Motivated and results-driven professional with 7 years of experience specializing in Software Engineer implementations.",
    "atsScore": 70,
    "recommendation": "Moderate Fit",
    "recommendationReasoning": "Solid resume matches baseline role experience requirements.",
    "strengths": "Possesses 7 years of experience, matching functional requirements. Strong skill stack in Git, Go, PostgreSQL.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Spring Boot, Python"
  },
  {
    "id": "C021",
    "name": "Tara Miller",
    "email": "tara.miller55@gmail.com",
    "phone": "+91 99588 36584",
    "location": "San Francisco, CA (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, IIT Delhi (2017)",
    "experience": "9 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Node.js",
      "Python",
      "CI/CD",
      "Kubernetes"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 11%"
    ],
    "score": 84,
    "status": "Screening",
    "match": "Medium",
    "avatarInitials": "TM",
    "summary": "Motivated and results-driven professional with 9 years of experience specializing in Software Engineer implementations.",
    "atsScore": 84,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 9 years of experience, matching functional requirements. Strong skill stack in Node.js, Python, CI/CD.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Java, Spring Boot"
  },
  {
    "id": "C022",
    "name": "Jane Kulkarni",
    "email": "jane.kulkarni84@gmail.com",
    "phone": "+91 98723 85198",
    "location": "New York, NY (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2023)",
    "experience": "3 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Docker",
      "PostgreSQL",
      "React",
      "Go",
      "TypeScript",
      "Git",
      "Spring Boot"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 23%"
    ],
    "score": 65,
    "status": "Applied",
    "match": "Low",
    "avatarInitials": "JK",
    "summary": "Motivated and results-driven professional with 3 years of experience specializing in Software Engineer implementations.",
    "atsScore": 65,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 3 years of experience, matching functional requirements. Strong skill stack in Docker, PostgreSQL, React.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Java, Python"
  },
  {
    "id": "C023",
    "name": "Kunal Allen",
    "email": "kunal.allen97@gmail.com",
    "phone": "+91 92386 77875",
    "location": "Bangalore, India",
    "education": "B.Tech/B.S. in Computer Science, IIT Bombay (2017)",
    "experience": "2 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Spring Boot",
      "Go",
      "Node.js",
      "Git",
      "Java",
      "Kubernetes",
      "TypeScript"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 19%"
    ],
    "score": 81,
    "status": "Technical Assessment",
    "match": "Medium",
    "avatarInitials": "KA",
    "summary": "Motivated and results-driven professional with 2 years of experience specializing in Software Engineer implementations.",
    "atsScore": 81,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 2 years of experience, matching functional requirements. Strong skill stack in Spring Boot, Go, Node.js.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, React"
  },
  {
    "id": "C024",
    "name": "Sameer Wilson",
    "email": "sameer.wilson80@gmail.com",
    "phone": "+91 91565 58687",
    "location": "Austin, TX",
    "education": "B.Tech/B.S. in Computer Science, University of Oxford (2019)",
    "experience": "5 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Docker",
      "PostgreSQL",
      "Git",
      "Python",
      "TypeScript",
      "Kubernetes",
      "Spring Boot"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 13%"
    ],
    "score": 94,
    "status": "Technical Interview",
    "match": "High",
    "avatarInitials": "SW",
    "summary": "Motivated and results-driven professional with 5 years of experience specializing in Software Engineer implementations.",
    "atsScore": 94,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Candidate exceeds baseline required skills and possesses premium academic background.",
    "strengths": "Possesses 5 years of experience, matching functional requirements. Strong skill stack in Docker, PostgreSQL, Git.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Java, Go"
  },
  {
    "id": "C025",
    "name": "Karan Kulkarni",
    "email": "karan.kulkarni66@gmail.com",
    "phone": "+91 96580 48432",
    "location": "San Francisco, CA (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, IIT Madras (2017)",
    "experience": "3 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Go",
      "Docker",
      "Git",
      "CI/CD",
      "React",
      "Spring Boot",
      "TypeScript",
      "Kubernetes"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 27%"
    ],
    "score": 63,
    "status": "Technical Interview",
    "match": "Low",
    "avatarInitials": "KK",
    "summary": "Motivated and results-driven professional with 3 years of experience specializing in Software Engineer implementations.",
    "atsScore": 63,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 3 years of experience, matching functional requirements. Strong skill stack in Go, Docker, Git.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Java, Python"
  },
  {
    "id": "C026",
    "name": "Varun Choudhury",
    "email": "varun.choudhury20@gmail.com",
    "phone": "+91 94613 56506",
    "location": "Chennai, India",
    "education": "B.Tech/B.S. in Computer Science, BITS Pilani (2024)",
    "experience": "10 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "CI/CD",
      "Java",
      "React",
      "Docker"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 16%"
    ],
    "score": 90,
    "status": "Technical Assessment",
    "match": "High",
    "avatarInitials": "VC",
    "summary": "Motivated and results-driven professional with 10 years of experience specializing in Software Engineer implementations.",
    "atsScore": 90,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Candidate exceeds baseline required skills and possesses premium academic background.",
    "strengths": "Possesses 10 years of experience, matching functional requirements. Strong skill stack in CI/CD, Java, React.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Spring Boot, Python"
  },
  {
    "id": "C027",
    "name": "Sophia Taylor",
    "email": "sophia.taylor62@gmail.com",
    "phone": "+91 92420 30079",
    "location": "Bangalore, India",
    "education": "B.Tech/B.S. in Computer Science, NIT Trichy (2025)",
    "experience": "5 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Spring Boot",
      "Docker",
      "CI/CD",
      "TypeScript"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 17%"
    ],
    "score": 60,
    "status": "Applied",
    "match": "Low",
    "avatarInitials": "ST",
    "summary": "Motivated and results-driven professional with 5 years of experience specializing in Software Engineer implementations.",
    "atsScore": 60,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 5 years of experience, matching functional requirements. Strong skill stack in Spring Boot, Docker, CI/CD.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Java, Python"
  },
  {
    "id": "C028",
    "name": "Karen Sen",
    "email": "karen.sen30@gmail.com",
    "phone": "+91 95862 43599",
    "location": "London, UK (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, NIT Trichy (2017)",
    "experience": "8 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Go",
      "Node.js",
      "Python",
      "Spring Boot",
      "AWS"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 26%"
    ],
    "score": 77,
    "status": "Hiring Manager Review",
    "match": "Medium",
    "avatarInitials": "KS",
    "summary": "Motivated and results-driven professional with 8 years of experience specializing in Software Engineer implementations.",
    "atsScore": 77,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 8 years of experience, matching functional requirements. Strong skill stack in Go, Node.js, Python.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Java, TypeScript"
  },
  {
    "id": "C029",
    "name": "Diya Patel",
    "email": "diya.patel35@gmail.com",
    "phone": "+91 95495 93393",
    "location": "Austin, TX",
    "education": "B.Tech/B.S. in Computer Science, IIT Bombay (2025)",
    "experience": "9 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "Git",
      "Docker",
      "Spring Boot",
      "TypeScript",
      "Node.js"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 10%"
    ],
    "score": 90,
    "status": "Offer Stage",
    "match": "High",
    "avatarInitials": "DP",
    "summary": "Motivated and results-driven professional with 9 years of experience specializing in Software Engineer implementations.",
    "atsScore": 90,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Candidate exceeds baseline required skills and possesses premium academic background.",
    "strengths": "Possesses 9 years of experience, matching functional requirements. Strong skill stack in Git, Docker, Spring Boot.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Java, Python"
  },
  {
    "id": "C030",
    "name": "Arjun Robinson",
    "email": "arjun.robinson59@gmail.com",
    "phone": "+91 98959 45191",
    "location": "Mumbai, India",
    "education": "B.Tech/B.S. in Computer Science, MIT (2021)",
    "experience": "4 years",
    "role": "Software Engineer",
    "job": "Software Engineer",
    "skills": [
      "React",
      "Docker",
      "Python",
      "Java",
      "Spring Boot",
      "TypeScript"
    ],
    "projects": [
      "Enterprise Software Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Software Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 10%"
    ],
    "score": 62,
    "status": "Screening",
    "match": "Low",
    "avatarInitials": "AR",
    "summary": "Motivated and results-driven professional with 4 years of experience specializing in Software Engineer implementations.",
    "atsScore": 62,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 4 years of experience, matching functional requirements. Strong skill stack in React, Docker, Python.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Go, Node.js"
  },
  {
    "id": "C031",
    "name": "Vikram Wilson",
    "email": "vikram.wilson47@gmail.com",
    "phone": "+91 94595 14800",
    "location": "Chennai, India",
    "education": "B.Tech/B.S. in Computer Science, MIT (2023)",
    "experience": "9 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "SQL",
      "Excel",
      "Tableau",
      "Snowflake"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 27%"
    ],
    "score": 76,
    "status": "Hiring Manager Review",
    "match": "Medium",
    "avatarInitials": "VW",
    "summary": "Motivated and results-driven professional with 9 years of experience specializing in Data Analyst implementations.",
    "atsScore": 76,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 9 years of experience, matching functional requirements. Strong skill stack in SQL, Excel, Tableau.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, R"
  },
  {
    "id": "C032",
    "name": "Mia Malhotra",
    "email": "mia.malhotra33@gmail.com",
    "phone": "+91 95900 87121",
    "location": "Mumbai, India",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2024)",
    "experience": "1 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "Excel",
      "A/B Testing",
      "ETL",
      "Snowflake",
      "SQL",
      "BigQuery",
      "Python",
      "R"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 10%"
    ],
    "score": 83,
    "status": "Applied",
    "match": "Medium",
    "avatarInitials": "MM",
    "summary": "Motivated and results-driven professional with 1 years of experience specializing in Data Analyst implementations.",
    "atsScore": 83,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 1 years of experience, matching functional requirements. Strong skill stack in Excel, A/B Testing, ETL.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Tableau, Power BI"
  },
  {
    "id": "C033",
    "name": "Grace Doe",
    "email": "grace.doe77@gmail.com",
    "phone": "+91 93821 65517",
    "location": "Bangalore, India",
    "education": "B.Tech/B.S. in Computer Science, UC Berkeley (2018)",
    "experience": "7 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "Excel",
      "Tableau",
      "Looker",
      "Snowflake",
      "ETL",
      "A/B Testing",
      "SQL"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 21%"
    ],
    "score": 64,
    "status": "Offer Stage",
    "match": "Low",
    "avatarInitials": "GD",
    "summary": "Motivated and results-driven professional with 7 years of experience specializing in Data Analyst implementations.",
    "atsScore": 64,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 7 years of experience, matching functional requirements. Strong skill stack in Excel, Tableau, Looker.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, R"
  },
  {
    "id": "C034",
    "name": "Anjali Davis",
    "email": "anjali.davis46@gmail.com",
    "phone": "+91 99984 78058",
    "location": "Mumbai, India",
    "education": "B.Tech/B.S. in Computer Science, BITS Pilani (2018)",
    "experience": "5 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "Power BI",
      "SQL",
      "Looker",
      "A/B Testing"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 25%"
    ],
    "score": 86,
    "status": "Applied",
    "match": "High",
    "avatarInitials": "AD",
    "summary": "Motivated and results-driven professional with 5 years of experience specializing in Data Analyst implementations.",
    "atsScore": 86,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 5 years of experience, matching functional requirements. Strong skill stack in Power BI, SQL, Looker.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, R"
  },
  {
    "id": "C035",
    "name": "Leo Joshi",
    "email": "leo.joshi86@gmail.com",
    "phone": "+91 99507 81533",
    "location": "New York, NY (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, IIT Madras (2017)",
    "experience": "2 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "Excel",
      "Tableau",
      "R",
      "Looker",
      "BigQuery",
      "Power BI",
      "Python"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 27%"
    ],
    "score": 74,
    "status": "Offer Stage",
    "match": "Medium",
    "avatarInitials": "LJ",
    "summary": "Motivated and results-driven professional with 2 years of experience specializing in Data Analyst implementations.",
    "atsScore": 74,
    "recommendation": "Moderate Fit",
    "recommendationReasoning": "Solid resume matches baseline role experience requirements.",
    "strengths": "Possesses 2 years of experience, matching functional requirements. Strong skill stack in Excel, Tableau, R.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL, Snowflake"
  },
  {
    "id": "C036",
    "name": "Sneha Taylor",
    "email": "sneha.taylor15@gmail.com",
    "phone": "+91 96042 94325",
    "location": "Pune, India",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2019)",
    "experience": "5 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "A/B Testing",
      "ETL",
      "Excel",
      "Tableau"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 30%"
    ],
    "score": 70,
    "status": "Applied",
    "match": "Medium",
    "avatarInitials": "ST",
    "summary": "Motivated and results-driven professional with 5 years of experience specializing in Data Analyst implementations.",
    "atsScore": 70,
    "recommendation": "Moderate Fit",
    "recommendationReasoning": "Solid resume matches baseline role experience requirements.",
    "strengths": "Possesses 5 years of experience, matching functional requirements. Strong skill stack in A/B Testing, ETL, Excel.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL, Python"
  },
  {
    "id": "C037",
    "name": "Grace Sen",
    "email": "grace.sen85@gmail.com",
    "phone": "+91 97488 81844",
    "location": "Remote (US)",
    "education": "B.Tech/B.S. in Computer Science, IIT Madras (2025)",
    "experience": "7 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "Python",
      "Power BI",
      "Excel",
      "BigQuery",
      "SQL",
      "A/B Testing",
      "ETL"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 29%"
    ],
    "score": 75,
    "status": "Screening",
    "match": "Medium",
    "avatarInitials": "GS",
    "summary": "Motivated and results-driven professional with 7 years of experience specializing in Data Analyst implementations.",
    "atsScore": 75,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 7 years of experience, matching functional requirements. Strong skill stack in Python, Power BI, Excel.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "R, Tableau"
  },
  {
    "id": "C038",
    "name": "Avani Nair",
    "email": "avani.nair29@gmail.com",
    "phone": "+91 97744 74901",
    "location": "Pune, India",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2017)",
    "experience": "7 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "Power BI",
      "Looker",
      "A/B Testing",
      "Excel",
      "Snowflake",
      "Python",
      "ETL",
      "Tableau"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 18%"
    ],
    "score": 90,
    "status": "Offer Stage",
    "match": "High",
    "avatarInitials": "AN",
    "summary": "Motivated and results-driven professional with 7 years of experience specializing in Data Analyst implementations.",
    "atsScore": 90,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Candidate exceeds baseline required skills and possesses premium academic background.",
    "strengths": "Possesses 7 years of experience, matching functional requirements. Strong skill stack in Power BI, Looker, A/B Testing.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL, R"
  },
  {
    "id": "C039",
    "name": "Arjun Malhotra",
    "email": "arjun.malhotra90@gmail.com",
    "phone": "+91 97650 31614",
    "location": "Remote (US)",
    "education": "B.Tech/B.S. in Computer Science, University of Oxford (2017)",
    "experience": "6 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "Snowflake",
      "BigQuery",
      "Power BI",
      "Excel",
      "ETL",
      "R",
      "Looker",
      "Python"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 30%"
    ],
    "score": 77,
    "status": "Applied",
    "match": "Medium",
    "avatarInitials": "AM",
    "summary": "Motivated and results-driven professional with 6 years of experience specializing in Data Analyst implementations.",
    "atsScore": 77,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 6 years of experience, matching functional requirements. Strong skill stack in Snowflake, BigQuery, Power BI.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL, Tableau"
  },
  {
    "id": "C040",
    "name": "Divya Kamath",
    "email": "divya.kamath53@gmail.com",
    "phone": "+91 97582 40033",
    "location": "Bangalore, India",
    "education": "B.Tech/B.S. in Computer Science, Stanford University (2019)",
    "experience": "9 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "A/B Testing",
      "R",
      "Excel",
      "BigQuery",
      "Power BI"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 28%"
    ],
    "score": 87,
    "status": "Technical Interview",
    "match": "High",
    "avatarInitials": "DK",
    "summary": "Motivated and results-driven professional with 9 years of experience specializing in Data Analyst implementations.",
    "atsScore": 87,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 9 years of experience, matching functional requirements. Strong skill stack in A/B Testing, R, Excel.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL, Python"
  },
  {
    "id": "C041",
    "name": "Nikhil Kulkarni",
    "email": "nikhil.kulkarni88@gmail.com",
    "phone": "+91 96143 57222",
    "location": "Austin, TX",
    "education": "B.Tech/B.S. in Computer Science, IIT Delhi (2019)",
    "experience": "4 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "Looker",
      "ETL",
      "Tableau",
      "Power BI"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 10%"
    ],
    "score": 89,
    "status": "Screening",
    "match": "High",
    "avatarInitials": "NK",
    "summary": "Motivated and results-driven professional with 4 years of experience specializing in Data Analyst implementations.",
    "atsScore": 89,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 4 years of experience, matching functional requirements. Strong skill stack in Looker, ETL, Tableau.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL, Python"
  },
  {
    "id": "C042",
    "name": "Mia Rao",
    "email": "mia.rao63@gmail.com",
    "phone": "+91 94689 27910",
    "location": "New York, NY (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, University of Oxford (2025)",
    "experience": "7 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "Tableau",
      "R",
      "BigQuery",
      "Looker",
      "SQL",
      "Python",
      "Excel",
      "A/B Testing"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 28%"
    ],
    "score": 89,
    "status": "Applied",
    "match": "High",
    "avatarInitials": "MR",
    "summary": "Motivated and results-driven professional with 7 years of experience specializing in Data Analyst implementations.",
    "atsScore": 89,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 7 years of experience, matching functional requirements. Strong skill stack in Tableau, R, BigQuery.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Power BI, Snowflake"
  },
  {
    "id": "C043",
    "name": "Pooja Malhotra",
    "email": "pooja.malhotra38@gmail.com",
    "phone": "+91 90407 76797",
    "location": "San Francisco, CA (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, BITS Pilani (2017)",
    "experience": "10 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "BigQuery",
      "Looker",
      "Power BI",
      "Python",
      "R",
      "Snowflake",
      "Tableau",
      "SQL"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 20%"
    ],
    "score": 66,
    "status": "Offer Stage",
    "match": "Low",
    "avatarInitials": "PM",
    "summary": "Motivated and results-driven professional with 10 years of experience specializing in Data Analyst implementations.",
    "atsScore": 66,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 10 years of experience, matching functional requirements. Strong skill stack in BigQuery, Looker, Power BI.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Excel, A/B Testing"
  },
  {
    "id": "C044",
    "name": "Ananya Doe",
    "email": "ananya.doe57@gmail.com",
    "phone": "+91 97836 15988",
    "location": "Remote (US)",
    "education": "B.Tech/B.S. in Computer Science, Carnegie Mellon University (2025)",
    "experience": "2 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "Power BI",
      "A/B Testing",
      "Excel",
      "Tableau",
      "BigQuery",
      "ETL",
      "R"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 25%"
    ],
    "score": 87,
    "status": "Offer Stage",
    "match": "High",
    "avatarInitials": "AD",
    "summary": "Motivated and results-driven professional with 2 years of experience specializing in Data Analyst implementations.",
    "atsScore": 87,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 2 years of experience, matching functional requirements. Strong skill stack in Power BI, A/B Testing, Excel.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL, Python"
  },
  {
    "id": "C045",
    "name": "Grace Choudhury",
    "email": "grace.choudhury57@gmail.com",
    "phone": "+91 92503 58962",
    "location": "Remote (US)",
    "education": "B.Tech/B.S. in Computer Science, University of Oxford (2018)",
    "experience": "7 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "A/B Testing",
      "Snowflake",
      "BigQuery",
      "Looker",
      "Tableau"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 21%"
    ],
    "score": 72,
    "status": "Screening",
    "match": "Medium",
    "avatarInitials": "GC",
    "summary": "Motivated and results-driven professional with 7 years of experience specializing in Data Analyst implementations.",
    "atsScore": 72,
    "recommendation": "Moderate Fit",
    "recommendationReasoning": "Solid resume matches baseline role experience requirements.",
    "strengths": "Possesses 7 years of experience, matching functional requirements. Strong skill stack in A/B Testing, Snowflake, BigQuery.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL, Python"
  },
  {
    "id": "C046",
    "name": "Neha Johnson",
    "email": "neha.johnson40@gmail.com",
    "phone": "+91 93605 46337",
    "location": "Bangalore, India",
    "education": "B.Tech/B.S. in Computer Science, IIT Delhi (2020)",
    "experience": "8 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "Snowflake",
      "BigQuery",
      "R",
      "Python",
      "Tableau",
      "Power BI",
      "ETL"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 29%"
    ],
    "score": 80,
    "status": "Technical Interview",
    "match": "Medium",
    "avatarInitials": "NJ",
    "summary": "Motivated and results-driven professional with 8 years of experience specializing in Data Analyst implementations.",
    "atsScore": 80,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 8 years of experience, matching functional requirements. Strong skill stack in Snowflake, BigQuery, R.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL, Excel"
  },
  {
    "id": "C047",
    "name": "Bob Martin",
    "email": "bob.martin85@gmail.com",
    "phone": "+91 95895 28831",
    "location": "Bangalore, India",
    "education": "B.Tech/B.S. in Computer Science, NIT Trichy (2024)",
    "experience": "2 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "Power BI",
      "Snowflake",
      "R",
      "Python",
      "A/B Testing",
      "Tableau",
      "ETL"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 15%"
    ],
    "score": 81,
    "status": "Offer Stage",
    "match": "Medium",
    "avatarInitials": "BM",
    "summary": "Motivated and results-driven professional with 2 years of experience specializing in Data Analyst implementations.",
    "atsScore": 81,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 2 years of experience, matching functional requirements. Strong skill stack in Power BI, Snowflake, R.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL, Excel"
  },
  {
    "id": "C048",
    "name": "Ranbir Kamath",
    "email": "ranbir.kamath94@gmail.com",
    "phone": "+91 95111 93559",
    "location": "Chennai, India",
    "education": "B.Tech/B.S. in Computer Science, University of Oxford (2019)",
    "experience": "6 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "BigQuery",
      "Python",
      "Power BI",
      "A/B Testing",
      "Looker",
      "ETL",
      "Tableau",
      "R"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 25%"
    ],
    "score": 84,
    "status": "Offer Stage",
    "match": "Medium",
    "avatarInitials": "RK",
    "summary": "Motivated and results-driven professional with 6 years of experience specializing in Data Analyst implementations.",
    "atsScore": 84,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 6 years of experience, matching functional requirements. Strong skill stack in BigQuery, Python, Power BI.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL, Excel"
  },
  {
    "id": "C049",
    "name": "Sarah Verma",
    "email": "sarah.verma29@gmail.com",
    "phone": "+91 91425 83126",
    "location": "Hyderabad, India",
    "education": "B.Tech/B.S. in Computer Science, Carnegie Mellon University (2023)",
    "experience": "3 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "SQL",
      "A/B Testing",
      "Python",
      "Looker",
      "Tableau"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 15%"
    ],
    "score": 89,
    "status": "Technical Interview",
    "match": "High",
    "avatarInitials": "SV",
    "summary": "Motivated and results-driven professional with 3 years of experience specializing in Data Analyst implementations.",
    "atsScore": 89,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 3 years of experience, matching functional requirements. Strong skill stack in SQL, A/B Testing, Python.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "R, Excel"
  },
  {
    "id": "C050",
    "name": "Rohan Nair",
    "email": "rohan.nair72@gmail.com",
    "phone": "+91 93689 47412",
    "location": "New York, NY (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, IIT Bombay (2016)",
    "experience": "5 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "Power BI",
      "Looker",
      "A/B Testing",
      "BigQuery",
      "Python",
      "R",
      "Snowflake",
      "Tableau"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 13%"
    ],
    "score": 79,
    "status": "Screening",
    "match": "Medium",
    "avatarInitials": "RN",
    "summary": "Motivated and results-driven professional with 5 years of experience specializing in Data Analyst implementations.",
    "atsScore": 79,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 5 years of experience, matching functional requirements. Strong skill stack in Power BI, Looker, A/B Testing.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL, Excel"
  },
  {
    "id": "C051",
    "name": "Ishaan King",
    "email": "ishaan.king60@gmail.com",
    "phone": "+91 98907 16087",
    "location": "London, UK (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, MIT (2024)",
    "experience": "4 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "Power BI",
      "Excel",
      "Snowflake",
      "ETL"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 16%"
    ],
    "score": 94,
    "status": "Hiring Manager Review",
    "match": "High",
    "avatarInitials": "IK",
    "summary": "Motivated and results-driven professional with 4 years of experience specializing in Data Analyst implementations.",
    "atsScore": 94,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Candidate exceeds baseline required skills and possesses premium academic background.",
    "strengths": "Possesses 4 years of experience, matching functional requirements. Strong skill stack in Power BI, Excel, Snowflake.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL, Python"
  },
  {
    "id": "C052",
    "name": "Divya Sen",
    "email": "divya.sen78@gmail.com",
    "phone": "+91 95096 27828",
    "location": "San Francisco, CA (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, UC Berkeley (2020)",
    "experience": "9 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "SQL",
      "ETL",
      "Python",
      "A/B Testing",
      "R",
      "BigQuery",
      "Tableau",
      "Looker"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 17%"
    ],
    "score": 63,
    "status": "Applied",
    "match": "Low",
    "avatarInitials": "DS",
    "summary": "Motivated and results-driven professional with 9 years of experience specializing in Data Analyst implementations.",
    "atsScore": 63,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 9 years of experience, matching functional requirements. Strong skill stack in SQL, ETL, Python.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Excel, Power BI"
  },
  {
    "id": "C053",
    "name": "Charlie Choudhury",
    "email": "charlie.choudhury30@gmail.com",
    "phone": "+91 93965 67812",
    "location": "London, UK (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2024)",
    "experience": "4 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "BigQuery",
      "Excel",
      "Looker",
      "ETL"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 10%"
    ],
    "score": 78,
    "status": "Technical Assessment",
    "match": "Medium",
    "avatarInitials": "CC",
    "summary": "Motivated and results-driven professional with 4 years of experience specializing in Data Analyst implementations.",
    "atsScore": 78,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 4 years of experience, matching functional requirements. Strong skill stack in BigQuery, Excel, Looker.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL, Python"
  },
  {
    "id": "C054",
    "name": "Diya Wilson",
    "email": "diya.wilson42@gmail.com",
    "phone": "+91 96922 13238",
    "location": "Chennai, India",
    "education": "B.Tech/B.S. in Computer Science, IIT Delhi (2020)",
    "experience": "10 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "Looker",
      "BigQuery",
      "Power BI",
      "ETL",
      "A/B Testing",
      "Snowflake",
      "Python",
      "Tableau"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 11%"
    ],
    "score": 76,
    "status": "Technical Assessment",
    "match": "Medium",
    "avatarInitials": "DW",
    "summary": "Motivated and results-driven professional with 10 years of experience specializing in Data Analyst implementations.",
    "atsScore": 76,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 10 years of experience, matching functional requirements. Strong skill stack in Looker, BigQuery, Power BI.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL, R"
  },
  {
    "id": "C055",
    "name": "Jack White",
    "email": "jack.white38@gmail.com",
    "phone": "+91 97505 78609",
    "location": "Austin, TX",
    "education": "B.Tech/B.S. in Computer Science, IIT Delhi (2024)",
    "experience": "5 years",
    "role": "Data Analyst",
    "job": "Data Analyst",
    "skills": [
      "A/B Testing",
      "BigQuery",
      "Excel",
      "Power BI",
      "Python"
    ],
    "projects": [
      "Enterprise Data Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Data Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 16%"
    ],
    "score": 74,
    "status": "Screening",
    "match": "Medium",
    "avatarInitials": "JW",
    "summary": "Motivated and results-driven professional with 5 years of experience specializing in Data Analyst implementations.",
    "atsScore": 74,
    "recommendation": "Moderate Fit",
    "recommendationReasoning": "Solid resume matches baseline role experience requirements.",
    "strengths": "Possesses 5 years of experience, matching functional requirements. Strong skill stack in A/B Testing, BigQuery, Excel.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL, R"
  },
  {
    "id": "C056",
    "name": "Sonia Kulkarni",
    "email": "sonia.kulkarni24@gmail.com",
    "phone": "+91 96579 57063",
    "location": "Bangalore, India",
    "education": "B.Tech/B.S. in Computer Science, IIT Bombay (2021)",
    "experience": "9 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "JIRA",
      "Amplitude",
      "Product Roadmap",
      "Agile/Scrum"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 29%"
    ],
    "score": 63,
    "status": "Offer Stage",
    "match": "Low",
    "avatarInitials": "SK",
    "summary": "Motivated and results-driven professional with 9 years of experience specializing in Product Manager implementations.",
    "atsScore": 63,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 9 years of experience, matching functional requirements. Strong skill stack in JIRA, Amplitude, Product Roadmap.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Stakeholder Management, Discovery Sessions"
  },
  {
    "id": "C057",
    "name": "Neha Walker",
    "email": "neha.walker97@gmail.com",
    "phone": "+91 94192 64714",
    "location": "London, UK (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, MIT (2022)",
    "experience": "3 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "Product Roadmap",
      "Discovery Sessions",
      "Mixpanel",
      "A/B Testing",
      "Stakeholder Management",
      "Agile/Scrum",
      "SQL"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 18%"
    ],
    "score": 95,
    "status": "Applied",
    "match": "High",
    "avatarInitials": "NW",
    "summary": "Motivated and results-driven professional with 3 years of experience specializing in Product Manager implementations.",
    "atsScore": 95,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Candidate exceeds baseline required skills and possesses premium academic background.",
    "strengths": "Possesses 3 years of experience, matching functional requirements. Strong skill stack in Product Roadmap, Discovery Sessions, Mixpanel.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "JIRA, Amplitude"
  },
  {
    "id": "C058",
    "name": "Grace Rao",
    "email": "grace.rao69@gmail.com",
    "phone": "+91 91256 40044",
    "location": "Pune, India",
    "education": "B.Tech/B.S. in Computer Science, University of Oxford (2018)",
    "experience": "2 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "A/B Testing",
      "Discovery Sessions",
      "Amplitude",
      "JIRA",
      "Stakeholder Management"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 21%"
    ],
    "score": 60,
    "status": "Technical Assessment",
    "match": "Low",
    "avatarInitials": "GR",
    "summary": "Motivated and results-driven professional with 2 years of experience specializing in Product Manager implementations.",
    "atsScore": 60,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 2 years of experience, matching functional requirements. Strong skill stack in A/B Testing, Discovery Sessions, Amplitude.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Product Roadmap, Agile/Scrum"
  },
  {
    "id": "C059",
    "name": "Riya Nair",
    "email": "riya.nair23@gmail.com",
    "phone": "+91 95373 28124",
    "location": "Seattle, WA",
    "education": "B.Tech/B.S. in Computer Science, MIT (2021)",
    "experience": "9 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "Product Roadmap",
      "Stakeholder Management",
      "Discovery Sessions",
      "Mixpanel",
      "A/B Testing"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 18%"
    ],
    "score": 66,
    "status": "Technical Assessment",
    "match": "Low",
    "avatarInitials": "RN",
    "summary": "Motivated and results-driven professional with 9 years of experience specializing in Product Manager implementations.",
    "atsScore": 66,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 9 years of experience, matching functional requirements. Strong skill stack in Product Roadmap, Stakeholder Management, Discovery Sessions.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Agile/Scrum, JIRA"
  },
  {
    "id": "C060",
    "name": "Ivy Verma",
    "email": "ivy.verma15@gmail.com",
    "phone": "+91 97175 19617",
    "location": "Chennai, India",
    "education": "B.Tech/B.S. in Computer Science, MIT (2018)",
    "experience": "2 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "Agile/Scrum",
      "Stakeholder Management",
      "JIRA",
      "A/B Testing",
      "Product Roadmap"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 16%"
    ],
    "score": 79,
    "status": "Offer Stage",
    "match": "Medium",
    "avatarInitials": "IV",
    "summary": "Motivated and results-driven professional with 2 years of experience specializing in Product Manager implementations.",
    "atsScore": 79,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 2 years of experience, matching functional requirements. Strong skill stack in Agile/Scrum, Stakeholder Management, JIRA.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Discovery Sessions, SQL"
  },
  {
    "id": "C061",
    "name": "Bob Choudhury",
    "email": "bob.choudhury20@gmail.com",
    "phone": "+91 96759 99259",
    "location": "Pune, India",
    "education": "B.Tech/B.S. in Computer Science, University of Oxford (2017)",
    "experience": "1 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "A/B Testing",
      "Mixpanel",
      "Stakeholder Management",
      "JIRA",
      "Amplitude"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 15%"
    ],
    "score": 91,
    "status": "Screening",
    "match": "High",
    "avatarInitials": "BC",
    "summary": "Motivated and results-driven professional with 1 years of experience specializing in Product Manager implementations.",
    "atsScore": 91,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Candidate exceeds baseline required skills and possesses premium academic background.",
    "strengths": "Possesses 1 years of experience, matching functional requirements. Strong skill stack in A/B Testing, Mixpanel, Stakeholder Management.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Product Roadmap, Agile/Scrum"
  },
  {
    "id": "C062",
    "name": "Charlie Sen",
    "email": "charlie.sen92@gmail.com",
    "phone": "+91 96944 20154",
    "location": "San Francisco, CA (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, UC Berkeley (2020)",
    "experience": "2 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "JIRA",
      "Stakeholder Management",
      "A/B Testing",
      "Amplitude",
      "Mixpanel",
      "Agile/Scrum"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 28%"
    ],
    "score": 76,
    "status": "Technical Assessment",
    "match": "Medium",
    "avatarInitials": "CS",
    "summary": "Motivated and results-driven professional with 2 years of experience specializing in Product Manager implementations.",
    "atsScore": 76,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 2 years of experience, matching functional requirements. Strong skill stack in JIRA, Stakeholder Management, A/B Testing.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Product Roadmap, Discovery Sessions"
  },
  {
    "id": "C063",
    "name": "Henry Clark",
    "email": "henry.clark99@gmail.com",
    "phone": "+91 97835 43417",
    "location": "Austin, TX",
    "education": "B.Tech/B.S. in Computer Science, IIT Delhi (2021)",
    "experience": "8 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "Agile/Scrum",
      "Stakeholder Management",
      "Product Roadmap",
      "SQL",
      "JIRA"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 11%"
    ],
    "score": 86,
    "status": "Technical Assessment",
    "match": "High",
    "avatarInitials": "HC",
    "summary": "Motivated and results-driven professional with 8 years of experience specializing in Product Manager implementations.",
    "atsScore": 86,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 8 years of experience, matching functional requirements. Strong skill stack in Agile/Scrum, Stakeholder Management, Product Roadmap.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Discovery Sessions, Amplitude"
  },
  {
    "id": "C064",
    "name": "Kabir Reddy",
    "email": "kabir.reddy47@gmail.com",
    "phone": "+91 92485 44191",
    "location": "Chennai, India",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2022)",
    "experience": "8 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "Agile/Scrum",
      "Product Roadmap",
      "A/B Testing",
      "Amplitude",
      "Discovery Sessions",
      "SQL",
      "JIRA",
      "Stakeholder Management"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 16%"
    ],
    "score": 68,
    "status": "Offer Stage",
    "match": "Low",
    "avatarInitials": "KR",
    "summary": "Motivated and results-driven professional with 8 years of experience specializing in Product Manager implementations.",
    "atsScore": 68,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 8 years of experience, matching functional requirements. Strong skill stack in Agile/Scrum, Product Roadmap, A/B Testing.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Mixpanel"
  },
  {
    "id": "C065",
    "name": "Thomas Kulkarni",
    "email": "thomas.kulkarni26@gmail.com",
    "phone": "+91 96903 94592",
    "location": "Bangalore, India",
    "education": "B.Tech/B.S. in Computer Science, Stanford University (2024)",
    "experience": "3 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "JIRA",
      "Discovery Sessions",
      "Mixpanel",
      "Amplitude",
      "Product Roadmap",
      "SQL",
      "A/B Testing"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 30%"
    ],
    "score": 66,
    "status": "Applied",
    "match": "Low",
    "avatarInitials": "TK",
    "summary": "Motivated and results-driven professional with 3 years of experience specializing in Product Manager implementations.",
    "atsScore": 66,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 3 years of experience, matching functional requirements. Strong skill stack in JIRA, Discovery Sessions, Mixpanel.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Agile/Scrum, Stakeholder Management"
  },
  {
    "id": "C066",
    "name": "Jane Doe",
    "email": "jane.doe44@gmail.com",
    "phone": "+91 91552 76249",
    "location": "Delhi, India",
    "education": "B.Tech/B.S. in Computer Science, IIT Madras (2020)",
    "experience": "1 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "Stakeholder Management",
      "JIRA",
      "Product Roadmap",
      "Mixpanel",
      "Discovery Sessions",
      "SQL",
      "Agile/Scrum"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 17%"
    ],
    "score": 64,
    "status": "Applied",
    "match": "Low",
    "avatarInitials": "JD",
    "summary": "Motivated and results-driven professional with 1 years of experience specializing in Product Manager implementations.",
    "atsScore": 64,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 1 years of experience, matching functional requirements. Strong skill stack in Stakeholder Management, JIRA, Product Roadmap.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Amplitude, A/B Testing"
  },
  {
    "id": "C067",
    "name": "Priya Davis",
    "email": "priya.davis33@gmail.com",
    "phone": "+91 91910 56058",
    "location": "Chennai, India",
    "education": "B.Tech/B.S. in Computer Science, IIT Madras (2022)",
    "experience": "4 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "Stakeholder Management",
      "Agile/Scrum",
      "SQL",
      "Mixpanel",
      "Amplitude",
      "JIRA",
      "Product Roadmap",
      "Discovery Sessions"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 28%"
    ],
    "score": 78,
    "status": "Technical Interview",
    "match": "Medium",
    "avatarInitials": "PD",
    "summary": "Motivated and results-driven professional with 4 years of experience specializing in Product Manager implementations.",
    "atsScore": 78,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 4 years of experience, matching functional requirements. Strong skill stack in Stakeholder Management, Agile/Scrum, SQL.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "A/B Testing"
  },
  {
    "id": "C068",
    "name": "Sameer Kapoor",
    "email": "sameer.kapoor37@gmail.com",
    "phone": "+91 93184 42049",
    "location": "Mumbai, India",
    "education": "B.Tech/B.S. in Computer Science, IIT Madras (2023)",
    "experience": "1 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "A/B Testing",
      "Discovery Sessions",
      "Mixpanel",
      "Amplitude",
      "Product Roadmap"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 18%"
    ],
    "score": 83,
    "status": "Technical Assessment",
    "match": "Medium",
    "avatarInitials": "SK",
    "summary": "Motivated and results-driven professional with 1 years of experience specializing in Product Manager implementations.",
    "atsScore": 83,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 1 years of experience, matching functional requirements. Strong skill stack in A/B Testing, Discovery Sessions, Mixpanel.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Agile/Scrum, Stakeholder Management"
  },
  {
    "id": "C069",
    "name": "Frank Thomas",
    "email": "frank.thomas53@gmail.com",
    "phone": "+91 98624 38095",
    "location": "Hyderabad, India",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2022)",
    "experience": "7 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "A/B Testing",
      "Stakeholder Management",
      "Amplitude",
      "Product Roadmap",
      "Mixpanel",
      "Agile/Scrum",
      "JIRA",
      "Discovery Sessions"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 12%"
    ],
    "score": 81,
    "status": "Technical Interview",
    "match": "Medium",
    "avatarInitials": "FT",
    "summary": "Motivated and results-driven professional with 7 years of experience specializing in Product Manager implementations.",
    "atsScore": 81,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 7 years of experience, matching functional requirements. Strong skill stack in A/B Testing, Stakeholder Management, Amplitude.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "SQL"
  },
  {
    "id": "C070",
    "name": "Aarav Bhat",
    "email": "aarav.bhat34@gmail.com",
    "phone": "+91 90644 55588",
    "location": "Austin, TX",
    "education": "B.Tech/B.S. in Computer Science, IIT Madras (2023)",
    "experience": "3 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "Stakeholder Management",
      "Mixpanel",
      "SQL",
      "A/B Testing",
      "Discovery Sessions"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 24%"
    ],
    "score": 85,
    "status": "Hiring Manager Review",
    "match": "High",
    "avatarInitials": "AB",
    "summary": "Motivated and results-driven professional with 3 years of experience specializing in Product Manager implementations.",
    "atsScore": 85,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 3 years of experience, matching functional requirements. Strong skill stack in Stakeholder Management, Mixpanel, SQL.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Product Roadmap, Agile/Scrum"
  },
  {
    "id": "C071",
    "name": "Divya Joshi",
    "email": "divya.joshi41@gmail.com",
    "phone": "+91 94290 62443",
    "location": "San Francisco, CA (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, Stanford University (2024)",
    "experience": "8 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "Agile/Scrum",
      "Stakeholder Management",
      "Discovery Sessions",
      "Product Roadmap",
      "Mixpanel"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 16%"
    ],
    "score": 69,
    "status": "Hiring Manager Review",
    "match": "Low",
    "avatarInitials": "DJ",
    "summary": "Motivated and results-driven professional with 8 years of experience specializing in Product Manager implementations.",
    "atsScore": 69,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 8 years of experience, matching functional requirements. Strong skill stack in Agile/Scrum, Stakeholder Management, Discovery Sessions.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "JIRA, SQL"
  },
  {
    "id": "C072",
    "name": "Nikhil Reddy",
    "email": "nikhil.reddy29@gmail.com",
    "phone": "+91 92964 75183",
    "location": "Austin, TX",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2020)",
    "experience": "5 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "Agile/Scrum",
      "A/B Testing",
      "Mixpanel",
      "Stakeholder Management",
      "Discovery Sessions"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 21%"
    ],
    "score": 78,
    "status": "Technical Assessment",
    "match": "Medium",
    "avatarInitials": "NR",
    "summary": "Motivated and results-driven professional with 5 years of experience specializing in Product Manager implementations.",
    "atsScore": 78,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 5 years of experience, matching functional requirements. Strong skill stack in Agile/Scrum, A/B Testing, Mixpanel.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Product Roadmap, JIRA"
  },
  {
    "id": "C073",
    "name": "Sophia Choudhury",
    "email": "sophia.choudhury17@gmail.com",
    "phone": "+91 95655 74604",
    "location": "Remote (US)",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2022)",
    "experience": "3 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "Stakeholder Management",
      "Agile/Scrum",
      "Mixpanel",
      "Product Roadmap"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 19%"
    ],
    "score": 67,
    "status": "Offer Stage",
    "match": "Low",
    "avatarInitials": "SC",
    "summary": "Motivated and results-driven professional with 3 years of experience specializing in Product Manager implementations.",
    "atsScore": 67,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 3 years of experience, matching functional requirements. Strong skill stack in Stakeholder Management, Agile/Scrum, Mixpanel.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Discovery Sessions, JIRA"
  },
  {
    "id": "C074",
    "name": "Sneha Young",
    "email": "sneha.young28@gmail.com",
    "phone": "+91 93911 57924",
    "location": "San Francisco, CA (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, UC Berkeley (2022)",
    "experience": "6 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "Stakeholder Management",
      "Discovery Sessions",
      "Product Roadmap",
      "Mixpanel",
      "Agile/Scrum"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 12%"
    ],
    "score": 60,
    "status": "Hiring Manager Review",
    "match": "Low",
    "avatarInitials": "SY",
    "summary": "Motivated and results-driven professional with 6 years of experience specializing in Product Manager implementations.",
    "atsScore": 60,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 6 years of experience, matching functional requirements. Strong skill stack in Stakeholder Management, Discovery Sessions, Product Roadmap.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "JIRA, SQL"
  },
  {
    "id": "C075",
    "name": "Sarah Deshmukh",
    "email": "sarah.deshmukh60@gmail.com",
    "phone": "+91 92692 91157",
    "location": "Hyderabad, India",
    "education": "B.Tech/B.S. in Computer Science, Carnegie Mellon University (2020)",
    "experience": "7 years",
    "role": "Product Manager",
    "job": "Product Manager",
    "skills": [
      "Product Roadmap",
      "SQL",
      "Agile/Scrum",
      "Discovery Sessions",
      "A/B Testing",
      "Mixpanel"
    ],
    "projects": [
      "Enterprise Product Manager Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Product Manager"
    ],
    "achievements": [
      "Improved delivery workflow output by 24%"
    ],
    "score": 66,
    "status": "Hiring Manager Review",
    "match": "Low",
    "avatarInitials": "SD",
    "summary": "Motivated and results-driven professional with 7 years of experience specializing in Product Manager implementations.",
    "atsScore": 66,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 7 years of experience, matching functional requirements. Strong skill stack in Product Roadmap, SQL, Agile/Scrum.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Stakeholder Management, JIRA"
  },
  {
    "id": "C076",
    "name": "Sonia Verma",
    "email": "sonia.verma86@gmail.com",
    "phone": "+91 95130 32069",
    "location": "San Francisco, CA (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, University of Oxford (2025)",
    "experience": "1 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "LLMs",
      "MLOps",
      "RAG",
      "AWS SageMaker",
      "PyTorch",
      "Vertex AI",
      "TensorFlow"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 15%"
    ],
    "score": 73,
    "status": "Hiring Manager Review",
    "match": "Medium",
    "avatarInitials": "SV",
    "summary": "Motivated and results-driven professional with 1 years of experience specializing in AI Engineer implementations.",
    "atsScore": 73,
    "recommendation": "Moderate Fit",
    "recommendationReasoning": "Solid resume matches baseline role experience requirements.",
    "strengths": "Possesses 1 years of experience, matching functional requirements. Strong skill stack in LLMs, MLOps, RAG.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, Prompt Engineering"
  },
  {
    "id": "C077",
    "name": "Meera Wright",
    "email": "meera.wright71@gmail.com",
    "phone": "+91 93259 93572",
    "location": "London, UK (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, MIT (2025)",
    "experience": "9 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "Python",
      "Vector DBs",
      "PyTorch",
      "Prompt Engineering",
      "RAG",
      "LLMs",
      "MLOps",
      "Vertex AI"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 16%"
    ],
    "score": 86,
    "status": "Offer Stage",
    "match": "High",
    "avatarInitials": "MW",
    "summary": "Motivated and results-driven professional with 9 years of experience specializing in AI Engineer implementations.",
    "atsScore": 86,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 9 years of experience, matching functional requirements. Strong skill stack in Python, Vector DBs, PyTorch.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "TensorFlow, AWS SageMaker"
  },
  {
    "id": "C078",
    "name": "Ananya Davis",
    "email": "ananya.davis69@gmail.com",
    "phone": "+91 96604 19324",
    "location": "Remote (US)",
    "education": "B.Tech/B.S. in Computer Science, IIT Bombay (2022)",
    "experience": "9 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "PyTorch",
      "Vector DBs",
      "LLMs",
      "Python",
      "TensorFlow",
      "Prompt Engineering",
      "MLOps",
      "Vertex AI"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 24%"
    ],
    "score": 75,
    "status": "Technical Interview",
    "match": "Medium",
    "avatarInitials": "AD",
    "summary": "Motivated and results-driven professional with 9 years of experience specializing in AI Engineer implementations.",
    "atsScore": 75,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 9 years of experience, matching functional requirements. Strong skill stack in PyTorch, Vector DBs, LLMs.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "AWS SageMaker, RAG"
  },
  {
    "id": "C079",
    "name": "Neha Johnson",
    "email": "neha.johnson76@gmail.com",
    "phone": "+91 99746 66761",
    "location": "Chennai, India",
    "education": "B.Tech/B.S. in Computer Science, NIT Trichy (2019)",
    "experience": "4 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "LLMs",
      "AWS SageMaker",
      "PyTorch",
      "TensorFlow"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 26%"
    ],
    "score": 69,
    "status": "Technical Assessment",
    "match": "Low",
    "avatarInitials": "NJ",
    "summary": "Motivated and results-driven professional with 4 years of experience specializing in AI Engineer implementations.",
    "atsScore": 69,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 4 years of experience, matching functional requirements. Strong skill stack in LLMs, AWS SageMaker, PyTorch.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, MLOps"
  },
  {
    "id": "C080",
    "name": "Kunal Allen",
    "email": "kunal.allen96@gmail.com",
    "phone": "+91 90972 94128",
    "location": "Delhi, India",
    "education": "B.Tech/B.S. in Computer Science, BITS Pilani (2022)",
    "experience": "9 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "Vertex AI",
      "Vector DBs",
      "AWS SageMaker",
      "TensorFlow"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 16%"
    ],
    "score": 66,
    "status": "Offer Stage",
    "match": "Low",
    "avatarInitials": "KA",
    "summary": "Motivated and results-driven professional with 9 years of experience specializing in AI Engineer implementations.",
    "atsScore": 66,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 9 years of experience, matching functional requirements. Strong skill stack in Vertex AI, Vector DBs, AWS SageMaker.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, PyTorch"
  },
  {
    "id": "C081",
    "name": "Karan Harris",
    "email": "karan.harris73@gmail.com",
    "phone": "+91 92618 79442",
    "location": "Mumbai, India",
    "education": "B.Tech/B.S. in Computer Science, IIT Delhi (2021)",
    "experience": "7 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "LLMs",
      "PyTorch",
      "AWS SageMaker",
      "Vector DBs",
      "TensorFlow",
      "MLOps",
      "Vertex AI",
      "Python"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 14%"
    ],
    "score": 63,
    "status": "Technical Interview",
    "match": "Low",
    "avatarInitials": "KH",
    "summary": "Motivated and results-driven professional with 7 years of experience specializing in AI Engineer implementations.",
    "atsScore": 63,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 7 years of experience, matching functional requirements. Strong skill stack in LLMs, PyTorch, AWS SageMaker.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Prompt Engineering, RAG"
  },
  {
    "id": "C082",
    "name": "Alisha Choudhury",
    "email": "alisha.choudhury71@gmail.com",
    "phone": "+91 95746 81491",
    "location": "Hyderabad, India",
    "education": "B.Tech/B.S. in Computer Science, IIT Delhi (2020)",
    "experience": "10 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "MLOps",
      "PyTorch",
      "TensorFlow",
      "Prompt Engineering",
      "Python"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 13%"
    ],
    "score": 60,
    "status": "Technical Interview",
    "match": "Low",
    "avatarInitials": "AC",
    "summary": "Motivated and results-driven professional with 10 years of experience specializing in AI Engineer implementations.",
    "atsScore": 60,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 10 years of experience, matching functional requirements. Strong skill stack in MLOps, PyTorch, TensorFlow.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "AWS SageMaker, Vertex AI"
  },
  {
    "id": "C083",
    "name": "Sonia Robinson",
    "email": "sonia.robinson86@gmail.com",
    "phone": "+91 99357 20766",
    "location": "New York, NY (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, University of Oxford (2019)",
    "experience": "4 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "Vertex AI",
      "RAG",
      "MLOps",
      "TensorFlow"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 21%"
    ],
    "score": 82,
    "status": "Applied",
    "match": "Medium",
    "avatarInitials": "SR",
    "summary": "Motivated and results-driven professional with 4 years of experience specializing in AI Engineer implementations.",
    "atsScore": 82,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 4 years of experience, matching functional requirements. Strong skill stack in Vertex AI, RAG, MLOps.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, PyTorch"
  },
  {
    "id": "C084",
    "name": "Jane Lewis",
    "email": "jane.lewis15@gmail.com",
    "phone": "+91 95781 79589",
    "location": "Mumbai, India",
    "education": "B.Tech/B.S. in Computer Science, IIT Delhi (2016)",
    "experience": "8 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "LLMs",
      "AWS SageMaker",
      "RAG",
      "MLOps",
      "Vector DBs",
      "Prompt Engineering",
      "PyTorch"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 25%"
    ],
    "score": 60,
    "status": "Offer Stage",
    "match": "Low",
    "avatarInitials": "JL",
    "summary": "Motivated and results-driven professional with 8 years of experience specializing in AI Engineer implementations.",
    "atsScore": 60,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 8 years of experience, matching functional requirements. Strong skill stack in LLMs, AWS SageMaker, RAG.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, TensorFlow"
  },
  {
    "id": "C085",
    "name": "Anjali Bhat",
    "email": "anjali.bhat50@gmail.com",
    "phone": "+91 92126 69969",
    "location": "Delhi, India",
    "education": "B.Tech/B.S. in Computer Science, UC Berkeley (2018)",
    "experience": "8 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "Prompt Engineering",
      "RAG",
      "Vector DBs",
      "MLOps",
      "Vertex AI",
      "TensorFlow"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 29%"
    ],
    "score": 80,
    "status": "Screening",
    "match": "Medium",
    "avatarInitials": "AB",
    "summary": "Motivated and results-driven professional with 8 years of experience specializing in AI Engineer implementations.",
    "atsScore": 80,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 8 years of experience, matching functional requirements. Strong skill stack in Prompt Engineering, RAG, Vector DBs.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, PyTorch"
  },
  {
    "id": "C086",
    "name": "Meera Wilson",
    "email": "meera.wilson83@gmail.com",
    "phone": "+91 95580 46547",
    "location": "Seattle, WA",
    "education": "B.Tech/B.S. in Computer Science, MIT (2020)",
    "experience": "7 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "TensorFlow",
      "Prompt Engineering",
      "MLOps",
      "Vertex AI",
      "PyTorch",
      "RAG",
      "AWS SageMaker",
      "LLMs"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 25%"
    ],
    "score": 65,
    "status": "Offer Stage",
    "match": "Low",
    "avatarInitials": "MW",
    "summary": "Motivated and results-driven professional with 7 years of experience specializing in AI Engineer implementations.",
    "atsScore": 65,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 7 years of experience, matching functional requirements. Strong skill stack in TensorFlow, Prompt Engineering, MLOps.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, Vector DBs"
  },
  {
    "id": "C087",
    "name": "Neha Thomas",
    "email": "neha.thomas96@gmail.com",
    "phone": "+91 91703 63461",
    "location": "Pune, India",
    "education": "B.Tech/B.S. in Computer Science, MIT (2023)",
    "experience": "4 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "Python",
      "Vector DBs",
      "MLOps",
      "Vertex AI",
      "Prompt Engineering",
      "LLMs"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 28%"
    ],
    "score": 75,
    "status": "Technical Assessment",
    "match": "Medium",
    "avatarInitials": "NT",
    "summary": "Motivated and results-driven professional with 4 years of experience specializing in AI Engineer implementations.",
    "atsScore": 75,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 4 years of experience, matching functional requirements. Strong skill stack in Python, Vector DBs, MLOps.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "PyTorch, TensorFlow"
  },
  {
    "id": "C088",
    "name": "Amit Harris",
    "email": "amit.harris96@gmail.com",
    "phone": "+91 97621 86292",
    "location": "San Francisco, CA (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, IIT Delhi (2024)",
    "experience": "8 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "AWS SageMaker",
      "TensorFlow",
      "Vector DBs",
      "LLMs",
      "PyTorch",
      "Python",
      "MLOps"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 28%"
    ],
    "score": 62,
    "status": "Technical Assessment",
    "match": "Low",
    "avatarInitials": "AH",
    "summary": "Motivated and results-driven professional with 8 years of experience specializing in AI Engineer implementations.",
    "atsScore": 62,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 8 years of experience, matching functional requirements. Strong skill stack in AWS SageMaker, TensorFlow, Vector DBs.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Vertex AI, Prompt Engineering"
  },
  {
    "id": "C089",
    "name": "Anjali Johnson",
    "email": "anjali.johnson45@gmail.com",
    "phone": "+91 97462 27367",
    "location": "New York, NY (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, IIT Bombay (2022)",
    "experience": "8 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "AWS SageMaker",
      "RAG",
      "Vector DBs",
      "LLMs",
      "Prompt Engineering",
      "PyTorch",
      "MLOps",
      "Vertex AI"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 20%"
    ],
    "score": 72,
    "status": "Technical Interview",
    "match": "Medium",
    "avatarInitials": "AJ",
    "summary": "Motivated and results-driven professional with 8 years of experience specializing in AI Engineer implementations.",
    "atsScore": 72,
    "recommendation": "Moderate Fit",
    "recommendationReasoning": "Solid resume matches baseline role experience requirements.",
    "strengths": "Possesses 8 years of experience, matching functional requirements. Strong skill stack in AWS SageMaker, RAG, Vector DBs.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, TensorFlow"
  },
  {
    "id": "C090",
    "name": "Frank Clark",
    "email": "frank.clark89@gmail.com",
    "phone": "+91 93478 94033",
    "location": "London, UK (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2020)",
    "experience": "7 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "Python",
      "Vertex AI",
      "MLOps",
      "TensorFlow"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 29%"
    ],
    "score": 79,
    "status": "Technical Assessment",
    "match": "Medium",
    "avatarInitials": "FC",
    "summary": "Motivated and results-driven professional with 7 years of experience specializing in AI Engineer implementations.",
    "atsScore": 79,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 7 years of experience, matching functional requirements. Strong skill stack in Python, Vertex AI, MLOps.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "PyTorch, AWS SageMaker"
  },
  {
    "id": "C091",
    "name": "Siddharth Verma",
    "email": "siddharth.verma16@gmail.com",
    "phone": "+91 95322 87472",
    "location": "Hyderabad, India",
    "education": "B.Tech/B.S. in Computer Science, NIT Trichy (2020)",
    "experience": "6 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "LLMs",
      "TensorFlow",
      "MLOps",
      "PyTorch"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 23%"
    ],
    "score": 82,
    "status": "Technical Assessment",
    "match": "Medium",
    "avatarInitials": "SV",
    "summary": "Motivated and results-driven professional with 6 years of experience specializing in AI Engineer implementations.",
    "atsScore": 82,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 6 years of experience, matching functional requirements. Strong skill stack in LLMs, TensorFlow, MLOps.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, AWS SageMaker"
  },
  {
    "id": "C092",
    "name": "Kabir Young",
    "email": "kabir.young50@gmail.com",
    "phone": "+91 99357 17787",
    "location": "San Francisco, CA (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, IIT Madras (2023)",
    "experience": "6 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "Vertex AI",
      "AWS SageMaker",
      "Python",
      "Prompt Engineering",
      "MLOps"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 17%"
    ],
    "score": 82,
    "status": "Screening",
    "match": "Medium",
    "avatarInitials": "KY",
    "summary": "Motivated and results-driven professional with 6 years of experience specializing in AI Engineer implementations.",
    "atsScore": 82,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 6 years of experience, matching functional requirements. Strong skill stack in Vertex AI, AWS SageMaker, Python.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "PyTorch, TensorFlow"
  },
  {
    "id": "C093",
    "name": "Tara Joshi",
    "email": "tara.joshi66@gmail.com",
    "phone": "+91 94261 43870",
    "location": "Austin, TX",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2019)",
    "experience": "10 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "PyTorch",
      "Vector DBs",
      "MLOps",
      "Prompt Engineering",
      "LLMs",
      "AWS SageMaker",
      "Vertex AI"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 16%"
    ],
    "score": 87,
    "status": "Hiring Manager Review",
    "match": "High",
    "avatarInitials": "TJ",
    "summary": "Motivated and results-driven professional with 10 years of experience specializing in AI Engineer implementations.",
    "atsScore": 87,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 10 years of experience, matching functional requirements. Strong skill stack in PyTorch, Vector DBs, MLOps.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, TensorFlow"
  },
  {
    "id": "C094",
    "name": "Olivia Kulkarni",
    "email": "olivia.kulkarni76@gmail.com",
    "phone": "+91 93809 37967",
    "location": "New York, NY (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, MIT (2017)",
    "experience": "5 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "MLOps",
      "Prompt Engineering",
      "AWS SageMaker",
      "LLMs"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 20%"
    ],
    "score": 84,
    "status": "Hiring Manager Review",
    "match": "Medium",
    "avatarInitials": "OK",
    "summary": "Motivated and results-driven professional with 5 years of experience specializing in AI Engineer implementations.",
    "atsScore": 84,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 5 years of experience, matching functional requirements. Strong skill stack in MLOps, Prompt Engineering, AWS SageMaker.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, PyTorch"
  },
  {
    "id": "C095",
    "name": "Karan Thomas",
    "email": "karan.thomas81@gmail.com",
    "phone": "+91 90189 81531",
    "location": "Pune, India",
    "education": "B.Tech/B.S. in Computer Science, IIT Delhi (2016)",
    "experience": "7 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "Vertex AI",
      "AWS SageMaker",
      "RAG",
      "PyTorch",
      "Vector DBs",
      "Prompt Engineering",
      "TensorFlow",
      "LLMs"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 11%"
    ],
    "score": 84,
    "status": "Technical Assessment",
    "match": "Medium",
    "avatarInitials": "KT",
    "summary": "Motivated and results-driven professional with 7 years of experience specializing in AI Engineer implementations.",
    "atsScore": 84,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 7 years of experience, matching functional requirements. Strong skill stack in Vertex AI, AWS SageMaker, RAG.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, MLOps"
  },
  {
    "id": "C096",
    "name": "Ishaan Young",
    "email": "ishaan.young89@gmail.com",
    "phone": "+91 90642 25511",
    "location": "New York, NY (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, UC Berkeley (2018)",
    "experience": "6 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "LLMs",
      "RAG",
      "MLOps",
      "AWS SageMaker",
      "TensorFlow",
      "Vertex AI",
      "Prompt Engineering"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 12%"
    ],
    "score": 84,
    "status": "Applied",
    "match": "Medium",
    "avatarInitials": "IY",
    "summary": "Motivated and results-driven professional with 6 years of experience specializing in AI Engineer implementations.",
    "atsScore": 84,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 6 years of experience, matching functional requirements. Strong skill stack in LLMs, RAG, MLOps.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, PyTorch"
  },
  {
    "id": "C097",
    "name": "Leo Clark",
    "email": "leo.clark37@gmail.com",
    "phone": "+91 97724 96482",
    "location": "Seattle, WA",
    "education": "B.Tech/B.S. in Computer Science, IIT Delhi (2017)",
    "experience": "4 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "AWS SageMaker",
      "RAG",
      "Vertex AI",
      "Vector DBs",
      "PyTorch"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 15%"
    ],
    "score": 62,
    "status": "Offer Stage",
    "match": "Low",
    "avatarInitials": "LC",
    "summary": "Motivated and results-driven professional with 4 years of experience specializing in AI Engineer implementations.",
    "atsScore": 62,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 4 years of experience, matching functional requirements. Strong skill stack in AWS SageMaker, RAG, Vertex AI.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, TensorFlow"
  },
  {
    "id": "C098",
    "name": "John Kapoor",
    "email": "john.kapoor23@gmail.com",
    "phone": "+91 90131 25286",
    "location": "Chennai, India",
    "education": "B.Tech/B.S. in Computer Science, Carnegie Mellon University (2020)",
    "experience": "5 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "LLMs",
      "AWS SageMaker",
      "Prompt Engineering",
      "PyTorch",
      "Python"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 28%"
    ],
    "score": 62,
    "status": "Offer Stage",
    "match": "Low",
    "avatarInitials": "JK",
    "summary": "Motivated and results-driven professional with 5 years of experience specializing in AI Engineer implementations.",
    "atsScore": 62,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 5 years of experience, matching functional requirements. Strong skill stack in LLMs, AWS SageMaker, Prompt Engineering.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "TensorFlow, MLOps"
  },
  {
    "id": "C099",
    "name": "Henry Shah",
    "email": "henry.shah77@gmail.com",
    "phone": "+91 97158 95600",
    "location": "Mumbai, India",
    "education": "B.Tech/B.S. in Computer Science, MIT (2023)",
    "experience": "9 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "AWS SageMaker",
      "RAG",
      "Vertex AI",
      "PyTorch",
      "TensorFlow",
      "MLOps",
      "Prompt Engineering"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 10%"
    ],
    "score": 85,
    "status": "Technical Interview",
    "match": "High",
    "avatarInitials": "HS",
    "summary": "Motivated and results-driven professional with 9 years of experience specializing in AI Engineer implementations.",
    "atsScore": 85,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 9 years of experience, matching functional requirements. Strong skill stack in AWS SageMaker, RAG, Vertex AI.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Python, LLMs"
  },
  {
    "id": "C100",
    "name": "Aditya Doe",
    "email": "aditya.doe98@gmail.com",
    "phone": "+91 99752 97536",
    "location": "San Francisco, CA (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, BITS Pilani (2021)",
    "experience": "3 years",
    "role": "AI Engineer",
    "job": "AI Engineer",
    "skills": [
      "Vertex AI",
      "PyTorch",
      "Python",
      "Prompt Engineering",
      "AWS SageMaker",
      "MLOps",
      "TensorFlow",
      "RAG"
    ],
    "projects": [
      "Enterprise AI Engineer Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in AI Engineer"
    ],
    "achievements": [
      "Improved delivery workflow output by 14%"
    ],
    "score": 85,
    "status": "Technical Interview",
    "match": "High",
    "avatarInitials": "AD",
    "summary": "Motivated and results-driven professional with 3 years of experience specializing in AI Engineer implementations.",
    "atsScore": 85,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 3 years of experience, matching functional requirements. Strong skill stack in Vertex AI, PyTorch, Python.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "LLMs, Vector DBs"
  },
  {
    "id": "C101",
    "name": "Tara Taylor",
    "email": "tara.taylor87@gmail.com",
    "phone": "+91 97703 11861",
    "location": "London, UK (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, University of Oxford (2016)",
    "experience": "7 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "Agile/Waterfall",
      "Visio",
      "SQL",
      "Tableau",
      "Lucidchart",
      "Process Mapping"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 19%"
    ],
    "score": 89,
    "status": "Technical Assessment",
    "match": "High",
    "avatarInitials": "TT",
    "summary": "Motivated and results-driven professional with 7 years of experience specializing in Business Analyst implementations.",
    "atsScore": 89,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 7 years of experience, matching functional requirements. Strong skill stack in Agile/Waterfall, Visio, SQL.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Excel, JIRA"
  },
  {
    "id": "C102",
    "name": "Olivia Kamath",
    "email": "olivia.kamath85@gmail.com",
    "phone": "+91 97144 58672",
    "location": "Remote (US)",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2021)",
    "experience": "2 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "Confluence",
      "Visio",
      "Agile/Waterfall",
      "SQL",
      "Lucidchart",
      "Excel"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 19%"
    ],
    "score": 65,
    "status": "Technical Assessment",
    "match": "Low",
    "avatarInitials": "OK",
    "summary": "Motivated and results-driven professional with 2 years of experience specializing in Business Analyst implementations.",
    "atsScore": 65,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 2 years of experience, matching functional requirements. Strong skill stack in Confluence, Visio, Agile/Waterfall.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Process Mapping, JIRA"
  },
  {
    "id": "C103",
    "name": "Karen Shah",
    "email": "karen.shah33@gmail.com",
    "phone": "+91 94438 39088",
    "location": "Austin, TX",
    "education": "B.Tech/B.S. in Computer Science, Carnegie Mellon University (2020)",
    "experience": "10 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "Power BI",
      "Agile/Waterfall",
      "SQL",
      "Excel"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 27%"
    ],
    "score": 93,
    "status": "Hiring Manager Review",
    "match": "High",
    "avatarInitials": "KS",
    "summary": "Motivated and results-driven professional with 10 years of experience specializing in Business Analyst implementations.",
    "atsScore": 93,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Candidate exceeds baseline required skills and possesses premium academic background.",
    "strengths": "Possesses 10 years of experience, matching functional requirements. Strong skill stack in Power BI, Agile/Waterfall, SQL.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Visio, Lucidchart"
  },
  {
    "id": "C104",
    "name": "David Nair",
    "email": "david.nair82@gmail.com",
    "phone": "+91 97850 23441",
    "location": "Austin, TX",
    "education": "B.Tech/B.S. in Computer Science, Carnegie Mellon University (2021)",
    "experience": "4 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "JIRA",
      "Excel",
      "Process Mapping",
      "Lucidchart"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 13%"
    ],
    "score": 83,
    "status": "Offer Stage",
    "match": "Medium",
    "avatarInitials": "DN",
    "summary": "Motivated and results-driven professional with 4 years of experience specializing in Business Analyst implementations.",
    "atsScore": 83,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 4 years of experience, matching functional requirements. Strong skill stack in JIRA, Excel, Process Mapping.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Visio, Agile/Waterfall"
  },
  {
    "id": "C105",
    "name": "Arjun King",
    "email": "arjun.king35@gmail.com",
    "phone": "+91 97977 81655",
    "location": "Remote (US)",
    "education": "B.Tech/B.S. in Computer Science, University of Oxford (2020)",
    "experience": "6 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "Power BI",
      "Lucidchart",
      "Visio",
      "Confluence",
      "Tableau",
      "JIRA"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 13%"
    ],
    "score": 75,
    "status": "Technical Interview",
    "match": "Medium",
    "avatarInitials": "AK",
    "summary": "Motivated and results-driven professional with 6 years of experience specializing in Business Analyst implementations.",
    "atsScore": 75,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 6 years of experience, matching functional requirements. Strong skill stack in Power BI, Lucidchart, Visio.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Excel, Process Mapping"
  },
  {
    "id": "C106",
    "name": "Riya Singh",
    "email": "riya.singh87@gmail.com",
    "phone": "+91 92992 66214",
    "location": "Remote (US)",
    "education": "B.Tech/B.S. in Computer Science, BITS Pilani (2020)",
    "experience": "8 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "Agile/Waterfall",
      "Power BI",
      "JIRA",
      "Tableau",
      "SQL"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 28%"
    ],
    "score": 92,
    "status": "Hiring Manager Review",
    "match": "High",
    "avatarInitials": "RS",
    "summary": "Motivated and results-driven professional with 8 years of experience specializing in Business Analyst implementations.",
    "atsScore": 92,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Candidate exceeds baseline required skills and possesses premium academic background.",
    "strengths": "Possesses 8 years of experience, matching functional requirements. Strong skill stack in Agile/Waterfall, Power BI, JIRA.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Excel, Visio"
  },
  {
    "id": "C107",
    "name": "Anjali Gupta",
    "email": "anjali.gupta31@gmail.com",
    "phone": "+91 99344 59875",
    "location": "Pune, India",
    "education": "B.Tech/B.S. in Computer Science, IIT Madras (2024)",
    "experience": "4 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "Excel",
      "Process Mapping",
      "SQL",
      "Power BI",
      "Confluence",
      "JIRA",
      "Lucidchart",
      "Agile/Waterfall"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 11%"
    ],
    "score": 95,
    "status": "Applied",
    "match": "High",
    "avatarInitials": "AG",
    "summary": "Motivated and results-driven professional with 4 years of experience specializing in Business Analyst implementations.",
    "atsScore": 95,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Candidate exceeds baseline required skills and possesses premium academic background.",
    "strengths": "Possesses 4 years of experience, matching functional requirements. Strong skill stack in Excel, Process Mapping, SQL.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Visio, Tableau"
  },
  {
    "id": "C108",
    "name": "Varun Bhat",
    "email": "varun.bhat70@gmail.com",
    "phone": "+91 92631 86484",
    "location": "San Francisco, CA (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, Stanford University (2025)",
    "experience": "2 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "Lucidchart",
      "Process Mapping",
      "Power BI",
      "Confluence"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 19%"
    ],
    "score": 72,
    "status": "Applied",
    "match": "Medium",
    "avatarInitials": "VB",
    "summary": "Motivated and results-driven professional with 2 years of experience specializing in Business Analyst implementations.",
    "atsScore": 72,
    "recommendation": "Moderate Fit",
    "recommendationReasoning": "Solid resume matches baseline role experience requirements.",
    "strengths": "Possesses 2 years of experience, matching functional requirements. Strong skill stack in Lucidchart, Process Mapping, Power BI.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Excel, Visio"
  },
  {
    "id": "C109",
    "name": "Aarav Gupta",
    "email": "aarav.gupta53@gmail.com",
    "phone": "+91 93024 63791",
    "location": "Chennai, India",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2017)",
    "experience": "5 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "JIRA",
      "Agile/Waterfall",
      "Excel",
      "Tableau",
      "Process Mapping",
      "SQL",
      "Visio",
      "Confluence"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 29%"
    ],
    "score": 72,
    "status": "Applied",
    "match": "Medium",
    "avatarInitials": "AG",
    "summary": "Motivated and results-driven professional with 5 years of experience specializing in Business Analyst implementations.",
    "atsScore": 72,
    "recommendation": "Moderate Fit",
    "recommendationReasoning": "Solid resume matches baseline role experience requirements.",
    "strengths": "Possesses 5 years of experience, matching functional requirements. Strong skill stack in JIRA, Agile/Waterfall, Excel.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Lucidchart, Power BI"
  },
  {
    "id": "C110",
    "name": "Frank Lewis",
    "email": "frank.lewis46@gmail.com",
    "phone": "+91 99580 65845",
    "location": "Delhi, India",
    "education": "B.Tech/B.S. in Computer Science, BITS Pilani (2018)",
    "experience": "7 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "SQL",
      "Lucidchart",
      "Tableau",
      "Process Mapping",
      "Visio",
      "Excel",
      "Agile/Waterfall",
      "JIRA"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 17%"
    ],
    "score": 74,
    "status": "Technical Interview",
    "match": "Medium",
    "avatarInitials": "FL",
    "summary": "Motivated and results-driven professional with 7 years of experience specializing in Business Analyst implementations.",
    "atsScore": 74,
    "recommendation": "Moderate Fit",
    "recommendationReasoning": "Solid resume matches baseline role experience requirements.",
    "strengths": "Possesses 7 years of experience, matching functional requirements. Strong skill stack in SQL, Lucidchart, Tableau.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Confluence, Power BI"
  },
  {
    "id": "C111",
    "name": "Nikhil Lewis",
    "email": "nikhil.lewis84@gmail.com",
    "phone": "+91 95463 52546",
    "location": "Bangalore, India",
    "education": "B.Tech/B.S. in Computer Science, IIT Bombay (2024)",
    "experience": "4 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "Visio",
      "Tableau",
      "JIRA",
      "Excel",
      "Process Mapping"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 24%"
    ],
    "score": 69,
    "status": "Offer Stage",
    "match": "Low",
    "avatarInitials": "NL",
    "summary": "Motivated and results-driven professional with 4 years of experience specializing in Business Analyst implementations.",
    "atsScore": 69,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 4 years of experience, matching functional requirements. Strong skill stack in Visio, Tableau, JIRA.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Lucidchart, Agile/Waterfall"
  },
  {
    "id": "C112",
    "name": "Jack Bhat",
    "email": "jack.bhat62@gmail.com",
    "phone": "+91 90894 56806",
    "location": "New York, NY (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, BITS Pilani (2019)",
    "experience": "10 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "Agile/Waterfall",
      "Power BI",
      "JIRA",
      "Lucidchart",
      "Process Mapping",
      "Tableau"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 17%"
    ],
    "score": 87,
    "status": "Screening",
    "match": "High",
    "avatarInitials": "JB",
    "summary": "Motivated and results-driven professional with 10 years of experience specializing in Business Analyst implementations.",
    "atsScore": 87,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 10 years of experience, matching functional requirements. Strong skill stack in Agile/Waterfall, Power BI, JIRA.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Excel, Visio"
  },
  {
    "id": "C113",
    "name": "Olivia Choudhury",
    "email": "olivia.choudhury29@gmail.com",
    "phone": "+91 99361 57462",
    "location": "Seattle, WA",
    "education": "B.Tech/B.S. in Computer Science, University of Oxford (2016)",
    "experience": "1 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "Excel",
      "Confluence",
      "Process Mapping",
      "Tableau",
      "Visio"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 29%"
    ],
    "score": 73,
    "status": "Applied",
    "match": "Medium",
    "avatarInitials": "OC",
    "summary": "Motivated and results-driven professional with 1 years of experience specializing in Business Analyst implementations.",
    "atsScore": 73,
    "recommendation": "Moderate Fit",
    "recommendationReasoning": "Solid resume matches baseline role experience requirements.",
    "strengths": "Possesses 1 years of experience, matching functional requirements. Strong skill stack in Excel, Confluence, Process Mapping.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Lucidchart, Agile/Waterfall"
  },
  {
    "id": "C114",
    "name": "Sonia Young",
    "email": "sonia.young45@gmail.com",
    "phone": "+91 91888 42523",
    "location": "New York, NY (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, Carnegie Mellon University (2021)",
    "experience": "6 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "SQL",
      "JIRA",
      "Confluence",
      "Lucidchart",
      "Tableau",
      "Excel",
      "Process Mapping"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 22%"
    ],
    "score": 72,
    "status": "Offer Stage",
    "match": "Medium",
    "avatarInitials": "SY",
    "summary": "Motivated and results-driven professional with 6 years of experience specializing in Business Analyst implementations.",
    "atsScore": 72,
    "recommendation": "Moderate Fit",
    "recommendationReasoning": "Solid resume matches baseline role experience requirements.",
    "strengths": "Possesses 6 years of experience, matching functional requirements. Strong skill stack in SQL, JIRA, Confluence.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Visio, Agile/Waterfall"
  },
  {
    "id": "C115",
    "name": "Karan Choudhury",
    "email": "karan.choudhury53@gmail.com",
    "phone": "+91 95112 29720",
    "location": "New York, NY (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, Carnegie Mellon University (2020)",
    "experience": "9 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "Process Mapping",
      "Visio",
      "Tableau",
      "JIRA"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 30%"
    ],
    "score": 78,
    "status": "Offer Stage",
    "match": "Medium",
    "avatarInitials": "KC",
    "summary": "Motivated and results-driven professional with 9 years of experience specializing in Business Analyst implementations.",
    "atsScore": 78,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 9 years of experience, matching functional requirements. Strong skill stack in Process Mapping, Visio, Tableau.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Excel, Lucidchart"
  },
  {
    "id": "C116",
    "name": "Sonia Bhat",
    "email": "sonia.bhat58@gmail.com",
    "phone": "+91 91650 38568",
    "location": "Bangalore, India",
    "education": "B.Tech/B.S. in Computer Science, Carnegie Mellon University (2021)",
    "experience": "1 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "Process Mapping",
      "Visio",
      "SQL",
      "Excel",
      "Agile/Waterfall",
      "Power BI",
      "Tableau"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 19%"
    ],
    "score": 90,
    "status": "Technical Assessment",
    "match": "High",
    "avatarInitials": "SB",
    "summary": "Motivated and results-driven professional with 1 years of experience specializing in Business Analyst implementations.",
    "atsScore": 90,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Candidate exceeds baseline required skills and possesses premium academic background.",
    "strengths": "Possesses 1 years of experience, matching functional requirements. Strong skill stack in Process Mapping, Visio, SQL.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Lucidchart, JIRA"
  },
  {
    "id": "C117",
    "name": "Jack Harris",
    "email": "jack.harris53@gmail.com",
    "phone": "+91 99776 94776",
    "location": "London, UK (Hybrid)",
    "education": "B.Tech/B.S. in Computer Science, Carnegie Mellon University (2016)",
    "experience": "1 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "Lucidchart",
      "SQL",
      "Process Mapping",
      "Excel",
      "Visio",
      "Agile/Waterfall",
      "Confluence",
      "JIRA"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 18%"
    ],
    "score": 82,
    "status": "Screening",
    "match": "Medium",
    "avatarInitials": "JH",
    "summary": "Motivated and results-driven professional with 1 years of experience specializing in Business Analyst implementations.",
    "atsScore": 82,
    "recommendation": "Proceed",
    "recommendationReasoning": "Meets all mandatory criteria and shows strong functional competency.",
    "strengths": "Possesses 1 years of experience, matching functional requirements. Strong skill stack in Lucidchart, SQL, Process Mapping.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Power BI, Tableau"
  },
  {
    "id": "C118",
    "name": "Tara Sen",
    "email": "tara.sen61@gmail.com",
    "phone": "+91 90701 48512",
    "location": "Delhi, India",
    "education": "B.Tech/B.S. in Computer Science, IISc Bangalore (2017)",
    "experience": "6 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "JIRA",
      "Agile/Waterfall",
      "Process Mapping",
      "Lucidchart",
      "Visio"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 15%"
    ],
    "score": 62,
    "status": "Screening",
    "match": "Low",
    "avatarInitials": "TS",
    "summary": "Motivated and results-driven professional with 6 years of experience specializing in Business Analyst implementations.",
    "atsScore": 62,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 6 years of experience, matching functional requirements. Strong skill stack in JIRA, Agile/Waterfall, Process Mapping.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Excel, SQL"
  },
  {
    "id": "C119",
    "name": "Vikram Smith",
    "email": "vikram.smith24@gmail.com",
    "phone": "+91 95596 30442",
    "location": "Remote (US)",
    "education": "B.Tech/B.S. in Computer Science, MIT (2020)",
    "experience": "9 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "JIRA",
      "SQL",
      "Excel",
      "Tableau",
      "Agile/Waterfall",
      "Lucidchart",
      "Power BI"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 22%"
    ],
    "score": 65,
    "status": "Applied",
    "match": "Low",
    "avatarInitials": "VS",
    "summary": "Motivated and results-driven professional with 9 years of experience specializing in Business Analyst implementations.",
    "atsScore": 65,
    "recommendation": "Hold",
    "recommendationReasoning": "Candidate has minor skills gaps that require targeted technical screening.",
    "strengths": "Possesses 9 years of experience, matching functional requirements. Strong skill stack in JIRA, SQL, Excel.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Visio, Process Mapping"
  },
  {
    "id": "C120",
    "name": "Rohan Kulkarni",
    "email": "rohan.kulkarni53@gmail.com",
    "phone": "+91 99183 54518",
    "location": "Remote (US)",
    "education": "B.Tech/B.S. in Computer Science, IIT Madras (2018)",
    "experience": "6 years",
    "role": "Business Analyst",
    "job": "Business Analyst",
    "skills": [
      "Tableau",
      "Lucidchart",
      "Agile/Waterfall",
      "SQL"
    ],
    "projects": [
      "Enterprise Business Analyst Module",
      "Unified Operations Portal"
    ],
    "certifications": [
      "Certified Professional in Business Analyst"
    ],
    "achievements": [
      "Improved delivery workflow output by 26%"
    ],
    "score": 94,
    "status": "Hiring Manager Review",
    "match": "High",
    "avatarInitials": "RK",
    "summary": "Motivated and results-driven professional with 6 years of experience specializing in Business Analyst implementations.",
    "atsScore": 94,
    "recommendation": "Strong Proceed",
    "recommendationReasoning": "Candidate exceeds baseline required skills and possesses premium academic background.",
    "strengths": "Possesses 6 years of experience, matching functional requirements. Strong skill stack in Tableau, Lucidchart, Agile/Waterfall.",
    "weaknesses": "Lacks secondary exposure to cloud or microservice architectures.",
    "missingSkills": "Excel, Visio"
  }
];

let loadedCandidates = [];
if (typeof window !== 'undefined') {
  const stored = localStorage.getItem('smart_candidates');
  if (stored) {
    try {
      loadedCandidates = JSON.parse(stored);
    } catch (e) {
      loadedCandidates = initialSeedCandidates;
    }
  } else {
    loadedCandidates = initialSeedCandidates;
    localStorage.setItem('smart_candidates', JSON.stringify(loadedCandidates));
  }
} else {
  loadedCandidates = initialSeedCandidates;
}

export const candidates = loadedCandidates;

export function addCandidate(newCand) {
  candidates.push(newCand);
  if (typeof window !== 'undefined') {
    localStorage.setItem('smart_candidates', JSON.stringify(candidates));
  }
}

import type { Project } from "../types/projects";
import type { Stack } from "../types/stack";

export const stacks: Stack[] = [
    {
        title: "Backend Development",
        description: "Desarrollo de APIs REST, lógica empresarial y servicios escalables.",
        tools: ["Python", "PHP", "FastAPI", "Laravel"]
    },
    {
        title: "FullStack Development",
        description: "Desarrollo de aplicaciones SaaS, SPA y plataformas web.",
        tools: ["React", "Next.js", "TypeScript", "NestJS"]
    },
    {
        title: "Microservices & API Architecture",
        description: "Diseño de gateways, integración de microservicios y comunicación entre servicios.",
        tools: ["Node.js", "NestJS", "FastAPI", "RabbitMQ"]
    },
    {
        title: "DevOps & Infrastructure",
        description: "Administración de servidores, automatización de despliegues e infraestructura.",
        tools: ["Docker", "Kubernetes", "AWS", "GitHub Actions"]
    },
    {
        title: "Database Engineering",
        description: "Diseño, administración y optimización de bases de datos.",
        tools: ["PostgreSQL", "MySQL", "MongoDB", "Redis"]
    },
    {
        title: "Data Processing & Automation",
        description: "Extracción, procesamiento y automatización de grandes volúmenes de datos.",
        tools: ["Python", "PHP", "Pandas", "SQL"]
    },
    {
        title: "AI & OCR Integration",
        description: "Integración de inteligencia artificial y reconocimiento automatizado de documentos.",
        tools: ["Python", "PaddleOCR", "AI Agents", "FastAPI"]
    },
    {
        title: "Testing & Quality Assurance",
        description: "Pruebas automatizadas, validación de código y control de calidad.",
        tools: ["PyTest", "Jest", "PHPUnit", "Postman"]
    }
];

export const projects: Project[] = [
    {
        summary: "Python · Compilers & REST APIs",
        title: "Independent & Academic Software Projects",
        description:
            "Designed and developed several software solutions focused on code execution, validation, API architecture, and document processing. Built a custom compiler in Python for a domain-specific language, capable of parsing and executing more than 200 instructions with validation and error handling. Implemented a testing endpoint for programming exercises, checking expected outputs, input constraints, and required classes or libraries. Also developed a TypeScript API Gateway to centralize microservice routing and improve request management. Additionally, worked on document information extraction using OCR and AI, structuring data from credentials, certificates, and other documents. These projects strengthened my experience in backend development, software architecture, and automation.",
        url: "#"
    },
    {
        summary: "PHP · Automation & Data Processing",
        title: "Freelance Backend Development",
        description:
            "Developed backend automation solutions to improve database management, server performance, and data collection for different projects. Created a PHP script to identify and remove more than 1,000 duplicate reservations, improving server capacity and optimizing performance by 37%. Used Python to generate and insert more than 1,000 users into a relational database, reducing the time required to create test users by 90%. Also assembled a web scraping solution using PHP and Python to collect and process information from external sources. Combined these tools to improve data collection by 40%, reaching more than 10,000 accurate records per month while reducing repetitive manual operations.",
        url: "#"
    },
    {
        summary: "PHP · Web Scraping & Automation",
        title: "JatunCode · FullStack Development",
        description:
            "Worked on backend and automation tasks as part of a FullStack development experience involving PHP, Python, and relational databases. Developed a scraping solution that downloaded information from HTTP pages using native PHP and processed the collected data with Python and Pandas. The workflow included data cleaning and preparation, improving collection efficiency by 40% and handling more than 10,000 accurate records monthly. Also implemented scripts to remove over 1,000 duplicate reservations, contributing to a 37% improvement in server performance. Additionally, created a Python script to generate and register more than 1,000 test users, reducing user creation time by approximately 90%.",
        url: "#"
    },
    {
        summary: "PHP · Server Administration & Deployment",
        title: "Universidad Mayor de San Simón · Backend & DevOps",
        description:
            "Contributed to university infrastructure and backend operations by administering an OpenSUSE 21.3 web server and supporting website deployment processes. Configured DNS records, including A and CNAME entries, and managed server services through systemctl. Developed a PHP-based solution to automate the deployment process by organizing website hosts and user directories, reducing manual intervention and transferring files securely through SFTP. Also worked with Laravel scheduled tasks to automate the temporary download of university schedules, reducing the manual registration workload by 78%. In addition, implemented an algorithm for random electoral table selection and assignment, reducing manual selection processes by 58%.",
        url: "#"
    },
    {
        summary: "Python · Microservices & REST APIs",
        title: "Universidad Mayor de San Simón · Backend Development",
        description:
            "Developed backend services for university systems using Python and Node.js, focusing on API design, database integration, and microservice communication. Built a basic ORM in native Python using Psycopg and the Singleton pattern for the Teacher API, providing greater control over database operations and application logic. Integrated a data scraper into the Students API to map external information to the university database and support bulk user registration. This improvement increased the registration capacity from approximately 10 users in five minutes to more than 100 users in one minute. Also developed a centralized API Gateway that routed requests across three APIs and two frontend applications, supporting a more modular architecture.",
        url: "#"
    },
    {
        summary: "Laravel · REST APIs & React",
        title: "Rocaz Soluciones · FullStack Development",
        description:
            "Developed backend services and internal web tools using Laravel, PHP, and React, working across API implementation and frontend integration. Built RESTful APIs and coordinated frontend logic to improve communication between application layers, reducing frontend-backend latency by 30%. Focused on improving application performance, maintainability, and the organization of internal workflows. Also implemented traffic control and request throttling mechanisms to manage more than 1,000 daily network requests. These mechanisms improved system stability and reduced average response times by 25%. This experience involved connecting backend functionality with user-facing interfaces while addressing practical performance requirements and maintaining reliable communication between different parts of the application.",
        url: "#"
    },
    {
        summary: "Next.js · University Admissions Platform",
        title: "Universidad Mayor de San Simón · FullStack Development",
        description:
            "Developed a university admissions platform using Next.js and NestJS, implementing applicant-facing and administrative modules. Designed application forms with frontend and backend validation to improve data accuracy and ensure reliable submission workflows. Integrated single sign-on authentication through Keycloak and NextAuth, using NestJS guards and role-based access restrictions to manage user permissions. The authentication configuration supported more than 1,000 simultaneous users. Also developed a subsystem for creating, updating, deleting, and reviewing admission modalities through structured steps, reducing the registration process from approximately one hour to one minute. Improved the management of academic subjects and groups by centralizing operations and simplifying navigation across more than 100 subjects.",
        url: "#"
    },
    {
        summary: "Laravel · SaaS & Real-Time Management",
        title: "CodeCrafters · SaaS Development",
        description:
            "Developed features for a SaaS platform using Laravel, React, and TypeScript, focusing on contestant registration, competition management, and real-time information processing. Implemented bulk registration of groups and contestants through CSV files and spreadsheets, validating imported structures against the expected data format. This functionality supported the registration of more than 200 contestants and reduced registration time by 78%. Also developed a scoring and classification workflow that updated contestant rankings in real time as points were registered. Integrated event management features, including activity logs, login controls, and notifications, improving communication between users and administrators while reducing the need for manual database reviews.",
        url: "#"
    }
];

export const templateProjects = {
    "Python · Code Execution & API Development": {
        header: "BACKEND DEVELOPMENT",
        title: "Freelance · Python Software Development",
        github: "https://github.com/SumajCode/Microservice-Compilador",
        theme: "python",
        demoUrl: "#",
        summary: {
            header: "PROJECT OVERVIEW",
            title: "Python · Code Execution & API Development",
            description:
                "Development of backend services for code execution, automated testing and API architecture improvements.",
            tools: ["Python", "FastAPI", "Flask", "Falcon"],
            url: "#",
        },
        detail: {
            header: "PROJECT DETAILS",
            title: "Code Execution & Backend Services",
            description: `SPECIFIC DESCRIPTION:
Developed a Python-based web compiler and code execution API with server-side execution, execution time and memory measurement. Migrated services from Flask and Falcon to FastAPI, and created automated testing endpoints to validate programming exercises, inputs, expected results and required dependencies.

TECHNICAL CHALLENGES:
• Execute user-submitted code server-side while measuring resource consumption and handling execution errors safely.
• Migrate existing Flask and Falcon services to FastAPI without disrupting existing backend functionality.
• Validate programming exercises against expected outputs, input constraints, required classes and dependencies.`,
        },
        demo: {
            header: "PROJECT DEMO",
            title: "Explore Project",
            url: "#",
        },
    },
    "Python · Microservices & Database Integration": {
        header: "BACKEND DEVELOPMENT",
        title: "Universidad Mayor de San Simón · Backend Development",
        github: "https://github.com/SumajCode/MicroService-Docente",
        theme: "python",
        demoUrl: "#",
        summary: {
            header: "PROJECT OVERVIEW",
            title: "Python · Microservices & Database Integration",
            description:
                "Backend development, database persistence and integration of external data sources into university services.",
            tools: ["Python", "Node.js", "Psycopg", "PostgreSQL"],
            url: "#",
        },
        detail: {
            header: "PROJECT DETAILS",
            title: "Database Architecture & API Integration",
            description: `SPECIFIC DESCRIPTION:
Developed backend services using Python and Node.js, including a lightweight native Python ORM with Psycopg and the Singleton pattern. Integrated a data scraper into the Students API to process external documents and support bulk user registration.

TECHNICAL CHALLENGES:
• Design a lightweight ORM with direct control over database controllers and persistence logic.
• Integrate external document extraction into existing API workflows and database structures.
• Improve bulk registration processing while maintaining consistency between external data and stored records.`,
        },
        demo: {
            header: "PROJECT DEMO",
            title: "Explore Project",
            url: "#",
        },
    },
    "Laravel · Scheduled Tasks & Automation": {
        header: "BACKEND DEVELOPMENT",
        title: "JatunCode · Backend Laravel/PHP Development",
        github: "https://github.com/JatunCode/Reserva_de_aulas",
        theme: "laravel",
        demoUrl: "#",
        summary: {
            header: "PROJECT OVERVIEW",
            title: "Laravel · Scheduled Tasks & Automation",
            description:
                "Backend automation for scheduled data processing and institutional workflows using Laravel and PHP.",
            tools: ["Laravel", "PHP"],
            url: "#",
        },
        detail: {
            header: "PROJECT DETAILS",
            title: "Automated Workflows & Data Processing",
            description: `SPECIFIC DESCRIPTION:
Developed backend automation using Laravel and PHP, including scheduled data-processing tasks configured through cron jobs. Also implemented an algorithm for random selection and assignment of electoral tables, reducing reliance on manual administrative procedures.

TECHNICAL CHALLENGES:
• Schedule recurring data-processing operations through Laravel cron jobs instead of manual execution.
• Implement random electoral table assignment while preserving the required selection workflow.
• Automate administrative processes without requiring continuous manual intervention.`,
        },
        demo: {
            header: "PROJECT DEMO",
            title: "Explore Project",
            url: "#",
        },
    },
    "OpenSUSE · Server Administration & Deployment": {
        header: "DEVOPS & INFRASTRUCTURE",
        title: "Institutional & Academic Projects · Backend and DevOps",
        github: "#",
        theme: "node",
        demoUrl: "#",
        summary: {
            header: "PROJECT OVERVIEW",
            title: "OpenSUSE · Server Administration & Deployment",
            description:
                "Administration of web server infrastructure, DNS configuration, deployment automation and database connectivity.",
            tools: ["OpenSUSE", "Apache", "SFTP", "Java JDBC", "MySQL", "PHP"],
            url: "#",
        },
        detail: {
            header: "PROJECT DETAILS",
            title: "Linux Server Administration & Deployment Automation",
            description: `SPECIFIC DESCRIPTION:
Built and administered web server infrastructure using OpenSUSE, Apache and system services. Configured DNS records, automated PHP website deployments by generating host and user directories, transferred files securely through SFTP, and developed Java database connectivity using JDBC and MySQL.

TECHNICAL CHALLENGES:
• Configure DNS records, Apache services and system processes within an OpenSUSE server environment.
• Automate website deployments through host and user directory generation with secure SFTP transfers.
• Establish Java application connectivity with MySQL databases using JDBC and application interfaces.`,
        },
        demo: {
            header: "PROJECT DEMO",
            title: "Explore Project",
            url: "#",
        },
    },
    "Next.js · University Admissions Platform": {
        header: "FULLSTACK DEVELOPMENT",
        title: "Universidad Mayor de San Simón · FullStack Development",
        github: "#",
        theme: "node",
        demoUrl: "#",
        summary: {
            header: "PROJECT OVERVIEW",
            title: "Next.js · University Admissions Platform",
            description:
                "Development of university admissions workflows, authentication and administrative interfaces for applicants and staff.",
            tools: ["Next.js", "NestJS", "Keycloak", "NextAuth"],
            url: "#",
        },
        detail: {
            header: "PROJECT DETAILS",
            title: "Admissions Management & Authentication",
            description: `SPECIFIC DESCRIPTION:
Developed a university admissions platform with applicant and administrative modules. Integrated SSO using Keycloak and NextAuth, Next.js App Router and NestJS Guards. Implemented admission modality management and centralized the administration of academic subjects and groups.

TECHNICAL CHALLENGES:
• Integrate SSO authentication and role-based access control across frontend and backend applications.
• Coordinate Next.js navigation, NextAuth sessions and NestJS Guards for protected resources.
• Design multi-step admissions workflows with registration states, validation and administrative operations.`,
        },
        demo: {
            header: "PROJECT DEMO",
            title: "Explore Project",
            url: "#",
        },
    },
    "Laravel · SaaS & Contest Management": {
        header: "SAAS DEVELOPMENT",
        title: "CodeCrafters · FullStack SaaS Development",
        github: "https://github.com/RaulPsL/gestion-olimpiadas",
        theme: "laravel",
        demoUrl: "#",
        summary: {
            header: "PROJECT OVERVIEW",
            title: "Laravel · SaaS & Contest Management",
            description:
                "Development of a SaaS platform for contestant registration, spreadsheet imports and real-time score classification.",
            tools: ["Laravel", "React", "TypeScript", "CSV"],
            url: "#",
        },
        detail: {
            header: "PROJECT DETAILS",
            title: "Contestant Registration & Real-Time Classification",
            description: `SPECIFIC DESCRIPTION:
Developed bulk registration for contestant groups through CSV and spreadsheets, validating imported structures against application entities. Implemented contestant scoring and real-time classification, alongside event logs, login controls and notifications for communication between users and administrators.

TECHNICAL CHALLENGES:
• Validate spreadsheet structures and map imported records to the application's existing entities.
• Process contestant scores and update classification dynamically as new points are registered.
• Coordinate event logs, login controls and notifications across administrative and user workflows.`,
        },
        demo: {
            header: "PROJECT DEMO",
            title: "Explore Project",
            url: "#",
        },
    },
    "Laravel · REST APIs & Traffic Control": {
        header: "FULLSTACK DEVELOPMENT",
        title: "Rocaz Soluciones · FullStack Development",
        github: "#",
        theme: "laravel",
        demoUrl: "#",
        summary: {
            header: "PROJECT OVERVIEW",
            title: "Laravel · REST APIs & Traffic Control",
            description:
                "Development of internal web tools, RESTful APIs and mechanisms for application traffic management.",
            tools: ["Laravel", "PHP", "React", "REST APIs"],
            url: "#",
        },
        detail: {
            header: "PROJECT DETAILS",
            title: "API Development & Application Performance",
            description: `SPECIFIC DESCRIPTION:
Developed RESTful APIs and coordinated frontend logic for internal applications using Laravel, PHP and React. Implemented traffic control and request throttling mechanisms to manage incoming network requests and improve communication between frontend and backend services.

TECHNICAL CHALLENGES:
• Coordinate frontend and backend operations to reduce communication overhead between application layers.
• Implement request throttling to control traffic and maintain application stability under frequent requests.
• Optimize REST API response handling and internal application communication.`,
        },
        demo: {
            header: "PROJECT DEMO",
            title: "Explore Project",
            url: "#",
        },
    },
    "PHP · Web Scraping & Data Automation": {
        header: "FULLSTACK DEVELOPMENT",
        title: "JatunCode · FullStack Development",
        github: "https://github.com/JatunCode/Reserva_de_aulas",
        theme: "laravel",
        demoUrl: "#",
        summary: {
            header: "PROJECT OVERVIEW",
            title: "PHP · Web Scraping & Data Automation",
            description:
                "Development of web scraping and database automation workflows using PHP, Python and data processing tools.",
            tools: ["PHP", "Python", "Pandas", "SQL"],
            url: "#",
        },
        detail: {
            header: "PROJECT DETAILS",
            title: "Web Scraping & Database Automation",
            description: `SPECIFIC DESCRIPTION:
Developed a scraping workflow using native PHP to download files from HTTP pages, followed by Python and Pandas for data cleaning. Also automated duplicate reservation removal and generated test users through scripts connected to relational databases.

TECHNICAL CHALLENGES:
• Retrieve files from HTTP pages using native PHP and process the collected information.
• Clean and prepare scraped datasets with Python and Pandas for accurate record collection.
• Automate duplicate reservation removal and bulk test-user creation through database operations.`,
        },
        demo: {
            header: "PROJECT DEMO",
            title: "Explore Project",
            url: "#",
        },
    },
};

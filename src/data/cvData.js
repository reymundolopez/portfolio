export const cvData = {
  en: {
    metaTitle: "Reymundo López — Technical CV | Lead Software Engineer & Systems Architect",
    metaDescription: "ATS-friendly Technical CV of Reymundo López — Lead Software Engineer & Systems Architect with 15+ years of experience.",
    ui: {
      backLink: "Back to Portfolio",
      printBtn: "Print / Save ATS PDF",
      downloadPdf: "Static PDF"
    },
    header: {
      name: "Reymundo López",
      role: "Lead Software Engineer & Systems Architect",
      location: "Mexico (US Central Time)",
      email: "me@reymundolopez.com",
      phone: "+52 476 728 0600",
      website: "reymundolopez.com",
      linkedin: "linkedin.com/in/reymundolopez",
      github: "github.com/reymundolopez"
    },
    summary: {
      title: "Professional Summary",
      text: "Lead Software Engineer and Systems Architect with 15+ years of experience designing high-throughput backend services, enterprise cloud platforms, and distributed systems. Pragmatic systems designer specialized in bidirectional architectural migrations—evaluating organizational scale and operational cost to transition cleanly between microservices and modular monoliths. Proven track record architecting critical infrastructure supporting 5,000+ active enterprise IoT devices daily at 99.995% uptime, implementing biometric 2FA authentication subsystems, scaling mass-transit platforms to 5M+ daily riders, and shipping production AI developer tooling and MCP servers."
    },
    skills: {
      title: "Technical Skills",
      categories: [
        {
          label: "Architecture & System Design",
          items: "Distributed Systems, Microservices, Modular Monoliths, Bidirectional Architectural Migrations, High-Throughput RESTful APIs, Biometric 2FA Authentication, Event-Driven Systems"
        },
        {
          label: "Languages & Backend",
          items: "JavaScript (ES6+), TypeScript, Node.js, Express.js, Swift, Objective-C, Java, PHP, C, HTML5, CSS3, SQL"
        },
        {
          label: "Cloud, DevOps & Security",
          items: "Kubernetes (K8s), Docker, CI/CD (GitHub Actions), AWS (EC2, Lambda, S3, RDS), Terraform, HashiCorp Vault, Private Docker & NPM Registries, Firebase, Nginx, Linux/Ubuntu"
        },
        {
          label: "Data, Observability & AI Tooling",
          items: "Elastic Stack (ELK: Elasticsearch, Logstash, Kibana), PostgreSQL, MySQL, MongoDB, Redis, Enterprise ETL, Model Context Protocol (MCP), CLI Tooling, Agentic AI Workflows, SDLC Automation"
        }
      ]
    },
    experience: {
      title: "Professional Experience",
      roles: [
        {
          heading: "Lead Software Engineer — Coforge (formerly Encora Inc.) | Dec 2021 – Present | Remote",
          subline: "Enterprise IoT Hardware Fleet & Security Infrastructure",
          bullets: [
            {
              lead: "Enterprise Device Scale (5,000+ Daily Devices):",
              text: "Architect and maintain core APIs and backend subsystems powering 5,000+ active enterprise client IoT terminals daily at 99.995% uptime."
            },
            {
              lead: "Biometric 2FA Authentication Subsystem:",
              text: "Designed and implemented a multi-factor authentication (2FA) mechanism leveraging native FaceID and peer-to-peer verification flows, eliminating dependence on third-party authenticator apps."
            },
            {
              lead: "Internal Developer Tooling & AI Skills:",
              text: "Built and deployed custom AI-assisted development skills and automated workflows, standardizing business logic execution and eliminating repetitive engineering overhead."
            },
            {
              lead: "Full-Lifecycle SDLC Traceability:",
              text: "Automated end-to-end SDLC tracking linking issue creation directly to Git branching strategies, commit conventions, PR templates, and CI/CD validation gates."
            },
            {
              lead: "Enterprise CI/CD & Security Pipelines:",
              text: "Architected automated build and deployment pipelines integrating HashiCorp Vault secrets management, private Docker registries, internal NPM package registries, and enterprise SSO."
            },
            {
              lead: "Kubernetes Orchestration & Observability:",
              text: "Containerized full-stack services with Docker for zero-downtime Kubernetes (K8s) deployments and deployed Elastic Stack (ELK) for centralized telemetry and proactive monitoring."
            }
          ]
        },
        {
          heading: "Senior Software Architect / Full-Stack Engineer — Hatch Startups (Mi Compa Seguros & iSana Health) | May 2021 – Oct 2021 | Remote",
          subline: "Cloud Architecture & Venture Engineering",
          bullets: [
            {
              lead: "System Design & Architecture Governance:",
              text: "Guided core system architecture, load-handling strategies, infrastructure automation, and technical trade-offs across InsurTech and HealthTech ventures."
            },
            {
              lead: "Cloud & Backend Engineering (Mi Compa Seguros):",
              text: "Developed full-stack features and backend services using React, AWS EC2, AWS Lambda, managed MySQL, and Terraform to meet strict launch timelines."
            },
            {
              lead: "CI/CD & Cloud Automation (iSana Health):",
              text: "Built and automated the web platform on Firebase and React with end-to-end GitHub Actions CI/CD pipelines for production releases and real-time data synchronization."
            }
          ]
        },
        {
          heading: "Software Architect & Senior Engineer — Anexinet (acquired Propelics) | Jun 2018 – Apr 2021 | Remote / León, Mexico",
          subline: "Enterprise Cloud Modernization & Microservices Architecture",
          bullets: [
            {
              lead: "Monolith-to-Kubernetes Modernization:",
              text: "Co-led architectural decoupling of a large-scale monolithic application into domain-driven microservices, migrating workloads from single AWS EC2 instances to multi-node Kubernetes (K8s) clusters."
            },
            {
              lead: "High-Volume Data Transformation & API Facades:",
              text: "Built high-throughput backend services ingesting, processing, and transforming enterprise datasets into optimized formats for heterogeneous mobile clients."
            },
            {
              lead: "Security & Auth Layer Segregation:",
              text: "Designed distinct architectural layers separating authentication and authorization concerns from core data processing to bypass legacy authentication bottlenecks."
            },
            {
              lead: "Enterprise Mobility & Acquisition Transition (Propelics):",
              text: "Joined Propelics delivering mobile clients for US enterprise accounts; retained and promoted to Software Architect post-acquisition by Anexinet to lead cloud modernization."
            }
          ]
        },
        {
          heading: "Senior Mobile App Engineer — Unosquare | Nov 2014 – Jun 2018 | León, Mexico",
          subline: "Mass Transit Mobile Payments & Ticketing",
          bullets: [
            {
              lead: "High-Scale Transit Platform (5M+ Daily Trips):",
              text: "Owned end-to-end mobile development of the Trip Planner engine on iOS and Android for the Chicago transit system (Ventra / CTA / Metra), serving 5M+ daily riders."
            },
            {
              lead: "First-Wave Apple Pay Integration:",
              text: "Implemented one of the earliest large-scale Apple Pay contactless mobile payment flows with sub-second fare validation and digital transit card management."
            },
            {
              lead: "Shared Runtime Architecture:",
              text: "Maintained a shared JavaScript business logic layer across iOS, Android, and backend services, ensuring consistent validation and accelerating cross-platform delivery."
            },
            {
              lead: "Industrial Telemetry & Tracking Client:",
              text: "Developed a native iOS application (Objective-C and Swift) for a North American forestry client featuring GPS telemetry, driver route logging, and automated compensation calculations."
            }
          ]
        },
        {
          heading: "Earlier Engineering & Academic Roles — ITexico, Babker, Universidad De La Salle Bajío, HDI Seguros | 2008 – 2014 | Mexico",
          subline: "Mobile Training, Backend Engineering & University Instruction",
          bullets: [
            {
              lead: "ITexico (2012 – 2014):",
              text: "Senior Mobile App Developer & Certified Technical Instructor delivering official cross-platform certification courses (TCD, TCE, TCAD)."
            },
            {
              lead: "Consulting Technologies & Babker (2010 – 2012):",
              text: "Core backend engineer on babker.com using CodeIgniter, Zend, Gearman, PHP, and Nginx asynchronous long-polling connections."
            },
            {
              lead: "Universidad De La Salle Bajío (2009):",
              text: "Operating Systems Lecturer teaching undergraduate computer science students Linux server administration, network protocols, and kernel compilation."
            },
            {
              lead: "KSP & Consulting Tech (2008 – 2010):",
              text: "Enterprise .NET developer building policy and database systems for HDI Seguros."
            }
          ]
        }
      ]
    },
    projects: {
      title: "Selected Projects",
      items: [
        {
          heading: "AakPay MX — Creator & Lead Systems Architect | Hackatón México (pey, SpaceX Super Intelligence, AI Builders México)",
          subline: "Zero-Fee CoDi Payment Platform & MCP Server for AI Agents (aakpaymx.reymundolopez.com)",
          bullets: [
            {
              lead: "Zero-Fee CoDi Payments:",
              text: "Built a live payment platform allowing businesses and individuals in Mexico to pay or collect via CoDi using only a phone number—with zero app install and zero transaction fees."
            },
            {
              lead: "Business Payment Workflows:",
              text: "Implemented instant CoDi payment links, direct batch payouts, cash-on-delivery (COD) collection, and employee expense request workflows."
            },
            {
              lead: "AI Agent Integration (CLI + MCP Server):",
              text: "Engineered a native CLI and Model Context Protocol (MCP) server so LLMs and AI coding agents integrate AakPay MX payment capabilities into codebases autonomously."
            }
          ]
        }
      ]
    },
    education: {
      title: "Education & Certifications",
      items: [
        {
          lead: "Master's Degree in Web Technology:",
          text: "Universidad De La Salle Bajío (2009 – 2010)"
        },
        {
          lead: "Web Technology Specialist:",
          text: "Universidad De La Salle Bajío (2008 – 2009)"
        },
        {
          lead: "B.S. in Computer Systems Engineering (ISC):",
          text: "Instituto Tecnológico de León (2002 – 2007)"
        },
        {
          lead: "GenAI Training Path:",
          text: "Agentic Track, Technical Track & Foundational (Coursera)"
        },
        {
          lead: "Appcelerator Certifications:",
          text: "Titanium Certified Mobile Developer (TCMD), Titanium Certified Expert Level 2 (TCE), and Titanium Certified Instructor (TCI)"
        }
      ]
    }
  },

  es: {
    metaTitle: "Reymundo López — CV Técnico | Lead Software Engineer & Arquitecto de Sistemas",
    metaDescription: "CV técnico optimizado para ATS de Reymundo López — Lead Software Engineer & Arquitecto de Sistemas con más de 15 años de experiencia.",
    ui: {
      backLink: "Volver al Portafolio",
      printBtn: "Imprimir / Guardar PDF ATS",
      downloadPdf: "PDF Estático"
    },
    header: {
      name: "Reymundo López",
      role: "Lead Software Engineer & Arquitecto de Sistemas",
      location: "México (Horario Central de EE. UU.)",
      email: "me@reymundolopez.com",
      phone: "+52 476 728 0600",
      website: "reymundolopez.com",
      linkedin: "linkedin.com/in/reymundolopez",
      github: "github.com/reymundolopez"
    },
    summary: {
      title: "Resumen Profesional",
      text: "Lead Software Engineer y Arquitecto de Sistemas con más de 15 años de experiencia diseñando servicios backend de alto rendimiento, plataformas empresariales en la nube y sistemas distribuidos. Especialista pragmático en migraciones arquitectónicas bidireccionales—evaluando escala organizacional y costo operativo para transicionar limpiamente entre microservicios y monolitos modulares. Trayectoria comprobada operando infraestructura crítica para más de 5,000 dispositivos IoT diarios con 99.995% de disponibilidad, subsistemas de autenticación biométrica 2FA, plataformas de transporte masivo para más de 5M de viajes diarios y herramientas de desarrollo con IA y servidores MCP."
    },
    skills: {
      title: "Habilidades Técnicas",
      categories: [
        {
          label: "Arquitectura y Diseño de Sistemas",
          items: "Sistemas Distribuidos, Microservicios, Monolitos Modulares, Migraciones Arquitectónicas Bidireccionales, APIs REST de Alto Rendimiento, Autenticación Biométrica 2FA, Sistemas Orientados a Eventos"
        },
        {
          label: "Lenguajes y Backend",
          items: "JavaScript (ES6+), TypeScript, Node.js, Express.js, Swift, Objective-C, Java, PHP, C, HTML5, CSS3, SQL"
        },
        {
          label: "Cloud, DevOps y Seguridad",
          items: "Kubernetes (K8s), Docker, CI/CD (GitHub Actions), AWS (EC2, Lambda, S3, RDS), Terraform, HashiCorp Vault, Registros Privados Docker/NPM, Firebase, Nginx, Linux/Ubuntu"
        },
        {
          label: "Datos, Observabilidad y Tooling de IA",
          items: "Elastic Stack (ELK: Elasticsearch, Logstash, Kibana), PostgreSQL, MySQL, MongoDB, Redis, ETL Empresarial, Model Context Protocol (MCP), Herramientas CLI, Flujos Agentic AI, Automatización SDLC"
        }
      ]
    },
    experience: {
      title: "Experiencia Profesional",
      roles: [
        {
          heading: "Lead Software Engineer — Coforge (antes Encora Inc.) | Dic 2021 – Presente | Remoto",
          subline: "Flota Empresarial IoT e Infraestructura de Seguridad",
          bullets: [
            {
              lead: "Escala Empresarial de Dispositivos (5,000+ Diarios):",
              text: "Arquitectura y mantenimiento de APIs centrales y subsistemas backend que operan más de 5,000 terminales IoT empresariales activas al día con 99.995% de disponibilidad."
            },
            {
              lead: "Subsistema de Autenticación Biométrica 2FA:",
              text: "Diseño e implementación de un mecanismo de autenticación multifactor (2FA) basado en FaceID nativo y verificación peer-to-peer, eliminando la dependencia de apps autenticadoras de terceros."
            },
            {
              lead: "Tooling Interno y Skills de IA para Desarrolladores:",
              text: "Construcción y despliegue de skills de desarrollo asistido por IA y flujos automatizados para estandarizar lógica de negocio y eliminar trabajo repetitivo."
            },
            {
              lead: "Trazabilidad SDLC de Ciclo Completo:",
              text: "Automatización de trazabilidad SDLC de punta a punta conectando creación de issues con estrategias de ramas Git, convenciones de commits, plantillas de PR y compuertas CI/CD."
            },
            {
              lead: "Pipelines Empresariales de CI/CD y Seguridad:",
              text: "Arquitectura de pipelines automatizados integrando gestión de secretos con HashiCorp Vault, registros privados de Docker y NPM, y SSO empresarial."
            },
            {
              lead: "Orquestación Kubernetes y Observabilidad:",
              text: "Contenerización de servicios full-stack con Docker para despliegues sin caídas en Kubernetes (K8s) y despliegue de Elastic Stack (ELK) para telemetría centralizada."
            }
          ]
        },
        {
          heading: "Senior Software Architect / Full-Stack Engineer — Hatch Startups (Mi Compa Seguros & iSana Health) | May 2021 – Oct 2021 | Remoto",
          subline: "Arquitectura Cloud e Ingeniería de Ventures",
          bullets: [
            {
              lead: "Diseño de Sistemas y Gobierno Arquitectónico:",
              text: "Definición de arquitectura central, estrategias de carga, automatización de infraestructura y decisiones técnicas en productos InsurTech y HealthTech."
            },
            {
              lead: "Ingeniería Cloud y Backend (Mi Compa Seguros):",
              text: "Desarrollo de funcionalidades full-stack y servicios backend con React, AWS EC2, AWS Lambda, MySQL administrado y Terraform cumpliendo fechas estrictas de lanzamiento."
            },
            {
              lead: "CI/CD y Automatización Cloud (iSana Health):",
              text: "Construcción de plataforma web en Firebase y React con pipelines completos en GitHub Actions para despliegues automáticos a producción y sincronización en tiempo real."
            }
          ]
        },
        {
          heading: "Software Architect & Senior Engineer — Anexinet (adquirió Propelics) | Jun 2018 – Abr 2021 | Remoto / León, México",
          subline: "Modernización Cloud Empresarial y Arquitectura de Microservicios",
          bullets: [
            {
              lead: "Modernización de Monolito a Kubernetes:",
              text: "Co-liderazgo en el desacoplamiento de un monolito de gran escala hacia microservicios orientados a dominio, migrando de instancias EC2 únicas a clústeres multi-nodo en Kubernetes (K8s)."
            },
            {
              lead: "Transformación de Datos de Alto Volumen y API Facades:",
              text: "Desarrollo de servicios backend de alto rendimiento para ingesta, procesamiento y transformación de grandes volúmenes de datos hacia clientes móviles heterogéneos."
            },
            {
              lead: "Segregación de Capas de Seguridad y Autenticación:",
              text: "Diseño de capas arquitectónicas para aislar autenticación y autorización del procesamiento de datos, resolviendo bloqueos de sistemas legados."
            },
            {
              lead: "Movilidad Empresarial y Transición post-Adquisición (Propelics):",
              text: "Ingreso en Propelics entregando clientes móviles empresariales en EE. UU.; retenido y promovido a Software Architect tras la adquisición por Anexinet para liderar modernización cloud."
            }
          ]
        },
        {
          heading: "Senior Mobile App Engineer — Unosquare | Nov 2014 – Jun 2018 | León, México",
          subline: "Pagos Móviles y Boletaje de Transporte Masivo",
          bullets: [
            {
              lead: "Plataforma de Transporte de Alta Escala (5M+ Viajes Diarios):",
              text: "Desarrollo móvil de punta a punta del motor Trip Planner en iOS y Android para el sistema de transporte de Chicago (Ventra / CTA / Metra) con más de 5M de usuarios diarios."
            },
            {
              lead: "Integración de Apple Pay de Primera Generación:",
              text: "Implementación de uno de los primeros flujos de pago móvil sin contacto con Apple Pay a gran escala, validación de tarifas en subsegundos y gestión digital de tarjetas."
            },
            {
              lead: "Arquitectura de Runtime Compartido:",
              text: "Mantenimiento de una capa compartida de lógica de negocio en JavaScript ejecutada en iOS, Android y backend para garantizar validaciones consistentes."
            },
            {
              lead: "Cliente Móvil de Telemetría Industrial:",
              text: "Desarrollo de aplicación nativa en iOS (Objective-C y Swift) para cliente forestal norteamericano con telemetría GPS, registro de rutas y cálculo automático de compensaciones."
            }
          ]
        },
        {
          heading: "Experiencia Temprana y Academia — ITexico, Babker, Universidad De La Salle Bajío, HDI Seguros | 2008 – 2014 | México",
          subline: "Capacitación Móvil, Ingeniería Backend y Docencia Universitaria",
          bullets: [
            {
              lead: "ITexico (2012 – 2014):",
              text: "Senior Mobile App Developer e Instructor Técnico Certificado impartiendo cursos oficiales de certificación multiplataforma (TCD, TCE, TCAD)."
            },
            {
              lead: "Consulting Technologies & Babker (2010 – 2012):",
              text: "Ingeniero backend principal en babker.com con CodeIgniter, Zend, Gearman, PHP y conexiones asíncronas long-polling en Nginx."
            },
            {
              lead: "Universidad De La Salle Bajío (2009):",
              text: "Catedrático de Sistemas Operativos impartiendo administración de servidores Linux, protocolos de red y compilación de kernel."
            },
            {
              lead: "KSP & Consulting Tech (2008 – 2010):",
              text: "Desarrollador empresarial .NET construyendo sistemas de pólizas y bases de datos para HDI Seguros."
            }
          ]
        }
      ]
    },
    projects: {
      title: "Proyectos Destacados",
      items: [
        {
          heading: "AakPay MX — Creador y Arquitecto Principal | Hackatón México (pey, SpaceX Super Intelligence, AI Builders México)",
          subline: "Plataforma de Pagos CoDi Sin Comisiones y Servidor MCP para Agentes de IA (aakpaymx.reymundolopez.com)",
          bullets: [
            {
              lead: "Pagos CoDi Sin Comisiones:",
              text: "Plataforma en vivo que permite a empresas y personas en México pagar o cobrar vía CoDi solo con su número telefónico, sin instalar aplicaciones y con cero comisiones."
            },
            {
              lead: "Flujos de Cobro y Dispersión Empresarial:",
              text: "Implementación de enlaces instantáneos CoDi, dispersión masiva de pagos, cobro contra entrega (COD) y solicitudes de gastos para empleados."
            },
            {
              lead: "Integración para Agentes de IA (CLI + Servidor MCP):",
              text: "Desarrollo de CLI nativo y servidor Model Context Protocol (MCP) para que LLMs y agentes de código integren pagos AakPay MX automáticamente."
            }
          ]
        }
      ]
    },
    education: {
      title: "Educación y Certificaciones",
      items: [
        {
          lead: "Maestría en Tecnología Web:",
          text: "Universidad De La Salle Bajío (2009 – 2010)"
        },
        {
          lead: "Especialidad en Tecnología Web:",
          text: "Universidad De La Salle Bajío (2008 – 2009)"
        },
        {
          lead: "Ingeniería en Sistemas Computacionales (ISC):",
          text: "Instituto Tecnológico de León (2002 – 2007)"
        },
        {
          lead: "Ruta de Especialización GenAI:",
          text: "Agentic Track, Technical Track & Foundational (Coursera)"
        },
        {
          lead: "Certificaciones Appcelerator:",
          text: "Titanium Certified Mobile Developer (TCMD), Titanium Certified Expert Level 2 (TCE) y Titanium Certified Instructor (TCI)"
        }
      ]
    }
  }
};

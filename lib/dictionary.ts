export type Language = 'es' | 'en';

export const dictionary = {
    es: {
        header: {
            services: 'Servicios',
            about: 'Nosotros',
            projects: 'Casos de Éxito',
            contact: 'Contacto',
            startProject: 'Empezar Proyecto',
        },
        hero: {
            clients: '+200 Clientes Satisfechos',
            title: {
                line1: 'Impulsa',
                line2: 'tu',
                span: 'marca',
            },
            ticker: [
                "BRANDING", "SITIOS WEB", "APPS", "ADS", "REDES SOCIALES",
                "BRANDING", "SITIOS WEB", "APPS", "ADS", "REDES SOCIALES"
            ],
            description: 'Socio estratégico en diseño y tecnología, especializado en el desarrollo de Apps móviles, plataformas web y branding empresarial de alto impacto.',
            cta: {
                text: 'Ver servicios',
                hover: 'Ver servicios'
            }
        },
        footer: {
            tagline: 'Transformando ideas en experiencias digitales.',
            contact: 'Contacto',
            socials: 'Redes Sociales',
            legal: 'Todos los derechos reservados.',
            privacy: 'Política de Privacidad',
            terms: 'Términos y Condiciones',
            mainOffice: 'Oficina Principal',
            directSupport: 'Soporte Directo',
            globalAttention: 'Atención Global',
            hub: '24/7 Digital Hub',
            followUs: 'Síguenos'
        },
        services: {
            title: {
                line1: 'Soluciones',
                span: 'integradas'
            },
            description: 'No ofrecemos servicios aislados. Construimos un ecosistema donde el diseño, la tecnología y el marketing trabajan en sincronía total.',
            cta: 'Descubre la Sincronía Total',
            items: [
                {
                    step: '01',
                    title: 'Diseño de Marca',
                    tag: 'La Esencia',
                    description: 'Creamos el ADN visual de tu negocio. Sin una base de diseño sólida, el desarrollo no tiene alma.'
                },
                {
                    step: '02',
                    title: 'Desarrollo Web & App',
                    tag: 'La Estructura',
                    description: 'Transformamos el diseño en plataformas de alto rendimiento. Construimos el motor que impulsa tu marca.'
                },
                {
                    step: '03',
                    title: 'Marketing Digital',
                    tag: 'El Impulso',
                    description: 'Hacemos que tu plataforma llegue a la audiencia correcta. Cerramos el círculo con crecimiento real.'
                }
            ]
        },
        featuredProjects: {
            title: {
                line1: 'Casos de',
                span: 'Éxito',
                badge: 'Impacto Real'
            },
            viewAll: 'Ver todos los proyectos...',
            cta: 'Ver todos los proyectos',
            items: [
                {
                    id: 1,
                    title: 'Tiendas E-commerce',
                    subtitle: 'Ventas online optimizadas y seguras',
                },
                {
                    id: 2,
                    title: 'Identidad Corporativa',
                    subtitle: 'Branding que deja huella',
                },
                {
                    id: 3,
                    title: 'Apps Móviles',
                    subtitle: 'Experiencias nativas innovadoras',
                },
                {
                    id: 4,
                    title: 'Marketing Digital',
                    subtitle: 'Crecimiento exponencial en redes',
                }
            ]
        },
        testimonials: {
            title: 'Testimonios',
            badge: 'Resultados',
            items: [
                {
                    text: '"La arquitectura digital que diseñaron para nosotros no solo es estéticamente impecable, sino que ha duplicado nuestra tasa de conversión en solo 3 meses."',
                    name: 'Sarah Chen',
                    role: 'Marketing Director, TechFlow',
                },
                {
                    text: '"La automatización y el ecosistema diseñado por Evantra nos ahorró más de 20 horas semanales. Nuestra presencia digital ahora proyecta verdadera autoridad."',
                    name: 'Marcus Rodriguez',
                    role: 'Product Lead, GrowthLab',
                },
                {
                    text: '"ROI increíble. La infraestructura escalable que construyeron se pagó sola en el primer mes de implementación. Son verdaderos arquitectos digitales."',
                    name: 'Emma Thompson',
                    role: 'Founder, Digital Ventures',
                },
                {
                    text: '"Desde el concepto hasta el despliegue final en tiempo récord. Su enfoque en la ingeniería de precisión es un cambio total de juego para nosotros."',
                    name: 'Alex Morgan',
                    role: 'Creative Director, Apex Studios',
                },
                {
                    text: '"El análisis y la distribución multicanal son fenomenales. Es la mejor inversión estratégica que hemos realizado este año."',
                    name: 'Priya Patel',
                    role: 'Head of Marketing, InnovateCorp',
                }
            ]
        },
        contactPage: {
            startProjectTag: 'Inicia tu Proyecto',
            title: {
                line1: '¿Cómo prefieres',
                span: 'contactarnos?'
            },
            formButton: {
                title: 'Llenar Formulario',
                description: 'Responde unas preguntas rápidas y nuestro equipo te contactará pronto.',
                cta: 'Empezar Ahora'
            },
            whatsappButton: {
                title: 'WhatsApp Directo',
                description: '¿Necesitas una respuesta inmediata? Conversa con nosotros ahora.',
                cta: 'Chatear ahora'
            },
            form: {
                back: 'Volver',
                title: {
                    line1: 'Cuéntanos',
                    span: 'sobre tu idea'
                },
                description: 'Estamos listos para transformar tus conceptos en realidades digitales excepcionales.',
                nameLabel: 'Tu Nombre',
                namePlaceholder: 'Nombre completo',
                emailLabel: 'Email Corporativo',
                emailPlaceholder: 'hola@empresa.com',
                messageLabel: 'Mensaje',
                messagePlaceholder: 'Breve descripción de tu proyecto...',
                submit: 'Enviar Ahora',
                formTitle: 'Cuéntanos', // Added for backwards compatibility/simplicity
                formSpan: 'sobre tu idea'
            },
            success: {
                title: '¡Gracias, ',
                message: 'Hemos recibido tu mensaje. Te contactaremos en menos de 24 horas.',
                back: 'Volver al inicio'
            }
        },
        caseStudiesPage: {
            title: {
                line1: 'Casos de',
                span: 'Éxito'
            },
            description: 'Explora nuestra trayectoria a través de proyectos que han transformado marcas y experiencias digitales.',
            categories: {
                all: 'Todos los Proyectos',
                web: 'Sitios Web',
                apps: 'Aplicaciones',
                branding: 'Branding'
            },
            emptyState: 'No hay proyectos en esta categoría todavía.',
            items: [
                {
                    id: 1,
                    title: 'Minimalist E-commerce',
                    category: 'Sitios Web',
                    categoryKey: 'web',
                    description: 'Una plataforma de venta online con enfoque en la experiencia de usuario y diseño minimalista.',
                    client: 'Nordic Home'
                },
                {
                    id: 2,
                    title: 'Fintech Mobile App',
                    category: 'Aplicaciones',
                    categoryKey: 'apps',
                    description: 'Aplicación revolucionaria para la gestión de finanzas personales con dashboards interactivos.',
                    client: 'FlowPay'
                },
                {
                    id: 3,
                    title: 'Rebranding Identidad',
                    category: 'Branding',
                    categoryKey: 'branding',
                    description: 'Rediseño completo de la identidad visual para una firma de arquitectura moderna.',
                    client: 'Studio Arq'
                },
                {
                    id: 4,
                    title: 'Agencia Digital Pro',
                    category: 'Sitios Web',
                    categoryKey: 'web',
                    description: 'Sitio web corporativo de alto impacto con animaciones fluidas y optimización SEO.',
                    client: 'Nexus Digital'
                },
                {
                    id: 5,
                    title: 'Social Connect',
                    category: 'Aplicaciones',
                    categoryKey: 'apps',
                    description: 'Plataforma social enfocada en comunidades locales y eventos en tiempo real.',
                    client: 'Localize'
                },
                {
                    id: 6,
                    title: 'Luxury Brand Identity',
                    category: 'Branding',
                    categoryKey: 'branding',
                    description: 'Concepto de marca premium para una línea de cosméticos orgánicos de lujo.',
                    client: 'Aura Beauty'
                }
            ]
        },
        aboutPage: {
            hero: {
                label: 'Nosotros',
                title: {
                    line1: 'Más que una agencia,',
                    span: 'somos tu socio estratégico.'
                },
                description: 'En Evantra, fusionamos diseño, tecnología y estrategia para construir marcas que no solo se ven bien, sino que funcionan y escalan.',
                scrollLabel: 'Descubre más'
            },
            skills: {
                label: 'Habilidades y Experiencia',
                title: {
                    line1: 'Dominio técnico',
                    span: 'al servicio de tu marca.'
                },
                description: 'No solo diseñamos bonito; construimos sistemas robustos y escalables. Nuestra experticia abarca todo el ciclo de vida digital, asegurando que cada pieza funcione en perfecta armonía.',
                design: 'Diseño',
                marketing: 'Marketing',
                development: 'Desarrollo'
            },
            pillars: {
                prefix: 'Nuestros',
                main: 'Fundamentos',
                suffix: 'Pilares',
                items: [
                    { title: "Innovación", desc: "Constantemente explorando nuevas tecnologías y tendencias para mantenerte a la vanguardia." },
                    { title: "Transparencia", desc: "Procesos claros, comunicación abierta y honestidad radical en cada etapa." },
                    { title: "Excelencia", desc: "No nos conformamos con 'bueno'. Buscamos lo excepcional en cada pixel y línea de código." },
                    { title: "Impacto", desc: "Diseñamos pensando en resultados medibles y un retorno de inversión real para tu negocio." }
                ]
            },
            stats: [
                { number: "5+", label: "Años de Experiencia" },
                { number: "50+", label: "Proyectos Exitosos" },
                { number: "100%", label: "Compromiso" },
                { number: "24/7", label: "Soporte Dedicado" }
            ],
            cta: {
                title: {
                    line1: '¿Listo para crear algo',
                    span: 'extraordinario?'
                },
                description: 'Tu visión merece ser ejecutada con maestría. Conozcamos tu proyecto y llevemos tu marca al siguiente nivel.',
                button: 'Ver servicios'
            }
        },
        servicesPage: {
            hero: {
                title: {
                    prefix: "De la",
                    accent: "idea",
                    connector: "al",
                    italic: "impacto",
                    suffix: "real."
                },
                description: "Entendemos que una marca sin tecnología se queda atrás y un sitio web sin marketing no se ve, por eso nuestro proceso está conectado.",
                servicesList: {
                    design: "Diseño",
                    development: "Desarrollo",
                    marketing: "Marketing"
                }
            },
            hub: {
                label: "Evantra Hub",
                title: {
                    line1: "Sincronía",
                    line2: "Total"
                },
                items: {
                    design: "DISEÑO",
                    development: "DESARROLLO",
                    marketing: "MARKETING"
                }
            },
            phases: {
                phase1: {
                    label: "Fase 1",
                    title: "Diseño",
                    description: {
                        text: "Diseñamos con un",
                        highlight: "propósito"
                    }
                },
                phase2: {
                    label: "Fase 2",
                    title: "Desarrollo",
                    description: {
                        line1: "Implementamos las",
                        line2: "tecnologías necesarias"
                    },
                    terminal: {
                        line1: 'evantra project --init "BrandSystem_v1"',
                        line2: '[EXEC] Inyectando valores estratégicos...',
                        line3: '[INFO] Mapeando topología de ecosistema...',
                        line4: '✔ Análisis de competencia completado.',
                        line5: '[BUILD] Generando guías de marca dinámicas...',
                        line6: 'Success! Identidad desplegada en el Hub.'
                    }
                },
                phase3: {
                    label: "Fase 3",
                    title: "Marketing",
                    description: {
                        line1: "Ejecutamos estrategias de",
                        line2: "crecimiento de marca"
                    }
                }
            },
            cta: {
                label: "¿Tienes un proyecto?",
                title: "Hablemos.",
                description: {
                    text: "Estamos listos para transformar tu visión en",
                    highlight: "resultados concretos."
                },
                button: "Iniciar el Viaje"
            }
        },
        // Add more sections as needed
    },
    en: {
        header: {
            services: 'Services',
            about: 'About Us',
            projects: 'Case Studies',
            contact: 'Contact',
            startProject: 'Start Project',
        },
        hero: {
            clients: '+200 Satisfied Clients',
            title: {
                line1: 'Boost',
                line2: 'your',
                span: 'brand',
            },
            ticker: [
                "BRANDING", "WEBSITES", "APPS", "ADS", "SOCIAL MEDIA",
                "BRANDING", "WEBSITES", "APPS", "ADS", "SOCIAL MEDIA"
            ],
            description: 'Strategic partner in design and technology, specialized in mobile App development, web platforms, and high-impact corporate branding.',
            cta: {
                text: 'View Services',
                hover: 'View Services'
            }
        },
        services: {
            title: {
                line1: 'Solutions',
                span: 'integrated'
            },
            description: 'We don\'t offer isolated services. We build an ecosystem where design, technology, and marketing work in total synchrony.',
            cta: 'Discover Total Synchrony',
            items: [
                {
                    step: '01',
                    title: 'Brand Design',
                    tag: 'The Essence',
                    description: 'We create the visual DNA of your business. Without a solid design foundation, development has no soul.'
                },
                {
                    step: '02',
                    title: 'Web & App Development',
                    tag: 'The Structure',
                    description: 'We transform design into high-performance platforms. We build the engine that drives your brand.'
                },
                {
                    step: '03',
                    title: 'Digital Marketing',
                    tag: 'The Momentum',
                    description: 'We make your platform reach the right audience. We close the circle with real growth.'
                }
            ]
        },
        featuredProjects: {
            title: {
                line1: 'Cases of',
                span: 'Success',
                badge: 'Real Impact'
            },
            viewAll: 'View all projects...',
            cta: 'View all projects',
            items: [
                {
                    id: 1,
                    title: 'E-commerce Stores',
                    subtitle: 'Optimized and secure online sales',
                },
                {
                    id: 2,
                    title: 'Corporate Identity',
                    subtitle: 'Branding that leaves a mark',
                },
                {
                    id: 3,
                    title: 'Mobile Apps',
                    subtitle: 'Innovative native experiences',
                },
                {
                    id: 4,
                    title: 'Digital Marketing',
                    subtitle: 'Exponential growth in networks',
                }
            ]
        },
        testimonials: {
            title: 'Testimonials',
            badge: 'Results',
            items: [
                {
                    text: '"The digital architecture they designed for us is not only aesthetically impeccable, but has doubled our conversion rate in just 3 months."',
                    name: 'Sarah Chen',
                    role: 'Marketing Director, TechFlow',
                },
                {
                    text: '"The automation and ecosystem designed by Evantra saved us over 20 hours a week. Our digital presence now projects true authority."',
                    name: 'Marcus Rodriguez',
                    role: 'Product Lead, GrowthLab',
                },
                {
                    text: '"Incredible ROI. The scalable infrastructure they built paid for itself in the first month of implementation. They are true digital architects."',
                    name: 'Emma Thompson',
                    role: 'Founder, Digital Ventures',
                },
                {
                    text: '"From concept to final deployment in record time. Their focus on precision engineering is a total game changer for us."',
                    name: 'Alex Morgan',
                    role: 'Creative Director, Apex Studios',
                },
                {
                    text: '"The analysis and multi-channel distribution are phenomenal. It is the best strategic investment we have made this year."',
                    name: 'Priya Patel',
                    role: 'Head of Marketing, InnovateCorp',
                }
            ]
        },
        contactPage: {
            startProjectTag: 'Start Your Project',
            title: {
                line1: 'How do you prefer',
                span: 'to contact us?'
            },
            formButton: {
                title: 'Fill out Form',
                description: 'Answer a few quick questions and our team will contact you soon.',
                cta: 'Start Now'
            },
            whatsappButton: {
                title: 'Direct WhatsApp',
                description: 'Need an immediate response? Chat with us now.',
                cta: 'Chat Now'
            },
            form: {
                back: 'Back',
                title: {
                    line1: 'Tell us',
                    span: 'about your idea'
                },
                description: 'We are ready to transform your concepts into exceptional digital realities.',
                nameLabel: 'Your Name',
                namePlaceholder: 'Full Name',
                emailLabel: 'Company Email',
                emailPlaceholder: 'hello@company.com',
                messageLabel: 'Message',
                messagePlaceholder: 'Brief description of your project...',
                submit: 'Send Now',
                formTitle: 'Tell us',
                formSpan: 'about your idea'
            },
            success: {
                title: 'Thanks, ',
                message: 'We have received your message. We will contact you in less than 24 hours.',
                back: 'Back to Start'
            }
        },
        caseStudiesPage: {
            title: {
                line1: 'Cases of',
                span: 'Success'
            },
            description: 'Explore our trajectory through projects that have transformed brands and digital experiences.',
            categories: {
                all: 'All Projects',
                web: 'Websites',
                apps: 'Apps',
                branding: 'Branding'
            },
            emptyState: 'No projects in this category yet.',
            items: [
                {
                    id: 1,
                    title: 'Minimalist E-commerce',
                    category: 'Websites',
                    categoryKey: 'web',
                    description: 'An online sales platform focused on user experience and minimalist design.',
                    client: 'Nordic Home'
                },
                {
                    id: 2,
                    title: 'Fintech Mobile App',
                    category: 'Apps',
                    categoryKey: 'apps',
                    description: 'Revolutionary personal finance management app with interactive dashboards.',
                    client: 'FlowPay'
                },
                {
                    id: 3,
                    title: 'Identity Rebranding',
                    category: 'Branding',
                    categoryKey: 'branding',
                    description: 'Complete visual identity redesign for a modern architecture firm.',
                    client: 'Studio Arq'
                },
                {
                    id: 4,
                    title: 'Pro Digital Agency',
                    category: 'Websites',
                    categoryKey: 'web',
                    description: 'High-impact corporate website with fluid animations and SEO optimization.',
                    client: 'Nexus Digital'
                },
                {
                    id: 5,
                    title: 'Social Connect',
                    category: 'Apps',
                    categoryKey: 'apps',
                    description: 'Social platform focused on local communities and real-time events.',
                    client: 'Localize'
                },
                {
                    id: 6,
                    title: 'Luxury Brand Identity',
                    category: 'Branding',
                    categoryKey: 'branding',
                    description: 'Premium brand concept for a luxury organic cosmetics line.',
                    client: 'Aura Beauty'
                }
            ]
        },
        aboutPage: {
            hero: {
                label: 'About Us',
                title: {
                    line1: 'More than an agency,',
                    span: 'we are your strategic partner.'
                },
                description: 'At Evantra, we merge design, technology, and strategy to build brands that not only look good but work and scale.',
                scrollLabel: 'Discover more'
            },
            skills: {
                label: 'Skills & Expertise',
                title: {
                    line1: 'Technical Mastery',
                    span: 'at the service of your brand.'
                },
                description: 'We don\'t just design beautifully; we build robust and scalable systems. Our expertise spans the entire digital lifecycle, ensuring every piece works in perfect harmony.',
                design: 'Design',
                marketing: 'Marketing',
                development: 'Development'
            },
            pillars: {
                prefix: 'Our',
                main: 'Foundations',
                suffix: 'Pillars',
                items: [
                    { title: "Innovation", desc: "Constantly exploring new technologies and trends to keep you ahead of the curve." },
                    { title: "Transparency", desc: "Clear processes, open communication, and radical honesty at every stage." },
                    { title: "Excellence", desc: "We don't settle for 'good'. We seek the exceptional in every pixel and line of code." },
                    { title: "Impact", desc: "We design with measurable results and real ROI for your business in mind." }
                ]
            },
            stats: [
                { number: "5+", label: "Years of Experience" },
                { number: "50+", label: "Successful Projects" },
                { number: "100%", label: "Commitment" },
                { number: "24/7", label: "Dedicated Support" }
            ],
            cta: {
                title: {
                    line1: 'Ready to create something',
                    span: 'extraordinario?'
                },
                description: 'Your vision deserves to be executed with mastery. Let\'s get to know your project and take your brand to the next level.',
                button: 'View services'
            }
        },
        servicesPage: {
            hero: {
                title: {
                    prefix: "From",
                    accent: "idea",
                    connector: "to",
                    italic: "real",
                    suffix: "impact."
                },
                description: "We understand that a brand without technology falls behind and a website without marketing isn't seen, which is why our process is connected.",
                servicesList: {
                    design: "Design",
                    development: "Development",
                    marketing: "Marketing"
                }
            },
            hub: {
                label: "Evantra Hub",
                title: {
                    line1: "Total",
                    line2: "Sync"
                },
                items: {
                    design: "DESIGN",
                    development: "DEVELOPMENT",
                    marketing: "MARKETING"
                }
            },
            phases: {
                phase1: {
                    label: "Phase 1",
                    title: "Design",
                    description: {
                        text: "We design with a",
                        highlight: "purpose"
                    }
                },
                phase2: {
                    label: "Phase 2",
                    title: "Development",
                    description: {
                        line1: "We implement the",
                        line2: "necessary technologies"
                    },
                    terminal: {
                        line1: 'evantra project --init "BrandSystem_v1"',
                        line2: '[EXEC] Injecting strategic values...',
                        line3: '[INFO] Mapping ecosystem topology...',
                        line4: '✔ Competitor analysis completed.',
                        line5: '[BUILD] Generating dynamic brand guides...',
                        line6: 'Success! Identity deployed to Hub.'
                    }
                },
                phase3: {
                    label: "Phase 3",
                    title: "Marketing",
                    description: {
                        line1: "We execute brand",
                        line2: "growth strategies"
                    }
                }
            },
            cta: {
                label: "Got a project?",
                title: "Let's Talk.",
                description: {
                    text: "We are ready to transform your vision into",
                    highlight: "concrete results."
                },
                button: "Start the Journey"
            }
        },
        footer: {
            tagline: 'Transforming ideas into digital experiences.',
            contact: 'Contact',
            socials: 'Social Media',
            legal: 'All rights reserved.',
            privacy: 'Privacy Policy',
            terms: 'Terms & Conditions',
            mainOffice: 'Main Office',
            directSupport: 'Direct Support',
            globalAttention: 'Global Attention',
            hub: '24/7 Digital Hub',
            followUs: 'Follow Us'
        },
    }
};

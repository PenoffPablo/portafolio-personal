export const professionalProjects = [
    {
        title: "E-commerce ExtraRango",
        description: "Plataforma B2B de pedidos y administración en Next.js y TypeScript. Incluye lógica bimonetaria (USD/ARS) con cotización en tiempo real, autenticación por roles, control de stock y emisión de remitos y documentos fiscales.",
        tech: ["Next.js", "TypeScript", "Tailwind", "MySQL", "Prisma"],
        images: [
            "home-extrarango.png",
            "admin-panel-extrarango.png",
            "login-extrarango.png",
            "register-extrarango.png"
        ],
        url: "https://www.extrarango.com"
    },
    {
        title: "Fotonex Studio 360",
        description: "Sistema embebido de fotografía y video 360° para digitalizar productos. Una Raspberry Pi 5 sincroniza plato giratorio, iluminación PWM y cámara desde una interfaz táctil en modo kiosco con compresión optimizada de imágenes, teclado virtual, presets de ángulos y guardado por SKU.",
        tech: ["React", "TypeScript", "Python", "FastAPI", "Raspberry Pi"],
        images: [
            "fotonex-panel.png",
            "fotonex-teclado.png",
            "fotonex-grabando.png",
            "fotonex-almacenamiento.png"
        ],
        device: "kiosk",
        url: null
    },
    {
        title: "G4 Company S.A",
        description: "Plataforma de logística empresarial con generación de facturas en PDF, sincronización de datos offline y respaldo ante cortes de conexión.",
        tech: ["Next.js", "React", "TypeScript", "Tailwind"],
        images: [
            "g4-main.png",
            "Bussiness-areas-g4.png",
            "g4-about-us.png",
            "global-vision-g4.png"
        ],
        url: "https://www.g4company.com"
    },
    {
        title: "Delonc Limpieza Profesional",
        description: "Sitio corporativo enfocado en captación de consultas. Integra la API de WhatsApp Business para automatizar el contacto y agilizar presupuestos.",
        tech: ["React", "Tailwind"],
        images: [
            "home-delonc.png",
            "services-delonc.png"
        ],
        url: "https://delonc-limpieza-profesional.netlify.app"
    },
    {
        title: "Portfolio de Modelaje Runway",
        description: "Sitio visual con galería multimedia optimizada y diseño adaptable para escritorio y teléfonos.",
        tech: ["React", "Tailwind"],
        images: [
            "portada-agus.png",
            "gallery-agus.png"
        ],
        url: "https://aixabacur.netlify.app"
    }
];

export const personalProjects = [
    {
        title: "Gastronomía MZA - Pedidos Online",
        description: "Plataforma de pedidos para locales gastronómicos con delivery por zonas, retiro en el local y pedidos desde la mesa vía QR. El pedido se envía armado por WhatsApp, y un panel de administración gestiona comandas en tiempo real, tickets térmicos, catálogo, promociones y personal.",
        tech: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL", "Prisma"],
        images: [
            "gastronomia-home.png",
            "gastronomia-carta.png",
            "gastronomia-producto.png",
            "gastronomia-pedido.png",
            "gastronomia-checkout.png"
        ],
        url: null
    }
];

export const universityProjects = [
    {
        title: "StreamTunes - Streaming Musical Independiente",
        description: "App móvil multiplataforma de streaming sin publicidad construida bajo arquitectura MVVM. Incluye reproductor con manejo de interrupciones, Supabase (auth, realtime y storage), pasarela de pagos con MercadoPago y Supabase Functions, donaciones vía WebSockets y métricas en segundo plano con Isolates.",
        tech: ["Flutter", "Dart", "Supabase", "PostgreSQL", "MercadoPago"],
        images: [
            "home-streamtunes.png",
            "player-streamtunes.png",
            "band-streamtunes.png",
            "dashboard-streamtunes.png",
            "upload-streamtunes.png"
        ],
        url: "https://github.com/PenoffPablo/STREAMTUNES_KIWI"
    },
    {
        title: "ParkScan - Gestión de Estacionamiento",
        description: "Sistema para administrar playas de estacionamiento con control de ingresos y egresos por QR, cálculo automático de tarifas y ocupación por sectores.",
        tech: ["React 19", "Vite", "Supabase", "TailwindCSS v4"],
        images: [
            "Home-ParkScan.png",
            "Market-ParkScan.png",
            "Access-ticket-ParkScan.png"
        ],
        url: "https://github.com/PenoffPablo/ParkScan"
    },
    {
        title: "DespensaITU - Gestión de Alimentos y Bodega",
        description: "Migración de una aplicación de escritorio monolítica a una arquitectura web en dos capas, con API REST en Java y cliente web interactivo.",
        tech: ["Spring Boot 3.5", "Java 25", "React", "H2 Database"],
        images: [
            "Despensa-ITU.png"
        ],
        url: "https://github.com/PenoffPablo/despensaITU"
    }
];

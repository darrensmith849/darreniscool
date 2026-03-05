// Site-wide static data for services, testimonials, articles, case studies

export const services = [
    {
        id: "lean-six-sigma",
        icon: "🎯",
        title: "Lean Six Sigma Training",
        tagline: "Yellow Belt to Black Belt",
        description:
            "Structured, industry-accredited Lean Six Sigma programmes designed to equip individuals and teams with the tools to eliminate waste, reduce variation, and drive measurable results.",
        outcomes: [
            "Recognised certification at every belt level",
            "Practical project application throughout",
            "Applied in real business environments",
        ],
        category: "Training",
    },
    {
        id: "process-improvement",
        icon: "⚙️",
        title: "Business Process Improvement",
        tagline: "Leaner. Faster. Better.",
        description:
            "End-to-end process analysis and redesign using proven methodologies. We identify inefficiencies, map current and future states, and implement sustainable improvement solutions.",
        outcomes: [
            "Reduced cycle times and operational costs",
            "Clear process maps and standard work",
            "Embedded continuous improvement mindset",
        ],
        category: "Consulting",
    },
    {
        id: "operational-excellence",
        icon: "🏆",
        title: "Operational Excellence Consulting",
        tagline: "From Good to Exceptional",
        description:
            "Strategic consulting to build an Operational Excellence culture across your organisation. Align people, process, and technology for sustainable high performance.",
        outcomes: [
            "Enterprise-wide excellence frameworks",
            "KPI design and performance systems",
            "Cultural transformation support",
        ],
        category: "Consulting",
    },
    {
        id: "leadership",
        icon: "🧭",
        title: "Leadership Development",
        tagline: "Lead with Purpose",
        description:
            "Transformational leadership programmes grounded in integrity, emotional intelligence, and servant leadership principles. Develop leaders who inspire and deliver.",
        outcomes: [
            "Strengths-based leadership coaching",
            "Team dynamics and communication",
            "Values-aligned leadership frameworks",
        ],
        category: "Development",
    },
    {
        id: "systems",
        icon: "🔗",
        title: "Systems & Automation",
        tagline: "Work Smarter, Scale Faster",
        description:
            "Design and implement business systems that reduce manual effort, improve accuracy, and free your team to focus on high-value work. From workflow design to digital tools.",
        outcomes: [
            "Business system design and implementation",
            "Process automation and digital tools",
            "Scalable operational infrastructure",
        ],
        category: "Technology",
    },
];

export const testimonials = [
    {
        id: 1,
        quote:
            "Darren's approach to operational excellence completely transformed how our team thinks about process. The Lean Six Sigma training was practical, engaging, and immediately applicable.",
        name: "Sarah M.",
        title: "Operations Director",
        company: "Healthcare Group",
    },
    {
        id: 2,
        quote:
            "What sets Darren apart is not just his technical expertise, but his genuine commitment to seeing our organisation succeed. He leads with integrity and delivers real results.",
        name: "James O.",
        title: "CEO",
        company: "Financial Services Firm",
    },
    {
        id: 3,
        quote:
            "The leadership development programme Darren facilitated fundamentally shifted our culture. Our managers are now more empowered, more effective, and more aligned.",
        name: "Priya K.",
        title: "Head of People",
        company: "Technology Company",
    },
];

export const caseStudies = [
    {
        id: 1,
        industry: "Healthcare",
        challenge: "Patient discharge delays causing bed availability issues",
        approach: "Lean value stream mapping and rapid improvement events",
        outcome: "43% reduction in discharge cycle time within 12 weeks",
        tag: "Lean Six Sigma",
    },
    {
        id: 2,
        industry: "Financial Services",
        challenge: "Manual reporting processes consuming 30+ hours per week",
        approach: "Process automation and digital workflow redesign",
        outcome: "Reporting time reduced from 30 hours to 4 hours weekly",
        tag: "Systems & Automation",
    },
    {
        id: 3,
        industry: "Manufacturing",
        challenge: "High defect rate impacting customer satisfaction",
        approach: "Six Sigma DMAIC methodology with root cause analysis",
        outcome: "Defect rate reduced by 67% and customer complaints halved",
        tag: "Operational Excellence",
    },
];

export const articles = [
    {
        id: 1,
        slug: "lean-thinking-in-modern-business",
        title: "Lean Thinking in Modern Business: Beyond Manufacturing",
        excerpt:
            "How Lean principles have evolved from the factory floor to transform service industries, healthcare, and professional services.",
        category: "Lean Six Sigma",
        date: "2026-02-15",
        readTime: "6 min read",
    },
    {
        id: 2,
        slug: "leadership-integrity-business",
        title: "The Non-Negotiable Role of Integrity in Business Leadership",
        excerpt:
            "Integrity isn't a soft skill — it's the foundation of sustainable business performance. Here's why values-driven leadership outperforms every time.",
        category: "Leadership",
        date: "2026-01-28",
        readTime: "5 min read",
    },
    {
        id: 3,
        slug: "faith-and-work",
        title: "Faith at Work: Bringing Your Whole Self to the Business World",
        excerpt:
            "Exploring how a faith-informed approach to leadership creates organisations built on purpose, service, and genuine care for people.",
        category: "Faith & Work",
        date: "2026-01-10",
        readTime: "7 min read",
    },
    {
        id: 4,
        slug: "process-improvement-common-mistakes",
        title: "5 Common Mistakes in Process Improvement Initiatives",
        excerpt:
            "Most process improvement projects fail not because of bad tools, but because of poor change management. Here's what to watch out for.",
        category: "Process Improvement",
        date: "2025-12-20",
        readTime: "4 min read",
    },
];

export const stats = [
    { value: "500+", label: "Professionals Trained" },
    { value: "15+", label: "Years of Experience" },
    { value: "60+", label: "Organisations Served" },
    { value: "£10M+", label: "Value Delivered" },
];

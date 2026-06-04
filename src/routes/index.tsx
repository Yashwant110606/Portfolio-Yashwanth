import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Code2, Brain, Database, Sparkles, GraduationCap, Award, Briefcase } from "lucide-react";
import yashwanthPhoto from "@/assets/yashwanth.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yashwanth S — AI & Data Science Portfolio" },
      { name: "description", content: "Portfolio of Yashwanth S — AI & Data Science student building ML models and modern web apps." },
      { property: "og:title", content: "Yashwanth S — AI & Data Science Portfolio" },
      { property: "og:description", content: "Portfolio of Yashwanth S — AI & Data Science student building ML models and modern web apps." },
    ],
  }),
  component: Portfolio,
});

const skills = {
  Languages: { icon: Code2, items: ["Python", "Java"] },
  "Web Technologies": { icon: Sparkles, items: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Flask", "Streamlit"] },
  "AI / ML": { icon: Brain, items: ["TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy", "OpenCV"] },
  Databases: { icon: Database, items: ["MongoDB", "SQL"] },
};

const experience = [
  {
    role: "Python / Data Science Intern",
    org: "Ether InfoTech",
    date: "June 2025",
    location: "Coimbatore, TN",
    points: [
      "Implemented ML models for classification and prediction using Python.",
      "Used Pandas, NumPy, and Scikit-learn for data analysis and preprocessing.",
      "Built visualizations and insights to support decision-making.",
    ],
  },
  {
    role: "Web Development Intern",
    org: "Appin Technology",
    date: "Jan 2025",
    location: "Coimbatore, TN",
    points: [
      "Built responsive web pages with HTML, CSS, and JavaScript.",
      "Designed UI components and improved frontend performance.",
      "Collaborated on debugging, testing, and meeting delivery timelines.",
    ],
  },
];

const projects = [
  {
    title: "CertiPack — Compliance & Certification SaaS Platform",
    stack: "React · FastAPI · MongoDB Atlas · Tailwind · JWT · Razorpay",
    desc: "Full-stack SaaS for HACCP and Organic compliance with JWT auth, custom 2FA, Brevo/Resend email, Razorpay subscriptions, automated PDF reports and evidence export.",
    tags: ["SaaS", "FastAPI", "MongoDB", "Razorpay"],
    link: "https://github.com/Yashwant110606/CertiPack",
  },
  {
    title: "Centralized Digital Platform for Student Activity Records",
    stack: "MERN Stack",
    desc: "Role-based dashboards for Students, Faculty and Admin with analytics-driven insights and automated reporting.",
    tags: ["MongoDB", "Express", "React", "Node"],
    link: "https://github.com/Yashwant110606/Student-Activity",
  },
  {
    title: "Deepfake Analyzer",
    stack: "Python · Flask · TensorFlow · PyTorch · OpenCV",
    desc: "Real-time deepfake detection using CNN and XceptionNet, served via Flask APIs and a responsive web UI.",
    tags: ["Computer Vision", "Deep Learning", "Flask"],
    link: "https://github.com/Yashwant110606/DeepFake-Analyzer",
  },
  {
    title: "Chat With Multiple PDFs",
    stack: "Gemini Pro · Python · NLP",
    desc: "Query multiple PDFs using LLMs with semantic search and contextual response generation.",
    tags: ["LLM", "RAG", "NLP"],
    link: "https://github.com/Yashwant110606/Chat-With-Multiple-PDFs",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
} as const;

function Section({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="max-w-6xl mx-auto px-6 py-24">
      {children}
    </section>
  );
}

function Portfolio() {
  return (
    <div className="min-h-screen text-foreground overflow-x-hidden">
      {/* Nav */}
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 glass rounded-full px-6 py-3 flex items-center gap-6 text-sm"
      >
        <span className="font-semibold text-gradient">YS.</span>
        {["about", "skills", "experience", "projects", "education", "contact"].map((s) => (
          <a key={s} href={`#${s}`} className="capitalize text-muted-foreground hover:text-foreground transition-colors">
            {s}
          </a>
        ))}
      </motion.nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-glow)" }} />
        {/* floating orbs */}
        <motion.div
          className="absolute top-1/4 left-10 w-72 h-72 rounded-full blur-3xl opacity-30"
          style={{ background: "oklch(0.72 0.22 320)" }}
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full blur-3xl opacity-25"
          style={{ background: "oklch(0.72 0.19 200)" }}
          animate={{ y: [0, -40, 0], x: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto mb-8 w-36 h-36 md:w-44 md:h-44"
          >
            <div
              className="absolute -inset-1 rounded-full blur-xl opacity-70"
              style={{ background: "var(--gradient-hero)" }}
            />
            <img
              src={yashwanthPhoto}
              alt="Yashwanth S"
              className="relative w-full h-full rounded-full object-cover border-2 border-white/20 glow-shadow"
            />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-6xl md:text-8xl font-bold leading-[1.05] mb-6"
          >
            Yashwanth <span className="text-gradient">S</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            AI & Data Science student crafting intelligent systems and elegant web experiences.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#projects"
              className="px-6 py-3 rounded-full font-medium text-primary-foreground glow-shadow transition-transform hover:scale-105"
              style={{ background: "var(--gradient-hero)" }}
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full font-medium glass hover:bg-white/10 transition-colors"
            >
              Get in Touch
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex items-center justify-center gap-6 mt-12 text-muted-foreground"
          >
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors"><Github size={20} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors"><Linkedin size={20} /></a>
            <a href="mailto:yashwanthmithun1234@gmail.com" className="hover:text-foreground transition-colors"><Mail size={20} /></a>
            <span className="flex items-center gap-1 text-sm"><MapPin size={14} /> Coimbatore, India</span>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <Section id="about">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
          <p className="text-sm uppercase tracking-widest text-accent mb-3">About</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 max-w-3xl">
            Building <span className="text-gradient">innovative & scalable</span> solutions with AI.
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
            I'm an Artificial Intelligence & Data Science student at KPR Institute of Engineering and Technology with a strong
            foundation in Python, machine learning, and full-stack web development. I love turning ideas into working products —
            from deep learning models to polished interfaces — and I thrive in collaborative environments.
          </p>
        </motion.div>
      </Section>

      {/* Skills */}
      <Section id="skills">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
          <p className="text-sm uppercase tracking-widest text-accent mb-3">Skills</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Tech I work with</h2>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6">
          {Object.entries(skills).map(([category, { icon: Icon, items }], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 hover:border-primary/40 transition-colors group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "var(--gradient-hero)" }}>
                  <Icon size={20} className="text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold">{category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <span key={s} className="px-3 py-1 rounded-full text-sm bg-muted/40 border border-border">
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
          <p className="text-sm uppercase tracking-widest text-accent mb-3">Experience</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Where I've worked</h2>
        </motion.div>
        <div className="space-y-6">
          {experience.map((e, i) => (
            <motion.div
              key={e.org}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full" style={{ background: "var(--gradient-hero)" }} />
              <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                <div className="flex items-center gap-3">
                  <Briefcase size={20} className="text-primary" />
                  <div>
                    <h3 className="text-xl font-semibold">{e.role}</h3>
                    <p className="text-muted-foreground">{e.org} · {e.location}</p>
                  </div>
                </div>
                <span className="text-sm px-3 py-1 rounded-full glass">{e.date}</span>
              </div>
              <ul className="space-y-2 text-muted-foreground">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-2"><span className="text-accent">▹</span>{p}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
          <p className="text-sm uppercase tracking-widest text-accent mb-3">Projects</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Things I've built</h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => {
            const CardWrapper = p.link ? motion.a : motion.div;
            return (
              <CardWrapper
                key={p.title}
                {...(p.link ? { href: p.link, target: "_blank", rel: "noopener noreferrer" } : {})}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className={`glass rounded-2xl p-6 flex flex-col group relative overflow-hidden ${
                  p.link ? "cursor-pointer" : "cursor-default"
                }`}
              >
                <div
                  className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-opacity"
                  style={{ background: "oklch(0.72 0.22 320)" }}
                />
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl glass flex items-center justify-center">
                    <Sparkles size={20} className="text-accent" />
                  </div>
                  {p.link && <ExternalLink size={18} className="text-muted-foreground group-hover:text-foreground transition-colors" />}
                </div>
                <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
                <p className="text-xs text-accent mb-3">{p.stack}</p>
                <p className="text-sm text-muted-foreground mb-4 flex-1">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 rounded-md bg-muted/40 border border-border">
                      {t}
                    </span>
                  ))}
                </div>
              </CardWrapper>
            );
          })}
        </div>
      </Section>

      {/* Education + Certs */}
      <Section id="education">
        <div className="grid md:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="text-primary" />
              <h3 className="text-2xl font-semibold">Education</h3>
            </div>
            <div className="space-y-5">
              <div>
                <p className="font-semibold">B.Tech — Artificial Intelligence & Data Science</p>
                <p className="text-sm text-muted-foreground">KPR Institute of Engineering and Technology · 2023–2027</p>
                <p className="text-sm text-accent mt-1">CGPA: 8.04 / 10</p>
              </div>
              <div>
                <p className="font-semibold">Higher Secondary Education</p>
                <p className="text-sm text-muted-foreground">Geethanjalee Matriculation Hr. Sec. School · 2022–2023</p>
                <p className="text-sm text-accent mt-1">Percentage: 92.1%</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Award className="text-accent" />
              <h3 className="text-2xl font-semibold">Certifications</h3>
            </div>
            <ul className="space-y-3">
              {[
                "Affective Computing — NPTEL",
                "Practical Cyber Security for Cyber Security Practitioners — NPTEL",
                "Cybersecurity for Businesses (Fundamental Edition) — EC-Council",
              ].map((c) => (
                <li key={c} className="flex gap-3 text-muted-foreground">
                  <span className="text-accent mt-1">●</span>{c}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20" style={{ background: "var(--gradient-hero)" }} />
          <div className="relative">
            <p className="text-sm uppercase tracking-widest text-accent mb-3">Contact</p>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Let's <span className="text-gradient">build something</span> together.
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Open to internships, collaborations, and interesting AI/ML projects. Drop a message anytime.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href="mailto:yashwanthmithun1234@gmail.com" className="flex items-center gap-2 px-6 py-3 rounded-full font-medium text-primary-foreground glow-shadow" style={{ background: "var(--gradient-hero)" }}>
                <Mail size={18} /> yashwanthmithun1234@gmail.com
              </a>
              <a href="tel:+918122971909" className="flex items-center gap-2 px-6 py-3 rounded-full font-medium glass">
                <Phone size={18} /> +91 81229 71909
              </a>
            </div>
          </div>
        </motion.div>
      </Section>

      <footer className="text-center py-8 text-sm text-muted-foreground">
        © {new Date().getFullYear()} Yashwanth S · Crafted with passion.
      </footer>
    </div>
  );
}

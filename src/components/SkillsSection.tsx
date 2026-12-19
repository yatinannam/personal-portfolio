import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
  {
    name: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "C#", "Go", "Java", "C++", "Rust", "SQL"],
  },
  {
    name: "Web & Backend",
    skills: ["React", "Next.js", "Node.js", "Express.js", "FastAPI", "REST APIs", "Tailwind CSS"],
  },
  {
    name: "Desktop & Systems",
    skills: ["Electron", ".NET Framework", "WinRT", "Win32 (P/Invoke)", "CLI Tools", "Linux"],
  },
  {
    name: "Data",
    skills: ["PostgreSQL", "pgvector", "Supabase", "Neo4j", "ChromaDB", "Redis"],
  },
  {
    name: "AI / ML",
    skills: ["LLMs", "RAG", "GraphRAG", "Embeddings", "Semantic Caching", "Voice AI (STT/TTS)", "Scikit-learn"],
  },
  {
    name: "Cloud & DevOps",
    skills: ["AWS", "Docker", "GitHub Actions", "Prometheus", "Grafana", "Git", "Agile"],
  },
  {
    name: "Security & Fundamentals",
    skills: ["OWASP", "Row-Level Security", "API Security", "DSA", "OOP", "DBMS", "Operating Systems", "Networks"],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section">
      <div className="section-inner" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="section-kicker">Skills</p>
          <h2 className="section-title">What I work with</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-12">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.name}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <h3 className="text-sm font-medium mb-4 pb-3 border-b border-border">
                {group.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

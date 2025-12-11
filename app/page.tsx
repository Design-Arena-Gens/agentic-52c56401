"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("about");

  const skills = [
    { name: "React", level: 95, color: "#61dafb" },
    { name: "Angular", level: 90, color: "#dd0031" },
    { name: "TypeScript", level: 92, color: "#3178c6" },
    { name: "JavaScript", level: 95, color: "#f7df1e" },
    { name: "CSS/SCSS", level: 88, color: "#1572b6" },
    { name: "Next.js", level: 85, color: "#000000" },
    { name: "RxJS", level: 82, color: "#b7178c" },
    { name: "Redux", level: 87, color: "#764abc" },
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      tech: "React, Redux, Node.js",
      description: "Full-stack e-commerce solution with 50K+ active users",
      impact: "Increased conversion rate by 32%",
    },
    {
      title: "Enterprise Dashboard",
      tech: "Angular, RxJS, Material UI",
      description: "Real-time analytics dashboard for enterprise clients",
      impact: "Processing 1M+ data points daily",
    },
    {
      title: "Social Media App",
      tech: "React Native, Firebase",
      description: "Cross-platform mobile app with real-time chat",
      impact: "10K+ downloads in first month",
    },
    {
      title: "Banking Portal",
      tech: "Angular, NgRx, TypeScript",
      description: "Secure banking interface with multi-factor auth",
      impact: "99.9% uptime achievement",
    },
  ];

  const experience = [
    {
      role: "Senior Frontend Developer",
      company: "Tech Solutions Inc.",
      period: "2023 - Present",
      highlights: [
        "Led team of 4 developers on enterprise projects",
        "Reduced bundle size by 40% through optimization",
        "Implemented CI/CD pipeline reducing deployment time by 60%",
      ],
    },
    {
      role: "Frontend Developer",
      company: "Digital Innovations",
      period: "2022 - 2023",
      highlights: [
        "Built 15+ production-ready features in React & Angular",
        "Improved performance metrics by 45%",
        "Mentored junior developers on best practices",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/80 backdrop-blur-md z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold gradient-text"
          >
            DevPortfolio
          </motion.h1>
          <div className="flex gap-6">
            {["about", "skills", "projects", "contact"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`capitalize transition-colors ${
                  activeTab === tab
                    ? "text-primary"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-6xl font-bold mb-6">
              Frontend Developer
            </h2>
            <p className="text-2xl text-gray-400 mb-4">
              Specializing in{" "}
              <span className="text-primary font-semibold">React</span> &{" "}
              <span className="text-angular font-semibold">Angular</span>
            </p>
            <p className="text-xl text-gray-500 mb-8">
              3 Years of Building Scalable Web Applications
            </p>
            <div className="flex gap-4 justify-center">
              <a
                href="#contact"
                className="px-8 py-3 bg-primary text-black font-semibold rounded-lg hover:bg-primary/90 transition-colors"
              >
                Get In Touch
              </a>
              <a
                href="#projects"
                className="px-8 py-3 border border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-colors"
              >
                View Work
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      {activeTab === "about" && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="py-20 px-6"
        >
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl font-bold mb-12 text-center gradient-text">
              About Me
            </h3>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-gray-800/50 backdrop-blur p-8 rounded-xl border border-gray-700">
                <h4 className="text-2xl font-semibold mb-4 text-primary">
                  Professional Journey
                </h4>
                <p className="text-gray-300 leading-relaxed mb-6">
                  Passionate frontend developer with 3 years of hands-on experience
                  building modern, responsive web applications. Expert in React and
                  Angular ecosystems, delivering high-quality code and exceptional
                  user experiences.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Strong focus on performance optimization, accessibility, and
                  maintainable architecture. Experienced in Agile methodologies and
                  collaborative development environments.
                </p>
              </div>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-800/50 backdrop-blur p-6 rounded-xl border border-gray-700"
                  >
                    <h5 className="text-xl font-semibold text-white">
                      {exp.role}
                    </h5>
                    <p className="text-gray-400 mb-3">
                      {exp.company} | {exp.period}
                    </p>
                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="text-gray-300 text-sm flex">
                          <span className="text-primary mr-2">▹</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* Skills Section */}
      {activeTab === "skills" && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="py-20 px-6"
        >
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl font-bold mb-12 text-center gradient-text">
              Technical Skills
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-800/50 backdrop-blur p-6 rounded-xl border border-gray-700"
                >
                  <div className="flex justify-between mb-3">
                    <span className="font-semibold text-white">{skill.name}</span>
                    <span className="text-gray-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: skill.color }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* Projects Section */}
      {activeTab === "projects" && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="py-20 px-6"
          id="projects"
        >
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl font-bold mb-12 text-center gradient-text">
              Featured Projects
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-800/50 backdrop-blur p-8 rounded-xl border border-gray-700 card-hover cursor-pointer"
                >
                  <h4 className="text-2xl font-semibold mb-3 text-white">
                    {project.title}
                  </h4>
                  <p className="text-primary text-sm mb-4 font-mono">
                    {project.tech}
                  </p>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <div className="pt-4 border-t border-gray-700">
                    <p className="text-sm text-gray-400">
                      <span className="text-primary font-semibold">Impact:</span>{" "}
                      {project.impact}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* Contact Section */}
      {activeTab === "contact" && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="py-20 px-6"
          id="contact"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-4xl font-bold mb-8 gradient-text">
              Let's Work Together
            </h3>
            <p className="text-xl text-gray-400 mb-12">
              Available for freelance projects and full-time opportunities
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gray-800/50 backdrop-blur p-8 rounded-xl border border-gray-700">
                <div className="text-4xl mb-4">📧</div>
                <h4 className="font-semibold text-lg mb-2">Email</h4>
                <p className="text-gray-400">dev@example.com</p>
              </div>
              <div className="bg-gray-800/50 backdrop-blur p-8 rounded-xl border border-gray-700">
                <div className="text-4xl mb-4">💼</div>
                <h4 className="font-semibold text-lg mb-2">LinkedIn</h4>
                <p className="text-gray-400">linkedin.com/in/dev</p>
              </div>
              <div className="bg-gray-800/50 backdrop-blur p-8 rounded-xl border border-gray-700">
                <div className="text-4xl mb-4">🐙</div>
                <h4 className="font-semibold text-lg mb-2">GitHub</h4>
                <p className="text-gray-400">github.com/developer</p>
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 px-6 mt-20">
        <div className="max-w-7xl mx-auto text-center text-gray-500">
          <p>© 2024 Frontend Developer Portfolio. Built with React & Next.js</p>
        </div>
      </footer>
    </div>
  );
}

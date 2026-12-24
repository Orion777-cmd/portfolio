import React from "react";
import { useTheme } from "../../context/theme.context";
import { contributions } from "../../data/portfolio";
import { motion } from "framer-motion";
import { FaGithub, FaCodeBranch, FaExternalLinkAlt } from "react-icons/fa";

const OpenSourceSection: React.FC = () => {
  const { isDark, isMatrix, isCyberpunk } = useTheme();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      className={`py-16 px-4 sm:px-6 lg:px-8 font-sans relative overflow-hidden ${
        isDark ? "bg-gray-900 text-white" : "bg-white text-black"
      }`}
    >
      {/* Grid Overlay */}
      <div
        className={`absolute inset-0 pointer-events-none ${
          isDark
            ? "bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]"
            : "bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)]"
        }`}
        style={{ backgroundSize: "80px 80px" }}
      />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div
            className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 ${
              isDark ? "bg-gray-800" : "bg-gray-100"
            }`}
          >
            <FaCodeBranch className="w-8 h-8" />
          </div>
          <h2
            className={`text-4xl sm:text-5xl font-bold mb-4 tracking-tight ${
              isMatrix
                ? isDark
                  ? "text-[#1AA06D]"
                  : "text-[#135E3D]"
                : isCyberpunk
                ? isDark
                  ? "text-[#C231C9]"
                  : "text-[#4C5DD7]"
                : isDark
                ? "text-white"
                : "text-black"
            }`}
          >
            Open Source
          </h2>
          <div
            className={`w-24 h-1 mx-auto mb-6 ${
              isDark ? "bg-white" : "bg-black"
            }`}
          ></div>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Merged contributions to open-source projects used in the cloud-native
            and supply-chain security ecosystems.
          </p>
        </motion.div>

        {/* Contributions */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8"
        >
          {contributions.map((contribution) => (
            <motion.div
              key={contribution.repo}
              variants={itemVariants}
              className={`rounded-2xl p-6 ${
                isDark
                  ? "bg-gray-800/50 border border-gray-700"
                  : "bg-white border border-gray-200"
              } backdrop-blur-sm shadow-lg`}
            >
              <a
                href={contribution.repo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xl font-bold mb-2 hover:underline"
              >
                <FaGithub />
                {contribution.repo}
              </a>
              <p
                className={`mb-4 ${isDark ? "text-gray-300" : "text-gray-600"}`}
              >
                {contribution.summary}
              </p>
              <ul className="space-y-2">
                {contribution.pull_requests.map((pr) => (
                  <li key={pr.url}>
                    <a
                      href={pr.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex items-start gap-2 font-mono text-sm ${
                        isDark
                          ? "text-gray-300 hover:text-white"
                          : "text-gray-700 hover:text-black"
                      }`}
                    >
                      <span className="text-green-500">✓</span>
                      <span className="flex-1 group-hover:underline">
                        {pr.title}
                      </span>
                      <span className="text-gray-500">
                        #{pr.url.split("/").pop()}
                      </span>
                      <FaExternalLinkAlt className="mt-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default OpenSourceSection;

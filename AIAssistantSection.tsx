import { motion } from "motion/react";
import { Button } from "./ui/button";
import { MessageSquare, Sparkles } from "lucide-react";

export function AIAssistantSection() {
  const handleStartChat = () => {
    window.history.pushState({}, '', '/ai-chat');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <section className="py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-5xl md:text-7xl mb-6 text-white tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Your AI advisor.
          </motion.h2>
          <motion.h2 
            className="text-5xl md:text-7xl mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Always ready.
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Ask anything about savings, investments, or financial strategy
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
        >
          <div className="relative bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-orange-500/5 rounded-3xl border border-white/10 p-16 backdrop-blur-sm overflow-hidden"
            style={{
              boxShadow: "0 30px 80px -20px rgba(168, 85, 247, 0.3)",
            }}
          >
            {/* Subtle grid background */}
            <div 
              className="absolute inset-0 opacity-[0.02]"
              style={{
                backgroundImage: `linear-gradient(rgba(168, 85, 247, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.5) 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
              }}
            />

            <div className="relative z-10">
              {/* Content */}
              <div className="text-center max-w-3xl mx-auto">
                <h3 className="text-4xl md:text-5xl text-white mb-6">
                  ChatGPT-level intelligence
                </h3>
                <p className="text-xl text-gray-400 mb-10 leading-relaxed">
                  Ask literally anything about your finances. From budgeting strategies to investment advice, 
                  our AI has comprehensive knowledge to guide every financial decision.
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
                  {[
                    "Budgeting strategies",
                    "Investment advice",
                    "Tax optimization",
                    "Debt management",
                    "Retirement planning",
                    "Savings goals",
                  ].map((topic, i) => (
                    <motion.div
                      key={topic}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center justify-center gap-2 text-gray-400"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-400" />
                      <span>{topic}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={handleStartChat}
                    className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600 text-white px-12 py-7 text-lg rounded-full shadow-[0_20px_60px_-15px_rgba(168,85,247,0.5)]"
                  >
                    <MessageSquare className="mr-2 w-5 h-5" />
                    Start conversation
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

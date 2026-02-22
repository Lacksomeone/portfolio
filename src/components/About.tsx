import { motion } from 'framer-motion';

export function About() {
  const skills = [
    { name: 'React', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'Node.js', level: 80 },
    { name: 'Tailwind CSS', level: 95 },
    { name: 'GraphQL', level: 75 },
    { name: 'PostgreSQL', level: 85 },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold text-slate-900 sm:text-4xl"
          >
            About Me
          </motion.h2>
          <div className="mt-4 max-w-2xl mx-auto">
            <p className="text-xl text-slate-500">
              Passionate about creating intuitive and dynamic user experiences.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              My Journey
            </h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              I started my journey as a self-taught developer, driven by curiosity and a love for problem-solving. Over the years, I've honed my skills in modern web technologies, contributing to open-source projects and delivering high-quality solutions for clients worldwide.
            </p>
            <p className="text-slate-600 mb-6 leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, contributing to tech communities, or hiking in the mountains.
            </p>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-4 bg-indigo-50 rounded-lg">
                <span className="block text-3xl font-bold text-indigo-600">5+</span>
                <span className="text-sm text-slate-600">Years Experience</span>
              </div>
              <div className="p-4 bg-indigo-50 rounded-lg">
                <span className="block text-3xl font-bold text-indigo-600">50+</span>
                <span className="text-sm text-slate-600">Projects Completed</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Skills & Expertise
            </h3>
            <div className="space-y-4">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1">
                    <span className="text-base font-medium text-slate-700">{skill.name}</span>
                    <span className="text-sm font-medium text-slate-500">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2.5">
                    <motion.div 
                      className="bg-indigo-600 h-2.5 rounded-full" 
                      style={{ width: `${skill.level}%` }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

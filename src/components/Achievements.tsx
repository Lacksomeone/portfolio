import { motion } from 'framer-motion';
import { Award, Star, Trophy } from 'lucide-react';

export function Achievements() {
  const achievements = [
    {
      title: 'Best Developer Award',
      organization: 'Tech Conference 2023',
      description: 'Awarded for outstanding contribution to the open-source community.',
      icon: <Trophy className="h-8 w-8 text-yellow-500" />,
      color: 'bg-yellow-50',
    },
    {
      title: 'AWS Certified Solutions Architect',
      organization: 'Amazon Web Services',
      description: 'Validated expertise in designing distributed systems on AWS.',
      icon: <Award className="h-8 w-8 text-blue-500" />,
      color: 'bg-blue-50',
    },
    {
      title: '1st Place Hackathon',
      organization: 'Global AI Challenge',
      description: 'Developed an innovative AI-powered solution for healthcare.',
      icon: <Star className="h-8 w-8 text-purple-500" />,
      color: 'bg-purple-50',
    },
  ];

  return (
    <section id="achievements" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold text-slate-900 sm:text-4xl"
          >
            Achievements & Recognition
          </motion.h2>
          <p className="mt-4 text-xl text-slate-500 max-w-2xl mx-auto">
            Milestones that mark my professional growth and commitment to excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 border border-slate-200 rounded-2xl hover:shadow-lg transition-shadow duration-300"
            >
              <div className={`inline-flex items-center justify-center p-4 rounded-xl ${achievement.color} mb-6`}>
                {achievement.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{achievement.title}</h3>
              <p className="text-sm font-medium text-indigo-600 mb-4">{achievement.organization}</p>
              <p className="text-slate-600">{achievement.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

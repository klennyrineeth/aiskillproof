import { useEffect, useState } from 'react';
import { Award, ArrowLeft, Code, Globe, Brain, MessageCircle, Puzzle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, Skill } from '../lib/supabase';

const iconMap: Record<string, typeof Code> = {
  code: Code,
  globe: Globe,
  brain: Brain,
  'message-circle': MessageCircle,
  puzzle: Puzzle,
};

export default function SkillSelection() {
  const { signOut } = useAuth();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSkills();
  }, []);

  const loadSkills = async () => {
    const { data, error } = await supabase
      .from('skills')
      .select('*')
      .order('name');

    if (data && !error) {
      setSkills(data);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center">
                <img src="/favicon-removebg-preview.png" alt="SkillProof Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-xl font-bold text-gray-900">SkillProof</span>
            </div>
            <button
              onClick={signOut}
              className="px-4 py-2 text-gray-700 hover:text-gray-900 transition"
            >
              Sign out
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 text-center">
          <a
            href="/dashboard"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </a>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Choose a Skill to Prove</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select a skill to take an AI-powered assessment and earn your verified certificate
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-blue-600"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill) => {
              const Icon = iconMap[skill.icon] || Code;
              return (
                <a
                  key={skill.id}
                  href={`/test/${skill.id}`}
                  className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 hover:shadow-xl hover:border-blue-400 transition-all group cursor-pointer flex flex-col items-center text-center"
                >
                  <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-500">
                    <Icon className="w-8 h-8 text-blue-600 transition" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{skill.name}</h3>
                  <p className="text-gray-600 mb-6 line-clamp-2">{skill.description}</p>
                  <div className="px-4 py-1.5 bg-slate-100 text-slate-700 rounded-full text-xs font-bold uppercase tracking-wider">
                    {skill.category}
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

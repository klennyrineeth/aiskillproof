import { useEffect, useState } from 'react';
import { Award, LogOut, Plus, Trophy, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, Certificate, Skill } from '../lib/supabase';

type CertificateWithSkill = Certificate & { skills: Skill };

export default function Dashboard() {
  const { profile, signOut } = useAuth();
  const [certificates, setCertificates] = useState<CertificateWithSkill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCertificates();
  }, []);

  const loadCertificates = async () => {
    // Inject mock data for admin account to show layout
    if (profile?.email === 'admin@skillproof.com') {
      setTimeout(() => {
        setCertificates([
          {
            id: 'mock-1',
            user_id: profile.id,
            skill_id: '1',
            test_id: 'test-1',
            verification_id: 'SP-RE-2024',
            score: 94,
            skill_level: 'Advanced',
            issued_at: new Date().toISOString(),
            skills: { name: 'React Architecture' }
          },
          {
            id: 'mock-2',
            user_id: profile.id,
            skill_id: '2',
            test_id: 'test-2',
            verification_id: 'SP-TS-2024',
            score: 88,
            skill_level: 'Advanced',
            issued_at: new Date().toISOString(),
            skills: { name: 'Fullstack TypeScript' }
          }
        ] as any);
        setLoading(false);
      }, 800);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('certificates')
        .select('*, skills(*)')
        .order('issued_at', { ascending: false });

      if (data && !error) {
        setCertificates(data as CertificateWithSkill[]);
      }
    } catch (e) {
      console.error('Failed to load certificates:', e);
    } finally {
      setLoading(false);
    }
  };

  const getSkillLevelColor = (level: string) => {
    switch (level) {
      case 'Advanced':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Intermediate':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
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
            <div className="flex items-center gap-4">
              <span className="text-gray-700 font-medium">{profile?.full_name}</span>
              <button
                onClick={signOut}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-gray-900 transition"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign out</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Welcome back, {profile?.full_name?.split(' ')[0]}!
          </h1>
          <p className="text-lg text-gray-600">You have verified {certificates.length} skills so far. Keep growing!</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
              <Trophy className="w-7 h-7 text-blue-600" />
            </div>
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Verified Skills</p>
            <p className="text-3xl font-bold text-gray-900">{certificates.length}</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
              <CheckCircle className="w-7 h-7 text-green-600" />
            </div>
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Average Score</p>
            <p className="text-3xl font-bold text-gray-900">
              {certificates.length > 0
                ? Math.round(certificates.reduce((acc, c) => acc + c.score, 0) / certificates.length)
                : 0}%
            </p>
          </div>

          <a
            href="/skills"
            className="bg-blue-600 hover:bg-blue-700 rounded-2xl p-8 shadow-xl shadow-blue-500/20 border border-blue-600 transition cursor-pointer group flex flex-col items-center text-center"
          >
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
              <Plus className="w-7 h-7 text-white" />
            </div>
            <p className="text-sm font-semibold text-blue-100 uppercase tracking-wider mb-1">Boost Your Score</p>
            <p className="text-xl font-bold text-white">New Assessment</p>
          </a>
        </div>

        <div>
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900">Your Verified Portfolio</h2>
          <p className="text-gray-500 mt-2">Display your credentials with pride</p>
        </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-blue-600"></div>
            </div>
          ) : certificates.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
              <Award className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No certificates yet</h3>
              <p className="text-gray-600 mb-6">Take your first skill assessment to earn a certificate</p>
              <a
                href="/skills"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
              >
                <Plus className="w-5 h-5" />
                Start Your First Test
              </a>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Award className="w-6 h-6 text-blue-600" />
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${getSkillLevelColor(cert.skill_level)}`}
                    >
                      {cert.skill_level}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{cert.skills.name}</h3>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-600">Score</span>
                    <span className="text-2xl font-bold text-gray-900">{cert.score}</span>
                  </div>
                  <div className="text-xs text-gray-500 mb-4">
                    ID: {cert.verification_id}
                  </div>
                  <div className="text-xs text-gray-500">
                    Issued: {new Date(cert.issued_at).toLocaleDateString()}
                  </div>
                  <a
                    href={`/verify/${cert.verification_id}`}
                    className="mt-4 block text-center px-4 py-2 bg-gray-50 text-gray-700 rounded-lg font-medium hover:bg-gray-100 transition text-sm"
                  >
                    View Certificate
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

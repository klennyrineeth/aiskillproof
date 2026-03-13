import { useEffect, useState } from 'react';
import { Award, CheckCircle, Home } from 'lucide-react';
import { supabase, Certificate, Skill, Profile } from '../lib/supabase';

type CertificateWithDetails = Certificate & {
  skills: Skill;
  profiles: Profile;
};

export default function VerificationPage() {
  const [certificate, setCertificate] = useState<CertificateWithDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const verificationId = window.location.pathname.split('/verify/')[1];

  useEffect(() => {
    if (verificationId) {
      loadCertificate();
    }
  }, [verificationId]);

  const loadCertificate = async () => {
    const { data, error } = await supabase
      .from('certificates')
      .select('*, skills(*), profiles(*)')
      .eq('verification_id', verificationId)
      .maybeSingle();

    if (error || !data) {
      setError('Certificate not found');
      setLoading(false);
      return;
    }

    setCertificate(data as CertificateWithDetails);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-600"></div>
      </div>
    );
  }

  if (error || !certificate) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Award className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Certificate Not Found</h2>
          <p className="text-gray-600 mb-6">
            The verification ID you entered does not match any certificate in our system.
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
          >
            <Home className="w-5 h-5" />
            Go to Home
          </a>
        </div>
      </div>
    );
  }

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
            <a href="/" className="text-gray-600 hover:text-gray-900 transition">
              Home
            </a>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="w-6 h-6 text-white" />
              <span className="text-white font-semibold">Verified Certificate</span>
            </div>
            <h1 className="text-3xl font-bold text-white">Skill Proof Certificate</h1>
          </div>

          <div className="p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-14 h-14 text-blue-600" />
              </div>

              <p className="text-gray-600 mb-2">This is to certify that</p>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">{certificate.profiles.full_name}</h2>

              <p className="text-gray-600 mb-2">has successfully demonstrated proficiency in</p>
              <h3 className="text-3xl font-bold text-blue-600 mb-8">{certificate.skills.name}</h3>

              <div className="inline-block bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl px-8 py-6 mb-8">
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Score</p>
                    <p className="text-4xl font-bold text-gray-900">{certificate.score}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Skill Level</p>
                    <p className="text-2xl font-bold text-blue-600">{certificate.skill_level}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Verification ID:</span>
                <span className="font-mono text-gray-900">{certificate.verification_id}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Issued Date:</span>
                <span className="text-gray-900">
                  {new Date(certificate.issued_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Certificate ID:</span>
                <span className="font-mono text-gray-900">{certificate.id}</span>
              </div>
            </div>

            <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-green-900">Verified Authentic</p>
                <p className="text-sm text-green-700">
                  This certificate has been verified and is authentic.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition"
          >
            <Home className="w-5 h-5" />
            Go to Home
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0077b5] text-white rounded-lg font-medium hover:bg-[#006da3] transition"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            LinkedIn
          </a>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`I just got verified in ${certificate.skills.name} on SkillProof! Check out my certificate:`)}&url=${encodeURIComponent(window.location.href)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1da1f2] text-white rounded-lg font-medium hover:bg-[#1a91da] transition"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
            Twitter
          </a>
        </div>
      </main>
    </div>
  );
}

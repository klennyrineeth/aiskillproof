import { useEffect, useState } from 'react';
import { Award, ArrowLeft, CheckCircle, Loader } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, Skill, Test } from '../lib/supabase';

type TestState = 'loading' | 'ready' | 'taking' | 'submitting' | 'completed';

export default function TestPage() {
  const { user } = useAuth();
  const [state, setState] = useState<TestState>('loading');
  const [skill, setSkill] = useState<Skill | null>(null);
  const [test, setTest] = useState<Test | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [certificate, setCertificate] = useState<any>(null);

  const skillId = window.location.pathname.split('/test/')[1];

  useEffect(() => {
    if (skillId) {
      loadSkillAndStartTest();
    }
  }, [skillId]);

  const loadSkillAndStartTest = async () => {
    const { data: skillData } = await supabase
      .from('skills')
      .select('*')
      .eq('id', skillId)
      .maybeSingle();

    if (skillData) {
      setSkill(skillData);
      await generateTest(skillData);
    }
  };

  const generateTest = async (skillData: Skill) => {
    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-test`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          skillName: skillData.name,
          skillDescription: skillData.description,
        }),
      });

      const { questions } = await response.json();

      const { data: testData } = await supabase
        .from('tests')
        .insert({
          user_id: user!.id,
          skill_id: skillData.id,
          questions,
          status: 'in_progress',
        })
        .select()
        .single();

      if (testData) {
        setTest(testData);
        setAnswers(new Array(questions.length).fill(''));
        setState('ready');
      }
    } catch (error) {
      console.error('Error generating test:', error);
      setState('ready');
    }
  };

  const handleStartTest = () => {
    setState('taking');
  };

  const handleNextQuestion = () => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = currentAnswer;
    setAnswers(newAnswers);
    setCurrentAnswer('');

    if (currentQuestion < test!.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentAnswer(answers[currentQuestion - 1]);
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitTest = async () => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = currentAnswer;
    setAnswers(newAnswers);
    setState('submitting');

    try {
      for (let i = 0; i < test!.questions.length; i++) {
        await supabase.from('responses').insert({
          test_id: test!.id,
          question_index: i,
          question: test!.questions[i].question,
          answer: newAnswers[i],
        });
      }

      await supabase
        .from('tests')
        .update({ status: 'completed', completed_at: new Date().toISOString() })
        .eq('id', test!.id);

      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/evaluate-test`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          testId: test!.id,
          userId: user!.id,
          skillId: skill!.id,
          skillName: skill!.name,
        }),
      });

      const result = await response.json();
      setCertificate(result.certificate);
      setState('completed');
    } catch (error) {
      console.error('Error submitting test:', error);
    }
  };

  if (state === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-600 mb-4"></div>
          <p className="text-gray-600">Generating your personalized test...</p>
        </div>
      </div>
    );
  }

  if (state === 'completed' && certificate) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Congratulations!</h2>
            <p className="text-gray-600">You've successfully completed the assessment</p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 mb-6">
            <div className="text-center mb-6">
              <Award className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{skill?.name}</h3>
              <div className="inline-block px-4 py-2 bg-white rounded-full text-lg font-bold text-gray-900 mb-4">
                Score: {certificate.score}/100
              </div>
              <div className="text-lg font-medium text-gray-700">
                Level: {certificate.skill_level}
              </div>
            </div>
            <div className="border-t border-blue-200 pt-4 text-sm text-gray-600 text-center">
              Verification ID: {certificate.verification_id}
            </div>
          </div>

          <div className="flex gap-4">
            <a
              href={`/verify/${certificate.verification_id}`}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition text-center"
            >
              View Certificate
            </a>
            <a
              href="/dashboard"
              className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition text-center"
            >
              Back to Dashboard
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (state === 'submitting') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Evaluating your responses...</p>
        </div>
      </div>
    );
  }

  if (state === 'ready' && test) {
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
            </div>
          </div>
        </nav>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <a
            href="/skills"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Skills
          </a>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{skill?.name} Assessment</h1>
              <p className="text-gray-600">
                This test contains {test.questions.length} questions to evaluate your skills
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
              <h3 className="font-semibold text-gray-900 mb-2">Instructions:</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Answer all questions to the best of your ability</li>
                <li>• Be specific and provide detailed responses</li>
                <li>• You can navigate between questions before submitting</li>
                <li>• Your responses will be evaluated by AI for accuracy and clarity</li>
              </ul>
            </div>

            <button
              onClick={handleStartTest}
              className="w-full px-6 py-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition text-lg"
            >
              Start Assessment
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (state === 'taking' && test) {
    const question = test.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / test.questions.length) * 100;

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
              <span className="text-gray-600">
                Question {currentQuestion + 1} of {test.questions.length}
              </span>
            </div>
          </div>
        </nav>

        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{question.question}</h2>

            <textarea
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="Type your answer here..."
            />

            <div className="flex gap-4 mt-6">
              {currentQuestion > 0 && (
                <button
                  onClick={handlePreviousQuestion}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition"
                >
                  Previous
                </button>
              )}
              {currentQuestion < test.questions.length - 1 ? (
                <button
                  onClick={handleNextQuestion}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
                >
                  Next Question
                </button>
              ) : (
                <button
                  onClick={handleSubmitTest}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition"
                >
                  Submit Test
                </button>
              )}
            </div>
          </div>
        </main>
      </div>
    );
  }

  return null;
}

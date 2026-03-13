/*
  # AI Skill Proof System Database Schema

  1. New Tables
    - `profiles`
      - `id` (uuid, primary key, references auth.users)
      - `email` (text)
      - `full_name` (text)
      - `avatar_url` (text, nullable)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `skills`
      - `id` (uuid, primary key)
      - `name` (text, unique)
      - `description` (text)
      - `category` (text)
      - `icon` (text)
      - `created_at` (timestamptz)
    
    - `tests`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `skill_id` (uuid, references skills)
      - `questions` (jsonb) - Array of generated questions
      - `status` (text) - 'in_progress', 'completed', 'evaluated'
      - `created_at` (timestamptz)
      - `completed_at` (timestamptz, nullable)
    
    - `responses`
      - `id` (uuid, primary key)
      - `test_id` (uuid, references tests)
      - `question_index` (integer)
      - `question` (text)
      - `answer` (text)
      - `evaluation` (jsonb, nullable) - AI evaluation results
      - `score` (integer, nullable)
      - `created_at` (timestamptz)
    
    - `certificates`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `skill_id` (uuid, references skills)
      - `test_id` (uuid, references tests)
      - `verification_id` (text, unique)
      - `score` (integer)
      - `skill_level` (text) - 'Beginner', 'Intermediate', 'Advanced'
      - `issued_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
    - Add public read policy for certificate verification
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create skills table
CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  icon text DEFAULT 'code',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE skills ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view skills"
  ON skills FOR SELECT
  TO authenticated
  USING (true);

-- Create tests table
CREATE TABLE IF NOT EXISTS tests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  skill_id uuid REFERENCES skills(id) ON DELETE CASCADE NOT NULL,
  questions jsonb NOT NULL DEFAULT '[]'::jsonb,
  status text NOT NULL DEFAULT 'in_progress',
  created_at timestamptz DEFAULT now(),
  completed_at timestamptz
);

ALTER TABLE tests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own tests"
  ON tests FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own tests"
  ON tests FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own tests"
  ON tests FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create responses table
CREATE TABLE IF NOT EXISTS responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  test_id uuid REFERENCES tests(id) ON DELETE CASCADE NOT NULL,
  question_index integer NOT NULL,
  question text NOT NULL,
  answer text NOT NULL,
  evaluation jsonb,
  score integer,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own responses"
  ON responses FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM tests
      WHERE tests.id = responses.test_id
      AND tests.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own responses"
  ON responses FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM tests
      WHERE tests.id = responses.test_id
      AND tests.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own responses"
  ON responses FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM tests
      WHERE tests.id = responses.test_id
      AND tests.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM tests
      WHERE tests.id = responses.test_id
      AND tests.user_id = auth.uid()
    )
  );

-- Create certificates table
CREATE TABLE IF NOT EXISTS certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  skill_id uuid REFERENCES skills(id) ON DELETE CASCADE NOT NULL,
  test_id uuid REFERENCES tests(id) ON DELETE CASCADE NOT NULL,
  verification_id text UNIQUE NOT NULL,
  score integer NOT NULL,
  skill_level text NOT NULL,
  issued_at timestamptz DEFAULT now()
);

ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own certificates"
  ON certificates FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Anyone can verify certificates by verification_id"
  ON certificates FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Users can insert own certificates"
  ON certificates FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Insert default skills
INSERT INTO skills (name, description, category, icon) VALUES
  ('Python Programming', 'Test your Python coding skills including syntax, data structures, and algorithms', 'Programming', 'code'),
  ('Web Development', 'Evaluate your knowledge of HTML, CSS, JavaScript, and modern web frameworks', 'Programming', 'globe'),
  ('Artificial Intelligence', 'Assess your understanding of AI concepts, machine learning, and neural networks', 'Technology', 'brain'),
  ('Communication Skills', 'Measure your ability to articulate ideas clearly and professionally', 'Soft Skills', 'message-circle'),
  ('Problem Solving', 'Test your analytical thinking and creative problem-solving abilities', 'Soft Skills', 'puzzle')
ON CONFLICT (name) DO NOTHING;
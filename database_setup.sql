-- ============================================
-- Supabase 데이터베이스 초기 설정 SQL
-- ============================================

-- 1. users 테이블 생성
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  weight INTEGER NOT NULL DEFAULT 1,
  voted BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. polls 테이블 생성 (투표 주제 및 후보자)
CREATE TABLE IF NOT EXISTS polls (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  nominees JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_active BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. vote_records 테이블 생성 (투표 기록)
CREATE TABLE IF NOT EXISTS vote_records (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  user_id TEXT NOT NULL REFERENCES users(id),
  poll_id TEXT NOT NULL REFERENCES polls(id),
  nominee_id TEXT NOT NULL,
  vote_weight INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. 19명의 사용자 초기 데이터 삽입 (실제 참가자 명단)
INSERT INTO users (id, name, weight) VALUES
('user1', '강신오', 1),
('user2', '곽유건', 200),
('user3', '권성재', 31),
('user4', '김한휘', 1),
('user5', '나규승', 5),
('user6', '남예준', 198),
('user7', '문쌍준', 2),
('user8', '박요한', 1),
('user9', '백진현', 3),
('user10', '엄주환', 199),
('user11', '엄준원', 2),
('user12', '이상현', 1),
('user13', '이설민', 4),
('user14', '이용현', 1),
('user15', '이지훈', 2),
('user16', '전현태', 1),
('user17', '조서현', 3),
('user18', '조현욱', 1),
('user19', '최승원', 2)
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, weight = EXCLUDED.weight;

-- 5. Row Level Security (RLS) 활성화 및 정책 설정
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE polls ENABLE ROW LEVEL SECURITY;
ALTER TABLE vote_records ENABLE ROW LEVEL SECURITY;

-- users 테이블: 모든 사용자가 읽기 가능
DROP POLICY IF EXISTS "Users are viewable by everyone" ON users;
CREATE POLICY "Users are viewable by everyone" ON users FOR SELECT USING (true);

-- polls 테이블: 모든 사용자가 읽기 가능, 관리자는 쓰기 가능
DROP POLICY IF EXISTS "Polls are viewable by everyone" ON polls;
CREATE POLICY "Polls are viewable by everyone" ON polls FOR SELECT USING (true);

DROP POLICY IF EXISTS "Polls are insertable by everyone" ON polls;
CREATE POLICY "Polls are insertable by everyone" ON polls FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Polls are updatable by everyone" ON polls;
CREATE POLICY "Polls are updatable by everyone" ON polls FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Polls are deletable by everyone" ON polls;
CREATE POLICY "Polls are deletable by everyone" ON polls FOR DELETE USING (true);

-- vote_records 테이블: 모든 사용자가 읽기/쓰기 가능
DROP POLICY IF EXISTS "Vote records are viewable by everyone" ON vote_records;
CREATE POLICY "Vote records are viewable by everyone" ON vote_records FOR SELECT USING (true);

DROP POLICY IF EXISTS "Vote records are insertable by everyone" ON vote_records;
CREATE POLICY "Vote records are insertable by everyone" ON vote_records FOR INSERT WITH CHECK (true);

-- 6. 인덱스 생성 (성능 최적화)
CREATE INDEX IF NOT EXISTS idx_vote_records_user_id ON vote_records(user_id);
CREATE INDEX IF NOT EXISTS idx_vote_records_poll_id ON vote_records(poll_id);
CREATE INDEX IF NOT EXISTS idx_users_voted ON users(voted);




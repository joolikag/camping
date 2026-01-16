-- ============================================
-- 사용자 데이터 업데이트 SQL
-- SUPABASE_SETUP.md에 있는 실제 이름과 가중치로 업데이트
-- ============================================

-- 기존 데이터 삭제 (선택사항)
-- DELETE FROM users;

-- 19명의 사용자 데이터 업데이트
UPDATE users SET name = '강신오', weight = 1 WHERE id = 'user1';
UPDATE users SET name = '곽유건', weight = 200 WHERE id = 'user2';
UPDATE users SET name = '권성재', weight = 31 WHERE id = 'user3';
UPDATE users SET name = '김한휘', weight = 1 WHERE id = 'user4';
UPDATE users SET name = '나규승', weight = 5 WHERE id = 'user5';
UPDATE users SET name = '남예준', weight = 198 WHERE id = 'user6';
UPDATE users SET name = '문쌍준', weight = 2 WHERE id = 'user7';
UPDATE users SET name = '박요한', weight = 1 WHERE id = 'user8';
UPDATE users SET name = '백진현', weight = 3 WHERE id = 'user9';
UPDATE users SET name = '엄주환', weight = 199 WHERE id = 'user10';
UPDATE users SET name = '엄준원', weight = 2 WHERE id = 'user11';
UPDATE users SET name = '이상현', weight = 1 WHERE id = 'user12';
UPDATE users SET name = '이설민', weight = 4 WHERE id = 'user13';
UPDATE users SET name = '이용현', weight = 1 WHERE id = 'user14';
UPDATE users SET name = '이지훈', weight = 2 WHERE id = 'user15';
UPDATE users SET name = '전현태', weight = 1 WHERE id = 'user16';
UPDATE users SET name = '조서현', weight = 3 WHERE id = 'user17';
UPDATE users SET name = '조현욱', weight = 1 WHERE id = 'user18';
UPDATE users SET name = '최승원', weight = 2 WHERE id = 'user19';

-- 또는 한 번에 INSERT (기존 데이터가 없을 경우)
-- INSERT INTO users (id, name, weight) VALUES
-- ('user1', '강신오', 1),
-- ('user2', '곽유건', 200),
-- ('user3', '권성재', 31),
-- ('user4', '김한휘', 1),
-- ('user5', '나규승', 5),
-- ('user6', '남예준', 198),
-- ('user7', '문쌍준', 2),
-- ('user8', '박요한', 1),
-- ('user9', '백진현', 3),
-- ('user10', '엄주환', 199),
-- ('user11', '엄준원', 2),
-- ('user12', '이상현', 1),
-- ('user13', '이설민', 4),
-- ('user14', '이용현', 1),
-- ('user15', '이지훈', 2),
-- ('user16', '전현태', 1),
-- ('user17', '조서현', 3),
-- ('user18', '조현욱', 1),
-- ('user19', '최승원', 2)
-- ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, weight = EXCLUDED.weight;



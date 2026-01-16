'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getCurrentUser, clearUserSession } from '@/lib/auth';
import { getActivePoll, hasUserVotedInPoll } from '@/lib/db';
import { DatabasePoll } from '@/types/database';
import Link from 'next/link';
import PieChart from '@/components/PieChart';

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState(getCurrentUser());
  const [activePoll, setActivePoll] = useState<DatabasePoll | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasVoted, setHasVoted] = useState(false);

  useEffect(() => {
    // 로그인 확인
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
      return;
    }

    setUser(currentUser);
    loadActivePoll();
    
    // 실시간 업데이트 (3초마다)
    const interval = setInterval(loadActivePoll, 3000);
    return () => clearInterval(interval);
  }, [router]);

  const loadActivePoll = async () => {
    try {
      const poll = await getActivePoll();
      setActivePoll(poll);
      
      // 사용자가 이미 투표했는지 확인
      if (poll && user) {
        const voted = await hasUserVotedInPoll(user.id, poll.id);
        setHasVoted(voted);
      }
    } catch (error) {
      console.error('활성 투표 로드 실패:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    clearUserSession();
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0F0F0F]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#D4AF37] mx-auto mb-4"></div>
          <p className="text-gray-400">로딩 중...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      {/* Header */}
      <header className="bg-gradient-to-b from-[#1A1A1A] to-[#0F0F0F] border-b border-[#2A2A2A] sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#F4E4BC] bg-clip-text text-transparent">
                🏆 제 1회 캠핑 시상식
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                {user.name}님 (가중치: {user.weight}표)
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm text-gray-400 hover:text-[#D4AF37] transition-colors"
            >
              로그아웃
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {hasVoted ? (
          <div className="space-y-6">
            <div className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#2A2A2A] text-center">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-2xl font-bold text-[#D4AF37] mb-2">투표 완료</h2>
              <p className="text-gray-400">이미 투표하셨습니다.</p>
            </div>

            {/* 실시간 투표 결과 - 원그래프 */}
            {activePoll && (
              <div className="space-y-6">
                <PieChart 
                  nominees={activePoll.nominees} 
                  title={`${activePoll.title} - 실시간 결과`}
                />
                
                {/* 막대 그래프 (추가 정보) */}
                <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
                  <h3 className="text-xl font-bold text-white mb-4">상세 결과</h3>
                  <div className="space-y-3">
                    {activePoll.nominees
                      .sort((a, b) => b.vote_count - a.vote_count)
                      .map((nominee, idx) => {
                        const totalVotes = activePoll.nominees.reduce((sum, n) => sum + n.vote_count, 0);
                        const percentage = totalVotes > 0 ? (nominee.vote_count / totalVotes) * 100 : 0;
                        return (
                          <div key={nominee.id} className="bg-[#2A2A2A] rounded-lg p-3">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-3">
                                <span className="text-[#D4AF37] font-bold">#{idx + 1}</span>
                                <span className="text-white font-semibold">{nominee.name}</span>
                              </div>
                              <div className="text-right">
                                <span className="text-[#D4AF37] font-bold">
                                  {nominee.vote_count.toLocaleString()}표
                                </span>
                                <span className="text-gray-400 text-sm ml-2">{percentage.toFixed(1)}%</span>
                              </div>
                            </div>
                            <div className="w-full bg-[#1A1A1A] rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-[#D4AF37] to-[#B8941E] h-2 rounded-full transition-all duration-500"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                  </div>
                  <div className="mt-4 pt-4 border-t border-[#2A2A2A]">
                    <p className="text-center text-gray-400 text-sm">
                      총 투표수: <span className="text-[#D4AF37] font-bold">
                        {activePoll.nominees.reduce((sum, n) => sum + n.vote_count, 0).toLocaleString()}표
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : activePoll ? (
          <div className="space-y-6">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2 text-white">진행 중인 시상식</h2>
              <p className="text-gray-400">아래 부문에 투표하세요</p>
            </div>

            <Link
              href={`/vote/${activePoll.id}`}
              className="block bg-[#1A1A1A] rounded-2xl p-6 border-2 border-[#D4AF37] hover:border-[#F4E4BC] transition-all hover:shadow-lg hover:shadow-[#D4AF37]/30"
            >
              <h3 className="text-2xl font-bold text-white mb-2">{activePoll.title}</h3>
              {activePoll.description && (
                <p className="text-gray-400 text-sm mb-4">{activePoll.description}</p>
              )}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">
                    후보자 {activePoll.nominees.length}명
                  </p>
                  <p className="text-[#D4AF37] font-semibold text-lg">
                    총 {activePoll.nominees.reduce((sum, n) => sum + n.vote_count, 0).toLocaleString()}표
                  </p>
                </div>
                <span className="text-[#D4AF37] text-xl font-bold">투표하기 →</span>
              </div>
            </Link>
          </div>
        ) : (
          <div className="bg-[#1A1A1A] rounded-2xl p-8 text-center border border-[#2A2A2A]">
            <p className="text-gray-400 text-lg">현재 진행 중인 시상식이 없습니다.</p>
            <p className="text-gray-500 text-sm mt-2">관리자가 투표를 활성화할 때까지 기다려주세요.</p>
          </div>
        )}
      </main>
    </div>
  );
}

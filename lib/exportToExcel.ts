'use client';

import * as XLSX from 'xlsx';
import { DatabasePoll, VoteRecord, DatabaseUser } from '@/types/database';

/**
 * 투표 결과를 엑셀 파일로 다운로드
 */
export function exportPollResultsToExcel(
  poll: DatabasePoll,
  voteRecords: VoteRecord[],
  users: DatabaseUser[]
) {
  try {
  // 1. 투표 결과 시트
  const resultsData = poll.nominees
    .sort((a, b) => b.vote_count - a.vote_count)
    .map((nominee, index) => ({
      순위: index + 1,
      후보자명: nominee.name,
      설명: nominee.description || '',
      득표수: nominee.vote_count,
      비율: poll.nominees.reduce((sum, n) => sum + n.vote_count, 0) > 0
        ? `${((nominee.vote_count / poll.nominees.reduce((sum, n) => sum + n.vote_count, 0)) * 100).toFixed(2)}%`
        : '0%',
    }));

  // 2. 투표 상세 기록 시트
  const recordsData = voteRecords.map((record) => {
    const user = users.find(u => u.id === record.user_id);
    const nominee = poll.nominees.find(n => n.id === record.nominee_id);
    return {
      투표시간: record.created_at ? new Date(record.created_at).toLocaleString('ko-KR') : '',
      사용자명: user?.name || record.user_id,
      사용자ID: record.user_id,
      가중치: record.vote_weight,
      선택한후보: nominee?.name || record.nominee_id,
      후보ID: record.nominee_id,
    };
  });

  // 3. 사용자별 투표 현황 시트
  const userVoteStatus = users.map((user) => {
    const userVotes = voteRecords.filter(r => r.user_id === user.id);
    const votedNominee = userVotes.length > 0
      ? poll.nominees.find(n => n.id === userVotes[0].nominee_id)
      : null;
    return {
      이름: user.name,
      사용자ID: user.id,
      가중치: user.weight,
      투표여부: user.voted ? '투표완료' : '미투표',
      선택한후보: votedNominee?.name || '-',
      투표시간: userVotes.length > 0 && userVotes[0].created_at
        ? new Date(userVotes[0].created_at).toLocaleString('ko-KR')
        : '-',
    };
  });

  // 워크북 생성
  const wb = XLSX.utils.book_new();

  // 시트 추가
  const ws1 = XLSX.utils.json_to_sheet(resultsData);
  XLSX.utils.book_append_sheet(wb, ws1, '투표결과');

  const ws2 = XLSX.utils.json_to_sheet(recordsData);
  XLSX.utils.book_append_sheet(wb, ws2, '투표상세기록');

  const ws3 = XLSX.utils.json_to_sheet(userVoteStatus);
  XLSX.utils.book_append_sheet(wb, ws3, '사용자별현황');

    // 파일명 생성 (특수문자 제거)
    const sanitizedTitle = poll.title.replace(/[<>:"/\\|?*]/g, '_');
    const fileName = `${sanitizedTitle}_${new Date().toISOString().split('T')[0]}.xlsx`;

    // 다운로드
    XLSX.writeFile(wb, fileName);
  } catch (error) {
    console.error('엑셀 다운로드 오류:', error);
    throw error;
  }
}

/**
 * 간단한 투표 결과만 다운로드
 */
export function exportSimpleResultsToExcel(poll: DatabasePoll) {
  try {
    const resultsData = poll.nominees
      .sort((a, b) => b.vote_count - a.vote_count)
      .map((nominee, index) => ({
        순위: index + 1,
        후보자명: nominee.name,
        득표수: nominee.vote_count,
      }));

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(resultsData);
    XLSX.utils.book_append_sheet(wb, ws, '투표결과');

    const sanitizedTitle = poll.title.replace(/[<>:"/\\|?*]/g, '_');
    const fileName = `${sanitizedTitle}_결과_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(wb, fileName);
  } catch (error) {
    console.error('엑셀 다운로드 오류:', error);
    throw error;
  }
}


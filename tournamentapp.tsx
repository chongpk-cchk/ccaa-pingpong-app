import React, { useState, useEffect } from 'react';
import { Calendar, Trophy, Users, RefreshCw, AlertCircle, Medal } from 'lucide-react';

// ==========================================
// 賽事資料庫 (Data Configuration)
// 完美對應 2526 CCAA 校友會乒乓球比賽時間表
// ==========================================
const MATCH_DATA = [
  // --- 男A 首輪 (2:15 & 2:35) ---
  { id: 'ma_r1_1', time: '2:15', table: '1', group: '男A', stage: '首輪 16進8', p1: 'A1 林柱明', p2: 'A2 張建宗' },
  { id: 'ma_r1_2', time: '2:15', table: '2', group: '男A', stage: '首輪 16進8', p1: 'A3 李金財', p2: 'A4 陳俊德' },
  { id: 'ma_r1_3', time: '2:15', table: '3', group: '男A', stage: '首輪 16進8', p1: 'A5 陳宏量', p2: 'A6 陳桂生' },
  { id: 'ma_r1_4', time: '2:15', table: '4', group: '男A', stage: '首輪 16進8', p1: 'A7 馬偉良', p2: 'A8 賴振雄' },
  { id: 'ma_r1_5', time: '2:35', table: '1', group: '男A', stage: '首輪 16進8', p1: 'A9 蘇冠良', p2: 'A10 歐陽應韶' },
  { id: 'ma_r1_6', time: '2:35', table: '2', group: '男A', stage: '首輪 16進8', p1: 'A11 何嘉樂', p2: 'A12 馮聰' },
  { id: 'ma_r1_7', time: '2:35', table: '3', group: '男A', stage: '首輪 16進8', p1: 'A13 鄺啟華', p2: 'A14 江達寛' },
  { id: 'ma_r1_8', time: '2:35', table: '4', group: '男A', stage: '首輪 16進8', p1: 'A15 曾貴賢', p2: 'A16 王堅兒' },

  // --- 2:55 時段 ---
  { id: 'ma_gqf_1', time: '2:55', table: '1', group: '男A (勝方)', stage: '金盃 8強', p1Ref: {m: 'ma_r1_1', t: 'W'}, p2Ref: {m: 'ma_r1_2', t: 'W'} },
  { id: 'ma_gqf_2', time: '2:55', table: '2', group: '男A (勝方)', stage: '金盃 8強', p1Ref: {m: 'ma_r1_3', t: 'W'}, p2Ref: {m: 'ma_r1_4', t: 'W'} },
  { id: 'w_r1_1', time: '2:55', table: '3', group: '女子組', stage: '首輪 6進4', p1: 'G2 陳桂珍', p2: 'G3 辛惠娟' },
  { id: 'w_r1_2', time: '2:55', table: '4', group: '女子組', stage: '首輪 6進4', p1: 'G4 黎燕冰', p2: 'G5 林月薇' },

  // --- 3:15 時段 ---
  { id: 'ma_gqf_3', time: '3:15', table: '1', group: '男A (勝方)', stage: '金盃 8強', p1Ref: {m: 'ma_r1_5', t: 'W'}, p2Ref: {m: 'ma_r1_6', t: 'W'} },
  { id: 'ma_gqf_4', time: '3:15', table: '2', group: '男A (勝方)', stage: '金盃 8強', p1Ref: {m: 'ma_r1_7', t: 'W'}, p2Ref: {m: 'ma_r1_8', t: 'W'} },
  { id: 'w_gsf_1', time: '3:15', table: '3', group: '女子組', stage: '金盃 4強', p1: 'G1 徐美兒', p2Ref: {m: 'w_r1_1', t: 'W'} },
  { id: 'mb_1', time: '3:15', table: '4', group: '男B', stage: '循環賽', p1: 'B1 鄺子延', p2: 'B2 陈荣邦' },

  // --- 3:35 時段 ---
  { id: 'ma_sqf_1', time: '3:35', table: '1', group: '男A (敗方)', stage: '銀碟 8強', p1Ref: {m: 'ma_r1_1', t: 'L'}, p2Ref: {m: 'ma_r1_2', t: 'L'} },
  { id: 'ma_sqf_2', time: '3:35', table: '2', group: '男A (敗方)', stage: '銀碟 8強', p1Ref: {m: 'ma_r1_3', t: 'L'}, p2Ref: {m: 'ma_r1_4', t: 'L'} },
  { id: 'w_gsf_2', time: '3:35', table: '3', group: '女子組', stage: '金盃 4強', p1: 'G6 朱頴儀', p2Ref: {m: 'w_r1_2', t: 'W'} },
  { id: 'mb_2', time: '3:35', table: '4', group: '男B', stage: '循環賽', p1: 'B1 鄺子延', p2: 'B3 潘展鼎' },

  // --- 3:55 時段 ---
  { id: 'ma_sqf_3', time: '3:55', table: '1', group: '男A (敗方)', stage: '銀碟 8強', p1Ref: {m: 'ma_r1_5', t: 'L'}, p2Ref: {m: 'ma_r1_6', t: 'L'} },
  { id: 'ma_sqf_4', time: '3:55', table: '2', group: '男A (敗方)', stage: '銀碟 8強', p1Ref: {m: 'ma_r1_7', t: 'L'}, p2Ref: {m: 'ma_r1_8', t: 'L'} },
  { id: 'w_s_fin', time: '3:55', table: '3', group: '女子組', stage: '銀碟 決賽', p1Ref: {m: 'w_r1_1', t: 'L'}, p2Ref: {m: 'w_r1_2', t: 'L'} },
  { id: 'mb_3', time: '3:55', table: '4', group: '男B', stage: '循環賽', p1: 'B2 陈荣邦', p2: 'B3 潘展鼎' },

  // --- 4:15 時段 ---
  { id: 'ma_gsf_1', time: '4:15', table: '1', group: '男A', stage: '金盃 4強', p1Ref: {m: 'ma_gqf_1', t: 'W'}, p2Ref: {m: 'ma_gqf_2', t: 'W'} },
  { id: 'ma_gsf_2', time: '4:15', table: '2', group: '男A', stage: '金盃 4強', p1Ref: {m: 'ma_gqf_3', t: 'W'}, p2Ref: {m: 'ma_gqf_4', t: 'W'} },
  { id: 'w_g_3rd', time: '4:15', table: '3', group: '女子組', stage: '季軍賽', p1Ref: {m: 'w_gsf_1', t: 'L'}, p2Ref: {m: 'w_gsf_2', t: 'L'} },
  { id: 'w_g_fin', time: '4:15', table: '4', group: '女子組', stage: '金盃 決賽', p1Ref: {m: 'w_gsf_1', t: 'W'}, p2Ref: {m: 'w_gsf_2', t: 'W'} },

  // --- 4:35 時段 ---
  { id: 'ma_ssf_1', time: '4:35', table: '1', group: '男A', stage: '銀碟 4強', p1Ref: {m: 'ma_sqf_1', t: 'W'}, p2Ref: {m: 'ma_sqf_2', t: 'W'} },
  { id: 'ma_ssf_2', time: '4:35', table: '2', group: '男A', stage: '銀碟 4強', p1Ref: {m: 'ma_sqf_3', t: 'W'}, p2Ref: {m: 'ma_sqf_4', t: 'W'} },

  // --- 4:55 時段 ---
  { id: 'ma_g_3rd', time: '4:55', table: '1', group: '男A', stage: '季軍賽', p1Ref: {m: 'ma_gsf_1', t: 'L'}, p2Ref: {m: 'ma_gsf_2', t: 'L'} },
  { id: 'ma_s_fin', time: '4:55', table: '2', group: '男A', stage: '銀碟 決賽', p1Ref: {m: 'ma_ssf_1', t: 'W'}, p2Ref: {m: 'ma_ssf_2', t: 'W'} },

  // --- 5:15 時段 ---
  { id: 'ma_g_fin', time: '5:15', table: '1', group: '男A', stage: '金盃 決賽', p1Ref: {m: 'ma_gsf_1', t: 'W'}, p2Ref: {m: 'ma_gsf_2', t: 'W'} },
];

export default function TournamentApp() {
  const [scores, setScores] = useState({});
  const [activeTab, setActiveTab] = useState('schedule');

  // 初始化讀取 LocalStorage
  useEffect(() => {
    const savedScores = localStorage.getItem('ccaa_pingpong_scores');
    if (savedScores) {
      setScores(JSON.parse(savedScores));
    }
  }, []);

  // 當成績更新時儲存至 LocalStorage
  useEffect(() => {
    localStorage.setItem('ccaa_pingpong_scores', JSON.stringify(scores));
  }, [scores]);

  const updateScore = (matchId, playerIdx, val) => {
    setScores(prev => ({
      ...prev,
      [matchId]: {
        ...prev[matchId],
        [playerIdx]: val
      }
    }));
  };

  const clearData = () => {
    if (window.confirm('確定要清除所有賽果資料嗎？此操作無法還原。')) {
      setScores({});
      localStorage.removeItem('ccaa_pingpong_scores');
    }
  };

  // 核心邏輯：遞迴解析選手晉級狀況
  const resolvePlayer = (ref) => {
    if (!ref) return { name: '', status: 'empty' };
    if (typeof ref === 'string') return { name: ref, status: 'ready' }; // 靜態選手 (如 A1, G1)

    const matchScore = scores[ref.m];
    const sourceMatch = MATCH_DATA.find(m => m.id === ref.m);

    // 如果該前置比賽還沒打完 (沒有比分，或平手)
    if (!matchScore || matchScore.s1 === undefined || matchScore.s2 === undefined || matchScore.s1 === '' || matchScore.s2 === '' || matchScore.s1 === matchScore.s2) {
      return { name: `等候 ${sourceMatch.table}號枱 賽果`, status: 'waiting' };
    }

    const s1 = parseInt(matchScore.s1, 10);
    const s2 = parseInt(matchScore.s2, 10);

    // 遞迴找出前置比賽的選手是誰 (可能也是從更前面的比賽晉級來的)
    const p1Resolved = resolvePlayer(sourceMatch.p1Ref || sourceMatch.p1);
    const p2Resolved = resolvePlayer(sourceMatch.p2Ref || sourceMatch.p2);

    if (ref.t === 'W') {
      return s1 > s2 ? p1Resolved : p2Resolved;
    } else {
      return s1 > s2 ? p2Resolved : p1Resolved;
    }
  };

  // 男B循環賽統計邏輯
  const getRoundRobinStats = () => {
    let stats = {
      'B1 鄺子延': { w: 0, l: 0, pts: 0, gw: 0, gl: 0 },
      'B2 陈荣邦': { w: 0, l: 0, pts: 0, gw: 0, gl: 0 },
      'B3 潘展鼎': { w: 0, l: 0, pts: 0, gw: 0, gl: 0 },
    };

    const process = (id, p1, p2) => {
      const sc = scores[id];
      if (sc && sc.s1 !== '' && sc.s2 !== '' && sc.s1 !== sc.s2) {
        const s1 = parseInt(sc.s1); const s2 = parseInt(sc.s2);
        stats[p1].gw += s1; stats[p1].gl += s2;
        stats[p2].gw += s2; stats[p2].gl += s1;
        if (s1 > s2) { stats[p1].w++; stats[p1].pts+=2; stats[p2].l++; stats[p2].pts+=1; }
        else { stats[p2].w++; stats[p2].pts+=2; stats[p1].l++; stats[p1].pts+=1; }
      }
    };

    process('mb_1', 'B1 鄺子延', 'B2 陈荣邦');
    process('mb_2', 'B1 鄺子延', 'B3 潘展鼎');
    process('mb_3', 'B2 陈荣邦', 'B3 潘展鼎');

    // 依積分排序，若積分相同依得局數排序
    return Object.entries(stats).sort((a, b) => b[1].pts - a[1].pts || b[1].gw - a[1].gw);
  };

  // --- UI 元件 ---
  const MatchCard = ({ matchId, compact = false }) => {
    const match = MATCH_DATA.find(m => m.id === matchId);
    if (!match) return null;

    const p1 = resolvePlayer(match.p1Ref || match.p1);
    const p2 = resolvePlayer(match.p2Ref || match.p2);
    const score = scores[matchId] || { s1: '', s2: '' };
    
    // 判斷勝負以顯示顏色
    let p1Style = "text-slate-800 font-medium";
    let p2Style = "text-slate-800 font-medium";
    if (score.s1 !== '' && score.s2 !== '' && score.s1 !== score.s2) {
      if (parseInt(score.s1) > parseInt(score.s2)) { p1Style = "text-blue-600 font-bold"; p2Style = "text-slate-400"; }
      else { p2Style = "text-blue-600 font-bold"; p1Style = "text-slate-400"; }
    }
    
    // 判斷是否為決賽以改變框線
    let borderStyle = "border-slate-200 hover:border-blue-300";
    if (match.stage.includes('金盃 決賽')) borderStyle = "border-yellow-400 bg-yellow-50";
    if (match.stage.includes('銀碟 決賽')) borderStyle = "border-slate-400 bg-slate-50";
    if (match.stage.includes('季軍')) borderStyle = "border-orange-300 bg-orange-50";

    return (
      <div className={`bg-white rounded-lg shadow-sm border ${borderStyle} p-3 transition-all w-full max-w-sm`}>
        <div className="flex justify-between items-center mb-2 pb-2 border-b border-slate-100">
          <span className="text-xs font-semibold bg-blue-100 text-blue-800 px-2 py-1 rounded">
            {match.time} | 枱 {match.table}
          </span>
          <span className="text-xs text-slate-500 font-medium">
            {match.group} - {match.stage}
          </span>
        </div>
        
        <div className="flex justify-between items-center mb-2">
          <span className={`text-sm ${p1.status === 'waiting' ? 'text-slate-400 italic text-xs' : p1Style}`}>
            {p1.name}
          </span>
          <input 
            type="number" min="0" max="5"
            value={score.s1}
            onChange={(e) => updateScore(matchId, 's1', e.target.value)}
            disabled={p1.status === 'waiting' || p2.status === 'waiting'}
            className="w-12 p-1 text-center border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:bg-slate-100"
            placeholder="-"
          />
        </div>
        
        <div className="flex justify-between items-center">
          <span className={`text-sm ${p2.status === 'waiting' ? 'text-slate-400 italic text-xs' : p2Style}`}>
            {p2.name}
          </span>
          <input 
            type="number" min="0" max="5"
            value={score.s2}
            onChange={(e) => updateScore(matchId, 's2', e.target.value)}
            disabled={p1.status === 'waiting' || p2.status === 'waiting'}
            className="w-12 p-1 text-center border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:bg-slate-100"
            placeholder="-"
          />
        </div>
      </div>
    );
  };

  // --- 視圖渲染 ---
  const renderSchedule = () => {
    // 依時間分組
    const grouped = MATCH_DATA.reduce((acc, match) => {
      if (!acc[match.time]) acc[match.time] = [];
      acc[match.time].push(match);
      return acc;
    }, {});

    return (
      <div className="space-y-8 pb-12">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-blue-800 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <p>這是現場裁判視圖。請依照時間順序，在此輸入各枱的比賽局數。系統會自動推進勝負方至下一階段賽事。</p>
        </div>
        {Object.entries(grouped).map(([time, matches]) => (
          <div key={time} className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              {time} 時段
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {matches.map(m => <MatchCard key={m.id} matchId={m.id} />)}
            </div>
          </div>
        ))}
      </div>
    );
  };

  // 繪製樹狀圖架構 (水平滾動)
  const renderBracket = (rounds, title, icon) => (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 overflow-x-auto">
      <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        {icon} {title}
      </h3>
      <div className="flex flex-row gap-8 min-w-max pb-4">
        {rounds.map((col, idx) => (
          <div key={idx} className="flex flex-col gap-6 justify-around w-[280px]">
            {col.map(matchId => <MatchCard key={matchId} matchId={matchId} />)}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900">
      {/* 頂部標題 */}
      <header className="bg-slate-900 text-white p-6 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">2526 CCAA 校友會乒乓球比賽</h1>
              <p className="text-slate-400 text-sm">智能賽事管理系統 (自動晉級版)</p>
            </div>
          </div>
          <button 
            onClick={clearData}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-red-900 hover:text-red-100 text-slate-300 rounded-lg text-sm transition-colors border border-slate-700"
          >
            <RefreshCw className="w-4 h-4" /> 重新設定賽事
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-6">
        {/* 導航分頁 */}
        <div className="flex flex-wrap gap-2 mb-8 bg-white p-2 rounded-xl shadow-sm border border-slate-200">
          {[
            { id: 'schedule', icon: <Calendar className="w-4 h-4" />, label: '🕒 現場時間表' },
            { id: 'menA_gold', icon: <Medal className="w-4 h-4 text-yellow-500" />, label: '男A 金盃圖' },
            { id: 'menA_silver', icon: <Medal className="w-4 h-4 text-slate-400" />, label: '男A 銀碟圖' },
            { id: 'women', icon: <Users className="w-4 h-4 text-pink-500" />, label: '女子 晉級圖' },
            { id: 'menB', icon: <RefreshCw className="w-4 h-4 text-emerald-500" />, label: '男B 循環賽' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors flex-1 min-w-[120px] justify-center ${
                activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* 內容區域 */}
        <div className="animate-in fade-in duration-300">
          {activeTab === 'schedule' && renderSchedule()}
          
          {activeTab === 'menA_gold' && renderBracket(
            [
              ['ma_r1_1', 'ma_r1_2', 'ma_r1_3', 'ma_r1_4', 'ma_r1_5', 'ma_r1_6', 'ma_r1_7', 'ma_r1_8'],
              ['ma_gqf_1', 'ma_gqf_2', 'ma_gqf_3', 'ma_gqf_4'],
              ['ma_gsf_1', 'ma_gsf_2'],
              ['ma_g_fin', 'ma_g_3rd']
            ],
            '男A - 金盃爭奪戰 (勝方線)', <Medal className="w-6 h-6 text-yellow-500" />
          )}

          {activeTab === 'menA_silver' && renderBracket(
            [
              ['ma_sqf_1', 'ma_sqf_2', 'ma_sqf_3', 'ma_sqf_4'],
              ['ma_ssf_1', 'ma_ssf_2'],
              ['ma_s_fin']
            ],
            '男A - 銀碟爭奪戰 (敗方跌入線)', <Medal className="w-6 h-6 text-slate-400" />
          )}

          {activeTab === 'women' && (
            <div className="space-y-8">
              {renderBracket(
                [
                  ['w_r1_1', 'w_r1_2'],
                  ['w_gsf_1', 'w_gsf_2'],
                  ['w_g_fin', 'w_g_3rd']
                ],
                '女子組 - 金盃賽事 (G1與G6首輪輪空)', <Trophy className="w-6 h-6 text-pink-500" />
              )}
              {renderBracket(
                [['w_s_fin']],
                '女子組 - 銀碟賽事', <Medal className="w-6 h-6 text-slate-400" />
              )}
            </div>
          )}

          {activeTab === 'menB' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-6">對戰輸入區</h3>
                <div className="space-y-4">
                  <MatchCard matchId="mb_1" />
                  <MatchCard matchId="mb_2" />
                  <MatchCard matchId="mb_3" />
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-6">即時積分榜</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                      <tr>
                        <th className="py-3 px-4 rounded-tl-lg font-semibold">選手</th>
                        <th className="py-3 px-4 font-semibold text-center">勝場</th>
                        <th className="py-3 px-4 font-semibold text-center">負場</th>
                        <th className="py-3 px-4 font-semibold text-center text-blue-600">總積分</th>
                        <th className="py-3 px-4 font-semibold text-center text-slate-400">得局</th>
                      </tr>
                    </thead>
                    <tbody>
                      {getRoundRobinStats().map(([player, data], idx) => (
                        <tr key={player} className="border-b border-slate-100 hover:bg-slate-50">
                          <td className="py-3 px-4 font-medium text-slate-800 flex items-center gap-2">
                            {idx === 0 && <Medal className="w-4 h-4 text-yellow-500" />}
                            {idx === 1 && <Medal className="w-4 h-4 text-slate-400" />}
                            {idx === 2 && <Medal className="w-4 h-4 text-orange-400" />}
                            {player}
                          </td>
                          <td className="py-3 px-4 text-center text-emerald-600 font-medium">{data.w}</td>
                          <td className="py-3 px-4 text-center text-red-500">{data.l}</td>
                          <td className="py-3 px-4 text-center font-bold text-blue-600 text-base">{data.pts}</td>
                          <td className="py-3 px-4 text-center text-slate-500">{data.gw}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-slate-500 mt-4 bg-slate-50 p-3 rounded border border-slate-100">
                  * 積分計算規則：勝一場得 2 分，負一場得 1 分。若積分相同，將根據總得局數排序。
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
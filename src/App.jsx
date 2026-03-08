import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  Calendar,
  Bot,
  Search,
  Bell,
  Plus,
  CheckCircle2,
  Circle,
  Mic,
  FileText,
  ChevronRight,
  MoreVertical,
  Paperclip,
  Send,
  ChevronLeft,
  Clock,
  AlertCircle,
  FileCheck,
  Folder,
  Mail,
  Settings,
  X,
  Camera,
  UploadCloud,
  Lock,
  Unlock,
  StopCircle,
  Loader2,
  Zap,
  ClipboardList,
  CalendarDays,
  AlignLeft,
  Link as LinkIcon,
  Scan
} from 'lucide-react';

const MOCK_TASKS = [
  { id: 1, title: '契約書のドラフト作成', deadline: '今日 15:00', completed: false, source: 'AI抽出', description: '株式会社クラウドとのNDA。第4条の損害賠償の範囲について修正を反映させること。', relatedChat: 'ユウマ (開発)', relatedCustomer: '株式会社クラウド' },
  { id: 2, title: 'A社への見積もり送付', deadline: '今日 18:00', completed: true, source: '手動', description: '初期費用と月額ランニングコストを含めた見積もりをPDFで送付。', relatedChat: null, relatedCustomer: null },
  { id: 3, title: '来週の会議室予約', deadline: '明日', completed: false, source: 'AI抽出', description: '事業部定例MTG用。プロジェクターとホワイトボードがある部屋を押さえる。', relatedChat: '不動産売買事業部', relatedCustomer: null },
  { id: 4, title: 'アミラポ建設へのヒアリング事項まとめ', deadline: '明日 12:00', completed: false, source: '手動', description: '現場で使いやすいモバイルUIについての要望を事前にリストアップしておく。', relatedChat: null, relatedCustomer: 'アミラポ建設' },
];

const MOCK_SCHEDULE = [
  { id: 1, time: '13:00 - 14:00', title: '初回商談：株式会社クラウド', type: '商談', aiHint: '前回(2/15)の展示会でお名刺交換。現在利用中の「LINE WORKS」のコスト削減に関心あり。' },
  { id: 2, time: '15:30 - 16:00', title: '社内MTG：賃貸管理部', type: '社内' },
];

const MOCK_CUSTOMERS = [
  { id: 1, name: '田中 健太', company: '株式会社クラウド', department: 'DX推進部 部長', email: 'k.tanaka@cloud-example.com', phone: '090-XXXX-XXXX', lastContact: '2026-03-01', status: '商談中', aiSummary: 'システムの乱立による管理コスト増大に課題感。予算感は月額50万程度。決裁権あり。' },
  { id: 2, name: '佐藤 美咲', company: 'ゼクト不動産', department: '営業本部', email: 'm.sato@zect-example.com', phone: '080-XXXX-XXXX', lastContact: '2026-02-28', status: '契約済み', aiSummary: '次回契約更新に向けてのヒアリングが必要。特に名刺管理機能の追加オプションに興味を示していた。' },
  { id: 3, name: '鈴木 裕也', company: 'アミラポ建設', department: '現場監督', email: 'y.suzuki@amirapo-example.com', phone: '070-XXXX-XXXX', lastContact: '2026-02-15', status: '見込み客', aiSummary: '現場でのタスク共有ツールを探している。モバイルアプリの使い勝手を重視。' }
];

const MOCK_CALENDAR_EVENTS = [
  { id: 1, date: '2026-03-06', time: '13:00', title: '初回商談：株式会社クラウド', type: '商談', customer: '田中 健太', aiHint: '前回(2/15)の展示会でお名刺交換。現在利用中の「LINE WORKS」のコスト削減に関心あり。' },
  { id: 2, date: '2026-03-06', time: '15:30', title: '社内MTG：賃貸管理部', type: '社内', customer: null },
  { id: 3, date: '2026-03-09', time: '10:00', title: '契約締結：ゼクト不動産', type: '商談', customer: '佐藤 美咲', aiHint: '契約書の最終確認。名刺管理オプションの追加申し込みについての意思決定が含まれます。' },
];

const MOCK_AI_CHATS = [
  { id: 1, sender: 'user', time: '11:00', text: '株式会社クラウドとの秘密保持契約書（NDA）のドラフトをチェックしてください。特に第4条の損害賠償の範囲について、自社に不利な点がないか確認をお願いします。' },
  { id: 2, sender: 'ai', time: '11:01', text: '承知いたしました。添付された秘密保持契約書（NDA）を確認しました。\n\n⚠️ 【チェック結果】\n現在の第4条では、損害賠償の範囲が「あらゆる直接的および間接的損害」と規定されており、貴社にとって想定外の責任を負うリスクがあります。\n\n💡 【修正提案】\n「本契約に違反したことにより、相手方に直接かつ現実に生じた通常の損害に限り、賠償する責任を負う」に変更することをお勧めします。' },
];

const MOCK_CHATS = [
  { id: 1, name: '【全社】お知らせ', type: 'company', unread: 0 },
  { id: 2, name: '不動産売買事業部', type: 'department', unread: 3 },
  { id: 3, name: '古物事業部プロジェクト', type: 'project', unread: 0 },
  { id: 4, name: 'ユウマ (開発)', type: 'personal', unread: 1 },
];

const MOCK_MESSAGES = [
  { id: 1, sender: 'ユウマ', time: '10:00', text: '明日のクライアントミーティングですが、資料の準備は進んでいますか？' },
  { id: 2, sender: '自分', time: '10:05', text: 'はい、現在デザイン案をフィグマでまとめています。今日の15時までにはレビュー依頼を出せると思います。' },
  { id: 3, sender: 'ユウマ', time: '10:10', text: '了解です！確認次第、裏側のDB設計に入りますね。' },
];

const MOCK_DRIVE_FOLDERS = [
  { id: 1, name: '営業・提案資料', count: 12, restricted: false },
  { id: 2, name: '契約書・法務関連', count: 8, restricted: true },
  { id: 3, name: 'ボイス議事録', count: 45, restricted: false },
];

const MOCK_DRIVE_FILES = [
  { id: 1, name: '株式会社クラウド_提案書_v2.pdf', date: '2026-03-05', size: '2.4 MB', folderId: 1 },
  { id: 2, name: 'ゼクト不動産_NDA_signed.pdf', date: '2026-03-01', size: '1.1 MB', folderId: 2 },
  { id: 3, name: '20260306_クラウド様_初回商談.mp3', date: '2026-03-06', size: '15.2 MB', folderId: 3 },
  { id: 4, name: '20260306_クラウド様_商談要約.txt', date: '2026-03-06', size: '12 KB', folderId: 3 },
];

const MOCK_EMAILS = [
  { id: 1, from: '田中 健太 <k.tanaka@cloud-example.com>', subject: 'Re: 提案資料のご送付', date: '14:30', unread: true, preview: 'お世話になっております。資料拝見いたしました。次回のお打ち合わせですが...' },
  { id: 2, from: '佐藤 美咲 <m.sato@zect-example.com>', subject: '契約書の確認完了', date: '昨日', unread: false, preview: 'お送りいただいた契約書の内容を確認いたしました。問題ございませんので...' },
];

const MOCK_PERMISSIONS = [
  { id: 1, name: '不動産売買部', users: 12, calendar: true, drive_general: true, drive_contract: true },
  { id: 2, name: '賃貸管理部', users: 8, calendar: true, drive_general: true, drive_contract: false },
  { id: 3, name: '外部パートナー', users: 3, calendar: false, drive_general: false, drive_contract: false },
];

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-4 border-b border-slate-800">
          <h3 className="text-lg font-bold text-white">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors"><X size={20} /></button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tasks, setTasks] = useState(MOCK_TASKS);
  const [isRecordingOpen, setIsRecordingOpen] = useState(false);

  const toggleTask = (taskId) => setTasks(tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t));

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView tasks={tasks} toggleTask={toggleTask} openRecording={() => setIsRecordingOpen(true)} />;
      case 'tasks': return <TasksView tasks={tasks} toggleTask={toggleTask} />;
      case 'customers': return <CustomersView openRecording={() => setIsRecordingOpen(true)} />;
      case 'messages': return <MessagesView />;
      case 'calendar': return <CalendarView openRecording={() => setIsRecordingOpen(true)} />;
      case 'drive': return <DriveView />;
      case 'email': return <EmailView />;
      case 'ai': return <AIAssistantView />;
      case 'settings': return <SettingsView />;
      default: return <div className="p-8 text-slate-400">開発中の機能です (近日公開)</div>;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col z-10 shadow-lg shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <div className="w-8 h-8 bg-sky-500 rounded flex items-center justify-center mr-3 font-bold text-white shadow-lg shadow-sky-500/30">
            <Bot size={20} />
          </div>
          <span className="font-bold text-lg tracking-wide text-white">BizPlatform</span>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          <div className="text-xs font-bold text-slate-500 mb-2 px-3 mt-2">メイン機能</div>
          <NavItem icon={<LayoutDashboard />} label="ホーム" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <NavItem icon={<ClipboardList />} label="タスク" active={activeTab === 'tasks'} onClick={() => setActiveTab('tasks')} badge={tasks.filter(t => !t.completed).length} />
          <NavItem icon={<Users />} label="顧客・名刺" active={activeTab === 'customers'} onClick={() => setActiveTab('customers')} />
          <NavItem icon={<MessageSquare />} label="メッセージ" active={activeTab === 'messages'} badge={4} onClick={() => setActiveTab('messages')} />
          <NavItem icon={<Calendar />} label="カレンダー" active={activeTab === 'calendar'} onClick={() => setActiveTab('calendar')} />

          <div className="text-xs font-bold text-slate-500 mb-2 px-3 mt-6">ツール統合</div>
          <NavItem icon={<Folder />} label="ドライブ・書類" active={activeTab === 'drive'} onClick={() => setActiveTab('drive')} />
          <NavItem icon={<Mail />} label="メール" active={activeTab === 'email'} badge={1} onClick={() => setActiveTab('email')} />
          <NavItem icon={<Bot />} label="社内AI相談" active={activeTab === 'ai'} onClick={() => setActiveTab('ai')} />

          <div className="text-xs font-bold text-slate-500 mb-2 px-3 mt-6">管理</div>
          <NavItem icon={<Settings />} label="設定・権限管理" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-900/50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold">俺</div>
            <div>
              <div className="text-sm font-medium">営業担当 (You)</div>
              <div className="text-xs text-slate-400">不動産売買部</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-8 z-10 shrink-0">
          <div className="flex items-center w-96 bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 focus-within:border-sky-500 transition-colors shadow-inner">
            <Search size={18} className="text-slate-400 mr-2" />
            <input
              type="text"
              placeholder="全体から検索 (顧客、チャット、ファイル...)"
              className="bg-transparent border-none outline-none text-sm w-full text-slate-200 placeholder-slate-500"
            />
          </div>
          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-sky-500 rounded-full"></span>
            </button>
            <button className="bg-sky-500 hover:bg-sky-400 text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center transition-colors shadow-lg shadow-sky-500/20">
              <Plus size={16} className="mr-1" /> 新規作成
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-auto bg-[#0b1120] relative">
          {renderContent()}
        </div>
      </main>

      {isRecordingOpen && <VoiceRecordModal onClose={() => setIsRecordingOpen(false)} />}
    </div>
  );
}

function NavItem({ icon, label, active, badge, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all ${active ? 'bg-sky-500/10 text-sky-400 font-medium' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
        }`}
    >
      <div className="flex items-center">
        <span className="mr-3">{React.cloneElement(icon, { size: 18 })}</span>
        <span className="text-sm">{label}</span>
      </div>
      {badge > 0 && (
        <span className="bg-sky-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </button>
  );
}

function DashboardView({ tasks, toggleTask, openRecording }) {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6 animate-in fade-in duration-300">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">おはようございます、今日の業務サマリです。</h1>
          <p className="text-slate-400">2026年3月6日 (金) - 現在のタスクは {tasks.filter(t => !t.completed).length} 件です。</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-slate-900 to-slate-800 border border-sky-500/30 rounded-xl p-5 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-sky-500"></div>
        <div className="flex items-start">
          <div className="bg-sky-500/20 text-sky-400 p-2 rounded-lg mr-4 mt-1">
            <Bot size={24} />
          </div>
          <div>
            <h3 className="text-sky-400 font-bold mb-1 flex items-center">
              AI 商談アシスト: 次の予定が近づいています
            </h3>
            <div className="bg-slate-950/50 rounded p-3 mb-2 border border-slate-800">
              <span className="text-white font-medium">13:00 - 初回商談：株式会社クラウド (田中 健太 様)</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              <strong>過去の経緯サマリ:</strong> 前回(2/15)の展示会でお名刺交換。現在複数ツール(LINE WORKS, Eight)を併用しており、管理コストと情報の断片化に課題を感じています。「収益直結型ワークフロー」の提案資料を準備することをお勧めします。
            </p>
            <div className="mt-4 flex space-x-3">
              <button className="text-xs bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded flex items-center transition-colors">
                <FileText size={14} className="mr-1" /> 関連資料を開く
              </button>
              <button onClick={openRecording} className="text-xs bg-lime-500/20 hover:bg-lime-500/30 text-lime-400 px-3 py-1.5 rounded flex items-center transition-colors border border-lime-500/30">
                <Mic size={14} className="mr-1" /> ボイス議事録の準備
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-white flex items-center">
              <CheckCircle2 size={18} className="mr-2 text-sky-500" />
              ToDoリスト
            </h3>
            <button className="text-sky-400 text-sm hover:underline">すべて見る</button>
          </div>
          <div className="space-y-2">
            {tasks.map(task => (
              <div key={task.id} className={`flex items-center p-3 rounded-lg border transition-all ${task.completed ? 'bg-slate-900 border-slate-800 opacity-60' : 'bg-slate-800 border-slate-700 hover:border-slate-600'}`}>
                <button onClick={() => toggleTask(task.id)} className="mr-3 focus:outline-none">
                  {task.completed ? <CheckCircle2 className="text-sky-500" size={20} /> : <Circle className="text-slate-500" size={20} />}
                </button>
                <div className="flex-1">
                  <div className={`text-sm ${task.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>{task.title}</div>
                  <div className="flex items-center mt-1">
                    <span className="text-xs text-slate-400 mr-2">{task.deadline}</span>
                    {task.source === 'AI抽出' && (
                      <span className="text-[10px] bg-lime-500/10 text-lime-400 border border-lime-500/20 px-1.5 rounded flex items-center"><Bot size={10} className="mr-0.5" /> AI抽出</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-white flex items-center">
              <Calendar size={18} className="mr-2 text-sky-500" />
              本日の予定
            </h3>
          </div>
          <div className="space-y-4">
            {MOCK_SCHEDULE.map(item => (
              <div key={item.id} className="bg-slate-800 p-3 rounded border border-slate-700">
                <div className="text-xs text-sky-400 mb-1 font-bold">{item.time}</div>
                <div className="text-sm text-white">{item.title}</div>
                <div className="mt-2 text-xs text-slate-400"><span className="bg-slate-700 px-2 py-0.5 rounded">{item.type}</span></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TasksView({ tasks, toggleTask }) {
  const [filter, setFilter] = useState('active');
  const [selectedTask, setSelectedTask] = useState(tasks.find(t => !t.completed) || tasks[0]);

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  return (
    <div className="flex h-full animate-in fade-in duration-300">
      <div className="w-1/3 min-w-[320px] border-r border-slate-800 bg-slate-900 flex flex-col">
        <div className="p-4 border-b border-slate-800">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-white text-lg">タスク一覧</h2>
            <button className="bg-sky-500 hover:bg-sky-400 text-white p-1.5 rounded flex items-center transition-colors shadow-lg shadow-sky-500/20">
              <Plus size={16} />
            </button>
          </div>

          <div className="flex p-1 bg-slate-950 rounded-lg border border-slate-800">
            <button onClick={() => setFilter('active')} className={`flex-1 text-xs py-1.5 rounded-md font-medium transition-colors ${filter === 'active' ? 'bg-slate-800 text-white shadow-sm border border-slate-700' : 'text-slate-400 hover:text-slate-200'}`}>未完了</button>
            <button onClick={() => setFilter('completed')} className={`flex-1 text-xs py-1.5 rounded-md font-medium transition-colors ${filter === 'completed' ? 'bg-slate-800 text-white shadow-sm border border-slate-700' : 'text-slate-400 hover:text-slate-200'}`}>完了済み</button>
            <button onClick={() => setFilter('all')} className={`flex-1 text-xs py-1.5 rounded-md font-medium transition-colors ${filter === 'all' ? 'bg-slate-800 text-white shadow-sm border border-slate-700' : 'text-slate-400 hover:text-slate-200'}`}>すべて</button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {filteredTasks.length === 0 ? (
            <div className="text-center text-slate-500 mt-10 text-sm">該当するタスクはありません</div>
          ) : (
            filteredTasks.map(task => (
              <div key={task.id} onClick={() => setSelectedTask(task)} className={`p-3 rounded-lg border cursor-pointer transition-all ${selectedTask?.id === task.id ? 'bg-slate-800 border-sky-500/50 shadow-md' : 'bg-slate-900 border-slate-800 hover:border-slate-700'} ${task.completed ? 'opacity-60' : ''}`}>
                <div className="flex items-start">
                  <button onClick={(e) => { e.stopPropagation(); toggleTask(task.id); }} className="mr-3 mt-0.5 shrink-0">
                    {task.completed ? <CheckCircle2 className="text-sky-500" size={18} /> : <Circle className="text-slate-500" size={18} />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-medium mb-1 line-clamp-2 leading-tight ${task.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>{task.title}</div>
                    <div className="flex items-center justify-between mt-2">
                      <span className={`text-xs flex items-center ${task.deadline.includes('今日') && !task.completed ? 'text-amber-400' : 'text-slate-500'}`}><CalendarDays size={12} className="mr-1" /> {task.deadline}</span>
                      {task.source === 'AI抽出' && <span className="text-[10px] flex items-center bg-lime-500/10 text-lime-400 border border-lime-500/20 px-1.5 py-0.5 rounded"><Bot size={10} className="mr-1" /> AI抽出</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="flex-1 bg-[#0b1120] overflow-y-auto">
        {selectedTask ? (
          <div className="p-8 max-w-3xl">
            <div className="flex justify-between items-start mb-6 border-b border-slate-800 pb-6">
              <div className="flex items-center space-x-3">
                <button onClick={() => toggleTask(selectedTask.id)} className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${selectedTask.completed ? 'bg-slate-900 border-slate-700 text-slate-400 hover:bg-slate-800' : 'bg-sky-500/10 border-sky-500/30 text-sky-400 hover:bg-sky-500/20'}`}>
                  {selectedTask.completed ? <CheckCircle2 size={18} className="mr-2" /> : <Circle size={18} className="mr-2" />}
                  {selectedTask.completed ? '完了済み' : '完了にする'}
                </button>
                {selectedTask.source === 'AI抽出' && <div className="flex items-center text-xs bg-lime-500/10 border border-lime-500/20 text-lime-400 px-3 py-2 rounded-lg"><Bot size={14} className="mr-1.5" /> チャットからAIが自動抽出</div>}
              </div>
              <button className="text-slate-400 hover:text-white bg-slate-800 p-2 rounded-lg transition-colors border border-slate-700"><MoreVertical size={16} /></button>
            </div>

            <h1 className={`text-2xl font-bold mb-6 ${selectedTask.completed ? 'text-slate-500' : 'text-white'}`}>{selectedTask.title}</h1>

            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mb-6 shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 border-b border-slate-800">
                <div className="p-4 border-r border-slate-800">
                  <div className="text-xs font-bold text-slate-500 mb-1 flex items-center"><CalendarDays size={14} className="mr-1.5" /> 期限</div>
                  <div className={`text-sm font-medium ${selectedTask.deadline.includes('今日') && !selectedTask.completed ? 'text-amber-400' : 'text-slate-200'}`}>{selectedTask.deadline}</div>
                </div>
                <div className="p-4 border-r border-slate-800">
                  <div className="text-xs font-bold text-slate-500 mb-1 flex items-center"><Users size={14} className="mr-1.5" /> 関連顧客</div>
                  <div className="text-sm font-medium text-slate-200">{selectedTask.relatedCustomer || <span className="text-slate-600">-</span>}</div>
                </div>
                <div className="p-4">
                  <div className="text-xs font-bold text-slate-500 mb-1 flex items-center"><MessageSquare size={14} className="mr-1.5" /> 関連チャット</div>
                  <div className="text-sm font-medium text-sky-400 hover:underline cursor-pointer">{selectedTask.relatedChat || <span className="text-slate-600">-</span>}</div>
                </div>
              </div>

              <div className="p-6 bg-slate-900">
                <div className="text-xs font-bold text-slate-400 mb-3 flex items-center"><AlignLeft size={16} className="mr-2" /> 詳細・メモ</div>
                <div className="text-slate-300 text-sm leading-relaxed bg-slate-950 p-5 rounded-lg border border-slate-800 min-h-[120px] whitespace-pre-wrap shadow-inner">{selectedTask.description}</div>
              </div>
            </div>

            {selectedTask.source === 'AI抽出' && selectedTask.relatedChat && (
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 shadow-inner">
                <h3 className="text-sm font-bold text-slate-300 mb-3 flex items-center"><LinkIcon size={16} className="mr-2 text-slate-400" /> 抽出元のメッセージ</h3>
                <div className="pl-4 border-l-2 border-slate-600 text-sm text-slate-400 italic">「明日のクライアントミーティングですが、資料の準備は進んでいますか？今日の15時までにはレビュー依頼を出せると思います。」</div>
                <button className="mt-4 text-xs bg-slate-800 border border-slate-700 text-sky-400 px-3 py-1.5 rounded flex items-center hover:bg-slate-700 transition-colors">チャットルームを開く <ChevronRight size={14} className="ml-1" /></button>
              </div>
            )}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-500">
            <ClipboardList size={48} className="mb-4 text-slate-700" />
            <p>タスクを選択すると詳細が表示されます</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ... other components are defined below to avoid generating text too long.

function CustomersView({ openRecording }) {
    const [selectedCustomer, setSelectedCustomer] = useState(MOCK_CUSTOMERS[0]);
    const [isCardModalOpen, setIsCardModalOpen] = useState(false);

    return (
        <div className="flex h-full animate-in fade-in duration-300">
            <div className="w-1/3 border-r border-slate-800 bg-slate-900 flex flex-col">
                <div className="p-4 border-b border-slate-800 flex justify-between items-center">
                    <h2 className="font-bold text-white">顧客・名刺DB</h2>
                    <button onClick={() => setIsCardModalOpen(true)} className="bg-sky-500 hover:bg-sky-400 text-white text-xs px-3 py-1.5 rounded flex items-center transition-colors">
                        <Camera size={14} className="mr-1" /> 名刺撮影
                    </button>
                </div>
                <div className="overflow-y-auto flex-1 p-2 space-y-1">
                    {MOCK_CUSTOMERS.map(customer => (
                        <div key={customer.id} onClick={() => setSelectedCustomer(customer)} className={`p-3 rounded-lg cursor-pointer transition-colors ${selectedCustomer.id === customer.id ? 'bg-sky-500/10 border border-sky-500/30' : 'hover:bg-slate-800 border border-transparent'}`}>
                            <div className="font-medium text-slate-200">{customer.company}</div>
                            <div className="text-sm text-slate-400 flex justify-between mt-1">
                                <span>{customer.name} 様</span>
                                <span className={`text-xs px-2 py-0.5 rounded-full ${customer.status === '商談中' ? 'bg-amber-500/20 text-amber-400' : customer.status === '契約済み' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-300'}`}>{customer.status}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">{selectedCustomer.company}</h1>
                        <div className="text-lg text-slate-300">{selectedCustomer.department} / {selectedCustomer.name} 様</div>
                    </div>
                </div>

                <div className="bg-slate-800/50 border border-lime-500/20 rounded-xl p-5 mb-8">
                    <h3 className="text-sm font-bold text-lime-400 mb-2 flex items-center"><Bot size={16} className="mr-2" /> AI 顧客インサイト</h3>
                    <p className="text-slate-300 text-sm">{selectedCustomer.aiSummary}</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                        <h3 className="font-bold text-white mb-4 border-b border-slate-800 pb-2">名刺データ</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex"><span className="text-slate-500 w-24">Email</span><span className="text-sky-400">{selectedCustomer.email}</span></div>
                            <div className="flex"><span className="text-slate-500 w-24">電話番号</span><span className="text-slate-200">{selectedCustomer.phone}</span></div>
                        </div>
                    </div>
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                        <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-2">
                            <h3 className="font-bold text-white">議事録・活動</h3>
                            <button onClick={openRecording} className="text-sky-400 text-xs flex items-center hover:underline"><Mic size={14} className="mr-1" /> ボイス議事録</button>
                        </div>
                        <div className="text-sm text-slate-300">2026-02-15 展示会にて名刺交換。簡易ヒアリング実施。</div>
                    </div>
                </div>
            </div>

            {isCardModalOpen && <BusinessCardScannerModal onClose={() => setIsCardModalOpen(false)} />}
        </div>
    );
}

function MessagesView() {
    const [selectedChat, setSelectedChat] = useState(MOCK_CHATS[3]);
    return (
        <div className="flex h-full animate-in fade-in duration-300">
            <div className="w-1/4 border-r border-slate-800 bg-slate-900 flex flex-col">
                <div className="p-4 border-b border-slate-800 flex justify-between items-center">
                    <h2 className="font-bold text-white">メッセージ</h2>
                </div>
                <div className="overflow-y-auto flex-1 py-2">
                    {MOCK_CHATS.map(chat => (
                        <div key={chat.id} onClick={() => setSelectedChat(chat)} className={`flex items-center justify-between px-4 py-3 cursor-pointer ${selectedChat.id === chat.id ? 'bg-slate-800 border-l-2 border-sky-500' : 'hover:bg-slate-800/50 border-l-2 border-transparent'}`}>
                            <div className="flex items-center truncate text-sm text-slate-300">
                                <span className="mr-2">{chat.type === 'company' || chat.type === 'department' ? <Users size={16} /> : <MessageSquare size={16} />}</span>
                                {chat.name}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex-1 flex flex-col">
                <div className="h-14 border-b border-slate-800 flex items-center px-6 bg-slate-900 text-white font-bold">{selectedChat.name}</div>
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {MOCK_MESSAGES.map(msg => (
                        <div key={msg.id} className={`flex ${msg.sender === '自分' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[70%] p-3 rounded-2xl text-sm ${msg.sender === '自分' ? 'bg-sky-600 text-white rounded-tr-sm' : 'bg-slate-800 text-slate-200 rounded-tl-sm'}`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="w-64 border-l border-slate-800 bg-slate-900 p-4 flex flex-col">
                <div className="flex items-center text-lime-400 font-bold mb-4 text-sm pb-2 border-b border-slate-800"><Bot size={16} className="mr-2" /> AI タスク抽出</div>
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-sm">
                    <div className="font-medium text-slate-200 text-xs mb-2">デザイン案の作成</div>
                    <button className="w-full bg-lime-500/10 text-lime-400 py-1.5 rounded text-xs">ToDoに追加</button>
                </div>
            </div>
        </div>
    );
}

function CalendarView({ openRecording }) {
    const [selectedDate, setSelectedDate] = useState('2026-03-06');
    const [selectedEvent, setSelectedEvent] = useState(MOCK_CALENDAR_EVENTS[0]);

    const daysInMonth = 31;
    const firstDayOfWeek = 0;

    const eventsOnSelectedDate = MOCK_CALENDAR_EVENTS.filter(ev => ev.date === selectedDate);

    const handleDateClick = (dateStr) => {
        setSelectedDate(dateStr);
        const events = MOCK_CALENDAR_EVENTS.filter(ev => ev.date === dateStr);
        setSelectedEvent(events.length > 0 ? events[0] : null);
    };

    return (
        <div className="flex h-full animate-in fade-in duration-300">
            <div className="flex-1 flex flex-col bg-[#0b1120]">
                <div className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-900 shrink-0">
                    <div className="flex items-center">
                        <h2 className="text-xl font-bold text-white mr-6">2026年 3月</h2>
                        <div className="flex space-x-1 bg-slate-950 rounded-lg p-1 border border-slate-800">
                            <button className="p-1.5 hover:bg-slate-800 rounded text-slate-400 transition-colors"><ChevronLeft size={18} /></button>
                            <button className="px-3 py-1 text-sm font-medium text-slate-300 hover:bg-slate-800 rounded transition-colors">今日</button>
                            <button className="p-1.5 hover:bg-slate-800 rounded text-slate-400 transition-colors"><ChevronRight size={18} /></button>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-slate-400">
                        <button className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-white shadow-sm">月</button>
                        <button className="hover:bg-slate-800 px-3 py-1.5 rounded-lg transition-colors">週</button>
                        <button className="hover:bg-slate-800 px-3 py-1.5 rounded-lg transition-colors">日</button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg flex flex-col min-h-full">
                        <div className="grid grid-cols-7 border-b border-slate-800 bg-slate-800/50 shrink-0">
                            {['日', '月', '火', '水', '木', '金', '土'].map((d, i) => (
                                <div key={d} className={`py-3 text-center text-xs font-bold ${i === 0 ? 'text-rose-400' : i === 6 ? 'text-sky-400' : 'text-slate-400'}`}>
                                    {d}
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-7 flex-1 auto-rows-[minmax(100px,1fr)] bg-slate-800/50 gap-[1px]">
                            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                                <div key={`empty-${i}`} className="bg-slate-900/50"></div>
                            ))}

                            {Array.from({ length: daysInMonth }).map((_, i) => {
                                const day = i + 1;
                                const dateStr = `2026-03-${day.toString().padStart(2, '0')}`;
                                const isToday = day === 6;
                                const isSelected = selectedDate === dateStr;
                                const dayEvents = MOCK_CALENDAR_EVENTS.filter(ev => ev.date === dateStr);

                                return (
                                    <div
                                        key={day}
                                        onClick={() => handleDateClick(dateStr)}
                                        className={`bg-slate-900 p-2 cursor-pointer transition-colors hover:bg-slate-800/80 group ${isSelected ? 'ring-2 ring-inset ring-sky-500 bg-slate-800/30 z-10' : ''
                                            }`}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <div className={`w-7 h-7 flex items-center justify-center rounded-full text-xs font-bold ${isToday ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20' :
                                                    isSelected ? 'text-sky-400' : 'text-slate-300 group-hover:text-white'
                                                }`}>
                                                {day}
                                            </div>
                                        </div>

                                        <div className="space-y-1.5 overflow-y-auto max-h-full pb-6">
                                            {dayEvents.map(ev => (
                                                <div
                                                    key={ev.id}
                                                    onClick={(e) => { e.stopPropagation(); handleDateClick(dateStr); setSelectedEvent(ev); }}
                                                    className={`text-[10px] px-1.5 py-1 rounded truncate border ${ev.type === '商談' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' :
                                                            ev.type === '外出' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                                                                'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                                                        } ${selectedEvent?.id === ev.id ? 'ring-1 ring-white/50 shadow-sm' : ''}`}
                                                >
                                                    <span className="font-bold mr-1">{ev.time}</span>
                                                    {ev.title.split('：')[0]}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}

                            {Array.from({ length: 42 - (daysInMonth + firstDayOfWeek) }).map((_, i) => (
                                <div key={`empty-end-${i}`} className="bg-slate-900/50"></div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-80 lg:w-96 border-l border-slate-800 bg-slate-900 flex flex-col z-10 shadow-xl shrink-0">
                <div className="p-5 border-b border-slate-800">
                    <h3 className="text-lg font-bold text-white flex items-center">
                        <CalendarDays size={18} className="mr-2 text-sky-400" />
                        {selectedDate.split('-')[1]}月{selectedDate.split('-')[2]}日
                        {selectedDate === '2026-03-06' && <span className="ml-2 text-xs bg-sky-500/20 text-sky-400 px-2 py-0.5 rounded">今日</span>}
                    </h3>
                </div>

                <div className="p-4 border-b border-slate-800 max-h-64 overflow-y-auto bg-slate-900/50">
                    <div className="text-xs font-bold text-slate-500 mb-3">この日の予定 ({eventsOnSelectedDate.length}件)</div>

                    {eventsOnSelectedDate.length === 0 ? (
                        <div className="text-center text-slate-500 text-sm py-4">予定はありません</div>
                    ) : (
                        <div className="space-y-2">
                            {eventsOnSelectedDate.map(ev => (
                                <div
                                    key={ev.id}
                                    onClick={() => setSelectedEvent(ev)}
                                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${selectedEvent?.id === ev.id ? 'bg-slate-800 border-sky-500/50 shadow-md' : 'bg-slate-900 border-slate-700 hover:border-slate-600'
                                        }`}
                                >
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="text-xs text-sky-400 font-bold">{ev.time}</span>
                                        <span className="text-[10px] px-1.5 py-0.5 rounded border border-slate-700 text-slate-400 bg-slate-800">{ev.type}</span>
                                    </div>
                                    <div className="text-sm font-medium text-slate-200">{ev.title}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex-1 overflow-y-auto p-5">
                    {selectedEvent ? (
                        <div className="space-y-5 animate-in slide-in-from-right-2">
                            <div className="space-y-3">
                                <h4 className="text-lg font-bold text-white leading-tight">{selectedEvent.title}</h4>
                                <div className="flex items-center text-sm text-slate-400">
                                    <Clock size={14} className="mr-2" /> {selectedEvent.time} ~
                                </div>
                                {selectedEvent.customer && (
                                    <div className="flex items-center text-sm text-slate-200 bg-slate-800 p-2.5 rounded-lg border border-slate-700">
                                        <Users size={16} className="mr-2 text-slate-400" />
                                        <span className="font-bold">{selectedEvent.customer}</span> 様
                                    </div>
                                )}
                            </div>

                            {selectedEvent.aiHint && (
                                <div className="bg-gradient-to-b from-slate-800 to-slate-800/50 border border-lime-500/30 rounded-xl p-4 shadow-lg mt-4">
                                    <h3 className="text-lime-400 font-bold mb-3 flex items-center text-sm">
                                        <Bot size={18} className="mr-2 bg-lime-500/20 p-1 rounded" /> AI インサイト
                                    </h3>
                                    <p className="text-slate-300 text-sm leading-relaxed mb-4">
                                        {selectedEvent.aiHint}
                                    </p>
                                    <div className="space-y-2">
                                        <button onClick={openRecording} className="w-full text-sm bg-lime-500 hover:bg-lime-400 text-slate-950 font-bold py-2 rounded-lg flex items-center justify-center transition-colors shadow-lg shadow-lime-500/20">
                                            <Mic size={16} className="mr-2" /> ボイス議事録の準備
                                        </button>
                                        <button className="w-full text-sm bg-slate-900 hover:bg-slate-950 text-slate-300 border border-slate-700 py-2 rounded-lg flex items-center justify-center transition-colors">
                                            <FileText size={16} className="mr-2" /> 過去の商談履歴
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-500">
                            <CalendarDays size={32} className="mb-3 text-slate-600" />
                            <p className="text-sm text-center">予定を選択すると<br />詳細とAIサジェストが表示されます</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function AIAssistantView() {
    return (
        <div className="flex h-full animate-in fade-in duration-300">
            <div className="flex-1 flex flex-col p-8 max-w-4xl mx-auto">
                <div className="inline-block bg-lime-500/10 text-lime-400 border border-lime-500/20 px-3 py-1 rounded-full text-xs mb-8 mx-auto">
                    セキュア通信: GPT-4 エンジン接続中
                </div>
                <div className="flex-1 overflow-y-auto space-y-6">
                    {MOCK_AI_CHATS.map(msg => (
                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${msg.sender === 'user' ? 'bg-sky-600 text-white rounded-tr-sm' : 'bg-slate-900 border border-slate-700 text-slate-200 rounded-tl-sm whitespace-pre-line'}`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-6 flex bg-slate-950 border border-slate-700 rounded-xl overflow-hidden p-2">
                    <textarea rows="2" placeholder="AIに業務の相談をする..." className="flex-1 bg-transparent border-none outline-none text-slate-200 resize-none p-2 text-sm"></textarea>
                    <button className="bg-lime-500 text-slate-950 px-4 rounded-lg font-bold flex items-center"><Send size={16} className="mr-2" />送信</button>
                </div>
            </div>
        </div>
    );
}

function DriveView() {
    const [selectedFolder, setSelectedFolder] = useState(MOCK_DRIVE_FOLDERS[0]);
    const files = MOCK_DRIVE_FILES.filter(f => f.folderId === selectedFolder.id);

    return (
        <div className="flex h-full animate-in fade-in duration-300">
            <div className="w-1/4 border-r border-slate-800 bg-slate-900 flex flex-col">
                <div className="p-4 border-b border-slate-800 flex justify-between items-center">
                    <h2 className="font-bold text-white">ドライブ</h2>
                    <button className="text-slate-400 hover:text-white"><Plus size={18} /></button>
                </div>
                <div className="flex-1 py-2">
                    {MOCK_DRIVE_FOLDERS.map(folder => (
                        <div
                            key={folder.id}
                            onClick={() => setSelectedFolder(folder)}
                            className={`flex items-center justify-between px-4 py-3 cursor-pointer text-sm ${selectedFolder.id === folder.id ? 'bg-slate-800 text-sky-400 font-bold' : 'text-slate-300 hover:bg-slate-800/50'}`}
                        >
                            <div className="flex items-center">
                                <Folder size={16} className="mr-2" />
                                {folder.name}
                            </div>
                            {folder.restricted && <Lock size={14} className="text-slate-500" />}
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex-1 p-8">
                <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
                    <h1 className="text-2xl font-bold text-white flex items-center">
                        {selectedFolder.name}
                        {selectedFolder.restricted && <span className="ml-3 text-xs bg-rose-500/20 text-rose-400 px-2 py-1 rounded border border-rose-500/30 flex items-center"><Lock size={12} className="mr-1" /> 閲覧権限制限あり</span>}
                    </h1>
                    <button className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm flex items-center hover:bg-slate-700 transition-colors">
                        <UploadCloud size={16} className="mr-2" /> アップロード
                    </button>
                </div>

                {files.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {files.map(file => (
                            <div key={file.id} className="bg-slate-900 border border-slate-800 p-4 rounded-xl hover:border-sky-500/50 cursor-pointer transition-colors group">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="p-2 bg-slate-800 rounded-lg text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                                        {file.name.includes('.mp3') ? <Mic size={24} /> : <FileText size={24} />}
                                    </div>
                                    <MoreVertical size={16} className="text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <div className="font-medium text-slate-200 text-sm truncate" title={file.name}>{file.name}</div>
                                <div className="text-xs text-slate-500 mt-2 flex justify-between">
                                    <span>{file.date}</span>
                                    <span>{file.size}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-64 text-slate-500">
                        <Folder size={48} className="mb-4 opacity-50" />
                        <p>このフォルダにはファイルがありません</p>
                    </div>
                )}
            </div>
        </div>
    );
}

function EmailView() {
    const [selectedEmail, setSelectedEmail] = useState(MOCK_EMAILS[0]);
    const [aiDraft, setAiDraft] = useState('');
    const [isDrafting, setIsDrafting] = useState(false);

    const generateAIDraft = () => {
        setIsDrafting(true);
        setTimeout(() => {
            setAiDraft('田中様\n\nお世話になっております。\n資料をご確認いただき誠にありがとうございます。\n\n次回のお打ち合わせにつきまして、来週の火曜日の午後などはいかがでしょうか。\nご検討のほど、よろしくお願い申し上げます。');
            setIsDrafting(false);
        }, 1500);
    };

    return (
        <div className="flex h-full animate-in fade-in duration-300">
            <div className="w-1/3 border-r border-slate-800 bg-slate-900 flex flex-col">
                <div className="p-4 border-b border-slate-800 flex justify-between items-center">
                    <h2 className="font-bold text-white">受信トレイ</h2>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {MOCK_EMAILS.map(email => (
                        <div
                            key={email.id}
                            onClick={() => setSelectedEmail(email)}
                            className={`p-4 border-b border-slate-800 cursor-pointer ${selectedEmail?.id === email.id ? 'bg-slate-800 border-l-2 border-l-sky-500' : 'hover:bg-slate-800/50'}`}
                        >
                            <div className="flex justify-between items-center mb-1">
                                <span className={`text-sm truncate pr-2 ${email.unread ? 'font-bold text-white' : 'text-slate-300'}`}>{email.from.split(' <')[0]}</span>
                                <span className="text-xs text-slate-500">{email.date}</span>
                            </div>
                            <div className={`text-sm mb-1 ${email.unread ? 'font-bold text-sky-400' : 'text-slate-400'}`}>{email.subject}</div>
                            <div className="text-xs text-slate-500 truncate">{email.preview}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex-1 bg-[#0b1120] flex flex-col">
                {selectedEmail ? (
                    <>
                        <div className="p-6 border-b border-slate-800 bg-slate-900">
                            <h1 className="text-xl font-bold text-white mb-4">{selectedEmail.subject}</h1>
                            <div className="flex justify-between items-center text-sm text-slate-400">
                                <div className="flex items-center">
                                    <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center mr-3 font-bold">{selectedEmail.from[0]}</div>
                                    {selectedEmail.from}
                                </div>
                                <span>{selectedEmail.date}</span>
                            </div>
                        </div>
                        <div className="p-8 text-slate-300 text-sm leading-relaxed flex-1 overflow-y-auto">
                            {selectedEmail.preview} <br /><br />（以下本文のモック...）
                        </div>

                        <div className="p-6 bg-slate-900 border-t border-slate-800">
                            {aiDraft ? (
                                <div className="bg-slate-950 border border-sky-500/50 rounded-lg p-4 mb-4">
                                    <div className="flex items-center text-xs text-sky-400 font-bold mb-2"><Bot size={14} className="mr-1" /> AI 生成ドラフト</div>
                                    <textarea className="w-full bg-transparent text-slate-200 text-sm outline-none resize-none" rows="5" value={aiDraft} onChange={(e) => setAiDraft(e.target.value)}></textarea>
                                    <div className="flex justify-end mt-2">
                                        <button className="bg-sky-500 hover:bg-sky-400 text-white px-4 py-1.5 rounded text-sm flex items-center"><Send size={14} className="mr-2" /> この内容で送信</button>
                                    </div>
                                </div>
                            ) : (
                                <button
                                    onClick={generateAIDraft}
                                    disabled={isDrafting}
                                    className="w-full bg-lime-500/10 hover:bg-lime-500/20 text-lime-400 border border-lime-500/30 py-3 rounded-lg text-sm font-bold flex items-center justify-center transition-colors"
                                >
                                    {isDrafting ? <><Loader2 size={16} className="mr-2 animate-spin" /> ドラフト生成中...</> : <><Bot size={16} className="mr-2" /> 過去の履歴からAI返信ドラフトを作成</>}
                                </button>
                            )}
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex items-center justify-center text-slate-500">メールを選択してください</div>
                )}
            </div>
        </div>
    );
}

function SettingsView() {
    const [permissions, setPermissions] = useState(MOCK_PERMISSIONS);

    const togglePermission = (id, field) => {
        setPermissions(permissions.map(p => p.id === id ? { ...p, [field]: !p[field] } : p));
    };

    return (
        <div className="p-8 max-w-5xl mx-auto animate-in fade-in duration-300">
            <h1 className="text-2xl font-bold text-white mb-2">設定・権限管理</h1>
            <p className="text-slate-400 mb-8">組織ごとの閲覧権限を設定し、情報漏洩を防止します。</p>

            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-300">
                        <thead className="bg-slate-800/50 text-slate-400 border-b border-slate-700">
                            <tr>
                                <th className="px-6 py-4 font-medium">部署・グループ名</th>
                                <th className="px-6 py-4 font-medium text-center">所属人数</th>
                                <th className="px-6 py-4 font-medium text-center">全体カレンダー</th>
                                <th className="px-6 py-4 font-medium text-center">ドライブ (一般)</th>
                                <th className="px-6 py-4 font-medium text-center">ドライブ (契約関連)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {permissions.map(p => (
                                <tr key={p.id} className="hover:bg-slate-800/30">
                                    <td className="px-6 py-4 font-bold text-slate-200">{p.name}</td>
                                    <td className="px-6 py-4 text-center">{p.users} 名</td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-center"><Toggle active={p.calendar} onClick={() => togglePermission(p.id, 'calendar')} /></div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-center"><Toggle active={p.drive_general} onClick={() => togglePermission(p.id, 'drive_general')} /></div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-center"><Toggle active={p.drive_contract} onClick={() => togglePermission(p.id, 'drive_contract')} /></div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function Toggle({ active, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`w-11 h-6 rounded-full relative transition-colors ${active ? 'bg-sky-500' : 'bg-slate-700'}`}
        >
            <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${active ? 'translate-x-5' : 'translate-x-0'}`}></span>
        </button>
    );
}

function BusinessCardScannerModal({ onClose }) {
    const [step, setStep] = useState('camera');

    const handleCapture = () => {
        setStep('scanning');
        setTimeout(() => setStep('form'), 2000);
    };

    return (
        <Modal title="名刺撮影・自動登録" onClose={onClose}>
            {step === 'camera' && (
                <div className="flex flex-col items-center">
                    <div className="w-full h-64 border-2 border-dashed border-slate-500 rounded-lg bg-slate-950 relative flex items-center justify-center mb-6 overflow-hidden">
                        <Scan size={64} className="text-slate-600 absolute" />
                        <div className="absolute inset-x-8 inset-y-12 border-2 border-sky-500/50 rounded pointer-events-none"></div>
                        <div className="absolute bottom-4 text-xs text-slate-400 bg-black/50 px-3 py-1 rounded-full">枠内に名刺を合わせてください</div>
                    </div>
                    <button onClick={handleCapture} className="w-16 h-16 bg-white rounded-full flex items-center justify-center hover:bg-slate-200 transition-colors border-4 border-slate-300 ring-4 ring-slate-900">
                        <Camera size={24} className="text-slate-900" />
                    </button>
                </div>
            )}

            {step === 'scanning' && (
                <div className="flex flex-col items-center justify-center h-64 space-y-4">
                    <div className="relative">
                        <Scan size={48} className="text-sky-500 animate-pulse" />
                        <div className="absolute top-0 left-0 w-full h-1 bg-sky-400 animate-[bounce_1s_infinite]"></div>
                    </div>
                    <p className="text-sm font-bold text-sky-400">AI 画像解析中...</p>
                    <p className="text-xs text-slate-500">文字を抽出して自動入力しています</p>
                </div>
            )}

            {step === 'form' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                    <div className="bg-lime-500/10 border border-lime-500/20 text-lime-400 text-xs p-3 rounded-lg flex items-center mb-4">
                        <CheckCircle2 size={16} className="mr-2 shrink-0" /> 名刺の読み取りが完了しました。内容を確認・修正してください。（部署名は読み取れませんでした）
                    </div>
                    <div className="space-y-3 text-sm">
                        <div>
                            <label className="block text-slate-400 text-xs mb-1">会社名 <span className="text-sky-400 text-[10px] ml-1">AI自動入力</span></label>
                            <input type="text" defaultValue="株式会社サンプル" className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-white" />
                        </div>
                        <div>
                            <label className="block text-slate-400 text-xs mb-1">氏名 <span className="text-sky-400 text-[10px] ml-1">AI自動入力</span></label>
                            <input type="text" defaultValue="山田 太郎" className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-white" />
                        </div>
                        <div>
                            <label className="block text-slate-400 text-xs mb-1">部署・役職 <span className="text-rose-400 text-[10px] ml-1">空欄</span></label>
                            <input type="text" placeholder="手動で入力" className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-white focus:border-sky-500" />
                        </div>
                        <div>
                            <label className="block text-slate-400 text-xs mb-1">メールアドレス <span className="text-sky-400 text-[10px] ml-1">AI自動入力</span></label>
                            <input type="email" defaultValue="yamada@sample-test.com" className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-white" />
                        </div>
                    </div>
                    <div className="pt-4 flex space-x-3">
                        <button onClick={() => setStep('camera')} className="flex-1 bg-slate-800 text-white py-2 rounded-lg hover:bg-slate-700 transition-colors">撮り直す</button>
                        <button onClick={onClose} className="flex-1 bg-sky-500 text-white py-2 rounded-lg font-bold hover:bg-sky-400 transition-colors">顧客DBに保存</button>
                    </div>
                </div>
            )}
        </Modal>
    );
}

function VoiceRecordModal({ onClose }) {
    const [status, setStatus] = useState('ready');
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        let interval;
        if (status === 'recording') {
            interval = setInterval(() => setSeconds(s => s + 1), 1000);
        }
        return () => clearInterval(interval);
    }, [status]);

    const handleStop = () => {
        setStatus('processing');
        setTimeout(() => setStatus('done'), 2500);
    };

    const formatTime = (sec) => {
        const m = Math.floor(sec / 60).toString().padStart(2, '0');
        const s = (sec % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    return (
        <Modal title="商談ボイス議事録" onClose={onClose}>
            <div className="flex flex-col items-center justify-center min-h-[200px] py-4">

                {status === 'ready' && (
                    <div className="text-center space-y-6">
                        <p className="text-sm text-slate-400">マイクへのアクセスが許可されています。<br />ボタンを押すと録音が開始されます。</p>
                        <button onClick={() => setStatus('recording')} className="w-20 h-20 bg-rose-500 rounded-full flex items-center justify-center hover:bg-rose-600 transition-all shadow-[0_0_30px_rgba(244,63,94,0.3)] mx-auto">
                            <Mic size={32} className="text-white" />
                        </button>
                    </div>
                )}

                {status === 'recording' && (
                    <div className="text-center space-y-8 w-full">
                        <div className="text-3xl font-mono text-white font-bold tracking-wider">{formatTime(seconds)}</div>

                        <div className="flex items-center justify-center space-x-1.5 h-16 w-full">
                            {[...Array(12)].map((_, i) => (
                                <div key={i} className={`w-2 bg-rose-500 rounded-full animate-[pulse_1s_ease-in-out_infinite]`} style={{ height: `${20 + Math.random() * 80}%`, animationDelay: `${i * 0.1}s` }}></div>
                            ))}
                        </div>

                        <button onClick={handleStop} className="flex items-center justify-center mx-auto text-rose-500 bg-rose-500/10 hover:bg-rose-500/20 px-6 py-3 rounded-full font-bold transition-colors border border-rose-500/30">
                            <StopCircle size={20} className="mr-2" /> 録音を終了する
                        </button>
                    </div>
                )}

                {status === 'processing' && (
                    <div className="text-center space-y-6">
                        <Loader2 size={48} className="text-sky-500 animate-spin mx-auto" />
                        <div>
                            <p className="font-bold text-sky-400 mb-2">音声を解析し、議事録を生成中...</p>
                            <p className="text-xs text-slate-500">クラウド上のAIエンジンで処理しています</p>
                        </div>
                    </div>
                )}

                {status === 'done' && (
                    <div className="text-center space-y-6 animate-in zoom-in">
                        <div className="w-16 h-16 bg-lime-500/20 rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle2 size={32} className="text-lime-400" />
                        </div>
                        <div>
                            <p className="font-bold text-white text-lg mb-2">議事録の生成が完了しました</p>
                            <p className="text-sm text-slate-400">
                                音声データとテキスト要約は、ドライブの<br />
                                <strong className="text-sky-400">「ボイス議事録」</strong> フォルダに自動保存されました。
                            </p>
                        </div>
                        <button onClick={onClose} className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-lg transition-colors mt-4">
                            閉じる
                        </button>
                    </div>
                )}

            </div>
        </Modal>
    );
}

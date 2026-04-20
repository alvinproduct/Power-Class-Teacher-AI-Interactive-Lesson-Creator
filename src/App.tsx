import React, { useState } from 'react';
import { 
  BookOpen, 
  FileText, 
  MessagesSquare, 
  SpellCheck, 
  Users, 
  Menu, 
  X,
  GraduationCap,
  Building2,
  TrendingUp,
  Bell,
  ArrowRightLeft
} from 'lucide-react';
import { LessonPlannerTool } from './pages/LessonPlannerTool';
import { AssessmentTool } from './pages/AssessmentTool';
import { VocabularyTool } from './pages/VocabularyTool';
import { ClassroomManagementTool } from './pages/ClassroomManagementTool';
import { GeneralChat } from './pages/GeneralChat';
import { SchoolDashboard } from './pages/SchoolDashboard';
import { SchoolCommsTool } from './pages/SchoolCommsTool';
import { SchoolCurriculumTool } from './pages/SchoolCurriculumTool';

type Role = 'teacher' | 'school';

export default function App() {
  const [role, setRole] = useState<Role>('teacher');
  const [activeTeacherTab, setActiveTeacherTab] = useState<string>('lesson');
  const [activeSchoolTab, setActiveSchoolTab] = useState<string>('s-dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userName, setUserName] = useState('Dr. Sarah Evans');
  const [isEditingName, setIsEditingName] = useState(false);

  const teacherTabs = [
    { id: 'lesson', label: 'Lesson Planner', icon: BookOpen },
    { id: 'assessment', label: 'Assessments', icon: FileText },
    { id: 'vocabulary', label: 'Word Study', icon: SpellCheck },
    { id: 'management', label: 'Class Management', icon: Users },
    { id: 'chat', label: 'General Assistant', icon: MessagesSquare },
  ];

  const schoolTabs = [
    { id: 's-dashboard', label: 'School Overview', icon: TrendingUp },
    { id: 's-comms', label: 'Mass Communications', icon: Bell },
    { id: 's-curriculum', label: 'Curriculum & Policy', icon: BookOpen },
  ];

  const activeTabs = role === 'teacher' ? teacherTabs : schoolTabs;
  const currentTab = role === 'teacher' ? activeTeacherTab : activeSchoolTab;

  const setActiveTab = (id: string) => {
    if (role === 'teacher') setActiveTeacherTab(id);
    else setActiveSchoolTab(id);
  };

  const renderContent = () => {
    if (role === 'teacher') {
      switch (activeTeacherTab) {
        case 'lesson': return <LessonPlannerTool />;
        case 'assessment': return <AssessmentTool />;
        case 'vocabulary': return <VocabularyTool />;
        case 'management': return <ClassroomManagementTool />;
        case 'chat': return <GeneralChat />;
        default: return <LessonPlannerTool />;
      }
    } else {
      switch (activeSchoolTab) {
        case 's-dashboard': return <SchoolDashboard />;
        case 's-comms': return <SchoolCommsTool />;
        case 's-curriculum': return <SchoolCurriculumTool />;
        default: return <SchoolDashboard />;
      }
    }
  };

  return (
    <div className="flex h-screen w-full">
      {/* Mobile Menu Button - Hidden on Print */}
      <div className="lg:hidden fixed top-4 left-4 z-50 no-print">
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 bg-white rounded-md shadow-sm border border-[var(--color-border)] text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-olive)]"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Background Overlay for Mobile Menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 lg:hidden no-print"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Hidden on Print */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40 flex-shrink-0 w-64 flex flex-col border-r transform transition-transform duration-300 ease-in-out lg:translate-x-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        no-print
      `} style={{ backgroundColor: 'var(--color-sidebar)', borderColor: 'var(--color-border)' }}>
        <div className="p-8 pb-4 text-center">
          <h1 className="serif text-2xl font-bold italic tracking-tight" style={{ color: 'var(--color-accent-olive)' }}>Lumina Educator</h1>
          <p className="text-[10px] uppercase tracking-widest opacity-60 mt-1 font-semibold">
            {role === 'teacher' ? 'AI Teaching Assistant' : 'School Administration'}
          </p>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {activeTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setIsMobileMenuOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-colors
                ${currentTab === tab.id 
                  ? 'bg-zinc-800 font-medium text-white' 
                  : 'font-medium opacity-60 hover:opacity-100'}
              `}
            >
              <div className="w-2 h-2 rounded-full shrink-0" style={{background: currentTab === tab.id ? 'var(--color-accent-olive)' : 'transparent'}}></div>
              <tab.icon className="w-4 h-4 opacity-70 shrink-0" />
              {tab.label}
            </button>
          ))}
        </nav>
        
        <div className="p-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <button 
            onClick={() => {
              setRole(role === 'teacher' ? 'school' : 'teacher');
              setIsMobileMenuOpen(false);
            }}
            className="w-full flex items-center justify-between p-3 rounded-lg border border-[var(--color-border)] bg-zinc-900 hover:bg-zinc-800 transition-colors group mb-4"
          >
            <div className="flex items-center gap-2 text-sm font-medium">
              {role === 'teacher' ? <Building2 className="w-4 h-4 opacity-70" /> : <GraduationCap className="w-4 h-4 opacity-70" />}
              <span className="opacity-80">Switch to {role === 'teacher' ? 'School' : 'Teacher'}</span>
            </div>
            <ArrowRightLeft className="w-3 h-3 opacity-40 group-hover:opacity-100 transition-opacity" />
          </button>
          
          <div className="flex items-center gap-3 px-2 group">
            <div className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-bold text-[10px]" style={{ backgroundColor: 'var(--color-border)', color: 'var(--color-accent-olive)' }}>
              {userName ? userName.charAt(0).toUpperCase() : '?'}
            </div>
            <div className="text-left overflow-hidden flex-1">
              {isEditingName ? (
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  onBlur={() => setIsEditingName(false)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') setIsEditingName(false);
                  }}
                  autoFocus
                  className="w-full text-xs font-bold bg-zinc-900 border border-[var(--color-accent-olive)] rounded px-1 outline-none text-[var(--color-text)]"
                />
              ) : (
                <p 
                  className="text-xs font-bold truncate cursor-pointer hover:opacity-80"
                  onClick={() => setIsEditingName(true)}
                  title="Click to edit name"
                >
                  {userName || 'Enter Name'}
                </p>
              )}
              <p className="text-[10px] opacity-50 truncate">{role === 'teacher' ? 'Educator' : 'Principal'}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto w-full print-container print:overflow-visible dot-pattern">
        <div className="flex-1 p-6 lg:p-10 mx-auto w-full max-w-7xl pt-20 lg:pt-10 print:p-0">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

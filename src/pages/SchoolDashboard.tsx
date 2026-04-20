import React from 'react';
import { Users, GraduationCap, Presentation, Bell, Activity, TrendingUp } from 'lucide-react';

export function SchoolDashboard() {
  const stats = [
    { label: 'Total Students', value: '1,248', trend: '+12% from last year', icon: GraduationCap },
    { label: 'Teaching Staff', value: '84', trend: 'Fully staffed', icon: Users },
    { label: 'Active Curriculums', value: '32', trend: '4 pending review', icon: Presentation },
    { label: 'Parent Engagement', value: '78%', trend: '+5% this month', icon: Activity },
  ];

  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto w-full no-print">
      <div className="max-w-xl">
        <h2 className="serif text-3xl md:text-4xl mb-2">School Administration</h2>
        <p className="opacity-60 text-sm leading-relaxed">Overview of your school's performance, staff directory, and quick actions.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="card p-6 flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--color-sidebar)', color: 'var(--color-accent-olive)' }}
              >
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest opacity-40 text-right">
                {stat.label}
              </span>
            </div>
            <div>
              <p className="text-3xl font-bold font-serif">{stat.value}</p>
              <p className="text-xs opacity-60 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                {stat.trend}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Announcements */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h3 className="serif text-xl">Recent Internal Communications</h3>
          <div className="card w-full">
            <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
              {[
                { title: 'End of Term Evaluation Guidelines', date: 'Oct 24, 2024', author: 'Principal Office', unread: true },
                { title: 'New Visitor Management System', date: 'Oct 22, 2024', author: 'IT & Security', unread: false },
                { title: 'Updates to the Discipline Policy', date: 'Oct 18, 2024', author: 'Board of Directors', unread: false },
              ].map((item, i) => (
                <div key={i} className="p-4 flex items-center gap-4 hover:bg-slate-50/50 transition-colors cursor-pointer">
                  <div className="shrink-0 w-2 h-2 rounded-full" style={{ backgroundColor: item.unread ? 'var(--color-accent-terracotta)' : 'transparent' }} />
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm truncate ${item.unread ? 'font-bold' : 'font-medium opacity-80'}`}>{item.title}</p>
                    <p className="text-xs opacity-50 mt-0.5">{item.author}</p>
                  </div>
                  <div className="text-[10px] uppercase tracking-wider opacity-40 shrink-0">
                    {item.date}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-col gap-4">
          <h3 className="serif text-xl">Quick Actions</h3>
          <div className="grid grid-cols-1 gap-3">
            <button className="card p-4 flex items-center gap-3 text-left hover:border-[var(--color-accent-olive)] transition-colors group">
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 group-hover:bg-[var(--color-sidebar)] transition-colors" style={{ color: 'var(--color-accent-olive)' }}>
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-bold">New Announcement</p>
                <p className="text-xs opacity-60">Broadcast to all staff manually</p>
              </div>
            </button>
            <button className="card p-4 flex items-center gap-3 text-left hover:border-[var(--color-accent-olive)] transition-colors group">
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 group-hover:bg-[var(--color-sidebar)] transition-colors" style={{ color: 'var(--color-accent-terracotta)' }}>
                <Users className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-bold">Manage Staff</p>
                <p className="text-xs opacity-60">Add or remove teachers</p>
              </div>
            </button>
          </div>
          
          <div className="card p-6 mt-2 text-center" style={{ backgroundColor: 'var(--color-sidebar)' }}>
             <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-2">System Status</p>
             <p className="text-sm serif italic" style={{ color: 'var(--color-accent-olive)' }}>All systems operational. Network latency is optimal.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

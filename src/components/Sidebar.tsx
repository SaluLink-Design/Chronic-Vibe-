import { MessageSquare, Sun, User, ArrowUpRight, LogOut } from 'lucide-react';

interface SidebarProps {
  onNewCase: () => void;
  onViewCases: () => void;
}

export default function Sidebar({ onNewCase, onViewCases }: SidebarProps) {
  return (
    <div className="fixed left-0 top-0 h-screen w-[282px] gradient-bg border-r border-gray-200 flex flex-col justify-between p-5 z-50">
      {/* Top Section */}
      <div className="space-y-1">
        <button
          onClick={onNewCase}
          className="w-full px-4 py-3 flex items-center gap-3 text-sm hover:bg-white/50 rounded-lg transition-colors"
        >
          <MessageSquare size={20} />
          <span>New Case</span>
        </button>
        
        <button
          onClick={onViewCases}
          className="w-full px-4 py-3 flex items-center gap-3 text-sm hover:bg-white/50 rounded-lg transition-colors"
        >
          <MessageSquare size={20} />
          <span>View Cases</span>
        </button>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-300 pt-4 space-y-1">
        <button className="w-full px-4 py-3 flex items-center gap-3 text-sm hover:bg-white/50 rounded-lg transition-colors">
          <Sun size={20} />
          <span>Light mode</span>
        </button>
        
        <button className="w-full px-4 py-3 flex items-center gap-3 text-sm hover:bg-white/50 rounded-lg transition-colors">
          <User size={20} />
          <span>My account</span>
        </button>
        
        <button className="w-full px-4 py-3 flex items-center gap-3 text-sm hover:bg-white/50 rounded-lg transition-colors">
          <ArrowUpRight size={20} />
          <span>Updates & FAQ</span>
        </button>
        
        <button className="w-full px-4 py-3 flex items-center gap-3 text-sm hover:bg-white/50 rounded-lg transition-colors">
          <LogOut size={20} />
          <span>Log out</span>
        </button>
      </div>
    </div>
  );
}


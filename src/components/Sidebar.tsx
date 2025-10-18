import { motion } from 'motion/react';
import { LayoutDashboard, CheckSquare, Calendar, BarChart3, Users, Settings, HelpCircle, LogOut, Download } from 'lucide-react';
import { Badge } from './ui/badge';

export function Sidebar() {
  return (
    <motion.aside 
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col p-6"
    >
      {/* Logo */}
      <div className="flex items-center gap-2 mb-12">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
          <div className="w-5 h-5 border-2 border-white rounded-full flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
          </div>
        </div>
        <span className="font-medium text-gray-900">Donezo</span>
      </div>

      {/* Menu Section */}
      <div className="flex-1">
        <p className="text-xs text-gray-400 mb-4 uppercase tracking-wider">Menu</p>
        <nav className="space-y-1">
          <motion.a
            whileHover={{ x: 4 }}
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-700 text-white border-l-4 border-emerald-800"
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </motion.a>
          <motion.a
            whileHover={{ x: 4 }}
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <CheckSquare size={18} />
            <span>Tasks</span>
            <Badge variant="secondary" className="ml-auto bg-emerald-600 text-white hover:bg-emerald-600">04</Badge>
          </motion.a>
          <motion.a
            whileHover={{ x: 4 }}
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <Calendar size={18} />
            <span>Calendar</span>
          </motion.a>
          <motion.a
            whileHover={{ x: 4 }}
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <BarChart3 size={18} />
            <span>Analytics</span>
          </motion.a>
          <motion.a
            whileHover={{ x: 4 }}
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <Users size={18} />
            <span>Team</span>
          </motion.a>
        </nav>

        {/* General Section */}
        <p className="text-xs text-gray-400 mb-4 mt-8 uppercase tracking-wider">General</p>
        <nav className="space-y-1">
          <motion.a
            whileHover={{ x: 4 }}
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <Settings size={18} />
            <span>Settings</span>
          </motion.a>
          <motion.a
            whileHover={{ x: 4 }}
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <HelpCircle size={18} />
            <span>Help</span>
          </motion.a>
          <motion.a
            whileHover={{ x: 4 }}
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </motion.a>
        </nav>
      </div>

      {/* Download App Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-xl p-5 text-white"
      >
        <div className="flex items-start gap-3 mb-4">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0">
            <Download size={16} className="text-gray-900" />
          </div>
          <div>
            <h4 className="text-sm mb-1">Download our Mobile App</h4>
            <p className="text-xs text-gray-400">Get it on iOS & Android</p>
          </div>
        </div>
        <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg py-2 px-4 transition-colors">
          Download
        </button>
      </motion.div>
    </motion.aside>
  );
}

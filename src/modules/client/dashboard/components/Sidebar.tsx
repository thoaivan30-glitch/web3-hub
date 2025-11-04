import React from 'react';
import IconifyIcon from "@/modules/client/common/components/IconifyIcon";

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection }) => {
  const menuItems = [
    { icon: 'fa7-solid:chart-line', label: 'Dashboard' },
    { icon: 'ic:round-format-list-bulleted', label: 'Listings' },
    { icon: 'solar:key-bold', label: 'Change Password' },
    { icon: 'mdi:bookmark', label: 'Saved Items' },
    { icon: 'mdi:bell', label: 'Notifications' },
    { icon: 'mdi:cog', label: 'Settings' },
  ];

  return (
    <div className="w-64 bg-[#0A0D28] min-h-screen p-6 flex flex-col">
      {/* User Profile */}
      <div className="flex items-center gap-3 mb-8 pb-6">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <img 
            src="https://i.pravatar.cc/150?img=1" 
            alt="User" 
            className="w-full h-full rounded-full object-cover"
          />
        </div>
        <div>
          <h3 className="text-white text-base font-semibold">Sarah Chen</h3>
          <p className="text-[#9CA3AF] text-sm">Premium Member</p>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <button
                onClick={() => setActiveSection(item.label)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeSection === item.label
                    ? 'text-[#06B6D4]'
                    : 'text-white hover:text-[#06B6D4]'
                }`}
              >
                <IconifyIcon icon={item.icon} width={20} height={20} />
                <span className='text-base hover:text-[#06B6D4]'>{item.label}</span>
              </button>
            </li>
          ))}
          
          {/* Logout */}
          <li className="pt-4">
            <button className="w-full flex items-center gap-3 px-4 py-3 text-[#F87171] hover:text-[#DC2626] rounded-lg transition-all">
              <IconifyIcon icon="mdi:logout" width={20} height={20} />
              <span>Logout</span>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;

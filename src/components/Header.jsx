import React from 'react';
import { LayoutDashboard, FileText, Settings, Bell, User } from 'lucide-react';

const Header = () => {
    return (
        <header className="site-header">
            <div className="header-left">
                <div className="logo-container">
                    <div className="logo-icon">Z</div>
                    <span className="logo-text">Ziax Analytics</span>
                </div>
                <nav className="main-nav">
                    <a href="#" className="nav-link active">
                        <LayoutDashboard size={18} />
                        <span>Dashboard</span>
                    </a>
                    <a href="#" className="nav-link">
                        <FileText size={18} />
                        <span>Reports</span>
                    </a>
                    <a href="#" className="nav-link">
                        <Settings size={18} />
                        <span>Settings</span>
                    </a>
                </nav>
            </div>
            <div className="header-right">
                <button className="icon-btn" aria-label="Notifications">
                    <Bell size={20} />
                    <span className="notification-badge"></span>
                </button>
                <div className="user-profile">
                    <div className="user-avatar">
                        <User size={20} />
                    </div>
                    <span className="user-name">Kartik S.</span>
                </div>
            </div>
        </header>
    );
};

export default Header;

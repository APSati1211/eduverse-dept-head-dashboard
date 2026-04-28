import React, { useState } from 'react';

// Import Sidebar Component
import Sidebar from './components/Sidebar';
import GlobalNav from './components/GlobalNav';

// Import All Core Page Components
import Login from './pages/Login'; // Added Login component
import DeptHeadDashboard from './pages/DeptHeadDashboard';
import MyFaculty from './pages/MyFaculty';
import CourseApproval from './pages/CourseApproval';
import QAAudit from './pages/QAAudit';
import StudentProgress from './pages/StudentProgress';
import IndustryConnect from './pages/IndustryConnect';
import Schedule from './pages/Schedule';
import Reports from './pages/Reports';

// Import System, Configuration & User Setting Pages 
// (These actively replace the previous PlaceholderPage fallbacks)
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Logout from './pages/Logout';

const App = () => {
  // NEW: State to track if the user has successfully logged in
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // State initialization for active routing.
  // Tracking the selected page locally within the App root prevents the need for 
  // complex React Router configurations for a dashboard that requires immediate,
  // seamless component swapping without full browser reloads.
  const [activePage, setActivePage] = useState('Dashboard');

  // Centralized rendering dispatcher.
  // This switch statement acts as the internal router for the Single Page Application (SPA).
  // By encapsulating the component selection logic here, we ensure that the layout 
  // structure (Sidebar + Main Content Area) remains stable and only the specific 
  // modular content is re-rendered during navigation.
  const renderContent = () => {
    switch (activePage) {
      // ---------------------------------------------------------
      // Core Operational Modules
      // ---------------------------------------------------------
      case 'Dashboard':
        return <DeptHeadDashboard />;
      case 'My Faculty':
        return <MyFaculty />;
      case 'Course Approval':
        return <CourseApproval />;
      case 'QA Audit':
        return <QAAudit />;
      case 'Student Progress':
        return <StudentProgress />;
      case 'Industry Connect':
        return <IndustryConnect />;
      case 'Schedule':
        return <Schedule />;
      case 'Reports':
        return <Reports />;
      
      // ---------------------------------------------------------
      // Configuration, User Identity, and Session Management
      // ---------------------------------------------------------
      case 'Settings':
        return <Settings />;
      case 'Profile':
        return <Profile />;
      case 'Logout':
        // The setActivePage dispatcher is explicitly passed down to the Logout component.
        // We also pass setIsAuthenticated to allow the Logout component to kill the session.
        return <Logout setActivePage={setActivePage} setIsAuthenticated={setIsAuthenticated} />;
      
      // ---------------------------------------------------------
      // Failsafe / Fallback Routing
      // ---------------------------------------------------------
      default:
        return <DeptHeadDashboard />;
    }
  };

  // If the user is NOT authenticated, only show the Login screen.
  // The Sidebar and Dashboard content are completely hidden and unmounted.
  if (!isAuthenticated) {
    return <Login onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    // Application Shell: Defines the global layout wrapper.
    // Utilizes Flexbox to maintain a strict viewport height constraint (h-screen),
    // ensuring the Sidebar is pinned to the left while the main content scrolls independently.
    <div className="flex h-screen bg-[#060a14] overflow-hidden font-sans selection:bg-blue-500/30 selection:text-blue-200">
      <GlobalNav />
      <div className="flex w-full" style={{ paddingTop: '60px' }}>
        {/* Sidebar Navigation */}
        {/* Passes down the current state (activeItem) for visual highlighting and 
          the state mutator (setActiveItem) to trigger view updates when navigation links are clicked. 
        */}
        <Sidebar activeItem={activePage} setActiveItem={setActivePage} />
        
        {/* Main Content Area */}
        {/* The semantic <main> tag acts as the dynamic mounting point for our modular components.
          'overflow-y-auto' restricts scrolling exclusively to this container, maintaining 
          the static position of the lateral navigation bar. 
        */}
        <main className="flex-1 overflow-y-auto scroll-smooth relative">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
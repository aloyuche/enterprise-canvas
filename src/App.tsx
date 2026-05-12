import React, { useState } from 'react';
import { Toaster } from 'sonner';
import { Shell } from './components/layout/Shell';
import { Overview } from './components/dashboard/Overview';
import { EmployeeDirectory } from './components/employees/EmployeeDirectory';
import { BlogFeed } from './components/blog/BlogFeed';
import { ChatSystem } from './components/messaging/ChatSystem';
import { Login } from './components/auth/Login';
import { useStore } from './store/useStore';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const { user } = useStore();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!user) {
    return (
      <>
        <Login />
        <Toaster position="top-right" richColors closeButton />
      </>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Overview />;
      case 'employees':
        return <EmployeeDirectory />;
      case 'blog':
        return <BlogFeed />;
      case 'messaging':
        return <ChatSystem />;
      case 'settings':
        return (
          <div className="p-8 max-w-2xl mx-auto text-center">
            <h1 className="text-3xl font-bold">Settings</h1>
            <p className="text-slate-500 mt-2">Manage your account and preferences.</p>
            <div className="mt-8 p-12 bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
              <p className="text-slate-400">Settings panel implementation in progress...</p>
            </div>
          </div>
        );
      default:
        return <Overview />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-blue-100 selection:text-blue-900">
      <Shell activeTab={activeTab} setActiveTab={setActiveTab}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </Shell>
      <Toaster position="top-right" richColors closeButton />
    </div>
  );
}

export default App;
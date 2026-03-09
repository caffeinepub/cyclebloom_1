import BottomNav from "@/components/BottomNav";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { Toaster } from "@/components/ui/sonner";
import Dashboard from "@/pages/Dashboard";
import History from "@/pages/History";
import LogEntry from "@/pages/LogEntry";
import SelfCare from "@/pages/SelfCare";
import Settings from "@/pages/Settings";
import { useState } from "react";

type Tab = "dashboard" | "log" | "history" | "selfcare" | "settings";

function AppContent() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col bg-background relative overflow-hidden">
      {/* Main content area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "log" && <LogEntry />}
        {activeTab === "history" && <History />}
        {activeTab === "selfcare" && <SelfCare />}
        {activeTab === "settings" && <Settings />}
      </main>

      {/* Bottom navigation */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      <Toaster
        position="top-center"
        toastOptions={{
          classNames: {
            toast: "rounded-2xl font-body shadow-bloom",
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthGuard>
      <AppContent />
    </AuthGuard>
  );
}

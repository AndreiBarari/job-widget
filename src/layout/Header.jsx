import { Briefcase, History, Sun, Moon, LogOut } from "lucide-react";
import { Button } from "../components/ui/button";

export function Header({
  currentTab,
  setCurrentTab,
  theme,
  toggleTheme,
  student,
  onLogout,
}) {
  return (
    <header
      className="border-b border-border bg-bg/85 backdrop-blur-md sticky top-0 z-40 transition-colors duration-200"
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-4 gap-4">
          {/* Brand/Academic Logo */}
          <div className="flex items-center gap-3">
            <div
              className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-700 to-blue-800 flex items-center justify-center text-white font-bold text-lg shadow-md ring-2 ring-indigo-500/20"
              aria-hidden="true"
            >
              UBB
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-text-h m-0 text-left leading-tight">
                Portal Cariere Student
              </h1>
            </div>
          </div>

          {/* Student Profile Info */}
          <div className="flex flex-wrap items-center gap-4 md:ml-0">
            {/* Student Info Card */}
            <div className="flex items-center gap-3 bg-code-bg/60 border border-border px-3 py-1.5 rounded-xl text-left shadow-sm">
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-accent to-purple-600 flex items-center justify-center text-white font-semibold text-sm shrink-0">
                AP
              </div>
              <div className="text-xs mr-1">
                <div className="font-semibold text-text-h leading-tight">
                  {student.name}
                </div>
                <div className="text-text text-[10px] leading-none mt-0.5">
                  Anul 3 • Licență
                </div>
              </div>

              {/* Theme toggle & Logout */}
              <div className="flex items-center gap-1.5 pl-2.5 border-l border-border/80">
                {/* Theme Toggle */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleTheme}
                  className="h-7 w-7 rounded-lg text-text hover:text-text-h hover:bg-border/44 border-0 flex items-center justify-center"
                  aria-label={theme === "light" ? "Dark mode" : "Light mode"}
                >
                  {theme === "light" ? (
                    <Moon className="w-4 h-4" />
                  ) : (
                    <Sun className="w-4 h-4" />
                  )}
                </Button>

                {/* Logout */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onLogout}
                  className="h-7 w-7 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-500/10 border-0 flex items-center justify-center"
                  aria-label="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex border-t border-border/60">
          <nav className="flex space-x-6 -mb-px" aria-label="Navigare Portal">
            <button
              onClick={() => setCurrentTab("jobs")}
              className={`py-3 px-1 border-b-2 font-medium text-sm transition-all focus:outline-none focus:border-accent flex items-center gap-1.5 ${
                currentTab === "jobs"
                  ? "border-accent text-accent font-semibold"
                  : "border-transparent text-text hover:text-text-h"
              }`}
              aria-current={currentTab === "jobs" ? "page" : undefined}
              type="button"
            >
              <Briefcase className="w-4 h-4" />
              <span>Oferte Joburi & Stagii</span>
            </button>
            <button
              onClick={() => setCurrentTab("ledger")}
              className={`py-3 px-1 border-b-2 font-medium text-sm transition-all focus:outline-none focus:border-accent flex items-center gap-1.5 ${
                currentTab === "ledger"
                  ? "border-accent text-accent font-semibold"
                  : "border-transparent text-text hover:text-text-h"
              }`}
              aria-current={currentTab === "ledger" ? "page" : undefined}
              type="button"
            >
              <History className="w-4 h-4" />
              <span>Registru digital</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}

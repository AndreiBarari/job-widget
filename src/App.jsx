import { useState, useEffect } from "react";
import { getJobs, getApplications, saveApplications } from "./services/api";
import { Header } from "./layout/Header";
import { Footer } from "./layout/Footer";
import { JobsPage } from "./pages/JobsPage";
import { LedgerPage } from "./pages/LedgerPage";
import { RoeidModal } from "./components/ui/RoeidModal";
import { FACULTIES, DEFAULT_STUDENT } from "./utils/constants";

function App() {
  const [currentTab, setCurrentTab] = useState("jobs");
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("ubb-theme") || "light";
  });
  
  const [student, setStudent] = useState(DEFAULT_STUDENT);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("Toate");
  const [selectedMode, setSelectedMode] = useState("Toate");
  const [filterByProfile, setFilterByProfile] = useState(true);
  const [activeJobToApply, setActiveJobToApply] = useState(null);
  const [jobs] = useState(() => getJobs());
  const [applications, setApplications] = useState(() => getApplications());
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem("ubb-authenticated") === "true";
  });

  // Theme effect
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("ubb-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const handleApplyStart = (job) => {
    setActiveJobToApply(job);
  };

  const handleApplySuccess = (data) => {
    if (data && data.sessionToken) {
      setIsAuthenticated(true);
      sessionStorage.setItem("ubb-authenticated", "true");
    } else {
      const updated = [data, ...applications];
      setApplications(updated);
      saveApplications(updated);
      setActiveJobToApply(null);
      setCurrentTab("ledger"); // Auto switch to Ledger History
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("ubb-authenticated");
  };

  // Filter logic
  const filteredJobs = jobs.filter((job) => {
    if (filterByProfile && job.faculty !== student.faculty) {
      return false;
    }
    
    if (selectedType !== "Toate") {
      if (selectedType === "Internship" && !job.type.includes("Internship")) return false;
      if (selectedType === "Full-time" && !job.type.includes("Full-time")) return false;
    }

    if (selectedMode !== "Toate") {
      const locationLower = job.location.toLowerCase();
      if (selectedMode === "Remote" && !locationLower.includes("remote")) return false;
      if ((selectedMode === "Hybrid" || selectedMode === "Hibrid") && !(locationLower.includes("hibrid") || locationLower.includes("hybrid"))) return false;
      if (selectedMode === "On-site" && !locationLower.includes("on-site")) return false;
    }

    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      const matchTitle = job.title.toLowerCase().includes(query);
      const matchCompany = job.company.toLowerCase().includes(query);
      const matchTags = job.tags.some(tag => tag.toLowerCase().includes(query));
      return matchTitle || matchCompany || matchTags;
    }

    return true;
  });

  return (
    <div className="min-h-screen bg-bg text-text transition-colors duration-200 flex flex-col">
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        theme={theme}
        toggleTheme={toggleTheme}
        student={student}
        onLogout={handleLogout}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8" id="main-content">
        {currentTab === "jobs" ? (
          <JobsPage
            filteredJobs={filteredJobs}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedType={selectedType}
            setSelectedType={setSelectedType}
            selectedMode={selectedMode}
            setSelectedMode={setSelectedMode}
            filterByProfile={filterByProfile}
            setFilterByProfile={setFilterByProfile}
            student={student}
            setStudent={setStudent}
            faculties={FACULTIES}
            onApply={handleApplyStart}
          />
        ) : (
          <LedgerPage applications={applications} />
        )}
      </main>

      <Footer />

      {activeJobToApply && (
        <RoeidModal
          job={activeJobToApply}
          onClose={() => setActiveJobToApply(null)}
          onApplySuccess={handleApplySuccess}
        />
      )}

      {!isAuthenticated && (
        <RoeidModal
          job={null}
          onClose={() => {}}
          onApplySuccess={handleApplySuccess}
        />
      )}
    </div>
  );
}

export default App;

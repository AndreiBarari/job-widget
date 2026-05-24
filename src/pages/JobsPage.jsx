import { Sidebar } from "../layout/Sidebar";
import { JobCard } from "../components/ui/JobCard";
import { Button } from "../components/ui/button";
import { Search } from "lucide-react";

export function JobsPage({
  filteredJobs,
  searchQuery,
  setSearchQuery,
  selectedType,
  setSelectedType,
  selectedMode,
  setSelectedMode,
  filterByProfile,
  setFilterByProfile,
  student,
  setStudent,
  faculties,
  onApply,
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar Filters */}
      <Sidebar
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
        faculties={faculties}
      />

      <section className="lg:col-span-3 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-left border-b border-border/60 pb-4">
          <div>
            <h2 className="text-lg font-extrabold text-text-h m-0 leading-tight">
              {filterByProfile
                ? `Recomandate pentru tine (${filteredJobs.length})`
                : `Toate ofertele de carieră (${filteredJobs.length})`}
            </h2>
          </div>

          {/* Reset Filters */}
          {(searchQuery ||
            selectedType !== "Toate" ||
            selectedMode !== "Toate" ||
            !filterByProfile) && (
            <Button
              variant="link"
              onClick={() => {
                setSearchQuery("");
                setSelectedType("Toate");
                setSelectedMode("Toate");
                setFilterByProfile(true);
              }}
              className="text-xs font-semibold h-auto p-0 hover:underline text-left text-accent"
            >
              Resetare filtre
            </Button>
          )}
        </div>

        {/* Jobs List */}
        {filteredJobs.length === 0 ? (
          <div className="border border-dashed border-border rounded-2xl p-12 text-center bg-code-bg/30">
            <Search className="w-10 h-10 text-text/40 mx-auto mb-3" />
            <h3 className="text-base font-bold text-text-h m-0">
              Nicio ofertă găsită
            </h3>
            <p className="text-xs text-text mt-1 max-w-sm mx-auto leading-relaxed">
              Niciun job nu corespunde criteriilor tale de filtrare. Încearcă să
              dezactivezi „Filtru facultate” sau să modifici căutarea.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                onApply={onApply}
                studentFaculty={student.faculty}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

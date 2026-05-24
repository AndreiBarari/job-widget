import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  MapPin,
  Coins,
  Clock,
  GraduationCap,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "./card";
import { Button } from "./button";
import { Badge } from "./badge";

export function JobCard({ job, onApply, studentFaculty }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isCompatible = job.faculty === studentFaculty;

  return (
    <Card
      className={`relative flex flex-col justify-between overflow-hidden ${
        isCompatible
          ? "border-indigo-500/30 hover:border-indigo-500/50 shadow-sm hover:shadow-md ring-1 ring-indigo-500/5"
          : "hover:border-text/30 hover:shadow-sm"
      }`}
    >
      <CardHeader className="p-5 md:p-6 pb-0 flex flex-col space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex gap-4 items-center">
            <div
              className={`h-12 w-12 rounded-xl bg-gradient-to-br ${job.logoBg} flex items-center justify-center text-white font-bold text-base shadow-sm shrink-0`}
              aria-hidden="true"
            >
              {job.company.split(" ")[0].substring(0, 2).toUpperCase()}
            </div>
            <div>
              <CardTitle className="text-sm font-bold text-text-h m-0 text-left leading-snug">
                {job.title}
              </CardTitle>
              <p className="text-xs font-semibold text-text text-left mt-0.5">
                {job.company}
              </p>
            </div>
          </div>

          {/* Recommended Badge */}
          {isCompatible && (
            <Badge variant="success" className="shrink-0">
              Recomandat
            </Badge>
          )}
        </div>

        {/* Salary, Location, Type */}
        <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-[11px] font-medium text-text">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-text/70 shrink-0" />
            {job.location}
          </span>
          <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
            <Coins className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            {job.salary}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-text/70 shrink-0" />
            {job.type}
          </span>
        </div>
      </CardHeader>

      <CardContent className="p-5 md:p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs text-text text-left leading-relaxed">
            {job.description}
          </p>

          {/* Requirements collapsible section */}
          {isExpanded && (
            <div className="mt-4 pt-4 border-t border-border/60 text-left transition-all duration-300">
              <h4 className="text-[10px] uppercase tracking-wider font-bold text-text-h mb-2">
                Cerințe și abilități:
              </h4>
              <ul className="list-disc list-inside space-y-1.5 text-xs text-text">
                {job.requirements.map((req, idx) => (
                  <li key={idx} className="leading-relaxed pl-1">
                    <span className="relative -left-1">{req}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 text-[10px] text-text/80 bg-code-bg p-2 rounded-lg border border-border/40 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-indigo-500 shrink-0" />
                <span>
                  Recomandat studenților de la:{" "}
                  <span className="font-semibold text-text-h">
                    {job.faculty}
                  </span>
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Tags */}
        <div
          className="flex flex-wrap gap-1.5 mt-5"
          aria-label="Tehnologii și competențe"
        >
          {job.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="p-5 md:p-6 pt-4 border-t border-border/40 flex items-center gap-3">
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex-1 group transition-all duration-300 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-500/5 hover:shadow-[0_2px_8px_rgba(99,102,241,0.15)] active:scale-100 flex items-center justify-center gap-1.5"
          aria-expanded={isExpanded}
          aria-label={
            isExpanded
              ? `Ascunde detaliile pentru ${job.title}`
              : `Afișează detaliile pentru ${job.title}`
          }
        >
          <span>{isExpanded ? "Mai puține detalii" : "Vezi detalii"}</span>
          {isExpanded ? (
            <ChevronUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          )}
        </Button>

        <Button
          onClick={() => onApply(job)}
          className="flex-1"
          aria-label={`Aplică la jobul ${job.title} de la ${job.company}`}
        >
          Aplică
        </Button>
      </CardFooter>
    </Card>
  );
}

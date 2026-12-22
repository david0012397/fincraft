import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronUp,
  Layers,
  Sparkles
} from 'lucide-react';
import { getQualificationBySlug } from '../../data/courses';
import {
  CourseLevelNode,
  CourseSyllabusVersionNode
} from '../../types/courses';

interface QualificationDetailPageProps {
  slug: string;
  initialSubjectId?: string;
  onBackToCourses: () => void;
  onBookClass: (prefill: {
    qualificationSlug: string;
    versionId?: string;
    levelId?: string;
    subjectId?: string;
    chapterId?: string;
  }) => void;
}

export const QualificationDetailPage: React.FC<QualificationDetailPageProps> = ({
  slug,
  initialSubjectId,
  onBackToCourses,
  onBookClass
}) => {
  const qual = useMemo(() => getQualificationBySlug(slug), [slug]);

  const availableVersions = useMemo(
    () => (qual ? qual.versions.filter((v) => v.available) : []),
    [qual]
  );

  const [selectedVersionId, setSelectedVersionId] = useState<string>('');
  const [selectedLevelId, setSelectedLevelId] = useState<string>('');
  const [openChapterIds, setOpenChapterIds] = useState<Record<string, boolean>>({});
  const [spomExpanded, setSpomExpanded] = useState<boolean>(true);

  useEffect(() => {
    if (!qual || availableVersions.length === 0) return;

    // If initialSubjectId is given, locate its version & level
    if (initialSubjectId) {
      for (const ver of availableVersions) {
        for (const lvl of ver.levels.filter((l) => l.available)) {
          for (const grp of lvl.groups.filter((g) => g.available)) {
            const match = grp.subjects.find((s) => s.id === initialSubjectId && s.available);
            if (match) {
              setSelectedVersionId(ver.id);
              setSelectedLevelId(lvl.id);
              const firstCh = match.chapters[0];
              if (firstCh) {
                setOpenChapterIds((prev) => ({ ...prev, [firstCh.id]: true }));
              }
              return;
            }
          }
        }
      }
    }

    const firstVer = availableVersions[0];
    setSelectedVersionId(firstVer.id);
    const firstLvl = firstVer.levels.find((l) => l.available);
    setSelectedLevelId(firstLvl ? firstLvl.id : '');
  }, [qual, availableVersions, initialSubjectId]);

  const activeVersion: CourseSyllabusVersionNode | undefined = useMemo(
    () => availableVersions.find((v) => v.id === selectedVersionId) || availableVersions[0],
    [availableVersions, selectedVersionId]
  );

  const availableLevels: CourseLevelNode[] = useMemo(
    () => (activeVersion ? activeVersion.levels.filter((l) => l.available) : []),
    [activeVersion]
  );

  const activeLevel: CourseLevelNode | undefined = useMemo(
    () => availableLevels.find((l) => l.id === selectedLevelId) || availableLevels[0],
    [availableLevels, selectedLevelId]
  );

  if (!qual) {
    return (
      <section className="py-20 bg-alabaster min-h-[60vh]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold text-midnight mb-3">Qualification Not Found</h1>
          <p className="text-sm text-slate-muted mb-6">
            This qualification is unavailable or disabled in the catalogue.
          </p>
          <button
            type="button"
            onClick={onBackToCourses}
            className="px-5 py-2.5 rounded-xl bg-midnight text-white text-xs font-semibold"
          >
            &larr; Back to All Qualifications
          </button>
        </div>
      </section>
    );
  }

  const toggleChapter = (chapterId: string) => {
    setOpenChapterIds((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  return (
    <div className="bg-alabaster min-h-screen pb-24">
      {/* Hero */}
      <section className="bg-midnight text-white py-14 md:py-20 border-b border-midnight-soft">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackToCourses}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-champagne mb-6 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Qualifications
          </button>

          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span
              className="px-3 py-1 rounded-lg text-xs font-bold tracking-wider text-white border border-white/20"
              style={{ backgroundColor: qual.accentColor }}
            >
              {qual.monogram}
            </span>
            {qual.comingSoon ? (
              <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-200 text-slate-800">
                Coming Soon
              </span>
            ) : (
              <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/40">
                CA Foundation &amp; Intermediate Live
              </span>
            )}
            {qual.has2027Update && (
              <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-champagne text-midnight">
                2027 update
              </span>
            )}
            <span className="text-xs text-slate-300">{qual.levelsSummaryLabel}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-4xl leading-tight">
            {qual.name}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl mt-4 leading-relaxed">
            {qual.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {qual.comingSoon || activeLevel?.comingSoon ? (
              <a
                href={`https://wa.me/919811400000?text=${encodeURIComponent(`Hello CRK1, please notify me when ${qual.code} (${activeLevel?.name || ''}) opens for enrollment.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                Opening January 2027 — Join Waitlist
              </a>
            ) : (
              <button
                type="button"
                onClick={() =>
                  onBookClass({
                    qualificationSlug: qual.slug,
                    versionId: activeVersion?.id,
                    levelId: activeLevel?.id
                  })
                }
                className="px-5 py-3 rounded-xl bg-champagne hover:bg-champagne-dark text-midnight text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Book a class for {activeLevel?.name || qual.code}
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* Syllabus Version Switcher (ACCA old vs 2027, Canada CPA 2027 vs Legacy PEP, CFA 2027 vs 2026) */}
        {availableVersions.length > 1 && (
          <div className="mb-8 bg-white border border-divider rounded-2xl p-5 shadow-subtle">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-3">
              Select Syllabus Version
            </div>
            <div className="flex flex-wrap gap-3">
              {availableVersions.map((ver) => {
                const isSelected = activeVersion?.id === ver.id;
                return (
                  <button
                    key={ver.id}
                    type="button"
                    onClick={() => {
                      setSelectedVersionId(ver.id);
                      const firstLvl = ver.levels.find((l) => l.available);
                      setSelectedLevelId(firstLvl ? firstLvl.id : '');
                    }}
                    className={`text-left px-4 py-3 rounded-xl border transition-all ${
                      isSelected
                        ? 'bg-midnight text-white border-midnight shadow-subtle'
                        : 'bg-alabaster text-midnight border-divider hover:border-champagne'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xs sm:text-sm font-bold">{ver.name}</span>
                      {ver.is2027Update && (
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-champagne text-midnight">
                          2027 update
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
            {activeVersion && (
              <p className="text-xs text-slate-muted mt-3 leading-relaxed">
                {activeVersion.description}
              </p>
            )}
          </div>
        )}

        {/* Level Tabs */}
        <div className="mb-8">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-muted mb-3 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-champagne-dark" />
            Select Level / Examination Stage
          </div>
          <div role="tablist" aria-label="Qualification levels" className="flex flex-wrap gap-2.5">
            {availableLevels.map((lvl) => {
              const isSelected = activeLevel?.id === lvl.id;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedLevelId(lvl.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                    isSelected
                      ? 'bg-midnight text-white border-midnight shadow-subtle'
                      : 'bg-white text-slate hover:text-midnight border-divider hover:border-champagne'
                  }`}
                >
                  {lvl.name}
                  {lvl.comingSoon ? (
                    <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 font-bold">
                      Coming Soon
                    </span>
                  ) : (
                    <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                      Live
                    </span>
                  )}
                  {lvl.isExpandableSubcategory && (
                    <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-champagne text-midnight font-bold">
                      SPOM
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Level Content */}
        {activeLevel && (
          <div className="space-y-8">
            <div className="bg-white border border-divider rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-midnight">{activeLevel.name}</h2>
                  <p className="text-sm text-slate-muted mt-1">{activeLevel.description}</p>
                </div>
                {activeLevel.isExpandableSubcategory && (
                  <button
                    type="button"
                    onClick={() => setSpomExpanded(!spomExpanded)}
                    className="px-3.5 py-2 rounded-lg border border-divider text-xs font-semibold text-midnight flex items-center gap-1.5 hover:bg-alabaster"
                  >
                    {spomExpanded ? 'Collapse SPOM Sets' : 'Expand SPOM Sets'}
                    {spomExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                )}
              </div>
            </div>

            {(!activeLevel.isExpandableSubcategory || spomExpanded) &&
              activeLevel.groups
                .filter((g) => g.available)
                .map((grp) => (
                  <div key={grp.id} className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-midnight">{grp.name}</h3>
                        <p className="text-xs text-slate-muted">{grp.description}</p>
                      </div>
                      {grp.selectionBadge && (
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-champagne-light text-midnight border border-champagne-border">
                          {grp.selectionBadge}
                        </span>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      {grp.subjects
                        .filter((s) => s.available)
                        .map((subj) => (
                          <div
                            key={subj.id}
                            className="bg-white border border-divider rounded-2xl p-5 sm:p-6 shadow-subtle flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex items-start justify-between gap-3 mb-2">
                                <div>
                                  {subj.code && (
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-champagne-dark">
                                      {subj.code}
                                    </span>
                                  )}
                                  <h4 className="text-base sm:text-lg font-bold text-midnight leading-snug">
                                    {subj.name}
                                  </h4>
                                </div>
                                {qual.comingSoon || activeLevel.comingSoon ? (
                                  <span className="shrink-0 px-3 py-1.5 rounded-lg bg-slate-100 border border-divider text-[11px] font-semibold text-slate-muted">
                                    Coming Soon
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onBookClass({
                                        qualificationSlug: qual.slug,
                                        versionId: activeVersion?.id,
                                        levelId: activeLevel.id,
                                        subjectId: subj.id
                                      })
                                    }
                                    className="shrink-0 px-3 py-1.5 rounded-lg bg-alabaster hover:bg-midnight hover:text-white border border-divider text-[11px] font-semibold text-midnight transition-colors"
                                  >
                                    Book subject &rarr;
                                  </button>
                                )}
                              </div>

                              <p className="text-xs text-slate-muted leading-relaxed mb-4">
                                {subj.description}
                              </p>

                              {/* Chapter Accordions */}
                              <div className="space-y-2">
                                {subj.chapters
                                  .filter((c) => c.available)
                                  .map((ch) => {
                                    const isOpen = !!openChapterIds[ch.id];
                                    return (
                                      <div
                                        key={ch.id}
                                        className="border border-divider rounded-xl bg-alabaster/60 overflow-hidden"
                                      >
                                        <button
                                          type="button"
                                          aria-expanded={isOpen}
                                          onClick={() => toggleChapter(ch.id)}
                                          className="w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 hover:bg-alabaster transition-colors"
                                        >
                                          <span className="text-xs font-semibold text-midnight">
                                            {ch.name}
                                          </span>
                                          <span className="flex items-center gap-2 shrink-0 text-[11px] text-slate-muted">
                                            <span>{ch.subtopics.length} topics</span>
                                            {isOpen ? (
                                              <ChevronUp className="w-3.5 h-3.5" />
                                            ) : (
                                              <ChevronDown className="w-3.5 h-3.5" />
                                            )}
                                          </span>
                                        </button>

                                        {isOpen && (
                                          <div className="px-3.5 pb-3 pt-1 border-t border-divider/70 bg-white">
                                            <ul className="space-y-1 text-xs text-slate mb-3 list-disc pl-4">
                                              {ch.subtopics.map((sub, i) => (
                                                <li key={`${ch.id}-sub-${i}`}>{sub}</li>
                                              ))}
                                            </ul>
                                            {qual.comingSoon || activeLevel.comingSoon ? (
                                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-muted">
                                                Coming Soon
                                              </span>
                                            ) : (
                                              <button
                                                type="button"
                                                onClick={() =>
                                                  onBookClass({
                                                    qualificationSlug: qual.slug,
                                                    versionId: activeVersion?.id,
                                                    levelId: activeLevel.id,
                                                    subjectId: subj.id,
                                                    chapterId: ch.id
                                                  })
                                                }
                                                className="inline-flex items-center gap-1 text-[11px] font-bold text-champagne-dark hover:text-midnight"
                                              >
                                                <BookOpen className="w-3 h-3" />
                                                Plan 1-on-1 for this chapter &rarr;
                                              </button>
                                            )}
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}

            {activeVersion?.additionalComponents && activeVersion.additionalComponents.length > 0 && (
              <div className="bg-white border border-divider rounded-2xl p-5">
                <h3 className="text-sm font-bold text-midnight mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-champagne-dark" />
                  Separate Programme Components (Not Exam Papers)
                </h3>
                <ul className="list-disc pl-5 text-xs text-slate space-y-1">
                  {activeVersion.additionalComponents.map((comp) => (
                    <li key={comp}>{comp}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sticky "Book a class" Bar */}
      {!qual.comingSoon && !activeLevel?.comingSoon && (
        <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-30">
          <button
            type="button"
            onClick={() =>
              onBookClass({
                qualificationSlug: qual.slug,
                versionId: activeVersion?.id,
                levelId: activeLevel?.id
              })
            }
            className="w-full sm:w-auto px-5 py-3.5 rounded-full bg-midnight hover:bg-midnight-soft text-white text-xs sm:text-sm font-bold shadow-floating border border-champagne/40 flex items-center justify-center gap-2.5 transition-transform hover:scale-[1.02]"
          >
            <Calendar className="w-4 h-4 text-champagne" />
            <span>Book a class ({qual.code})</span>
            <ArrowRight className="w-4 h-4 text-champagne" />
          </button>
        </div>
      )}
    </div>
  );
};

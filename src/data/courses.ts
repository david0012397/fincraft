import rawCatalogue from './courses.json';
import {
  CourseQualificationNode,
  MasterCourseCatalogue
} from '../types/courses';

export const MASTER_CATALOGUE: MasterCourseCatalogue = rawCatalogue as MasterCourseCatalogue;

export function getAvailableQualifications(): CourseQualificationNode[] {
  return MASTER_CATALOGUE.qualifications.filter((q) => q.available);
}

export function getQualificationBySlug(slug: string): CourseQualificationNode | undefined {
  return MASTER_CATALOGUE.qualifications.find((q) => q.slug === slug && q.available);
}

export interface CatalogueSearchHit {
  type: 'subject' | 'chapter' | 'subtopic';
  qualificationSlug: string;
  qualificationCode: string;
  versionName: string;
  levelName: string;
  subjectId: string;
  subjectName: string;
  chapterId?: string;
  chapterName?: string;
  matchText: string;
}

export function searchCatalogue(query: string, limit = 20): CatalogueSearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits: CatalogueSearchHit[] = [];

  for (const qual of getAvailableQualifications()) {
    for (const ver of qual.versions.filter((v) => v.available)) {
      for (const lvl of ver.levels.filter((l) => l.available)) {
        for (const grp of lvl.groups.filter((g) => g.available)) {
          for (const subj of grp.subjects.filter((s) => s.available)) {
            const subjFull = subj.code ? `${subj.code} ${subj.name}` : subj.name;
            if (subjFull.toLowerCase().includes(q) || subj.description.toLowerCase().includes(q)) {
              hits.push({
                type: 'subject',
                qualificationSlug: qual.slug,
                qualificationCode: qual.code,
                versionName: ver.name,
                levelName: lvl.name,
                subjectId: subj.id,
                subjectName: subjFull,
                matchText: subjFull
              });
            }
            for (const ch of subj.chapters.filter((c) => c.available)) {
              if (ch.name.toLowerCase().includes(q)) {
                hits.push({
                  type: 'chapter',
                  qualificationSlug: qual.slug,
                  qualificationCode: qual.code,
                  versionName: ver.name,
                  levelName: lvl.name,
                  subjectId: subj.id,
                  subjectName: subjFull,
                  chapterId: ch.id,
                  chapterName: ch.name,
                  matchText: ch.name
                });
              }
              for (const sub of ch.subtopics) {
                if (sub.toLowerCase().includes(q)) {
                  hits.push({
                    type: 'subtopic',
                    qualificationSlug: qual.slug,
                    qualificationCode: qual.code,
                    versionName: ver.name,
                    levelName: lvl.name,
                    subjectId: subj.id,
                    subjectName: subjFull,
                    chapterId: ch.id,
                    chapterName: ch.name,
                    matchText: sub
                  });
                }
              }
            }
          }
        }
      }
    }
  }
  return hits.slice(0, limit);
}

export function getCatalogueStats() {
  let versions = 0;
  let levels = 0;
  let groups = 0;
  let subjects = 0;
  let chapters = 0;
  let subtopics = 0;

  for (const q of MASTER_CATALOGUE.qualifications) {
    versions += q.versions.length;
    for (const v of q.versions) {
      levels += v.levels.length;
      for (const l of v.levels) {
        groups += l.groups.length;
        for (const g of l.groups) {
          subjects += g.subjects.length;
          for (const s of g.subjects) {
            chapters += s.chapters.length;
            for (const c of s.chapters) {
              subtopics += c.subtopics.length;
            }
          }
        }
      }
    }
  }

  return {
    qualifications: MASTER_CATALOGUE.qualifications.length,
    learningFormats: MASTER_CATALOGUE.learningFormats.length,
    versions,
    levels,
    groups,
    subjects,
    chapters,
    subtopics
  };
}

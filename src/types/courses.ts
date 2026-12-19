export interface CourseLearningFormat {
  id: string;
  number: number;
  name: string;
  description: string;
  durationNote?: string;
  syllabusVersion: string;
  available: boolean;
}

export interface CourseChapterNode {
  id: string;
  name: string;
  description: string;
  syllabusVersion: string;
  available: boolean;
  subtopics: string[];
}

export interface CourseSubjectNode {
  id: string;
  code?: string;
  name: string;
  description: string;
  syllabusVersion: string;
  available: boolean;
  isCompulsory?: boolean;
  note?: string;
  chapters: CourseChapterNode[];
}

export interface CourseGroupNode {
  id: string;
  name: string;
  description: string;
  syllabusVersion: string;
  available: boolean;
  selectionRule?: 'compulsory' | 'choose-one' | 'choose-two' | 'optional-any' | 'expandable';
  selectionBadge?: string;
  minSelect?: number;
  maxSelect?: number;
  subjects: CourseSubjectNode[];
}

export interface CourseLevelNode {
  id: string;
  name: string;
  description: string;
  syllabusVersion: string;
  available: boolean;
  comingSoon?: boolean;
  isExpandableSubcategory?: boolean;
  groups: CourseGroupNode[];
}

export interface CourseSyllabusVersionNode {
  id: string;
  name: string;
  description: string;
  syllabusVersion: string;
  available: boolean;
  is2027Update?: boolean;
  additionalComponents?: string[];
  levels: CourseLevelNode[];
}

export interface CourseQualificationNode {
  id: string;
  slug: string;
  code: string;
  monogram: string;
  accentColor: string;
  name: string;
  tagline: string;
  description: string;
  syllabusVersion: string;
  available: boolean;
  comingSoon?: boolean;
  has2027Update: boolean;
  levelsSummaryLabel: string;
  versions: CourseSyllabusVersionNode[];
}

export interface MasterCourseCatalogue {
  catalogueTitle: string;
  copy: {
    headline: string;
    subline: string;
    highlight: string;
    pricingDisclaimer: string;
  };
  learningFormats: CourseLearningFormat[];
  qualifications: CourseQualificationNode[];
}

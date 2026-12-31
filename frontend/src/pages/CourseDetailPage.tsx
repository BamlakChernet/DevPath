/**
 * CourseDetailPage — Phase 5
 *
 * The full DevPath course detail experience.
 * Answers all 10 student questions:
 *   1. What is this course?
 *   2. Why does it matter?
 *   3. What will I learn?
 *   4. What skills do I gain?
 *   5. Where will I use this?
 *   6. What courses does it connect to?
 *   7. What careers use this?
 *   8. What can I practice/build?
 *   9. Does this matter for interviews?
 *  10. What should I do next?
 *
 * Route: /courses/:slug
 */

import { useParams, Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { PageLoader, PageError } from '@/components/common';
import { Separator } from '@/components/ui/separator';
import { useCourseDetail } from '@/hooks/useCourseDetail';
import {
  CourseHero,
  CourseWhyMatters,
  CourseConcepts,
  CourseSkills,
  CoursePracticalUse,
  CourseConnections,
  CourseCareerConnection,
  CoursePractice,
  CourseInterviewRelevance,
  CourseDSAConnection,
  CourseWhatNext,
} from '@/features/courses';

export default function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { course, relationships, progress, loading, error, updating, cycleProgress, setStatus, refetch } =
    useCourseDetail(slug);

  // ── Loading ───────────────────────────────────────────────────────────────
  if (loading) {
    return <PageLoader message="Loading course…" />;
  }

  // ── Error / not found ─────────────────────────────────────────────────────
  if (error || !course) {
    return (
      <div className="space-y-4">
        {/* Breadcrumb even on error */}
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1 text-sm text-muted-foreground">
            <li>
              <Link to="/courses" className="hover:text-foreground transition-colors">
                Courses
              </Link>
            </li>
            <li aria-hidden="true" className="text-muted-foreground/40 mx-1">›</li>
            <li className="text-foreground font-medium" aria-current="page">
              {slug ?? 'Course'}
            </li>
          </ol>
        </nav>

        <PageError
          message={
            error === 'Course not found.'
              ? `We couldn't find a course with the slug "${slug}". Check the URL or browse all courses.`
              : (error ?? 'Something went wrong loading this course.')
          }
          onRetry={refetch}
        />

        <div className="text-center pt-2">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-sm text-brand-600 hover:text-brand-700 font-medium transition-colors"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Browse all courses
          </Link>
        </div>
      </div>
    );
  }

  // ── Full course detail ────────────────────────────────────────────────────
  const hasFullContent =
    !!course.whyItMatters ||
    course.concepts.length > 0 ||
    course.skillsBuilt.length > 0;

  return (
    <div className="space-y-8 pb-16">
      {/* ── Section 1: Hero ─────────────────────────────────────────────── */}
      <CourseHero
        course={course}
        progress={progress}
        updating={updating}
        onCycleProgress={cycleProgress}
        onSetStatus={setStatus}
      />

      {/* Minimal content notice for non-priority courses */}
      {!hasFullContent && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-5 py-4">
          <p className="text-sm text-amber-800">
            <strong>{course.name}</strong> is part of the full DevPath curriculum.
            Detailed guidance — why it matters, concepts, skills, and practice ideas — is being developed.
            Course connections, career relevance, and progress tracking are available now.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
        {/* ── Main content column ──────────────────────────────────────── */}
        <div className="lg:col-span-2 space-y-8">

          {/* ── Section 2: Why does this matter? ──────────────────────── */}
          <CourseWhyMatters
            whyItMatters={course.whyItMatters}
            courseName={course.name}
          />

          {/* ── Section 3: What you'll learn ──────────────────────────── */}
          {course.concepts.length > 0 && (
            <>
              <Separator />
              <CourseConcepts concepts={course.concepts} />
            </>
          )}

          {/* ── Section 4: Skills you'll gain ─────────────────────────── */}
          {course.skillsBuilt.length > 0 && (
            <>
              <Separator />
              <CourseSkills skillsBuilt={course.skillsBuilt} />
            </>
          )}

          {/* ── Section 5: Where will you use this? ───────────────────── */}
          {(course.practicalUse || course.industryRelevance) && (
            <>
              <Separator />
              <CoursePracticalUse
                practicalUse={course.practicalUse}
                industryRelevance={course.industryRelevance}
              />
            </>
          )}

          {/* ── Section 8: Practice & project ideas ───────────────────── */}
          {course.practiceSuggestions.length > 0 && (
            <>
              <Separator />
              <CoursePractice practiceSuggestions={course.practiceSuggestions} />
            </>
          )}

          {/* ── Section 10: DSA / LeetCode connection ─────────────────── */}
          <CourseDSAConnection courseSlug={course.slug} />

        </div>

        {/* ── Sidebar ──────────────────────────────────────────────────── */}
        <div className="space-y-6">

          {/* ── Section 9: Interview relevance ────────────────────────── */}
          {course.interviewRelevanceLevel && (
            <CourseInterviewRelevance
              level={course.interviewRelevanceLevel}
              explanation={course.interviewRelevance}
            />
          )}

          {/* ── Section 6: Course connections ─────────────────────────── */}
          <CourseConnections
            relationships={relationships}
            courseName={course.name}
            courseSlug={course.slug}
          />

          {/* ── Section 7: Career connections ─────────────────────────── */}
          <CourseCareerConnection course={course} />

        </div>
      </div>

      {/* ── Section 11: What's next? ─────────────────────────────────────── */}
      {course.recommendedNext.length > 0 && (
        <>
          <Separator />
          <CourseWhatNext
            recommendedNext={course.recommendedNext}
            currentCourseName={course.name}
            currentCourseSlug={course.slug}
          />
        </>
      )}
    </div>
  );
}

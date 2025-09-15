import { useState, useEffect, useCallback } from "react";
import { coursesService } from "../services/api";
import { Course } from "@/types/course";

interface UseLandingPageReturn {
  courses: Course[];
  allCourses: Course[];
  featuredCourse: Course | null;
  loading: boolean;
  error: string | null;
  handleCourseSelect: (selectedCourse: Course) => void;
  refetch: () => Promise<void>;
}

export const useLandingPage = (): UseLandingPageReturn => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [featuredCourse, setFeaturedCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCourses = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      const [featuredResponse, allCoursesResponse] = await Promise.all([
        coursesService.getFeatured(),
        coursesService.getAll(),
      ]);

      const featuredCoursesData = featuredResponse.data || [];
      const allCoursesData = allCoursesResponse.data || [];

      setAllCourses(allCoursesData);

      if (featuredCoursesData.length > 0) {
        setFeaturedCourse(featuredCoursesData[0]);
        setCourses(
          allCoursesData.filter(
            (course) => course.id !== featuredCoursesData[0].id
          )
        );
      } else {
        setCourses(allCoursesData);
      }
    } catch (err) {
      console.error("Erro ao buscar cursos:", err);
      setError("Erro ao carregar dados dos cursos");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleCourseSelect = useCallback(
    (selectedCourse: Course): void => {
      setFeaturedCourse(selectedCourse);
      setCourses(
        allCourses.filter((course) => course.id !== selectedCourse.id)
      );

      // Scroll suave para o topo da página
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    },
    [allCourses]
  );

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  return {
    courses,
    allCourses,
    featuredCourse,
    loading,
    error,
    handleCourseSelect,
    refetch: fetchCourses,
  };
};
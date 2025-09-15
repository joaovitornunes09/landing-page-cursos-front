import { useState, useEffect, useCallback } from "react";
import api from "../services/api";
import { Course } from "../types/course";

interface UseCoursesReturn {
  courses: Course[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

interface UseFeaturedCoursesReturn {
  featuredCourses: Course[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

interface UseCoursesByCategoryReturn {
  courses: Course[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useCourses = (): UseCoursesReturn => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCourses = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get("/courses");

      if (response.data.success) {
        setCourses(response.data.data);
      } else {
        setError("Erro ao carregar cursos");
      }
    } catch (err) {
      setError("Erro de conexão com o servidor");
      console.error("Erro ao buscar cursos:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  return { courses, loading, error, refetch: fetchCourses };
};

export const useFeaturedCourses = (): UseFeaturedCoursesReturn => {
  const [featuredCourses, setFeaturedCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFeaturedCourses = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get("/courses/featured");

      if (response.data.success) {
        setFeaturedCourses(response.data.data);
      } else {
        setError("Erro ao carregar cursos em destaque");
      }
    } catch (err) {
      setError("Erro de conexão com o servidor");
      console.error("Erro ao buscar cursos em destaque:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeaturedCourses();
  }, [fetchFeaturedCourses]);

  return { featuredCourses, loading, error, refetch: fetchFeaturedCourses };
};

export const useCoursesByCategory = (
  category: string
): UseCoursesByCategoryReturn => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCoursesByCategory = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get(`/courses/category/${category}`);

      if (response.data.success) {
        setCourses(response.data.data);
      } else {
        setError("Erro ao carregar cursos da categoria");
      }
    } catch (err) {
      setError("Erro de conexão com o servidor");
      console.error("Erro ao buscar cursos por categoria:", err);
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    if (category) {
      fetchCoursesByCategory();
    }
  }, [category, fetchCoursesByCategory]);

  return { courses, loading, error, refetch: fetchCoursesByCategory };
};

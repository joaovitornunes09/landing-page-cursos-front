import React from 'react';
import { useFeaturedCourses } from '@/hooks/useCourses';
import CourseCard from './CourseCard';
import { Button } from '@/components/ui/button';
import { Loader2, AlertCircle, Star, TrendingUp } from 'lucide-react';

const FeaturedSection: React.FC = () => {
  const { featuredCourses, loading, error } = useFeaturedCourses();

  if (loading) {
    return (
      <section id="destaques" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4">
            <Loader2 className="h-12 w-12 animate-spin mx-auto text-primary" />
            <p className="text-lg text-gray-600">Carregando cursos em destaque...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="destaques" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4">
            <AlertCircle className="h-12 w-12 mx-auto text-red-500" />
            <h3 className="text-xl font-semibold text-gray-900">Erro ao carregar destaques</h3>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="destaques" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-purple-50/50"></div>

      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium mb-4">
            <Star className="h-4 w-4 fill-current" />
            Cursos em Destaque
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Os Mais Procurados
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Cursos selecionados pela qualidade e impacto na carreira dos nossos alunos
          </p>
        </div>

        {featuredCourses.length === 0 ? (
          <div className="text-center py-12">
            <TrendingUp className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <p className="text-lg text-gray-600">
              Nenhum curso em destaque no momento.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {featuredCourses.map((course, index) => (
                <div
                  key={course.id}
                  className="animate-in fade-in-50 duration-700"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CourseCard course={course} className="border-2 border-yellow-200 shadow-lg" />
                </div>
              ))}
            </div>

            <div className="text-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white px-8 py-6 text-lg"
              >
                Ver Todos os Cursos
              </Button>
            </div>
          </>
        )}

        <div className="mt-20 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Por que nossos cursos são especiais?
            </h3>
            <p className="text-gray-600">
              Qualidade e excelência em cada detalhe
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Star className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900">
                Instrutores Especialistas
              </h4>
              <p className="text-gray-600">
                Profissionais experientes do mercado com years of experience
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900">
                Conteúdo Atualizado
              </h4>
              <p className="text-gray-600">
                Material sempre atualizado com as últimas tendências do mercado
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                <Star className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900">
                Certificação Reconhecida
              </h4>
              <p className="text-gray-600">
                Certificados validados e reconhecidos pelo mercado de trabalho
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;

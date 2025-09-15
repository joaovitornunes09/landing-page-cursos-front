import React from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, User, Star } from 'lucide-react';
import { Course } from '@/types/course';

interface CourseCardProps {
  course: Course;
  className?: string;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, className = "" }) => {
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  const getLevelColor = (level: string): string => {
    switch (level.toLowerCase()) {
      case 'iniciante':
        return 'bg-green-100 text-green-800';
      case 'intermediário':
        return 'bg-yellow-100 text-yellow-800';
      case 'avançado':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string): string => {
    switch (category.toLowerCase()) {
      case 'technology':
        return 'bg-blue-100 text-blue-800';
      case 'marketing':
        return 'bg-purple-100 text-purple-800';
      case 'design':
        return 'bg-pink-100 text-pink-800';
      case 'management':
        return 'bg-orange-100 text-orange-800';
      case 'business':
        return 'bg-indigo-100 text-indigo-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className={`group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${className}`}>
      <div className="relative overflow-hidden">
        {course.featured && (
          <Badge className="absolute top-4 left-4 z-10 bg-yellow-500 text-white">
            Destaque
          </Badge>
        )}
        <img
          src={course.image_url || course.image || '/placeholder-course.jpg'}
          alt={course.name}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </div>

      <CardContent className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <Badge className={getCategoryColor(course.category || course.main_category)} variant="secondary">
            {course.category || course.main_category}
          </Badge>
          <Badge className={getLevelColor(course.level)} variant="secondary">
            {course.level}
          </Badge>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-gray-900 line-clamp-2 group-hover:text-primary transition-colors">
            {course.name}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-3">
            {course.description}
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <User className="h-4 w-4" />
            <span>{course.instructor || course.owner}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{course.duration_hours}h</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">4.8 (127 avaliações)</span>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <div className="flex items-center justify-between w-full">
          <div className="space-y-1">
            <p className="text-2xl font-bold text-primary">
              {formatPrice(parseFloat(course.price))}
            </p>
            <p className="text-sm text-gray-500">
              ou 12x de {formatPrice(parseFloat(course.price) / 12)}
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            Ver Curso
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default CourseCard;
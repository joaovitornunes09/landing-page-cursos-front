import React from "react";
import { Course } from "@/types/course";

interface CourseStatsProps {
  featuredCourse: Course | null;
}

const CourseStats: React.FC<CourseStatsProps> = ({ featuredCourse }) => {
  return (
    <div className="pt-20 pb-12 md:pt-24 md:pb-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-6 justify-items-center">
          <div className="flex flex-col gap-4">
            <h2 className="text-[#999999] font-sans font-bold text-lg">
              CARGA HORÁRIA
            </h2>
            <p className="font-sans text-5xl">
              {featuredCourse?.duration_hours || 1500} horas
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-[#999999] font-sans font-bold text-lg">
              CONTEÚDO
            </h2>
            <p className="font-sans text-5xl">
              {featuredCourse?.modules_count || 7} módulos
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-[#999999] font-sans font-bold text-lg">
              PERÍODO DE ACESSO
            </h2>
            <p className="font-sans text-5xl">
              {featuredCourse?.access_period_months || 15} meses
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-[#999999] font-sans font-bold text-lg">
              MODALIDADE
            </h2>
            <p className="font-sans text-5xl">
              {featuredCourse?.modality || "EAD"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseStats;
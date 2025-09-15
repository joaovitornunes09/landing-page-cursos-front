import React from "react";
import { Card } from "@/components/ui/card";
import { BookOpen, ChevronRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useLandingPage } from "@/hooks/useLandingPage";
import Header from "./Header";
import HeroSection from "./HeroSection";
import CourseStats from "./CourseStats";
import DecisionInfo from "./DecisionInfo";
import CourseModules from "./CourseModules";
import InvestmentSection from "./InvestmentSection";
import Footer from "./Footer";

const LandingPage: React.FC = () => {
  const {
    courses,
    featuredCourse,
    loading,
    error,
    handleCourseSelect,
  } = useLandingPage();

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold text-red-600 mb-2">Erro</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection featuredCourse={featuredCourse} />
      <CourseStats featuredCourse={featuredCourse} />
      <DecisionInfo featuredCourse={featuredCourse} />
      <CourseModules featuredCourse={featuredCourse} />

      <div className="pb-12 pt-6">
        <div className="container mx-auto px-4">
          <div className="flex align-middle gap-2 pb-6">
            <h2 className="text-3xl font-bold">Cursos</h2>
            <ChevronRight className="text-[#138E98] self-center" />
          </div>

          {loading ? (
            <div className="text-center py-8">
              <div className="inline-flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
                <span>Carregando cursos...</span>
              </div>
            </div>
          ) : courses.length > 0 ? (
            <div className="relative">
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full max-w-sm md:max-w-full mx-auto"
              >
                <CarouselContent className="flex gap-4 pl-4">
                  {courses.map((course) => {
                    return (
                      <CarouselItem
                        key={course.id}
                        className="basis-[85%] md:basis-[45%] lg:basis-[32%] xl:basis-[24%]"
                      >
                        <Card
                          className="overflow-hidden transition-all duration-300 ease-out rounded-lg border-none flex flex-col flex-1 min-h-[550px] cursor-pointer transform hover:scale-[1.03] hover:shadow-2xl hover:-translate-y-2 group"
                          onClick={() => handleCourseSelect(course)}
                        >
                          <div className="aspect-[4/3] bg-gradient-to-br from-teal-500 to-teal-700 relative rounded-t-lg overflow-hidden">
                            {course.image ? (
                              <img
                                src={course.image_url || course.image}
                                alt={course.name}
                                className="w-full h-full object-cover rounded-t-lg transition-transform duration-300 group-hover:scale-110"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center absolute inset-0 rounded-t-lg transition-transform duration-300 group-hover:scale-110">
                                <BookOpen className="w-12 h-12 text-white opacity-80 transition-all duration-300 group-hover:opacity-100 group-hover:scale-125" />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-black opacity-0 transition-opacity duration-300 group-hover:opacity-10"></div>
                          </div>

                          <div className="bg-[#17254D] text-white p-4 flex flex-col flex-1 transition-colors duration-300 group-hover:bg-[#1a2247]">
                            <div className="flex flex-wrap gap-2 mb-3">
                              <span className="bg-transparent border border-[#D0FBEB] text-[#D0FBEB] px-3 py-1 text-xs font-semibold uppercase rounded transition-all duration-300 group-hover:bg-[#D0FBEB] group-hover:text-[#17254D] group-hover:scale-105">
                                {course.type || "TÉCNICO"}
                              </span>
                              <span className="bg-transparent border border-[#D0FBEB] text-[#D0FBEB] px-3 py-1 text-xs font-semibold uppercase rounded transition-all duration-300 group-hover:bg-[#D0FBEB] group-hover:text-[#17254D] group-hover:scale-105">
                                {course.main_category ||
                                  course.category ||
                                  "BEM-VIVER"}
                              </span>
                            </div>

                            <div className="flex flex-col flex-1 justify-between">
                              <h3 className="text-white font-bold text-lg leading-tight mb-2 line-clamp-2 transition-all duration-300 group-hover:text-[#D0FBEB]">
                                {course.name}
                              </h3>

                              <p className="text-white text-sm opacity-90 line-clamp-2 transition-all duration-300 group-hover:opacity-100 group-hover:text-[#D0FBEB]">
                                Por {course.owner}
                              </p>
                            </div>
                          </div>
                        </Card>
                      </CarouselItem>
                    );
                  })}
                </CarouselContent>

                <CarouselPrevious className="hidden md:flex h-20 py-4 px-2 bg-[#D0FBEB] opacity-30 hover:opacity-100 hover:bg-[#D0FBEB]" />
                <CarouselNext className="hidden md:flex h-20 py-4 px-2 bg-[#D0FBEB] opacity-30 hover:opacity-100 hover:bg-[#D0FBEB]" />
              </Carousel>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-600">
              <p>Nenhum curso disponível no momento.</p>
            </div>
          )}
        </div>
      </div>

      <InvestmentSection featuredCourse={featuredCourse} />
      <Footer />
    </div>
  );
};

export default LandingPage;

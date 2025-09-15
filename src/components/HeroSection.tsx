import React from "react";
import { Button } from "@/components/ui/button";
import { Course } from "@/types/course";

interface HeroSectionProps {
  featuredCourse: Course | null;
}

const HeroSection: React.FC<HeroSectionProps> = ({ featuredCourse }) => {
  return (
    <div className="bg-[#17254D] text-white py-12 sm:py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:grid md:grid-cols-2 gap-6">
          <div className="space-y-4 md:space-y-6 text-center md:text-left order-last md:order-first">
            <div className="flex gap-3 justify-center md:justify-start">
              <div className="inline-block text-[#D0FBEB] border-[#D0FBEB] font-semibold border-2 px-4 py-2 text-xs md:text-sm">
                {featuredCourse?.type || "TÉCNICO"}
              </div>
              <div className="inline-block text-[#D0FBEB] border-[#D0FBEB] font-semibold border-2 px-4 py-2 text-xs md:text-sm">
                {featuredCourse?.main_category || "TECNOLOGIA E PROFISSÃO"}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              {featuredCourse?.name || "Secretaria Escolar"}
            </h1>
            <p className="text-xl md:text-lg leading-relaxed">
              {featuredCourse?.description ||
                "O(a) profissional em Secretaria Escolar é peça-chave para a gestão eficiente da escola, garantindo o funcionamento legal e organizado da instituição. Responsável por gerenciar a documentação dos estudantes, ele(a) também contribui para o alinhamento do currículo escolar com as necessidades reais dos alunos. Seja essencial para o sucesso da escola e para a formação de um ambiente educacional estruturado. Invista na sua capacitação e faça a diferença na gestão escolar!"}
            </p>
            <div className="flex flex-wrap align-middle gap-12 justify-center md:justify-start">
              <img src="/barra-de-marcas.png" alt="Barra de Marcas" />
              <Button className="bg-[#138E98] rounded-full py-6 px-6 text-xl hover:bg-teal-50 hover:text-[#138E98] w-full md:w-auto self-center">
                Faça sua matrícula
              </Button>
            </div>
          </div>
          <div className="flex justify-center order-first md:order-last">
            {featuredCourse?.image ? (
              <img
                src={featuredCourse.image_url || featuredCourse.image}
                alt={featuredCourse.name}
                className="max-w-full h-auto object-cover rounded-lg transition-all duration-500 ease-in-out"
              />
            ) : (
              <img
                src="/foto-curso-uane.png"
                alt="Curso UANE"
                className="max-w-full h-auto object-cover rounded-lg transition-all duration-500 ease-in-out"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Course } from "@/types/course";

interface CourseModulesProps {
  featuredCourse: Course | null;
}

const CourseModules: React.FC<CourseModulesProps> = ({ featuredCourse }) => {
  return (
    <div className="pb-12 pt-6">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold border-l-[0.375rem] border-[#138E98] pl-2 mb-6">
          O que você vai aprender
        </h2>

        <div className="mx-auto">
          <Accordion type="multiple" className="space-y-4">
            {featuredCourse?.modules && featuredCourse.modules.length > 0 ? (
              featuredCourse.modules.map((module) => (
                <AccordionItem
                  key={module.id}
                  value={`module${module.id}`}
                  className="border rounded-lg bg-[#DFDFDF] hover:bg-[#D9D9D9] transition-colors"
                >
                  <AccordionTrigger className="text-left font-bold text-xl text-[#1F6482] hover:text-[#121E3E] px-6">
                    Módulo {module.order} - {module.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#1E1E1E] font-noto text-lg bg-white px-6 py-4">
                    {module.description}
                  </AccordionContent>
                </AccordionItem>
              ))
            ) : (
              <>
                <AccordionItem
                  value="modulo1"
                  className="border rounded-lg bg-[#DFDFDF] hover:bg-[#D9D9D9] transition-colors"
                >
                  <AccordionTrigger className="text-left font-bold text-xl text-[#1F6482] hover:text-[#121E3E] px-6">
                    Módulo 1 - Secretaria Escolar
                  </AccordionTrigger>
                  <AccordionContent className="text-[#1E1E1E] font-noto text-lg bg-white px-6 py-4">
                    Introdução à função de secretário escolar, legislação
                    educacional básica e organização do ambiente de trabalho.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem
                  value="modulo2"
                  className="border rounded-lg bg-[#DFDFDF] hover:bg-[#D9D9D9] transition-colors"
                >
                  <AccordionTrigger className="text-left font-bold text-xl text-[#1F6482] hover:text-[#121E3E] px-6">
                    Módulo 2 - Redação oficial e informática
                  </AccordionTrigger>
                  <AccordionContent className="text-[#1E1E1E] font-noto text-lg bg-white px-6 py-4">
                    Técnicas de redação oficial, correspondência escolar e uso
                    de ferramentas informatizadas na gestão documental.
                  </AccordionContent>
                </AccordionItem>
              </>
            )}
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default CourseModules;
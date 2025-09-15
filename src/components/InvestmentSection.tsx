import React from "react";
import { Button } from "@/components/ui/button";
import { Course } from "@/types/course";

interface InvestmentSectionProps {
  featuredCourse: Course | null;
}

const InvestmentSection: React.FC<InvestmentSectionProps> = ({
  featuredCourse,
}) => {
  return (
    <div className="pb-12 pt-6">
      <div className="container mx-auto px-4">
        <div className="mx-auto">
          <h2 className="text-3xl font-bold border-l-[0.375rem] border-[#138E98] pl-2 mb-6">
            Investimento
          </h2>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-stretch">
            <div className="flex flex-col justify-center space-y-4 md:space-y-6 text-center bg-[#04254E] text-white p-12 rounded-xl border border-[#70707082]">
              <p className="font-noto font-normal text-3xl leading-10 text-center mb-6">
                3° lote: Total de R$ {featuredCourse?.price || "2.835,35"} +
                Matrícula de R$ {featuredCourse?.enrollment_fee || "70,00"}
              </p>
              <p className="text-4xl md:text-4xl font-bold text-center">
                Até {featuredCourse?.max_installments || 15}x de R${" "}
                {featuredCourse?.installment_value || "189,02"}
              </p>
              <div className="flex justify-center">
                <Button
                  size="lg"
                  className="max-w-56 rounded-full bg-[#138E98] hover:bg-[#12575e]"
                >
                  Faça sua matrícula!
                </Button>
              </div>
            </div>

            <div className="flex flex-col justify-center bg-[#DFDFDF] p-12 rounded-xl border border-[#70707082]">
              <div className="flex flex-col items-center gap-6">
                <img
                  src="/opovo-logo.png"
                  className="w-20 h-12"
                  alt="Logo opovo"
                />
                <h3 className="text-2xl md:text-xl font-bold mb-4">
                  Ganhe acesso grátis por 90 dias.
                </h3>
                <div className="text-sm space-y-1 md:space-y-2 font-noto text-center">
                  <p>Reportagens & Colunitstas;</p>
                  <p>Filmes & Séries;</p>
                  <p>Podcasts & Web Stories.</p>
                </div>
                <a
                  href="https://mais.opovo.com.br/"
                  className="text-[#1F6482] font-bold font-noto"
                >
                  Conheça o OPOVO+
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestmentSection;
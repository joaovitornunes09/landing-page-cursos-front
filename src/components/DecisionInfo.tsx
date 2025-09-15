import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Course } from "@/types/course";

interface DecisionInfoProps {
  featuredCourse: Course | null;
}

const DecisionInfo: React.FC<DecisionInfoProps> = ({ featuredCourse }) => {
  return (
    <div className="pb-12 pt-6">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold border-l-[0.375rem] border-[#138E98] pl-2 mb-6">
          Informações para decidir
        </h2>

        <div className="mx-auto">
          <Accordion type="multiple" className="space-y-4">
            <AccordionItem
              value="competencias"
              className="border rounded-lg bg-[#DFDFDF] hover:bg-[#D9D9D9] transition-colors"
            >
              <AccordionTrigger className="text-left font-bold text-xl text-[#1F6482] hover:text-[#121E3E] px-6">
                Competências que você vai desenvolver
              </AccordionTrigger>
              <AccordionContent className="text-[#1E1E1E] font-noto text-lg bg-white px-6 py-4">
                {featuredCourse?.competencies &&
                featuredCourse.competencies.length > 0 ? (
                  <ul className="list-disc list-inside space-y-2">
                    {featuredCourse.competencies.map((competency) => (
                      <li key={competency.id}>{competency.description}</li>
                    ))}
                  </ul>
                ) : (
                  "Você desenvolverá competências em gestão documental, controle de matrículas e transferências, organização de arquivos escolares, atendimento ao público, legislação educacional e uso de sistemas informatizados para gestão escolar."
                )}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="destino"
              className="border rounded-lg bg-[#DFDFDF] hover:bg-[#D9D9D9] transition-colors"
            >
              <AccordionTrigger className="text-left font-bold text-xl text-[#1F6482] hover:text-[#121E3E] px-6">
                Para quem se destina
              </AccordionTrigger>
              <AccordionContent className="text-[#1E1E1E] font-noto text-lg bg-white px-6 py-4">
                {featuredCourse?.decision_infos?.find(
                  (info) => info.type === "target_audience"
                )?.content ||
                  featuredCourse?.target_audience ||
                  "Esse curso é para você, que já concluiu ou está concluindo o ensino médio e quer se capacitar para entrar no mercado de trabalho. É gestor escolar e quer ampliar os seus conhecimentos a respeito dos processos realizados na secretaria escolar. Que deseja ter uma formação técnica para estar preparado(a) para realizar concurso público e atuar em escolas públicas ou privadas."}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="pagamento"
              className="border rounded-lg bg-[#DFDFDF] hover:bg-[#D9D9D9] transition-colors"
            >
              <AccordionTrigger className="text-left font-bold text-xl text-[#1F6482] hover:text-[#121E3E] px-6">
                Quando será o pagamento da primeira mensalidade e a data de
                início do curso?
              </AccordionTrigger>
              <AccordionContent className="text-[#1E1E1E] font-noto text-lg bg-white px-6 py-4">
                {featuredCourse?.decision_infos?.find(
                  (info) => info.type === "payment_info"
                )?.content ||
                  featuredCourse?.payment_info ||
                  "O pagamento pode ser realizado via cartão ou boleto bancário. Após a confirmação do pagamento, você receberá acesso imediato ao ambiente virtual de aprendizagem."}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="condicoes"
              className="border rounded-lg bg-[#DFDFDF] hover:bg-[#D9D9D9] transition-colors"
            >
              <AccordionTrigger className="text-left font-bold text-xl text-[#1F6482] hover:text-[#121E3E] px-6">
                Quais são as condições de pagamento e quais os descontos
                oferecidos?
              </AccordionTrigger>
              <AccordionContent className="text-[#1E1E1E] font-noto text-lg bg-white px-6 py-4">
                {featuredCourse?.decision_infos?.find(
                  (info) => info.type === "payment_conditions"
                )?.content ||
                  featuredCourse?.payment_conditions ||
                  "Oferecemos desconto para pagamento à vista e parcelamento em até 12x sem juros no cartão de crédito. Consulte condições especiais para grupos e estudantes."}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default DecisionInfo;
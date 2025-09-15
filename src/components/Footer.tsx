import React from "react";

const Footer: React.FC = () => {
  return (
    <>
      <div className="bg-[#DFDFDF] py-8 px-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 items-start">
            <div className="flex justify-center md:justify-start">
              <img
                src="/logo-uane-colorido.png"
                alt="Logo UANE"
                className="h-12"
              />
            </div>

            <div>
              <h4 className="font-semibold text-[#555555] font-sans mb-2 text-xl">
                Informações
              </h4>
              <ul className="space-y-2 text-[#138E98]">
                <li>
                  <a
                    href="#"
                    className="hover:text-[#12575e] transition-colors"
                  >
                    Perguntas Frequentes
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-[#12575e] transition-colors"
                  >
                    Política de Privacidade
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#555555] font-sans mb-2 text-xl">
                Fale conosco
              </h4>
              <div className="space-y-2 text-sm text-[#666666]">
                <span className="flex gap-1 items-center">
                  <img
                    src="/whatsapp.png"
                    alt="Logo Whatsapp"
                    className="h-5"
                  />
                  <p className="text-xl text-[#138E98] font-semibold">
                    (85) 99332-8888
                  </p>
                </span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-[#555555] font-sans mb-2 text-xl">
                Nos acompanhe nas redes sociais
              </h4>
              <div className="flex gap-3">
                <a
                  href="https://www.facebook.com/OPOVO/?locale=pt_BR"
                  className="w-8 h-8 bg-[#138E98] rounded-full flex items-center justify-center hover:bg-[#12575e] transition-colors"
                >
                  <img src="/facebook.png" alt="Logo Facebook" />
                </a>
                <a
                  href="https://www.instagram.com/opovoonline/?hl=pt-br"
                  className="w-8 h-8 bg-[#138E98] rounded-full flex items-center justify-center hover:bg-[#12575e] transition-colors"
                >
                  <img src="/instagram.png" alt="Logo Instagram" />
                </a>
                <a
                  href="https://www.youtube.com/channel/UCj-RTZE-V3Q6jleatRR9k2A"
                  className="w-8 h-8 bg-[#138E98] rounded-full flex items-center justify-center hover:bg-[#12575e] transition-colors"
                >
                  <img src="/youtube.png" alt="Logo Youtube" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#1F6482]">
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-col md:flex-row justify-between items-center text-white text-sm">
            <p>
              Av. Aguanambi, 282 A - Joaquim Távora, Fortaleza - CE, 60055-402
            </p>
            <div className="mt-2 md:mt-0">
              <p className="px-3 py-1 text-xl font-semibold">EXPEDIENTE</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
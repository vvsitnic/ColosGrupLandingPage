import whatWeDoImg1 from "./assets/law_building.jpg";
import whatWeDoImg2 from "./assets/law_handshake.jpg";
import whatWeDoImg3 from "./assets/law_group.jpg";
import type { ReactNode } from "react";

export default function App() {
  return (
    <>
      <section
        id="about-us"
        className="bg-[#F5F5F5] border-b border-[#e2e2e2] px-5 md:px-10 py-40"
      >
        <div className="grid mx-auto grid-cols-1 md:grid-cols-2 md:max-w-6xl border-t-2 bg-white border-[#55A098]">
          <InfoCard
            href="#what-we-do"
            title="О НАС"
            text="Консалтинговая компания, специализирующаяся на предоставлении широкого спектра услуг, направленных на поддержку предприятиям, организациям и частным лицам для успешного ведения международного бизнеса. Наша компания предоставляет комплексное решение поставленных задач."
          />
          <InfoCard
            href="#what-we-do"
            title="НАШИ УСЛУГИ"
            text="Команда профессионалов предоставляет услуги по организации регистрации компаний в Молдове, России, Румынии, Италии, Чехии, Великобритании, Латвии, Кипре и других странах, бухгалтерскому сопровождению, открытию банковских счетов в международных банках, созданию и продвижению веб-сайтов."
          />
        </div>
      </section>
      <section
        id="what-we-do"
        className="bg-[#55A098] grid grid-cols-1 xl:grid-cols-2"
      >
        <div className="bg-[url(/src/assets/law_handshake2.webp)] bg-cover bg-center"></div>
        <div className="text-white px-16 py-20 flex flex-col gap-6">
          <h2 className="text-xl text-center mb-4">
            <span className="font-semibold">COLOS GRUP SRL</span> предоставляет
            следующие услуги:
          </h2>
          <ul className="list-disc ml-6">
            <li>
              Консультации, и необходимая поддержка в процессе регистрации
              компании, филиала или представительства в Молдове;
            </li>
            <li>Ликвидация компаний;</li>
            <li>Налоговые консультации и бухгалтерское сопровождение;</li>
            <li>
              Представление интересов клиента в государственных органах,
              банковских и иных организациях;
            </li>
            <li>
              Поиск бизнес-партнеров и инвесторов как в Молдове, так и за
              рубежом по запросу клиента.
            </li>
            <li>
              Организация и сопровождение бизнеса различных юрисдикциях (Россия,
              Кипр, Италия, Румыния, Чехия, Великобритания, Латвия и в других) ;
            </li>
            <li>Открытие счетов в зарубежных банках;</li>
            <li>
              Юридическое сопровождение в Молдавии, Румынии, Италии, Чехии,
              Латвии, России и других юрисдикциях;
            </li>
            <li>Экстернализация услуг в сфере информационных технологий;</li>
            <li>Создание и продвижение сайтов (SEO optimization).</li>
          </ul>
          <p className="text-sm text-[#f0f0f0] mt-4">
            Если Вам необходимо решение вопросов, не обозначенных на нашем
            сайте, смело обращайтесь к нашим специалистам! Вместе мы найдем
            решение обозначенных задач.
          </p>
        </div>
      </section>
      <section className="bg-white border-b border-[#e2e2e2] px-5 md:px-10 py-20">
        <div className="flex flex-col md:flex-row md:max-w-7xl mx-auto">
          <WhatWeDo
            title="РЕГИСТРАЦИЯ КОМПАНИЙ"
            text="Консультации и комплексное сопровождение в процессе регистрации компании, филиала или представительства в Молдове и за рубежом."
          />
          <WhatWeDo
            title="СЧЕТА В ИНОСТРАННЫХ БАНКАХ"
            text="Открытие счетов в банках различных стран, дает вам дополнительные возможности по управлению денежными средствами."
          />
          <WhatWeDo
            title="ПОИСК БИЗНЕС-ПАРТНЕРОВ"
            text="Достойный бизнес-партнер,  сочетающий в себе деловую хватку, порядочность и профессионализм –залог успешного бизнеса."
          />
          <WhatWeDo
            title="ПОИСКОВАЯ ОПТИМИЗАЦИЯ САЙТА"
            text="СЕО оптимизация сделает ваш сайт эффективным инструментом привлечения клиентов, благодаря высокой “видимости” для поисковых систем."
          />
        </div>
      </section>
      <section
        id="qualities"
        className="bg-[#F5F5F5] border-b border-[#e2e2e2] px-5 md:px-10 py-32"
      >
        <div className="grid mx-auto grid-cols-1 md:grid-cols-3 md:max-w-6xl border-t-2 bg-white border-[#55A098]">
          <Qualities
            src={whatWeDoImg1}
            title="МЕЖДУНАРОДНОЕ СОТРУДНИЧЕСТВО"
            text="В команде с квалифицированными специалистами из разных стран мы окажем вам необходимую поддержку в решении поставленных задач, для успешного развития вашего международного бизнеса."
          />
          <Qualities
            src={whatWeDoImg2}
            title="НАШИ ПАРТНЕРЫ"
            text="Наши парнеры — консалтинговые компании, адвокаты, юристы, IT специалисты и WEB разработчики  из  Молдовы, России, Кипра, Румынии, Италии, Великобритании, Чехии, Латвии и других стран."
          />
          <Qualities
            src={whatWeDoImg3}
            title="НАШЕ ПРЕИМУЩЕСТВО"
            text="Наше преимущество заключается в предоставлении эффективной и понятной помощи в развитии бизнеса. Наша цель – найти и предложить клиенту наиболее удобные и выгодные способы поставленных задач."
          />
        </div>
      </section>
      <section className="bg-[url(/src/assets/where-we-work-parallax.jpg)] bg-cover bg-center bg-fixed flex flex-col justify-center items-center text-white px-6 py-32 gap-6">
        <h2 className="text-xl font-semibold text-center">
          ДАВАЙТЕ СОТРУДНИЧАТЬ
        </h2>
        <div className="w-32 h-px bg-[#444c56]"></div>
        <p className="text-base text-center max-w-3xl">
          Мы работаем в единой команде с ведущими компаниями и специалистами по
          всему миру для предоставления клиенту качественных услуг и эффективной
          поддержки. Наша компания открыта для взаимовыгодного сотрудничества.
        </p>
      </section>
      <section id="contact">
        <div className="bg-[#363839] h-14"></div>
        <div className="bg-[#282A2B] border-t border-[#4b4c4d] text-[#8C8989] py-5 px-20 md:px-10 text-xs flex flex-col-reverse md:flex-row items-center gap-4 md:gap-6">
          <p>
            Copyright {new Date().getFullYear()} Colos Grup Srl | All Rights
            Reserved
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 grow gap-6">
            <Contanct
              title="Адрес"
              text="MD-2020, Республика Молдова г.Кишинев, переулок Студенческий 2/4 офис 307С"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-12 text-white"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                />
              </svg>
            </Contanct>
            <Contanct
              title="Часы работы"
              text="Понедельник-Пятница: 10:00 – 18:00 Суббота-Воскресенье: выходные"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-12 text-white"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
            </Contanct>
            <Contanct title="Телефон" text="Мобильный Телефон: +373 68272942">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-12 text-white"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                />
              </svg>
            </Contanct>
            <Contanct
              title="Email"
              text="colosgrup@gmail.com office@colosgrup.com"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-12 text-white"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                />
              </svg>
            </Contanct>
          </div>
        </div>
      </section>
    </>
  );
}

interface InfoCardInterface extends React.ComponentPropsWithoutRef<"div"> {
  title: string;
  text: string;
  href: string;
}

function InfoCard({ title, text, href }: InfoCardInterface) {
  return (
    <div className="p-12 flex flex-col items-center border border-[#e2e2e2]">
      <h2 className="text-xl text-[#333] mb-6 uppercase text-center">
        {title}
      </h2>
      <p className="text-sm mb-10 text-[#747474] text-center">{text}</p>
      <a
        href={href}
        className="uppercase py-2 px-5 text-sm bg-[#3b4251] font-bold hover:bg-[#2D3541] text-white cursor-pointer"
      >
        подробнее
      </a>
    </div>
  );
}

interface WhatWeDoInterface extends React.ComponentPropsWithoutRef<"div"> {
  title: string;
  text: string;
}

function WhatWeDo({ title, text }: WhatWeDoInterface) {
  return (
    <div className="px-4 py-10 flex flex-col grow">
      <div className="text-[#333] hover:text-[#A0CE4E] flex flex-col items-center cursor-pointer gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="size-12 transition-colors duration-200"
        >
          <path
            fillRule="evenodd"
            d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z"
            clipRule="evenodd"
          />
        </svg>
        <h2 className="text-xl  mb-6 uppercase text-center transition-colors duration-200">
          {title}
        </h2>
      </div>
      <p className="text-sm text-[#747474] text-center">{text}</p>
    </div>
  );
}

interface QualitiesInterface extends React.ComponentPropsWithoutRef<"div"> {
  title: string;
  text: string;
  src: string;
}

function Qualities({ title, text, src }: QualitiesInterface) {
  return (
    <div className="p-6 xl:p-12 flex flex-col gap-6 items-center border border-[#e2e2e2]">
      <img src={src} alt="" />
      <h2 className="text-xl text-[#333] uppercase text-center">{title}</h2>
      <p className="text-sm mb-10 text-[#747474] text-center">{text}</p>
    </div>
  );
}

function Contanct({
  children,
  title,
  text,
}: {
  children: ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-2">
      <div>{children}</div>
      <div className="flex flex-col">
        <h3 className="text-white text-base">{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}

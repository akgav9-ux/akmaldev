import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CodeXml,
  Fingerprint,
  Mail,
  Menu,
  Phone,
  Play,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { Logo, TechnologyMarks } from "./components/Brand";
import { ModalContent, type ModalState } from "./components/Dialogs";
import {
  EMAIL,
  navigation,
  PHONE,
  projects,
  services,
  steps,
  TELEGRAM_URL,
} from "./data";

const values = [
  { icon: BadgeCheck, lines: ["Веб-разработка", "и дизайн"] },
  { icon: Fingerprint, lines: ["Индивидуальный", "подход"] },
  { icon: ShieldCheck, lines: ["Ответственность", "за результат"] },
  { icon: CodeXml, lines: ["Современные", "технологии"] },
];

export default function App() {
  const [modal, setModal] = useState<ModalState | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeModal = useCallback(() => setModal(null), []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const openContact = () => {
    setMenuOpen(false);
    setModal({ type: "contact" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="page-shell">
        <a className="skip-link" href="#portfolio">
          Перейти к содержимому
        </a>
        <header className="site-header">
          <Logo />
          <nav className="desktop-nav" aria-label="Основная навигация">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="button button-primary header-cta"
              onClick={openContact}
            >
              Обсудить проект
            </button>
            <a
              className="header-telegram"
              href={TELEGRAM_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Написать Акмалу в Telegram"
            >
              <Send />
            </a>
            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                id="mobile-navigation"
                className="mobile-nav"
                aria-label="Мобильная навигация"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {navigation.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                    <ArrowUpRight size={17} />
                  </a>
                ))}
                <button className="button button-primary" onClick={openContact}>
                  Обсудить проект
                  <ArrowRight size={17} />
                </button>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main>
          <section className="hero" id="home" aria-labelledby="hero-title">
            <img
              className="hero-photo"
              src="/images/hero.webp"
              alt="Акмал, веб-разработчик, за ноутбуком в своей студии"
              fetchPriority="high"
            />
            <div className="hero-shade" />
            <div className="hero-orbit" aria-hidden="true" />
            <div className="hero-content">
              <motion.span
                className="eyebrow hero-eyebrow"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
              >
                Веб-разработка · Дизайн · Digital решения
              </motion.span>
              <motion.h1
                id="hero-title"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1 }}
              >
                <span className="hero-line">Сайты, созданные</span>
                <span className="hero-line">
                  с нуля. <span className="accent-text">Под ваш</span>
                </span>
                <span className="hero-line accent-text">бизнес.</span>
              </motion.h1>
              <motion.p
                className="hero-description"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Индивидуальный дизайн. Собственная разработка.
                <br />
                От первой идеи до готового продукта.
              </motion.p>
              <motion.div
                className="hero-actions"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <button className="button button-primary" onClick={openContact}>
                  Обсудить проект
                  <ArrowRight />
                </button>
                <a className="button button-outline" href="#portfolio">
                  <span className="play-icon">
                    <Play />
                  </span>
                  Посмотреть работы
                </a>
              </motion.div>
            </div>
            <svg
              className="hero-wave"
              viewBox="0 0 1440 80"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0 12C180 89 265 68 476 60C790 55 1100 63 1440 59V80H0Z" />
            </svg>
          </section>

          <section
            className="portfolio-section"
            id="portfolio"
            aria-labelledby="portfolio-title"
          >
            <div className="section-container portfolio-layout">
              <div className="portfolio-intro">
                <span className="eyebrow eyebrow-light">Портфолио</span>
                <h2 id="portfolio-title">
                  Реальные проекты.
                  <br />
                  Реальные решения.
                </h2>
                <p>
                  Каждый проект - это индивидуальный подход, современный дизайн
                  и надежная реализация.
                </p>
                <button
                  className="text-link"
                  onClick={() => setModal({ type: "portfolio" })}
                >
                  Все проекты
                  <ArrowRight />
                </button>
              </div>
              <div className="portfolio-cards">
                {projects.map((project, index) => (
                  <motion.button
                    key={project.id}
                    className="project-card"
                    aria-label={`Подробнее о проекте ${project.name}`}
                    onClick={() => setModal({ type: "project", project })}
                    initial={{ y: 18 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: index * 0.08 }}
                  >
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="eager"
                    />
                    <div className="project-caption">
                      <span>
                        <h3>{project.name}</h3>
                        <p>{project.subtitle}</p>
                      </span>
                      <span className="project-arrow">
                        <ArrowUpRight />
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </section>

          <section
            className="about-section"
            id="about"
            aria-labelledby="about-title"
          >
            <div className="about-visual" aria-hidden="true">
              <div className="about-glow" />
              <img
                className="about-ribbon"
                src="/images/violet-ribbon.webp"
                alt=""
                loading="lazy"
              />
              <img
                className="about-portrait"
                src="/images/akmal-portrait.webp"
                alt=""
                loading="lazy"
              />
            </div>
            <div className="section-container about-layout">
              <div className="about-spacer" />
              <motion.div
                className="about-copy"
                initial={{ y: 15 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="eyebrow">Обо мне</span>
                <h2 id="about-title">
                  За каждым проектом
                  <br />
                  стоит конкретный человек
                </h2>
                <p>
                  Меня зовут Акмал. Я - независимый веб-разработчик, который
                  создает современные сайты и веб-приложения для бизнеса.
                </p>
                <p>
                  Мой подход - это качество, ответственность и индивидуальные
                  решения для каждого клиента.
                </p>
                <button
                  className="button button-primary"
                  onClick={() => setModal({ type: "about" })}
                >
                  Узнать больше
                  <ArrowRight />
                </button>
              </motion.div>
              <div className="about-features">
                <ul>
                  {values.map((value) => (
                    <li key={value.lines[0]}>
                      <span className="value-icon">
                        <value.icon />
                      </span>
                      <span>
                        {value.lines[0]}
                        <br />
                        {value.lines[1]}
                      </span>
                    </li>
                  ))}
                </ul>
                <TechnologyMarks />
              </div>
            </div>
          </section>

          <section
            className="services-section"
            id="services"
            aria-labelledby="services-title"
          >
            <div className="section-container services-layout">
              <div className="services-intro">
                <span className="eyebrow">Услуги</span>
                <h2 id="services-title">
                  Профессиональная
                  <br />
                  веб-разработка
                </h2>
                <p>Гибкие решения для бизнеса любого масштаба.</p>
                <button
                  className="button button-primary"
                  onClick={() => setModal({ type: "services" })}
                >
                  Все услуги
                  <ArrowRight />
                </button>
              </div>
              <div className="services-grid">
                {services.map((service) => (
                  <button
                    className="service-item"
                    key={service.id}
                    onClick={() => setModal({ type: "service", service })}
                    aria-label={`${service.title}, от ${service.price} долларов. Подробнее`}
                  >
                    <service.icon className="service-icon" strokeWidth={1.65} />
                    <h3>{service.title}</h3>
                    <p>от {service.price}$</p>
                    <ArrowUpRight className="service-hover-arrow" size={17} />
                  </button>
                ))}
              </div>
            </div>
          </section>

          <div className="bottom-section">
            <section
              className="process-section"
              id="process"
              aria-labelledby="process-title"
            >
              <div className="section-container process-layout">
                <div className="process-intro">
                  <span className="eyebrow eyebrow-light">
                    Как проходит работа
                  </span>
                  <h2 id="process-title">
                    Простой и понятный
                    <br />
                    процесс
                  </h2>
                </div>
                <ol className="process-steps">
                  {steps.map((step, index) => (
                    <li key={step.title}>
                      <button
                        className="process-step"
                        aria-label={`Этап ${index + 1}. ${step.title}. Подробнее`}
                        onClick={() => setModal({ type: "step", index })}
                      >
                        <span className="step-icon">
                          <step.icon strokeWidth={1.5} />
                          <span className="step-number">{index + 1}</span>
                        </span>
                        <span className="step-label">
                          {step.lines[0]}
                          <br />
                          {step.lines[1]}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
            <footer
              className="site-footer"
              id="contacts"
              aria-labelledby="contact-title"
            >
              <div className="contact-banner">
                <div className="contact-decoration" aria-hidden="true">
                  <img
                    className="contact-ribbon"
                    src="/images/violet-ribbon.webp"
                    alt=""
                    loading="lazy"
                  />
                </div>
                <div className="contact-heading">
                  <h2 id="contact-title">
                    Есть идея? Давайте превратим её
                    <br className="desktop-break" /> в работающий сайт
                  </h2>
                  <p>Напишите мне в Telegram - обсудим ваш проект!</p>
                </div>
                <div className="contact-actions">
                  <a
                    className="button button-primary telegram-button"
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Send fill="currentColor" />
                    Написать в Telegram
                  </a>
                  <div className="contact-links">
                    <a href={`tel:${PHONE.replace(/[^\d+]/g, "")}`}>
                      <Phone />
                      {PHONE}
                    </a>
                    <a href={`mailto:${EMAIL}`}>
                      <Mail />
                      {EMAIL}
                    </a>
                  </div>
                </div>
                <img
                  className="contact-laptop"
                  src="/images/violet-laptop.webp"
                  alt="Ноутбук с фиолетовым экраном"
                  loading="lazy"
                />
              </div>
            </footer>
          </div>
        </main>
        {modal && (
          <ModalContent
            modal={modal}
            onClose={closeModal}
            setModal={setModal}
          />
        )}
      </div>
    </MotionConfig>
  );
}

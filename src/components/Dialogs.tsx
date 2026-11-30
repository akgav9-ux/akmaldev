import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  X,
} from "lucide-react";
import { ContactForm } from "./ContactForm";
import { projects, services, steps, type Project, type Service } from "../data";

export type ModalState =
  | { type: "contact"; service?: string }
  | { type: "project"; project: Project }
  | { type: "portfolio" }
  | { type: "service"; service: Service }
  | { type: "services" }
  | { type: "about" }
  | { type: "step"; index: number };

function Dialog({
  children,
  onClose,
  wide,
  screenKey,
}: {
  children: ReactNode;
  onClose: () => void;
  wide?: boolean;
  screenKey: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const focused = document.activeElement as HTMLElement | null;
    const oldOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    dialog?.querySelector<HTMLInputElement>("[data-autofocus]")?.focus();
    return () => {
      dialog?.close();
      document.body.style.overflow = oldOverflow;
      focused?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.scrollTop = 0;
    const target =
      dialog.querySelector<HTMLElement>("[data-autofocus]") ??
      dialog.querySelector<HTMLElement>("#dialog-title");
    if (target) {
      if (target.tagName === "H2") target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  }, [screenKey]);

  return (
    <dialog
      ref={dialogRef}
      className={`site-dialog ${wide ? "site-dialog-wide" : ""}`}
      aria-labelledby="dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls = Array.from(
          event.currentTarget.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]',
          ),
        ).filter((element) => element.getClientRects().length > 0);
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
    >
      <motion.div
        className="dialog-panel"
        initial={{ opacity: 0, y: 14, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25 }}
      >
        <button
          className="dialog-close"
          aria-label="Закрыть окно"
          onClick={onClose}
        >
          <X size={21} />
        </button>
        {children}
      </motion.div>
    </dialog>
  );
}

function PortfolioGallery({
  onSelect,
}: {
  onSelect: (project: Project) => void;
}) {
  const [filter, setFilter] = useState("Все проекты");
  const filtered = projects.filter(
    (project) => filter === "Все проекты" || project.category === filter,
  );
  return (
    <>
      <span className="eyebrow">Портфолио</span>
      <h2 id="dialog-title">От идеи до работающего сайта</h2>
      <p className="dialog-lead">
        Разные задачи. Индивидуальный подход к каждой.
      </p>
      <div className="portfolio-filters" aria-label="Фильтр проектов">
        {["Все проекты", "Сайты услуг", "Веб-приложения"].map((category) => (
          <button
            key={category}
            aria-pressed={filter === category}
            className={filter === category ? "is-active" : ""}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="gallery-grid" aria-live="polite">
        {filtered.map((project) => (
          <button
            className="gallery-project"
            key={project.id}
            onClick={() => onSelect(project)}
          >
            <img src={project.image} alt={project.alt} />
            <span>
              <span>
                <strong>{project.name}</strong>
                <small>{project.subtitle}</small>
              </span>
              <ArrowUpRight size={22} />
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

export function ModalContent({
  modal,
  onClose,
  setModal,
}: {
  modal: ModalState;
  onClose: () => void;
  setModal: (modal: ModalState) => void;
}) {
  let content: ReactNode;
  switch (modal.type) {
    case "contact":
      content = (
        <ContactForm
          key={modal.service ?? "contact"}
          selectedService={modal.service}
        />
      );
      break;
    case "portfolio":
      content = (
        <PortfolioGallery
          onSelect={(project) => setModal({ type: "project", project })}
        />
      );
      break;
    case "project":
      content = (
        <>
          <button
            className="text-link modal-back"
            onClick={() => setModal({ type: "portfolio" })}
          >
            <ArrowLeft size={16} />
            Все проекты
          </button>
          <img
            className="project-detail-image"
            src={modal.project.image}
            alt={modal.project.alt}
          />
          <span className="eyebrow">{modal.project.subtitle}</span>
          <h2 id="dialog-title">{modal.project.name}</h2>
          <p className="dialog-lead">{modal.project.description}</p>
          <div className="project-detail-copy">
            <div>
              <h3>Задача</h3>
              <p>{modal.project.task}</p>
            </div>
            <div>
              <h3>Решение</h3>
              <p>{modal.project.solution}</p>
            </div>
          </div>
          <p className="project-technologies">
            {modal.project.technologies.join(" / ")}
          </p>
          <button
            className="button button-primary"
            onClick={() => setModal({ type: "contact" })}
          >
            Хочу похожий проект
            <ArrowRight size={17} />
          </button>
        </>
      );
      break;
    case "services":
      content = (
        <>
          <span className="eyebrow">Услуги</span>
          <h2 id="dialog-title">Найдем решение для вашего бизнеса</h2>
          <p className="dialog-lead">
            Выберите направление, чтобы узнать подробности. Финальная стоимость
            зависит от задачи и объема работ.
          </p>
          <div className="service-catalogue">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setModal({ type: "service", service })}
              >
                <service.icon size={25} />
                <span>
                  <strong>{service.title}</strong>
                  <small>от {service.price} $</small>
                </span>
                <ArrowUpRight size={20} />
              </button>
            ))}
          </div>
        </>
      );
      break;
    case "service":
      content = (
        <>
          <button
            className="text-link modal-back"
            onClick={() => setModal({ type: "services" })}
          >
            <ArrowLeft size={16} />
            Все услуги
          </button>
          <span className="dialog-symbol">
            <modal.service.icon size={30} />
          </span>
          <span className="eyebrow">Индивидуальная разработка</span>
          <h2 id="dialog-title">{modal.service.title}</h2>
          <p className="service-detail-price">от {modal.service.price} $</p>
          <p className="dialog-lead">{modal.service.description}</p>
          <h3 className="includes-heading">Что входит в работу</h3>
          <ul className="includes-list">
            {modal.service.includes.map((item) => (
              <li key={item}>
                <Check size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="service-timeline">
            <Clock3 size={17} />
            {modal.service.timeline}
          </p>
          <button
            className="button button-primary"
            onClick={() =>
              setModal({ type: "contact", service: modal.service.title })
            }
          >
            Обсудить проект
            <ArrowRight size={17} />
          </button>
          <p className="form-note">
            Точная стоимость и сроки фиксируются после обсуждения задачи.
          </p>
        </>
      );
      break;
    case "about":
      content = (
        <>
          <span className="eyebrow">Давайте знакомиться</span>
          <h2 id="dialog-title">Привет, я Акмал.</h2>
          <p className="about-dialog-intro">
            Создаю сайты с вниманием к вашему бизнесу.
          </p>
          <div className="about-dialog-copy">
            <p>
              Я независимый веб-разработчик. Соединяю дизайн и технологии, чтобы
              превращать идеи в удобные сайты и веб-приложения.
            </p>
            <p>
              Вы общаетесь напрямую с человеком, который работает над вашим
              проектом. Без длинной цепочки менеджеров и потерянных
              договоренностей.
            </p>
            <p>
              Для меня важно не просто написать код, а разобраться в задаче,
              предложить подходящее решение и довести его до запуска.
            </p>
          </div>
          <ul className="includes-list">
            <li>
              <Check size={18} />
              Прозрачный процесс и понятные этапы
            </li>
            <li>
              <Check size={18} />
              Индивидуальный дизайн вместо шаблонов
            </li>
            <li>
              <Check size={18} />
              Внимание к деталям и ответственность за результат
            </li>
            <li>
              <Check size={18} />
              Поддержка после публикации проекта
            </li>
          </ul>
          <button
            className="button button-primary"
            onClick={() => setModal({ type: "contact" })}
          >
            Расскажите о вашей идее
            <ArrowRight size={17} />
          </button>
        </>
      );
      break;
    case "step": {
      const step = steps[modal.index];
      content = (
        <>
          <span className="dialog-symbol">
            <step.icon size={30} />
          </span>
          <span className="eyebrow">
            Этап {modal.index + 1} из {steps.length}
          </span>
          <h2 id="dialog-title">{step.title}</h2>
          <p className="dialog-lead">{step.description}</p>
          <div className="step-result">
            <span>Результат этапа</span>
            <p>{step.result}</p>
          </div>
          <div className="step-navigation">
            <button
              className="button button-outline"
              disabled={modal.index === 0}
              onClick={() => setModal({ type: "step", index: modal.index - 1 })}
            >
              <ArrowLeft size={17} />
              Назад
            </button>
            {modal.index < steps.length - 1 ? (
              <button
                className="button button-primary"
                onClick={() =>
                  setModal({ type: "step", index: modal.index + 1 })
                }
              >
                Следующий этап
                <ArrowRight size={17} />
              </button>
            ) : (
              <button
                className="button button-primary"
                onClick={() => setModal({ type: "contact" })}
              >
                Начнем проект
                <ArrowRight size={17} />
              </button>
            )}
          </div>
        </>
      );
      break;
    }
  }
  const screenKey = `${modal.type}-${modal.type === "step" ? modal.index : modal.type === "project" ? modal.project.id : modal.type === "service" ? modal.service.id : ""}`;
  return (
    <Dialog
      onClose={onClose}
      wide={modal.type === "portfolio"}
      screenKey={screenKey}
    >
      <div key={screenKey}>{content}</div>
    </Dialog>
  );
}

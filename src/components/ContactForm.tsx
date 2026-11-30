import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, Send } from "lucide-react";
import { services, TELEGRAM_URL } from "../data";

export function ContactForm({ selectedService }: { selectedService?: string }) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState(selectedService ?? "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const nameInput = useRef<HTMLInputElement>(null);
  const readyHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (ready) readyHeading.current?.focus({ preventScroll: true });
    else nameInput.current?.focus({ preventScroll: true });
  }, [ready]);

  const text = [
    "Здравствуйте, Акмал! Хочу обсудить проект.",
    `Меня зовут ${name.trim()}.`,
    `Связь со мной: ${contact.trim()}`,
    `Услуга: ${service || "Нужна помощь с выбором"}`,
    message.trim() ? `О проекте: ${message.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = contact.trim();
    const valid =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
      /^@?[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(value) ||
      (/^\+?[\d()\s-]{7,24}$/.test(value) &&
        value.replace(/\D/g, "").length >= 7) ||
      /^(https?:\/\/)?t\.me\/[a-zA-Z0-9_]{5,32}$/.test(value);
    if (!valid) {
      setError(
        "Укажите корректный телефон, e-mail или Telegram, например @username.",
      );
      document.getElementById("project-contact")?.focus();
      return;
    }
    setError("");
    setReady(true);
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      const field = document.getElementById(
        "prepared-message",
      ) as HTMLTextAreaElement | null;
      field?.focus();
      field?.select();
      setError("Выделенный текст можно скопировать вручную.");
    }
  }

  if (ready) {
    return (
      <div className="contact-ready">
        <span className="dialog-symbol">
          <Check size={28} />
        </span>
        <span className="eyebrow">Первый шаг к вашему сайту</span>
        <h2 id="dialog-title" ref={readyHeading} tabIndex={-1}>
          Сообщение готово
        </h2>
        <p className="dialog-lead">
          Откройте Telegram и отправьте сообщение, чтобы начать обсуждение. Пока
          вы его не отправите, заявка останется только у вас.
        </p>
        <textarea
          id="prepared-message"
          className="message-preview"
          value={text}
          readOnly
          aria-label="Подготовленное сообщение"
          rows={8}
        />
        <div className="ready-actions">
          <a
            className="button button-primary"
            href={`${TELEGRAM_URL}?text=${encodeURIComponent(text)}`}
            target="_blank"
            rel="noreferrer"
          >
            <Send size={18} />
            Открыть Telegram
          </a>
          <button className="button button-outline" onClick={copyMessage}>
            {copied ? <Check size={17} /> : <Copy size={17} />}
            {copied ? "Скопировано" : "Скопировать"}
          </button>
        </div>
        {error && (
          <p className="form-error" role="status">
            {error}
          </p>
        )}
        <button
          className="text-link back-to-form"
          onClick={() => {
            setReady(false);
            setCopied(false);
            setError("");
          }}
        >
          <ArrowLeft size={16} />
          Изменить заявку
        </button>
      </div>
    );
  }

  return (
    <>
      <span className="eyebrow">Давайте познакомимся</span>
      <h2 id="dialog-title">Обсудим ваш проект?</h2>
      <p className="dialog-lead">
        Расскажите немного о задаче. Подготовим сообщение для Telegram и начнем
        с простого разговора.
      </p>
      <form className="project-form" onSubmit={submit}>
        <div className="form-row">
          <label>
            Ваше имя<span aria-hidden="true"> *</span>
            <input
              data-autofocus
              ref={nameInput}
              name="name"
              autoComplete="name"
              placeholder="Как к вам обращаться?"
              required
              minLength={2}
              maxLength={80}
              pattern={".*\\S.*"}
              title="Введите ваше имя, а не пробелы"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <label>
            Как с вами связаться<span aria-hidden="true"> *</span>
            <input
              id="project-contact"
              name="contact"
              autoComplete="off"
              placeholder="Телефон, e-mail или @username"
              required
              maxLength={100}
              value={contact}
              onChange={(event) => {
                setContact(event.target.value);
                setError("");
              }}
              aria-invalid={!!error}
              aria-describedby={error ? "contact-error" : undefined}
            />
          </label>
        </div>
        {error && (
          <p id="contact-error" className="form-error" role="alert">
            {error}
          </p>
        )}
        <label>
          Что нужно разработать?
          <select
            name="service"
            value={service}
            onChange={(event) => setService(event.target.value)}
          >
            <option value="">Помогите выбрать</option>
            {services.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          Пара слов о проекте
          <textarea
            name="message"
            placeholder="Чем занимается ваш бизнес и какую задачу должен решить сайт?"
            rows={3}
            maxLength={2000}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </label>
        <label className="consent">
          <input type="checkbox" required />
          <span>
            Согласен на использование указанных данных для обсуждения проекта.
          </span>
        </label>
        <button className="button button-primary form-submit" type="submit">
          Подготовить сообщение
          <ArrowRight size={18} />
        </button>
        <p className="form-note">
          Без обязательств. Стоимость и сроки обсудим лично.
        </p>
      </form>
    </>
  );
}

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Send } from "lucide-react";
import "../styles/Contact.css";
import PageBanner from "../components/PageBanner/PageBanner";
import Button from "../components/Button/Button";

function Contact() {
  const { t } = useTranslation();

  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = t("contact.validation.nameRequired");
    } else if (values.name.trim().length < 2) {
      nextErrors.name = t("contact.validation.nameMin");
    }

    if (!values.email.trim()) {
      nextErrors.email = t("contact.validation.emailRequired");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = t("contact.validation.emailInvalid");
    }

    if (!values.phone.trim()) {
      nextErrors.phone = t("contact.validation.phoneRequired");
    } else if (!/^[+\d][\d\s-]{6,14}$/.test(values.phone.trim())) {
      nextErrors.phone = t("contact.validation.phoneInvalid");
    }

    if (!values.message.trim()) {
      nextErrors.message = t("contact.validation.messageRequired");
    } else if (values.message.trim().length < 10) {
      nextErrors.message = t("contact.validation.messageMin");
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <main className="contact">
      <PageBanner
        title={t("contact.banner.title")}
        description={t("contact.banner.description")}
      />

      <section className="contact__section">
        <div className="contact__intro">
          <h2 className="contact__title">{t("contact.title")}</h2>
          <p className="contact__description">{t("contact.description")}</p>
        </div>

        {submitted && (
          <div className="contact__success" role="status">
            {t("contact.form.success")}
          </div>
        )}

        <form className="contact__form" onSubmit={handleSubmit} noValidate>
          <div className="contact__field">
            <label className="contact__label" htmlFor="contact-name">
              {t("contact.form.name")}
            </label>
            <input
              id="contact-name"
              className="contact__input"
              name="name"
              type="text"
              value={values.name}
              onChange={handleChange}
              placeholder={t("contact.form.namePlaceholder")}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <p className="contact__error">{errors.name}</p>}
          </div>

          <div className="contact__field">
            <label className="contact__label" htmlFor="contact-email">
              {t("contact.form.email")}
            </label>
            <input
              id="contact-email"
              className="contact__input"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              placeholder={t("contact.form.emailPlaceholder")}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <p className="contact__error">{errors.email}</p>}
          </div>

          <div className="contact__field">
            <label className="contact__label" htmlFor="contact-phone">
              {t("contact.form.phone")}
            </label>
            <input
              id="contact-phone"
              className="contact__input"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={handleChange}
              placeholder={t("contact.form.phonePlaceholder")}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && <p className="contact__error">{errors.phone}</p>}
          </div>

          <div className="contact__field">
            <label className="contact__label" htmlFor="contact-message">
              {t("contact.form.message")}
            </label>
            <textarea
              id="contact-message"
              className="contact__input contact__input--textarea"
              name="message"
              rows={5}
              value={values.message}
              onChange={handleChange}
              placeholder={t("contact.form.messagePlaceholder")}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message && <p className="contact__error">{errors.message}</p>}
          </div>

          <div className="contact__actions">
            <Button type="submit" variant="primary">
              <Send size={16} aria-hidden="true" />
              {t("contact.form.submit")}
            </Button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default Contact;

import { useTranslation } from "react-i18next";
import "../styles/Services.css";
import PageBanner from "../components/PageBanner/PageBanner";
import SectionTitle from "../components/SectionTitle/SectionTitle";
import ServiceCard from "../components/ServiceCard/ServiceCard";
import services from "../data/services";

function Services() {
  const { t } = useTranslation();

  return (
    <main className="services">
      <PageBanner
        title={t("services.banner.title")}
        description={t("services.banner.description")}
      />

      <section className="services__section">
        <SectionTitle
          title={t("services.introduction.title")}
          description={t("services.introduction.description")}
        />

        <div className="services__grid">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              categoryLabel={t(`services.categories.${service.category}`)}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Services;

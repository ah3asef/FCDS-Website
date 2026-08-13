import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import PageBanner from "../components/PageBanner/PageBanner";
import Loading from "../components/Loading/Loading";
import EmptyState from "../components/EmptyState/EmptyState";
import ErrorState from "../components/ErrorState/ErrorState";
import DepartmentCard from "../components/DepartmentCard/DepartmentCard";
import useSimulatedAsyncData from "../hooks/useSimulatedAsyncData";
import departmentsData from "../data/departments";
import "../styles/Departments.css";

function Departments() {
  const { t } = useTranslation();

  const loadDepartments = useCallback(() => departmentsData, []);

  const { status, data, error, retry } = useSimulatedAsyncData(loadDepartments);

  return (
    <div className="departments-page">
      <PageBanner
        title={t("departments.banner.title")}
        description={t("departments.banner.description")}
      />

      {status === "loading" && <Loading />}

      {status === "error" && <ErrorState title={error?.message} onRetry={retry} />}

      {status === "success" && (
        <section className="departments-page__section">
          {data.length === 0 ? (
            <EmptyState title={t("departments.empty")} />
          ) : (
            <div className="departments-page__grid">
              {data.map((department) => (
                <DepartmentCard key={department.id} department={department} />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default Departments;

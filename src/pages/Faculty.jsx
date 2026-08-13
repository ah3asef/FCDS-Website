import { useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import PageBanner from "../components/PageBanner/PageBanner";
import SearchBar from "../components/SearchBar/SearchBar";
import Filter from "../components/Filter/Filter";
import Loading from "../components/Loading/Loading";
import EmptyState from "../components/EmptyState/EmptyState";
import ErrorState from "../components/ErrorState/ErrorState";
import FacultyCard from "../components/FacultyCard/FacultyCard";
import useSimulatedAsyncData from "../hooks/useSimulatedAsyncData";
import { getLocalized } from "../utils/localize";
import { facultyMembers } from "../data/faculty";
import { departmentsData } from "../data/departments";
import "../styles/Faculty.css";

function Faculty() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";
  const [query, setQuery] = useState("");
  const [departmentId, setDepartmentId] = useState("all");

  const loadFaculty = useCallback(() => facultyMembers, []);

  const { status, data, error, retry } = useSimulatedAsyncData(loadFaculty);

  const departmentNameById = useMemo(() => {
    const map = {};
    departmentsData.forEach((dept) => {
      map[dept.id] = getLocalized(dept.name, lang);
    });
    return map;
  }, [lang]);

  const departmentOptions = useMemo(
    () => [
      { value: "all", label: t("faculty.allDepartments") },
      ...departmentsData.map((dept) => ({
        value: dept.id,
        label: getLocalized(dept.name, lang),
      })),
    ],
    [t, lang]
  );

  const filteredMembers = useMemo(() => {
    if (!data) return [];
    const normalizedQuery = query.trim().toLowerCase();

    return data.filter((member) => {
      if (departmentId !== "all" && member.departmentId !== departmentId) {
        return false;
      }
      if (!normalizedQuery) return true;

      const searchable = [
        member.name,
        member.title,
        member.bio,
        departmentNameById[member.departmentId],
      ]
        .map((field) => (typeof field === "string" ? field : field[lang] || field.en || ""))
        .join(" ")
        .toLowerCase();

      return searchable.includes(normalizedQuery);
    });
  }, [data, query, departmentId, lang, departmentNameById]);

  return (
    <div className="faculty-page">
      <PageBanner
        title={t("faculty.banner.title")}
        description={t("faculty.banner.description")}
      />

      {status === "loading" && <Loading />}

      {status === "error" && <ErrorState title={error?.message} onRetry={retry} />}

      {status === "success" && (
        <section className="faculty-page__section">
          <div className="faculty-page__toolbar">
            <SearchBar value={query} onChange={setQuery} />
            <Filter
              label={t("filter.searchLabel")}
              value={departmentId}
              onChange={setDepartmentId}
              options={departmentOptions}
            />
          </div>

          {data.length === 0 ? (
            <EmptyState title={t("faculty.empty")} />
          ) : filteredMembers.length === 0 ? (
            <EmptyState
              title={t("filter.noResults")}
              description={t("filter.noResultsDescription")}
            />
          ) : (
            <div className="faculty-page__grid">
              {filteredMembers.map((member) => (
                <FacultyCard
                  key={member.id}
                  member={member}
                  departmentName={departmentNameById[member.departmentId]}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default Faculty;

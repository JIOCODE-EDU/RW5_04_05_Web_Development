"use client";
import { useCallback, useState, useEffect, useMemo } from "react";
import StudentTable from "@/components/StudentTable";
import Pagination from "@/components/Pagination";
import { isStudent, type Student } from "@/lib/types";
import StudentForm from "@/components/StudentForm";

type SortField = "name" | "email" | "gender" | "city";


export default function Home() {

  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingError, setLoadingError] = useState(false);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const loadStudents = useCallback(async () => {
    setLoadingError(false);

    try {
      const response = await fetch("/api/students");
      if (!response.ok) throw new Error("Failed to fetch students");
      const data: unknown = await response.json();
      if (!Array.isArray(data) || !data.every(isStudent)) throw new Error("Invalid data format");
      setStudents(data);
    } catch (e) {
      setLoadingError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadStudents();
  }, [loadStudents]);

  const visibleStudents = useMemo(
    () => {
      const query = search.trim().toLowerCase();
      return students.filter((student) => [
        student.name,
        student.email,
        student.phone,
        student.gender,
        student.city,
        student.hobbies.join(", ")
      ].some((value) => value.toLowerCase().includes(query)))
        .sort((a, b) => {
          const comparison = a[sortField].localeCompare(b[sortField]);
          return sortOrder === "asc" ? comparison : -comparison;
        });
    }, [sortField, sortOrder, students, search]);

  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortOrder((current) => current === "asc" ? "desc" : "asc");
      return;
    }

    setSortField(field);
    setSortOrder("asc");
  };

  return (
    <>
      <main>
        <h1>Student Dashboard</h1>
        <div>
          <section>
            <div>
              <div>
                <h2>ADD STUDENT</h2>
                <StudentForm onStudentAdded={loadStudents} />
              </div>
            </div>
          </section>
          <section>
            <div>
              <h2>STUDENT RECORDS {visibleStudents.length}</h2>
              <input type="search" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
              {loadingError && <div>
                {loadingError}{""}
                <button onClick={loadStudents}>Try Again</button>
              </div>}
              {loading && <div>Loading...</div>}
              {!loading && !loadingError && (
                <>
                  <StudentTable
                    students={visibleStudents}
                    startIndex={0}
                    sortField={sortField}
                    sortOrder={sortOrder}
                    onSort={handleSort}
                  />
                  <p>Showing {visibleStudents.length} of {students.length} students</p>
                </>
              )
              }
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

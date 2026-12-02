"use client";

import type { Student } from "@/lib/types";

type SortField = "name" | "email" | "gender" | "city";

type StudentTableProps = {
  students: Student[];
  startIndex: number;
  sortField: SortField;
  sortOrder: "asc" | "desc";
  onSort: (field: SortField) => void;
  onEdit?: (student: Student) => void;
  onDelete?: (id: string) => void;
}

export default function StudentTable({
  students,
  startIndex,
  sortField,
  sortOrder,
  onSort,
  onEdit,
  onDelete
}: StudentTableProps) {
  const showActions = onEdit !== undefined || onDelete !== undefined;

  function arrow(field: SortField) {
    if (sortField !== field) return "";
    return sortOrder === "asc" ? "🔼" : "🔽";
  }

  const headStyle = { cursor: "pointer", UserSelect: "none" } as const;

  return (
    <div>
      <div>
        <table>
          <thead>
            <tr>
              <th style={headStyle} onClick={() => onSort("name")}>
                Name {arrow("name")}
              </th>
              <th style={headStyle} onClick={() => onSort("email")}>
                Email {arrow("email")}
              </th>
              <th>
                Phone
              </th>
              <th style={headStyle} onClick={() => onSort("gender")}>
                Gender {arrow("gender")}
              </th>
              <th>
                Hobbies
              </th>
              <th style={headStyle} onClick={() => onSort("city")}>
                City {arrow("city")}
              </th>
              {showActions && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan={showActions ? 7 : 6} style={{ textAlign: "center" }}>
                  No students found.
                </td>
              </tr>
            ) : (
              students.map((student, index) => (
                <tr key={student.id}>
                  <td>{startIndex + index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.phone}</td>
                  <td>{student.gender}</td>
                  <td>{student.hobbies.join(", ")}</td>
                  <td>{student.city}</td>
                  {showActions && (
                    <td>
                      {onEdit && <button onClick={() => onEdit(student)}>Edit</button>}
                      {onDelete && <button onClick={() => onDelete(student.id)}>Delete</button>}
                    </td>
                  )}
                </tr>
              )))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
import { NextResponse } from "next/server";
import { readStudents, writeStudents } from "@/lib/db";

type RouteContext = {
  params: { id: string };
};

export async function DELETE(_request: Request, { params }: RouteContext) {
  const students = readStudents();
  const remainingStudents = students.filter(
    (student) => student.id !== params.id,
  );

  if (remainingStudents.length === students.length) {
    return NextResponse.json({ error: "Student not found." }, { status: 404 });
  }

  writeStudents(remainingStudents);
  return NextResponse.json({ message: "Student deleted successfully." });
}
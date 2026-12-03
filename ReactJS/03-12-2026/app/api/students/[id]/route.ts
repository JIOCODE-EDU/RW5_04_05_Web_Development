import {NextRequest, NextResponse} from "next/server";
import {readStudents, writeStudents} from "@/lib/db";

type RouteStudent = {
  params:{ id: string }
}

export async function DELETE(_req: Request, { params }: RouteStudent) {

  const students = readStudents();
  const remianingStudents = students.filter(student => student.id !== params.id);

  if (remianingStudents.length === students.length) {
    return NextResponse.json({ error: "Student not found" }, { status: 404 });
  }
  writeStudents(remianingStudents);
  return NextResponse.json({ message: "Student deleted" }, { status: 200 });
}


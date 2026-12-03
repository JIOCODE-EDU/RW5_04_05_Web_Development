import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {readStudents , writeStudents} from "@/lib/db";
import {isStudentInput} from "@/lib/types";
import {validateStudent} from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function GET() {

  return NextResponse.json(readStudents());
}

export async function POST(req: NextRequest) {

  let body: unknown;

  try {
    body = await req.json();
  }catch (error) {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const errors = validateStudent(body);

  if (Object.keys(errors).length > 0 || !isStudentInput(body)) {
    return NextResponse.json({ errors }, { status: 400 });
  } 

  const student = {...body, id: randomUUID() };
  writeStudents([...readStudents(), student]);

  return NextResponse.json(student, { status: 201 });

}


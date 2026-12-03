# Student Form App – Next.js + TypeScript

Topic: **Adding and viewing students with a validated form**

## Run the project
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Main files

| Lecture point | File |
|---|---|
| Student dashboard | `app/page.tsx` |
| Student form and submission | `components/StudentForm.tsx` |
| Student list table | `components/StudentTable.tsx` |
| Add student API | `app/api/students/route.ts` (POST) |
| Validation rules | `lib/validate.ts` |
| Student types | `lib/types.ts` |
| JSON file storage | `lib/db.ts` |

## Folder structure
```
app/
  layout.tsx           -> imports Bootstrap
  page.tsx             -> displays the student dashboard and add-student form
  api/students/route.ts -> GET all, POST new
components/
  StudentForm.tsx      -> validates and submits the form
lib/
  db.ts                -> read/write data/students.json
  types.ts             -> student and validation types
  validate.ts          -> validation rules (browser + server)
data/students.json     -> saved records
```

## Notes
- Data is stored in a JSON file so students can see it easily. For real projects use MongoDB/MySQL.
- Passwords are stored as plain text **only for learning**. Real apps must hash passwords (bcrypt).

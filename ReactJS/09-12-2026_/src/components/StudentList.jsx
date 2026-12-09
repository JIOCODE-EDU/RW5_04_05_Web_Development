import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteStudent } from "../Redux/studentSlice";
import { useState } from "react";

const StudentList = ({ onEdit }) => {

  const students = useSelector((state) => state.students);

  console.log('students' , students);
  

  const dispatch = useDispatch();

  const [search, setSearch] = useState("");

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLocaleLowerCase()),
  );

  return (
    <>
      <div>StudentList</div>
      <input
        type="search"
        id="search"
        className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
        placeholder="Search by name"
        required=""
        onChange={(e) => setSearch(e.target.value)}
        name="search"
        value={search}
      />

      <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
        <table className="w-full text-sm text-left rtl:text-right text-body">
          <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
            <tr>
              <th scope="col" className="px-6 py-3 font-medium">
                student name
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                student email
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                student course
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr className="bg-neutral-primary border-b border-default">
                <th>No Record Found.</th>
              </tr>
            )}
            {filtered.map((s, i) => (
              <tr
                key={s.id}
                className="bg-neutral-primary border-b border-default"
              >
                <th
                  scope="row"
                  className="px-6 py-4 font-medium text-heading whitespace-nowrap"
                >
                  {s.name}
                </th>
                <td className="px-6 py-4">{s.email}</td>
                <td className="px-6 py-4">{s.course}</td>
                <td className="px-6 py-4">
                  <button className="text-white bg-blue-900 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" onClick={() => onEdit(s)}>Edit</button>
                   <button className="text-white bg-blue-900 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" onClick={() => dispatch(deleteStudent(s.id))}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default StudentList;

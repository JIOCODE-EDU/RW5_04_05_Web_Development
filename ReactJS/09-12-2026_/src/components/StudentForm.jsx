import React from "react";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addStudent, updateStudent } from "../Redux/studentSlice";

const empty = { name: "", email: "", course: "" };

const StudentForm = ({ editData, clearData }) => {
  const dispatch = useDispatch();

  const [form, setForm] = useState(empty);

  useEffect(() => {
    if (editData) setForm(editData);
  }, [editData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.course) {
      alert("All Field are required");
      return;
    }
    if (editData) {
      dispatch(updateStudent(form));
    } else {
      dispatch(addStudent(form));
    }
    setForm(empty);
  };
  return (
    <>
    <div className="h-screen flex items-center">
      <form onSubmit={handleSubmit} className="max-w-sm mx-auto bg-gray-400 p-4 w-96">
        <div className="mb-4 text-center font-black text-2xl text-gray-700">
          StudentForm
        </div>
        <div className="mb-5">
          <label
            htmlFor="name"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Your Name
          </label>
          <input
            type="text"
            id="name"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder="name@flowbite.com"
            required=""
            onChange={handleChange}
            name="name"
            value={form.name}
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="email"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Your email
          </label>
          <input
            type="email"
            id="email"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder="name@flowbite.com"
            required=""
            onChange={handleChange}
            name="email"
            value={form.email}
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="course"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Your Course
          </label>
          <input
            type="text"
            id="course"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder="name@flowbite.com"
            required=""
            onChange={handleChange}
            name="course"
            value={form.course}
          />
        </div>
        <button
          type="submit"
          className="text-white bg-blue-900 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        >
          Submit
        </button>
      </form>
    </div>
    </>
  );
};

export default StudentForm;

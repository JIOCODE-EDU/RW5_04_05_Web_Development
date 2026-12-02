"use client";

import { useState, useEffect, type ChangeEvent, type SubmitEvent, FormEvent } from "react";
import { StudentInput, ValidationErrors } from "@/lib/types";
import { validateStudent } from "@/lib/validate";
import { error } from "console";

const CITIES = ["Surat", "Ahmedabad", "Vadodara", "Rajkot", "Mumbai", "Delhi"];

const HOBBIES = ["Codeing", "Cricket", "Reading", "Music", "Travelling"]

const emptyForm: StudentInput = {
  name: "",
  email: "",
  password: "",
  phone: "",
  gender: "",
  hobbies: [],
  city: ""
}

type StudentFormProps = {
  onStudentAdded?: () => Promise<void>;
}

export default function StudentForm({ onStudentAdded }: StudentFormProps) {

  const [formData, setFormData] = useState<StudentInput>(emptyForm)

  const [error, setError] = useState<ValidationErrors>({})

  const [saving, setSaving] = useState(false)

  const [message, setMessage] = useState("")

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target
    setFormData({ ...formData, [name]: value })
  }

  function handleHobbyChange(event: ChangeEvent<HTMLInputElement>) {
    const { value, checked } = event.target
    if (checked) {
      setFormData({ ...formData, hobbies: [...formData.hobbies, value] })
    } else {
      setFormData({ ...formData, hobbies: formData.hobbies.filter((h) => h !== value) })
    }
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    setMessage("")

    const validationError = validateStudent(formData)
    setError(validationError)

    if (Object.keys(validationError).length > 0) return;

    setSaving(true);

    try {
      const response = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      })

      const result = await response.json()

      if (!response.ok) {
        setError(result.error ?? {})
        return;
      }

      setFormData(emptyForm)
      setError({})
      setMessage("Student added successfully.")

      await onStudentAdded?.()

    } catch (error) {
      setMessage("Student not added pLease try later.")
    } finally {
      setSaving(false)
    }
  }

  function inputClass(field: keyof ValidationErrors) {
    return `form-control $(errors[field] ? 'is-invalid' : '')`
  }

  return(
  <form onSubmit={handleSubmit} className="card card-body" noValidate>
    <div>
      <label htmlFor="name">Name</label>
      <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className={inputClass("name")} />
      {error.name && <div className="invalid-feedback">{error.name}</div>}
    </div>
    <div>
      <label htmlFor="email">Email</label>
      <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className={inputClass("email")} /> 
    </div>
    <div>
      <label htmlFor="password">Password</label>
      <input type="password" name="password" id="password" value={formData.password} onChange={handleChange} className={inputClass("password")} />
      {error.password && <div className="invalid-feedback">{error.password}</div>}
    </div>
    <div>
      <label htmlFor="phone">Phone</label>
      <input type="text" name="phone" id="phone" value={formData.phone} onChange={handleChange} className={inputClass("phone")} />
      {error.phone && <div className="invalid-feedback">{error.phone}</div>}
    </div>
    <div>
      <label>Gender</label>
      {["Male", "Female", "Other"].map((gender) => (
        <div key={gender}>
          <input type="radio" name="gender" value={gender} checked={formData.gender === gender} onChange={handleChange} />
          <label>{gender}</label>
        </div>
      ))}
      {error.gender && <div className="invalid-feedback">{error.gender}</div>}
    </div>
    <div>
      <label>Hobbies</label>
      {HOBBIES.map((hobby) => (
        <div key={hobby}>
          <input type="checkbox" name="hobbies" value={hobby} checked={formData.hobbies.includes(hobby)} onChange={handleHobbyChange} />
          <label>{hobby}</label>
        </div>
      ))}
      {error.hobbies && <div className="invalid-feedback">{error.hobbies}</div>}
    </div>
    <div>
      <label htmlFor="city">City</label>
      <select name="city" id="city" value={formData.city} onChange={handleChange} className={inputClass("city")}>
        <option value="">Select City</option>
        {CITIES.map((city) => (
          <option key={city} value={city}>{city}</option>
        ))}
      </select>
      {error.city && <div className="invalid-feedback">{error.city}</div>}
    </div>
    <div>
      <button type="submit" disabled={saving}>{saving ? "Saving..." : "Add Student"}</button>
    </div>
    {message && <div className="alert alert-info">{message}</div>}
  </form>
)
}



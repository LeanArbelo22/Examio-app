"use client";

import { useEffect, useState } from "react";
import React from "react"; // Importar React si se usa JSX

export interface Field {
  name: string;
  label: string;
  type?: "text" | "email" | "number" | "select";
  options?: { value: string; label: string }[]; // si el campo es un select
  disabled?: boolean;
}

interface AdminFormProps {
  title: string;
  fields: Field[];
  onSubmit: (data: Record<string, any>) => void;
  submitLabel?: string;
  initialData?: Record<string, any> | null;
  onFieldChange?: (name: string, value: string) => void;
}

export function AdminForm({
  title,
  fields,
  onSubmit,
  submitLabel = "Guardar",
  initialData = null,
  onFieldChange
}: AdminFormProps) {
  const [formData, setFormData] = useState<Record<string, any>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));

    if (onFieldChange) {
      onFieldChange(name, value);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);

    // borra los datos de los campos
    setFormData({});
  };

  useEffect(() => {
    setFormData(initialData || {});
  }, [initialData]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">{title}</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map((field) => (
          <div key={field.name}>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
              htmlFor={field.name}
            >
              {field.label}
            </label>
            {field.type === "select" ? (
              <select
                id={field.name}
                name={field.name}
                onChange={handleChange}
                value={formData[field.name] || ""} // valor al estado
                className="form-select w-full rounded-md border border-gray-300 px-3 py-1 text-gray-900 shadow-sm transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                disabled={field.disabled}
              >
                <option value="">Seleccionar carrera</option>
                {field.options?.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={field.name}
                name={field.name}
                type={field.type || "text"}
                onChange={handleChange}
                value={formData[field.name] || ""}
                className="form-input w-full rounded-md border border-gray-300 px-3 py-1 text-gray-900 shadow-sm transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                disabled={field.disabled}
              />
            )}
          </div>
        ))}

        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition"
        >
          {submitLabel}
        </button>
      </form>
    </div>
  );
}

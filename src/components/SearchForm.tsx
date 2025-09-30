"use client";
import { useState } from "react";
import { TextInput } from "./TextInput";
import DateInput from "@/components/DateInput";
import Dropdown from "./Dropdown";
import { DropdownOption } from "@/types";
import { FieldConfig } from "@/types";

type SearchFormProps = {
  fields: FieldConfig[];
  genre: { label: string; list: DropdownOption[] };
  dateRange: {
    label: string;
    startPlaceholder: string;
    endPlaceholder: string;
  };
  searchButton: string;
  resetButton: string;
  onSearchAction: (data: any) => void;
};

export const SearchForm = ({
  fields,
  genre,
  dateRange,
  searchButton,
  resetButton,
  onSearchAction,
}: SearchFormProps) => {
  const [form, setForm] = useState<Record<string, string>>(
    fields.reduce((acc, f) => ({ ...acc, [f.name]: "" }), {
      dateFrom: "",
      dateTo: "",
      genre: "",
    }),
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const setGenre: React.Dispatch<React.SetStateAction<string>> = (value) => {
    setForm((prev) => ({
      ...prev,
      genre: typeof value === "function" ? value(prev.genre) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchAction(form);
  };

  return (
    <form onSubmit={handleSubmit} className=" p-6 rounded-xl space-y-4">
      {fields.map((field) => (
        <TextInput
          key={field.name}
          name={field.name}
          placeholder={field.placeholder}
          value={form[field.name]}
          onChange={handleChange}
        />
      ))}

      <div>
        <h3 className="font-semibold dark:text-white mb-2">
          {dateRange.label}
        </h3>
        <div className="flex gap-4 flex-col justify-start md:flex-row">
          <div className="flex flex-col">
            <label className="dark:text-gray-300 text-gray-600 mb-1">
              {dateRange.startPlaceholder}
            </label>
            <DateInput />
          </div>
          <div className="flex flex-col">
            <label className="dark:text-gray-300 text-gray-600 mb-1">
              {dateRange.endPlaceholder}
            </label>
            <DateInput />
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold dark:text-white mb-2">{genre.label}</h3>
        <Dropdown
          selected={form.genre}
          setSelected={setGenre}
          options={genre.list}
          placeholder="Select Genre"
          style="w-full md:w-30"
        />
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <button
          type="button"
          className="p-4 py-2 rounded-md bg-gray-500 text-white hover:bg-gray-600"
        >
          {resetButton}
        </button>
        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
        >
          {searchButton}
        </button>
      </div>
    </form>
  );
};

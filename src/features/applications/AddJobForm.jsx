import { useState } from "react";
import Button from "../../components/ui/Button";
import { statuses, statusOrder } from "../../lib/status";

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-900 placeholder:text-gray-400 focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 dark:[color-scheme:dark]";

// The panel that drops down under the nav. It is used twice:
//   - "Add Job": no `job` is passed, so the fields start empty.
//   - "Edit": the application to change is passed as `job`, so the fields start filled in.
export default function AddJobForm({ job, onSave, onCancel }) {
  const editing = Boolean(job);
  const [values, setValues] = useState({
    title: job?.title ?? "",
    company: job?.company ?? "",
    salaryMin: job?.salaryMin != null ? String(job.salaryMin) : "",
    salaryMax: job?.salaryMax != null ? String(job.salaryMax) : "",
    status: job?.status ?? "applied",
  });
  const [error, setError] = useState("");

  function update(field) {
    return (event) => {
      setValues({ ...values, [field]: event.target.value });
      setError(""); // clear the error as soon as the user edits anything
    };
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page

    const salaryMin = values.salaryMin ? Number(values.salaryMin) : undefined;
    const salaryMax = values.salaryMax ? Number(values.salaryMax) : undefined;

    if (salaryMin != null && salaryMax != null && salaryMin > salaryMax) {
      setError("Salary from can't be higher than salary to.");
      return;
    }

    onSave({
      id: job?.id ?? String(Date.now()),
      title: values.title.trim(),
      company: values.company.trim(),
      status: values.status,
      appliedAt: job?.appliedAt ?? new Date(), // keep the original date when editing
      salaryMin,
      salaryMax,
    });
  }

  return (
    <div id="add-job-form" className="border-t dark:border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
      <form
        onSubmit={handleSubmit}
        onKeyDown={(event) => event.key === "Escape" && onCancel()}
        className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 py-4 sm:gap-4 sm:px-6 lg:grid-cols-12 lg:items-end lg:py-5"
      >
        {editing && <p className="col-span-2 font-medium lg:col-span-12">Edit application</p>}

        <label className="col-span-2 grid gap-1.5 text-sm text-gray-600 dark:text-gray-400 sm:col-span-1 lg:col-span-3">
          Job title
          <input className={inputClass} required autoFocus value={values.title} onChange={update("title")} placeholder="Staff Engineer" />
        </label>

        <label className="col-span-2 grid gap-1.5 text-sm text-gray-600 dark:text-gray-400 sm:col-span-1 lg:col-span-2">
          Company
          <input className={inputClass} required value={values.company} onChange={update("company")} placeholder="Monzo" />
        </label>

        <label className="col-span-2 grid gap-1.5 text-sm text-gray-600 dark:text-gray-400 sm:col-span-1 lg:col-span-2">
          Salary from (£)
          <input
            className={inputClass}
            type="number"
            inputMode="numeric"
            min="0"
            step="1000"
            value={values.salaryMin}
            onChange={update("salaryMin")}
            placeholder="60000"
          />
        </label>

        <label className="col-span-2 grid gap-1.5 text-sm text-gray-600 dark:text-gray-400 sm:col-span-1 lg:col-span-2">
          Salary to (£)
          <input
            className={inputClass}
            type="number"
            inputMode="numeric"
            min="0"
            step="1000"
            value={values.salaryMax}
            onChange={update("salaryMax")}
            placeholder="75000"
          />
        </label>

        {editing && (
          <label className="col-span-2 grid gap-1.5 text-sm text-gray-600 dark:text-gray-400 lg:col-span-3">
            Status
            <select className={inputClass} value={values.status} onChange={update("status")}>
              {statusOrder.map((key) => (
                <option key={key} value={key}>
                  {statuses[key].label}
                </option>
              ))}
            </select>
          </label>
        )}

        <div className={`col-span-2 flex items-center gap-2 ${editing ? "lg:col-span-12" : "lg:col-span-3"}`}>
          <Button type="submit" className="whitespace-nowrap">
            {editing ? "Save changes" : "Save job"}
          </Button>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl px-4 py-2.5 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Cancel
          </button>
        </div>

        {error && (
          <p role="alert" className="col-span-2 text-sm text-red-600 dark:text-red-400 lg:col-span-12">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}
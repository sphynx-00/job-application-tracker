import { Pencil, Trash2 } from "lucide-react";

const quiet =
  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

// The Edit and Delete buttons under one application.
// Delete asks "are you sure?" in the same place, so nothing is removed by one stray click.
export default function ApplicationActions({ title, confirming, onEdit, onAskDelete, onCancelDelete, onConfirmDelete }) {
  if (confirming) {
    return (
      <div
        role="group"
        aria-label={`Delete ${title}?`}
        onKeyDown={(event) => event.key === "Escape" && onCancelDelete()}
        className="mt-3 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-3 dark:border-gray-800"
      >
        <span className="w-full text-sm text-gray-700 dark:text-gray-300 @min-[22rem]:mr-1 @min-[22rem]:w-auto">Delete this application?</span>
        <button
          type="button"
          onClick={onConfirmDelete}
          className={`${quiet} bg-red-600 font-medium text-white hover:bg-red-700 focus-visible:outline-red-600`}
        >
          Delete
        </button>
        <button
          type="button"
          autoFocus
          onClick={onCancelDelete}
          className={`${quiet} text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800`}
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <div className="mt-3 flex items-center gap-1 border-t border-gray-100 pt-3 dark:border-gray-800">
      <button
        type="button"
        onClick={onEdit}
        aria-label={`Edit ${title}`}
        className={`${quiet} text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800`}
      >
        <Pencil className="size-4" aria-hidden="true" />
        Edit
      </button>
      <button
        type="button"
        onClick={onAskDelete}
        aria-label={`Delete ${title}`}
        className={`${quiet} text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10`}
      >
        <Trash2 className="size-4" aria-hidden="true" />
        Delete
      </button>
    </div>
  );
}
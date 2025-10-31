export type FieldErrors<T extends string = string> = Partial<Record<T, string>>;

export const LIMITS = {
  titleMax: 150,
  authorMax: 100,
  descMax: 255,
  addCopiesMin: 1,
  addCopiesMax: 20,
};

const nonEmpty = (s?: string) => !!String(s ?? "").trim();

export type BookFormKeys = "title" | "author" | "category" | "description";
export function validateBookFields(input: {
  title?: string;
  author?: string;
  category?: number | string | null;
  description?: string;
}): FieldErrors<BookFormKeys> {
  const errors: FieldErrors<BookFormKeys> = {};

  if (!nonEmpty(input.title)) errors.title = "Title is required";
  else if (String(input.title).length > LIMITS.titleMax)
    errors.title = `Title must be ≤ ${LIMITS.titleMax} characters`;

  if (!nonEmpty(input.author)) errors.author = "Author is required";
  else if (String(input.author).length > LIMITS.authorMax)
    errors.author = `Author must be ≤ ${LIMITS.authorMax} characters`;

  if (input.category === null || input.category === undefined || String(input.category) === "" || Number.isNaN(Number(input.category)))
    errors.category = "Category is required";

  if (String(input.description ?? "").length > LIMITS.descMax)
    errors.description = `Description must be ≤ ${LIMITS.descMax} characters`;

  return errors;
}

export type AddCopiesKeys = "count";
export function validateAddCopies(count: number | string): FieldErrors<AddCopiesKeys> {
  const errors: FieldErrors<AddCopiesKeys> = {};
  const n = Number(count);
  if (!Number.isInteger(n))
    errors.count = "No. of copies must be a whole number";
  else if (n < LIMITS.addCopiesMin || n > LIMITS.addCopiesMax)
    errors.count = `No. of copies to be added should be between ${LIMITS.addCopiesMin} to ${LIMITS.addCopiesMax}`;
  return errors;
}

export type DeleteCopiesKeys = "ids";
export function validateDeleteCopies(
  selectedIds: string[],
  allCopiesById: Record<string, { isAvailable: boolean }>
): FieldErrors<DeleteCopiesKeys> {
  const errors: FieldErrors<DeleteCopiesKeys> = {};
  if (!selectedIds.length) {
    errors.ids = "Select at least one copy";
    return errors;
  }
  const unavailable = selectedIds.filter(id => !allCopiesById[id]?.isAvailable);
  if (unavailable.length) {
    errors.ids = "Can’t delete unavailable copies";
  }
  return errors;
}

export const hasErrors = (e: FieldErrors<any>) => Object.keys(e).length > 0;

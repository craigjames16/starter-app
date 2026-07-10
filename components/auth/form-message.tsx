import { cn } from "@/lib/utils";

export function FormMessage({
  error,
  success,
  className,
}: {
  error?: string;
  success?: string;
  className?: string;
}) {
  if (!error && !success) return null;

  return (
    <div
      className={cn(
        "rounded-md border px-3 py-2 text-sm",
        error
          ? "border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
          : "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-200",
        className,
      )}
      role="alert"
    >
      {error ?? success}
    </div>
  );
}

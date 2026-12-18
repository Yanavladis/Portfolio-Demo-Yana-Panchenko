/**
 * Плашка «режим превʼю» з кнопкою «Вийти з превʼю».
 * Показується лише на сторінках превʼю, щоб не сплутати їх зі сторінками для відвідувачів.
 * `exitTo`: адреса звичайної версії цієї сторінки, на яку ведемо після виходу.
 */
export function PreviewBanner({
  exitTo,
  isDraft = false,
}: {
  exitTo: string;
  isDraft?: boolean;
}) {
  return (
    <aside
      role="status"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-about flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-control bg-ink px-4 py-3 text-caption text-surface"
    >
      <p>
        <strong>Режим превʼю.</strong>{" "}
        {isDraft
          ? "Це чернетка: відвідувачі її не бачать."
          : "Ви бачите свіжі правки до нового деплою. Відвідувачі їх ще не бачать."}
      </p>
      <form method="get" action="/api/preview/exit">
        <input type="hidden" name="to" value={exitTo} />
        <button
          type="submit"
          className="rounded-control bg-surface px-4 py-2 font-bold text-ink focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-surface"
        >
          Вийти з превʼю
        </button>
      </form>
    </aside>
  );
}

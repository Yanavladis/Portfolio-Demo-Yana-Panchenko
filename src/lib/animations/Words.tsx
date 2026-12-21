import { Fragment } from "react";

/**
 * Розбиває текст заголовка на слова для анімації першого екрана.
 * Кожне слово лежить у «масці» (`word-mask`, обрізає все, що вилізло за рядок),
 * а саме слово (`data-word`) піднімається з-під неї: це робить `useFirstScreen`.
 *
 * Градієнтні заголовки: градієнт задаємо кожному слову окремо (`gradient` — класи
 * Tailwind), бо рух дочірнього елемента всередині тексту з `bg-clip-text` ламає
 * малювання. Розтягнення градієнта на весь рядок вирахувано з позиції слова.
 *
 * Не використовуємо SplitText: React сам змінює текст при перемиканні мови.
 */
export function Words({
  text,
  gradient,
}: {
  text: string;
  /** Класи градієнта для кожного слова; без них слова мають колір заголовка. */
  gradient?: string;
}) {
  const words = text.split(" ").filter(Boolean);
  // Частка рядка, яку займає слово (за кількістю літер із пробілами між словами).
  const total = words.join(" ").length;
  const parts = words.map((word, i) => {
    const letters = words.slice(0, i).reduce((sum, w) => sum + w.length + 1, 0);
    const start = letters / total;
    const share = word.length / total;
    return {
      word,
      backgroundSize: `${100 / share}% 100%`,
      backgroundPosition: `${share < 1 ? (start / (1 - share)) * 100 : 0}% 0`,
    };
  });
  return (
    <>
      {parts.map(({ word, backgroundSize, backgroundPosition }, i) => (
        <Fragment key={i}>
          {i > 0 ? " " : null}
          <span className="word-mask">
            <span
              data-word=""
              className={gradient ? `word ${gradient}` : "word"}
              style={
                gradient ? { backgroundSize, backgroundPosition } : undefined
              }
            >
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </>
  );
}

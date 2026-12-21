import { Fragment } from "react";

/**
 * Розбиває текст заголовка на слова для анімації першого екрана.
 * Кожне слово (`data-word`) плавно проявляється й опускається зверху: це робить
 * `useFirstScreen`. Обгортка `word-mask` лише рахує ширину слова.
 *
 * Градієнтні заголовки: градієнт задаємо кожному слову окремо (`gradient` — класи
 * Tailwind), бо рух дочірнього елемента всередині тексту з `bg-clip-text` ламає
 * малювання. Розтягнення градієнта на весь рядок вирахувано з позиції слова.
 *
 * Не використовуємо SplitText: React сам змінює текст при перемиканні мови.
 */
const GRADIENT =
  "bg-linear-to-r from-accent via-ink to-accent bg-repeat-x bg-clip-text text-transparent";

export function Words({
  text,
  gradient,
}: {
  text: string;
  /** Фіолетовий градієнт на кожному слові; без нього слова мають колір заголовка. */
  gradient?: boolean;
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
      // Плитка градієнта вдвічі ширша за рядок (світлий → темний → світлий), тому
      // її можна безшовно зсувати: це робить `useGradientFlow` через `--flow`.
      backgroundSize: `${200 / share}% 100%`,
      backgroundPosition: `calc(${(start / (2 - share)) * 100}% - var(--flow, 0px)) 0`,
    };
  });
  const content = parts.map(
    ({ word, backgroundSize, backgroundPosition }, i) => (
      <Fragment key={i}>
        {i > 0 ? " " : null}
        <span className="word-mask">
          <span
            data-word=""
            className={gradient ? `word ${GRADIENT}` : "word"}
            style={
              gradient ? { backgroundSize, backgroundPosition } : undefined
            }
          >
            {word}
          </span>
        </span>
      </Fragment>
    ),
  );
  return gradient ? <span data-flow-line="">{content}</span> : <>{content}</>;
}

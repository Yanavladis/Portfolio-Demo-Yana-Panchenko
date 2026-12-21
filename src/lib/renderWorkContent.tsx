import Markdoc, { type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import type { ReactNode } from "react";
import { getPreviewSource } from "./preview";
import { getImage, getPreviewEntry, reader, type WorkImage } from "./work";

/** Збирає адреси всіх картинок тексту, щоб знати їхні справжні розміри до рендеру. */
function collectImages(node: Node, found: Set<string>) {
  if (node.type === "image" && typeof node.attributes.src === "string") {
    found.add(node.attributes.src);
  }
  for (const child of node.children) collectImages(child, found);
}

/** Теги Markdoc, які рендеряться нашими компонентами: так текст кейсу вдягнений у токени дизайн-системи. */
const config = {
  nodes: {
    document: { ...Markdoc.nodes.document, render: "Content" },
    paragraph: { ...Markdoc.nodes.paragraph, render: "Paragraph" },
    heading: {
      ...Markdoc.nodes.heading,
      transform(node: Node, cfg: Parameters<Node["transformChildren"]>[0]) {
        return new Markdoc.Tag(
          "Heading",
          { level: node.attributes.level },
          node.transformChildren(cfg),
        );
      },
    },
    list: {
      ...Markdoc.nodes.list,
      transform(node: Node, cfg: Parameters<Node["transformChildren"]>[0]) {
        return new Markdoc.Tag(
          "List",
          { ordered: node.attributes.ordered },
          node.transformChildren(cfg),
        );
      },
    },
    item: { ...Markdoc.nodes.item, render: "Item" },
    link: { ...Markdoc.nodes.link, render: "Anchor" },
    image: { ...Markdoc.nodes.image, render: "WorkImage" },
  },
};

/** Текст кейсу: абзаци й картинки в тому порядку, як в адмінці. Для чернетки нічого не показує. */
export async function WorkContent({ slug }: { slug: string }) {
  "use cache";
  const entry = await reader.collections.work.read(slug);
  if (!entry || entry.draft) return null;
  return renderEntry(entry);
}

/**
 * Текст кейсу для превʼю: читає запис прямо з GitHub (або з теки проєкту локально),
 * тож чернетки й нові правки видно без нового деплою. Не кешується.
 */
export async function PreviewWorkContent({ slug }: { slug: string }) {
  const source = await getPreviewSource();
  if (!source) return null;
  const entry = await getPreviewEntry(slug, source);
  if (!entry) return null;
  return renderEntry(entry);
}

/** Запис кейсу, з якого беремо текст (його віддає будь-який читач Keystatic). */
type ContentEntry = { content: () => Promise<{ node: Node }> };

async function renderEntry(entry: ContentEntry) {
  const { node } = await entry.content();
  const srcs = new Set<string>();
  collectImages(node, srcs);
  const sizes = new Map<string, WorkImage>();
  await Promise.all(
    [...srcs].map(async (src) => sizes.set(src, await getImage(src))),
  );

  const components = {
    Content: ({ children }: { children?: ReactNode }) => (
      <div className="flex flex-col gap-4">{children}</div>
    ),
    Paragraph: ({ children }: { children?: ReactNode }) => (
      <p data-reveal="fade" className="text-body">
        {children}
      </p>
    ),
    Heading: ({ level, children }: { level: number; children?: ReactNode }) =>
      level === 2 ? (
        <h2
          data-reveal="line fade"
          className="rule-b pb-3 pt-4 text-lead font-bold"
        >
          {children}
        </h2>
      ) : (
        <h3 data-reveal="fade" className="pt-2 text-lead font-bold">
          {children}
        </h3>
      ),
    List: ({
      ordered,
      children,
    }: {
      ordered?: boolean;
      children?: ReactNode;
    }) =>
      ordered ? (
        <ol
          data-reveal="fade"
          className="flex list-decimal flex-col gap-2 pl-6 text-body"
        >
          {children}
        </ol>
      ) : (
        <ul
          data-reveal="fade"
          className="flex list-disc flex-col gap-2 pl-6 text-body"
        >
          {children}
        </ul>
      ),
    Item: ({ children }: { children?: ReactNode }) => <li>{children}</li>,
    Anchor: ({ href, children }: { href: string; children?: ReactNode }) =>
      href.startsWith("/") ? (
        <Link href={href} className="font-bold underline">
          {children}
        </Link>
      ) : (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold underline"
        >
          {children}
        </a>
      ),
    WorkImage: ({ src, alt }: { src: string; alt?: string }) => {
      const size = sizes.get(src) ?? { src, width: 1440, height: 810 };
      return (
        <span className="my-2 block">
          <Image
            src={size.src}
            width={size.width}
            height={size.height}
            alt={alt ?? ""}
            data-reveal="photo"
            sizes="(min-width: 1280px) 1430px, 100vw"
            className="h-auto w-full rounded-control"
          />
        </span>
      );
    },
  };

  const tree = Markdoc.transform(node, config) as RenderableTreeNode;
  return <>{Markdoc.renderers.react(tree, React, { components })}</>;
}

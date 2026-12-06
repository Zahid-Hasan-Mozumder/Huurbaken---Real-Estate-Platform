"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { getFaqContent } from "@/lib/content/faq";
import type { FaqCategoryId } from "@/lib/content/faq.nl";
import { getSiteChrome } from "@/lib/i18n/chrome";
import { useDocumentTitle, useLanguage } from "@/lib/i18n/LanguageProvider";
import { SITE_CONTACT, SITE_ROUTES } from "@/lib/site";

export function FaqCenter() {
  const { locale } = useLanguage();
  const content = getFaqContent(locale);
  const chrome = getSiteChrome(locale);

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<FaqCategoryId>("all");
  const [openId, setOpenId] = useState<string | null>(content.items[0]?.id ?? null);

  useDocumentTitle(`${content.meta.title} | Huurbaken`);

  const normalizedQuery = query.trim().toLowerCase();

  const categoryCounts = useMemo(() => {
    const counts: Record<FaqCategoryId, number> = {
      all: 0,
      process: 0,
      tenants: 0,
      valuation: 0,
      legal: 0,
      properties: 0,
    };

    for (const item of content.items) {
      const matchesQuery =
        !normalizedQuery ||
        item.question.toLowerCase().includes(normalizedQuery) ||
        item.answer.toLowerCase().includes(normalizedQuery);
      if (matchesQuery) {
        counts.all += 1;
        counts[item.category] += 1;
      }
    }
    return counts;
  }, [content.items, normalizedQuery]);

  const filteredItems = useMemo(() => {
    return content.items.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;
      const matchesQuery =
        !normalizedQuery ||
        item.question.toLowerCase().includes(normalizedQuery) ||
        item.answer.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [content.items, activeCategory, normalizedQuery]);

  const groupedResults = useMemo(() => {
    const nonAllCategories = content.categories.filter((c) => c.id !== "all");
    return nonAllCategories
      .map((category) => ({
        category,
        items: filteredItems.filter((item) => item.category === category.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [content.categories, filteredItems]);

  const handleReset = () => {
    setQuery("");
    setActiveCategory("all");
  };

  return (
    <>
      {/* Bikroy-inspired Searchable Hero Header */}
      <section className="bg-forest-900 text-canvas">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-22">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-canvas/65"
          >
            <Link href={SITE_ROUTES.home} className="transition-colors hover:text-canvas">
              {chrome.breadcrumbHome}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-gold-400">{content.hero.breadcrumb}</span>
          </nav>

          <p className="text-xs font-semibold tracking-[0.16em] text-gold-400 uppercase">
            {content.hero.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-canvas sm:text-4xl lg:text-5xl">
            {content.hero.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-canvas/80 sm:text-lg">
            {content.hero.description}
          </p>

          {/* Search Input (State preserved seamlessly across NL/EN toggles) */}
          <div className="mt-8 max-w-2xl">
            <label htmlFor="faq-search" className="sr-only">
              {content.ui.searchLabel}
            </label>
            <div className="relative flex items-center">
              <svg
                className="pointer-events-none absolute left-4 h-5 w-5 text-ink-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                id="faq-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={content.hero.searchPlaceholder}
                className="w-full rounded-xl border border-canvas/15 bg-surface py-4 pl-12 pr-24 text-sm text-ink-900 placeholder:text-ink-500 shadow-lg focus:border-gold-500 focus:outline-none sm:text-base"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={content.hero.clearSearchLabel}
                  className="absolute right-3 cursor-pointer rounded-lg bg-sand-100 px-3 py-1.5 text-xs font-semibold text-forest-900 transition-colors hover:bg-forest-50"
                >
                  {content.ui.clearButton}
                </button>
              )}
            </div>
            {normalizedQuery && (
              <p className="mt-2.5 text-xs text-canvas/75">
                {filteredItems.length}{" "}
                {filteredItems.length === 1 ? content.ui.resultSingular : content.ui.resultPlural}{" "}
                {content.ui.resultFor}{" "}
                <span className="font-semibold text-gold-400">&ldquo;{query.trim()}&rdquo;</span>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Main Categorized FAQ Content */}
      <section className="bg-canvas py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:items-start">
          {/* Left Category Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="rounded-2xl border border-border bg-surface p-5 shadow-(--shadow-card)">
              <h2 className="px-2 font-display text-xs font-semibold tracking-[0.14em] text-ink-500 uppercase">
                {content.ui.topicsHeading}
              </h2>
              <nav aria-label={content.ui.categoriesAriaLabel} className="mt-3 flex flex-col gap-1">
                {content.categories.map((category) => {
                  const isSelected = activeCategory === category.id;
                  const count = categoryCounts[category.id];
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setActiveCategory(category.id)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-3 text-left text-sm transition-colors ${
                        isSelected
                          ? "bg-forest-900 font-semibold text-canvas"
                          : "font-medium text-ink-600 hover:bg-canvas hover:text-forest-900"
                      }`}
                    >
                      <span>{category.label}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                          isSelected
                            ? "bg-canvas/15 text-gold-400"
                            : "bg-forest-50 text-forest-700"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Direct Support Escalation Card (Desktop Sidebar) */}
            <div className="mt-6 hidden rounded-2xl border border-border bg-sand-100 p-6 lg:block">
              <p className="text-xs font-semibold tracking-[0.14em] text-gold-600 uppercase">
                {content.supportCard.eyebrow}
              </p>
              <h3 className="mt-2 font-display text-lg font-bold text-ink-900">
                {content.supportCard.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                {content.supportCard.description}
              </p>

              <div className="mt-5 flex flex-col gap-2 text-sm font-semibold text-forest-900">
                <a href={SITE_CONTACT.phoneHref} className="hover:text-gold-600">
                  {SITE_CONTACT.phoneDisplay}
                </a>
                <a href={SITE_CONTACT.emailHref} className="hover:text-gold-600">
                  {SITE_CONTACT.email}
                </a>
              </div>

              <Link
                href={SITE_ROUTES.contact}
                className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-forest-900 px-4 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-forest-950"
              >
                {content.supportCard.ctaPrimary}
              </Link>
            </div>
          </aside>

          {/* Right Accordion Groups */}
          <div className="flex flex-col gap-10 lg:col-span-8">
            {groupedResults.length === 0 ? (
              <div className="rounded-2xl border border-border bg-surface p-10 text-center shadow-(--shadow-card)">
                <p className="font-display text-lg font-bold text-ink-900">
                  {content.emptyState.title}
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-600">
                  {content.emptyState.description}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer rounded-lg bg-forest-900 px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-forest-950"
                  >
                    {content.emptyState.resetLabel}
                  </button>
                  <Link
                    href={SITE_ROUTES.contact}
                    className="rounded-lg border border-border bg-canvas px-5 py-2.5 text-sm font-semibold text-forest-900 transition-colors hover:border-forest-900"
                  >
                    {content.ui.getInTouch}
                  </Link>
                </div>
              </div>
            ) : (
              groupedResults.map(({ category, items }) => (
                <div key={category.id}>
                  <div className="mb-4">
                    <h2 className="font-display text-xl font-bold text-forest-900 sm:text-2xl">
                      {category.label}
                    </h2>
                    <p className="mt-1 text-sm text-ink-600">{category.description}</p>
                  </div>

                  <div className="divide-y divide-border rounded-2xl border border-border bg-surface shadow-(--shadow-card)">
                    {items.map((item) => {
                      const isOpen = openId === item.id;
                      return (
                        <div key={item.id} className="px-6 py-5">
                          <button
                            type="button"
                            onClick={() => setOpenId(isOpen ? null : item.id)}
                            aria-expanded={isOpen}
                            aria-controls={`faq-answer-${item.id}`}
                            id={`faq-q-${item.id}`}
                            className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                          >
                            <span className="font-display text-base font-semibold text-ink-900">
                              {item.question}
                            </span>
                            <span
                              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                isOpen
                                  ? "border-forest-900 bg-forest-900 text-canvas"
                                  : "border-border bg-canvas text-forest-900"
                              }`}
                              aria-hidden="true"
                            >
                              <svg
                                className={`h-4 w-4 transition-transform duration-200 ${
                                  isOpen ? "rotate-180" : ""
                                }`}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="m6 9 6 6 6-6" />
                              </svg>
                            </span>
                          </button>

                          {isOpen && (
                            <div
                              id={`faq-answer-${item.id}`}
                              role="region"
                              aria-labelledby={`faq-q-${item.id}`}
                              className="mt-3 pr-8 text-sm leading-relaxed text-ink-600 sm:text-base"
                            >
                              {item.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            )}

            {/* Mobile Support Escalation Card */}
            <div className="rounded-2xl border border-border bg-sand-100 p-6 lg:hidden">
              <p className="text-xs font-semibold tracking-[0.14em] text-gold-600 uppercase">
                {content.supportCard.eyebrow}
              </p>
              <h3 className="mt-2 font-display text-lg font-bold text-ink-900">
                {content.supportCard.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                {content.supportCard.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-forest-900">
                <a href={SITE_CONTACT.phoneHref}>{SITE_CONTACT.phoneDisplay}</a>
                <a href={SITE_CONTACT.emailHref}>{SITE_CONTACT.email}</a>
              </div>
              <Link
                href={SITE_ROUTES.contact}
                className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-forest-900 px-4 py-3 text-sm font-semibold text-canvas"
              >
                {content.supportCard.ctaPrimary}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

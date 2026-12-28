import type { ElementType } from "@components/organisms/CatalogueFeed/types";
import type {
  NewsItemFragmentType,
  ResourceFragmentType,
  StoryCardFragmentType,
  WebinarItemFragmentType,
} from "@graphql/fragment/commonFragments";
import type { SiteLocale } from "@graphql/types";
import {
  mapNewsToCardEditorialNewsProps,
  mapResourceToResourceProps,
  mapStoryToCardEditorialNewsProps,
  mapStoryToCardEditorialStoryProps,
  mapWebinarToCardEditorialNewsProps,
  sortByDateDesc,
} from "@utils/mappers";

export type CatalogueCollections = {
  news: { data: NewsItemFragmentType }[];
  stories: { data: StoryCardFragmentType }[];
  webinars: { data: WebinarItemFragmentType }[];
  resources: { data: ResourceFragmentType }[];
};

export function isValidTabType(val: string): val is ElementType {
  return (
    val === "news_item" ||
    val === "story_item" ||
    val === "webinar_item" ||
    val === "resource"
  );
}

/** The items a catalogue tab shows in the given language, in display order. */
export function getCatalogueTabItems(
  { news, stories, webinars, resources }: CatalogueCollections,
  tabType: ElementType,
  lang: SiteLocale,
  tabCategoryReference?: string,
) {
  switch (tabType) {
    case "story_item":
      const filteredStoryByLang = stories.filter((s) =>
        s.data.allTitleLocales?.some((item) => item.locale === lang),
      );

      const filteredStories = tabCategoryReference
        ? filteredStoryByLang.filter(
            (s) => s.data.articleClassification?.id === tabCategoryReference,
          )
        : filteredStoryByLang;

      return filteredStories.map((s) =>
        mapStoryToCardEditorialStoryProps(s.data, lang),
      );

    case "news_item":
      // The news tab lists stories too (as internal links), newest first
      const filteredNews = news.filter((n) =>
        n.data.allTitleLocales?.some((item) => item.locale === lang),
      );
      const storiesAsNews = stories.filter((s) =>
        s.data.allTitleLocales?.some((item) => item.locale === lang),
      );

      return sortByDateDesc([
        ...filteredNews.map((n) =>
          mapNewsToCardEditorialNewsProps(n.data, lang),
        ),
        ...storiesAsNews.map((s) =>
          mapStoryToCardEditorialNewsProps(s.data, lang),
        ),
      ]);

    case "webinar_item":
      const filteredWebinars = webinars.filter((w) =>
        w.data.allTitleLocales?.some((item) => item.locale === lang),
      );
      return filteredWebinars.map((w) =>
        mapWebinarToCardEditorialNewsProps(w.data, lang),
      );

    case "resource":
      return resources.map((r) => mapResourceToResourceProps(r.data, lang));
    default:
      return [];
  }
}

const ANCHOR = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;

const getAttribute = (attributes: string, name: string) =>
  attributes.match(
    new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i"),
  );

const setAttribute = (attributes: string, name: string, value: string) => {
  const current = getAttribute(attributes, name)?.[0];
  return current
    ? attributes.replace(current, ` ${name}="${value}"`)
    : `${attributes} ${name}="${value}"`;
};

const isExternalUrl = (url: string, siteHost?: string) => {
  if (!/^https?:\/\//i.test(url)) return false;
  try {
    return new URL(url).host !== siteHost;
  } catch {
    return false;
  }
};

/**
 * Marks the links to other sites in an HTML string coming from the CMS, where
 * the editor cannot choose between an internal and an external link: they open
 * in a new tab, with the icon and the hidden text used by the other links.
 */
export function markExternalLinks(
  html: string,
  label: string,
  siteHost?: string,
): string {
  return html.replace(ANCHOR, (anchor, attributes: string, content: string) => {
    const href = getAttribute(attributes, "href");
    if (!isExternalUrl(href?.[1] ?? href?.[2] ?? "", siteHost)) return anchor;

    const newAttributes = setAttribute(
      setAttribute(attributes, "target", "_blank"),
      "rel",
      "noopener noreferrer",
    );
    const icon =
      '<svg class="icon icon-sm icon-primary ms-1" aria-hidden="true">' +
      '<use href="/bsi-svg/sprites.svg#it-external-link"></use></svg>';

    return `<a${newAttributes}>${content}${icon}<span class="visually-hidden"> ${label}</span></a>`;
  });
}

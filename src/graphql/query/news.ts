import { NewsItemFragment } from "@graphql/fragment/commonFragments";
import { graphql } from "@graphql/graphql";

export const AllNewsQuery = graphql(
  `
    query AllNews {
      allNewsItems(orderBy: dateOfPublication_DESC, first: 2500) {
        ...NewsItemFragment
      }
    }
  `,
  [NewsItemFragment],
);

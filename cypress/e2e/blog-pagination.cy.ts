// The page size is read from the app itself, so the spec works with whatever
// POSTS_PER_PAGE the server runs with. Start the app with a small value
// (e.g. POSTS_PER_PAGE=3) to get several pages to click through; when all
// posts fit on one page the multi-page tests are skipped.
const PREVIOUS_LABEL = "Przejdź do poprzedniej strony";
const NEXT_LABEL = "Przejdź do następnej strony";
const PAGINATION_SELECTOR = "nav[aria-label='Paginacja']";
const POST_LINK_SELECTOR = "main a[href^='/blog/']";

interface BlogFixture {
  perPage: number;
  totalPosts: number;
  totalPages: number;
  /** category with the most posts and its post count */
  category: { slug: string; totalPosts: number };
}

/** unique post paths (/blog/<category>/<post>) among the given links */
function toPostPaths(links: Iterable<Element>) {
  const paths = [...links]
    .map((link) => link.getAttribute("href") ?? "")
    .filter((href) => href.split("/").filter(Boolean).length === 3);

  return [...new Set(paths)];
}

/** category of every post listed in the sitemap */
function getPostCategoriesFromSitemap(): Cypress.Chainable<string[]> {
  return cy.request("/sitemap.xml").then(({ body }) => {
    const postCategories = [
      ...(body as string).matchAll(/<loc>([^<]+)<\/loc>/g),
    ]
      .map(([, loc]) => new URL(loc).pathname.split("/").filter(Boolean))
      .filter((segments) => segments.length === 3 && segments[0] === "blog")
      .map(([, category]) => category);

    expect(postCategories, "blog posts in sitemap").to.not.be.empty;

    return postCategories;
  });
}

/**
 * page size as the app renders it: with page links present page 1 is full,
 * so its post count is the page size; without them every post fits on
 * page 1 and the exact size doesn't matter
 */
function getPageSizeFromApp(): Cypress.Chainable<{
  postsOnFirstPage: number;
  hasPagination: boolean;
}> {
  return cy.request("/blog").then(({ body }) => {
    const page = new DOMParser().parseFromString(body as string, "text/html");

    return {
      postsOnFirstPage: toPostPaths(page.querySelectorAll(POST_LINK_SELECTOR))
        .length,
      hasPagination: page.querySelector(PAGINATION_SELECTOR) !== null,
    };
  });
}

// Post counts come from the sitemap so content changes in Sanity don't
// break the spec.
function getBlogFixture(): Cypress.Chainable<BlogFixture> {
  return getPostCategoriesFromSitemap().then((postCategories) =>
    getPageSizeFromApp().then(({ postsOnFirstPage, hasPagination }) => {
      const totalPosts = postCategories.length;

      expect(postsOnFirstPage, "posts on the first page").to.be.greaterThan(0);

      const perPage = hasPagination ? postsOnFirstPage : totalPosts;

      const postsByCategory = postCategories.reduce<Record<string, number>>(
        (counts, category) => ({
          ...counts,
          [category]: (counts[category] ?? 0) + 1,
        }),
        {},
      );
      const [slug, categoryPosts] = Object.entries(postsByCategory).sort(
        ([, a], [, b]) => b - a,
      )[0];

      return {
        perPage,
        totalPosts,
        totalPages: Math.ceil(totalPosts / perPage),
        category: { slug, totalPosts: categoryPosts },
      };
    }),
  );
}

/** unique post links (/blog/<category>/<post>) listed on the current page */
function getListedPostPaths(): Cypress.Chainable<string[]> {
  return cy.get(POST_LINK_SELECTOR).then(($links) => toPostPaths($links));
}

function expectRedirect(from: string, to: string) {
  cy.request({ url: from, followRedirect: false }).then((response) => {
    expect(response.status, `status for ${from}`).to.eq(307);

    const location = new URL(response.headers.location as string, "http://e2e");
    expect(location.pathname + location.search, `redirect for ${from}`).to.eq(
      to,
    );
  });
}

describe("Blog pagination", () => {
  let fixture: BlogFixture;

  before(() => {
    getBlogFixture().then((data) => {
      fixture = data;
    });
  });

  it("should show the newest posts on the first page", () => {
    const { perPage, totalPosts, totalPages } = fixture;

    cy.visit("/blog");

    getListedPostPaths().should("have.length", Math.min(perPage, totalPosts));

    if (totalPages > 1) {
      cy.get(PAGINATION_SELECTOR).should("be.visible");
      cy.get("a[aria-label='Strona 1']").should(
        "have.attr",
        "aria-current",
        "page",
      );
      cy.get(`a[aria-label='${PREVIOUS_LABEL}']`).should("not.exist");
      // the app's page count agrees with the posts in the sitemap
      cy.get(`a[aria-label='Strona ${totalPages}']`).should(
        "have.attr",
        "href",
        `/blog?strona=${totalPages}`,
      );
      cy.get(`a[aria-label='Strona ${totalPages + 1}']`).should("not.exist");
    } else {
      cy.get(PAGINATION_SELECTOR).should("not.exist");
    }
  });

  it("should move between pages with the pagination links", function () {
    if (fixture.totalPages < 2) {
      this.skip();
    }

    cy.visit("/blog");
    getListedPostPaths().then((firstPagePosts) => {
      cy.get(`a[aria-label='${NEXT_LABEL}']`).click();

      cy.location("search").should("eq", "?strona=2");
      cy.get("a[aria-label='Strona 2']").should(
        "have.attr",
        "aria-current",
        "page",
      );
      getListedPostPaths().then((secondPagePosts) => {
        expect(secondPagePosts).to.not.be.empty;
        expect(secondPagePosts).to.not.include.members(firstPagePosts);
      });
    });

    cy.get(`a[aria-label='${PREVIOUS_LABEL}']`).click();
    cy.location("pathname").should("eq", "/blog");
    cy.location("search").should("eq", "");
  });

  it("should list every post exactly once across all pages", () => {
    const { totalPages, totalPosts } = fixture;
    const seenPosts: string[] = [];

    Cypress._.range(1, totalPages + 1).forEach((page) => {
      cy.visit(page === 1 ? "/blog" : `/blog?strona=${page}`);
      getListedPostPaths().then((posts) => {
        seenPosts.push(...posts);
      });
    });

    cy.wrap(seenPosts).then(() => {
      expect(seenPosts, "posts across all pages").to.have.length(totalPosts);
      expect(new Set(seenPosts).size, "unique posts").to.eq(totalPosts);
    });
  });

  it("should show the remaining posts and no next link on the last page", function () {
    const { perPage, totalPosts, totalPages } = fixture;

    if (totalPages < 2) {
      this.skip();
    }

    cy.visit(`/blog?strona=${totalPages}`);

    getListedPostPaths().should(
      "have.length",
      totalPosts - perPage * (totalPages - 1),
    );
    cy.get(`a[aria-label='${NEXT_LABEL}']`).should("not.exist");
    cy.get(`a[aria-label='${PREVIOUS_LABEL}']`).should("be.visible");
  });

  it("should redirect non-canonical page params to a single canonical URL", () => {
    const { totalPages } = fixture;
    const lastPageUrl = totalPages > 1 ? `/blog?strona=${totalPages}` : "/blog";

    expectRedirect("/blog?strona=1", "/blog");
    expectRedirect("/blog?strona=abc", "/blog");
    expectRedirect("/blog?strona=0", "/blog");
    expectRedirect("/blog?strona=999", lastPageUrl);

    if (totalPages > 1) {
      expectRedirect("/blog?strona=02", "/blog?strona=2");
    }
  });

  it("should land on the last page when following an out-of-range link", () => {
    const { totalPages } = fixture;

    cy.visit("/blog?strona=999");

    cy.location("pathname").should("eq", "/blog");
    cy.location("search").should(
      "eq",
      totalPages > 1 ? `?strona=${totalPages}` : "",
    );
  });

  it("should paginate a category under its own path", function () {
    const { perPage, category } = fixture;
    const categoryPath = `/blog/${category.slug}`;

    if (category.totalPosts <= perPage) {
      this.skip();
    }

    cy.visit(categoryPath);

    getListedPostPaths().then((posts) => {
      expect(posts).to.have.length(perPage);
      posts.forEach((post) =>
        expect(post.startsWith(`${categoryPath}/`), post).to.eq(true),
      );
    });

    cy.get(`a[aria-label='${NEXT_LABEL}']`)
      .should("have.attr", "href", `${categoryPath}?strona=2`)
      .click();

    cy.location("pathname").should("eq", categoryPath);
    cy.location("search").should("eq", "?strona=2");
    getListedPostPaths().should(
      "have.length",
      Math.min(perPage, category.totalPosts - perPage),
    );

    expectRedirect(
      `${categoryPath}?strona=999`,
      `${categoryPath}?strona=${Math.ceil(category.totalPosts / perPage)}`,
    );
  });
});

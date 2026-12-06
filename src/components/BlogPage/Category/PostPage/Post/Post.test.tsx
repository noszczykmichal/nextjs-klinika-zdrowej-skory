import { render, screen, within } from "@testing-library/react";

import Post from "@/components/BlogPage/Category/PostPage/Post/Post";
import { mockPostDetailsWithTreatment as post } from "@/test-utils/mockData";
import { PostDetails } from "@/types/types";

vi.mock("next-reveal", () => ({
  RevealWrapper: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
}));

// PostPageBanner has its own test; the stub only shows which post it got.
vi.mock(
  "@/components/BlogPage/Category/PostPage/PostPageBanner/PostPageBanner",
  () => ({
    default: ({ postDetails }: { postDetails: PostDetails }) => (
      <header>Baner: {postDetails.title}</header>
    ),
  }),
);

describe("Post component", () => {
  it("renders the banner for the post", () => {
    render(<Post postData={post} />);

    expect(screen.getByRole("banner")).toHaveTextContent(
      `Baner: ${post.title}`,
    );
  });

  it("opens the article with the post summary", () => {
    render(<Post postData={post} />);

    const article = screen.getByRole("article");
    const firstParagraph = article.querySelector("p");

    expect(firstParagraph).toHaveTextContent(post.summary);
  });

  it("renders the post content from Sanity after the summary", () => {
    render(<Post postData={post} />);

    const article = within(screen.getByRole("article"));

    // The first block is bold text in Sanity.
    expect(
      article.getByText(
        "ICOONE – luksusowy zabieg na ciało, który naprawdę działa",
        { selector: "strong" },
      ),
    ).toBeInTheDocument();
    expect(
      article.getByText(/W świecie nowoczesnej kosmetologii/),
    ).toBeInTheDocument();
    expect(article.getAllByRole("paragraph")).toHaveLength(
      post.postContent.length + 1,
    );
  });
});

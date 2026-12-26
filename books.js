import * as cheerio from "cheerio";

const BOOKS_URL = "https://books.toscrape.com/";

export async function GET() {
  try {
    const response = await fetch(BOOKS_URL);
    if (!response.ok) {
      throw new Error(`Upstream request failed with status ${response.status}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);
    const books = [];

    $("article.product_pod").each((_, element) => {
      const card = $(element);
      const title = card.find("h3 a").attr("title")?.trim() ?? "";
      const price = card.find(".price_color").text().trim();

      if (title || price) {
        books.push({ title, price });
      }
    });

    return Response.json(books);
  } catch (error) {
    return Response.json(
      { error: "Failed to fetch books from books.toscrape.com." },
      { status: 502 }
    );
  }
}

/*Improve the UI: Add CSS, SCSS, and/or Bootstrap to style the news items. You can add classes to elements dynamically as you create them by using the .className property, so that you can style them in your CSS. Think about layout, responsiveness, color schemes, and typography.  Bootstrap Cards, make especially nice containers for news articles.
Try different endpoint properties and search parameters to get different results. For instance, you can add the country=us parameter to your URL string to get country-specific headlines, or add the category="technology" parameter to get headlines in that category.
You can also experiment with creating a variables to store the parameters you want and then insert the variables into the API fetch URL in the same way that you inserted the API key.
Review the News API Documentation(https://newsapi.org/docs/) to see what else is available from this endpoint.
Consider adding other features to your app, such as a search bar or filter option, that allow users to define your request parameters.
*/

const apiKey = process.env.NEWS_API_KEY;
const url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`;

async function fetchNews() {
  try {
    const response = await fetch(url);
    const data = await response.json();
    const searchForm = document.getElementById("news-search");
    const searchInput = document.getElementById("news-keywords");

    function showSearchResults() {
      const keywords = searchInput.value
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .filter(Boolean);
      const matchingArticles = data.articles.filter((article) => {
        const searchableText = [
          article.title,
          article.description,
          article.content,
          article.author,
          article.source?.name,
        ]
          .join(" ")
          .toLowerCase();
        return keywords.every((keyword) => searchableText.includes(keyword));
      });
      displayNews(matchingArticles);
    }

    searchForm.addEventListener("submit", (event) => event.preventDefault());
    searchInput.addEventListener("input", showSearchResults);
    showSearchResults();
  } catch (error) {
    console.error("There was an error!", error);
  }
}

function displayNews(articles) {
  const pageSize = 10;
  const pageCount = Math.ceil(articles.length / pageSize);
  let currentPage = 0;

  const newsDiv = document.getElementById("news");
  if (articles.length === 0) {
    const message = document.createElement("p");
    message.setAttribute("role", "status");
    message.textContent = "No articles found.";
    newsDiv.replaceChildren(message);
    return;
  }

  const articleList = document.createElement("div");
  newsDiv.replaceChildren(articleList);

  function renderPage() {
    const start = currentPage * pageSize;
    articleList.replaceChildren();
    renderArticles(articles.slice(start, start + pageSize), articleList);
  }

  renderPage();

  if (pageCount < 2) {
    return;
  }

  const navigation = document.createElement("nav");
  navigation.className =
    "d-flex align-items-center justify-content-center gap-3 mb-3";
  navigation.setAttribute("aria-label", "Article pagination");

  const previous = document.createElement("button");
  previous.type = "button";
  previous.className = "btn btn-outline-primary";
  previous.textContent = "Previous";

  const pageLabel = document.createElement("span");
  pageLabel.setAttribute("aria-live", "polite");

  const next = document.createElement("button");
  next.type = "button";
  next.className = previous.className;
  next.textContent = "Next";

  function updatePagination() {
    previous.disabled = currentPage === 0;
    next.disabled = currentPage === pageCount - 1;
    pageLabel.textContent = `Page ${currentPage + 1} of ${pageCount}`;
  }

  previous.addEventListener("click", () => {
    currentPage -= 1;
    renderPage();
    updatePagination();
  });
  next.addEventListener("click", () => {
    currentPage += 1;
    renderPage();
    updatePagination();
  });

  updatePagination();
  navigation.append(previous, pageLabel, next);
  newsDiv.appendChild(navigation);
}

function renderArticles(articles, articleList) {
  for (const [index, article] of articles.entries()) {
    const card = document.createElement("article");
    card.className = "news-article border rounded p-3 mb-3";

    if (article.urlToImage) {
      const image = document.createElement("img");
      image.className = "news-article-image rounded";
      image.src = article.urlToImage;
      image.alt = "";
      image.loading = "lazy";
      card.appendChild(image);
    }

    const body = document.createElement("div");
    body.className = "news-article-body";

    const title = document.createElement("h2");
    title.className = "h4";
    title.textContent = article.title;
    body.appendChild(title);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-outline-primary btn-sm";
    button.textContent = "Read more...";
    button.setAttribute("aria-expanded", "false");
    body.appendChild(button);

    const details = document.createElement("div");
    details.id = "article-details-" + index;
    details.className = "mt-3";
    details.hidden = true;
    button.setAttribute("aria-controls", details.id);

    const description = document.createElement("p");
    description.textContent = article.description;
    details.appendChild(description);

    if (/^https?:\/\//i.test(article.url)) {
      const linkRow = document.createElement("p");
      const link = document.createElement("a");
      link.href = article.url;
      link.textContent = "[Link to article]";
      linkRow.appendChild(link);
      details.appendChild(linkRow);
    }

    const author = document.createElement("p");
    author.textContent = "Author: " + (article.author || "Unknown");
    details.appendChild(author);

    const publishedAt = document.createElement("p");
    const publishedTime = document.createElement("strong");
    publishedTime.textContent =
      "Published: " + (article.publishedAt || "Unknown");
    publishedAt.appendChild(publishedTime);
    details.appendChild(publishedAt);

    const source = document.createElement("p");
    source.textContent = "Source: " + (article.source?.name || "Unknown");
    details.appendChild(source);

    const content = document.createElement("p");
    content.className = "mb-0";
    content.textContent = article.content;
    details.appendChild(content);

    button.addEventListener("click", () => {
      details.hidden = !details.hidden;
      button.textContent = details.hidden ? "Read more..." : "Read less";
      button.setAttribute("aria-expanded", String(!details.hidden));
    });

    body.appendChild(details);
    card.appendChild(body);
    articleList.appendChild(card);
  }
}

fetchNews();

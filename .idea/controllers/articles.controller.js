export function getArticlesPage(req, res) {
    const articles = [
        { id: 1, title: "Node.js Basics" },
        { id: 2, title: "Express.js Guide" }
    ];

    res.render("articles/articles.ejs", { title: "Articles", articles });
}

export function getArticlePage(req, res) {
    const { articleId } = req.params;

    res.render("articles/article.ejs", {
        title: "Article Details",
        article: { id: articleId, title: "Sample Article" }
    });
}

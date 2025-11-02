document.addEventListener('DOMContentLoaded', () => {
    const newsContainer = document.getElementById('news-container');
    const searchInput = document.getElementById('searchInput');

    // Replace 'YOUR_API_KEY' with your actual key from NewsAPI.org
    const apiKey = '0a15ce98119b440fa28e2037da435b3f'; 
    const apiUrl = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`;

    /**
     * Fetches news data from the API and displays it.
     */
    async function fetchNews() {
        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            displayNews(data.articles);
        } catch (error) {
            console.error('Failed to fetch news:', error);
            newsContainer.innerHTML = '<p>Error fetching news. Please try again later. 😞</p>';
        }
    }

    /**
     * Creates and appends HTML elements for each news article.
     * @param {Array} articles - An array of news article objects.
     */
    function displayNews(articles) {
        newsContainer.innerHTML = ''; // Clear previous news
        
        if (articles.length === 0) {
            newsContainer.innerHTML = '<p>No news articles found. 🔍</p>';
            return;
        }

        articles.forEach(article => {
            const newsCard = document.createElement('a');
            newsCard.classList.add('news-card');
            newsCard.href = article.url;
            newsCard.target = '_blank'; // Open link in new tab

            const image = document.createElement('img');
            image.src = article.urlToImage || 'https://via.placeholder.com/400x200.png?text=Image+Not+Available';
            image.alt = article.title;
            
            const cardContent = document.createElement('div');
            cardContent.classList.add('card-content');

            const title = document.createElement('h2');
            title.textContent = article.title;

            const description = document.createElement('p');
            description.textContent = article.description || 'No description available.';

            const source = document.createElement('span');
            source.classList.add('card-source');
            source.textContent = article.source.name;

            cardContent.appendChild(title);
            cardContent.appendChild(description);
            cardContent.appendChild(source);
            
            newsCard.appendChild(image);
            newsCard.appendChild(cardContent);
            
            newsContainer.appendChild(newsCard);
        });
    }

    /**
     * Filters news articles based on the search input.
     */
    function filterNews() {
        const searchTerm = searchInput.value.toLowerCase();
        const newsCards = document.querySelectorAll('.news-card');

        newsCards.forEach(card => {
            const title = card.querySelector('h2').textContent.toLowerCase();
            const description = card.querySelector('p').textContent.toLowerCase();

            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }

    searchInput.addEventListener('input', filterNews);

    // Initial news fetch
    fetchNews();
});
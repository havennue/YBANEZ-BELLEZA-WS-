// Sample data structure for the reviews
const reviews = [
    { reviewer: "Alice", product: "Laptop X", rating: 4.5, comment: "Fast and reliable, great display." },
    { reviewer: "Bob", product: "Smartphone Y", rating: 3.0, comment: "Decent phone, but the battery life is poor." },
    { reviewer: "Charlie", product: "Laptop X", rating: 5.0, comment: "Best laptop I've ever owned. Highly recommend!" },
    { reviewer: "Diana", product: "Headphones Z", rating: 4.0, comment: "Comfortable and good sound quality for the price." },
    { reviewer: "Eve", product: "Smartphone Y", rating: 5.0, comment: "Excellent camera and smooth performance." },
    { reviewer: "Frank", product: "Laptop X", rating: 4.0, comment: "Solid performer, a bit heavy though." },
    { reviewer: "Grace", product: "Headphones Z", rating: 3.5, comment: "Bass is a little weak, but overall good." }
];

// --- 1. Calculate the average rating per product ---
/**
 * Calculates the average rating for each product.
 * @param {Array<Object>} reviews - The list of review objects.
 * @returns {Object} An object where keys are product names and values are their average rating.
 */
function calculateAverageRatingPerProduct(reviews) {
    const ratingsMap = {}; // { 'productName': { totalRating: 0, count: 0 } }

    reviews.forEach(review => {
        const product = review.product;
        if (!ratingsMap[product]) {
            ratingsMap[product] = { totalRating: 0, count: 0 };
        }
        ratingsMap[product].totalRating += review.rating;
        ratingsMap[product].count++;
    });

    const averageRatings = {};
    for (const product in ratingsMap) {
        const data = ratingsMap[product];
        // Calculate average and round to 2 decimal places
        averageRatings[product] = parseFloat((data.totalRating / data.count).toFixed(2));
    }

    return averageRatings;
}

// --- 2. Filter reviews above a certain rating ---
/**
 * Filters reviews that have a rating greater than or equal to the specified minimum rating.
 * @param {Array<Object>} reviews - The list of review objects.
 * @param {number} minRating - The minimum rating to include (e.g., 4.0).
 * @returns {Array<Object>} The filtered list of reviews.
 */
function filterReviewsByMinRating(reviews, minRating) {
    if (typeof minRating !== 'number') return [];
    return reviews.filter(review => review.rating >= minRating);
}

// --- 3. Find the product with the highest overall rating ---
/**
 * Finds the product with the highest average rating.
 * @param {Array<Object>} reviews - The list of review objects.
 * @returns {string|null} The name of the product with the highest average rating, or null if no reviews.
 */
function findHighestRatedProduct(reviews) {
    const averages = calculateAverageRatingPerProduct(reviews);

    let highestProduct = null;
    let maxRating = -1;

    for (const product in averages) {
        if (averages[product] > maxRating) {
            maxRating = averages[product];
            highestProduct = product;
        }
    }

    return highestProduct;
}

// --- 4. Group reviews by product ---
/**
 * Groups all reviews into an object where keys are product names.
 * @param {Array<Object>} reviews - The list of review objects.
 * @returns {Object} An object where keys are product names and values are arrays of reviews for that product.
 */
function groupReviewsByProduct(reviews) {
    return reviews.reduce((grouped, review) => {
        const product = review.product;
        // Check if the product key exists, if not, create an empty array
        if (!grouped[product]) {
            grouped[product] = [];
        }
        // Push the current review to the corresponding product array
        grouped[product].push(review);
        return grouped;
    }, {}); // Start with an empty object {}
}

// --- 5. Simulate fetching new reviews asynchronously ---
/**
 * Simulates an asynchronous call (like a network request) to fetch new reviews.
 * @returns {Promise<Array<Object>>} A Promise that resolves with an array of new reviews after a delay.
 */
function fetchNewReviewsAsync() {
    // Simulate new data that might come from a server
    const newReviews = [
        { reviewer: "Harold", product: "Laptop X", rating: 4.8, comment: "Absolutely superb!" },
        { reviewer: "Ivy", product: "Smartphone Y", rating: 2.5, comment: "Update made it slower, disappointed." }
    ];

    return new Promise(resolve => {
        // Simulate a network delay of 2 seconds
        setTimeout(() => {
            console.log("...New reviews fetched asynchronously...");
            resolve(newReviews);
        }, 2000); // 2000 milliseconds = 2 seconds
    });
}

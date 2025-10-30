async function downloadSong() {
    const url = document.getElementById('spotifyUrl').value.trim();
    const resultDiv = document.getElementById('result');
    resultDiv.innerText = "Fetching download link...";

    // Your credentials and endpoint:
    const RAPIDAPI_KEY = "df46e3b20amsh0dde18751133f15p1ead9bjsnfd69f4530b80"; // <- paste from RapidAPI
    const RAPIDAPI_HOST = "spotify-downloader9.p.rapidapi.com";
    const RAPIDAPI_URL = "https://spotify-downloader9.p.rapidapi.com/downloadSong?songId=https%3A%2F%2Fopen.spotify.com%2Ftrack%2F7jT3LcNj4XPYOlbNkPWNhU";

    if (!url || !url.includes("spotify.com/track/")) {
        resultDiv.innerText = "Please enter a valid Spotify track URL!";
        return;
    }

    const apiUrl = `${RAPIDAPI_URL}?songId=${encodeURIComponent(url)}`;

    const options = {
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': RAPIDAPI_KEY,
            'X-RapidAPI-Host': RAPIDAPI_HOST
        }
    };

    try {
        console.log("API request:", apiUrl, options);
        const response = await fetch(apiUrl, options);
        const data = await response.json();
        console.log("API response:", data);

        if (data.download_url) {
            resultDiv.innerHTML = `
                <a href="${data.download_url}" target="_blank" download>
                    <button>Click here to Download Song</button>
                </a>
            `;
        } else {
            resultDiv.innerText =
                data.error || "Could not fetch download link. Make sure the song link is correct and your API key is valid.";
        }
    } catch (error) {
        console.log("Fetch error:", error);
        resultDiv.innerText = "Network or API error: " + error.message;
    }
}

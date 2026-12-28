(() => {
    "use strict";

    const player = document.getElementById("videoPlayer");
    const title = document.getElementById("watchTitle");
    const description = document.getElementById("watchDescription");
    const status = document.getElementById("watchStatus");
    if (!player || !title || !description || !status) return;

    const base = document.body.dataset.contextPath || "";
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const category = params.get("category");

    async function load() {
        player.replaceChildren();
        if (!id || !category) {
            status.textContent = "Select a video from the home page.";
            return;
        }
        status.className = "status-message";
        status.textContent = "Loading video…";
        try {
            const response = await fetch(base + "/index/" + encodeURIComponent(category), {
                headers: { Accept: "application/json" }
            });
            if (response.status === 404) throw new Error("Video not found.");
            if (!response.ok) throw new Error("Could not load the video.");
            const videos = await response.json();
            if (!Array.isArray(videos)) throw new Error("Unexpected video response.");
            const video = videos.find(item => String(item.id) === id);
            if (!video) throw new Error("Video not found.");
            const youtubeId = String(video.youtubeVideoId || "");
            if (!/^[A-Za-z0-9_-]{11}$/.test(youtubeId)) {
                throw new Error("This video has no valid YouTube ID.");
            }
            const frame = document.createElement("iframe");
            frame.className = "player-frame";
            frame.src = "https://www.youtube-nocookie.com/embed/" + youtubeId;
            frame.title = video.title || "YouTube video player";
            frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
            frame.referrerPolicy = "strict-origin-when-cross-origin";
            frame.allowFullscreen = true;
            player.appendChild(frame);
            title.textContent = video.title || "Video";
            description.textContent = video.description || "";
            status.textContent = "";
        } catch (error) {
            status.className = "status-message is-error";
            status.textContent = error.message || "Could not load the video.";
        }
    }
    load();
})();

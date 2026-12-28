(() => {
    "use strict";
    const grid = document.getElementById("videoGrid");
    const category = document.getElementById("categorySelect");
    const search = document.getElementById("videoSearch");
    const status = document.getElementById("videoStatus");
    const retry = document.getElementById("retryVideos");
    const topicGroups = document.getElementById("topicGroups");
    const topicSearch = document.getElementById("topicSearch");
    const topicStatus = document.getElementById("topicStatus");
    const topicCount = document.getElementById("topicCount");
    if (!grid || !category || !status) return;

    const base = document.body.dataset.contextPath || "";
    let videos = [];
    let groups = [];
    let requestNumber = 0;
    let catalogUnavailable = false;

    function makeCard(video) {
        const card = document.createElement("article");
        card.className = "video-card";
        const youtubeId = String(video.youtubeVideoId || "");
        const watchUrl = base + "/watch?" + new URLSearchParams({
            id: String(video.id), category: String(video.category || category.value)
        });
        const thumbnail = document.createElement("a");
        thumbnail.className = "thumbnail-link";
        thumbnail.href = watchUrl;
        thumbnail.setAttribute("aria-label", "Watch " + (video.title || "video"));
        const fallback = document.createElement("span");
        fallback.className = "thumbnail-fallback";
        fallback.textContent = "DSA in Telugu";
        thumbnail.appendChild(fallback);
        if (/^[A-Za-z0-9_-]{11}$/.test(youtubeId)) {
            const image = document.createElement("img");
            image.src = "https://img.youtube.com/vi/" + youtubeId + "/hqdefault.jpg";
            image.alt = "";
            image.loading = "lazy";
            image.addEventListener("error", () => image.remove(), { once: true });
            thumbnail.appendChild(image);
        }
        const play = document.createElement("span");
        play.className = "play-badge";
        play.textContent = "▶";
        play.setAttribute("aria-hidden", "true");
        thumbnail.appendChild(play);

        const content = document.createElement("div");
        content.className = "card-content";
        const badge = document.createElement("span");
        badge.className = "category-badge";
        badge.textContent = video.category || category.value;
        const title = document.createElement("h3");
        title.textContent = video.title || "Untitled video";
        const description = document.createElement("p");
        description.textContent = video.description || "";
        const link = document.createElement("a");
        link.className = "primary-link";
        link.href = watchUrl;
        link.textContent = "Watch lesson →";
        content.append(badge, title, description, link);
        card.append(thumbnail, content);
        return card;
    }

    function renderVideos() {
        const query = search.value.trim().toLowerCase();
        const matches = videos.filter(video =>
            [video.title, video.description, video.category]
                .some(value => String(value || "").toLowerCase().includes(query))
        );
        grid.replaceChildren(...matches.map(makeCard));
        status.className = "status-message";
        status.textContent = matches.length
            ? matches.length + (matches.length === 1 ? " lesson" : " lessons") + " · " + category.value
            : query ? "No lessons match your search." : "No lessons yet for this topic. Try another topic.";
    }

    function updateSelection() {
        if (!topicGroups) return;
        topicGroups.querySelectorAll(".topic-chip").forEach(button => {
            const selected = button.textContent === category.value;
            button.classList.toggle("is-selected", selected);
            button.setAttribute("aria-pressed", String(selected));
        });
    }

    function rememberTopic() {
        const url = new URL(window.location.href);
        url.searchParams.set("topic", category.value);
        window.history.replaceState(null, "", url);
        updateSelection();
    }

    async function loadVideos() {
        const current = ++requestNumber;
        videos = [];
        grid.replaceChildren();
        if (retry) retry.hidden = true;
        if (!category.value) {
            status.textContent = "Choose a topic.";
            return;
        }
        status.className = "status-message";
        status.textContent = "Loading lessons…";
        try {
            const response = await fetch(base + "/index/" + encodeURIComponent(category.value), {
                headers: { Accept: "application/json" }
            });
            if (current !== requestNumber) return;
            if (response.status === 404) {
                renderVideos();
                return;
            }
            if (!response.ok) throw new Error("Could not load lessons.");
            const data = await response.json();
            if (current !== requestNumber) return;
            if (!Array.isArray(data)) throw new Error("Unexpected video response.");
            videos = data;
            renderVideos();
        } catch (error) {
            if (current !== requestNumber) return;
            status.className = "status-message is-error";
            status.textContent = "Could not load lessons. Please try again.";
            if (retry) retry.hidden = false;
        }
    }

    function selectTopic(topic) {
        category.value = topic;
        search.value = "";
        rememberTopic();
        loadVideos();
        document.getElementById("library").scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
    }

    function renderTopics() {
        const query = topicSearch.value.trim().toLowerCase();
        const cards = [];
        let count = 0;
        groups.forEach(group => {
            const topics = group.topics.filter(topic =>
                (group.name + " " + topic).toLowerCase().includes(query));
            if (!topics.length) return;
            count += topics.length;
            const card = document.createElement("details");
            card.className = "topic-group";
            card.open = Boolean(query);
            const summary = document.createElement("summary");
            summary.textContent = group.name + " (" + topics.length + ")";
            const list = document.createElement("div");
            list.className = "topic-chips";
            topics.forEach(topic => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "topic-chip";
                button.textContent = topic;
                button.addEventListener("click", () => selectTopic(topic));
                list.appendChild(button);
            });
            card.append(summary, list);
            cards.push(card);
        });
        topicGroups.replaceChildren(...cards);
        topicStatus.textContent = catalogUnavailable ? "Showing basic topics while the catalog is unavailable." : count + " topics";
        updateSelection();
    }

    async function init() {
        try {
            const response = await fetch(base + "/api/topics", { headers: { Accept: "application/json" } });
            if (!response.ok) throw new Error("Topic catalog unavailable.");
            const data = await response.json();
            if (!Array.isArray(data) || !data.length ||
                !data.every(group => typeof group.name === "string" &&
                    Array.isArray(group.topics) && group.topics.every(topic => typeof topic === "string"))) {
                throw new Error("Unexpected topic catalog.");
            }
            groups = data;
        } catch (error) {
            catalogUnavailable = true;
            groups = [{ name: "Foundations", topics: ["Arrays", "Strings", "Linked Lists", "Stack", "Trees"] }];
        }
        category.replaceChildren();
        groups.forEach(group => {
            const options = document.createElement("optgroup");
            options.label = group.name;
            group.topics.forEach(topic => options.appendChild(new Option(topic, topic)));
            category.appendChild(options);
        });
        const requested = new URLSearchParams(window.location.search).get("topic");
        if (requested && Array.from(category.options).some(option => option.value === requested)) {
            category.value = requested;
        }
        if (topicCount) {
            const count = groups.reduce((sum, group) => sum + group.topics.length, 0);
            topicCount.textContent = count + " DSA topics";
        }
        renderTopics();
        loadVideos();
    }

    category.addEventListener("change", () => {
        search.value = "";
        rememberTopic();
        loadVideos();
    });
    search.addEventListener("input", () => { if (videos.length) renderVideos(); });
    topicSearch.addEventListener("input", renderTopics);
    if (retry) retry.addEventListener("click", loadVideos);
    init();
})();

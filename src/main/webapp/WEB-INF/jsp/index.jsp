<%@ page pageEncoding="UTF-8" %>
<%
    request.setAttribute("pageTitle", "Video Library");
    request.setAttribute("activePage", "home");
%>
<%@ include file="fragments/header.jspf" %>
<main id="main">
    <section class="hero" aria-labelledby="heroTitle">
        <div class="site-wrap hero-grid">
            <div class="hero-copy">
                <h1 id="heroTitle"><span class="hero-spark" aria-hidden="true">✦</span>MASTER<br>DSA IN<br>TELUGU</h1>
                <p>Explore data structures, algorithms and problem-solving patterns through Telugu video lessons.</p>
                <div class="hero-actions">
                    <a class="hero-button" href="#library"><span>Explore lessons</span><b aria-hidden="true">→</b></a>
                    <a class="hero-text-link" href="#topics">Browse topics ↗</a>
                </div>
            </div>
            <div class="hero-art" aria-hidden="true">
                <div class="sculpture"></div>
                <div class="glass-card">
                    <div class="glass-card-top"><span>DSA LAB</span><span class="card-spark">✧</span></div>
                    <div class="glass-code">&lt; / &gt;</div>
                    <div class="glass-card-bottom">
                        <span>08 04 12 06</span>
                        <svg viewBox="0 0 48 34" fill="none"><rect x="1" y="1" width="46" height="32" rx="5" stroke="currentColor" stroke-width="2"/><path d="M1 12h15m-15 11h15m0-22v32m0-12h15m0-20v12h16m-16 0v20" stroke="currentColor" stroke-width="2"/></svg>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <div class="site-wrap content-wrap">
        <section id="library" class="content-section" aria-labelledby="libraryHeading">
            <div class="section-top">
                <div><span class="section-kicker">01 / VIDEO LIBRARY</span><h2 id="libraryHeading">Find your next lesson</h2></div>
                <p>Choose a topic and discover videos.</p>
            </div>
            <div class="filter-bar">
                <div class="filter-field">
                    <label for="categorySelect">Topic</label>
                    <select id="categorySelect" aria-label="Choose a topic"><option value="">Loading topics…</option></select>
                </div>
                <div class="filter-field search-field">
                    <label for="videoSearch">Search videos</label>
                    <input id="videoSearch" type="search" placeholder="Search titles or descriptions">
                </div>
            </div>
            <div class="status-row"><p id="videoStatus" class="status-message" role="status" aria-live="polite"></p><button id="retryVideos" class="text-button" type="button" hidden>Try again</button></div>
            <div id="videoGrid" class="video-grid"></div>
        </section>
        <section id="topics" class="content-section" aria-labelledby="topicsHeading">
            <div class="section-top">
                <div><span class="section-kicker">02 / TOPIC INDEX</span><h2 id="topicsHeading">Explore DSA topics</h2></div>
                <p>Browse the complete topic catalog.</p>
            </div>
            <div class="filter-bar">
                <div class="filter-field">
                    <label for="topicSearch">Find a topic</label>
                    <input id="topicSearch" type="search" placeholder="Try Segment Tree or Sliding Window">
                </div>
            </div>
            <p id="topicStatus" class="status-message" role="status" aria-live="polite"></p>
            <div id="topicGroups" class="topic-groups"></div>
        </section>
    </div>
</main>
<script src="${pageContext.request.contextPath}/js/videos.js" defer></script>
<%@ include file="fragments/footer.jspf" %>

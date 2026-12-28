<%@ page pageEncoding="UTF-8" %>
<%
    request.setAttribute("pageTitle", "Watch Lesson");
    request.setAttribute("activePage", "watch");
%>
<%@ include file="fragments/header.jspf" %>
<main id="main" class="site-wrap inner-page">
    <a class="secondary-link back-link" href="${pageContext.request.contextPath}/index#library">← Video library</a>
    <section class="watch-panel">
        <p id="watchStatus" class="status-message" role="status" aria-live="polite"></p>
        <div id="videoPlayer"></div>
        <div class="watch-copy">
            <span class="section-kicker">VIDEO LESSON</span>
            <h1 id="watchTitle"></h1>
            <p id="watchDescription" class="page-copy"></p>
        </div>
    </section>
</main>
<script src="${pageContext.request.contextPath}/js/watch.js" defer></script>
<%@ include file="fragments/footer.jspf" %>

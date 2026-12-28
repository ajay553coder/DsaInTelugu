<%@ page pageEncoding="UTF-8" %>
<%
    request.setAttribute("pageTitle", "About");
    request.setAttribute("activePage", "about");
%>
<%@ include file="fragments/header.jspf" %>
<main id="main" class="site-wrap inner-page">
    <section class="info-hero">
        <span class="eyebrow"><span class="live-dot"></span> About DsaInTelugu</span>
        <h1>Algorithms, made accessible.</h1>
        <p>Learn data structures and algorithms through Telugu video lessons, one topic at a time.</p>
    </section>
    <section class="info-card">
        <span class="section-kicker">HOW TO LEARN</span>
        <h2>Build your learning path</h2>
        <div class="info-steps">
            <div><strong>01</strong><h3>Explore topics</h3><p>Browse foundations, patterns, trees, graphs and more.</p></div>
            <div><strong>02</strong><h3>Choose a lesson</h3><p>Filter the library by topic and search for a video.</p></div>
            <div><strong>03</strong><h3>Watch and practice</h3><p>Follow the lesson and try the ideas in your own code.</p></div>
        </div>
        <a class="primary-link" href="${pageContext.request.contextPath}/index#library">Browse lessons →</a>
    </section>
</main>
<%@ include file="fragments/footer.jspf" %>

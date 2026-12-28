<%@ page pageEncoding="UTF-8" %>
<%
    request.setAttribute("pageTitle", "Contact");
    request.setAttribute("activePage", "contact");
%>
<%@ include file="fragments/header.jspf" %>
<main id="main" class="site-wrap inner-page">
    <section class="info-hero">
        <span class="eyebrow"><span class="live-dot"></span> Get in touch</span>
        <h1>Have a question?</h1>
        <p>Join the conversation on a lesson or suggest a topic in its YouTube comments.</p>
    </section>
    <section class="info-card">
        <span class="section-kicker">LESSON DISCUSSION</span>
        <h2>Ask or suggest a topic</h2>
        <p class="page-copy">Choose a related video from the library, open it on YouTube and leave your question or suggestion in the comments.</p>
        <a class="primary-link" href="${pageContext.request.contextPath}/index#library">Find a video →</a>
    </section>
</main>
<%@ include file="fragments/footer.jspf" %>

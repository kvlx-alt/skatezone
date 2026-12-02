<%-- Pie de página: se agrega con la acción jsp:include --%>
<%@ page contentType="text/html;charset=UTF-8" %>
<footer class="bg-carbon text-white py-3 mt-auto">
    <div class="container small">
        <span class="logo fs-6">SkateZone</span> · Tienda de skateboarding en Colombia ·
        Módulo web de productos (servlets y JSP) · <%= java.time.Year.now() %>
    </div>
</footer>

async function updateReview(id) {
    const name = document.getElementById(`name-${id}`).value;
    const content = document.getElementById(`content-${id}`).value;
    const visible = document.getElementById(`visible-${id}`).value;

    const formData = new FormData();
    formData.append("id", id);
    formData.append("name", name);
    formData.append("content", content);
    formData.append("visible", visible);

    const response = await fetch(`${API_BASE}admin_update_review.php`, {
        method: "POST",
        body: formData
    });

    const result = await response.json();
    if (result.status === "success") {
        alert("Reseña actualizada correctamente.");
    } else {
        alert("Error al actualizar: " + result.message);
    }

    fetchReviews(); // recargar
}
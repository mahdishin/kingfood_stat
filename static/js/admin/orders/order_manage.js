/* ==========================================================
   KINGFOOD | RESTAURANT, PERSIAN FOOD & BAKERY | KINGFOOD.CA
========================================================== */

function updateStatus(orderId, newStatus, confirmText) {
    Swal.fire({
        title: confirmText,
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Yes",
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
    }).then((result) => {
        if (result.isConfirmed) {
            fetch(`/orders/management/update_order_status/${orderId}/${newStatus}/`)
            .then(response => {
                if (response.ok) {
                    Swal.fire("Success", "Order status updated.", "success")
                        .then(() => location.reload());
                } else {
                    Swal.fire("Error", "Failed to update status.", "error");
                }
            }).catch(() => {
                Swal.fire("Error", "Network error occurred.", "error");
            });
        }
    });
}

function cancelOrder(orderId) {
    Swal.fire({
        title: "Cancel this order?",
        text: "This action cannot be undone.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, cancel"
    }).then((result) => {
        if (result.isConfirmed) {
            fetch(`/orders/management/cancel_order/${orderId}/`)
            .then(response => {
                if (response.ok) {
                    Swal.fire("Cancelled", "Order has been cancelled.", "success")
                        .then(() => location.reload());
                }
            }).catch(() => {
                Swal.fire("Error", "Failed to cancel order.", "error");
            });
        }
    });
}

function viewInfo(orderId) {
    window.location.href = `/orders/management/order_info/${orderId}/`;
}

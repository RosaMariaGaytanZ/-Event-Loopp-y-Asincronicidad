const orderList = document.getElementById('orderList');
const addOrderBtn = document.getElementById('addOrderBtn');

let orderId = 1; // Para identificar los pedidos

addOrderBtn.addEventListener('click', () => {
    const order = { id: orderId++, status: 'En Proceso' };
    addOrder(order);
    processOrder(order);
});

function addOrder(order) {
    const listItem = document.createElement('li');
    listItem.id = `order-${order.id}`;
    listItem.textContent = `Pedido #${order.id}: ${order.status}`;
    orderList.appendChild(listItem);
}

function updateOrderStatus(order, status) {
    const listItem = document.getElementById(`order-${order.id}`);
    if (listItem) {
        listItem.textContent = `Pedido #${order.id}: ${status}`;
    }
}

async function processOrder(order) {
    const tiempoPreparacion = Math.floor(Math.random() * 3000) + 2000;
    const simularEspera = () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve();
            }, tiempoPreparacion);
        });
    };

    try {
       
        await simularEspera();
        updateOrderStatus(order, 'Completado ✅');
    } catch (error) {
        console.error(`Error al procesar el pedido #${order.id}:`, error);
    }
    
}
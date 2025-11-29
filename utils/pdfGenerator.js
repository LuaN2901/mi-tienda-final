const PDFDocument = require('pdfkit');

module.exports = (order, items, res) => {
    const doc = new PDFDocument();

    // Configurar respuesta http para que se descargue como archivo
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=ticket-${order.id}.pdf`);

    doc.pipe(res);

    // --- DISEÑO DEL PDF ---
    
    // Encabezado
    doc.fontSize(20).text('Comprobante de Compra', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Tienda Tech Node.js`);
    doc.text(`Fecha: ${new Date(order.date).toLocaleString()}`);
    doc.text(`Orden ID: #${order.id}`);
    doc.moveDown();
    doc.text('-------------------------------------------------------');
    
    // Tabla de productos
    doc.moveDown();
    items.forEach(item => {
        const price = Number(item.price); 
        const quantity = item.quantity;
        const totalItem = price * quantity;
        doc.text(`${item.name}`);
        doc.text(`Cant: ${item.quantity} x $${item.price} = $${totalItem.toFixed(2)}`, { indent: 20 });
        doc.moveDown(0.5);
    });

    doc.text('-------------------------------------------------------');
    doc.moveDown();
    
    // Total
   doc.fontSize(16).text(`TOTAL PAGADO: $${Number(order.total).toFixed(2)}`, { align: 'right' });
    
    // Pie de página
    doc.moveDown(2);
    doc.fontSize(10).text('Gracias por su compra.', { align: 'center' });

    doc.end();
};
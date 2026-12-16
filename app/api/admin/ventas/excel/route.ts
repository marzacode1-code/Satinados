import ExcelJS from "exceljs";
import { isAdmin } from "@/lib/auth";
import { getOrdersWithItems } from "@/lib/queries";

/**
 * GET /api/admin/ventas/excel
 * Descarga un Excel (.xlsx) con las ventas: una fila por producto vendido,
 * con día, hora, cliente, producto, cantidad, monto y estado.
 * Protegido: requiere sesión de administrador.
 */

export const runtime = "nodejs";

const ESTADO: Record<string, string> = {
  APPROVED: "Pagado",
  PENDING: "Pendiente",
  DECLINED: "Rechazado",
  VOIDED: "Anulado",
  ERROR: "Error",
};

export async function GET() {
  if (!(await isAdmin())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }

  const data = await getOrdersWithItems(1000);

  const wb = new ExcelJS.Workbook();
  wb.creator = "Satinados Kush House";
  const ws = wb.addWorksheet("Ventas");

  ws.columns = [
    { header: "Día", key: "dia", width: 12 },
    { header: "Hora", key: "hora", width: 10 },
    { header: "Referencia", key: "ref", width: 16 },
    { header: "Cliente", key: "cliente", width: 26 },
    { header: "Teléfono", key: "tel", width: 14 },
    { header: "Ciudad", key: "ciudad", width: 16 },
    { header: "Producto", key: "producto", width: 30 },
    { header: "Cantidad", key: "cantidad", width: 10 },
    { header: "Precio unit.", key: "precio", width: 14 },
    { header: "Monto", key: "monto", width: 14 },
    { header: "Estado", key: "estado", width: 12 },
    { header: "Transportadora", key: "transportadora", width: 16 },
  ];

  // Encabezado con estilo de marca (negro + texto miel)
  ws.getRow(1).font = { bold: true, color: { argb: "FFFDB813" } };
  ws.getRow(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF0E0E0E" },
  };
  ws.getRow(1).height = 20;

  for (const { order, items } of data) {
    const d = new Date(order.createdAt);
    const dia = d.toLocaleDateString("es-CO");
    const hora = d.toLocaleTimeString("es-CO", {
      hour: "2-digit",
      minute: "2-digit",
    });
    const lines = items.length > 0 ? items : [null];
    for (const it of lines) {
      ws.addRow({
        dia,
        hora,
        ref: order.reference,
        cliente: order.customerName,
        tel: order.customerPhone,
        ciudad: order.city,
        producto: it ? it.productName : "—",
        cantidad: it ? it.quantity : "",
        precio: it ? it.unitPrice : "",
        monto: it ? it.unitPrice * it.quantity : order.total,
        estado: ESTADO[order.status] ?? order.status,
        transportadora: order.carrier ?? "—",
      });
    }
  }

  // Formato de moneda (COP) en precio y monto
  ["I", "J"].forEach((col) => {
    ws.getColumn(col).numFmt = '"$"#,##0';
  });

  const buf = await wb.xlsx.writeBuffer();
  const fecha = new Date().toISOString().slice(0, 10);
  return new Response(buf, {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="ventas-satinados-${fecha}.xlsx"`,
    },
  });
}

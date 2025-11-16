import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useState } from "react";

function ReportView() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const API_URL =
    "http://expense-tracker-backend-env.eba-csjmi2aj.us-east-2.elasticbeanstalk.com/api";

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_URL}/expenses/report`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      setReport(data);
    } catch (error) {
      console.error("Error generating report:", error);
    } finally {
      setLoading(false);
    }
  };

  const downloadCSV = () => {
    if (!report || !report.data) return;

    const headers = ["ID", "Amount", "Category", "Description", "Date"];
    const rows = report.data.map((e) =>
      [e.id, e.amount, e.category, e.description, e.date].join(",")
    );

    const csvContent = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `expense_report_${Date.now()}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const downloadPDF = () => {
    if (!report || !report.data) return;

    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Expense Report", 14, 15);

    const generatedAt = new Date(report.generatedAt).toLocaleString();
    doc.setFontSize(11);
    doc.text(`Generated At: ${generatedAt}`, 14, 25);
    doc.text(`Total Records: ${report.totalExpenses}`, 14, 32);

    const totalAmount = report.data.reduce((sum, e) => sum + e.amount, 0);

    const tableColumn = ["ID", "Amount", "Category", "Description", "Date"];
    const tableRows = report.data.map((e) => [
      e.id,
      `$${e.amount.toFixed(2)}`,
      e.category,
      e.description,
      e.date,
    ]);

    autoTable(doc, {
      startY: 40,
      head: [tableColumn],
      body: tableRows,
    });

    const finalY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(12);
    doc.text(`Total Expense Amount: $${totalAmount.toFixed(2)}`, 14, finalY);

    doc.save(`expense_report_${Date.now()}.pdf`);
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Expense Report</h2>
      <button onClick={handleGenerateReport} disabled={loading}>
        {loading ? "Generating..." : "Generate Report"}
      </button>

      {report && (
        <div style={{ marginTop: "20px" }}>
          <p>Generated At: {new Date(report.generatedAt).toLocaleString()}</p>
          <p>Total Expenses: {report.totalExpenses}</p>

          <button onClick={downloadCSV}>Download as CSV</button>
          <button onClick={downloadPDF} style={{ marginLeft: "10px" }}>
            Download as PDF
          </button>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Description</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {report.data.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.id}</td>
                  <td>${expense.amount.toFixed(2)}</td>
                  <td>{expense.category}</td>
                  <td>{expense.description}</td>
                  <td>{expense.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ReportView;

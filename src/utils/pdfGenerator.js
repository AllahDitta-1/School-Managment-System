import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable'; // 1. Import it as a variable

export const generatePDF = (title, columns, data, fileName = "report.pdf") => {
  try {
    // 2. Create Instance
    const doc = new jsPDF();

    // 3. Header
    doc.setFontSize(18);
    doc.text(title, 14, 22);
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 30);

    // 4. Call autoTable directly on the doc instance
    // (In some versions, you might need to call autoTable(doc, options))
    autoTable(doc, {
      head: [columns],
      body: data,
      startY: 35,
      theme: 'grid',
      headStyles: { 
        fillColor: [63, 81, 181], 
        textColor: 255,
        fontStyle: 'bold'
      },
      styles: { fontSize: 9, cellPadding: 3 }
    });

    // 5. Save
    doc.save(fileName);
    
  } catch (error) {
    console.error("PDF Generation Error:", error);
    alert("Failed to generate PDF. Check console.");
  }
};
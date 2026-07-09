import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function DownloadButton() {
  const downloadResume = async () => {
    const resume = document.getElementById("resume");

    if (!resume) {
      alert("Resume section not found!");
      return;
    }

    try {
      const canvas = await html2canvas(resume, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF("p", "mm", "a4");

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save("Resume.pdf");
    } catch (error) {
      console.error(error);
      alert(error?.message || error?.toString());
    }
  };

  return (
    <button
      onClick={downloadResume}
      className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
    >
      Download PDF
    </button>
  );
}

export default DownloadButton;
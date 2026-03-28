import jsPDF from "jspdf";

const downloadTicket = (event) => {
  const user = JSON.parse(localStorage.getItem("user"));

  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("🎟️ EVENT TICKET", 20, 20);

  doc.setFontSize(12);
  doc.text(`Event: ${event.title}`, 20, 40);
  doc.text(`Name: ${user.name}`, 20, 50);
  doc.text(`Email: ${user.email}`, 20, 60);
  doc.text(`Date: ${event.date}`, 20, 70);
  doc.text(`Location: ${event.location}`, 20, 80);

  doc.save(`${event.title}_ticket.pdf`);
};
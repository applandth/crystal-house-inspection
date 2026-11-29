// ใส่ที่อยู่ Web app ที่ได้จาก Apps Script (ลงท้ายด้วย /exec) ระหว่างเครื่องหมายคำพูด
window.APP_CONFIG = {
  apiUrl: "",      // ตัวอย่าง: "https://script.google.com/macros/s/AKfy.../exec"
  openAccess: true, // true = ไม่ต้องใส่รหัส (ผู้ดูแลเข้าด้วยลิงก์ต่อท้าย #admin)
  pollSec: 12      // ดึงข้อมูลใหม่ทุกกี่วินาที
};

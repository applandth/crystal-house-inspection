// ใส่ที่อยู่ Web app ที่ได้จาก Apps Script (ลงท้ายด้วย /exec) ระหว่างเครื่องหมายคำพูด
window.APP_CONFIG = {
  apiUrl: "https://script.google.com/macros/s/AKfycbz0Zg-VnqJApVcsBU3PxlryM_kpPfZqFJq4Tpc6qLH0HJEQ7tq_DdagQf9kcNq_Ews-/exec",      // ตัวอย่าง: "https://script.google.com/macros/s/AKfy.../exec"
  openAccess: true, // ทุกคนที่มีลิงก์แก้ไขได้หมด ไม่ต้องใส่รหัส
  pollSec: 12      // ดึงข้อมูลใหม่ทุกกี่วินาที
};

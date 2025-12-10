
async function submitData() {
    const sid = document.getElementById('sid').value;
    const status = document.getElementById('status').value;

    if (!sid) {
        alert("กรุณากรอกรหัสนักเรียน");
        return;
    }

    const payload = { sid, status };

    const res = await fetch('YOUR_GOOGLE_APPS_SCRIPT_WEB_URL', {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify(payload)
    });

    alert("ส่งข้อมูลสำเร็จ");
}

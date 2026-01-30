async function sendEmails() {
  const data = {
    smtpEmail: document.getElementById("smtpEmail").value,
    smtpPass: document.getElementById("smtpPass").value,
    leads: document.getElementById("leads").value.split("\n"),
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value
  };

  const res = await fetch("/api/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const result = await res.json();
  alert(result.status);
}

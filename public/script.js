function generate() {
  const nama = document.getElementById("nama").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const jenis = document.getElementById("jenis").value;

  if (!nama || !phone) {
    alert("Nama dan Nomor WA wajib diisi!");
    return;
  }

  // BASE URL (silakan tambah / ubah di sini)
  const baseUrls = {
    arini: "https://arini-wedding.vercel.app/",
    badri: "https://badri-wedding.vercel.app/"
  };

  const encodedName = encodeURIComponent(nama);
  const finalLink = `${baseUrls[jenis]}?to=${encodedName}`;

  document.getElementById("link").value = finalLink;

  const message = `Dengan segala hormat, kami bermaksud
mengundang Bapak/Ibu/Saudara/i *${nama}* untuk menghadiri acara kami.

*Berikut link undangan kami.* untuk informasi lebih lengkap mengenai acara dapat diakses melalui tautan berikut:

${finalLink}

Kami berharap Bapak/Ibu/Saudara/i dapat meluangkan waktu untuk menghadiri acara kami

*Mohon maaf undangan ini hanya disampaikan melalui pesan ini*

Terima kasih atas perhatiannya.`;

  const waLink = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  const waBtn = document.getElementById("waBtn");
  waBtn.href = waLink;
}

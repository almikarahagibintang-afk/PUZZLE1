/**
 * TERMINAL PROTOCOL v3301
 * Ketik jawabannya langsung di Console!
 */

// 1. Fungsi buat ngecek jawaban (Panggil di Console)
function login(password) {
    // Kita ubah input ke string dulu biar aman
    let input = password.toString();
    
    // Logika Reverse + ASCII Shift (+5)
    let step1 = input.split("").reverse().join(""); 
    let cipher = "";
    for (let i = 0; i < step1.length; i++) {
        cipher += String.fromCharCode(step1.charCodeAt(i) + 5);
    }

    // Cek apakah hasilnya "6588"
    if (cipher === "6588") {
        console.log("%c[SUCCESS] ACCESS GRANTED!", "color: cyan; font-weight: bold;");
        console.log("FLAG: {GENESIS_FOUND_IN_TERMINAL}");
        return "Berhasil masuk, Mik!";
    } else {
        console.error("[ERROR] WRONG PASSWORD. RE-TRACE CIPHER...");
        return "Salah, coba lagi!";
    }
}

// 2. Petunjuk awal saat web dibuka
console.log("--- SYSTEM INITIALIZED ---");
console.log("Target Cipher: 6588");
console.log("Cara Jawab: Ketik login(angkanya) lalu tekan Enter.");
console.log("Contoh: login(1234)");

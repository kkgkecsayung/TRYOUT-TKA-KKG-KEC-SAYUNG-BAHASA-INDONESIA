// Isi API_URL dengan URL Supabase Edge Function setelah deployment.
const API_URL = "https://nwtpsdwpvrowweuxlkse.supabase.co/functions/v1/tryout-api";
const $ = (id) => document.getElementById(id);

// Pengaturan Sertifikat
const KKM_SERTIFIKAT = 75; // Batas minimal nilai untuk mendapat sertifikat
const TEMPLATE_SERTIFIKAT = "template-sertifikat.png"; // Nama file gambar sertifikat di repositori

// Pemilihan paket soal.
const tryoutMenu = $("tryoutMenu");
const loginCard = $("loginCard");
let selectedTryout = 1;
let activeQuestions = window.TRYOUT_QUESTIONS;

function chooseTryout(number) {
 selectedTryout = number;
  if (number === 4) {
    activeQuestions = window.TRYOUT_QUESTIONS_PAKET_4;
  } else if (number === 3) {
    activeQuestions = window.TRYOUT_QUESTIONS_PAKET_3;
  } else if (number === 2) {
    activeQuestions = window.TRYOUT_QUESTIONS_PAKET_2;
  } else {
    activeQuestions = window.TRYOUT_QUESTIONS;
  }

  if (!Array.isArray(activeQuestions) || activeQuestions.length !== 30) {
    alert("Bank soal Tryout " + number + " belum termuat dengan benar.");
    return;
  }

  $("loginTitle").textContent = "Masuk Tryout " + number;
  tryoutMenu.classList.add("hidden");
  loginCard.classList.remove("hidden");
  loginCard.scrollIntoView({ behavior: "smooth", block: "start" });
}

$("selectTryout1")?.addEventListener("click", () => chooseTryout(1));
$("selectTryout2")?.addEventListener("click", () => chooseTryout(2));
$("selectTryout3")?.addEventListener("click", () => chooseTryout(3));
$("selectTryout4")?.addEventListener("click", () => chooseTryout(4));

$("backToMenu")?.addEventListener("click", () => {
  loginCard.classList.add("hidden");
  tryoutMenu.classList.remove("hidden");
  tryoutMenu.scrollIntoView({ behavior: "smooth", block: "start" });
});


let attemptId = null, 
    answers = Array(30).fill(null), 
    current = 0, 
    seconds = 3600, 
    timerId = null, 
    submitting = false, 
    startedAt = 0;

function showMessage(id, text, isError=true){ 
  const el=$(id); 
  el.textContent=text; 
  el.style.color=isError?"#b91c1c":"#166534"; 
}

async function api(payload){
  if(API_URL.startsWith("GANTI_")) throw new Error("Website belum dikonfigurasi. Ikuti panduan README.md.");
  const res=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
  const data=await res.json().catch(()=>({error:"Respons server tidak valid."}));
  if(!res.ok) throw new Error(data.error||"Permintaan gagal.");
  return data;
}

$("startForm").addEventListener("submit",async(e)=>{
 e.preventDefault();
 const name=$("studentName").value.trim(), school=$("school").value.trim(), attendance=Number($("attendance").value), password=$("studentPassword").value;
 if(!name||!school||!Number.isInteger(attendance)||attendance<1||attendance>99||!password) return;
 const btn=$("startForm").querySelector("button");btn.disabled=true;showMessage("loginMessage","Memeriksa identitas dan password...",false);
 try{
   const data=await api({action:"start",name,school,attendance,password,tryoutNumber:selectedTryout});
   attemptId=data.attemptId; startedAt=Date.now();
   $("who").textContent=`${name} · ${school} · Absen ${attendance}`;
   $("loginCard").classList.add("hidden");$("quizCard").classList.remove("hidden");
   renderQuestion(); renderNav(); updateProgress(); timerId=setInterval(tick,1000);
 }catch(err){showMessage("loginMessage",err.message);}
 finally{btn.disabled=false;}
});

function tick(){seconds--; if(seconds<=0){seconds=0;updateTimer();clearInterval(timerId);submitQuiz(true);return;}updateTimer();}
function updateTimer(){const m=String(Math.floor(seconds/60)).padStart(2,"0"),s=String(seconds%60).padStart(2,"0");$("timer").textContent=`${m}:${s}`;if(seconds<=300)$("timer").style.background="#fee2e2";}

function renderQuestion(){
 const item = activeQuestions[current];

const passageBox = $("passageBox");

if (passageBox) {
  passageBox.innerHTML = "";

  if (item.passage) {
    // Membuat judul bacaan
    const title = document.createElement("h3");
    title.textContent = item.passageTitle || "Bacaan";

    // Membuat isi bacaan
    const content = document.createElement("div");
    content.textContent = item.passage;

    // Menampilkan judul dan isi bacaan
    passageBox.appendChild(title);
    passageBox.appendChild(content);

    passageBox.classList.remove("hidden");
  } else {
    passageBox.classList.add("hidden");
  }
}

 $("questionCount").textContent = `Soal ${current + 1} dari 30`; 
 $("questionText").style.whiteSpace = "pre-line";
 $("questionText").textContent = item.text || item.q;
 
 const box = $("choices");
 box.replaceChildren();

 if (item.type === "single" || !item.type) {
   const options = item.options || item.a;
   const labels = ["A", "B", "C", "D"];
   options.forEach((choice, i) => {
     const label = document.createElement("label");
     label.className = "choice" + (answers[current] === i ? " selected" : "");
     
     const input = document.createElement("input");
     input.type = "radio";
     input.name = "answer";
     input.value = i;
     input.checked = answers[current] === i;
     
     input.addEventListener("change", () => {
       answers[current] = i;
       renderQuestion();
       renderNav();
       updateProgress();
     });
     
     const span = document.createElement("span");
     span.textContent = `${labels[i]}. ${choice}`;
     label.append(input, span);
     box.append(label);
   });
 } 
 else if (item.type === "multiple") {
   if (!Array.isArray(answers[current])) answers[current] = [];
   const labels = ["A", "B", "C", "D"];
   
   item.options.forEach((choice, i) => {
     const label = document.createElement("label");
     const isChecked = answers[current].includes(i);
     label.className = "choice" + (isChecked ? " selected" : "");
     
     const input = document.createElement("input");
     input.type = "checkbox";
     input.value = i;
     input.checked = isChecked;
     
     input.addEventListener("change", () => {
       if (input.checked) {
         if (!answers[current].includes(i)) answers[current].push(i);
       } else {
         answers[current] = answers[current].filter(idx => idx !== i);
       }
       renderQuestion();
       renderNav();
       updateProgress();
     });
     
     const span = document.createElement("span");
     span.textContent = `${labels[i]}. ${choice}`;
     label.append(input, span);
     box.append(label);
   });
 } 
 else if (item.type === "true_false" || item.type === "fact_opinion") {
   if (typeof answers[current] !== "object" || answers[current] === null || Array.isArray(answers[current])) {
     answers[current] = {};
   }

   const isTrueFalse = item.type === "true_false";
   const col1Header = "Pernyataan";
   const col2Header = isTrueFalse ? "Benar" : "Fakta";
   const col3Header = isTrueFalse ? "Salah" : "Opini";

   const table = document.createElement("table");
   table.style.width = "100%";
   table.style.borderCollapse = "collapse";
   table.style.marginTop = "10px";

   table.innerHTML = `
     <thead>
       <tr style="background:#f1f5f9; text-align:left;">
         <th style="padding:8px; border:1px solid #cbd5e1;">${col1Header}</th>
         <th style="padding:8px; border:1px solid #cbd5e1; text-align:center; width:80px;">${col2Header}</th>
         <th style="padding:8px; border:1px solid #cbd5e1; text-align:center; width:80px;">${col3Header}</th>
       </tr>
     </thead>
   `;

   const tbody = document.createElement("tbody");
   item.statements.forEach((st, i) => {
     const tr = document.createElement("tr");
     
     const tdStatement = document.createElement("td");
     tdStatement.style.padding = "8px";
     tdStatement.style.border = "1px solid #cbd5e1";
     tdStatement.textContent = st.statement;

     const tdOpt1 = document.createElement("td");
     tdOpt1.style.padding = "8px";
     tdOpt1.style.border = "1px solid #cbd5e1";
     tdOpt1.style.textAlign = "center";
     const radio1 = document.createElement("input");
     radio1.type = "radio";
     radio1.name = `statement_${current}_${i}`;
     radio1.value = col2Header;
     radio1.checked = answers[current][i] === col2Header;

     radio1.addEventListener("change", () => {
       answers[current][i] = col2Header;
       renderNav();
       updateProgress();
     });
     tdOpt1.append(radio1);

     const tdOpt2 = document.createElement("td");
     tdOpt2.style.padding = "8px";
     tdOpt2.style.border = "1px solid #cbd5e1";
     tdOpt2.style.textAlign = "center";
     const radio2 = document.createElement("input");
     radio2.type = "radio";
     radio2.name = `statement_${current}_${i}`;
     radio2.value = col3Header;
     radio2.checked = answers[current][i] === col3Header;

     radio2.addEventListener("change", () => {
       answers[current][i] = col3Header;
       renderNav();
       updateProgress();
     });
     tdOpt2.append(radio2);

     tr.append(tdStatement, tdOpt1, tdOpt2);
     tbody.append(tr);
   });

   table.append(tbody);
   box.append(table);
 }

 $("prevBtn").disabled = current === 0;
 $("nextBtn").disabled = current === 29;
 renderNav();
}

function isAnswered(a, item) {
  if (a === null || a === undefined) return false;
  if (typeof a === "number") return true;
  if (Array.isArray(a)) return a.length > 0;
  if (typeof a === "object") {
    const totalStatements = item && item.statements ? item.statements.length : 0;
    return Object.keys(a).length === totalStatements;
  }
  return false;
}

function renderNav(){
  const box=$("questionNav");
  box.replaceChildren();
  answers.forEach((a,i)=>{
    const item = activeQuestions[i];
    const answered = isAnswered(a, item);
    const b=document.createElement("button");
    b.type="button";
    b.className="navBtn"+(answered?" answered":"")+(i===current?" current":"");
    b.textContent=i+1;
    b.setAttribute("aria-label",`Buka soal ${i+1}`);
    b.addEventListener("click",()=>{current=i;renderQuestion();});
    box.append(b);
  });
}

function updateProgress(){
  const count = answers.filter((a, i) => isAnswered(a, activeQuestions[i])).length;
  $("progressBar").style.width=(count/30*100)+"%";
  $("quizMessage").textContent=`${count} dari 30 soal telah dijawab.`;
  $("quizMessage").style.color="#64748b";
}

$("prevBtn").addEventListener("click",()=>{if(current>0){current--;renderQuestion();}});
$("nextBtn").addEventListener("click",()=>{if(current<29){current++;renderQuestion();}});
$("submitBtn").addEventListener("click",()=>submitQuiz(false));


function getAnswerLabel(item, answer) {
  const letters = ["A", "B", "C", "D"];
  if (item.type === "single") {
    return `${letters[item.answer]}. ${item.options[item.answer]}`;
  }
  if (item.type === "multiple") {
    return item.answer.map(i => `${letters[i]}. ${item.options[i]}`).join("; ");
  }
  if (item.type === "true_false" || item.type === "fact_opinion") {
    return item.statements.map((st, i) => `${String.fromCharCode(65+i)}. ${st.statement} — ${item.answer[i]}`).join("\n");
  }
  return "";
}

function answerIsCorrect(item, userAnswer) {
  if (item.type === "single") return userAnswer === item.answer;
  if (item.type === "multiple") {
    if (!Array.isArray(userAnswer)) return false;
    const given = [...userAnswer].sort((a,b) => a-b);
    const key = [...item.answer].sort((a,b) => a-b);
    return given.length === key.length && given.every((value, i) => value === key[i]);
  }
  if (item.type === "true_false" || item.type === "fact_opinion") {
    if (!userAnswer || typeof userAnswer !== "object" || Array.isArray(userAnswer)) return false;
    return item.answer.every((value, i) => userAnswer[i] === value);
  }
  return false;
}

function getUserAnswerLabel(item, userAnswer) {
  const letters = ["A", "B", "C", "D"];
  if (userAnswer === null || userAnswer === undefined ||
      (Array.isArray(userAnswer) && userAnswer.length === 0) ||
      (typeof userAnswer === "object" && !Array.isArray(userAnswer) && Object.keys(userAnswer).length === 0)) {
    return "Belum dijawab";
  }
  if (item.type === "single") {
    return Number.isInteger(userAnswer) && item.options[userAnswer] !== undefined
      ? `${letters[userAnswer]}. ${item.options[userAnswer]}` : "Belum dijawab";
  }
  if (item.type === "multiple") {
    return userAnswer.map(i => `${letters[i]}. ${item.options[i]}`).join("; ");
  }
  if (item.type === "true_false" || item.type === "fact_opinion") {
    return item.statements.map((st, i) => `${String.fromCharCode(65+i)}. ${userAnswer[i] || "Belum dijawab"}`).join("; ");
  }
  return "Belum dijawab";
}

function renderReview() {
  const reviewList = $("reviewList");
  if (!reviewList) return;
  reviewList.replaceChildren();

  activeQuestions.forEach((item, index) => {
    const correct = answerIsCorrect(item, answers[index]);
    const card = document.createElement("article");
    card.className = `review-item ${correct ? "review-correct" : "review-incorrect"}`;

    const heading = document.createElement("h4");
    heading.textContent = `Soal ${index + 1} · ${correct ? "Benar" : "Perlu dipelajari lagi"}`;

    const question = document.createElement("p");
    question.className = "review-question";
    question.textContent = item.text;

    const userAnswer = document.createElement("p");
    userAnswer.textContent = `Jawaban Anda: ${getUserAnswerLabel(item, answers[index])}`;

    const key = document.createElement("p");
    key.textContent = `Kunci jawaban: ${getAnswerLabel(item, answers[index])}`;

    const explanation = document.createElement("p");
    explanation.textContent = `Pembahasan: ${item.explanation}`;

    card.append(heading, question, userAnswer, key, explanation);
    reviewList.append(card);
  });
}

// Fungsi membuat dan mengunduh sertifikat PDF sesuai koordinat template KKG Sayung
function downloadCertificate(studentName, schoolName, score, tryoutNumber) {
  if (!window.jspdf) {
    alert("Library PDF belum siap. Pastikan koneksi internet aktif dan muat ulang halaman.");
    return;
  }

  const { jsPDF } = window.jspdf;
  // Ukuran halaman disesuaikan dengan rasio gambar template (280mm x 210mm / rasio 4:3)
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: [280, 210]
  });

  const img = new Image();
  img.src = TEMPLATE_SERTIFIKAT;

  img.onload = function () {
    // Masukkan gambar memenuhi seluruh halaman sertifikat
    doc.addImage(img, "PNG", 0, 0, 280, 210);

    // 1. Nama Siswa (Tengah di bawah tulisan "Diberikan Kepada :")
    doc.setFont("times", "bold");
    doc.setFontSize(26);
    doc.setTextColor(25, 35, 55);
    doc.text(studentName.toUpperCase(), 140, 88.5, { align: "center" });

    // 2. Asal Sekolah (Di samping kanan tulisan "Asal Sekolah :")
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(30, 30, 30);
    doc.text(schoolName, 118, 98.8);

    // 3. Mata Pelajaran (Di samping kanan tulisan "Mata Pelajaran :")
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    doc.text("Bahasa Indonesia", 141.5, 114.2);

    // 4. Paket (Di samping kanan tulisan "Paket :")
    doc.text(`Tryout ${tryoutNumber}`, 134.5, 119.2);

    // 5. Skor / Nilai (Di dalam kotak sebelah kanan tulisan "Skor / Nilai :")
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13.5);
    doc.setTextColor(180, 25, 25);
    doc.text(`${score} / 100`, 136.5, 148.0);

    // Unduh file PDF otomatis
    const safeName = studentName.replace(/[^a-zA-Z0-9]/g, "_");
    doc.save(`Sertifikat_TKA_Paket${tryoutNumber}_${safeName}.pdf`);
  };

  img.onerror = function () {
    alert(`Gagal memuat gambar "${TEMPLATE_SERTIFIKAT}". Pastikan file gambar sudah diunggah ke repositori GitHub.`);
  };
}

async function submitQuiz(auto=false){
 if(submitting||!attemptId)return;
 if(!auto){
   const blank = answers.filter((a, i) => !isAnswered(a, activeQuestions[i])).length;
   if(!confirm(blank?`Masih ada ${blank} soal belum lengkap/kosong. Kumpulkan sekarang?`:"Yakin ingin mengumpulkan jawaban?"))return;
 }
 submitting=true;clearInterval(timerId);$("submitBtn").disabled=true;showMessage("quizMessage","Mengirim jawaban...",false);
 try{
   const elapsed=Math.max(0,Math.floor((Date.now()-startedAt)/1000));
   const result=await api({action:"submit",attemptId,answers,elapsedSeconds:elapsed,tryoutNumber:selectedTryout});
   $("quizCard").classList.add("hidden");$("resultCard").classList.remove("hidden");
   $("resultText").textContent=`Terima kasih, ${result.name}. Nilai Anda: ${result.score}/100 (${result.correct}/30 jawaban benar).`;

   // Pengecekan nilai tinggi untuk menampilkan ucapan selamat & tombol download sertifikat
   const certBox = $("certificateBox");
   const downloadBtn = $("downloadCertBtn");
   if (certBox && downloadBtn) {
     if (Number(result.score) >= KKM_SERTIFIKAT) {
       certBox.classList.remove("hidden");
       const schoolName = $("school").value.trim();
       downloadBtn.onclick = () => downloadCertificate(result.name, schoolName, result.score, selectedTryout);
     } else {
       certBox.classList.add("hidden");
     }
   }

   renderReview();
 }catch(err){
   submitting=false;$("submitBtn").disabled=false;showMessage("quizMessage",err.message);
   if(seconds>0)timerId=setInterval(tick,1000);
 }
}

updateTimer();

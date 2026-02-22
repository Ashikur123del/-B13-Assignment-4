// ১. HTML এলিমেন্টগুলো সিলেক্ট করা (DOM Selection)
const jobContainer = document.getElementById("jobContainer");
const emptyState = document.getElementById("emptyState");

// কাউন্টার এবং স্ট্যাটাস টেক্সট এলিমেন্ট
const totalCount = document.getElementById("totalCount");
const interviewCount = document.getElementById("interviewCount");
const rejectedCount = document.getElementById("rejectedCount");
const jobNumber = document.getElementById("jobNumber");

// ফিল্টারিং বাটনগুলো
const allBtn = document.getElementById("allBtn");
const interviewBtn = document.getElementById("interviewBtn");
const rejectedBtn = document.getElementById("rejectedBtn");


// ২. জব কার্ডের বর্তমান অবস্থা অনুযায়ী কাউন্ট আপডেট করা
function updateCounts() {
  const jobs = document.querySelectorAll(".jobCard");
  let interview = 0;
  let rejected = 0;

  // প্রতিটি কার্ডের স্ট্যাটাস চেক করে সংখ্যা গণনা করা
  jobs.forEach(job => {
    const status = job.querySelector(".status").innerText.trim();
    if(status === "INTERVIEW") interview++;
    if(status === "REJECTED") rejected++;
  });

  // UI-তে নতুন সংখ্যাগুলো বসানো
  totalCount.innerText = jobs.length;
  interviewCount.innerText = interview;
  rejectedCount.innerText = rejected;
  jobNumber.innerText = jobs.length + " jobs";

  checkEmptyState();
}




// ৩. যদি কোনো জব কার্ড না থাকে তবে "Empty" মেসেজ দেখানো
function checkEmptyState() {
  const visibleJobs = [...document.querySelectorAll(".jobCard")]
    .filter(card => card.style.display !== "none");
  emptyState.classList.toggle("hidden", visibleJobs.length !== 0);
}




// ৪. অ্যাক্টিভ বাটনের স্টাইল (কালার) পরিবর্তন করা
function setActive(button){
  [allBtn, interviewBtn, rejectedBtn].forEach(btn=>{
    btn.classList.remove("bg-blue-600","text-white");
    btn.classList.add("bg-gray-200");
  });
  button.classList.remove("bg-gray-200");
  button.classList.add("bg-blue-600","text-white");
}




// ৫. বাটনের ক্লিক ইভেন্টগুলো সেটআপ করা
function setupButtons(){
  
  document.querySelectorAll(".interviewBtn").forEach(btn=>{
    btn.addEventListener("click", function(){
      const card = this.closest(".jobCard");
      const status = card.querySelector(".status");
      status.innerText = "INTERVIEW";
      status.className = "status inline-block mt-3 px-2 py-1 text-xs bg-green-100 text-green-700 rounded";
      updateCounts();
    });
  });



  // রিজেক্ট বাটন ক্লিক করলে স্ট্যাটাস আপডেট
  document.querySelectorAll(".rejectBtn").forEach(btn=>{
    btn.addEventListener("click", function(){
      const card = this.closest(".jobCard");
      const status = card.querySelector(".status");
      status.innerText = "REJECTED";
      status.className = "status inline-block mt-3 px-2 py-1 text-xs bg-red-100 text-red-700 rounded";
      updateCounts();
    });
  });




  // ডিলিট বাটন ক্লিক করলে কার্ড মুছে ফেলা
  document.querySelectorAll(".deleteBtn").forEach(btn=>{
    btn.addEventListener("click", function(){
      this.closest(".jobCard").remove();
      updateCounts();
    });
  });



  // ফিল্টার: সব জব দেখানোর জন্য
  allBtn.addEventListener("click", function(){
    setActive(this);
    document.querySelectorAll(".jobCard").forEach(card=>{
      card.style.display = "flex";
    });
    checkEmptyState();
  });



  // ফিল্টার: শুধুমাত্র ইন্টারভিউ স্ট্যাটাসের কার্ড দেখাবে
  interviewBtn.addEventListener("click", function(){
    setActive(this);
    document.querySelectorAll(".jobCard").forEach(card=>{
      const status = card.querySelector(".status").innerText.trim();
      card.style.display = status === "INTERVIEW" ? "flex" : "none";
    });
    checkEmptyState();
  });




  // ফিল্টার: শুধুমাত্র রিজেক্টেড স্ট্যাটাসের কার্ড দেখাবে
  rejectedBtn.addEventListener("click", function(){
    setActive(this);
    document.querySelectorAll(".jobCard").forEach(card=>{
      const status = card.querySelector(".status").innerText.trim();
      card.style.display = status === "REJECTED" ? "flex" : "none";
    });
    checkEmptyState();
  });
}




// ৬. পেজ লোড হওয়ার সাথে সাথে ফাংশনগুলো রান করা
document.addEventListener("DOMContentLoaded", function(){
  setupButtons();   
  updateCounts();   
});
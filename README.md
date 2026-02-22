

## Answers to Questions

### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

### 2. How do you create and insert a new element into the DOM?

### 3. What is Event Bubbling? And how does it work?

### 4. What is Event Delegation in JavaScript? Why is it useful?

### 5. What is the difference between preventDefault() and stopPropagation() methods?



১. getElementById, getElementsByClassName এবং querySelector-এর পার্থক্য

getElementById: শুধু ID দিয়ে একটি নির্দিষ্ট এলিমেন্ট খুঁজে বের করে।

getElementsByClassName: একই Class নামের সব এলিমেন্টকে একটি লিস্ট হিসেবে দেয়।

querySelector: CSS স্টাইল ব্যবহার করে id এর জন্য  class এর জন্য  শুধু প্রথম এলিমেন্টটি খুঁজে বের করে।

querySelectorAll: CSS স্টাইল ব্যবহার করে সব ম্যাচিং এলিমেন্টকে একটি লিস্ট হিসেবে দেয়।



২. নতুন এলিমেন্ট তৈরি এবং ইনসার্ট করার নিয়ম

প্রথমে document.createElement() দিয়ে এলিমেন্ট তৈরি করতে হয়, তারপর appendChild() বা prepend() ব্যবহার করে সেটিকে HTML-এর নির্দিষ্ট জায়গায় যোগ করতে হয়।



৩. Event Bubbling কী?

কোনো এলিমেন্টে ইভেন্ট যেমন: ক্লিক ঘটলে সেটি প্রথমে ওই এলিমেন্টে কাজ করে এবং তারপর ক্রমান্বয়ে তার উপরের সব প্যারেন্ট (Parent) এলিমেন্টের দিকে ছড়িয়ে 
পড়ে। একেই বাবলিং বলে।




৪. Event Delegation কী এবং কেন দরকার?

অনেকগুলো আলাদা এলিমেন্টে আলাদা লিসেনার না বসিয়ে তাদের কমন প্যারেন্ট এলিমেন্টে একটি মাত্র ইভেন্ট লিসেনার ব্যবহার করাকে ইভেন্ট ডেলিগেশন বলে। এটি কোডের পারফরম্যান্স বাড়ায় এবং মেমরি সাশ্রয় করে।



৫. preventDefault() বনাম stopPropagation()

preventDefault(): ব্রাউজারের কোনো ডিফল্ট আচরণ (যেমন: লিংকে ক্লিক করলে অন্য পেজে যাওয়া) থামিয়ে দেয়।


stopPropagation(): ইভেন্ট বাবলিং থামিয়ে দেয়, অর্থাৎ ক্লিক বা অন্য কোনো ইভেন্ট যেন উপরের প্যারেন্ট এলিমেন্টে ছড়িয়ে না যায় তা নিশ্চিত করে।

আমি কি আপনার আগের কোডটি এই Event Delegation ব্যবহার করে ছোট করে লিখে দেব?
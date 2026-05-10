// Firoz Cricket BD - Live Score App
console.log("🏏 Firoz Cricket BD Loaded Successfully");

// Auto refresh প্রতি 30 সেকেন্ডে
setTimeout(function() {
    location.reload();
}, 30000);

// লাইভ স্ট্যাটাস ব্লিঙ্ক ইফেক্ট
document.addEventListener('DOMContentLoaded', function() {
    console.log("Match data loaded");
    
    const status = document.querySelector('.status');
    if(status) {
        setInterval(function() {
            status.style.opacity = status.style.opacity == '0.5' ? '1' : '0.5';
        }, 1000);
    }
    
    // কারেন্ট টাইম দেখাও
    const header = document.querySelector('.header p');
    if(header) {
        const now = new Date();
        header.innerHTML = 'Live Score & Updates - ' + now.toLocaleTimeString('en-US');
    }
});

// script.js

// 1. Create 3D Background Hearts
function createBackground() {
    const bg = document.getElementById('bg3d');
    if (!bg) return;
    const heartEmojis = ['❤️', '💖', '✨', '🌸', '🧸', '☁️'];

    const isMobile = window.innerWidth < 600;
    const heartCount = isMobile ? 15 : 25; // ลดจำนวนในมือถือ

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        
        // สุ่มตำแหน่ง
        heart.style.left = Math.random() * 100 + 'vw';
        
        // สุ่มความเร็วและดีเลย์ให้ดูเป็นมิติ
        const duration = Math.random() * 10 + 15; // 15-25 วินาที
        const delay = Math.random() * 20;
        heart.style.animationDuration = duration + 's';
        heart.style.animationDelay = '-' + delay + 's';
        
        // ปรับขนาดให้เหมาะสมกับอุปกรณ์
        const size = isMobile ? (Math.random() * 15 + 10) : (Math.random() * 20 + 20);
        heart.style.fontSize = size + 'px';
        
        bg.appendChild(heart);
    }
}

// 2. Password Protection
function checkPassword() {
    const pwd = document.getElementById('password').value.toLowerCase();
    const error = document.getElementById('error-msg');

    // ตั้งรหัสผ่านที่นี่
    if (pwd === '170168') {
        document.getElementById('login-page').classList.remove('active');
        document.getElementById('hero-page').classList.add('active');
        generateStickers();
        generatePolaroids(); // เรียกใช้ฟังก์ชันสร้างโพลารอยด์
    } else {
        error.innerText = "รหัสผ่านไม่ถูกต้อง ลองใหม่อีกครั้งนะคนดี...";
        setTimeout(() => { error.innerText = ""; }, 3000);
    }
}

// 3. Generate Polaroid Gallery
function generatePolaroids() {
    const gallery = document.getElementById('polaroid-gallery');
    gallery.innerHTML = ''; // ล้างค่าเก่า
    
    // วนลูปสร้างรูป 1.jpg ถึง 10.jpg
    for (let i = 1; i <= 10; i++) {
        const polaroid = document.createElement('div');
        polaroid.className = 'polaroid';
        
        // สุ่มมุมเอียง -10 ถึง 10 องศา เพื่อความสวยงาม
        const randomRotation = Math.floor(Math.random() * 20) - 10;
        polaroid.style.transform = `rotate(${randomRotation}deg)`;
        
        const img = document.createElement('img');
        img.src = `img/${i}.jpg`; // เรียกไฟล์ 1.jpg, 2.jpg, ...
        img.alt = `Memory ${i}`;
        
        polaroid.appendChild(img);
        gallery.appendChild(polaroid);
    }
}

// 4. Generate Cute Stickers for Hero Page
function generateStickers() {
    const container = document.getElementById('sticker-container');
    if (!container) return;
    container.innerHTML = ''; // ล้างค่าก่อนเรนเดอร์ใหม่
    
    // คลังสติ๊กเกอร์สุดคิวท์
    const stickers = [
        '🍓', '🐰', '🌈', '🎀', '🍭', '🧁', '🦋', '🐱', '🐣', '🎈',
        '🧸', '🌸', '☁️', '🦖', '🦢', '✨', '🍪', '🍨', '🌷', '🦊',
        '🐶', '🪐', '🍄', '🍩', '🥑', '🥞', '🐾', '🍑', '🐝', '🎨'
    ];

    const isMobile = window.innerWidth < 600;
    const stickerCount = isMobile ? 30 : 50; // จัดเต็มสติ๊กเกอร์

    for (let i = 0; i < stickerCount; i++) {
        const sticker = document.createElement('div');
        sticker.className = 'sticker';
        sticker.innerText = stickers[Math.floor(Math.random() * stickers.length)];
        
        // สุ่มตำแหน่งกระจายทั่วหน้า
        sticker.style.top = Math.random() * 90 + '%';
        sticker.style.left = Math.random() * 92 + '%';
        
        // สุ่มการหน่วงเวลาให้ออกมาทีละตัว (Pop delay, Bounce delay)
        const popDelay = Math.random() * 1.5;
        const bounceDelay = Math.random() * 3;
        sticker.style.animationDelay = `${popDelay}s, ${bounceDelay}s`;
        
        // สุ่มขนาดให้ดูมีมิติ
        const size = isMobile ? (Math.random() * 1 + 1.5) : (Math.random() * 2 + 2);
        sticker.style.fontSize = size + 'rem';
        
        container.appendChild(sticker);
    }
}

// 4. Navigation
function goToGift() {
    document.getElementById('hero-page').classList.remove('active');
    document.getElementById('gift-page').classList.add('active');
}

// 5. Interactivity for Gift Box
function openGift() {
    const box = document.getElementById('gift-box');
    const letter = document.getElementById('letter');

    box.classList.add('open');
    setTimeout(() => {
        letter.classList.add('show');
    }, 600);
}

function resetPage() {
    location.reload(); // รีเฟรชหน้าเว็บกลับไปจุดเริ่มต้น
}

// Initialize
window.onload = createBackground;

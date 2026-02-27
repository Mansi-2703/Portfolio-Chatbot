// Terminal Typewriter Effect
document.addEventListener('DOMContentLoaded', () => {
    // Cyber-Kawaii Terminal script
    const textLines = [
        "booting system_core.sys ...",
        "loading AI_models.dll ... [OK] 🌸",
        "fetching user_profile : Mansi_More ...",
        "initializing portfolio rendering protocol ...",
        "> access granted! welcome 💖🚀"
    ];

    const typewriterElement = document.getElementById('typewriter');

    let lineIdx = 0;
    let charIdx = 0;
    let currentHtml = "";

    function typeWriter() {
        if (lineIdx < textLines.length) {
            let currentLine = textLines[lineIdx];

            if (charIdx < currentLine.length) {
                currentHtml += currentLine.charAt(charIdx);
                typewriterElement.innerHTML = currentHtml;
                charIdx++;

                // Tech typing speed variance
                let delay = currentLine.charAt(charIdx - 1) === ' ' ? 20 : 40 + Math.random() * 50;
                setTimeout(typeWriter, delay);
            } else {
                // End of line
                currentHtml += "<br><br><span class='prompt'>PS C:\\Users\\Mansi></span> ";
                typewriterElement.innerHTML = currentHtml;
                lineIdx++;
                charIdx = 0;
                setTimeout(typeWriter, 500); // pause before next line
            }
        }
    }

    setTimeout(typeWriter, 1200);

    // Scroll Animation (Fade In)
    const fadeElements = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });

    fadeElements.forEach(el => observer.observe(el));

    // Matrix/Falling Element Canvas Animation
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        // Mix of binary and cute symbols
        const chars = '01🌸10💖01✨'.split('');
        const fontSize = 16;
        const columns = width / fontSize;
        const drops = [];

        for (let i = 0; i < columns; i++) {
            drops[i] = Math.random() * -100; // Start off-screen
        }

        function draw() {
            // Fading background for trail effect
            ctx.fillStyle = 'rgba(255, 240, 246, 0.08)'; // Transparent pastel pink
            ctx.fillRect(0, 0, width, height);

            ctx.fillStyle = '#ffb6c1'; // Pale pink drops
            ctx.font = fontSize + 'px "Fira Code", monospace';
            ctx.textAlign = 'center';

            for (let i = 0; i < drops.length; i++) {
                // Ignore some columns to make it sparse
                if (i % 3 !== 0) continue;

                const text = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > height && Math.random() > 0.98) {
                    drops[i] = 0;
                }

                drops[i] += 0.8; // Falling speed
            }
            requestAnimationFrame(draw);
        }

        draw();
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const video = document.getElementById('mainVideo');
    const canvas = document.getElementById('colorCanvas');
    const ctx = canvas.getContext('2d');
    const textPath = document.getElementById('textPath');
    const colorBox = document.getElementById('colorBox');
    const colorText = document.getElementById('colorText');
    const videoTitle = document.getElementById('videoTitle');
    const backgroundOverlay = document.getElementById('backgroundOverlay');
    const particlesContainer = document.getElementById('particlesContainer');
    const body = document.body;
    const videoContainer = document.querySelector('.video-container');
    
    let animationId;
    let dominantColor = {r: 100, g: 150, b: 255};
    let videoFileName = "como tu";
    let lastColorUpdate = 0;
    const COLOR_UPDATE_INTERVAL = 100;
    let particles = [];
    let isAnimating = true;
    let videoShapeMask = null;
    let titleGlowInterval = null;
    
    // Nuevas variables para efectos de video
    let videoOutlinePoints = [];
    const OUTLINE_POINTS_COUNT = 50;
    let outlineParticles = [];
    
    // Crear máscara de forma del video
    function createVideoShapeMask() {
        if (videoShapeMask) return;
        
        videoShapeMask = document.createElement('div');
        videoShapeMask.className = 'video-shape-mask';
        videoContainer.appendChild(videoShapeMask);
        
        // Extraer puntos de contorno del video (simulado)
        updateVideoOutline();
        
        // Crear partículas de contorno
        createOutlineParticles();
    }
    
    function updateVideoOutline() {
        if (!video.videoWidth) return;
        
        videoOutlinePoints = [];
        const width = videoContainer.offsetWidth;
        const height = videoContainer.offsetHeight;
        
        // Crear puntos alrededor del rectángulo (simulando detección de forma)
        for (let i = 0; i < OUTLINE_POINTS_COUNT; i++) {
            const angle = (i / OUTLINE_POINTS_COUNT) * Math.PI * 2;
            const radiusX = width / 2;
            const radiusY = height / 2;
            
            // Agregar variación aleatoria para simular forma orgánica
            const variation = 0.95 + Math.random() * 0.1;
            const x = (width / 2) + Math.cos(angle) * radiusX * variation;
            const y = (height / 2) + Math.sin(angle) * radiusY * variation;
            
            videoOutlinePoints.push({x, y});
        }
        
        // Actualizar máscara SVG
        updateVideoMaskSVG();
    }
    
    function updateVideoMaskSVG() {
        if (!videoOutlinePoints.length) return;
        
        let pathData = `M ${videoOutlinePoints[0].x} ${videoOutlinePoints[0].y}`;
        
        for (let i = 1; i < videoOutlinePoints.length; i++) {
            pathData += ` L ${videoOutlinePoints[i].x} ${videoOutlinePoints[i].y}`;
        }
        
        pathData += ' Z';
        
        if (videoShapeMask) {
            videoShapeMask.style.clipPath = `polygon(${videoOutlinePoints.map(p => `${p.x}px ${p.y}px`).join(', ')})`;
        }
    }
    
    function createOutlineParticles() {
        outlineParticles.forEach(p => p.remove());
        outlineParticles = [];
        
        const particleCount = 80;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'outline-particle';
            
            // Posición inicial aleatoria alrededor del video
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.min(videoContainer.offsetWidth, videoContainer.offsetHeight) / 2;
            const x = videoContainer.offsetWidth / 2 + Math.cos(angle) * radius;
            const y = videoContainer.offsetHeight / 2 + Math.sin(angle) * radius;
            
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            
            // Tamaño y animación variables
            const size = Math.random() * 8 + 2;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            // Animación de movimiento
            const duration = Math.random() * 10 + 10;
            particle.style.animationDuration = `${duration}s`;
            
            particlesContainer.appendChild(particle);
            outlineParticles.push(particle);
        }
        
        updateOutlineParticleColors();
    }
    
    function updateOutlineParticleColors() {
        outlineParticles.forEach(particle => {
            const brightness = Math.random() * 0.7 + 0.3;
            const color = `rgba(${dominantColor.r * brightness}, ${dominantColor.g * brightness}, ${dominantColor.b * brightness}, ${Math.random() * 0.5 + 0.3})`;
            particle.style.background = color;
            particle.style.boxShadow = `0 0 ${Math.random() * 10 + 5}px ${color}`;
        });
    }
    
    // Mejorada la extracción del nombre del video
    function extractVideoFileName() {
        const videoSrc = video.querySelector('source').src;
        const videoPath = videoSrc.split('/').pop();
        const fileName = videoPath.replace(/\.[^/.]+$/, "");
        return decodeURIComponent(fileName) || "como tu";
    }
    
    // Partículas de fondo mejoradas
    function createParticles() {
        const particleCount = 40;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const size = Math.random() * 50 + 20;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            const startX = Math.random() * 100;
            const duration = Math.random() * 25 + 20;
            const delay = Math.random() * 25;
            
            particle.style.left = `${startX}%`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.animationDelay = `${delay}s`;
            
            // Efecto de profundidad
            particle.style.zIndex = Math.floor(Math.random() * 5) - 10;
            
            particlesContainer.appendChild(particle);
            particles.push(particle);
        }
    }
    
    function updateParticleColors() {
        particles.forEach(particle => {
            const alpha = Math.random() * 0.3 + 0.1;
            const color = `rgba(${dominantColor.r}, ${dominantColor.g}, ${dominantColor.b}, ${alpha})`;
            particle.style.background = `radial-gradient(circle, ${color} 0%, rgba(255,255,255,0) 70%)`;
        });
        
        if (outlineParticles.length > 0) {
            updateOutlineParticleColors();
        }
    }
    
    // Animación del título mejorada
    function updateTitleAndPaths() {
        videoFileName = extractVideoFileName();
        const displayText = videoFileName.toUpperCase();
        videoTitle.textContent = displayText;
        videoTitle.setAttribute('data-text', displayText);
        
        const path = generateNeonPath(displayText);
        textPath.setAttribute('d', path);
        textPath.style.strokeDasharray = '1500';
        textPath.style.strokeDashoffset = '1500';
        
        startDrawingAnimation();
        
        // Iniciar efecto de brillo pulsante para el título
        startTitleGlowEffect();
    }
    
    function generateNeonPath(text) {
        let path = '';
        const startX = 80;
        const startY = 180;
        let x = startX;
        const letterSpacing = 20;
        const letterHeight = 120;
        const curveFactor = 15;
        
        for (let i = 0; i < text.length; i++) {
            const char = text.charAt(i);
            
            switch(char) {
                case 'A':
                    path += `M${x},${startY+letterHeight} Q${x+15},${startY+letterHeight*0.7} ${x+30},${startY} Q${x+45},${startY+letterHeight*0.7} ${x+60},${startY+letterHeight} M${x+15},${startY+letterHeight/2} Q${x+30},${startY+letterHeight/2} ${x+45},${startY+letterHeight/2}`;
                    x += 70;
                    break;
                case 'B':
                    path += `M${x},${startY} Q${x+40},${startY} ${x+40},${startY+letterHeight/3} Q${x+40},${startY+letterHeight/2} ${x},${startY+letterHeight/2} Q${x+40},${startY+letterHeight/2} ${x+40},${startY+letterHeight*2/3} Q${x+40},${startY+letterHeight} ${x},${startY+letterHeight} Z`;
                    x += 50;
                    break;
                case 'C':
                    path += `M${x+40},${startY} Q${x},${startY} ${x},${startY+letterHeight/2} Q${x},${startY+letterHeight} ${x+40},${startY+letterHeight}`;
                    x += 50;
                    break;
                case 'D':
                    path += `M${x},${startY} L${x},${startY+letterHeight} Q${x+40},${startY+letterHeight} ${x+40},${startY} Q${x+40},${startY} ${x},${startY} Z`;
                    x += 50;
                    break;
                case 'E':
                    path += `M${x+40},${startY} L${x},${startY} L${x},${startY+letterHeight} L${x+40},${startY+letterHeight} M${x},${startY+letterHeight/2} Q${x+30},${startY+letterHeight/2} ${x+30},${startY+letterHeight/2}`;
                    x += 50;
                    break;
                case 'F':
                    path += `M${x+40},${startY} L${x},${startY} L${x},${startY+letterHeight} M${x},${startY+letterHeight/2} Q${x+30},${startY+letterHeight/2} ${x+30},${startY+letterHeight/2}`;
                    x += 50;
                    break;
                case 'G':
                    path += `M${x+40},${startY} Q${x},${startY} ${x},${startY+letterHeight/2} Q${x},${startY+letterHeight} ${x+40},${startY+letterHeight} L${x+40},${startY+letterHeight/2} Q${x+25},${startY+letterHeight/2} ${x+25},${startY+letterHeight/2}`;
                    x += 50;
                    break;
                case 'H':
                    path += `M${x},${startY} L${x},${startY+letterHeight} M${x+40},${startY} L${x+40},${startY+letterHeight} M${x},${startY+letterHeight/2} Q${x+20},${startY+letterHeight/2} ${x+40},${startY+letterHeight/2}`;
                    x += 50;
                    break;
                case 'I':
                    path += `M${x+20},${startY} Q${x+20},${startY+5} ${x+20},${startY+letterHeight}`;
                    x += 40;
                    break;
                case 'J':
                    path += `M${x+30},${startY} L${x+30},${startY+letterHeight} Q${x+30},${startY+letterHeight} ${x+10},${startY+letterHeight-20}`;
                    x += 50;
                    break;
                case 'K':
                    path += `M${x},${startY} L${x},${startY+letterHeight} M${x+40},${startY} Q${x+20},${startY+letterHeight/2} ${x},${startY+letterHeight/2} Q${x+20},${startY+letterHeight/2} ${x+40},${startY+letterHeight}`;
                    x += 50;
                    break;
                case 'L':
                    path += `M${x},${startY} Q${x},${startY+letterHeight} ${x},${startY+letterHeight} L${x+40},${startY+letterHeight}`;
                    x += 50;
                    break;
                case 'M':
                    path += `M${x},${startY+letterHeight} Q${x},${startY} ${x+20},${startY+letterHeight/2} Q${x+40},${startY} ${x+40},${startY+letterHeight}`;
                    x += 50;
                    break;
                case 'N':
                    path += `M${x},${startY+letterHeight} Q${x},${startY} ${x+40},${startY+letterHeight} Q${x+40},${startY} ${x+40},${startY}`;
                    x += 50;
                    break;
                case 'O':
                    path += `M${x+20},${startY} Q${x},${startY} ${x},${startY+letterHeight/2} Q${x},${startY+letterHeight} ${x+20},${startY+letterHeight} Q${x+40},${startY+letterHeight} ${x+40},${startY+letterHeight/2} Q${x+40},${startY} ${x+20},${startY} Z`;
                    x += 50;
                    break;
                case 'P':
                    path += `M${x},${startY+letterHeight} L${x},${startY} Q${x+30},${startY} ${x+30},${startY+20} Q${x+30},${startY+40} ${x},${startY+40}`;
                    x += 50;
                    break;
                case 'Q':
                    path += `M${x+20},${startY} Q${x},${startY} ${x},${startY+letterHeight/2} Q${x},${startY+letterHeight} ${x+20},${startY+letterHeight} Q${x+40},${startY+letterHeight} ${x+40},${startY+letterHeight/2} Q${x+40},${startY} ${x+20},${startY} Z M${x+25},${startY+letterHeight*0.7} Q${x+35},${startY+letterHeight*0.8} ${x+45},${startY+letterHeight+20}`;
                    x += 50;
                    break;
                case 'R':
                    path += `M${x},${startY+letterHeight} L${x},${startY} Q${x+30},${startY} ${x+30},${startY+20} Q${x+30},${startY+40} ${x},${startY+40} L${x+40},${startY+letterHeight}`;
                    x += 50;
                    break;
                case 'S':
                    path += `M${x+40},${startY} Q${x+20},${startY} ${x},${startY+letterHeight/2} Q${x+20},${startY+letterHeight} ${x+40},${startY+letterHeight}`;
                    x += 50;
                    break;
                case 'T':
                    path += `M${x},${startY} Q${x+20},${startY} ${x+40},${startY} M${x+20},${startY} Q${x+20},${startY+letterHeight} ${x+20},${startY+letterHeight}`;
                    x += 50;
                    break;
                case 'U':
                    path += `M${x},${startY} Q${x},${startY+letterHeight-20} ${x+20},${startY+letterHeight} Q${x+40},${startY+letterHeight-20} ${x+40},${startY}`;
                    x += 50;
                    break;
                case 'V':
                    path += `M${x},${startY} Q${x+20},${startY+letterHeight} ${x+40},${startY}`;
                    x += 50;
                    break;
                case 'W':
                    path += `M${x},${startY} Q${x},${startY+letterHeight} ${x+20},${startY+letterHeight/2} Q${x+40},${startY+letterHeight} ${x+40},${startY}`;
                    x += 50;
                    break;
                case 'X':
                    path += `M${x},${startY} Q${x+20},${startY+letterHeight/2} ${x+40},${startY+letterHeight} M${x+40},${startY} Q${x+20},${startY+letterHeight/2} ${x},${startY+letterHeight}`;
                    x += 50;
                    break;
                case 'Y':
                    path += `M${x},${startY} Q${x+20},${startY+letterHeight/2} ${x+40},${startY} M${x+20},${startY+letterHeight/2} Q${x+20},${startY+letterHeight} ${x+20},${startY+letterHeight}`;
                    x += 50;
                    break;
                case 'Z':
                    path += `M${x},${startY} Q${x+40},${startY} ${x},${startY+letterHeight} Q${x+40},${startY+letterHeight} ${x+40},${startY+letterHeight}`;
                    x += 50;
                    break;
                case ' ':
                    x += 40;
                    break;
                default:
                    path += `M${x},${startY+letterHeight/2} Q${x+20},${startY+letterHeight/2} ${x+40},${startY+letterHeight/2}`;
                    x += 50;
            }
            
            x += letterSpacing;
        }
        
        return path;
    }
    
    function startDrawingAnimation() {
        textPath.style.animation = 'none';
        
        setTimeout(() => {
            textPath.style.animation = 'draw 8s ease-in-out forwards, float 3s ease-in-out infinite 8s';
        }, 10);
    }
    
    function startTitleGlowEffect() {
        if (titleGlowInterval) clearInterval(titleGlowInterval);
        
        let glowIntensity = 1;
        let direction = -0.02;
        
        titleGlowInterval = setInterval(() => {
            glowIntensity += direction;
            
            if (glowIntensity <= 0.7) direction = 0.02;
            if (glowIntensity >= 1.3) direction = -0.02;
            
            const color = `rgb(${dominantColor.r * glowIntensity}, ${dominantColor.g * glowIntensity}, ${dominantColor.b * glowIntensity})`;
            const shadowIntensity = Math.floor(20 * glowIntensity);
            
            videoTitle.style.textShadow = `
                0 0 ${5 * glowIntensity}px ${color},
                0 0 ${10 * glowIntensity}px ${color},
                0 0 ${20 * glowIntensity}px ${color},
                0 0 ${40 * glowIntensity}px rgb(${dominantColor.r}, ${dominantColor.g}, ${dominantColor.b})
            `;
            
            textPath.style.filter = `drop-shadow(0 0 ${5 * glowIntensity}px ${color}) drop-shadow(0 0 ${10 * glowIntensity}px ${color})`;
        }, 50);
    }
    
    function analyzeVideoFrame() {
        if (!video.videoWidth || !video.videoHeight) return;
        
        canvas.width = video.videoWidth / 4;
        canvas.height = video.videoHeight / 4;
        
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        
        // Análisis de color con ponderación para áreas más brillantes
        let r = 0, g = 0, b = 0;
        let count = 0;
        
        for (let i = 0; i < data.length; i += 16) {
            const brightness = (data[i] + data[i+1] + data[i+2]) / 3;
            const weight = brightness > 128 ? 2 : 1; // Ponderar colores brillantes
            
            r += data[i] * weight;
            g += data[i + 1] * weight;
            b += data[i + 2] * weight;
            count += weight;
        }
        
        if (count > 0) {
            r = Math.floor(r / count);
            g = Math.floor(g / count);
            b = Math.floor(b / count);
            
            // Suavizar transición de color
            dominantColor.r = Math.floor(dominantColor.r * 0.7 + r * 0.3);
            dominantColor.g = Math.floor(dominantColor.g * 0.7 + g * 0.3);
            dominantColor.b = Math.floor(dominantColor.b * 0.7 + b * 0.3);
            
            updateColors();
        }
        
        if (isAnimating) {
            animationId = requestAnimationFrame(analyzeVideoFrame);
        }
    }
    
    function updateColors() {
        const now = Date.now();
        if (now - lastColorUpdate < COLOR_UPDATE_INTERVAL) return;
        lastColorUpdate = now;
        
        const color = `rgb(${dominantColor.r}, ${dominantColor.g}, ${dominantColor.b})`;
        const brighterColor = `rgb(${Math.min(dominantColor.r + 70, 255)}, ${Math.min(dominantColor.g + 70, 255)}, ${Math.min(dominantColor.b + 70, 255)})`;
        const darkerColor = `rgb(${Math.max(dominantColor.r - 70, 0)}, ${Math.max(dominantColor.g - 70, 0)}, ${Math.max(dominantColor.b - 70, 0)})`;
        const subtleColor = `rgba(${dominantColor.r}, ${dominantColor.g}, ${dominantColor.b}, 0.3)`;
        
        // Efectos adaptados al video
        videoContainer.style.setProperty('--video-glow-color', color);
        videoContainer.style.boxShadow = `
            0 0 60px ${color},
            0 0 100px ${darkerColor},
            inset 0 0 30px rgba(255, 255, 255, 0.1)
        `;
        
        // Borde dinámico alrededor del video
        document.querySelector('.video-frame').style.border = `3px solid ${subtleColor}`;
        document.querySelector('.video-frame').style.boxShadow = `
            0 0 30px ${color},
            0 0 60px ${darkerColor},
            inset 0 0 40px rgba(${dominantColor.r}, ${dominantColor.g}, ${dominantColor.b}, 0.2)
        `;
        
        // Color del texto y efectos
        textPath.style.stroke = brighterColor;
        colorBox.style.color = brighterColor;
        colorBox.style.boxShadow = `
            0 0 40px ${color},
            0 0 80px ${color},
            0 0 120px ${darkerColor},
            inset 0 0 30px rgba(255, 255, 255, 0.2)
        `;
        
        videoTitle.style.color = brighterColor;
        
        // Actualizar máscara de video si existe
        if (videoShapeMask) {
            videoShapeMask.style.boxShadow = `0 0 50px ${color}`;
        }
        
        updateBackground(dominantColor);
        updateParticleColors();
    }
    
    function updateBackground(color) {
        const gradient = `
            radial-gradient(circle at 20% 10%, 
                rgba(${color.r}, ${color.g}, ${color.b}, 0.3) 0%,
                rgba(${Math.floor(color.r * 0.8)}, ${Math.floor(color.g * 0.8)}, ${Math.floor(color.b * 0.8)}, 0.2) 25%,
                rgba(${Math.floor(color.r * 0.5)}, ${Math.floor(color.g * 0.5)}, ${Math.floor(color.b * 0.5)}, 0.1) 45%,
                rgba(0, 0, 0, 0) 70%
            ),
            radial-gradient(circle at 80% 90%, 
                rgba(${color.r}, ${color.g}, ${color.b}, 0.25) 0%,
                rgba(${Math.floor(color.r * 0.7)}, ${Math.floor(color.g * 0.7)}, ${Math.floor(color.b * 0.7)}, 0.15) 30%,
                rgba(${Math.floor(color.r * 0.4)}, ${Math.floor(color.g * 0.4)}, ${Math.floor(color.b * 0.4)}, 0.08) 50%,
                rgba(0, 0, 0, 0) 80%
            ),
            radial-gradient(circle at 40% 60%, 
                rgba(${Math.floor(color.r * 1.2)}, ${Math.floor(color.g * 1.2)}, ${Math.floor(color.b * 1.2)}, 0.2) 0%,
                rgba(${color.r}, ${color.g}, ${color.b}, 0.1) 20%,
                rgba(${Math.floor(color.r * 0.6)}, ${Math.floor(color.g * 0.6)}, ${Math.floor(color.b * 0.6)}, 0.05) 40%,
                rgba(0, 0, 0, 0) 70%
            ),
            linear-gradient(135deg,
                rgba(0, 0, 0, 0.95) 0%,
                rgba(${Math.floor(color.r * 0.15)}, ${Math.floor(color.g * 0.15)}, ${Math.floor(color.b * 0.15)}, 0.8) 50%,
                rgba(0, 0, 0, 0.95) 100%
            )
        `;
        
        backgroundOverlay.style.background = gradient;
        
        // Fondo del body con efecto sutil
        const bodyColor = `rgb(${Math.floor(color.r * 0.08)}, ${Math.floor(color.g * 0.08)}, ${Math.floor(color.b * 0.08)})`;
        body.style.backgroundColor = bodyColor;
        
        // Efecto de viñeta dinámica
        backgroundOverlay.style.boxShadow = `
            inset 0 0 100px rgba(0, 0, 0, 0.7),
            inset 0 0 200px rgba(${color.r}, ${color.g}, ${color.b}, 0.1)
        `;
    }
    
    function handleVideoLoaded() {
        createVideoShapeMask();
        createParticles();
        updateTitleAndPaths();
        analyzeVideoFrame();
        
        video.volume = 0.6;
        video.play().catch(function(error) {
            console.log("Reproducción automática falló: " + error);
            video.muted = true;
            video.play();
        });
    }
    
    function handleVisibilityChange() {
        if (document.hidden) {
            isAnimating = false;
            cancelAnimationFrame(animationId);
            if (titleGlowInterval) clearInterval(titleGlowInterval);
        } else {
            isAnimating = true;
            analyzeVideoFrame();
            startTitleGlowEffect();
        }
    }
    
    video.addEventListener('loadeddata', handleVideoLoaded);
    
    if (video.readyState >= 2) {
        handleVideoLoaded();
    }
    
    video.addEventListener('error', function() {
        colorText.textContent = "Error cargando el video. Asegúrate de que 'como tu.mp4' existe.";
        console.error("Error cargando el video.");
    });
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    window.addEventListener('resize', function() {
        cancelAnimationFrame(animationId);
        updateVideoOutline();
        createOutlineParticles();
        analyzeVideoFrame();
    });
    
    // Efecto de interacción con el video
    video.addEventListener('mouseenter', function() {
        video.style.transform = 'scale(1.02)';
        video.style.transition = 'transform 0.3s ease';
    });
    
    video.addEventListener('mouseleave', function() {
        video.style.transform = 'scale(1)';
    });
    
    // Efecto de clic en el título
    videoTitle.addEventListener('click', function() {
        this.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            this.style.animation = '';
        }, 500);
    });
});
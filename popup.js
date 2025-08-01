document.addEventListener('DOMContentLoaded', function() {
    const ipDisplay = document.getElementById('ipDisplay');
    const infoSection = document.getElementById('infoSection');
    const locationElement = document.getElementById('location');
    const ispElement = document.getElementById('isp');
    const copyBtn = document.getElementById('copyBtn');
    const refreshBtn = document.getElementById('refreshBtn');
    const coffeeBtn = document.getElementById('coffeeBtn');
    
    let currentIP = '';
    
    // Efectos tech
    function addScanlineEffect() {
        if (!document.querySelector('.scanline')) {
            const scanline = document.createElement('div');
            scanline.className = 'scanline';
            scanline.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 2px;
                background: linear-gradient(90deg, transparent, #00ff87, transparent);
                animation: scanline 3s linear infinite;
                pointer-events: none;
                z-index: 1000;
            `;
            document.body.appendChild(scanline);
            
            // Agregar keyframes para la animación
            if (!document.querySelector('#scanline-style')) {
                const style = document.createElement('style');
                style.id = 'scanline-style';
                style.textContent = `
                    @keyframes scanline {
                        0% { transform: translateY(0px); opacity: 1; }
                        100% { transform: translateY(420px); opacity: 0; }
                    }
                `;
                document.head.appendChild(style);
            }
        }
    }
    
    // Activar efecto scanline al cargar
    setTimeout(addScanlineEffect, 500);

    async function getIPInfo() {
        try {
            showLoading();
            
            // Usar ipapi.co que proporciona más información
            const response = await fetch('https://ipapi.co/json/');
            const data = await response.json();
            
            if (data.ip) {
                currentIP = data.ip;
                displayIP(data.ip);
                displayAdditionalInfo(data);
            } else {
                // Fallback a ipify si no funciona ipapi.co
                const fallbackResponse = await fetch('https://api.ipify.org?format=json');
                const fallbackData = await fallbackResponse.json();
                currentIP = fallbackData.ip;
                displayIP(fallbackData.ip);
            }
        } catch (error) {
            console.error('Error fetching IP:', error);
            displayError();
        }
    }
    
    function showLoading() {
        const messages = [
            'Scanning network...',
            'Analyzing packets...',
            'Tracing route...',
            'Decrypting data...',
            'Establishing connection...'
        ];
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        
        ipDisplay.innerHTML = `
            <div class="loading">
                <div class="spinner"></div>
                <span>${randomMessage}</span>
            </div>
        `;
        infoSection.style.display = 'none';
    }
    
    function displayIP(ip) {
        ipDisplay.innerHTML = ip;
        ipDisplay.classList.add('success-animation');
        setTimeout(() => {
            ipDisplay.classList.remove('success-animation');
        }, 600);
    }
    
    function displayAdditionalInfo(data) {
        if (data.city && data.country_name) {
            locationElement.textContent = `${data.city}, ${data.country_name}`;
            infoSection.style.display = 'block';
        }
        
        if (data.org) {
            ispElement.textContent = data.org;
        }
    }
    
    function displayError() {
        ipDisplay.innerHTML = 'ERROR: Connection failed';
        ipDisplay.classList.add('error-state');
        setTimeout(() => {
            ipDisplay.classList.remove('error-state');
        }, 3000);
    }
    
    async function copyToClipboard() {
        if (!currentIP) return;
        
        try {
            await navigator.clipboard.writeText(currentIP);
            
            // Feedback visual
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '<span class="btn-icon">[✓]</span>Copied!';
            copyBtn.classList.add('copied-feedback');
            
            setTimeout(() => {
                copyBtn.innerHTML = originalText;
                copyBtn.classList.remove('copied-feedback');
            }, 2000);
        } catch (error) {
            console.error('Error copying to clipboard:', error);
            
            // Fallback: seleccionar el texto
            const range = document.createRange();
            range.selectNode(ipDisplay);
            window.getSelection().removeAllRanges();
            window.getSelection().addRange(range);
        }
    }
    
    function refreshIP() {
        // Animación del botón de refresh
        refreshBtn.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            refreshBtn.style.transform = 'rotate(0deg)';
        }, 600);
        
        getIPInfo();
    }
    
    // Función para abrir el enlace de café
    function openCoffeeLink() {
        chrome.tabs.create({
            url: 'https://buy.stripe.com/cNi00igBN2Ki881b756EU00',
            active: true
        });
    }
    
    // Event listeners
    copyBtn.addEventListener('click', copyToClipboard);
    refreshBtn.addEventListener('click', refreshIP);
    coffeeBtn.addEventListener('click', openCoffeeLink);
    
    // Cargar IP al iniciar
    getIPInfo();
});
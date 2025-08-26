
        const manifest = {
            "name": "Simple PWA Example",
            "short_name": "SimplePWA",
            "description": "A simple Progressive Web App demonstration",
            "start_url": "/",
            "display": "standalone",
            "background_color": "#2c3e50",
            "theme_color": "#3498db",
            "icons": [
                {
                    "src": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjU2IDhDMTE5IDggOCAxMTkgOCAyNTZzMTExIDI0OCAyNDggMjQ4czI0OC0xMTEgMjQ4LTI0OFMzOTMgOCAyNTYgOHptMCA0NDJjLTEwNi42IDAtMTk0LTg3LjQtMTk0LTE5NFMxNDkuNCA2MiAyNTYgNjJzMTk0IDg3LjQgMTk0IDE5NC04Ny40IDE5NC0xOTQgMTk0eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yNzEgMjY1LjdsLTg1LjctODUuNyA0Mi4zLTQyLjMgODUuNiA4NS42IDU2LjYtNTYuNiA0Mi4zIDQyLjN6Ii8+PC9zdmc+",
                    "sizes": "512x512",
                    "type": "image/svg+xml"
                }
            ]
        };
        
        
        const manifestBlob = new Blob([JSON.stringify(manifest)], {type: 'application/json'});
        const manifestURL = URL.createObjectURL(manifestBlob);
        document.getElementById('manifestPlaceholder').href = manifestURL;
        
        
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', function() {
                navigator.serviceWorker.register('sw.js', { scope: '/' })
                .then(function(registration) {
                    console.log('ServiceWorker registration successful with scope: ', registration.scope);
                    document.getElementById('serviceWorkerStatus').textContent = 'Service Worker registered successfully!';
                })
                .catch(function(error) {
                    console.log('ServiceWorker registration failed: ', error);
                    document.getElementById('serviceWorkerStatus').textContent = 'Service Worker registration failed';
                });
            });
        } else {
            document.getElementById('serviceWorkerStatus').textContent = 'Service Workers are not supported in this browser';
        }
        
       
        function updateOnlineStatus() {
            const statusElement = document.getElementById('onlineStatus');
            if (navigator.onLine) {
                statusElement.innerHTML = '<i class="fas fa-wifi" style="color: #2ecc71;"></i> You are currently online';
            } else {
                statusElement.innerHTML = '<i class="fas fa-wifi" style="color: #e74c3c;"></i> You are currently offline';
            }
        }
        
        window.addEventListener('online', updateOnlineStatus);
        window.addEventListener('offline', updateOnlineStatus);
        updateOnlineStatus();
        
       
        let deferredPrompt;
        const installButton = document.getElementById('installButton');
        
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            installButton.style.display = 'block';
        });
        
        installButton.addEventListener('click', async () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                const { outcome } = await deferredPrompt.userChoice;
                if (outcome === 'accepted') {
                    installButton.style.display = 'none';
                }
                deferredPrompt = null;
            }
        });
        
      
        document.getElementById('clearCache').addEventListener('click', () => {
            if ('caches' in window) {
                caches.keys().then(function(cacheNames) {
                    cacheNames.forEach(function(cacheName) {
                        caches.delete(cacheName);
                    });
                    showNotification('Cache cleared successfully!');
                    document.getElementById('serviceWorkerStatus').textContent = 'Cache cleared - reload page to re-register';
                });
            }
        });
        
        document.getElementById('fakeApi').addEventListener('click', () => {
            fetch('https://jsonplaceholder.typicode.com/posts/1')
                .then(response => response.json())
                .then(data => {
                    showNotification('API call successful! Check console for data.');
                    console.log('Fake API data:', data);
                })
                .catch(error => {
                    showNotification('API call failed. You might be offline.');
                    console.log('API call failed. This is expected if you are offline.');
                });
        });
        
        document.getElementById('showNotification').addEventListener('click', () => {
            if ('Notification' in window && Notification.permission === 'granted') {
                new Notification('Hello from PWA!', {
                    body: 'This is a notification from the Simple PWA.',
                    icon: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjMzQ5OERCIiBkPSJNMjU2IDhDMTE5IDggOCAxMTkgOCAyNTZzMTExIDI0OCAyNDggMjQ4czI0OC0xMTEgMjQ4LTI0OFMzOTMgOCAyNTYgOHptMCA0NDJjLTEwNi42IDAtMTk0LTg3LjQtMTk0LTE5NFMxNDkuNCA2MiAyNTYgNjJzMTk0IDg3LjQgMTk0IDE5NC04Ny40IDE5NC0xOTQgMTk0eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yNzEgMjY1LjdsLTg1LjctODUuNyA0Mi4zLTQyLjMgODUuNiA4NS42IDU2LjYtNTYuNiA0Mi4zIDQyLjN6Ii8+PC9zdmc+'
                });
            } else if ('Notification' in window && Notification.permission !== 'denied') {
                Notification.requestPermission().then(permission => {
                    if (permission === 'granted') {
                        new Notification('Hello from PWA!', {
                            body: 'This is a notification from the Simple PWA.',
                            icon: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjMzQ5OERCIiBkPSJNMjU2IDhDMTE5IDggOCAxMTkgOCAyNTZzMTExIDI0OCAyNDggMjQ4czI0OC0xMTEgMjQ4LTI0OFMzOTMgOCAyNTYgOHptMCA0NDJjLTEwNi42IDAtMTk0LTg3LjQtMTk0LTE5NFMxNDkuNCA2MiAyNTYgNjJzMTk0IDg3LjQgMTk0IDE5NC04Ny40IDE5NC0xOTQgMTk0eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yNzEgMjY1LjdsLTg1LjctODUuNyA0Mi4zLTQyLjMgODUuNiA4NS42IDU2LjYtNTYuNiA0Mi4zIDQyLjN6Ii8+PC9zdmc+'
                        });
                    }
                });
            }
        });
        
        function showNotification(message) {
            const notification = document.getElementById('notification');
            notification.textContent = message;
            notification.style.display = 'block';
            
            setTimeout(() => {
                notification.style.display = 'none';
            }, 3000);
        }
    
    <!-- Inline Service Worker Script (usually would be in separate file) -->
    <script id="service-worker-script" type="text/javascript">
        const serviceWorkerContent = `
        const CACHE_NAME = 'simple-pwa-v1';
        const urlsToCache = [
            '/',
            '/index.html',
            '/styles.css',
            '/app.js',
            'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjU2IDhDMTE5IDggOCAxMTkgOCAyNTZzMTExIDI0OCAyNDggMjQ4czI0OC0xMTEgMjQ4LTI0OFMzOTMgOCAyNTYgOHptMCA0NDJjLTEwNi42IDAtMTk0LTg3LjQtMTk0LTE5NFMxNDkuNCA2MiAyNTYgNjJzMTk0IDg3LjQgMTk0IDE5NC04Ny40IDE5NC0xOTQgMTk0eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yNzEgMjY1LjdsLTg1LjctODUuNyA0Mi4zLTQyLjMgODUuNiA4NS42IDU2LjYtNTYuNiA0Mi4zIDQyLjN6Ii8+PC9zdmc+'
        ];

        self.addEventListener('install', function(event) {
            event.waitUntil(
                caches.open(CACHE_NAME)
                    .then(function(cache) {
                        return cache.addAll(urlsToCache);
                    })
            );
        });

        self.addEventListener('fetch', function(event) {
            event.respondWith(
                caches.match(event.request)
                    .then(function(response) {
                        if (response) {
                            return response;
                        }
                        return fetch(event.request);
                    }
                )
            );
        });
        `;
        
        // Create a Blob URL for the service worker
        const swBlob = new Blob([serviceWorkerContent], {type: 'application/javascript'});
        const swURL = URL.createObjectURL(swBlob);
        
        // Override the service worker registration to use the Blob URL
        const originalRegister = navigator.serviceWorker.register;
        navigator.serviceWorker.register = function() {
            return originalRegister.call(this, swURL, arguments[1]);
        };
    
    <script src="https://kit.fontawesome.com/a076d05399.js" crossorigin="anonymous"></script>
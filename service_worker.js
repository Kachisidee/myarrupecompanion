// sw.js - Service Worker for MyArrupeCompanion PWA
const CACHE_NAME = 'myarrupecompanion-v2.0.0';
const STATIC_CACHE = 'static-v2.0.0';
const DYNAMIC_CACHE = 'dynamic-v2.0.0';

// Files to cache immediately
const STATIC_FILES = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
];

// API endpoints that should not be cached
const NO_CACHE_URLS = [
  '/.netlify/functions/',
  '/api/',
];

// Install event - cache static files
self.addEventListener('install', (event) => {
  console.log('🔧 Service Worker: Install event');
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => {
        console.log('📦 Service Worker: Caching static files');
        return cache.addAll(STATIC_FILES);
      })
      .then(() => {
        return self.skipWaiting();
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('✅ Service Worker: Activate event');
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
              console.log('🗑️ Service Worker: Deleting old cache', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        return self.clients.claim();
      })
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip caching for API calls
  if (NO_CACHE_URLS.some(noCache => url.pathname.includes(noCache))) {
    event.respondWith(fetch(request));
    return;
  }

  // For navigation requests (HTML pages)
  if (request.mode === 'navigate') {
    event.respondWith(
      caches.match(request)
        .then((response) => {
          if (response) {
            // Serve from cache
            return response;
          }
          // Fallback to network
          return fetch(request)
            .then((response) => {
              // Cache successful responses
              if (response.status === 200) {
                const responseClone = response.clone();
                caches.open(DYNAMIC_CACHE)
                  .then((cache) => {
                    cache.put(request, responseClone);
                  });
              }
              return response;
            })
            .catch(() => {
              // Offline fallback
              return caches.match('/index.html');
            });
        })
    );
    return;
  }

  // For other requests (CSS, JS, images, etc.)
  event.respondWith(
    caches.match(request)
      .then((response) => {
        if (response) {
          return response;
        }
        
        return fetch(request)
          .then((response) => {
            // Only cache successful responses
            if (response.status === 200) {
              const responseClone = response.clone();
              caches.open(DYNAMIC_CACHE)
                .then((cache) => {
                  cache.put(request, responseClone);
                });
            }
            return response;
          })
          .catch((error) => {
            console.log('🌐 Service Worker: Fetch failed', error);
            // Return a fallback for failed requests
            if (request.destination === 'image') {
              // Return a placeholder image or empty response
              return new Response('', { status: 204, statusText: 'No Content' });
            }
            throw error;
          });
      })
  );
});

// Background sync for when connection is restored
self.addEventListener('sync', (event) => {
  console.log('🔄 Service Worker: Background sync', event.tag);
  
  if (event.tag === 'sync-data') {
    event.waitUntil(
      // Sync any pending data when online
      syncPendingData()
    );
  }
});

// Push notification handler
self.addEventListener('push', (event) => {
  console.log('📱 Service Worker: Push notification received');
  
  const options = {
    body: 'You have new updates in MyArrupeCompanion!',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'Open App',
        icon: '/icons/icon-192x192.png'
      },
      {
        action: 'close',
        title: 'Close',
        icon: '/icons/icon-192x192.png'
      }
    ]
  };

  if (event.data) {
    const data = event.data.json();
    options.body = data.body || options.body;
    options.title = data.title || 'MyArrupeCompanion';
  }

  event.waitUntil(
    self.registration.showNotification('MyArrupeCompanion', options)
  );
});

// Notification click handler
self.addEventListener('notificationclick', (event) => {
  console.log('🔔 Service Worker: Notification clicked');
  
  event.notification.close();

  if (event.action === 'explore') {
    // Open the app
    event.waitUntil(
      clients.openWindow('/')
    );
  } else if (event.action === 'close') {
    // Just close the notification
    return;
  } else {
    // Default action - open the app
    event.waitUntil(
      clients.matchAll()
        .then((clientList) => {
          for (const client of clientList) {
            if (client.url === '/' && 'focus' in client) {
              return client.focus();
            }
          }
          if (clients.openWindow) {
            return clients.openWindow('/');
          }
        })
    );
  }
});

// Message handler for communication with main app
self.addEventListener('message', (event) => {
  console.log('📩 Service Worker: Message received', event.data);
  
  if (event.data && event.data.type) {
    switch (event.data.type) {
      case 'SKIP_WAITING':
        self.skipWaiting();
        break;
      case 'SYNC_DATA':
        // Queue data for background sync
        event.waitUntil(
          syncPendingData()
        );
        break;
      case 'CLEAR_CACHE':
        // Clear specific cache
        event.waitUntil(
          caches.delete(event.data.cacheName || DYNAMIC_CACHE)
        );
        break;
    }
  }
});

// Helper function to sync pending data
async function syncPendingData() {
  try {
    console.log('🔄 Service Worker: Syncing pending data...');
    
    // Get pending data from IndexedDB or localStorage
    const pendingData = await getPendingData();
    
    if (pendingData && pendingData.length > 0) {
      for (const data of pendingData) {
        try {
          // Attempt to sync each piece of data
          await fetch(data.url, {
            method: data.method || 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...data.headers
            },
            body: JSON.stringify(data.body)
          });
          
          // Remove from pending queue on success
          await removePendingData(data.id);
        } catch (error) {
          console.log('❌ Service Worker: Failed to sync data', error);
        }
      }
    }
  } catch (error) {
    console.log('❌ Service Worker: Sync failed', error);
  }
}

// Helper function to get pending data (placeholder)
async function getPendingData() {
  // In a real implementation, this would read from IndexedDB
  // For now, return empty array
  return [];
}

// Helper function to remove pending data (placeholder)
async function removePendingData(id) {
  // In a real implementation, this would remove from IndexedDB
  console.log('✅ Service Worker: Removed pending data', id);
}

// Cache management helpers
const cacheManager = {
  async clearAll() {
    const cacheNames = await caches.keys();
    return Promise.all(cacheNames.map(name => caches.delete(name)));
  },

  async getSize() {
    const cacheNames = await caches.keys();
    let totalSize = 0;
    
    for (const name of cacheNames) {
      const cache = await caches.open(name);
      const keys = await cache.keys();
      for (const request of keys) {
        const response = await cache.match(request);
        if (response) {
          const blob = await response.blob();
          totalSize += blob.size;
        }
      }
    }
    
    return totalSize;
  },

  async cleanup() {
    // Remove old cache entries to prevent storage bloat
    const cache = await caches.open(DYNAMIC_CACHE);
    const keys = await cache.keys();
    
    // Keep only the last 50 cached items
    if (keys.length > 50) {
      const keysToDelete = keys.slice(50);
      return Promise.all(keysToDelete.map(key => cache.delete(key)));
    }
  }
};

// Periodic cleanup
setInterval(() => {
  cacheManager.cleanup();
}, 30 * 60 * 1000); // Every 30 minutes

console.log('🚀 Service Worker: MyArrupeCompanion PWA loaded successfully!');
  '
// Location Helper - تحسين أداء استدعاءات Nominatim API
// Cache للعناوين لتقليل الطلبات المتكررة
const locationCache = new Map();
let lastRequestTime = 0;
const REQUEST_DELAY = 1000; // 1 ثانية بين الطلبات (Nominatim Policy)

/**
 * جلب العنوان من Nominatim مع Cache
 * @param {number} lat - خط العرض
 * @param {number} lon - خط الطول
 * @returns {Promise<string>} - العنوان
 */
async function getAddressFromCoords(lat, lon) {
    // تقريب الإحداثيات إلى 4 أرقام عشرية (دقة ~11 متر)
    const roundedLat = parseFloat(lat.toFixed(4));
    const roundedLon = parseFloat(lon.toFixed(4));
    const cacheKey = `${roundedLat},${roundedLon}`;
    
    // التحقق من الـ Cache
    if (locationCache.has(cacheKey)) {
        return locationCache.get(cacheKey);
    }
    
    // احترام حد الطلبات (1 طلب في الثانية)
    const now = Date.now();
    const timeSinceLastRequest = now - lastRequestTime;
    if (timeSinceLastRequest < REQUEST_DELAY) {
        await new Promise(resolve => setTimeout(resolve, REQUEST_DELAY - timeSinceLastRequest));
    }
    
    try {
        const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${roundedLat}&lon=${roundedLon}&accept-language=ar`,
            {
                headers: {
                    'User-Agent': 'SadoWebsite/1.0' // Nominatim يتطلب User-Agent
                }
            }
        );
        
        lastRequestTime = Date.now();
        
        if (!response.ok) {
            throw new Error('فشل في الحصول على العنوان');
        }
        
        const data = await response.json();
        const address = data.display_name || `${roundedLat}, ${roundedLon}`;
        
        // حفظ في الـ Cache
        locationCache.set(cacheKey, address);
        
        // تحديد حجم الـ Cache (حد أقصى 100 موقع)
        if (locationCache.size > 100) {
            const firstKey = locationCache.keys().next().value;
            locationCache.delete(firstKey);
        }
        
        return address;
    } catch (error) {
        console.error('خطأ في جلب العنوان:', error);
        return `${roundedLat}, ${roundedLon}`;
    }
}

/**
 * الحصول على الموقع الحالي للمستخدم
 * @param {Function} onSuccess - دالة عند النجاح (latitude, longitude)
 * @param {Function} onError - دالة عند الفشل (errorMessage)
 */
function getCurrentPosition(onSuccess, onError) {
    if (!navigator.geolocation) {
        onError('المتصفح لا يدعم تحديد الموقع');
        return;
    }
    
    navigator.geolocation.getCurrentPosition(
        (position) => {
            onSuccess(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
            let errorMsg = '';
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    errorMsg = 'تم رفض الإذن. يرجى السماح بالوصول للموقع';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMsg = 'معلومات الموقع غير متوفرة';
                    break;
                case error.TIMEOUT:
                    errorMsg = 'انتهت مهلة طلب الموقع';
                    break;
                default:
                    errorMsg = 'حدث خطأ في تحديد الموقع';
            }
            onError(errorMsg);
        },
        {
            enableHighAccuracy: false, // تحسين الأداء
            timeout: 10000,
            maximumAge: 300000 // استخدام موقع محفوظ حتى 5 دقائق
        }
    );
}

/**
 * تهيئة خريطة Leaflet
 * @param {string} mapId - معرف عنصر الخريطة
 * @param {number} defaultLat - خط العرض الافتراضي
 * @param {number} defaultLon - خط الطول الافتراضي
 * @param {number} zoom - مستوى التكبير
 * @returns {Object} - {map, marker}
 */
function initializeMap(mapId, defaultLat = 32.8872, defaultLon = 13.1913, zoom = 13) {
    const map = L.map(mapId).setView([defaultLat, defaultLon], zoom);
    
    // استخدام OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap',
        maxZoom: 19
    }).addTo(map);
    
    return { map, marker: null };
}

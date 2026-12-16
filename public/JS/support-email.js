/**
 * Support Email Page - JavaScript
 */

let map = null;
let marker = null;

// تبديل بين الموقع الحالي والخريطة
document.addEventListener('DOMContentLoaded', function() {
    const currentRadio = document.getElementById('currentLocationRadio');
    const customRadio = document.getElementById('customLocationRadio');
    const currentSection = document.getElementById('currentLocationSection');
    const mapSection = document.getElementById('mapSection');

    currentRadio.addEventListener('change', function() {
        if (this.checked) {
            currentSection.style.display = 'block';
            mapSection.style.display = 'none';
        }
    });

    customRadio.addEventListener('change', function() {
        if (this.checked) {
            currentSection.style.display = 'none';
            mapSection.style.display = 'block';
            initMap();
        }
    });

    // معالجة رفع الملف
    const fileInput = document.getElementById('attachment');
    const fileName = document.getElementById('fileName');

    fileInput.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            const file = this.files[0];
            const fileSize = (file.size / 1024).toFixed(2); // KB
            fileName.innerHTML = `
                <i class="fa-solid fa-file"></i> 
                ${file.name} 
                <small>(${fileSize} KB)</small>
            `;
            fileName.style.display = 'block';
        } else {
            fileName.style.display = 'none';
        }
    });
});

// الحصول على الموقع الحالي
document.getElementById('getLocationBtn').addEventListener('click', function() {
    const btn = this;
    const status = document.getElementById('currentLocationStatus');
    
    btn.disabled = true;
    status.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري تحديد موقعك...';
    status.className = 'location-status info';
    status.style.display = 'block';

    if (!navigator.geolocation) {
        status.innerHTML = '<i class="fa-solid fa-xmark"></i> المتصفح لا يدعم تحديد الموقع';
        status.className = 'location-status error';
        btn.disabled = false;
        return;
    }

    navigator.geolocation.getCurrentPosition(
        function(position) {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            
            document.getElementById('latitude').value = lat;
            document.getElementById('longitude').value = lon;
            
            status.innerHTML = '<i class="fa-solid fa-check"></i> تم تحديد موقعك بنجاح!';
            status.className = 'location-status success';
            
            // جلب العنوان (محسّن)
            getAddressFromCoords(lat, lon)
                .then(address => {
                    document.getElementById('locationAddress').value = address;
                    const displayAddress = address.length > 60 ? address.substring(0, 60) + '...' : address;
                    status.innerHTML = `<i class="fa-solid fa-check"></i> تم تحديد موقعك: ${displayAddress}`;
                })
                .catch(err => console.log('تعذر الحصول على العنوان'));
            
            btn.disabled = false;
        },
        function(error) {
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
            status.innerHTML = `<i class="fa-solid fa-xmark"></i> ${errorMsg}`;
            status.className = 'location-status error';
            btn.disabled = false;
        }
    );
});

// تهيئة الخريطة
function initMap() {
    if (map) {
        return;
    }

    const defaultLat = 32.8872;
    const defaultLon = 13.1913;

    map = L.map('map').setView([defaultLat, defaultLon], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    const mapElement = document.getElementById('map');
    mapElement.style.display = 'block';

    // معالج النقر على الخريطة
    map.on('click', function(e) {
        const lat = e.latlng.lat;
        const lon = e.latlng.lng;

        if (marker) {
            map.removeLayer(marker);
        }

        marker = L.marker([lat, lon]).addTo(map);
        marker.bindPopup('الموقع المحدد').openPopup();

        document.getElementById('latitude').value = lat;
        document.getElementById('longitude').value = lon;

        const status = document.getElementById('mapLocationStatus');
        status.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري الحصول على العنوان...';
        status.className = 'location-status info';
        status.style.display = 'block';

        // جلب العنوان (محسّن)
        getAddressFromCoords(lat, lon)
            .then(address => {
                document.getElementById('locationAddress').value = address;
                const displayAddress = address.length > 100 ? address.substring(0, 100) : address;
                status.innerHTML = `<i class="fa-solid fa-map-marker-alt"></i> ${displayAddress}`;
                status.className = 'location-status success';
            })
            .catch(err => {
                status.innerHTML = `<i class="fa-solid fa-check"></i> تم تحديد الموقع (${lat.toFixed(5)}, ${lon.toFixed(5)})`;
                status.className = 'location-status success';
            });
    });

    // محاولة تحديد موقع المستخدم على الخريطة
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const userLat = position.coords.latitude;
                const userLon = position.coords.longitude;
                map.setView([userLat, userLon], 15);
            },
            function(error) {
                console.log('تعذر تحديد موقعك على الخريطة');
            }
        );
    }
}

// معالجة إرسال النموذج
document.getElementById('supportForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    // التحقق من الموقع
    const lat = document.getElementById('latitude').value;
    const lon = document.getElementById('longitude').value;

    if (!lat || !lon) {
        showError('يرجى تحديد الموقع أولاً');
        return;
    }

    const submitBtn = this.querySelector('.form-submit');
    const originalBtnContent = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري الإرسال...';

    try {
        const formData = new FormData(this);

        const response = await fetch('/send-email-to-support', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();

        if (result.success) {
            document.getElementById('successModal').classList.add('active');
            this.reset();
            document.getElementById('fileName').style.display = 'none';
            document.getElementById('currentLocationStatus').style.display = 'none';
            document.getElementById('mapLocationStatus').style.display = 'none';
            if (marker) {
                map.removeLayer(marker);
                marker = null;
            }
        } else {
            showError(result.message || 'حدث خطأ أثناء إرسال الرسالة');
        }
    } catch (error) {
        console.error('Error:', error);
        showError('حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى.');
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnContent;
    }
});

function closeSuccessModal() {
    document.getElementById('successModal').classList.remove('active');
}

function closeErrorModal() {
    document.getElementById('errorModal').classList.remove('active');
}

function showError(message) {
    document.getElementById('errorMessage').textContent = message;
    document.getElementById('errorModal').classList.add('active');
}

// إغلاق النوافذ عند النقر خارجها
document.getElementById('successModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeSuccessModal();
    }
});

document.getElementById('errorModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeErrorModal();
    }
});

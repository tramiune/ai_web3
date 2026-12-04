/**
 * trends-feature.js — 26 AI Trend Video Templates
 * Shared self-contained module for kaling.cloud, nhay.cloud, motionaistudio.cloud.
 * Fast mode only (qualityMode=2), fixed pricing: 20 Coin (>=2.1 cr) | 10 Coin (<2.1 cr).
 */
(function () {
    'use strict';

    const R2_TREND_BASE = 'https://pub-2b53cd37b4a44642afdbb8bb470bde66.r2.dev/trends';
    const UPLOAD_WORKER_URL = 'https://motionai-upload-api.traderfinn0312.workers.dev';
    const MAX_IMAGE_BYTES = 15 * 1024 * 1024;

    // Exact 1 -> 26 order
    const TREND_TEMPLATES = [
        { id: 262, titleVi: 'Trend Biến Hình Roly Poly - 8 Ảnh', titleEn: 'Roly Poly Transform (8 Photos)', imageCount: 8, durationSec: 15, cost: 20, timestamps: ['2.2', '4.1', '6.1', '10', '11.1', '13.1', '14.1'] },
        { id: 257, titleVi: 'Trend Biến Hình Quạt Trần - 4 Ảnh', titleEn: 'Ceiling Fan Transform (4 Photos)', imageCount: 4, durationSec: 15, cost: 20, timestamps: ['5.8', '9.3', '13.1'] },
        { id: 260, titleVi: 'Trend Biến Hình Thời Trang Lái Xe - 8 Ảnh', titleEn: 'Driving Fashion Transform (8 Photos)', imageCount: 8, durationSec: 15, cost: 20, timestamps: ['2.0', '4.0', '6.0', '8.0', '10.0', '12.0', '14.0'] },
        { id: 227, titleVi: 'Trend Biến Hình 24 Trend Car Neymar', titleEn: '24 Trend Car Neymar', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 226, titleVi: 'Trend Haru Haru TikTok', titleEn: 'Haru Haru TikTok', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 225, titleVi: 'Trend 1 Người Với 2 Vạn Kỵ Binh', titleEn: '1 vs 20,000 Cavalry', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 228, titleVi: 'Trend Biến Hình Vắt Chân', titleEn: 'Leg Cross Transform', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 244, titleVi: 'Trend Biến Hình Thảm Đỏ', titleEn: 'Red Carpet Transform', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 239, titleVi: 'Trend Bị Cảnh Sát Mỹ Bắt', titleEn: 'US Police Arrest Trend', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 229, titleVi: 'Trend Biến Hình Exo Mama', titleEn: 'EXO Mama Transform', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 242, titleVi: 'Trend Bật Nhảy Sút Bóng', titleEn: 'Jump Kick Soccer', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 243, titleVi: 'Trend Bắt Tay Cực Ngầu', titleEn: 'Cool Handshake Trend', imageCount: 1, durationSec: 5, cost: 10 },
        { id: 234, titleVi: 'Trend Xé Giấy Biến Hình', titleEn: 'Paper Tear Transform', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 236, titleVi: 'Trend Gái Xinh Xem Bóng Đá', titleEn: 'Watching Football Trend', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 237, titleVi: 'Trend Thang Cuốn Sang Chảnh', titleEn: 'Luxury Escalator Trend', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 230, titleVi: 'Trend Vô Tình Gặp Lại', titleEn: 'Unexpected Reunion', imageCount: 1, durationSec: 15, cost: 20 },
        { id: 232, titleVi: 'Trend Nhảy Mấy Thằng Tuất Bá Dơ', titleEn: 'Viral Street Dance', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 233, titleVi: 'Trend Gái Xinh Đi Tàu Điện', titleEn: 'Subway Beauty Trend', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 235, titleVi: 'Trend Lùi Xe Tải', titleEn: 'Truck Reversing Trend', imageCount: 1, durationSec: 15, cost: 20 },
        { id: 238, titleVi: 'Trend Vô Tình Lọt Camera', titleEn: 'Caught On Camera', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 245, titleVi: "Trend What's up Beijing", titleEn: "What's up Beijing", imageCount: 1, durationSec: 10, cost: 10 },
        { id: 246, titleVi: 'Trend Biến Hình 24 Car Neymar (Bản 2)', titleEn: '24 Car Neymar (Ver 2)', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 247, titleVi: 'Trend Iphone Cupid', titleEn: 'iPhone Cupid Trend', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 231, titleVi: 'Trend Nàng Thơ', titleEn: 'Muse Aesthetic Trend', imageCount: 1, durationSec: 10, cost: 10 },
        { id: 240, titleVi: 'Trend Nhảy Trên Sân Khấu', titleEn: 'Stage Dance Trend', imageCount: 1, durationSec: 15, cost: 20 },
        { id: 241, titleVi: 'Trend Gái Xinh Nhảy Cận Camera', titleEn: 'Close-up Dance Trend', imageCount: 1, durationSec: 15, cost: 20 },
    ].map((item) => ({
        ...item,
        posterUrl: `${R2_TREND_BASE}/${item.id}.jpg?v=2`,
        videoUrl: `${R2_TREND_BASE}/${item.id}.mp4?v=2`,
    }));

    window.TREND_TEMPLATES = TREND_TEMPLATES;

    let _authUser = null;
    let _activeTrend = null;
    let _slotFiles = [];
    let _slotUrls = [];
    let _isSubmitting = false;
    let _allModalFilter = 'all';

    function isVi() {
        const lang = (window.currentLang || document.documentElement.lang || 'vi').toLowerCase();
        return lang.startsWith('vi');
    }

    function tr(vi, en) {
        return isVi() ? vi : en;
    }

    function trendTitle(item) {
        return isVi() ? item.titleVi : item.titleEn;
    }

    function getSiteCtx() {
        if (window.kalingApi) return { site: 'kaling', api: window.kalingApi };
        if (window.nhayApi) return { site: 'nhay', api: window.nhayApi };
        if (window.motionApi) return { site: 'motion', api: window.motionApi };
        return null;
    }

    function notify(msg) {
        if (typeof window.showToast === 'function') {
            window.showToast(msg);
            return;
        }
        let toast = document.getElementById('trend-inline-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'trend-inline-toast';
            toast.style.cssText =
                'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:100001;' +
                'background:rgba(15,23,42,0.95);color:#fff;padding:10px 18px;border-radius:12px;' +
                'border:1px solid rgba(0,242,254,0.4);font-size:0.86rem;font-weight:600;' +
                'box-shadow:0 8px 24px rgba(0,0,0,0.45);max-width:90vw;text-align:center;transition:opacity .2s;';
            document.body.appendChild(toast);
        }
        toast.textContent = msg;
        toast.style.opacity = '1';
        toast.style.display = 'block';
        clearTimeout(toast._t);
        toast._t = setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => { toast.style.display = 'none'; }, 220);
        }, 3400);
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function sanitizeFileName(name) {
        return String(name || 'photo.jpg')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^\w.-]+/g, '_')
            .replace(/^_+|_+$/g, '')
            .slice(0, 80) || 'photo.jpg';
    }

    function uploadImageToR2(file, onProgress) {
        const safeName = sanitizeFileName(file.name);
        const fileName = `characters/trend_${Date.now()}_${Math.random().toString(36).slice(2, 6)}_${safeName}`;
        const fetchUrl = `${UPLOAD_WORKER_URL}/?file=${encodeURIComponent(fileName)}&t=${Date.now()}`;

        return new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest();
            xhr.open('POST', fetchUrl, true);
            xhr.upload.onprogress = (e) => {
                if (e.lengthComputable && typeof onProgress === 'function') {
                    onProgress(Math.round((e.loaded / e.total) * 100));
                }
            };
            xhr.onload = () => {
                if (xhr.status >= 200 && xhr.status < 300) {
                    try {
                        const data = JSON.parse(xhr.responseText);
                        if (data && data.url) return resolve(data.url);
                        if (typeof data === 'string' && data.startsWith('http')) return resolve(data);
                    } catch (_) {
                        if (xhr.responseText && xhr.responseText.trim().startsWith('http')) {
                            return resolve(xhr.responseText.trim());
                        }
                    }
                    reject(new Error(tr('Không nhận được link ảnh tải lên', 'Upload response missing URL')));
                } else {
                    reject(new Error(`Upload HTTP ${xhr.status}`));
                }
            };
            xhr.onerror = () => reject(new Error(tr('Lỗi mạng khi tải ảnh lên', 'Network error while uploading image')));
            xhr.send(file);
        });
    }

    function renderTrendCardHtml(item) {
        const isMulti = item.imageCount > 1;
        const imgLabel = isVi() ? `${item.imageCount} ảnh` : `${item.imageCount} ${item.imageCount > 1 ? 'photos' : 'photo'}`;
        const priceCls = item.cost >= 20 ? 'trend-badge-price trend-badge-price--20' : 'trend-badge-price';
        return `
            <button type="button" class="trend-card" data-trend-id="${item.id}" aria-label="${escapeHtml(trendTitle(item))}">
                <div class="trend-card-media">
                    <img class="trend-card-poster" src="${item.posterUrl}" alt="${escapeHtml(trendTitle(item))}" loading="lazy" decoding="async">
                    <div class="trend-card-gradient"></div>
                    <span class="trend-badge-top-left${isMulti ? ' trend-badge-multi' : ''}">${imgLabel} · ${item.durationSec}s</span>
                    <span class="trend-play-pill" aria-hidden="true">▶</span>
                </div>
                <div class="trend-card-body">
                    <span class="${priceCls}">${item.cost} Coin</span>
                    <div class="trend-card-title">${escapeHtml(trendTitle(item))}</div>
                </div>
            </button>
        `;
    }

    function attachCardInteractions(container) {
        if (!container) return;
        container.querySelectorAll('.trend-card[data-trend-id]').forEach((card) => {
            const id = Number(card.getAttribute('data-trend-id'));
            const item = TREND_TEMPLATES.find((t) => t.id === id);
            if (!item) return;

            card.addEventListener('click', () => openTrendOrderModal(item.id));

            // Desktop hover preview video (lazy inject so initial load stays ultra light)
            card.addEventListener('mouseenter', () => {
                if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;
                const media = card.querySelector('.trend-card-media');
                if (!media) return;
                let vid = media.querySelector('video.trend-card-video');
                if (!vid) {
                    vid = document.createElement('video');
                    vid.className = 'trend-card-video';
                    vid.src = item.videoUrl;
                    vid.muted = true;
                    vid.loop = true;
                    vid.playsInline = true;
                    vid.preload = 'metadata';
                    vid.setAttribute('playsinline', '');
                    media.insertBefore(vid, media.querySelector('.trend-card-gradient'));
                }
                const playPromise = vid.play();
                if (playPromise && typeof playPromise.then === 'function') {
                    playPromise.then(() => card.classList.add('is-playing')).catch(() => {});
                } else {
                    card.classList.add('is-playing');
                }
            });

            card.addEventListener('mouseleave', () => {
                card.classList.remove('is-playing');
                const vid = card.querySelector('video.trend-card-video');
                if (vid) {
                    try { vid.pause(); } catch (_) {}
                }
            });
        });
    }

    function renderHubSection() {
        const host = document.getElementById('trends-hub-section');
        if (!host) return;

        host.innerHTML = `
            <div class="trends-hub-header">
                <div class="trends-hub-title-wrap">
                    <h2 class="trends-hub-title">
                        <span>🔥 ${tr('Bắt Trend Hot', 'Trending AI Videos')}</span>
                        <span class="trends-hub-badge-hot">HOT · ${TREND_TEMPLATES.length}</span>
                    </h2>
                    <p class="trends-hub-sub">${tr('Chỉ cần tải ảnh — không cần tìm video mẫu · Chế độ tạo nhanh', 'Just upload photo(s) — no reference video needed · Fast mode')}</p>
                </div>
                <div class="trends-hub-actions">
                    <div class="trends-nav-arrows">
                        <button type="button" class="trends-nav-btn" id="trends-prev-btn" aria-label="Previous">‹</button>
                        <button type="button" class="trends-nav-btn" id="trends-next-btn" aria-label="Next">›</button>
                    </div>
                    <button type="button" class="trends-hub-see-all" id="trends-see-all-btn">${tr(`Xem tất cả (${TREND_TEMPLATES.length})`, `See all (${TREND_TEMPLATES.length})`)}</button>
                </div>
            </div>
            <div class="trends-strip-wrap">
                <div class="trends-strip" id="trends-strip-list">
                    ${TREND_TEMPLATES.map(renderTrendCardHtml).join('')}
                    <button type="button" class="trend-card-see-all" id="trends-strip-see-all-card">
                        <span style="font-size:1.45rem;">✨</span>
                        <span>${tr(`Xem cả ${TREND_TEMPLATES.length} mẫu`, `View all ${TREND_TEMPLATES.length}`)}</span>
                    </button>
                </div>
            </div>
        `;

        const strip = document.getElementById('trends-strip-list');
        attachCardInteractions(strip);

        document.getElementById('trends-prev-btn')?.addEventListener('click', () => {
            strip?.scrollBy({ left: -540, behavior: 'smooth' });
        });
        document.getElementById('trends-next-btn')?.addEventListener('click', () => {
            strip?.scrollBy({ left: 540, behavior: 'smooth' });
        });
        document.getElementById('trends-see-all-btn')?.addEventListener('click', openAllTrendsModal);
        document.getElementById('trends-strip-see-all-card')?.addEventListener('click', openAllTrendsModal);
    }

    function ensureModalsExist() {
        if (!document.getElementById('trends-all-modal')) {
            const allModal = document.createElement('div');
            allModal.id = 'trends-all-modal';
            allModal.className = 'modal-overlay';
            allModal.style.display = 'none';
            allModal.innerHTML = `
                <div class="modal-content">
                    <span class="modal-close" id="trends-all-close">&times;</span>
                    <div class="modal-header">
                        <h2 id="trends-all-title" style="margin:0;">🔥 Bắt Trend Hot (26 mẫu)</h2>
                        <p id="trends-all-subtitle" style="margin:4px 0 0;font-size:0.84rem;color:var(--text-muted);"></p>
                    </div>
                    <div class="modal-body">
                        <div class="trends-filter-bar" id="trends-filter-bar"></div>
                        <div class="trends-full-grid" id="trends-full-grid"></div>
                    </div>
                </div>
            `;
            document.body.appendChild(allModal);
            allModal.addEventListener('click', (e) => {
                if (e.target === allModal) closeAllTrendsModal();
            });
            document.getElementById('trends-all-close')?.addEventListener('click', closeAllTrendsModal);
        }

        if (!document.getElementById('trend-order-modal')) {
            const orderModal = document.createElement('div');
            orderModal.id = 'trend-order-modal';
            orderModal.className = 'modal-overlay';
            orderModal.style.display = 'none';
            orderModal.innerHTML = `
                <div class="modal-content">
                    <span class="modal-close" id="trend-order-close">&times;</span>
                    <div class="modal-header">
                        <h2 id="trend-order-heading" style="margin:0;">🔥 Tạo video Bắt Trend</h2>
                    </div>
                    <div class="modal-body">
                        <div class="trend-modal-hero">
                            <div class="trend-modal-video-box">
                                <video id="trend-modal-preview-video" muted loop playsinline webkit-playsinline preload="metadata"></video>
                                <button type="button" class="trend-mute-btn" id="trend-modal-mute-btn" title="Audio">🔇</button>
                            </div>
                            <div class="trend-modal-meta">
                                <h3 id="trend-modal-title"></h3>
                                <div class="trend-modal-pills" id="trend-modal-pills"></div>
                                <p class="trend-modal-tip" id="trend-modal-tip"></p>
                            </div>
                        </div>

                        <div class="trend-upload-head">
                            <div class="trend-upload-counter" id="trend-upload-counter"></div>
                            <button type="button" class="trend-batch-pick-btn" id="trend-batch-pick-btn" style="display:none;"></button>
                            <input type="file" id="trend-batch-file-input" accept="image/*" multiple style="display:none;">
                        </div>

                        <div class="trend-slots-grid" id="trend-slots-grid"></div>

                        <div class="trend-upload-progress" id="trend-upload-progress" style="display:none;"></div>
                    </div>
                    <div class="modal-footer" style="padding-top:1rem;border-top:1px solid var(--glass-border);">
                        <button type="button" class="btn-primary trend-submit-btn" id="trend-submit-btn">
                            <div style="display:flex;flex-direction:column;align-items:center;line-height:1.2;flex:1;">
                                <span id="trend-submit-label" style="font-size:0.98rem;font-weight:700;"></span>
                                <span id="trend-submit-sub" style="font-size:0.72rem;opacity:0.82;font-weight:400;"></span>
                            </div>
                            <div class="btn-cost-tag" style="margin-left:auto;">
                                <svg class="coin-icon-mini" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" fill="url(#coin-gradient)" fill-opacity="0.2" stroke="url(#coin-gradient)" stroke-width="2" />
                                    <path d="M12 6L17.2 9V15L12 18L6.8 15V9L12 6Z" fill="url(#coin-gradient)" />
                                </svg>
                                <span id="trend-submit-cost">10</span>
                            </div>
                        </button>
                    </div>
                </div>
            `;
            document.body.appendChild(orderModal);

            orderModal.addEventListener('click', (e) => {
                if (e.target === orderModal && !_isSubmitting) closeTrendOrderModal();
            });
            document.getElementById('trend-order-close')?.addEventListener('click', () => {
                if (!_isSubmitting) closeTrendOrderModal();
            });
            document.getElementById('trend-modal-mute-btn')?.addEventListener('click', () => {
                const v = document.getElementById('trend-modal-preview-video');
                const btn = document.getElementById('trend-modal-mute-btn');
                if (!v || !btn) return;
                v.muted = !v.muted;
                btn.textContent = v.muted ? '🔇' : '🔊';
                if (!v.muted) v.play().catch(() => {});
            });
            document.getElementById('trend-batch-pick-btn')?.addEventListener('click', () => {
                const inp = document.getElementById('trend-batch-file-input');
                if (inp) {
                    inp.value = '';
                    inp.click();
                }
            });
            document.getElementById('trend-batch-file-input')?.addEventListener('change', (e) => {
                const files = Array.from(e.target.files || []);
                if (!files.length || !_activeTrend) return;
                let filled = 0;
                for (const f of files) {
                    if (!validateImageFile(f)) continue;
                    // Fill next empty slot first, else sequentially from start
                    let targetIdx = _slotFiles.findIndex((x) => !x);
                    if (targetIdx === -1) {
                        if (filled >= _activeTrend.imageCount) break;
                        targetIdx = filled;
                    }
                    setSlotFile(targetIdx, f);
                    filled++;
                }
                renderSlots();
            });
            document.getElementById('trend-submit-btn')?.addEventListener('click', handleTrendSubmit);
        }
    }

    function openAllTrendsModal() {
        ensureModalsExist();
        const modal = document.getElementById('trends-all-modal');
        if (!modal) return;
        const titleEl = document.getElementById('trends-all-title');
        const subEl = document.getElementById('trends-all-subtitle');
        if (titleEl) titleEl.textContent = tr(`🔥 Bắt Trend Hot (${TREND_TEMPLATES.length} mẫu)`, `🔥 Trending AI Videos (${TREND_TEMPLATES.length})`);
        if (subEl) subEl.textContent = tr('Chọn mẫu yêu thích, tải ảnh của bạn lên và nhận video trend trong vài phút.', 'Pick any trend, upload your photo(s), and get your video in minutes.');
        renderAllTrendsGrid();
        modal.style.display = 'flex';
    }

    function closeAllTrendsModal() {
        const modal = document.getElementById('trends-all-modal');
        if (!modal) return;
        modal.querySelectorAll('video').forEach((v) => { try { v.pause(); } catch (_) {} });
        modal.style.display = 'none';
    }

    function renderAllTrendsGrid() {
        const bar = document.getElementById('trends-filter-bar');
        const grid = document.getElementById('trends-full-grid');
        if (!bar || !grid) return;

        const multiCount = TREND_TEMPLATES.filter((x) => x.imageCount > 1).length;
        const singleCount = TREND_TEMPLATES.length - multiCount;
        const filters = [
            { id: 'all', label: tr(`Tất cả (${TREND_TEMPLATES.length})`, `All (${TREND_TEMPLATES.length})`) },
            { id: 'multi', label: tr(`Biến hình nhiều ảnh (${multiCount})`, `Multi-photo (${multiCount})`) },
            { id: 'single', label: tr(`1 ảnh siêu nhanh (${singleCount})`, `1-photo (${singleCount})`) },
        ];
        bar.innerHTML = filters
            .map((f) => `<button type="button" class="trends-filter-pill${_allModalFilter === f.id ? ' active' : ''}" data-filter="${f.id}">${f.label}</button>`)
            .join('');

        bar.querySelectorAll('.trends-filter-pill').forEach((btn) => {
            btn.addEventListener('click', () => {
                _allModalFilter = btn.getAttribute('data-filter') || 'all';
                renderAllTrendsGrid();
            });
        });

        const list = TREND_TEMPLATES.filter((item) => {
            if (_allModalFilter === 'multi') return item.imageCount > 1;
            if (_allModalFilter === 'single') return item.imageCount === 1;
            return true;
        });

        grid.innerHTML = list.map(renderTrendCardHtml).join('');
        attachCardInteractions(grid);
    }

    function revokeSlotUrls() {
        for (const u of _slotUrls) {
            if (u) {
                try { URL.revokeObjectURL(u); } catch (_) {}
            }
        }
        _slotUrls = [];
    }

    function validateImageFile(file) {
        if (!file) return false;
        if (!file.type || !file.type.startsWith('image/')) {
            notify(tr('Vui lòng chỉ chọn file ảnh (JPG, PNG, WEBP).', 'Please select image files only (JPG, PNG, WEBP).'));
            return false;
        }
        if (file.size > MAX_IMAGE_BYTES) {
            notify(tr('Ảnh quá nặng! Vui lòng chọn ảnh dưới 15MB.', 'Image too large! Please pick an image under 15MB.'));
            return false;
        }
        return true;
    }

    function setSlotFile(idx, file) {
        if (_slotUrls[idx]) {
            try { URL.revokeObjectURL(_slotUrls[idx]); } catch (_) {}
        }
        _slotFiles[idx] = file || null;
        _slotUrls[idx] = file ? URL.createObjectURL(file) : null;
    }

    function renderSlots() {
        if (!_activeTrend) return;
        const count = _activeTrend.imageCount;
        const grid = document.getElementById('trend-slots-grid');
        const counter = document.getElementById('trend-upload-counter');
        const batchBtn = document.getElementById('trend-batch-pick-btn');
        if (!grid) return;

        const filledCount = _slotFiles.filter(Boolean).length;
        if (counter) {
            counter.textContent = count === 1
                ? (filledCount === 1 ? tr('✅ Đã chọn ảnh nhân vật', '✅ Character photo selected') : tr('1. Tải lên ảnh nhân vật', '1. Upload character photo'))
                : tr(`Đã chọn ${filledCount}/${count} ảnh (theo đúng thứ tự biến hình)`, `Selected ${filledCount}/${count} photos (in transform order)`);
            counter.classList.toggle('is-ready', filledCount === count);
        }

        if (batchBtn) {
            if (count > 1) {
                batchBtn.style.display = 'inline-flex';
                batchBtn.textContent = tr(`📸 Chọn nhanh ${count} ảnh`, `📸 Pick ${count} photos at once`);
            } else {
                batchBtn.style.display = 'none';
            }
        }

        grid.className = `trend-slots-grid trend-slots-grid--${count}`;
        grid.innerHTML = '';

        for (let i = 0; i < count; i++) {
            const slot = document.createElement('div');
            const hasFile = Boolean(_slotFiles[i]);
            slot.className = `trend-slot${hasFile ? ' has-file' : ''}`;

            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.style.display = 'none';
            input.addEventListener('change', (ev) => {
                const f = ev.target.files?.[0];
                if (f && validateImageFile(f)) {
                    setSlotFile(i, f);
                    renderSlots();
                }
            });

            if (count > 1) {
                const numBadge = document.createElement('span');
                numBadge.className = 'trend-slot-num';
                numBadge.textContent = `#${i + 1}`;
                slot.appendChild(numBadge);
            }

            if (hasFile) {
                const img = document.createElement('img');
                img.className = 'trend-slot-preview';
                img.src = _slotUrls[i];
                img.alt = `Photo ${i + 1}`;
                slot.appendChild(img);

                const clearBtn = document.createElement('button');
                clearBtn.type = 'button';
                clearBtn.className = 'trend-slot-clear';
                clearBtn.textContent = '×';
                clearBtn.title = tr('Xoá ảnh này', 'Remove photo');
                clearBtn.addEventListener('click', (ev) => {
                    ev.stopPropagation();
                    setSlotFile(i, null);
                    renderSlots();
                });
                slot.appendChild(clearBtn);
            } else {
                const ph = document.createElement('div');
                ph.className = 'trend-slot-placeholder';
                ph.innerHTML = `
                    <span class="trend-slot-placeholder-icon">🖼️</span>
                    <strong>${count === 1 ? tr('Nhấn để chọn ảnh', 'Tap to upload photo') : tr(`Ảnh ${i + 1}`, `Photo ${i + 1}`)}</strong>
                    <span>${count === 1 ? tr('Rõ mặt, toàn thân càng đẹp', 'Clear face, full body works best') : tr('Chạm để chọn', 'Tap to pick')}</span>
                `;
                slot.appendChild(ph);
            }

            slot.appendChild(input);
            slot.addEventListener('click', () => {
                if (!_isSubmitting) input.click();
            });
            grid.appendChild(slot);
        }
    }

    function openTrendOrderModal(trendId) {
        const item = TREND_TEMPLATES.find((t) => t.id === Number(trendId));
        if (!item) return;

        closeAllTrendsModal();
        ensureModalsExist();

        revokeSlotUrls();
        _activeTrend = item;
        _slotFiles = new Array(item.imageCount).fill(null);
        _slotUrls = new Array(item.imageCount).fill(null);

        const modal = document.getElementById('trend-order-modal');
        const heading = document.getElementById('trend-order-heading');
        const titleEl = document.getElementById('trend-modal-title');
        const pillsEl = document.getElementById('trend-modal-pills');
        const tipEl = document.getElementById('trend-modal-tip');
        const videoEl = document.getElementById('trend-modal-preview-video');
        const muteBtn = document.getElementById('trend-modal-mute-btn');
        const submitLabel = document.getElementById('trend-submit-label');
        const submitSub = document.getElementById('trend-submit-sub');
        const submitCost = document.getElementById('trend-submit-cost');
        const progressEl = document.getElementById('trend-upload-progress');
        const submitBtn = document.getElementById('trend-submit-btn');

        if (heading) heading.textContent = tr('🔥 Tạo video Bắt Trend', '🔥 Create Trend Video');
        if (titleEl) titleEl.textContent = trendTitle(item);
        if (pillsEl) {
            pillsEl.innerHTML = `
                <span class="trend-meta-pill">🖼️ ${item.imageCount} ${tr('ảnh', item.imageCount > 1 ? 'photos' : 'photo')}</span>
                <span class="trend-meta-pill">⏱ ${item.durationSec}s</span>
                <span class="trend-meta-pill">⚡ ${tr('Tạo nhanh', 'Fast')}</span>
                <span class="trend-meta-pill trend-meta-pill--price">🪙 ${item.cost} Coin</span>
            `;
        }
        if (tipEl) {
            tipEl.textContent = item.imageCount === 1
                ? tr('Chỉ cần 1 ảnh rõ mặt — hệ thống tự ghép chuyển động & nhạc gốc của trend.', 'Only 1 clear photo needed — motion & original trend music are applied automatically.')
                : tr(`Tải đủ ${item.imageCount} ảnh (nên chọn nhiều bộ đồ/góc chụp khác nhau để biến hình cực cuốn).`, `Upload all ${item.imageCount} photos (different outfits/poses make the transition pop).`);
        }
        if (videoEl) {
            videoEl.poster = item.posterUrl;
            videoEl.src = item.videoUrl;
            videoEl.muted = true;
            if (muteBtn) muteBtn.textContent = '🔇';
            videoEl.play().catch(() => {});
        }
        if (submitLabel) submitLabel.textContent = tr('Tạo video Bắt Trend ngay', 'Create Trend Video Now');
        if (submitSub) submitSub.textContent = `${item.durationSec}s · ${item.imageCount} ${tr('ảnh', item.imageCount > 1 ? 'photos' : 'photo')} · ${tr('Tạo nhanh', 'Fast mode')}`;
        if (submitCost) submitCost.textContent = String(item.cost);
        if (progressEl) { progressEl.style.display = 'none'; progressEl.textContent = ''; }
        if (submitBtn) submitBtn.disabled = false;

        renderSlots();
        if (modal) modal.style.display = 'flex';
    }

    function closeTrendOrderModal() {
        const modal = document.getElementById('trend-order-modal');
        const videoEl = document.getElementById('trend-modal-preview-video');
        if (videoEl) {
            try { videoEl.pause(); videoEl.removeAttribute('src'); videoEl.load(); } catch (_) {}
        }
        const confirmModal = document.getElementById('confirm-modal');
        if (confirmModal && confirmModal.style.display && confirmModal.style.display !== 'none') {
            confirmModal.style.display = 'none';
        }
        revokeSlotUrls();
        _activeTrend = null;
        _slotFiles = [];
        if (modal) modal.style.display = 'none';
    }

    async function fetchFreshUserProfile(ctx) {
        const cachedUid = window.__currentUserData?.uid || window.__currentUserData?.id || null;
        if (cachedUid && typeof ctx.api.getUserProfile === 'function') {
            try {
                const prof = await ctx.api.getUserProfile(cachedUid);
                if (prof) return prof;
            } catch (_) {}
        }
        if (_authUser?.id && typeof ctx.api.getUserProfile === 'function') {
            try {
                const prof = await ctx.api.getUserProfile(_authUser.id);
                if (prof) return prof;
            } catch (_) {}
        }
        if (typeof ctx.api.linkOrCreateUser === 'function') {
            try {
                const linked = await ctx.api.linkOrCreateUser(null);
                if (linked?.user) return linked.user;
            } catch (_) {}
        }
        return window.__currentUserData || null;
    }

    async function handleTrendSubmit() {
        if (_isSubmitting || !_activeTrend) return;
        const ctx = getSiteCtx();
        if (!ctx) {
            notify(tr('Hệ thống đang tải, vui lòng thử lại sau vài giây.', 'System loading, please try again in a moment.'));
            return;
        }

        const isLoggedIn = Boolean(_authUser || window.__currentUserData);
        if (!isLoggedIn) {
            if (typeof window.loginUser === 'function') window.loginUser();
            notify(tr('Vui lòng đăng nhập trước khi tạo video.', 'Please sign in before creating a video.'));
            return;
        }

        const item = _activeTrend;
        const missingIdx = _slotFiles.findIndex((f) => !f);
        if (missingIdx !== -1) {
            notify(
                item.imageCount === 1
                    ? tr('Vui lòng tải lên ảnh nhân vật trước khi tạo video.', 'Please upload your photo first.')
                    : tr(`Vui lòng chọn đủ ${item.imageCount} ảnh (còn thiếu ảnh #${missingIdx + 1}).`, `Please upload all ${item.imageCount} photos (missing #${missingIdx + 1}).`)
            );
            return;
        }
        // Snapshot immutable list of chosen files so closing/re-rendering modal can never wipe them
        const filesToUpload = _slotFiles.slice(0, item.imageCount);
        if (filesToUpload.length < item.imageCount || filesToUpload.some((f) => !f)) {
            notify(tr('Thiếu ảnh đầu vào, vui lòng chọn lại ảnh.', 'Missing photo(s), please re-select.'));
            return;
        }

        const ensureConfirmOnTop = () => {
            const cm = document.getElementById('confirm-modal');
            if (cm) cm.style.setProperty('z-index', '25000', 'important');
        };

        const submitBtn = document.getElementById('trend-submit-btn');
        const progressEl = document.getElementById('trend-upload-progress');

        // Pre-check fresh coins
        let profilePre = null;
        try {
            if (submitBtn) submitBtn.disabled = true;
            profilePre = await fetchFreshUserProfile(ctx);
        } catch (e) {
            console.warn('[Trend] profile fetch error:', e);
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }

        const currentCoins = Number(profilePre?.coins ?? window.__currentUserData?.coins ?? 0);
        if (currentCoins < item.cost) {
            const openTopup = () => {
                closeTrendOrderModal();
                if (typeof window.openPricingModal === 'function') window.openPricingModal();
                else if (typeof window.openTopupModal === 'function') window.openTopupModal();
            };
            if (typeof window.niceConfirm === 'function') {
                ensureConfirmOnTop();
                window.niceConfirm({
                    title: tr('Số dư không đủ', 'Insufficient Balance'),
                    message: tr(
                        `Mẫu này cần <b>${item.cost} Coin</b> (bạn hiện có <b>${currentCoins} Coin</b>). Bạn có muốn nạp thêm Coin ngay không?`,
                        `This trend costs <b>${item.cost} Coins</b> (your balance: <b>${currentCoins} Coins</b>). Top up now?`
                    ),
                    icon: '💰',
                    onConfirm: openTopup,
                });
            } else {
                notify(tr(`Không đủ Coin (cần ${item.cost} Coin).`, `Insufficient coins (${item.cost} required).`));
                openTopup();
            }
            return;
        }

        const executeOrder = async () => {
            _isSubmitting = true;
            if (submitBtn) submitBtn.disabled = true;
            if (progressEl) {
                progressEl.style.display = 'block';
                progressEl.textContent = tr('Đang chuẩn bị tải ảnh...', 'Preparing upload...');
            }

            try {
                if (filesToUpload.length < item.imageCount || filesToUpload.some((f) => !f)) {
                    throw new Error(tr('Thiếu ảnh đầu vào, vui lòng chọn lại ảnh.', 'Missing photo(s), please re-select.'));
                }
                const uploadedUrls = [];
                for (let i = 0; i < filesToUpload.length; i++) {
                    const file = filesToUpload[i];
                    if (progressEl) {
                        progressEl.textContent = tr(
                            `Đang tải ảnh ${i + 1}/${filesToUpload.length} lên... 0%`,
                            `Uploading photo ${i + 1}/${filesToUpload.length}... 0%`
                        );
                    }
                    const url = await uploadImageToR2(file, (pct) => {
                        if (progressEl) {
                            progressEl.textContent = tr(
                                `Đang tải ảnh ${i + 1}/${filesToUpload.length} lên... ${pct}%`,
                                `Uploading photo ${i + 1}/${filesToUpload.length}... ${pct}%`
                            );
                        }
                    });
                    if (!url || !/^https?:\/\//i.test(String(url))) {
                        throw new Error(tr('Không nhận được link ảnh tải lên, vui lòng thử lại.', 'Upload did not return a valid image URL.'));
                    }
                    uploadedUrls.push(String(url).trim());
                }

                if (uploadedUrls.length < item.imageCount || !uploadedUrls[0]) {
                    throw new Error(tr('Tải ảnh chưa đủ số lượng yêu cầu, vui lòng thử lại.', 'Uploaded image count mismatch, please try again.'));
                }

                if (progressEl) {
                    progressEl.textContent = tr('Đang tạo đơn hàng Bắt Trend...', 'Submitting trend order...');
                }

                const orderPayload = {
                    packageName: trendTitle(item),
                    modelId: String(item.id),
                    renderProvider: 'aidancing',
                    serviceType: 'trend',
                    serviceLabel: tr('Bắt Trend', 'AI Trend'),
                    characterImageLink: uploadedUrls[0],
                    referenceVideoLink: item.videoUrl,
                    aspectRatio: '9:16',
                    qualityMode: '2',
                    maxVideoSec: item.durationSec,
                    vaeDurationSec: item.durationSec,
                    vaeResolution: '720p',
                    clientVersion: 1,
                    referer: 'web',
                    extra: {
                        isTrend: true,
                        trendId: item.id,
                        imageCount: item.imageCount,
                        imageLinks: uploadedUrls,
                        timestamps: item.timestamps || [],
                        actualTime: item.durationSec,
                    },
                };

                let rpcOut;
                if (ctx.site === 'nhay') {
                    rpcOut = await ctx.api.createOrderAtomic(orderPayload, item.cost, false, null, 0, 0);
                } else {
                    rpcOut = await ctx.api.createOrderAtomic(orderPayload, item.cost, false, null);
                }

                const orderId = rpcOut?.order_id || '';
                const remainingCoins = rpcOut?.remaining_coins;

                // Update navbar balance immediately if returned
                if (remainingCoins != null) {
                    document.querySelectorAll('.coin-balance-text, #coin-balance').forEach((el) => {
                        el.textContent = String(remainingCoins);
                    });
                    if (window.__currentUserData) {
                        window.__currentUserData.coins = Number(remainingCoins);
                    }
                }

                // Pixel tracking
                try {
                    if (typeof window.ttq !== 'undefined') {
                        window.ttq.track('PlaceAnOrder', {
                            value: item.cost * 1000,
                            currency: 'VND',
                            content_name: trendTitle(item),
                            content_id: orderId,
                        });
                    }
                } catch (_) {}
                try {
                    if (typeof window.fbq === 'function') {
                        window.fbq('track', 'Lead', {
                            value: item.cost * 1000,
                            currency: 'VND',
                            content_name: trendTitle(item),
                            content_ids: [orderId],
                            content_category: 'ai_trend_video',
                        });
                    }
                } catch (_) {}

                closeTrendOrderModal();
                notify(tr('🎉 Đã tạo đơn Bắt Trend thành công! Video đang được xử lý.', '🎉 Trend order created! Your video is now processing.'));

                // Scroll gently to orders grid so customer sees their new order
                const ordersGrid = document.getElementById('my-orders-grid');
                if (ordersGrid) {
                    ordersGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            } catch (err) {
                console.error('[Trend] submit failed:', err);
                const msg = String(err?.message || err || '');
                if (msg.includes('INSUFFICIENT_COINS')) {
                    notify(tr('Số dư Coin không đủ. Vui lòng nạp thêm Coin!', 'Insufficient Coins. Please top up!'));
                } else if (msg.includes('Authentication required')) {
                    notify(tr('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại!', 'Session expired. Please sign in again!'));
                } else {
                    const cleanMsg = msg.replace(/aidancing|roboneo|xiaoyang|videoaieasy/gi, 'system');
                    notify(tr('Không thể tạo đơn lúc này: ', 'Could not create order: ') + cleanMsg);
                }
            } finally {
                _isSubmitting = false;
                if (submitBtn) submitBtn.disabled = false;
                if (progressEl) progressEl.style.display = 'none';
            }
        };

        if (typeof window.niceConfirm === 'function') {
            ensureConfirmOnTop();
            window.niceConfirm({
                title: tr('Xác nhận tạo video Bắt Trend', 'Confirm Trend Video'),
                message: tr(
                    `Tạo video <b>${escapeHtml(trendTitle(item))}</b> (${item.durationSec}s · ${item.imageCount} ảnh) với chi phí <b>${item.cost} Coin</b>?<br><br>⏳ <i>Video sẽ xuất hiện ngay trong mục "Video của tôi" sau vài phút.</i>`,
                    `Create <b>${escapeHtml(trendTitle(item))}</b> (${item.durationSec}s · ${item.imageCount} photo${item.imageCount > 1 ? 's' : ''}) for <b>${item.cost} Coins</b>?<br><br>⏳ <i>Your video will appear under "My Videos" in a few minutes.</i>`
                ),
                icon: '🔥',
                onConfirm: executeOrder,
            });
        } else {
            executeOrder();
        }
    }

    function wireAuthAndInit() {
        renderHubSection();
        ensureModalsExist();

        const tryAttachAuth = () => {
            const ctx = getSiteCtx();
            if (!ctx || typeof ctx.api.onAuthChange !== 'function') return false;
            ctx.api.onAuthChange((u) => {
                _authUser = u || null;
            });
            return true;
        };

        if (!tryAttachAuth()) {
            let tries = 0;
            const tmr = setInterval(() => {
                tries++;
                if (tryAttachAuth() || tries > 30) clearInterval(tmr);
            }, 250);
        }

        // Re-render labels if language changes dynamically
        const langObserver = new MutationObserver(() => {
            renderHubSection();
        });
        langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }

    window.openAllTrendsModal = openAllTrendsModal;
    window.openTrendOrderModal = openTrendOrderModal;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', wireAuthAndInit);
    } else {
        wireAuthAndInit();
    }
})();

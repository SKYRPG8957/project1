const root = document.documentElement;
const toast = document.getElementById('toast');
const themeButton = document.querySelector('[data-action="toggle-theme"]');
const searchForm = document.querySelector('[data-js="search-form"]');
const searchInput = document.querySelector('[data-js="search-input"]');
const searchEngine = document.querySelector('[data-js="search-engine"]');
const tagContainer = document.querySelector('[data-js="search-tags"]');

const SEARCH_ENDPOINTS = {
    google: 'https://www.google.com/search?q=',
    naver: 'https://search.naver.com/search.naver?query=',
    youtube: 'https://www.youtube.com/results?search_query=',
};

const searchTags = [
    { label: '#쌀먹 뜻', query: '쌀먹 뜻' },
    { label: '#쌀먹 드립', query: '쌀먹 드립 정리' },
    { label: '#쌀먹 밈', query: '쌀먹 군대 밈' },
    { label: '#쌀먹 돈벌이', query: '쌀먹 사이드 프로젝트' },
    { label: '#쌀먹 예시', query: '쌀먹 사례 모음' },
    { label: '#쌀먹 폰트', query: '쌀먹 감성 폰트' },
    { label: '#쌀먹 디자인', query: '쌀먹 디자인 레퍼런스' },
    { label: '#쌀먹 썰', query: '쌀먹 썰 레딧' },
];

function toggleTheme() {
    const isCalm = root.getAttribute('data-theme') === 'calm';
    root.setAttribute('data-theme', isCalm ? '' : 'calm');
    if (themeButton) {
        themeButton.textContent = isCalm ? '차분 모드' : '라이트 모드';
    }
}

function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast.timeoutId);
    showToast.timeoutId = setTimeout(() => {
        toast.hidden = true;
    }, 2200);
}

function openSearch(query, engineKey) {
    const trimmed = query.trim();
    if (!trimmed) {
        showToast('검색어를 입력해주세요.');
        return;
    }

    const base = SEARCH_ENDPOINTS[engineKey] ?? SEARCH_ENDPOINTS.google;
    const url = `${base}${encodeURIComponent(trimmed)}`;
    const newTab = window.open(url, '_blank', 'noopener');

    if (!newTab) {
        window.location.href = url;
    }

    showToast('새 탭에서 검색을 열었어요.');
}

function handleSearchSubmit(event) {
    event.preventDefault();
    const engineKey = searchEngine?.value ?? 'google';
    openSearch(searchInput?.value ?? '', engineKey);
}

function applyTag(tag) {
    if (!searchInput) return;
    searchInput.value = tag.query;
    searchInput.focus();
    showToast(`${tag.label} 키워드를 불러왔어요.`);
}

function buildTag(tag) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tag';
    button.textContent = tag.label;
    button.addEventListener('click', () => applyTag(tag));
    return button;
}

function renderTags() {
    if (!tagContainer) return;
    tagContainer.innerHTML = '';
    searchTags.forEach((tag) => tagContainer.appendChild(buildTag(tag)));
}

function attachEvents() {
    themeButton?.addEventListener('click', toggleTheme);
    searchForm?.addEventListener('submit', handleSearchSubmit);
}

renderTags();
attachEvents();

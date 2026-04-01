// Конфигурация деталей (соответствует ID в HTML)
const parts = [
  { id: 'part-leather', name: 'Кожа', color: '#E2E8F0' },      // Базовый цвет (Светло-серый)
  { id: 'part-mesh', name: 'Сетка', color: '#FFFFFF' },    // Белый
  { id: 'part-film', name: 'Пленка', color: '#1E293B' },  // Темный
  { id: 'part-sole', name: 'Подошва', color: '#0F172A' },// Очень темный
  { id: 'part-lining', name: 'Подкладка', color: '#3B82F6' } // Синий акцент
];

// Премиальная палитра цветов для выбора
const colors = [
  { hex: '#FFFFFF', name: 'White' },
  { hex: '#E2E8F0', name: 'Silver' },
  { hex: '#94A3B8', name: 'Cool Gray' },
  { hex: '#475569', name: 'Graphite' },
  { hex: '#0F172A', name: 'Midnight' },
  
  { hex: '#EF4444', name: 'Crimson' },
  { hex: '#F97316', name: 'Neon Orange' },
  { hex: '#F59E0B', name: 'Amber' },
  { hex: '#84CC16', name: 'Cyber Green' },
  { hex: '#10B981', name: 'Emerald' },
  
  { hex: '#06B6D4', name: 'Cyan' },
  { hex: '#3B82F6', name: 'Royal Blue' },
  { hex: '#6366F1', name: 'Indigo' },
  { hex: '#A855F7', name: 'Purple' },
  { hex: '#EC4899', name: 'Hot Pink' },
  
  { hex: '#FDA4AF', name: 'Pastel Pink' },
  { hex: '#FDE047', name: 'Pastel Yellow' },
  { hex: '#6EE7B7', name: 'Mint' },
  { hex: '#7DD3FC', name: 'Sky Blue' },
  { hex: '#C4B5FD', name: 'Lilac' }
];

// Состояние приложения
let activePartId = parts[0].id;
let sneakerColors = {};

// DOM Элементы
const partsContainer = document.getElementById('parts-tabs');
const colorsContainer = document.getElementById('colors-grid');

// Инициализация
function init() {
  // Устанавливаем базовые цвета в объекты состояния и в UI
  parts.forEach(part => {
    sneakerColors[part.id] = part.color;
    document.getElementById(part.id).style.backgroundColor = part.color;
  });

  renderTabs();
  renderColors();
  updateSneakerDOM();
}

// Отрисовка вкладок деталей
function renderTabs() {
  partsContainer.innerHTML = '';
  
  parts.forEach(part => {
    const btn = document.createElement('button');
    btn.className = `tab-btn ${part.id === activePartId ? 'active' : ''}`;
    btn.onclick = () => setActivePart(part.id);
    
    const textSpan = document.createElement('span');
    textSpan.textContent = part.name;
    
    const colorIndicator = document.createElement('div');
    colorIndicator.className = 'color-indicator';
    colorIndicator.style.backgroundColor = sneakerColors[part.id];
    
    btn.appendChild(textSpan);
    btn.appendChild(colorIndicator);
    
    partsContainer.appendChild(btn);
  });
}

// Отрисовка палитры цветов
function renderColors() {
  colorsContainer.innerHTML = '';
  
  colors.forEach(color => {
    const btn = document.createElement('button');
    btn.className = 'color-btn';
    btn.style.backgroundColor = color.hex;
    btn.title = color.name;
    
    if (sneakerColors[activePartId] === color.hex) {
      btn.classList.add('selected');
      btn.style.boxShadow = `0 0 15px ${color.hex}`;
    }
    
    btn.onclick = () => applyColor(color.hex);
    
    colorsContainer.appendChild(btn);
  });
}

// Смена активной детали
function setActivePart(id) {
  activePartId = id;
  renderTabs();
  renderColors(); 
}

// Применение цвета к детали
function applyColor(hex) {
  sneakerColors[activePartId] = hex;
  updateSneakerDOM();
  renderTabs();   
  renderColors(); 
}

// Обновление DOM (цветов масок)
function updateSneakerDOM() {
  for (const [id, color] of Object.entries(sneakerColors)) {
    const element = document.getElementById(id);
    if (element) {
      element.style.backgroundColor = color;
    }
  }
}

// Кнопка сохранения
document.getElementById('btn-save').addEventListener('click', () => {
    const btn = document.getElementById('btn-save');
    btn.textContent = 'Сохранено!';
    btn.style.background = '#10B981';
    
    setTimeout(() => {
        btn.textContent = 'Сохранить дизайн';
        btn.style.background = 'linear-gradient(135deg, #3b82f6, #8b5cf6)';
    }, 2000);
});

// Запуск приложения
document.addEventListener('DOMContentLoaded', init);

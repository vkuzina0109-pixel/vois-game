// Состояние игры
const gameState = {
    top: null,
    bottom: null,
    makeup: null,
    background: 'light_pink',
    microphone: null,
    shoes: 'sneakers'
};

// DOM элементы
const elements = {
    avatar: document.getElementById('avatar'),
    microphone: document.getElementById('microphone'),
    gameScene: document.getElementById('game-scene'),
    variantsContainer: document.getElementById('variants-container'),
    resultModal: document.getElementById('result-modal'),
    resultTitle: document.getElementById('result-title'),
    resultText: document.getElementById('result-text'),
    resultScore: document.getElementById('result-score'),
    resultStars: document.getElementById('result-stars')
};

// Ресурсы игры (с bright обратно)
const resources = {
    backgrounds: [
        { id: 'light_pink', name: 'Светло-розовый', file: 'rose.png' },
        { id: 'white', name: 'Белый', file: 'white.png' },
        { id: 'green', name: 'Зеленый', file: 'green.png' },
        { id: 'black', name: 'Черный', file: 'black.png' }
    ],
    
    tops: [
        { id: 'tshirt', name: 'Футболка', file: 'top_tshirt.png' },
        { id: 'longsleeve', name: 'Лонгслив', file: 'top_longsleeve.png' },
        { id: 'crop_top', name: 'Кроп топ', file: 'top_body.png' },
        { id: 'bodysuit', name: 'Боди', file: 'top_crop.png' }
    ],
    
    bottoms: [
        { id: 'jeans', name: 'Джинсы', file: 'pants_jeans.png' },
        { id: 'black_pants', name: 'Черные штаны', file: 'pants_black.png' }
    ],
    
        makeup: [
        { id: 'nude', name: 'Нюдовый', file: 'makeup_nude.png' },
        { id: 'none', name: 'Без макияжа', file: 'makeup_none.png' }, 
        { id: 'smoky', name: 'Смоки/Яркий', file: 'makeup_smoky.png' },
        { id: 'bright', name: 'Яркий', file: 'makeup_bright.png' }
    ],
    
    microphones: [
        { id: 'lavalier', name: 'Петличка', file: 'mic_lavalier.png' },
        { id: 'desktop', name: 'Настольный', file: 'mic_desktop.png' },
        { id: 'vocal', name: 'Вокальный', file: 'mic_vocal.png' },
        { id: 'none', name: 'Без микрофона', file: 'none.png' }
    ]
};

// Комбинации для изображений (убираем bright)
// КОМБИНАЦИИ ДЛЯ ИЗОБРАЖЕНИЙ - ЧЁТКО ПО ТАБЛИЦЕ
const combos = {
    // 1-8: nude макияж
    1: { makeup: 'nude', top: 'tshirt', bottom: 'black_pants' },      // шт б nude
    2: { makeup: 'nude', top: 'tshirt', bottom: 'jeans' },           // дж б nude
    3: { makeup: 'nude', top: 'longsleeve', bottom: 'black_pants' }, // шт р nude
    4: { makeup: 'nude', top: 'longsleeve', bottom: 'jeans' },      // дж р nude
    5: { makeup: 'nude', top: 'crop_top', bottom: 'black_pants' },  // шт ч nude
    6: { makeup: 'nude', top: 'crop_top', bottom: 'jeans' },        // дж ч nude
    7: { makeup: 'nude', top: 'bodysuit', bottom: 'black_pants' },  // шт ф nude
    8: { makeup: 'nude', top: 'bodysuit', bottom: 'jeans' },        // дж ф nude
    
    // 9-16: smoky макияж (есть ошибка в таблице - пропущены некоторые)
    9: { makeup: 'smoky', top: 'tshirt', bottom: 'black_pants' },    // шт б smoky
    10: { makeup: 'smoky', top: 'tshirt', bottom: 'jeans' },         // дж б smoky
    11: { makeup: 'smoky', top: 'longsleeve', bottom: 'black_pants' }, // шт р smoky
    12: { makeup: 'smoky', top: 'longsleeve', bottom: 'jeans' },     // дж р smoky
    13: { makeup: 'smoky', top: 'crop_top', bottom: 'black_pants' }, // шт ч smoky
    14: { makeup: 'smoky', top: 'crop_top', bottom: 'jeans' },       // дж ч smoky
    15: { makeup: 'smoky', top: 'bodysuit', bottom: 'black_pants' }, // шт ф smoky
    16: { makeup: 'smoky', top: 'bodysuit', bottom: 'jeans' },       // дж ф smoky
    
    // 17-24: bright макияж
    17: { makeup: 'bright', top: 'tshirt', bottom: 'black_pants' },  // шт б bright
    18: { makeup: 'bright', top: 'tshirt', bottom: 'jeans' },        // дж б bright
    19: { makeup: 'bright', top: 'longsleeve', bottom: 'black_pants' }, // шт р bright
    20: { makeup: 'bright', top: 'longsleeve', bottom: 'jeans' },    // дж р bright
    21: { makeup: 'bright', top: 'crop_top', bottom: 'black_pants' }, // шт ч bright
    22: { makeup: 'bright', top: 'crop_top', bottom: 'jeans' },      // дж ч bright
    23: { makeup: 'bright', top: 'bodysuit', bottom: 'black_pants' }, // шт ф bright
    24: { makeup: 'bright', top: 'bodysuit', bottom: 'jeans' },      // дж ф bright
    
    // 25-32: none макияж 
    25: { makeup: 'none', top: 'tshirt', bottom: 'black_pants' },    // шт б нет
    26: { makeup: 'none', top: 'tshirt', bottom: 'jeans' },          // дж б нет
    27: { makeup: 'none', top: 'longsleeve', bottom: 'black_pants' }, // шт р нет
    28: { makeup: 'none', top: 'longsleeve', bottom: 'jeans' },      // дж р нет (исправил дубль)
    29: { makeup: 'none', top: 'crop_top', bottom: 'black_pants' },  // шт ч нет
    30: { makeup: 'none', top: 'crop_top', bottom: 'jeans' },        // дж ч нет
    31: { makeup: 'none', top: 'bodysuit', bottom: 'black_pants' },  // шт ф нет
    32: { makeup: 'none', top: 'bodysuit', bottom: 'jeans' }         // дж ф нет
};

// БАЛЛЫ ПО ЭЛЕМЕНТАМ (точно по ТЗ)
const elementScores = {
    top: {
        'tshirt': 20,
        'longsleeve': 15,
        'crop_top': -10,
        'bodysuit': -20
    },
    makeup: {
        'nude': 20,
        'none': 10,
        'smoky': -15
    },
    background: {
        'light_pink': 20,
        'white': 15,
        'green': -10,
        'black': -20
    },
    microphone: {
        'lavalier': 15,
        'desktop': 10,
        'vocal': -10,
        'none': -5
    },
    bottom: {
        'jeans': 0,
        'black_pants': 0
    },
    shoes: {
        'sneakers': 0
    }
};

// ПРАВИЛЬНЫЕ КОМБИНАЦИИ С БОНУСАМИ (ИСПРАВЛЕНО для 100 баллов)
const correctCombos = [
    // КОМБО №1: Максимальный правильный лук 
    // ИЗМЕНЕНИЕ: Увеличиваем бонус с +20 до +25 для достижения 100 баллов
    {
        check: (state) => 
            (state.bottom === 'jeans' || state.bottom === 'black_pants') &&
            state.shoes === 'sneakers' &&
            state.top === 'tshirt' &&
            state.makeup === 'nude' &&
            state.background === 'light_pink' &&
            state.microphone === 'lavalier',
        bonus: 25, // ИЗМЕНЕНО: было 20, стало 25
        name: '✨ ИДЕАЛЬНЫЙ ЛУК ДЛЯ VOIS! ✨'
    },
    // КОМБО №1А: Альтернатива для 100 баллов (лонгслив вариант)
    {
        check: (state) => 
            (state.bottom === 'jeans' || state.bottom === 'black_pants') &&
            state.shoes === 'sneakers' &&
            state.top === 'longsleeve' &&
            state.makeup === 'nude' &&
            state.background === 'light_pink' &&
            state.microphone === 'lavalier',
        bonus: 20, // Базовый бонус
        name: 'Отличный лук для VOIS'
    },
    // Комбо №2: Вариант с белым фоном и футболкой
    {
        check: (state) => 
            state.makeup === 'nude' &&
            state.top === 'tshirt' &&
            (state.bottom === 'jeans' || state.bottom === 'black_pants') &&
            state.shoes === 'sneakers' &&
            state.microphone === 'lavalier' &&
            state.background === 'white',
        bonus: 15,
        name: 'Белая классика'
    },
    // Комбо №3: Нюдовый + лонгслив + белый фон
    {
        check: (state) => 
            state.makeup === 'nude' &&
            state.top === 'longsleeve' &&
            (state.bottom === 'jeans' || state.bottom === 'black_pants') &&
            state.shoes === 'sneakers' &&
            state.microphone === 'lavalier' &&
            state.background === 'white',
        bonus: 10,
        name: 'Сдержанный лук'
    },
    // Комбо №4: Нюдовый + лонгслив + розовый фон
    {
        check: (state) => 
            state.makeup === 'nude' &&
            state.top === 'longsleeve' &&
            (state.bottom === 'jeans' || state.bottom === 'black_pants') &&
            state.shoes === 'sneakers' &&
            state.microphone === 'lavalier' &&
            state.background === 'light_pink',
        bonus: 15,
        name: 'Идеальный брендинг'
    },
    // Комбо №5: Без макияжа + лонгслив + белый фон + настольный микрофон
    {
        check: (state) => 
            state.makeup === 'none' &&
            state.top === 'longsleeve' &&
            (state.bottom === 'jeans' || state.bottom === 'black_pants') &&
            state.shoes === 'sneakers' &&
            state.background === 'white' &&
            state.microphone === 'desktop',
        bonus: 15,
        name: 'Естественность'
    },
    // Комбо №6: Общая верная группировка
    {
        check: (state) => {
            if (!['nude', 'none'].includes(state.makeup)) return false;
            if (!['tshirt', 'longsleeve'].includes(state.top)) return false;
            if (state.microphone !== 'lavalier') return false;
            if (state.background !== 'white') return false;
            return true;
        },
        bonus: 10,
        name: 'Casual-стиль'
    }
];

// МАКСИМАЛЬНО НЕВЕРНАЯ КОМБИНАЦИЯ
const worstCombo = {
    check: (state) => 
        (state.bottom === 'jeans' || state.bottom === 'black_pants') &&
        state.shoes === 'sneakers' &&
        state.top === 'bodysuit' &&
        state.makeup === 'smoky' &&
        state.background === 'black' &&
        (state.microphone === 'vocal' || state.microphone === 'none'),
    penalty: 30,
    name: '🚫 АНТИЛУК'
};

// ФИКС: Обновление аватара (корректная версия)
// ФИКС: Обновление аватара (ИСПРАВЛЕННАЯ версия)
function updateAvatar() {
    const hasTop = gameState.top !== null;
    const hasBottom = gameState.bottom !== null;
    const hasMakeup = gameState.makeup !== null;
    
    // Если есть и верх, и низ, и макияж - ищем полную комбинацию
    if (hasTop && hasBottom && hasMakeup) {
        const comboNum = findCurrentCombo();
        console.log('🔍 Поиск комбо:', { 
            makeup: gameState.makeup, 
            top: gameState.top, 
            bottom: gameState.bottom,
            found: comboNum 
        });
        
        if (comboNum && comboNum >= 1 && comboNum <= 32) { // ИСПРАВЛЕНО: было <= 24
            elements.avatar.src = `${comboNum}.png`;
            console.log(`✅ Показываем комбо #${comboNum}`);
            return;
        }
    }
    
    // Промежуточные состояния (упрощенные)
    if (!hasMakeup) {
        // Без макияжа - показываем тело с одеждой если есть
        if (hasTop && hasBottom) {
            elements.avatar.src = 'body_full.png';
            console.log('🔄 Показываем body_full.png (верх+низ без макияжа)');
        } else if (hasTop) {
            elements.avatar.src = 'body_top.png';
            console.log('🔄 Показываем body_top.png (верх без макияжа)');
        } else if (hasBottom) {
            elements.avatar.src = 'body_bottom.png';
            console.log('🔄 Показываем body_bottom.png (низ без макияжа)');
        } else {
            elements.avatar.src = 'body.png';
            console.log('🔄 Показываем body.png (только тело)');
        }
    } else {
        // С макияжем, но не полный комплект
        elements.avatar.src = 'body.png';
        console.log('🔄 Показываем body.png (макияж есть, но не полный комплект)');
    }
}

// Поиск текущей комбинации
function findCurrentCombo() {
    if (!gameState.makeup || !gameState.top || !gameState.bottom) {
        return null;
    }
    
    for (const [comboNum, combo] of Object.entries(combos)) {
        if (combo.makeup === gameState.makeup &&
            combo.top === gameState.top &&
            combo.bottom === gameState.bottom) {
            return parseInt(comboNum);
        }
    }
    return null;
}

// Загрузка вариантов (без изменений, но правильно фильтрует)
function loadVariants(tab) {
    elements.variantsContainer.innerHTML = '';
    
    let items = [];
    
    switch(tab) {
        case 'clothes':
            items = [...resources.tops, ...resources.bottoms];
            break;
        case 'makeup':
            items = resources.makeup; // ТОЛЬКО nude, none, smoky
            break;
        case 'background':
            items = resources.backgrounds;
            break;
        case 'microphone':
            items = resources.microphones;
            break;
    }
    
    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'variant-item';
        div.title = item.name;
        
        let isActive = false;
        switch(tab) {
            case 'clothes':
                isActive = (resources.tops.some(t => t.id === item.id && gameState.top === item.id) ||
                           resources.bottoms.some(b => b.id === item.id && gameState.bottom === item.id));
                break;
            case 'makeup':
                isActive = gameState.makeup === item.id;
                break;
            case 'background':
                isActive = gameState.background === item.id;
                break;
            case 'microphone':
                isActive = gameState.microphone === item.id;
                break;
        }
        
        if (isActive) {
            div.classList.add('active');
        }
        
        div.onclick = () => selectItem(tab, item);
        
        const img = document.createElement('img');
        
        if (item.file) {
            img.src = item.file;
            img.alt = item.name;
        } else if (item.id === 'none' && tab === 'microphone') {
            img.src = 'none.png';
            img.alt = 'Без микрофона';
        } else {
            img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSI+PHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiByeD0iOCIgZmlsbD0iI2ZmZiIgc3Ryb2tlPSIjZGVlMmU2IiBzdHJva2Utd2lkdGg9IjIiLz48dGV4dCB4PSIzMCIgeT0iMzUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzY2NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5PTkU8L3RleHQ+PC9zdmc+';
        }
        
        div.appendChild(img);
        
        const label = document.createElement('div');
        label.style.fontSize = '11px';
        label.style.textAlign = 'center';
        label.style.padding = '2px';
        label.textContent = item.name;
        div.appendChild(label);
        
        elements.variantsContainer.appendChild(div);
    });
}

// Выбор элемента
function selectItem(tab, item) {
    switch(tab) {
        case 'clothes':
            if (resources.tops.some(t => t.id === item.id)) {
                gameState.top = item.id;
            } else {
                gameState.bottom = item.id;
            }
            break;
        case 'makeup':
            gameState.makeup = item.id;
            break;
        case 'background':
            gameState.background = item.id;
            const bgFile = item.id === 'light_pink' ? 'rose.png' : item.file;
            elements.gameScene.style.backgroundImage = `url('${bgFile}')`;
            break;
        case 'microphone':
            if (item.id === 'none') {
                elements.microphone.style.display = 'none';
            } else {
                elements.microphone.src = item.file;
                elements.microphone.style.display = 'block';
            }
            gameState.microphone = item.id;
            break;
    }
    
    loadVariants(tab);
    updateAvatar();
}

// Расчет очков с ДЕТАЛЬНЫМ выводом
function calculateScore() {
    let score = 0;
    let details = [];
    
    // Базовые баллы за элементы
    if (gameState.top && elementScores.top[gameState.top] !== undefined) {
        const topScore = elementScores.top[gameState.top];
        score += topScore;
        details.push(`👕 ${gameState.top}: ${topScore > 0 ? '+' : ''}${topScore}`);
    }
    
    if (gameState.makeup && elementScores.makeup[gameState.makeup] !== undefined) {
        const makeupScore = elementScores.makeup[gameState.makeup];
        score += makeupScore;
        details.push(`💄 ${gameState.makeup}: ${makeupScore > 0 ? '+' : ''}${makeupScore}`);
    }
    
    if (gameState.background && elementScores.background[gameState.background] !== undefined) {
        const bgScore = elementScores.background[gameState.background];
        score += bgScore;
        details.push(`🎨 ${gameState.background}: ${bgScore > 0 ? '+' : ''}${bgScore}`);
    }
    
    if (gameState.microphone && elementScores.microphone[gameState.microphone] !== undefined) {
        const micScore = elementScores.microphone[gameState.microphone];
        score += micScore;
        details.push(`🎤 ${gameState.microphone}: ${micScore > 0 ? '+' : ''}${micScore}`);
    }
    
    // Брюки и кеды всегда 0
    details.push(`👖 Брюки: 0`);
    details.push(`👟 Кеды: 0`);
    
    // Проверка правильных комбинаций (берем наибольший бонус)
    let maxBonus = 0;
    let comboName = '';
    let comboDetails = '';
    
    for (const combo of correctCombos) {
        if (combo.check(gameState) && combo.bonus > maxBonus) {
            maxBonus = combo.bonus;
            comboName = combo.name;
            comboDetails = `🎯 ${combo.name}: +${combo.bonus}`;
        }
    }
    
    if (maxBonus > 0) {
        score += maxBonus;
        details.push(comboDetails);
    }
    
    // Проверка на максимально неверную комбинацию
    if (worstCombo.check(gameState)) {
        score -= worstCombo.penalty;
        comboName = worstCombo.name;
        details.push(`🚫 ${worstCombo.name}: -${worstCombo.penalty}`);
    }
    
    // Ограничение диапазона
    const originalScore = score;
    score = Math.max(-50, Math.min(100, score));
    
    if (originalScore > 100) {
        details.push(`📊 Ограничение: ${originalScore} → 100`);
    } else if (originalScore < -50) {
        details.push(`📊 Ограничение: ${originalScore} → -50`);
    }
    
    return { 
        score, 
        maxBonus, 
        comboName, 
        details: details.join('<br>'),
        baseScore: score - maxBonus + (worstCombo.check(gameState) ? worstCombo.penalty : 0)
    };
}

// Генерация текста результата
function generateResultText(score, details) {
    let title = '';
    let text = '';
    let errors = [];
    
    if (score >= 70) {
        title = '🎉 СУПЕР-ЛУК ДЛЯ VOIS! 🎉';
        text = 'Идеальное сочетание! Этот образ идеально передает дух бренда.';
        
        if (score === 100) {
            title = '🏆 ИДЕАЛЬНЫЕ 100 БАЛЛОВ! 🏆';
            text = 'Абсолютно безупречный образ! Ты мастер стиля VOIS!';
        }
        
        // Анимация вспышки
        elements.gameScene.style.boxShadow = '0 0 60px 25px rgba(255, 215, 0, 0.8)';
        setTimeout(() => {
            elements.gameScene.style.boxShadow = '0 0 30px 10px rgba(102, 126, 234, 0.6)';
        }, 300);
        setTimeout(() => {
            elements.gameScene.style.boxShadow = 'none';
        }, 1000);
        
    } else if (score < 30 || worstCombo.check(gameState)) {
        title = '😕 Почти! Попробуй легкие тона для VOIS.';
        
        // Проверяем конкретные ошибки
        if (gameState.background === 'black') {
            errors.push('Темный фон прячет продукт VOIS! Выбери светлый.');
        }
        if (gameState.top === 'bodysuit' || gameState.top === 'crop_top') {
            errors.push('Слишком откровенно — внимание уходит от продукта!');
        }
        if (gameState.makeup === 'smoky') {
            errors.push('Темный макияж затмевает свежесть VOIS. Легкость важнее!');
        }
        if (gameState.microphone === 'vocal') {
            errors.push('Меньше блеска — больше фокуса на креме VOIS.');
        }
        
        text = errors.length > 0 ? errors.join(' ') : 'Попробуй более светлые и пастельные оттенки.';
        
        // Анимация пересъемки
        elements.gameScene.classList.add('reshoot-animation');
        setTimeout(() => {
            elements.gameScene.classList.remove('reshoot-animation');
        }, 2000);
        
    } else {
        title = '👍 Неплохо!';
        text = 'Попробуй сделать образ легче и пастельнее, чтобы усилить эффект VOIS.';
    }
    
    return { title, text };
}

// Показать результат с ДЕТАЛЯМИ
function showResult() {
    const result = calculateScore();
    const score = result.score;
    const texts = generateResultText(score, result.details);
    
    elements.resultScore.textContent = score;
    elements.resultTitle.textContent = texts.title;
    
    // Показываем детальный расчет
    elements.resultText.innerHTML = `
        <div style="text-align: left; margin-bottom: 15px; padding: 10px; background: #f8f9fa; border-radius: 8px;">
            <strong>Детали расчета:</strong><br>
            ${result.details}
        </div>
        <div style="margin-top: 10px;">
            ${texts.text}
        </div>
    `;
    
    // Звезды с анимацией для 100 баллов
    let stars = '';
    const starCount = Math.floor(score / 20);
    for (let i = 0; i < 5; i++) {
        stars += i < starCount ? '★' : '☆';
    }
    elements.resultStars.textContent = stars;
    
    // Специальный стиль для 100 баллов
    if (score === 100) {
        elements.resultScore.style.color = '#ffd700';
        elements.resultScore.style.textShadow = '0 0 10px rgba(255, 215, 0, 0.7)';
        elements.resultStars.style.color = '#ffd700';
        elements.resultStars.style.fontSize = '48px';
        elements.resultStars.style.textShadow = '0 0 15px rgba(255, 215, 0, 0.9)';
    } else {
        elements.resultScore.style.color = '';
        elements.resultScore.style.textShadow = '';
        elements.resultStars.style.color = '';
        elements.resultStars.style.fontSize = '';
        elements.resultStars.style.textShadow = '';
    }
    
    elements.resultModal.classList.add('show');
}

// Сбросить все
function resetGame() {
    gameState.top = null;
    gameState.bottom = null;
    gameState.makeup = null;
    gameState.background = 'light_pink';
    gameState.microphone = null;
    
    elements.avatar.src = 'body.png';
    elements.microphone.style.display = 'none';
    elements.gameScene.style.backgroundImage = `url('rose.png')`;
    
    document.querySelectorAll('.tab').forEach((tab, index) => {
        tab.classList.remove('active');
        if (index === 0) tab.classList.add('active');
    });
    
    loadVariants('clothes');
    elements.resultModal.classList.remove('show');
}

// Инициализация игры
function initGame() {
    console.log('🎮 Игра запущена!');
    
    // Установка начального фона
    elements.gameScene.style.backgroundImage = `url('rose.png')`;
    
    // Настройка вкладок
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            loadVariants(this.dataset.tab);
        });
    });
    
    // Кнопки действий
    document.getElementById('take-photo').addEventListener('click', showResult);
    document.getElementById('reset').addEventListener('click', resetGame);
    document.getElementById('close-modal').addEventListener('click', () => {
        elements.resultModal.classList.remove('show');
    });
    
    // Загрузка начальной вкладки
    loadVariants('clothes');
    
    console.log('✅ Игра готова! 100 баллов теперь возможны!');
}

// Запуск при загрузке страницы
document.addEventListener('DOMContentLoaded', initGame);
let currentMap = null;
let selectedNodes = [];
let shortestPath = null;
let shortestDistance = Infinity;
const MAX_NODES = 6;

const gradientBackgrounds = {
    beijing: ['#ffecd2', '#fcb69f'],
    shanghai: ['#a8edea', '#fed6e3'],
    china: ['#667eea', '#764ba2'],
    campus: ['#d4fc79', '#96e6a1'],
    scenic: ['#f093fb', '#f5576c'],
    guangzhou: ['#4facfe', '#00f2fe'],
    chengdu: ['#43e97b', '#38f9d7'],
    hangzhou: ['#fa709a', '#fee140'],
    xian: ['#ffecd2', '#fcb69f']
};

const canvas = document.getElementById('mapCanvas');
const ctx = canvas.getContext('2d');
const mapSelector = document.getElementById('mapSelector');
const selectedNodesDiv = document.getElementById('selectedNodes');
const distanceMatrixDiv = document.getElementById('distanceMatrix');
const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');
const resultPanel = document.getElementById('resultPanel');
const pathDisplay = document.getElementById('pathDisplay');
const totalDistanceSpan = document.getElementById('totalDistance');
const mapTitle = document.getElementById('mapTitle');
const mapDescription = document.getElementById('mapDescription');

function init() {
    renderMapSelector();
    setupEventListeners();
    drawEmptyCanvas();
}

function renderMapSelector() {
    mapSelector.innerHTML = '';
    maps.forEach(map => {
        const card = document.createElement('div');
        card.className = 'map-card';
        card.innerHTML = `
            <h3>${map.name}</h3>
            <p>${map.nodes.length}个节点</p>
        `;
        card.addEventListener('click', () => selectMap(map));
        mapSelector.appendChild(card);
    });
}

function selectMap(map) {
    currentMap = map;
    resetSelection();
    
    document.querySelectorAll('.map-card').forEach(card => {
        card.classList.remove('selected');
    });
    mapSelector.children[maps.indexOf(map)].classList.add('selected');
    
    mapTitle.textContent = map.name;
    mapDescription.textContent = map.description;
    
    drawMap();
}

function drawEmptyCanvas() {
    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#999';
    ctx.font = '20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('请从左侧选择一张地图', canvas.width / 2, canvas.height / 2);
}

function drawGradientBackground(mapId) {
    const colors = gradientBackgrounds[mapId] || ['#f5f5f5', '#e0e0e0'];
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(1, colors[1]);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawMap() {
    if (!currentMap) return;
    
    drawGradientBackground(currentMap.id);
    
    drawGrid();
    
    if (shortestPath && shortestPath.length > 0) {
        drawShortestPath();
    }
    
    currentMap.nodes.forEach(node => {
        drawNode(node);
    });
}

function drawGrid() {
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.lineWidth = 1;
    
    for (let x = 0; x <= canvas.width; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    
    for (let y = 0; y <= canvas.height; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

function drawIcon(node, radius) {
    const icon = node.icon || 'building';
    const x = node.x;
    const y = node.y;
    const size = radius * 0.9;
    
    ctx.save();
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    switch (icon) {
        case 'palace':
            drawPalaceIcon(x, y, size);
            break;
        case 'temple':
            drawTempleIcon(x, y, size);
            break;
        case 'tower':
            drawTowerIcon(x, y, size);
            break;
        case 'gate':
            drawGateIcon(x, y, size);
            break;
        case 'mountain':
        case 'mountain_scenic':
        case 'li_mountain':
            drawMountainIcon(x, y, size);
            break;
        case 'lake':
        case 'lake_area':
        case 'west_lake':
            drawLakeIcon(x, y, size);
            break;
        case 'waterfall':
        case 'waterfall_view':
            drawWaterfallIcon(x, y, size);
            break;
        case 'forest':
        case 'forest_path':
            drawForestIcon(x, y, size);
            break;
        case 'stadium':
            drawStadiumIcon(x, y, size);
            break;
        case 'mall':
        case 'business_district':
        case 'financial_center':
        case 'new_city':
        case 'new_district':
        case 'qianjiang_new_city':
            drawMallIcon(x, y, size);
            break;
        case 'museum':
        case 'shaanxi_history_museum':
            drawMuseumIcon(x, y, size);
            break;
        case 'library':
            drawLibraryIcon(x, y, size);
            break;
        case 'building':
        case 'admin':
            drawBuildingIcon(x, y, size);
            break;
        case 'lab':
            drawLabIcon(x, y, size);
            break;
        case 'gym':
        case 'sports_center':
            drawGymIcon(x, y, size);
            break;
        case 'dorm':
            drawDormIcon(x, y, size);
            break;
        case 'canteen':
            drawCanteenIcon(x, y, size);
            break;
        case 'park':
        case 'garden':
        case 'garden_ruins':
        case 'traditional_garden':
        case 'song_city':
        case 'tang_paradise':
            drawParkIcon(x, y, size);
            break;
        case 'wall':
        case 'xian_city_wall':
            drawWallIcon(x, y, size);
            break;
        case 'pagoda':
        case 'leifeng_pagoda':
        case 'giant_wild_goose_pagoda':
        case 'small_wild_goose_pagoda':
            drawPagodaIcon(x, y, size);
            break;
        case 'square':
            drawSquareIcon(x, y, size);
            break;
        case 'street':
        case 'alley':
        case 'old_street':
        case 'pedestrian_street':
        case 'hefang_street':
        case 'muslim_street':
            drawStreetIcon(x, y, size);
            break;
        case 'station':
            drawStationIcon(x, y, size);
            break;
        case 'cable_car':
            drawCableCarIcon(x, y, size);
            break;
        case 'picnic':
            drawPicnicIcon(x, y, size);
            break;
        case 'souvenir':
            drawSouvenirIcon(x, y, size);
            break;
        case 'hot_spring':
        case 'hot_spring_area':
            drawHotSpringIcon(x, y, size);
            break;
        case 'visitor_center':
            drawVisitorCenterIcon(x, y, size);
            break;
        case 'pavilion':
            drawPavilionIcon(x, y, size);
            break;
        case 'city':
            drawCityIcon(x, y, size);
            break;
        case 'panda':
            drawPandaIcon(x, y, size);
            break;
        case 'memorial_hall':
            drawMemorialHallIcon(x, y, size);
            break;
        case 'tea_garden':
        case 'longjing_tea_garden':
            drawTeaGardenIcon(x, y, size);
            break;
        case 'bridge':
        case 'broken_bridge':
            drawBridgeIcon(x, y, size);
            break;
        case 'levee':
        case 'sudi':
            drawLeveeIcon(x, y, size);
            break;
        case 'terra_cotta':
        case 'warriors':
            drawTerraCottaIcon(x, y, size);
            break;
        case 'hot_pot':
            drawHotPotIcon(x, y, size);
            break;
        case 'lamasery':
        case 'buddhist_temple':
        case 'lingyin_temple':
            drawLamaseryIcon(x, y, size);
            break;
        case 'bund':
            drawBundIcon(x, y, size);
            break;
        case 'disney':
            drawDisneyIcon(x, y, size);
            break;
        case 'canton_tower':
            drawCantonTowerIcon(x, y, size);
            break;
        case 'ancestral_hall':
            drawAncestralHallIcon(x, y, size);
            break;
        case 'island':
            drawIslandIcon(x, y, size);
            break;
        case 'resort':
            drawResortIcon(x, y, size);
            break;
        case 'zoo':
            drawZooIcon(x, y, size);
            break;
        case 'ancient_town':
            drawAncientTownIcon(x, y, size);
            break;
        case 'canal':
            drawCanalIcon(x, y, size);
            break;
        case 'historic_site':
        case 'temple_ruins':
            drawHistoricSiteIcon(x, y, size);
            break;
        case 'feilai_feng':
            drawFeilaiFengIcon(x, y, size);
            break;
        case 'huaqing_pool':
            drawHuaqingPoolIcon(x, y, size);
            break;
        case 'bell_tower':
            drawBellTowerIcon(x, y, size);
            break;
        case 'drum_tower':
            drawDrumTowerIcon(x, y, size);
            break;
        default:
            drawBuildingIcon(x, y, size);
    }
    
    ctx.restore();
}

function drawPalaceIcon(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x - size * 0.5, y + size * 0.4);
    ctx.lineTo(x - size * 0.5, y - size * 0.1);
    ctx.lineTo(x, y - size * 0.5);
    ctx.lineTo(x + size * 0.5, y - size * 0.1);
    ctx.lineTo(x + size * 0.5, y + size * 0.4);
    ctx.closePath();
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x - size * 0.15, y + size * 0.1, size * 0.3, size * 0.3);
    ctx.stroke();
}

function drawTempleIcon(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.5);
    ctx.lineTo(x - size * 0.5, y - size * 0.1);
    ctx.lineTo(x - size * 0.5, y + size * 0.4);
    ctx.lineTo(x + size * 0.5, y + size * 0.4);
    ctx.lineTo(x + size * 0.5, y - size * 0.1);
    ctx.closePath();
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.5);
    ctx.lineTo(x - size * 0.6, y - size * 0.2);
    ctx.moveTo(x, y - size * 0.5);
    ctx.lineTo(x + size * 0.6, y - size * 0.2);
    ctx.stroke();
}

function drawTowerIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.2, y - size * 0.5, size * 0.4, size * 0.9);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.7);
    ctx.lineTo(x - size * 0.25, y - size * 0.5);
    ctx.lineTo(x + size * 0.25, y - size * 0.5);
    ctx.closePath();
    ctx.fill();
}

function drawGateIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.5, y - size * 0.3, size * 0.2, size * 0.7);
    ctx.rect(x + size * 0.3, y - size * 0.3, size * 0.2, size * 0.7);
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x - size * 0.5, y - size * 0.4, size, size * 0.15);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(x, y - size * 0.4, size * 0.1, Math.PI, 0);
    ctx.fill();
}

function drawMountainIcon(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x - size * 0.5, y + size * 0.35);
    ctx.lineTo(x, y - size * 0.45);
    ctx.lineTo(x + size * 0.5, y + size * 0.35);
    ctx.closePath();
    ctx.fill();
}

function drawLakeIcon(x, y, size) {
    ctx.beginPath();
    ctx.ellipse(x, y + size * 0.1, size * 0.45, size * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();
}

function drawWaterfallIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.25, y - size * 0.3, size * 0.5, size * 0.6);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x - size * 0.15, y - size * 0.3);
    ctx.lineTo(x - size * 0.15, y + size * 0.3);
    ctx.moveTo(x, y - size * 0.3);
    ctx.lineTo(x, y + size * 0.3);
    ctx.moveTo(x + size * 0.15, y - size * 0.3);
    ctx.lineTo(x + size * 0.15, y + size * 0.3);
    ctx.stroke();
}

function drawForestIcon(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x - size * 0.3, y + size * 0.4);
    ctx.lineTo(x - size * 0.3, y + size * 0.1);
    ctx.lineTo(x, y - size * 0.5);
    ctx.lineTo(x + size * 0.3, y + size * 0.1);
    ctx.lineTo(x + size * 0.3, y + size * 0.4);
    ctx.closePath();
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x - size * 0.5, y + size * 0.4);
    ctx.lineTo(x - size * 0.3, y + size * 0.1);
    ctx.lineTo(x - size * 0.1, y + size * 0.4);
    ctx.closePath();
    ctx.fill();
}

function drawStadiumIcon(x, y, size) {
    ctx.beginPath();
    ctx.ellipse(x, y, size * 0.5, size * 0.35, 0, 0, Math.PI * 2);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.ellipse(x, y, size * 0.3, size * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
}

function drawMallIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.3, y - size * 0.25, size * 0.6, size * 0.5);
    ctx.fill();
}

function drawMuseumIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.4, y - size * 0.1, size * 0.8, size * 0.5);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x - size * 0.5, y - size * 0.1);
    ctx.lineTo(x, y - size * 0.5);
    ctx.lineTo(x + size * 0.5, y - size * 0.1);
    ctx.closePath();
    ctx.fill();
}

function drawLibraryIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.3, y - size * 0.35, size * 0.6, size * 0.7);
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x - size * 0.2, y - size * 0.2, size * 0.4, size * 0.08);
    ctx.stroke();
    ctx.beginPath();
    ctx.rect(x - size * 0.2, y, size * 0.4, size * 0.08);
    ctx.stroke();
    ctx.beginPath();
    ctx.rect(x - size * 0.2, y + size * 0.2, size * 0.4, size * 0.08);
    ctx.stroke();
}

function drawBuildingIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.3, y - size * 0.35, size * 0.6, size * 0.7);
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x - size * 0.1, y + size * 0.1, size * 0.2, size * 0.25);
    ctx.stroke();
}

function drawLabIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.25, y - size * 0.25, size * 0.5, size * 0.5);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.25);
    ctx.lineTo(x, y - size * 0.4);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.rect(x - size * 0.12, y - size * 0.1, size * 0.24, size * 0.2);
    ctx.stroke();
}

function drawGymIcon(x, y, size) {
    ctx.beginPath();
    ctx.ellipse(x, y, size * 0.45, size * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.ellipse(x, y, size * 0.2, size * 0.12, 0, 0, Math.PI * 2);
    ctx.stroke();
}

function drawDormIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.25, y - size * 0.3, size * 0.5, size * 0.6);
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x - size * 0.15, y - size * 0.2, size * 0.1, size * 0.1);
    ctx.stroke();
    ctx.beginPath();
    ctx.rect(x + size * 0.05, y - size * 0.2, size * 0.1, size * 0.1);
    ctx.stroke();
}

function drawCanteenIcon(x, y, size) {
    ctx.beginPath();
    ctx.ellipse(x, y + size * 0.1, size * 0.4, size * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x - size * 0.3, y - size * 0.1);
    ctx.quadraticCurveTo(x, y - size * 0.4, x + size * 0.3, y - size * 0.1);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(x, y + size * 0.1, size * 0.15, 0, Math.PI * 2);
    ctx.stroke();
}

function drawParkIcon(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.45);
    ctx.bezierCurveTo(x - size * 0.45, y - size * 0.25, x - size * 0.45, y + size * 0.15, x - size * 0.15, y + size * 0.35);
    ctx.lineTo(x + size * 0.15, y + size * 0.35);
    ctx.bezierCurveTo(x + size * 0.45, y + size * 0.15, x + size * 0.45, y - size * 0.25, x, y - size * 0.45);
    ctx.fill();
}

function drawWallIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.4, y - size * 0.2, size * 0.8, size * 0.5);
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x - size * 0.35, y - size * 0.35, size * 0.15, size * 0.15);
    ctx.fill();
    ctx.beginPath();
    ctx.rect(x - size * 0.075, y - size * 0.35, size * 0.15, size * 0.15);
    ctx.fill();
    ctx.beginPath();
    ctx.rect(x + size * 0.2, y - size * 0.35, size * 0.15, size * 0.15);
    ctx.fill();
}

function drawPagodaIcon(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.4);
    ctx.lineTo(x - size * 0.3, y - size * 0.1);
    ctx.lineTo(x + size * 0.3, y - size * 0.1);
    ctx.closePath();
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.1);
    ctx.lineTo(x - size * 0.25, y + size * 0.2);
    ctx.lineTo(x + size * 0.25, y + size * 0.2);
    ctx.closePath();
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.4);
    ctx.lineTo(x, y - size * 0.55);
    ctx.stroke();
}

function drawSquareIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.35, y - size * 0.35, size * 0.7, size * 0.7);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(x, y, size * 0.15, 0, Math.PI * 2);
    ctx.stroke();
}

function drawStreetIcon(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x - size * 0.4, y - size * 0.4);
    ctx.lineTo(x + size * 0.4, y + size * 0.4);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.rect(x - size * 0.35, y - size * 0.35, size * 0.18, size * 0.18);
    ctx.fill();
    ctx.beginPath();
    ctx.rect(x + size * 0.17, y + size * 0.17, size * 0.18, size * 0.18);
    ctx.fill();
}

function drawStationIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.3, y - size * 0.25, size * 0.6, size * 0.5);
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x - size * 0.15, y, size * 0.3, size * 0.25);
    ctx.stroke();
}

function drawCableCarIcon(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x - size * 0.3, y - size * 0.3);
    ctx.lineTo(x + size * 0.3, y - size * 0.15);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.rect(x - size * 0.15, y - size * 0.1, size * 0.3, size * 0.25);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.3);
    ctx.lineTo(x, y - size * 0.1);
    ctx.stroke();
}

function drawPicnicIcon(x, y, size) {
    ctx.beginPath();
    ctx.ellipse(x, y + size * 0.2, size * 0.4, size * 0.15, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x - size * 0.1, y + size * 0.2);
    ctx.lineTo(x - size * 0.15, y - size * 0.2);
    ctx.lineTo(x + size * 0.15, y - size * 0.2);
    ctx.lineTo(x + size * 0.1, y + size * 0.2);
    ctx.closePath();
    ctx.fill();
}

function drawSouvenirIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.3, y - size * 0.2, size * 0.6, size * 0.5);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x - size * 0.3, y - size * 0.2);
    ctx.lineTo(x - size * 0.15, y - size * 0.4);
    ctx.lineTo(x + size * 0.15, y - size * 0.4);
    ctx.lineTo(x + size * 0.3, y - size * 0.2);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(x, y, size * 0.1, 0, Math.PI * 2);
    ctx.stroke();
}

function drawHotSpringIcon(x, y, size) {
    ctx.beginPath();
    ctx.ellipse(x, y + size * 0.1, size * 0.45, size * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();
    
    for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(x - size * 0.2 + i * size * 0.2, y - size * 0.1 - i * size * 0.1, size * 0.05, 0, Math.PI * 2);
        ctx.stroke();
    }
}

function drawVisitorCenterIcon(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.5);
    ctx.lineTo(x - size * 0.45, y - size * 0.1);
    ctx.lineTo(x - size * 0.45, y + size * 0.3);
    ctx.lineTo(x + size * 0.45, y + size * 0.3);
    ctx.lineTo(x + size * 0.45, y - size * 0.1);
    ctx.closePath();
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.2);
    ctx.lineTo(x, y + size * 0.2);
    ctx.moveTo(x - size * 0.2, y);
    ctx.lineTo(x + size * 0.2, y);
    ctx.stroke();
}

function drawPavilionIcon(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.5);
    ctx.lineTo(x - size * 0.4, y - size * 0.15);
    ctx.lineTo(x + size * 0.4, y - size * 0.15);
    ctx.closePath();
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x - size * 0.3, y - size * 0.15);
    ctx.lineTo(x - size * 0.3, y + size * 0.3);
    ctx.moveTo(x + size * 0.3, y - size * 0.15);
    ctx.lineTo(x + size * 0.3, y + size * 0.3);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(x - size * 0.3, y + size * 0.3);
    ctx.lineTo(x + size * 0.3, y + size * 0.3);
    ctx.stroke();
}

function drawCityIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.25, y - size * 0.35, size * 0.25, size * 0.7);
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x, y - size * 0.3, size * 0.25, size * 0.6);
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x + size * 0.1, y - size * 0.15, size * 0.15, size * 0.45);
    ctx.fill();
}

function drawPandaIcon(x, y, size) {
    ctx.beginPath();
    ctx.ellipse(x, y + size * 0.05, size * 0.25, size * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(x, y - size * 0.15, size * 0.18, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(x - size * 0.15, y - size * 0.25, size * 0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + size * 0.15, y - size * 0.25, size * 0.06, 0, Math.PI * 2);
    ctx.fill();
}

function drawMemorialHallIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.3, y - size * 0.1, size * 0.6, size * 0.4);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.4);
    ctx.lineTo(x - size * 0.3, y - size * 0.1);
    ctx.lineTo(x + size * 0.3, y - size * 0.1);
    ctx.closePath();
    ctx.fill();
}

function drawTeaGardenIcon(x, y, size) {
    ctx.beginPath();
    ctx.ellipse(x, y + size * 0.15, size * 0.35, size * 0.12, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.ellipse(x - size * 0.15, y - size * 0.05, size * 0.12, size * 0.08, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x + size * 0.15, y - size * 0.05, size * 0.12, size * 0.08, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x, y - size * 0.15, size * 0.1, size * 0.07, 0, 0, Math.PI * 2);
    ctx.fill();
}

function drawBridgeIcon(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x - size * 0.4, y + size * 0.2);
    ctx.lineTo(x + size * 0.4, y + size * 0.2);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(x - size * 0.4, y + size * 0.2);
    ctx.quadraticCurveTo(x, y - size * 0.2, x + size * 0.4, y + size * 0.2);
    ctx.stroke();
}

function drawLeveeIcon(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x - size * 0.35, y + size * 0.2);
    ctx.lineTo(x + size * 0.35, y - size * 0.2);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(x - size * 0.2, y + size * 0.1);
    ctx.lineTo(x + size * 0.2, y - size * 0.1);
    ctx.stroke();
}

function drawTerraCottaIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.12, y - size * 0.35, size * 0.24, size * 0.25);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(x, y - size * 0.45, size * 0.1, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x - size * 0.25, y - size * 0.1, size * 0.5, size * 0.45);
    ctx.fill();
}

function drawHotPotIcon(x, y, size) {
    ctx.beginPath();
    ctx.ellipse(x, y + size * 0.1, size * 0.35, size * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(x, y - size * 0.1, size * 0.25, Math.PI, 0);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.1);
    ctx.lineTo(x, y + size * 0.25);
    ctx.stroke();
}

function drawLamaseryIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.3, y - size * 0.15, size * 0.6, size * 0.5);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.45);
    ctx.lineTo(x - size * 0.2, y - size * 0.15);
    ctx.lineTo(x + size * 0.2, y - size * 0.15);
    ctx.closePath();
    ctx.fill();
}

function drawBundIcon(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x - size * 0.5, y + size * 0.3);
    ctx.lineTo(x + size * 0.5, y + size * 0.3);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.rect(x - size * 0.4, y - size * 0.3, size * 0.25, size * 0.6);
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x - size * 0.1, y - size * 0.5, size * 0.3, size * 0.8);
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x + size * 0.25, y - size * 0.2, size * 0.2, size * 0.5);
    ctx.fill();
}

function drawDisneyIcon(x, y, size) {
    ctx.beginPath();
    ctx.arc(x, y, size * 0.25, 0, Math.PI * 2);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(x - size * 0.15, y - size * 0.15, size * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + size * 0.15, y - size * 0.15, size * 0.1, 0, Math.PI * 2);
    ctx.fill();
}

function drawCantonTowerIcon(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x - size * 0.12, y + size * 0.35);
    ctx.lineTo(x - size * 0.08, y);
    ctx.quadraticCurveTo(x, y - size * 0.2, x + size * 0.08, y);
    ctx.lineTo(x + size * 0.12, y + size * 0.35);
    ctx.closePath();
    ctx.fill();
}

function drawAncestralHallIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.3, y - size * 0.12, size * 0.6, size * 0.45);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.4);
    ctx.lineTo(x - size * 0.35, y - size * 0.12);
    ctx.lineTo(x + size * 0.35, y - size * 0.12);
    ctx.closePath();
    ctx.fill();
}

function drawIslandIcon(x, y, size) {
    ctx.beginPath();
    ctx.ellipse(x, y, size * 0.4, size * 0.25, 0.3, 0, Math.PI * 2);
    ctx.fill();
}

function drawResortIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.25, y - size * 0.15, size * 0.5, size * 0.5);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.45);
    ctx.lineTo(x - size * 0.3, y - size * 0.15);
    ctx.lineTo(x + size * 0.3, y - size * 0.15);
    ctx.closePath();
    ctx.fill();
}

function drawZooIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.3, y - size * 0.25, size * 0.6, size * 0.55);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(x - size * 0.12, y - size * 0.05, size * 0.1, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + size * 0.12, y - size * 0.05, size * 0.1, 0, Math.PI * 2);
    ctx.stroke();
}

function drawAncientTownIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.3, y - size * 0.15, size * 0.25, size * 0.5);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x - size * 0.3, y - size * 0.15);
    ctx.lineTo(x - size * 0.175, y - size * 0.4);
    ctx.lineTo(x - size * 0.05, y - size * 0.15);
    ctx.closePath();
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x, y - size * 0.1, size * 0.3, size * 0.45);
    ctx.fill();
}

function drawCanalIcon(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x - size * 0.4, y + size * 0.1);
    ctx.quadraticCurveTo(x, y - size * 0.1, x + size * 0.4, y + size * 0.1);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(x - size * 0.4, y + size * 0.3);
    ctx.quadraticCurveTo(x, y + size * 0.1, x + size * 0.4, y + size * 0.3);
    ctx.stroke();
}

function drawHistoricSiteIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.3, y, size * 0.12, size * 0.35);
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x + size * 0.18, y + size * 0.08, size * 0.12, size * 0.27);
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x - size * 0.08, y + size * 0.15, size * 0.16, size * 0.2);
    ctx.fill();
}

function drawFeilaiFengIcon(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x - size * 0.4, y + size * 0.35);
    ctx.lineTo(x - size * 0.25, y - size * 0.25);
    ctx.lineTo(x, y - size * 0.4);
    ctx.lineTo(x + size * 0.25, y - size * 0.1);
    ctx.lineTo(x + size * 0.4, y + size * 0.35);
    ctx.closePath();
    ctx.fill();
}

function drawHuaqingPoolIcon(x, y, size) {
    ctx.beginPath();
    ctx.ellipse(x, y + size * 0.1, size * 0.35, size * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x - size * 0.25, y - size * 0.3, size * 0.15, size * 0.3);
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x + size * 0.1, y - size * 0.25, size * 0.15, size * 0.25);
    ctx.fill();
}

function drawBellTowerIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.3, y - size * 0.12, size * 0.6, size * 0.45);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.45);
    ctx.lineTo(x - size * 0.3, y - size * 0.12);
    ctx.lineTo(x + size * 0.3, y - size * 0.12);
    ctx.closePath();
    ctx.fill();
}

function drawDrumTowerIcon(x, y, size) {
    ctx.beginPath();
    ctx.rect(x - size * 0.3, y - size * 0.15, size * 0.6, size * 0.5);
    ctx.fill();
    
    ctx.beginPath();
    ctx.rect(x - size * 0.22, y - size * 0.35, size * 0.44, size * 0.2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.5);
    ctx.lineTo(x - size * 0.25, y - size * 0.35);
    ctx.lineTo(x + size * 0.25, y - size * 0.35);
    ctx.closePath();
    ctx.fill();
}

function drawNode(node) {
    const isSelected = selectedNodes.some(n => n.id === node.id);
    const radius = isSelected ? 35 : 28;
    
    ctx.beginPath();
    ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
    
    if (isSelected) {
        ctx.fillStyle = node.color;
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius + 4, 0, Math.PI * 2);
        ctx.strokeStyle = node.color;
        ctx.lineWidth = 2;
        ctx.stroke();
    } else {
        ctx.fillStyle = node.color;
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
    }
    
    drawIcon(node, radius);
    
    ctx.fillStyle = '#333';
    ctx.font = '11px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(node.name, node.x, node.y + radius + 15);
}

function drawShortestPath() {
    if (!shortestPath || shortestPath.length < 2) return;
    
    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = 3;
    ctx.setLineDash([]);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    ctx.beginPath();
    for (let i = 0; i < shortestPath.length; i++) {
        const node = shortestPath[i];
        if (i === 0) {
            ctx.moveTo(node.x, node.y);
        } else {
            ctx.lineTo(node.x, node.y);
        }
    }
    ctx.stroke();
    
    for (let i = 0; i < shortestPath.length - 1; i++) {
        drawArrow(shortestPath[i], shortestPath[i + 1]);
    }
    
    for (let i = 0; i < shortestPath.length - 1; i++) {
        const node1 = shortestPath[i];
        const node2 = shortestPath[i + 1];
        const pixelDistance = getDistance(node1, node2);
        const scaledDistance = getScaledDistance(pixelDistance, currentMap.mapType);
        drawDistanceLabel(node1, node2, scaledDistance, i);
    }
}

function drawArrow(from, to) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const angle = Math.atan2(dy, dx);
    
    const arrowSize = 12;
    const arrowX = to.x - Math.cos(angle) * 28;
    const arrowY = to.y - Math.sin(angle) * 28;
    
    ctx.fillStyle = '#e74c3c';
    ctx.beginPath();
    ctx.moveTo(arrowX, arrowY);
    ctx.lineTo(
        arrowX - arrowSize * Math.cos(angle - Math.PI / 6),
        arrowY - arrowSize * Math.sin(angle - Math.PI / 6)
    );
    ctx.lineTo(
        arrowX - arrowSize * Math.cos(angle + Math.PI / 6),
        arrowY - arrowSize * Math.sin(angle + Math.PI / 6)
    );
    ctx.closePath();
    ctx.fill();
}

function drawDistanceLabel(node1, node2, distance, index) {
    const midX = (node1.x + node2.x) / 2;
    const midY = (node1.y + node2.y) / 2;
    
    const offsetY = index % 2 === 0 ? -20 : 20;
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    const unit = getDistanceUnit(currentMap.mapType);
    let text;
    if (distance < 1) {
        text = (distance * 1000).toFixed(0) + 'm';
    } else {
        text = distance.toFixed(1) + unit;
    }
    const textWidth = ctx.measureText(text).width + 16;
    
    ctx.fillRect(midX - textWidth / 2, midY + offsetY - 12, textWidth, 24);
    
    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = 1;
    ctx.strokeRect(midX - textWidth / 2, midY + offsetY - 12, textWidth, 24);
    
    ctx.fillStyle = '#e74c3c';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, midX, midY + offsetY);
}

function setupEventListeners() {
    canvas.addEventListener('click', handleCanvasClick);
    calculateBtn.addEventListener('click', calculateShortestPath);
    resetBtn.addEventListener('click', resetSelection);
}

function handleCanvasClick(e) {
    if (!currentMap) return;
    
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    
    let clickedNode = null;
    for (const node of currentMap.nodes) {
        const distance = Math.sqrt(Math.pow(x - node.x, 2) + Math.pow(y - node.y, 2));
        if (distance <= 22) {
            clickedNode = node;
            break;
        }
    }
    
    if (clickedNode) {
        toggleNodeSelection(clickedNode);
    }
}

function toggleNodeSelection(node) {
    const index = selectedNodes.findIndex(n => n.id === node.id);
    
    if (index > -1) {
        selectedNodes.splice(index, 1);
    } else {
        if (selectedNodes.length >= MAX_NODES) {
            alert(`最多只能选择 ${MAX_NODES} 个节点！`);
            return;
        }
        selectedNodes.push(node);
    }
    
    updateUI();
    drawMap();
}

function updateUI() {
    updateSelectedNodesDisplay();
    updateDistanceMatrix();
    updateCalculateButton();
}

function updateSelectedNodesDisplay() {
    if (selectedNodes.length === 0) {
        selectedNodesDiv.innerHTML = '<p class="empty-message">请点击地图上的节点进行选择</p>';
        return;
    }
    
    selectedNodesDiv.innerHTML = '';
    selectedNodes.forEach(node => {
        const tag = document.createElement('span');
        tag.className = 'node-tag';
        tag.style.background = node.color;
        tag.innerHTML = `
            ${node.id}. ${node.name}
            <button class="remove-btn" data-id="${node.id}">×</button>
        `;
        
        tag.querySelector('.remove-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            toggleNodeSelection(node);
        });
        
        selectedNodesDiv.appendChild(tag);
    });
}

function updateDistanceMatrix() {
    if (selectedNodes.length < 2) {
        distanceMatrixDiv.innerHTML = '<p class="empty-message">选择至少2个节点后显示距离</p>';
        return;
    }
    
    let html = '<table class="distance-table"><thead><tr><th></th>';
    selectedNodes.forEach(node => {
        html += `<th>${node.id}</th>`;
    });
    html += '</tr></thead><tbody>';
    
    selectedNodes.forEach((node1, i) => {
        html += `<tr><th>${node1.id}</th>`;
        selectedNodes.forEach((node2, j) => {
            if (i === j) {
                html += '<td style="background: #f0f0f0;">-</td>';
            } else {
                const pixelDistance = getDistance(node1, node2);
                const scaledDistance = getScaledDistance(pixelDistance, currentMap.mapType);
                const unit = getDistanceUnit(currentMap.mapType);
                let distanceText;
                if (scaledDistance < 1) {
                    distanceText = (scaledDistance * 1000).toFixed(0) + 'm';
                } else {
                    distanceText = scaledDistance.toFixed(1) + unit;
                }
                html += `<td>${distanceText}</td>`;
            }
        });
        html += '</tr>';
    });
    
    html += '</tbody></table>';
    distanceMatrixDiv.innerHTML = html;
}

function updateCalculateButton() {
    if (selectedNodes.length >= 2) {
        calculateBtn.disabled = false;
    } else {
        calculateBtn.disabled = true;
    }
}

function permute(arr) {
    if (arr.length <= 1) return [arr];
    
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        const current = arr[i];
        const remaining = arr.slice(0, i).concat(arr.slice(i + 1));
        const remainingPermuted = permute(remaining);
        
        for (const perm of remainingPermuted) {
            result.push([current, ...perm]);
        }
    }
    return result;
}

function calculatePathDistance(path) {
    let total = 0;
    for (let i = 0; i < path.length - 1; i++) {
        total += getDistance(path[i], path[i + 1]);
    }
    return total;
}

function calculateShortestPath() {
    if (selectedNodes.length < 2) {
        alert('请至少选择2个节点！');
        return;
    }
    
    if (selectedNodes.length === 2) {
        shortestPath = [...selectedNodes, selectedNodes[0]];
        shortestDistance = getDistance(selectedNodes[0], selectedNodes[1]);
        displayResult();
        drawMap();
        return;
    }
    
    const nodesToPermute = selectedNodes.slice(1);
    const permutations = permute(nodesToPermute);
    
    shortestDistance = Infinity;
    shortestPath = null;
    
    let iterations = 0;
    const totalIterations = permutations.length;
    console.log(`开始计算最短路径，共需要 ${totalIterations} 次计算...`);
    
    for (const perm of permutations) {
        const path = [selectedNodes[0], ...perm, selectedNodes[0]];
        const distance = calculatePathDistance(path);
        
        if (distance < shortestDistance) {
            shortestDistance = distance;
            shortestPath = path;
        }
        
        iterations++;
        if (iterations % 100 === 0) {
            console.log(`已完成 ${iterations}/${totalIterations} 次计算`);
        }
    }
    
    console.log(`计算完成！最短距离: ${shortestDistance.toFixed(2)}`);
    
    displayResult();
    drawMap();
}

function displayResult() {
    resultPanel.style.display = 'block';
    
    pathDisplay.innerHTML = '';
    for (let i = 0; i < shortestPath.length; i++) {
        const nodeSpan = document.createElement('span');
        nodeSpan.className = 'path-node';
        nodeSpan.textContent = `${shortestPath[i].id}. ${shortestPath[i].name}`;
        pathDisplay.appendChild(nodeSpan);
        
        if (i < shortestPath.length - 1) {
            const arrow = document.createElement('span');
            arrow.className = 'path-arrow';
            arrow.textContent = ' → ';
            pathDisplay.appendChild(arrow);
        }
    }
    
    const scaledDistance = getScaledDistance(shortestDistance, currentMap.mapType);
    const unit = getDistanceUnit(currentMap.mapType);
    let distanceText;
    if (scaledDistance < 1) {
        distanceText = (scaledDistance * 1000).toFixed(0) + ' 米';
    } else {
        distanceText = scaledDistance.toFixed(2) + ' ' + unit;
    }
    totalDistanceSpan.textContent = distanceText;
}

function resetSelection() {
    selectedNodes = [];
    shortestPath = null;
    shortestDistance = Infinity;
    resultPanel.style.display = 'none';
    
    updateUI();
    drawMap();
}

init();
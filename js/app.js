let currentMap = null;
let selectedNodes = [];
let shortestPath = null;
let shortestDistance = Infinity;
const MAX_NODES = 6;

const DPR = window.devicePixelRatio || 2;
const CANVAS_WIDTH = 960;
const CANVAS_HEIGHT = 720;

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
const mapStats = document.getElementById('mapStats');
const totalNodes = document.getElementById('totalNodes');
const nodeCount = document.getElementById('nodeCount');

function init() {
    setupCanvas();
    renderMapSelector();
    setupEventListeners();
    drawEmptyCanvas();
}

function setupCanvas() {
    canvas.width = CANVAS_WIDTH * DPR;
    canvas.height = CANVAS_HEIGHT * DPR;
    canvas.style.width = CANVAS_WIDTH + 'px';
    canvas.style.height = CANVAS_HEIGHT + 'px';
    ctx.scale(DPR, DPR);
    
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
}

function renderMapSelector() {
    mapSelector.innerHTML = '';
    maps.forEach(map => {
        const card = document.createElement('div');
        card.className = 'map-card-item';
        card.innerHTML = `
            <h3>${map.name}</h3>
            <p>${map.nodes.length} 个节点</p>
        `;
        card.addEventListener('click', () => selectMap(map));
        mapSelector.appendChild(card);
    });
}

function selectMap(map) {
    currentMap = map;
    resetSelection();
    
    document.querySelectorAll('.map-card-item').forEach(card => {
        card.classList.remove('selected');
    });
    mapSelector.children[maps.indexOf(map)].classList.add('selected');
    
    mapTitle.textContent = map.name;
    mapDescription.textContent = map.description;
    mapStats.style.display = 'flex';
    totalNodes.textContent = map.nodes.length;
    
    drawMap();
}

function drawEmptyCanvas() {
    const gradient = ctx.createLinearGradient(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    gradient.addColorStop(0, '#f8fafc');
    gradient.addColorStop(1, '#f1f5f9');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    drawSubtleGrid();
    
    ctx.fillStyle = '#64748b';
    ctx.font = `${20 * DPR}px 'Inter', 'Noto Sans SC', sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('从左侧选择一张地图开始', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);
    
    ctx.fillStyle = '#94a3b8';
    ctx.font = `${14 * DPR}px 'Inter', 'Noto Sans SC', sans-serif`;
    ctx.fillText('5张精美地图等待探索', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 30);
}

function drawSubtleGrid() {
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
    ctx.lineWidth = 1;
    
    for (let x = 0; x <= CANVAS_WIDTH; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CANVAS_HEIGHT);
        ctx.stroke();
    }
    
    for (let y = 0; y <= CANVAS_HEIGHT; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(CANVAS_WIDTH, y);
        ctx.stroke();
    }
}

function drawMap() {
    if (!currentMap) return;
    
    const gradient = ctx.createLinearGradient(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    gradient.addColorStop(0, currentMap.background || '#f8fafc');
    gradient.addColorStop(0.5, '#ffffff');
    gradient.addColorStop(1, currentMap.background || '#f1f5f9');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    drawEnhancedGrid();
    drawDecorativeElements();
    
    if (shortestPath && shortestPath.length > 0) {
        drawShortestPath();
    }
    
    currentMap.nodes.forEach(node => {
        drawNode(node);
    });
}

function drawEnhancedGrid() {
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
    ctx.lineWidth = 1;
    
    for (let x = 0; x <= CANVAS_WIDTH; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CANVAS_HEIGHT);
        ctx.stroke();
    }
    
    for (let y = 0; y <= CANVAS_HEIGHT; y += 60) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(CANVAS_WIDTH, y);
        ctx.stroke();
    }
    
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
    ctx.lineWidth = 1.5;
    
    for (let x = 0; x <= CANVAS_WIDTH; x += 180) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CANVAS_HEIGHT);
        ctx.stroke();
    }
    
    for (let y = 0; y <= CANVAS_HEIGHT; y += 180) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(CANVAS_WIDTH, y);
        ctx.stroke();
    }
}

function drawDecorativeElements() {
    const gradient1 = ctx.createRadialGradient(100, 100, 0, 100, 100, 200);
    gradient1.addColorStop(0, 'rgba(14, 165, 233, 0.03)');
    gradient1.addColorStop(1, 'rgba(14, 165, 233, 0)');
    ctx.fillStyle = gradient1;
    ctx.fillRect(-100, -100, 400, 400);
    
    const gradient2 = ctx.createRadialGradient(CANVAS_WIDTH - 100, CANVAS_HEIGHT - 100, 0, CANVAS_WIDTH - 100, CANVAS_HEIGHT - 100, 200);
    gradient2.addColorStop(0, 'rgba(16, 185, 129, 0.03)');
    gradient2.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = gradient2;
    ctx.fillRect(CANVAS_WIDTH - 300, CANVAS_HEIGHT - 300, 400, 400);
}

function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
}

function drawNode(node) {
    const isSelected = selectedNodes.some(n => n.id === node.id);
    const baseRadius = isSelected ? 32 : 24;
    
    ctx.save();
    
    if (isSelected) {
        const glowGradient = ctx.createRadialGradient(
            node.x, node.y, baseRadius * 0.5,
            node.x, node.y, baseRadius * 2
        );
        const rgb = hexToRgb(node.color);
        glowGradient.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.4)`);
        glowGradient.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
        
        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, baseRadius * 2, 0, Math.PI * 2);
        ctx.fill();
    }
    
    const shadowRadius = isSelected ? 20 : 12;
    ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
    ctx.shadowBlur = shadowRadius;
    ctx.shadowOffsetY = isSelected ? 6 : 4;
    
    ctx.beginPath();
    ctx.arc(node.x, node.y, baseRadius, 0, Math.PI * 2);
    ctx.fillStyle = node.color;
    ctx.fill();
    
    ctx.shadowColor = 'transparent';
    
    const innerGradient = ctx.createRadialGradient(
        node.x - baseRadius * 0.3, node.y - baseRadius * 0.3, 0,
        node.x, node.y, baseRadius
    );
    innerGradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
    innerGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
    innerGradient.addColorStop(1, 'rgba(0, 0, 0, 0.05)');
    
    ctx.beginPath();
    ctx.arc(node.x, node.y, baseRadius, 0, Math.PI * 2);
    ctx.fillStyle = innerGradient;
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(node.x, node.y, baseRadius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.lineWidth = isSelected ? 3 : 2;
    ctx.stroke();
    
    if (isSelected) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, baseRadius + 6, 0, Math.PI * 2);
        ctx.strokeStyle = node.color;
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
    }
    
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${isSelected ? 18 : 14}px 'Inter', 'Noto Sans SC', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(node.id.toString(), node.x, node.y);
    
    const labelY = node.y + baseRadius + 18;
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    const text = node.name;
    ctx.font = `500 12px 'Inter', 'Noto Sans SC', sans-serif`;
    const textWidth = ctx.measureText(text).width + 16;
    
    ctx.beginPath();
    ctx.roundRect(node.x - textWidth / 2, labelY - 10, textWidth, 24, 8);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();
    
    ctx.fillStyle = '#475569';
    ctx.font = `500 12px 'Inter', 'Noto Sans SC', sans-serif`;
    ctx.fillText(text, node.x, labelY + 2);
    
    ctx.restore();
}

function drawShortestPath() {
    if (!shortestPath || shortestPath.length < 2) return;
    
    ctx.save();
    
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.15)';
    ctx.lineWidth = 20;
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
    
    const lineGradient = ctx.createLinearGradient(
        shortestPath[0].x, shortestPath[0].y,
        shortestPath[shortestPath.length - 1].x, shortestPath[shortestPath.length - 1].y
    );
    lineGradient.addColorStop(0, '#ef4444');
    lineGradient.addColorStop(0.5, '#f97316');
    lineGradient.addColorStop(1, '#ef4444');
    
    ctx.strokeStyle = lineGradient;
    ctx.lineWidth = 4;
    ctx.setLineDash([]);
    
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
        drawEnhancedArrow(shortestPath[i], shortestPath[i + 1]);
    }
    
    for (let i = 0; i < shortestPath.length - 1; i++) {
        const node1 = shortestPath[i];
        const node2 = shortestPath[i + 1];
        const distance = getDistance(node1, node2);
        drawEnhancedDistanceLabel(node1, node2, distance, i);
    }
    
    ctx.restore();
}

function drawEnhancedArrow(from, to) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const angle = Math.atan2(dy, dx);
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    const arrowSize = 16;
    const arrowX = to.x - Math.cos(angle) * 40;
    const arrowY = to.y - Math.sin(angle) * 40;
    
    ctx.save();
    ctx.translate(arrowX, arrowY);
    ctx.rotate(angle);
    
    const arrowGradient = ctx.createLinearGradient(-10, 0, 10, 0);
    arrowGradient.addColorStop(0, '#f97316');
    arrowGradient.addColorStop(1, '#ef4444');
    
    ctx.fillStyle = arrowGradient;
    ctx.beginPath();
    ctx.moveTo(arrowSize, 0);
    ctx.lineTo(-arrowSize * 0.6, -arrowSize * 0.5);
    ctx.lineTo(-arrowSize * 0.3, 0);
    ctx.lineTo(-arrowSize * 0.6, arrowSize * 0.5);
    ctx.closePath();
    ctx.fill();
    
    ctx.restore();
}

function drawEnhancedDistanceLabel(node1, node2, distance, index) {
    const midX = (node1.x + node2.x) / 2;
    const midY = (node1.y + node2.y) / 2;
    
    const dx = node2.x - node1.x;
    const dy = node2.y - node1.y;
    const perpAngle = Math.atan2(dy, dx) + Math.PI / 2;
    
    const offsetMultiplier = index % 2 === 0 ? 1 : -1;
    const offsetDistance = 35;
    
    const labelX = midX + Math.cos(perpAngle) * offsetDistance * offsetMultiplier;
    const labelY = midY + Math.sin(perpAngle) * offsetDistance * offsetMultiplier;
    
    ctx.save();
    
    const text = distance.toFixed(0);
    ctx.font = `bold 13px 'Inter', 'Noto Sans SC', sans-serif`;
    const textWidth = ctx.measureText(text).width + 24;
    const textHeight = 28;
    
    ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 2;
    
    ctx.beginPath();
    ctx.roundRect(labelX - textWidth / 2, labelY - textHeight / 2, textWidth, textHeight, 14);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    
    ctx.shadowColor = 'transparent';
    
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.3)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    
    ctx.fillStyle = '#ef4444';
    ctx.font = `bold 13px 'Inter', 'Noto Sans SC', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, labelX, labelY);
    
    ctx.restore();
}

function setupEventListeners() {
    canvas.addEventListener('click', handleCanvasClick);
    calculateBtn.addEventListener('click', calculateShortestPath);
    resetBtn.addEventListener('click', resetSelection);
}

function handleCanvasClick(e) {
    if (!currentMap) return;
    
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_WIDTH / rect.width;
    const scaleY = CANVAS_HEIGHT / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    
    let clickedNode = null;
    for (const node of currentMap.nodes) {
        const distance = Math.sqrt(Math.pow(x - node.x, 2) + Math.pow(y - node.y, 2));
        if (distance <= 32) {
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
    updateNodeCount();
}

function updateNodeCount() {
    nodeCount.textContent = `${selectedNodes.length}/${MAX_NODES}`;
}

function updateSelectedNodesDisplay() {
    if (selectedNodes.length === 0) {
        selectedNodesDiv.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 8V12L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/>
                </svg>
                <p>点击地图上的节点进行选择</p>
            </div>
        `;
        return;
    }
    
    let html = '<div class="node-tags">';
    selectedNodes.forEach(node => {
        html += `
            <div class="node-tag" style="background: ${node.color}15; color: ${node.color}; border: 1px solid ${node.color}30;">
                <span class="dot" style="background: ${node.color};">${node.id}</span>
                <span>${node.name}</span>
                <span class="remove" data-id="${node.id}">×</span>
            </div>
        `;
    });
    html += '</div>';
    
    selectedNodesDiv.innerHTML = html;
    
    selectedNodesDiv.querySelectorAll('.remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const nodeId = parseInt(btn.dataset.id);
            const node = currentMap.nodes.find(n => n.id === nodeId);
            if (node) toggleNodeSelection(node);
        });
    });
}

function updateDistanceMatrix() {
    if (selectedNodes.length < 2) {
        distanceMatrixDiv.innerHTML = `
            <div class="empty-state small">
                <p>选择至少2个节点</p>
            </div>
        `;
        return;
    }
    
    let html = '<div class="distance-table-wrapper"><table class="distance-table"><thead><tr><th></th>';
    selectedNodes.forEach(node => {
        html += `<th>${node.id}</th>`;
    });
    html += '</tr></thead><tbody>';
    
    selectedNodes.forEach((node1, i) => {
        html += `<tr><th>${node1.id}</th>`;
        selectedNodes.forEach((node2, j) => {
            if (i === j) {
                html += '<td class="diagonal">-</td>';
            } else {
                const distance = getDistance(node1, node2);
                html += `<td>${distance.toFixed(1)}</td>`;
            }
        });
        html += '</tr>';
    });
    
    html += '</tbody></table></div>';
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
    
    for (const perm of permutations) {
        const path = [selectedNodes[0], ...perm, selectedNodes[0]];
        const distance = calculatePathDistance(path);
        
        if (distance < shortestDistance) {
            shortestDistance = distance;
            shortestPath = path;
        }
    }
    
    displayResult();
    drawMap();
}

function displayResult() {
    resultPanel.style.display = 'block';
    
    pathDisplay.innerHTML = '';
    for (let i = 0; i < shortestPath.length; i++) {
        const node = shortestPath[i];
        
        const item = document.createElement('div');
        item.className = 'path-item';
        item.innerHTML = `
            <span class="path-dot" style="background: ${node.color};">${node.id}</span>
            <span>${node.name}</span>
        `;
        pathDisplay.appendChild(item);
        
        if (i < shortestPath.length - 1) {
            const arrow = document.createElement('span');
            arrow.className = 'path-arrow';
            arrow.textContent = '→';
            pathDisplay.appendChild(arrow);
        }
    }
    
    totalDistanceSpan.textContent = shortestDistance.toFixed(2);
}

function resetSelection() {
    selectedNodes = [];
    shortestPath = null;
    shortestDistance = Infinity;
    resultPanel.style.display = 'none';
    
    updateUI();
    if (currentMap) {
        drawMap();
    }
}

init();
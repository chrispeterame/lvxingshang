const mapConfigs = {
    city: { scale: 0.15, unit: 'km', minDistance: 1, maxDistance: 20 },
    campus: { scale: 0.005, unit: 'km', minDistance: 0.1, maxDistance: 3 },
    scenic: { scale: 0.02, unit: 'km', minDistance: 1, maxDistance: 10 }
};

const iconTypes = {
    palace: { type: 'palace', name: '宫殿' },
    temple: { type: 'temple', name: '寺庙' },
    tower: { type: 'tower', name: '塔楼' },
    gate: { type: 'gate', name: '大门' },
    mountain: { type: 'mountain', name: '山脉' },
    lake: { type: 'lake', name: '湖泊' },
    waterfall: { type: 'waterfall', name: '瀑布' },
    forest: { type: 'forest', name: '森林' },
    stadium: { type: 'stadium', name: '体育场' },
    mall: { type: 'mall', name: '商场' },
    museum: { type: 'museum', name: '博物馆' },
    library: { type: 'library', name: '图书馆' },
    building: { type: 'building', name: '建筑' },
    lab: { type: 'lab', name: '实验室' },
    gym: { type: 'gym', name: '体育馆' },
    dorm: { type: 'dorm', name: '宿舍' },
    admin: { type: 'admin', name: '行政楼' },
    canteen: { type: 'canteen', name: '食堂' },
    park: { type: 'park', name: '公园' },
    garden: { type: 'garden', name: '花园' },
    wall: { type: 'wall', name: '城墙' },
    pagoda: { type: 'pagoda', name: '佛塔' },
    square: { type: 'square', name: '广场' },
    street: { type: 'street', name: '街道' },
    station: { type: 'station', name: '车站' },
    cable_car: { type: 'cable_car', name: '缆车' },
    picnic: { type: 'picnic', name: '野餐区' },
    souvenir: { type: 'souvenir', name: '纪念品店' },
    hot_spring: { type: 'hot_spring', name: '温泉' },
    waterfall_view: { type: 'waterfall_view', name: '观瀑台' },
    temple_ruins: { type: 'temple_ruins', name: '古寺遗址' },
    forest_path: { type: 'forest_path', name: '森林栈道' },
    lake_area: { type: 'lake_area', name: '湖泊景区' },
    visitor_center: { type: 'visitor_center', name: '游客中心' },
    pavilion: { type: 'pavilion', name: '观景台' },
    city: { type: 'city', name: '城市' },
    panda: { type: 'panda', name: '熊猫基地' },
    alley: { type: 'alley', name: '古巷' },
    old_street: { type: 'old_street', name: '古街' },
    memorial_hall: { type: 'memorial_hall', name: '纪念堂' },
    tea_garden: { type: 'tea_garden', name: '茶园' },
    bridge: { type: 'bridge', name: '桥梁' },
    levee: { type: 'levee', name: '堤坝' },
    terra_cotta: { type: 'terra_cotta', name: '兵马俑' },
    hot_pot: { type: 'hot_pot', name: '美食街' },
    garden_ruins: { type: 'garden_ruins', name: '园林遗址' },
    lamasery: { type: 'lamasery', name: '喇嘛庙' },
    pedestrian_street: { type: 'pedestrian_street', name: '步行街' },
    bund: { type: 'bund', name: '滨江' },
    financial_center: { type: 'financial_center', name: '金融中心' },
    traditional_garden: { type: 'traditional_garden', name: '古典园林' },
    business_district: { type: 'business_district', name: '商圈' },
    buddhist_temple: { type: 'buddhist_temple', name: '佛寺' },
    disney: { type: 'disney', name: '迪士尼' },
    canton_tower: { type: 'canton_tower', name: '广州塔' },
    new_city: { type: 'new_city', name: '新城' },
    ancestral_hall: { type: 'ancestral_hall', name: '祠堂' },
    island: { type: 'island', name: '岛屿' },
    mountain_scenic: { type: 'mountain_scenic', name: '山岳景区' },
    resort: { type: 'resort', name: '度假区' },
    zoo: { type: 'zoo', name: '动物园' },
    sports_center: { type: 'sports_center', name: '体育中心' },
    ancient_town: { type: 'ancient_town', name: '古镇' },
    canal: { type: 'canal', name: '运河' },
    new_district: { type: 'new_district', name: '新区' },
    historic_site: { type: 'historic_site', name: '历史遗址' },
    hot_spring_area: { type: 'hot_spring_area', name: '温泉区' },
    west_lake: { type: 'west_lake', name: '西湖' },
    broken_bridge: { type: 'broken_bridge', name: '断桥' },
    sudi: { type: 'sudi', name: '苏堤' },
    leifeng_pagoda: { type: 'leifeng_pagoda', name: '雷峰塔' },
    lingyin_temple: { type: 'lingyin_temple', name: '灵隐寺' },
    feilai_feng: { type: 'feilai_feng', name: '飞来峰' },
    song_city: { type: 'song_city', name: '宋城' },
    hefang_street: { type: 'hefang_street', name: '河坊街' },
    qianjiang_new_city: { type: 'qianjiang_new_city', name: '钱江新城' },
    longjing_tea_garden: { type: 'longjing_tea_garden', name: '龙井茶园' },
    warriors: { type: 'warriors', name: '兵马俑' },
    huaqing_pool: { type: 'huaqing_pool', name: '华清池' },
    giant_wild_goose_pagoda: { type: 'giant_wild_goose_pagoda', name: '大雁塔' },
    small_wild_goose_pagoda: { type: 'small_wild_goose_pagoda', name: '小雁塔' },
    bell_tower: { type: 'bell_tower', name: '钟楼' },
    drum_tower: { type: 'drum_tower', name: '鼓楼' },
    muslim_street: { type: 'muslim_street', name: '回民街' },
    xian_city_wall: { type: 'xian_city_wall', name: '西安城墙' },
    shaanxi_history_museum: { type: 'shaanxi_history_museum', name: '历史博物馆' },
    tang_paradise: { type: 'tang_paradise', name: '大唐芙蓉园' },
    li_mountain: { type: 'li_mountain', name: '骊山' }
};

const maps = [
    {
        id: 'beijing',
        name: '北京景点',
        description: '北京市著名旅游景点分布图',
        mapType: 'scenic',
        nodes: [
            { id: 1, name: '天安门广场', x: 400, y: 280, color: '#e74c3c', icon: 'square' },
            { id: 2, name: '故宫博物院', x: 400, y: 200, color: '#e74c3c', icon: 'palace' },
            { id: 3, name: '颐和园', x: 200, y: 150, color: '#3498db', icon: 'garden' },
            { id: 4, name: '天坛公园', x: 500, y: 380, color: '#27ae60', icon: 'temple' },
            { id: 5, name: '八达岭长城', x: 150, y: 80, color: '#f39c12', icon: 'wall' },
            { id: 6, name: '鸟巢体育场', x: 650, y: 180, color: '#9b59b6', icon: 'stadium' },
            { id: 7, name: '水立方', x: 620, y: 220, color: '#1abc9c', icon: 'stadium' },
            { id: 8, name: '圆明园', x: 180, y: 180, color: '#e67e22', icon: 'garden_ruins' },
            { id: 9, name: '雍和宫', x: 380, y: 120, color: '#c0392b', icon: 'lamasery' },
            { id: 10, name: '南锣鼓巷', x: 350, y: 320, color: '#8e44ad', icon: 'alley' }
        ],
        background: '#f5f5dc'
    },
    {
        id: 'shanghai',
        name: '上海商圈',
        description: '上海市主要商业圈分布图',
        mapType: 'scenic',
        nodes: [
            { id: 1, name: '南京路步行街', x: 500, y: 250, color: '#e74c3c', icon: 'pedestrian_street' },
            { id: 2, name: '外滩', x: 550, y: 280, color: '#3498db', icon: 'bund' },
            { id: 3, name: '陆家嘴', x: 600, y: 280, color: '#27ae60', icon: 'financial_center' },
            { id: 4, name: '豫园', x: 450, y: 350, color: '#f39c12', icon: 'traditional_garden' },
            { id: 5, name: '淮海路', x: 400, y: 250, color: '#9b59b6', icon: 'business_district' },
            { id: 6, name: '静安寺', x: 350, y: 200, color: '#1abc9c', icon: 'buddhist_temple' },
            { id: 7, name: '徐家汇', x: 300, y: 350, color: '#e67e22', icon: 'business_district' },
            { id: 8, name: '五角场', x: 450, y: 150, color: '#c0392b', icon: 'business_district' },
            { id: 9, name: '人民广场', x: 450, y: 250, color: '#8e44ad', icon: 'square' },
            { id: 10, name: '迪士尼乐园', x: 650, y: 450, color: '#e91e63', icon: 'disney' }
        ],
        background: '#e8f4f8'
    },
    {
        id: 'china',
        name: '中国城市',
        description: '中国主要城市分布图',
        mapType: 'city',
        nodes: [
            { id: 1, name: '北京', x: 580, y: 180, color: '#e74c3c', icon: 'city' },
            { id: 2, name: '上海', x: 650, y: 280, color: '#3498db', icon: 'city' },
            { id: 3, name: '广州', x: 580, y: 450, color: '#27ae60', icon: 'city' },
            { id: 4, name: '深圳', x: 550, y: 480, color: '#f39c12', icon: 'city' },
            { id: 5, name: '成都', x: 400, y: 320, color: '#9b59b6', icon: 'city' },
            { id: 6, name: '杭州', x: 620, y: 300, color: '#1abc9c', icon: 'city' },
            { id: 7, name: '武汉', x: 520, y: 320, color: '#e67e22', icon: 'city' },
            { id: 8, name: '西安', x: 480, y: 250, color: '#c0392b', icon: 'city' },
            { id: 9, name: '南京', x: 580, y: 290, color: '#8e44ad', icon: 'city' },
            { id: 10, name: '重庆', x: 420, y: 350, color: '#e91e63', icon: 'city' },
            { id: 11, name: '天津', x: 600, y: 190, color: '#00bcd4', icon: 'city' },
            { id: 12, name: '苏州', x: 630, y: 285, color: '#ff5722', icon: 'city' }
        ],
        background: '#f0f8ff'
    },
    {
        id: 'campus',
        name: '大学校园',
        description: '某大学校园景点分布图',
        mapType: 'campus',
        nodes: [
            { id: 1, name: '校门', x: 400, y: 520, color: '#e74c3c', icon: 'gate' },
            { id: 2, name: '图书馆', x: 400, y: 300, color: '#3498db', icon: 'library' },
            { id: 3, name: '教学楼A', x: 250, y: 350, color: '#27ae60', icon: 'building' },
            { id: 4, name: '教学楼B', x: 550, y: 350, color: '#f39c12', icon: 'building' },
            { id: 5, name: '实验楼', x: 200, y: 200, color: '#9b59b6', icon: 'lab' },
            { id: 6, name: '体育馆', x: 600, y: 200, color: '#1abc9c', icon: 'gym' },
            { id: 7, name: '食堂', x: 300, y: 450, color: '#e67e22', icon: 'canteen' },
            { id: 8, name: '宿舍区', x: 550, y: 450, color: '#c0392b', icon: 'dorm' },
            { id: 9, name: '行政楼', x: 400, y: 150, color: '#8e44ad', icon: 'admin' },
            { id: 10, name: '后花园', x: 150, y: 400, color: '#e91e63', icon: 'garden' }
        ],
        background: '#e8f5e9'
    },
    {
        id: 'scenic',
        name: '旅游景区',
        description: '某著名旅游景区景点分布图',
        mapType: 'scenic',
        nodes: [
            { id: 1, name: '游客中心', x: 400, y: 500, color: '#e74c3c', icon: 'visitor_center' },
            { id: 2, name: '主峰观景台', x: 400, y: 100, color: '#3498db', icon: 'pavilion' },
            { id: 3, name: '瀑布景区', x: 200, y: 300, color: '#27ae60', icon: 'waterfall' },
            { id: 4, name: '古寺庙', x: 600, y: 250, color: '#f39c12', icon: 'temple' },
            { id: 5, name: '森林栈道', x: 150, y: 200, color: '#9b59b6', icon: 'forest_path' },
            { id: 6, name: '湖泊景区', x: 500, y: 400, color: '#1abc9c', icon: 'lake_area' },
            { id: 7, name: '缆车起点', x: 350, y: 350, color: '#e67e22', icon: 'cable_car' },
            { id: 8, name: '缆车终点', x: 380, y: 150, color: '#c0392b', icon: 'cable_car' },
            { id: 9, name: '野餐区', x: 250, y: 450, color: '#8e44ad', icon: 'picnic' },
            { id: 10, name: '纪念品商店', x: 450, y: 500, color: '#e91e63', icon: 'souvenir' },
            { id: 11, name: '第二观景台', x: 300, y: 200, color: '#00bcd4', icon: 'pavilion' },
            { id: 12, name: '温泉区', x: 650, y: 400, color: '#ff5722', icon: 'hot_spring' }
        ],
        background: '#fff3e0'
    },
    {
        id: 'guangzhou',
        name: '广州景点',
        description: '广州市著名旅游景点分布图',
        mapType: 'scenic',
        nodes: [
            { id: 1, name: '广州塔', x: 500, y: 250, color: '#e74c3c', icon: 'canton_tower' },
            { id: 2, name: '珠江新城', x: 550, y: 280, color: '#3498db', icon: 'new_city' },
            { id: 3, name: '北京路步行街', x: 400, y: 300, color: '#27ae60', icon: 'pedestrian_street' },
            { id: 4, name: '陈家祠', x: 300, y: 280, color: '#f39c12', icon: 'ancestral_hall' },
            { id: 5, name: '沙面岛', x: 250, y: 350, color: '#9b59b6', icon: 'island' },
            { id: 6, name: '白云山', x: 300, y: 120, color: '#1abc9c', icon: 'mountain_scenic' },
            { id: 7, name: '长隆旅游度假区', x: 650, y: 450, color: '#e67e22', icon: 'resort' },
            { id: 8, name: '广州动物园', x: 450, y: 150, color: '#c0392b', icon: 'zoo' },
            { id: 9, name: '中山纪念堂', x: 350, y: 220, color: '#8e44ad', icon: 'memorial_hall' },
            { id: 10, name: '天河体育中心', x: 550, y: 180, color: '#e91e63', icon: 'sports_center' }
        ],
        background: '#e3f2fd'
    },
    {
        id: 'chengdu',
        name: '成都景点',
        description: '成都市著名旅游景点分布图',
        mapType: 'scenic',
        nodes: [
            { id: 1, name: '成都大熊猫繁育研究基地', x: 500, y: 150, color: '#e74c3c', icon: 'panda' },
            { id: 2, name: '宽窄巷子', x: 350, y: 280, color: '#3498db', icon: 'alley' },
            { id: 3, name: '锦里古街', x: 400, y: 320, color: '#27ae60', icon: 'old_street' },
            { id: 4, name: '武侯祠', x: 380, y: 350, color: '#f39c12', icon: 'temple' },
            { id: 5, name: '杜甫草堂', x: 250, y: 300, color: '#9b59b6', icon: 'garden' },
            { id: 6, name: '青羊宫', x: 200, y: 250, color: '#1abc9c', icon: 'temple' },
            { id: 7, name: '春熙路', x: 450, y: 280, color: '#e67e22', icon: 'business_district' },
            { id: 8, name: '天府广场', x: 400, y: 280, color: '#c0392b', icon: 'square' },
            { id: 9, name: '成都博物馆', x: 380, y: 250, color: '#8e44ad', icon: 'museum' },
            { id: 10, name: '东郊记忆', x: 600, y: 300, color: '#e91e63', icon: 'ancient_town' },
            { id: 11, name: '都江堰', x: 100, y: 150, color: '#00bcd4', icon: 'canal' },
            { id: 12, name: '青城山', x: 150, y: 80, color: '#ff5722', icon: 'mountain' }
        ],
        background: '#f1f8e9'
    },
    {
        id: 'hangzhou',
        name: '杭州景点',
        description: '杭州市著名旅游景点分布图',
        mapType: 'scenic',
        nodes: [
            { id: 1, name: '西湖', x: 400, y: 300, color: '#e74c3c', icon: 'west_lake' },
            { id: 2, name: '断桥残雪', x: 350, y: 220, color: '#3498db', icon: 'broken_bridge' },
            { id: 3, name: '苏堤春晓', x: 450, y: 280, color: '#27ae60', icon: 'sudi' },
            { id: 4, name: '雷峰塔', x: 500, y: 380, color: '#f39c12', icon: 'leifeng_pagoda' },
            { id: 5, name: '灵隐寺', x: 200, y: 150, color: '#9b59b6', icon: 'lingyin_temple' },
            { id: 6, name: '飞来峰', x: 180, y: 120, color: '#1abc9c', icon: 'feilai_feng' },
            { id: 7, name: '宋城', x: 600, y: 400, color: '#e67e22', icon: 'song_city' },
            { id: 8, name: '河坊街', x: 300, y: 400, color: '#c0392b', icon: 'hefang_street' },
            { id: 9, name: '杭州博物馆', x: 320, y: 350, color: '#8e44ad', icon: 'museum' },
            { id: 10, name: '钱江新城', x: 650, y: 250, color: '#e91e63', icon: 'qianjiang_new_city' },
            { id: 11, name: '龙井茶园', x: 150, y: 280, color: '#00bcd4', icon: 'longjing_tea_garden' }
        ],
        background: '#e0f7fa'
    },
    {
        id: 'xian',
        name: '西安景点',
        description: '西安市著名旅游景点分布图',
        mapType: 'scenic',
        nodes: [
            { id: 1, name: '兵马俑', x: 180, y: 120, color: '#e74c3c', icon: 'warriors' },
            { id: 2, name: '华清池', x: 120, y: 280, color: '#3498db', icon: 'huaqing_pool' },
            { id: 3, name: '大雁塔', x: 620, y: 180, color: '#27ae60', icon: 'giant_wild_goose_pagoda' },
            { id: 4, name: '小雁塔', x: 300, y: 180, color: '#f39c12', icon: 'small_wild_goose_pagoda' },
            { id: 5, name: '钟楼', x: 400, y: 420, color: '#9b59b6', icon: 'bell_tower' },
            { id: 6, name: '鼓楼', x: 320, y: 480, color: '#1abc9c', icon: 'drum_tower' },
            { id: 7, name: '回民街', x: 480, y: 520, color: '#e67e22', icon: 'muslim_street' },
            { id: 8, name: '西安城墙', x: 520, y: 380, color: '#c0392b', icon: 'xian_city_wall' },
            { id: 9, name: '陕西历史博物馆', x: 500, y: 150, color: '#8e44ad', icon: 'shaanxi_history_museum' },
            { id: 10, name: '大唐芙蓉园', x: 680, y: 320, color: '#e91e63', icon: 'tang_paradise' },
            { id: 11, name: '骊山', x: 80, y: 80, color: '#00bcd4', icon: 'li_mountain' }
        ],
        background: '#fff8e1'
    }
];

function getDistance(node1, node2) {
    const dx = node1.x - node2.x;
    const dy = node1.y - node2.y;
    return Math.sqrt(dx * dx + dy * dy);
}

function getScaledDistance(pixelDistance, mapType) {
    const config = mapConfigs[mapType] || mapConfigs.scenic;
    return pixelDistance * config.scale;
}

function getDistanceUnit(mapType) {
    const config = mapConfigs[mapType] || mapConfigs.scenic;
    return config.unit;
}

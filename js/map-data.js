const maps = [
    {
        id: 'beijing',
        name: '北京景点',
        description: '北京市著名旅游景点分布图',
        nodes: [
            { id: 1, name: '天安门广场', x: 400, y: 280, color: '#e74c3c' },
            { id: 2, name: '故宫博物院', x: 400, y: 200, color: '#e74c3c' },
            { id: 3, name: '颐和园', x: 200, y: 150, color: '#3498db' },
            { id: 4, name: '天坛公园', x: 500, y: 380, color: '#27ae60' },
            { id: 5, name: '八达岭长城', x: 150, y: 80, color: '#f39c12' },
            { id: 6, name: '鸟巢体育场', x: 650, y: 180, color: '#9b59b6' },
            { id: 7, name: '水立方', x: 620, y: 220, color: '#1abc9c' },
            { id: 8, name: '圆明园', x: 180, y: 180, color: '#e67e22' },
            { id: 9, name: '雍和宫', x: 380, y: 120, color: '#c0392b' },
            { id: 10, name: '南锣鼓巷', x: 350, y: 320, color: '#8e44ad' }
        ],
        background: '#f5f5dc',
        backgroundImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Beijing%20Forbidden%20City%20panoramic%20view%20with%20traditional%20Chinese%20architecture%20red%20walls%20golden%20roofs%20clear%20blue%20sky&image_size=landscape_16_9',
        landmarkImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Beijing%20Forbidden%20City%20Meridian%20Gate%20traditional%20Chinese%20palace%20architecture%20red%20wooden%20doors&image_size=square'
    },
    {
        id: 'shanghai',
        name: '上海商圈',
        description: '上海市主要商业圈分布图',
        nodes: [
            { id: 1, name: '南京路步行街', x: 500, y: 250, color: '#e74c3c' },
            { id: 2, name: '外滩', x: 550, y: 280, color: '#3498db' },
            { id: 3, name: '陆家嘴', x: 600, y: 280, color: '#27ae60' },
            { id: 4, name: '豫园', x: 450, y: 350, color: '#f39c12' },
            { id: 5, name: '淮海路', x: 400, y: 250, color: '#9b59b6' },
            { id: 6, name: '静安寺', x: 350, y: 200, color: '#1abc9c' },
            { id: 7, name: '徐家汇', x: 300, y: 350, color: '#e67e22' },
            { id: 8, name: '五角场', x: 450, y: 150, color: '#c0392b' },
            { id: 9, name: '人民广场', x: 450, y: 250, color: '#8e44ad' },
            { id: 10, name: '迪士尼乐园', x: 650, y: 450, color: '#e91e63' }
        ],
        background: '#e8f4f8',
        backgroundImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Shanghai%20Oriental%20Pearl%20Tower%20and%20Pudong%20skyline%20Huangpu%20River%20modern%20cityscape%20night%20view%20colorful%20lights&image_size=landscape_16_9',
        landmarkImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Shanghai%20Oriental%20Pearl%20TV%20Tower%20iconic%20architecture%20modern%20skyscraper%20spherical%20design&image_size=square'
    },
    {
        id: 'china',
        name: '中国城市',
        description: '中国主要城市分布图',
        nodes: [
            { id: 1, name: '北京', x: 580, y: 180, color: '#e74c3c' },
            { id: 2, name: '上海', x: 650, y: 280, color: '#3498db' },
            { id: 3, name: '广州', x: 580, y: 450, color: '#27ae60' },
            { id: 4, name: '深圳', x: 550, y: 480, color: '#f39c12' },
            { id: 5, name: '成都', x: 400, y: 320, color: '#9b59b6' },
            { id: 6, name: '杭州', x: 620, y: 300, color: '#1abc9c' },
            { id: 7, name: '武汉', x: 520, y: 320, color: '#e67e22' },
            { id: 8, name: '西安', x: 480, y: 250, color: '#c0392b' },
            { id: 9, name: '南京', x: 580, y: 290, color: '#8e44ad' },
            { id: 10, name: '重庆', x: 420, y: 350, color: '#e91e63' },
            { id: 11, name: '天津', x: 600, y: 190, color: '#00bcd4' },
            { id: 12, name: '苏州', x: 630, y: 285, color: '#ff5722' }
        ],
        background: '#f0f8ff',
        backgroundImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=China%20map%20stylized%20cartographic%20design%20with%20major%20city%20markers%20modern%20minimalist%20style%20blue%20background&image_size=landscape_16_9'
    },
    {
        id: 'campus',
        name: '大学校园',
        description: '某大学校园景点分布图',
        nodes: [
            { id: 1, name: '校门', x: 400, y: 520, color: '#e74c3c' },
            { id: 2, name: '图书馆', x: 400, y: 300, color: '#3498db' },
            { id: 3, name: '教学楼A', x: 250, y: 350, color: '#27ae60' },
            { id: 4, name: '教学楼B', x: 550, y: 350, color: '#f39c12' },
            { id: 5, name: '实验楼', x: 200, y: 200, color: '#9b59b6' },
            { id: 6, name: '体育馆', x: 600, y: 200, color: '#1abc9c' },
            { id: 7, name: '食堂', x: 300, y: 450, color: '#e67e22' },
            { id: 8, name: '宿舍区', x: 550, y: 450, color: '#c0392b' },
            { id: 9, name: '行政楼', x: 400, y: 150, color: '#8e44ad' },
            { id: 10, name: '后花园', x: 150, y: 400, color: '#e91e63' }
        ],
        background: '#e8f5e9',
        backgroundImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=University%20campus%20aerial%20view%20modern%20academic%20buildings%20green%20lawns%20tree-lined%20walkways%20students%20walking&image_size=landscape_16_9'
    },
    {
        id: 'scenic',
        name: '旅游景区',
        description: '某著名旅游景区景点分布图',
        nodes: [
            { id: 1, name: '游客中心', x: 400, y: 500, color: '#e74c3c' },
            { id: 2, name: '主峰观景台', x: 400, y: 100, color: '#3498db' },
            { id: 3, name: '瀑布景区', x: 200, y: 300, color: '#27ae60' },
            { id: 4, name: '古寺庙', x: 600, y: 250, color: '#f39c12' },
            { id: 5, name: '森林栈道', x: 150, y: 200, color: '#9b59b6' },
            { id: 6, name: '湖泊景区', x: 500, y: 400, color: '#1abc9c' },
            { id: 7, name: '缆车起点', x: 350, y: 350, color: '#e67e22' },
            { id: 8, name: '缆车终点', x: 380, y: 150, color: '#c0392b' },
            { id: 9, name: '野餐区', x: 250, y: 450, color: '#8e44ad' },
            { id: 10, name: '纪念品商店', x: 450, y: 500, color: '#e91e63' },
            { id: 11, name: '第二观景台', x: 300, y: 200, color: '#00bcd4' },
            { id: 12, name: '温泉区', x: 650, y: 400, color: '#ff5722' }
        ],
        background: '#fff3e0',
        backgroundImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Beautiful%20mountain%20scenic%20area%20with%20waterfall%20ancient%20temple%20lush%20green%20forests%20misty%20peaks%20nature%20landscape&image_size=landscape_16_9'
    },
    {
        id: 'guangzhou',
        name: '广州景点',
        description: '广州市著名旅游景点分布图',
        nodes: [
            { id: 1, name: '广州塔', x: 500, y: 250, color: '#e74c3c' },
            { id: 2, name: '珠江新城', x: 550, y: 280, color: '#3498db' },
            { id: 3, name: '北京路步行街', x: 400, y: 300, color: '#27ae60' },
            { id: 4, name: '陈家祠', x: 300, y: 280, color: '#f39c12' },
            { id: 5, name: '沙面岛', x: 250, y: 350, color: '#9b59b6' },
            { id: 6, name: '白云山', x: 300, y: 120, color: '#1abc9c' },
            { id: 7, name: '长隆旅游度假区', x: 650, y: 450, color: '#e67e22' },
            { id: 8, name: '广州动物园', x: 450, y: 150, color: '#c0392b' },
            { id: 9, name: '中山纪念堂', x: 350, y: 220, color: '#8e44ad' },
            { id: 10, name: '天河体育中心', x: 550, y: 180, color: '#e91e63' }
        ],
        background: '#e3f2fd',
        backgroundImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guangzhou%20Canton%20Tower%20and%20Pearl%20River%20night%20view%20modern%20skyline%20colorful%20city%20lights%20reflection%20on%20water&image_size=landscape_16_9',
        landmarkImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guangzhou%20Canton%20Tower%20iconic%20twisted%20architecture%20modern%20landmark%20night%20illumination&image_size=square'
    },
    {
        id: 'chengdu',
        name: '成都景点',
        description: '成都市著名旅游景点分布图',
        nodes: [
            { id: 1, name: '成都大熊猫繁育研究基地', x: 500, y: 150, color: '#e74c3c' },
            { id: 2, name: '宽窄巷子', x: 350, y: 280, color: '#3498db' },
            { id: 3, name: '锦里古街', x: 400, y: 320, color: '#27ae60' },
            { id: 4, name: '武侯祠', x: 380, y: 350, color: '#f39c12' },
            { id: 5, name: '杜甫草堂', x: 250, y: 300, color: '#9b59b6' },
            { id: 6, name: '青羊宫', x: 200, y: 250, color: '#1abc9c' },
            { id: 7, name: '春熙路', x: 450, y: 280, color: '#e67e22' },
            { id: 8, name: '天府广场', x: 400, y: 280, color: '#c0392b' },
            { id: 9, name: '成都博物馆', x: 380, y: 250, color: '#8e44ad' },
            { id: 10, name: '东郊记忆', x: 600, y: 300, color: '#e91e63' },
            { id: 11, name: '都江堰', x: 100, y: 150, color: '#00bcd4' },
            { id: 12, name: '青城山', x: 150, y: 80, color: '#ff5722' }
        ],
        background: '#f1f8e9',
        backgroundImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Cute%20giant%20pandas%20eating%20bamboo%20in%20Chengdu%20Research%20Base%20lush%20green%20environment%20adorable%20animals&image_size=landscape_16_9',
        landmarkImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Giant%20panda%20sitting%20eating%20bamboo%20cute%20fluffy%20black%20and%20white%20bear%20Chengdu%20China&image_size=square'
    },
    {
        id: 'hangzhou',
        name: '杭州景点',
        description: '杭州市著名旅游景点分布图',
        nodes: [
            { id: 1, name: '西湖', x: 400, y: 300, color: '#e74c3c' },
            { id: 2, name: '断桥残雪', x: 350, y: 220, color: '#3498db' },
            { id: 3, name: '苏堤春晓', x: 450, y: 280, color: '#27ae60' },
            { id: 4, name: '雷峰塔', x: 500, y: 380, color: '#f39c12' },
            { id: 5, name: '灵隐寺', x: 200, y: 150, color: '#9b59b6' },
            { id: 6, name: '飞来峰', x: 180, y: 120, color: '#1abc9c' },
            { id: 7, name: '宋城', x: 600, y: 400, color: '#e67e22' },
            { id: 8, name: '河坊街', x: 300, y: 400, color: '#c0392b' },
            { id: 9, name: '杭州博物馆', x: 320, y: 350, color: '#8e44ad' },
            { id: 10, name: '钱江新城', x: 650, y: 250, color: '#e91e63' },
            { id: 11, name: '龙井茶园', x: 150, y: 280, color: '#00bcd4' }
        ],
        background: '#e0f7fa',
        backgroundImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Hangzhou%20West%20Lake%20serene%20waters%20traditional%20Chinese%20gardens%20stone%20bridges%20misty%20mountains%20willow%20trees%20peaceful%20landscape&image_size=landscape_16_9',
        landmarkImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Hangzhou%20West%20Lake%20Broken%20Bridge%20traditional%20Chinese%20stone%20arch%20bridge%20willow%20trees%20romantic%20scenery&image_size=square'
    },
    {
        id: 'xian',
        name: '西安景点',
        description: '西安市著名旅游景点分布图',
        nodes: [
            { id: 1, name: '兵马俑', x: 200, y: 100, color: '#e74c3c' },
            { id: 2, name: '华清池', x: 250, y: 150, color: '#3498db' },
            { id: 3, name: '大雁塔', x: 400, y: 200, color: '#27ae60' },
            { id: 4, name: '小雁塔', x: 350, y: 280, color: '#f39c12' },
            { id: 5, name: '钟楼', x: 400, y: 320, color: '#9b59b6' },
            { id: 6, name: '鼓楼', x: 380, y: 340, color: '#1abc9c' },
            { id: 7, name: '回民街', x: 420, y: 350, color: '#e67e22' },
            { id: 8, name: '西安城墙', x: 400, y: 300, color: '#c0392b' },
            { id: 9, name: '陕西历史博物馆', x: 450, y: 220, color: '#8e44ad' },
            { id: 10, name: '大唐芙蓉园', x: 550, y: 250, color: '#e91e63' },
            { id: 11, name: '骊山', x: 180, y: 80, color: '#00bcd4' }
        ],
        background: '#fff8e1',
        backgroundImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xian%20Terracotta%20Army%20ancient%20Chinese%20warriors%20life-sized%20clay%20soldiers%20archaeological%20site%20historical%20wonder&image_size=landscape_16_9',
        landmarkImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xian%20Terracotta%20Warrior%20ancient%20Chinese%20soldier%20statue%20detailed%20carving%20historical%20artifact&image_size=square'
    }
];

function getDistance(node1, node2) {
    const dx = node1.x - node2.x;
    const dy = node1.y - node2.y;
    return Math.sqrt(dx * dx + dy * dy);
}
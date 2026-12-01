"use strict";

const copy = {
  zh: {
    skip:"跳到天气查询", skipHome:"跳到科普内容", skipMain:"跳到正文", navigation:"网站导航",
    themeLight:"浅色", themeDark:"深色", useLightTheme:"切换到浅色模式", useDarkTheme:"切换到深色模式",
    skyClear:"晴", skyPartly:"晴间多云", skyCloudy:"阴", skyFog:"雾", skyRain:"有雨", skySnow:"有雪", skyStorm:"雷雨",
    navHome:"科普首页", navWeather:"互动查询", navBands:"指标分档", navScience:"科学依据", navMethod:"研究与方法",
    project:"地理 × 心理 · 个人项目", titleFirst:"外面的天气，", titleSecond:"里面的感受。",
    subtitle:"选一个地点，从温度、湿度和光照出发，探索天气与日常感受的联系。",
    heroButton:"开始互动查询", exploreTitle:"天气与情绪查询",
    educationTitle:"天气和情绪有什么关系？",
    educationIntro:"从天气数字到心情，中间还有一层体感。温度影响散热，湿度影响汗水能不能蒸发，光线则会影响清醒程度和眼睛的舒适感。",
    lessonNavigation:"科普章节",
    bodyHeading:"身体会有什么反应？", evidenceHeading:"研究发现了什么？", exampleHeading:"生活里的例子",
    learnTemperature:"同样是 30°C，坐在树荫下和在太阳底下运动，感到的热可以差很多。",
    temperatureBody:"天热时，身体会让更多血液流到皮肤，也会通过出汗散热。运动产生额外的热量，厚衣服、日晒和缺少空气流动也会让人更难降温。热得不舒服时，有些人会变得疲惫、烦躁或分心。",
    temperatureEvidence:"一项夏季研究把参与者在日常户外活动中的感受和天气数据配对。和负面情绪更直接相关的是参与者觉得有多不舒服。同样气温下，人与人之间的热感差异很大。",
    temperatureSource:"Meidenbauer 等（2024）全文",
    temperatureExample:"体育课后如果觉得烦躁，可以想想刚才的运动量以及自己是不是觉得太热。到凉快的地方歇一会儿，再看看心情和注意力有没有变化。",
    learnHumidity:"相对湿度表示空气里的水汽有多接近当前温度下的饱和状态。相同的 80% 湿度，在偏凉和炎热时可以带来不同的体感。",
    humidityBody:"汗水从皮肤蒸发时会带走热量。空气又热又潮时，汗水蒸发得更慢，皮肤可能一直觉得黏。烦闷或分心有时来自这种持续的不适。",
    humidityEvidence:"一项室内实验发现，在接近 37°C 时，将相对湿度从 50% 提到 70%，参与者觉得更热、更不舒服。在约 26°C 和 30°C 的条件下，湿度变化没有产生同样明显的效果。",
    humiditySource:"Zuo 等（2021）摘要",
    humidityExample:"闷热的下午，刚打完球的你可能比坐在空调房里的同学更难静下心。你们看到的是同一条城市天气预报，身体感受到的环境却很不同。",
    learnLight:"光线会给生物钟提供时间线索，也会影响眼睛在阅读、看屏幕或户外活动时的舒适感。",
    lightBody:"眼睛接收到的明暗信号会传给生物钟。白天的光线可以帮助身体保持日夜节奏，临近睡觉时的强光则可能让睡意来得更晚。光线出现的时间、强度和持续多久都重要。",
    lightEvidence:"生物钟研究关注人眼实际接收到的光，眩光实验则研究了刺眼光源与视觉不适。网站的 W/m² 衡量室外单位面积接收太阳能的速率。窗帘、树荫和室内灯光都会改变个人实际的光照体验。",
    lightSource:"Duffy 与 Czeisler（2009）全文", glareSource:"Lin 等（2015）大学资料库",
    lightExample:"晴天在窗边写作业时，屏幕反光可能让你眼累和分心。把椅子挪到光线柔和的位置，再比较注意力有没有变化。",
    caseTitle:"三个指标一起看",
    caseIntro:"想象一个夏天的午后。预报显示高温、高湿、太阳辐射较强，你在户外走了一段路，开始觉得烦躁。",
    caseTemperature:"走动会让身体产生更多热量，炎热环境也会让散热更费力。",
    caseHumidity:"空气潮湿，汗水可能蒸发得更慢，你会感觉皮肤黏、空气闷。",
    caseLight:"在没有遮阴的地方，太阳辐射会增加热负荷，直射光也可能让眼睛不舒服。",
    caseTakeaway:"可以先到阴凉处歇一会儿，再问自己是太热、太累，还是另有烦心事。记录几次类似体验，比从一天的天气判断自己的心情更有参考价值。",
    caseResearch:"一项记录了 1,233 人日常情绪的研究发现，天气平均只能解释情绪变化的一小部分，而且人与人之间还有明显差异。",
    caseResearchSource:"Denissen 等（2008）全文",
    tryLocalWeather:"用你所在的城市试一试",
    manualOpen:"手动输入数据", cityLabel:"城市、国家或经纬度", placeholder:"输入城市、国家或经纬度",
    search:"查天气", searchHint:"例如：海口、海南海口、巴黎 法国、日本，或 39.90, 116.40（纬度在前）",
    quick:"快速查看", suggestTitle:"每日建议", adviceJump:"查看每日建议",
    bandActionsLabel:"查看这档的做法",
    suggestIntro:"建议按当前读数匹配。要不要除湿或补光，先看房间里的湿度和亮度。",
    possibleFeeling:"可能的感受", regulationTip:"现在可以做的事", suggestionUnavailable:"缺少这个指标的数据，无法给出对应建议。",
    combinedTitle:"高温、高湿、强光同时出现",
    combinedActions:[
      "正在户外跑步或打球的话，先停下来，去有空调的室内，或到遮棚下坐下喝水。",
      "回到室内仍觉得热，可以用凉水打湿毛巾，敷在脸颊或后颈，等闷热感缓下来。",
      "还没出门的话，把运动挪到傍晚较凉的时候，或改到室内场馆。必须走路时，选有遮棚或树荫的路线。",
    ],
    chartKicker:"逐时天气", chartScroll:"左右滑动查看更多时段。",
    chartTitle:"今天的变化", chartHint:"天气模型估算 · 当地时间每两小时",
    chartDemo:"演示数据", chartUnavailable:"这组数据没有逐小时记录。",
    chartPick:"点选任意时段，查看具体数值。", methodTitle:"研究与方法",
    limits:"同样的天气，每个人的感受可能不同。这里的结果描述环境条件，供安排日常活动时参考。个人情绪和多巴胺水平无法通过这些天气数据测得。",
    rulesTitle:"三个指标的分档与建议", sourcesTitle:"数据来源与参考文献",
    compareTitle:"怎样核对两份天气数据？",
    compareDetails:"先对照城市、区县和坐标，再对照当地时间。当前气温、当天高低温和体感温度是不同指标。核对气温时，可以拿同一时刻、附近台站的实况作参照。",
    rangeColumn:"区间", bandColumn:"显示标签", rangeBelow:"低于 {max}", rangeBetween:"{min} 至低于 {max}", rangeFrom:"{min} 及以上",
    lightBands:"白天光照与夜间", afterDark:"按当地昼夜状态判定",
    combinationTitle:"三个指标一起判断",
    coldRangeFeeling:"手脚可能发冷，冷得明显时可能发抖。",
    coolRangeFeeling:"裸露的皮肤可能觉得凉，久坐时更明显。",
    mildRangeFeeling:"如果衣着和活动量合适，通常不太容易被冷暖打扰。",
    warmRangeFeeling:"走动时可能更容易出汗，持续闷热可能让人疲惫或分心。",
    rulesMuggy:"气温达到 28°C 且相对湿度达到 70% 时，网站显示「湿热」。",
    rulesCombined:"白天达到 28°C、相对湿度达到 70%、短波辐射达到 500 W/m² 时，网站会额外给出一条综合建议。",
    rulesLimit:"这些分档是本项目采用的展示规则。研究提供了理解天气和感受的线索。实际的体感和光照还与环境、活动和个人差异有关。",
    contextTitle:"科学依据与局限", contextReadMore:"查看计算方法与局限",
    methodLabel:"方法", limitationLabel:"局限",
    shadeTemperature:"体感温度（阴凉处）", sunshineHours:"今日预计日照", hoursUnit:"小时",
    shadeMethod:"先用气温和相对湿度计算水汽压，再结合 10 米高度的风速，按 Steadman 的公式估算阴凉处的体感温度。",
    shadeVariables:"T 是气温（°C），e 是水汽压（hPa），v 是风速（m/s），RH 是相对湿度（%）。",
    shadeLimits:"模型以在阴凉处步行、衣着合适的成年人为参考。直射阳光、衣着、活动强度和个人差异都会改变实际体感。",
    shadeReference:"澳大利亚气象局的公式",
    sunshineMethod:"想象一个始终正对太阳的传感器。Open-Meteo 累计它接收到的直射光超过 120 W/m² 的时间，估算当地全天的日照时长。",
    sunshineLimits:"这是全天的室外预报。树荫、室内停留时间和窗帘会改变你实际接收的光线。",
    sunshineReference:"Open-Meteo 日照时长定义",
    shadeBrief:"由气温、湿度和风速估算。", sunshineBrief:"当地全天可见直射日光的预计累计时长。",
    shadeMissing:"暂缺可用的气温、湿度或风速。", sunshineMissing:"暂缺当天的日照时长预报。",
    windInput:"风速（m/s，选填，用于估算体感）",
    apiExplain:"网站先把地名转换成经纬度，再向 Open-Meteo 获取该位置的天气模型估算。地区结果使用一个参考点，想查特定城市或乡镇可以输入更具体的名称。",
    sourceWeather:"当前估算、逐小时天气和短波太阳辐射。互动页以 Open-Meteo 的自动选模为主，并对照另一套天气模型。",
    sourceGeo:"先用 Open-Meteo 查询 GeoNames 地名，找不到合适的结果时，再查 OpenStreetMap。地点确定后，按经纬度获取天气。",
    sourceCountryCities:"按 GeoNames 的国家与城市名录，列出首都和部分人口较多的城市。地名显示采用 GeoNames 和浏览器提供的本地化名称。",
    countryCities:"{country}的主要城市。选一座查看当地天气。",
    countryNoCities:"暂无{country}的城市列表。可以输入具体地名或经纬度。",
    sourcePhoton:"用 Photon 查询 OpenStreetMap 地名，补充省区和城镇结果。",
    sourceHeat:"解释温度与相对湿度为何需要结合考虑。", sourceHumidity:"考察天气变量（包括湿度）与情绪量表的统计关联。",
    sourceMood:"分析温度和日照等变量与日常情绪的关系，并指出平均影响较小。",
    sourceLight:"解释光照与人体昼夜节律的关系。",
    sourceHotMood:"考察夏季天气、热舒适度和情绪之间的联系，以及人与人之间的差异。",
    sourceHumidHeat:"考察高温环境中湿度变化对身体和热舒适度的影响。",
    sourceHumidityControl:"介绍室内湿度范围、除湿和减少水汽的做法。",
    sourceGlare:"考察刺眼光线和视觉不适之间的关系。", footer:"天气与情绪 · Personal Project",
    credit:"天气数据由 Open-Meteo 提供", manualHint:"输入一组天气数据，试试看建议会怎么变。",
    manualCity:"地点（选填）", manualPlace:"例如：我的城市", tempUnit:"温度（°C）", humidityUnit:"湿度（%）",
    lightUnit:"光照（W/m²）", dayTime:"时段", day:"白天", night:"夜间", apply:"查看结果",
    temperature:"温度", humidity:"相对湿度", light:"光照强度", live:"天气模型估算 · Open-Meteo",
    demo:"演示数据", manual:"手动输入", manualLocation:"自定义地点", sampleLocation:"广州 · 示例",
    estimateNoteTitle:"估算误差", estimateNote:"与当地实测可能有小幅偏差，具体误差因地点、时段和指标而异。",
    localTime:"当地时间", modelTime:"估算时刻（当地）", dailyRange:"今日估算 · {min} 至 {max} °C",
    locationCoordinates:"查询坐标", modelCheck:"对照另一套天气模型", modelCheckWide:"两套模型估算有明显差异",
    modelCheckNote:"这里显示两套模型之间的差值。实际误差需与同地点、同时刻的实测数据比较。",
    modelValues:"主模型 {primary} · {model} {secondary}",
    modelTemperature:"当时气温", modelHumidity:"当时相对湿度", modelDayRange:"今日估算低温至高温",
    temperatureDifference:"相差 {difference} °C", humidityDifference:"相差 {difference} 个百分点",
    comparisonPending:"正在核对另一套天气模型…", comparisonUnavailable:"暂未取得可对照的模型数据。",
    citySearching:"正在查找地点…", pickCity:"选择要查看的地点：", otherPlaces:"其他同名地点（{count}）", morePlaces:"查看其余 {count} 个地点",
    loadingWeather:"正在加载天气…", noMatches:"没找到这个地名。可以加上省区或国家名，也可以直接输入经纬度。",
    searchFailed:"暂时没能完成地名查询。可以重试，或直接输入经纬度。",
    weatherFailed:"暂时无法加载所选地点的天气。可稍后重试，或手动输入。下方保留上一次的结果。",
    enterCity:"请输入地名或经纬度。", coordinateBounds:"纬度应在 −90 到 90 之间，经度应在 −180 到 180 之间。",
    capitalPlace:"首都", cityPlace:"城市", townPlace:"城镇", villagePlace:"村落", localPlace:"聚居地", districtPlace:"城区",
    regionPlace:"地区参考点", regionHint:"地区结果使用一个参考点。要查区内的天气，可以输入具体城市或乡镇。",
    sameNamePlace:"同名地点",
    cold:"寒冷", cool:"偏凉", mild:"温和", warm:"偏热", muggy:"偏热 · 湿热",
    dry:"偏干", balanced:"适中", humid:"偏湿", dim:"白天 · 光照较弱", mediumLight:"白天 · 光照中等",
    bright:"白天 · 光照较强", unknown:"暂无数据",
    heatFeeling:"闷热可能让人觉得疲惫、坐不住，或比平时更容易烦躁。",
    heatActions:[
      "在户外觉得又热又闷时，先把跑步换成慢走，尽快进有空调的室内休息、喝水。",
      "回屋后还觉得热，可以用凉水洗脸和前臂，或用湿凉毛巾敷后颈。",
      "如果今天还要运动，看逐时气温，把户外运动移到较凉的时段，或选有空调的场馆。",
    ],
    warmFeeling:"如果已经觉得热，可能会没耐心、分心，或想早点结束手头的事。",
    warmActions:[
      "室内坐着也热时，先拉上晒到的那侧窗帘。有风扇的话，调到低档，让风吹过座位。",
      "要走一段路时，绕到有树荫或骑楼的一侧，出门前带一瓶水。",
      "午后有跑步或球类安排的话，先看逐时气温，挑气温回落的时段再去。",
    ],
    coldFeeling:"如果冷得不舒服，可能只想缩着不动，或很难把注意力从冷的感觉移开。",
    coldActions:[
      "出门前拉好外套、遮住脖子。要在外面等车的话，提前看车还有多久，到站前在室内等。",
      "写字时手冷，就把桌边的冷风挡一挡。回到暖和的房间后，用温水洗手，擦干再写。",
      "屋里刚开暖气还没暖起来时，先关好漏风的窗，把毯子盖在腿上，脚离开冰凉的地面。",
    ],
    coolFeeling:"有些人觉得凉一点很清爽，也有人会因为手脚冷而分心。",
    coolActions:[
      "教室或房间里久坐发凉时，把椅子挪离门缝、窗缝或空调出风口。",
      "脚冷的话，先把脚从冰凉的瓷砖上移开，垫个脚垫，或穿上室内拖鞋。",
      "上学或出门走动容易一会儿凉、一会儿热时，带件有拉链的薄外套，走热了拉开。",
    ],
    mildFeeling:"如果觉得温度舒服，冷暖可能对你的心情影响不大。",
    mildActions:[
      "如果室内已经舒服，保持原来的空调设置。只有感觉肩颈发凉或脸被直吹时，才把风口拨开。",
      "想在课间或午休透口气，可以去门廊或楼下走一圈。回屋会更凉的话，带件薄外套。",
      "放学后或傍晚还要出门的话，先看那一小时的气温。若会降到偏凉一档，把薄外套装进包里。",
    ],
    humidHeatFeeling:"又热又湿时，汗水蒸发得较慢。黏腻和闷热可能让人更烦闷或难以集中。",
    humidHeatActions:[
      "室内同时闷热时，先开空调制冷。温度舒服了但还潮，再用除湿模式，或把除湿机设在 50% 左右。",
      "洗澡或煮东西后湿气积在室内时，打开能排到室外的排风扇，把水汽从源头排出去。",
      "室外又热又湿、开窗后屋里更闷时，先关上那扇窗。等室外凉爽、空气也没那么潮时再短时通风。",
    ],
    humidFeeling:"如果室内也闷湿，桌面发潮、窗玻璃凝水或皮肤发黏，久待可能让人坐不住。",
    humidActions:[
      "先看室内湿度计。读数持续超过 60% 时，可以把除湿机设在 50% 左右，或开空调的除湿模式。",
      "洗完澡打开浴室排风，直到镜面雾气散去。玻璃或窗台已经结水的话，顺手擦干。",
      "下雨时开窗反而更潮的话，先关上迎雨的窗。需要晾衣服时，选有遮雨的阳台或能排风的浴室。",
    ],
    dryFeeling:"眼睛、喉咙或皮肤觉得干时，有些人会因此分心或心烦。",
    dryActions:[
      "脸或眼睛被空调直吹时，先把风口拨向一侧，或把座位挪出风道。",
      "如果室内湿度低于 30% 而且觉得干，可用干净的加湿器调到约 40%。窗上开始结水就调低或关掉。",
      "看屏幕时眼睛干，抬头看远处约 20 秒，慢慢眨几次眼。嘴巴发干的话，把手边的水喝几口。",
    ],
    balancedFeeling:"如果身体没有明显觉得干或闷，湿度可能不是你此刻心情变化的主要线索。",
    balancedActions:[
      "如果室内舒服，湿度计也在约 30% 到 50%，就保持现状，可以关掉正在运行的加湿器或除湿机。",
      "只有浴室镜子起雾时，开浴室排风。做饭让厨房闷时，开能排到室外的油烟机。",
      "屋里有闷味、室外空气好又干爽时，短时开两扇窗换气。若只是屋里太热，先调温度。",
    ],
    nightFeeling:"晚上觉得困、想安静下来很常见。室外没有日照是正常的昼夜变化。",
    nightActions:[
      "快到睡觉时间时，关掉很亮的顶灯，留一盏暖色灯照亮床边或走道。",
      "今晚还要写作业的话，用台灯照纸面，让灯光避开眼睛和屏幕。写完再关台灯。",
      "睡前必须看手机时，先把亮度调到不刺眼，设好闹钟后让屏幕休眠。",
    ],
    dimFeeling:"白天如果觉得周围偏暗，有些人会更想打瞌睡或提不起劲。",
    dimActions:[
      "大白天房间却显暗时，先把窗帘拉开。桌面离窗很远的话，把书本移到靠窗但不反光的位置。",
      "看纸面还费劲时，用台灯从侧面照书。右手写字时从左边照，左手写字就从右边照，手影不容易盖住字。",
      "课间困得厉害、天气允许时，到有自然光的走廊或室外走几分钟。下雨就选有顶棚的地方。",
    ],
    brightFeeling:"如果直射阳光让你觉得刺眼，可能会眼累、分心，或觉得烦躁。对光线敏感的人更容易注意到这种不适。",
    brightActions:[
      "户外阳光刺眼时，换到树荫或遮棚下等人。还要走一段路的话，可以戴帽檐宽一点的帽子。",
      "窗户倒映在电脑屏幕上时，把桌子或屏幕转到侧对窗的位置，直到看不到那块亮斑。",
      "阳光直照书本时，只拉上挡住直射光的那一截窗帘。纸面太暗了，再用台灯照亮纸面。",
    ],
    mediumLightFeeling:"光线合适时，有些人会觉得清醒些。舒服的亮度因人而异。",
    mediumLightActions:[
      "白天桌面已经亮、屏幕也没有亮斑时，先关掉多余的顶灯，保留现有的自然光。",
      "纸上的字清楚，但屏幕亮到刺眼时，只把屏幕亮度调低一点，调到和周围看起来差不多亮。",
      "坐在靠墙的一侧、手影挡住纸面时，把台灯移到写字手的另一侧，只补亮桌面。",
    ],
  },
  en: {
    skip:"Skip to weather search", skipHome:"Skip to the science", skipMain:"Skip to main content", navigation:"Site navigation",
    themeLight:"Light", themeDark:"Dark", useLightTheme:"Switch to light mode", useDarkTheme:"Switch to dark mode",
    skyClear:"Clear", skyPartly:"Partly cloudy", skyCloudy:"Overcast", skyFog:"Fog", skyRain:"Rain", skySnow:"Snow", skyStorm:"Thunderstorms",
    navHome:"Overview", navWeather:"Explore", navBands:"Ranges", navScience:"Methods", navMethod:"Research & method",
    project:"GEOGRAPHY × PSYCHOLOGY · PERSONAL PROJECT", titleFirst:"Weather outside.", titleSecond:"Feelings inside.",
    subtitle:"Pick a place and explore how temperature, humidity, and light shape the conditions around you.",
    heroButton:"Explore today’s weather", exploreTitle:"Explore weather and mood",
    educationTitle:"How might weather affect how you feel?",
    educationIntro:"How the weather feels is one link between the forecast and your mood. Temperature affects cooling, humidity affects how sweat evaporates, and light can influence alertness and visual comfort.",
    lessonNavigation:"Science chapters",
    bodyHeading:"How might your body respond?", evidenceHeading:"What did researchers find?", exampleHeading:"An everyday example",
    learnTemperature:"The same 30°C can feel quite different when you’re sitting in the shade or exercising in direct sun.",
    temperatureBody:"When it’s hot, your body sends more blood to the skin and cools itself by sweating. Exercise produces extra heat. Thick clothing, direct sun, and still air can make cooling harder. Some people feel tired, irritable, or distracted when the heat gets uncomfortable.",
    temperatureEvidence:"One summer study matched people’s accounts of how they felt outdoors in everyday life with weather data. Negative feelings were more directly associated with how uncomfortable people felt in the heat. People reported quite different experiences at the same air temperature.",
    temperatureSource:"Meidenbauer et al. (2024) · Full text",
    temperatureExample:"If you feel irritable after PE, consider how hard you exercised and whether you’re still hot. Rest somewhere cool and see whether your mood and focus change.",
    learnHumidity:"Relative humidity tells you how close the air is to saturation at the current temperature. The same 80% humidity can feel different on a cool day and a hot day.",
    humidityBody:"Sweat carries away heat as it evaporates from your skin. In hot, humid air, it evaporates more slowly, so your skin can stay sticky. That ongoing discomfort can come with feeling restless or distracted.",
    humidityEvidence:"In one indoor experiment, increasing humidity from 50% to 70% made people feel hotter and less comfortable at around 37°C. The same increase had no clear effect at around 26°C or 30°C.",
    humiditySource:"Zuo et al. (2021) · Abstract",
    humidityExample:"On a muggy afternoon, you might find it harder to settle down after playing sports than a friend who’s been indoors with air conditioning. You saw the same forecast, but you were in different surroundings.",
    learnLight:"Light provides timing cues for your body clock. It also affects how comfortable your eyes feel while reading, using a screen, or being outside.",
    lightBody:"Light reaching your eyes sends signals to your body clock. Daylight helps keep your day and night rhythms on track, and bright light near bedtime may delay sleepiness. Timing, intensity, and duration all matter.",
    lightEvidence:"Body clock studies look at light people actually receive. Glare experiments examine discomfort from bright light sources. The site’s W/m² measures incoming solar energy per second per square meter outdoors. Blinds, shade, and indoor lighting can all change your own exposure.",
    lightSource:"Duffy & Czeisler (2009) · Full text", glareSource:"Lin et al. (2015) · University repository",
    lightExample:"If sunlight reflecting off a screen makes your eyes tired while you study by a window, try moving to a seat with gentler light and see if it’s easier to focus.",
    caseTitle:"Read the three readings together",
    caseIntro:"Imagine walking outdoors on a summer afternoon and starting to feel irritable. The forecast shows high heat, high humidity, and strong solar radiation.",
    caseTemperature:"Walking generates body heat, and the hot air makes it harder to cool off.",
    caseHumidity:"Sweat can evaporate more slowly in humid air, leaving you feeling sticky or stuffy.",
    caseLight:"In an exposed spot, sunlight can add to the heat. Direct light may also feel glaring.",
    caseTakeaway:"Pause somewhere shaded and ask whether you’re hot, tired, or bothered by something else. Recording a few similar experiences gives you more to go on than judging your mood from one day’s weather.",
    caseResearch:"A diary study of 1,233 people found that weather accounted for a small share of mood changes on average, with noticeable differences between people.",
    caseResearchSource:"Denissen et al. (2008) · Full text",
    tryLocalWeather:"Try it with your local weather",
    manualOpen:"Enter data manually", cityLabel:"City, country, or coordinates", placeholder:"Enter a city, country, or coordinates",
    search:"Find weather", searchHint:"Try Haikou, Paris France, Japan, or 39.90, 116.40 (latitude first).",
    quick:"Quick picks", suggestTitle:"Daily tips", adviceJump:"See daily tips",
    bandActionsLabel:"See what to do in this range",
    suggestIntro:"Tips match the current readings. Check your room’s humidity or brightness before changing it.",
    possibleFeeling:"How you might feel", regulationTip:"What you can do now", suggestionUnavailable:"There’s no reading for this factor, so there’s no matching suggestion.",
    combinedTitle:"Heat, high humidity, and strong sunlight",
    combinedActions:[
      "If you’re running or playing a sport outside, stop and go indoors with air conditioning, or sit under a shelter and drink water.",
      "If you still feel hot indoors, wet a towel with cool water and hold it to your cheeks or the back of your neck.",
      "If you haven’t left yet, move outdoor exercise to a cooler evening hour or an indoor court. For a walk you can’t reschedule, take a shaded route.",
    ],
    chartKicker:"HOURLY WEATHER", chartScroll:"Scroll sideways to see more hours.",
    chartTitle:"Through the day", chartHint:"Model estimates · Every two hours in local time",
    chartDemo:"Sample readings", chartUnavailable:"There are no hourly readings for this entry.",
    chartPick:"Select a time to see the reading.", methodTitle:"Research & method",
    limits:"People may feel differently in the same weather. These results describe outdoor conditions to help you plan your day. Weather data cannot measure an individual’s mood or dopamine levels.",
    rulesTitle:"Weather ranges and what you can do", sourcesTitle:"Data and research sources",
    compareTitle:"How can I check two weather readings?",
    compareDetails:"Check the city, district, coordinates, and local time first. Current temperature, daily highs and lows, and feels-like temperature are different readings. For a temperature comparison, use a nearby station’s observation from the same time.",
    rangeColumn:"Range", bandColumn:"Label", rangeBelow:"Below {max}", rangeBetween:"{min} to below {max}", rangeFrom:"{min} or above",
    lightBands:"Daytime sunlight and nighttime", afterDark:"Based on local day or night",
    combinationTitle:"How the three readings work together",
    coldRangeFeeling:"Your hands and feet may feel cold. With stronger cold exposure, you may shiver.",
    coolRangeFeeling:"Exposed skin can feel cool, especially if you’re sitting still.",
    mildRangeFeeling:"With suitable clothing and activity, you may not notice the temperature much.",
    warmRangeFeeling:"You may sweat more easily while moving. Ongoing heat and humidity can feel tiring or distracting.",
    rulesMuggy:"At 28°C or warmer and relative humidity of at least 70%, the site shows “Warm and muggy.”",
    rulesCombined:"The site adds a combined tip during daylight at 28°C or warmer, with relative humidity of at least 70% and shortwave radiation of at least 500 W/m².",
    rulesLimit:"The project uses these bands to choose which suggestions to show. Research offers clues about weather and mood. What you feel or how much light you get also depends on your surroundings, activities, and individual differences.",
    contextTitle:"Methods and limitations", contextReadMore:"See methods and limitations",
    methodLabel:"Method", limitationLabel:"Limitations",
    shadeTemperature:"Feels-like temperature in shade", sunshineHours:"Today’s forecast sunshine", hoursUnit:"hr",
    shadeMethod:"The Steadman formula estimates how warm or cool it might feel in shade. It uses air temperature, water-vapour pressure calculated from relative humidity, and wind speed at 10 m above the ground.",
    shadeVariables:"T is air temperature (°C), e is water-vapour pressure (hPa), v is wind speed (m/s), and RH is relative humidity (%).",
    shadeLimits:"The model represents a suitably dressed adult walking in shade. Direct sun, clothing, activity, and individual differences can all change how the weather feels.",
    shadeReference:"Australian Bureau of Meteorology formula",
    sunshineMethod:"Open-Meteo adds up the time during the local day when direct solar irradiance measured perpendicular to the sun’s rays exceeds 120 W/m².",
    sunshineLimits:"This is an outdoor forecast for the whole day. Shade, time spent indoors, and window coverings change how much light you receive.",
    sunshineReference:"Open-Meteo sunshine duration definition",
    shadeBrief:"Estimated from temperature, humidity, and wind.", sunshineBrief:"Estimated total time with direct sunshine over the local day.",
    shadeMissing:"Temperature, humidity, or wind data is unavailable.", sunshineMissing:"There’s no sunshine forecast for this day.",
    windInput:"Wind speed (m/s, optional for feels-like temperature)",
    apiExplain:"The website converts place names to coordinates, then uses them to load weather model estimates from Open-Meteo. A region uses one reference point. Search for a specific city or town for more local weather.",
    sourceWeather:"Current estimates, hourly weather, and shortwave solar radiation. The site uses Open-Meteo’s automatic model selection and compares it with a second model.",
    sourceGeo:"Looks up places in GeoNames through Open-Meteo, then tries OpenStreetMap if needed. Weather is retrieved for the selected coordinates.",
    sourceCountryCities:"Country searches show the capital and some of the most populous cities from GeoNames. Names are localized using GeoNames and the browser’s language data.",
    countryCities:"Major cities in {country}. Choose a city to see its local weather.",
    countryNoCities:"No city list for {country}. Try a specific place or coordinates.",
    sourcePhoton:"Uses Photon to search OpenStreetMap for additional regions and settlements.",
    sourceHeat:"Explains why temperature and relative humidity are considered together.", sourceHumidity:"Examines associations between weather variables, including humidity, and mood scales.",
    sourceMood:"Examines associations of temperature, sunshine, and other variables with daily mood, finding a small average effect.",
    sourceLight:"Explains how light affects human circadian rhythms.",
    sourceHotMood:"Examines how summertime weather and thermal comfort relate to emotions, including differences between people.",
    sourceHumidHeat:"Examines how humidity at high temperatures affects the body and thermal comfort.",
    sourceHumidityControl:"Explains indoor humidity ranges and ways to reduce excess moisture.",
    sourceGlare:"Examines how glare relates to visual discomfort.", footer:"Weather & mood · Personal Project",
    credit:"Weather data by Open-Meteo", manualHint:"Enter a set of weather values to see how the suggestions change.",
    manualCity:"Place (optional)", manualPlace:"E.g. My city", tempUnit:"Temperature (°C)", humidityUnit:"Humidity (%)",
    lightUnit:"Light (W/m²)", dayTime:"Time of day", day:"Daytime", night:"Nighttime", apply:"See results",
    temperature:"Temperature", humidity:"Relative humidity", light:"Light intensity", live:"Weather model estimate · Open-Meteo",
    demo:"Sample data", manual:"Manual entry", manualLocation:"Custom location", sampleLocation:"Guangzhou · Sample",
    estimateNoteTitle:"Estimate accuracy", estimateNote:"Values may differ slightly from local observations. The actual difference varies by location, time, and metric.",
    localTime:"Local time", modelTime:"Estimate time (local)", dailyRange:"Today’s estimate · {min} to {max} °C",
    locationCoordinates:"Query coordinates", modelCheck:"Compare weather models", modelCheckWide:"The two models differ noticeably",
    modelCheckNote:"These are differences between the two models. To measure the actual error, compare with observations from the same place and time.",
    modelValues:"Primary {primary} · {model} {secondary}",
    modelTemperature:"Temperature at this time", modelHumidity:"Relative humidity at this time", modelDayRange:"Today’s estimated low to high",
    temperatureDifference:"{difference} °C apart", humidityDifference:"{difference} percentage points apart",
    comparisonPending:"Checking a second weather model…", comparisonUnavailable:"Comparable model data is unavailable for now.",
    citySearching:"Looking for places…", pickCity:"Choose a place:", otherPlaces:"Other places with this name ({count})", morePlaces:"Show {count} more places",
    loadingWeather:"Loading weather…", noMatches:"No matches. Add a region or country, or enter coordinates directly.",
    searchFailed:"Place search couldn’t finish. Try again or enter coordinates directly.",
    weatherFailed:"Weather could not load for the selected place. Retry later or enter it manually. Your previous result is shown below.",
    enterCity:"Enter a place name or coordinates.", coordinateBounds:"Latitude must be between −90 and 90, and longitude between −180 and 180.",
    capitalPlace:"Capital city", cityPlace:"City", townPlace:"Town", villagePlace:"Village", localPlace:"Settlement", districtPlace:"City district",
    regionPlace:"Regional reference point", regionHint:"A region uses one reference point. Search for a city or town for its local weather.",
    sameNamePlace:"Same-name place",
    cold:"Cold", cool:"Cool", mild:"Mild", warm:"Warm", muggy:"Warm and muggy",
    dry:"Dry", balanced:"Moderate", humid:"Humid", dim:"Daytime · Low light", mediumLight:"Daytime · Moderate light",
    bright:"Daytime · Strong light", unknown:"Unavailable",
    heatFeeling:"Muggy heat can leave some people feeling tired, restless, or more irritable than usual.",
    heatActions:[
      "If it feels hot and muggy while you’re running, slow to a walk, then get somewhere air-conditioned to sit and drink water.",
      "If you still feel hot once inside, rinse your face and forearms with cool water or put a cool damp towel on your neck.",
      "If you’re exercising later, check the hourly temperatures. Pick a cooler time or use an air-conditioned venue.",
    ],
    warmFeeling:"If you already feel hot, you might get distracted, lose patience, or want to finish what you’re doing sooner.",
    warmActions:[
      "If you feel hot sitting indoors, close the blinds on the sunny side. If you have a fan, set it on low so air moves past your seat.",
      "For a longer walk, take the side of the street with shade or covered walkways. Bring a bottle of water.",
      "If you planned an afternoon run or game, check the hourly temperatures and go when it starts to cool down.",
    ],
    coldFeeling:"When you feel uncomfortably cold, it can be hard to focus on much else or feel like getting started.",
    coldActions:[
      "Zip up your coat and cover your neck before leaving. If you’re taking a bus, check when it’s due and wait inside until it’s close.",
      "If your hands get cold while writing, block the draft near your desk. Once you’re somewhere warm, rinse them with lukewarm water and dry them before you write.",
      "While the room is warming up, close any drafty windows, put a blanket over your legs, and lift your feet off the cold floor.",
    ],
    coolFeeling:"Cool air can feel refreshing to some people. Others may get distracted when their hands or feet feel cold.",
    coolActions:[
      "If you get chilly while sitting in class or at home, move your chair away from the door, a drafty window, or the air vent.",
      "If your feet are cold on tile, put down a mat or wear slippers indoors.",
      "If you feel chilly at first but warm up as you walk, bring a light zip-up layer you can open on the way.",
    ],
    mildFeeling:"If the temperature feels comfortable, the warmth or coolness may have little to do with how you feel right now.",
    mildActions:[
      "If the room already feels comfortable, keep the current thermostat setting. Redirect the vent if air is blowing on your face or neck.",
      "If you’d like some fresh air at lunch or between classes, take a short lap outside or through a covered walkway. Bring a light layer if indoors is cooler.",
      "If you’re heading out after school or in the evening, check the temperature for that hour. Pack a light layer if it’s expected to turn cooler.",
    ],
    humidHeatFeeling:"Sweat evaporates more slowly when it’s both hot and humid. Feeling sticky or overheated can make it harder to focus or feel at ease.",
    humidHeatActions:[
      "If it’s hot and muggy indoors, start with air conditioning. If it still feels damp once the room has cooled, try dry mode or a dehumidifier set near 50%.",
      "If moisture lingers after a shower or cooking, run an exhaust fan that vents outdoors to remove it at the source.",
      "If opening a window lets warmer, muggier air in, close it for now. Air out the room briefly when it’s cooler and less humid outside.",
    ],
    humidFeeling:"If the room is humid too, you might notice condensation, damp surfaces, or sticky skin. That can make it harder to get comfortable.",
    humidActions:[
      "Check a room hygrometer first. If it stays above 60%, set a dehumidifier near 50% or use your air conditioner’s dry mode.",
      "After a shower, run the bathroom exhaust fan until the mirror clears. Wipe away any water already collecting on windows or sills.",
      "If opening a window makes the room damper during rain, close the window facing the rain. Dry laundry on a sheltered balcony or in a bathroom with an exhaust fan if you can.",
    ],
    dryFeeling:"Dry eyes, throat, or skin can be uncomfortable and distracting.",
    dryActions:[
      "If air from the vent is blowing in your face, redirect it or move your chair out of the airflow.",
      "If a room hygrometer reads below 30% and the air feels dry, try a clean humidifier set near 40%. Turn it down or off if water beads on the windows.",
      "If your eyes go dry at a screen, look into the distance for about 20 seconds and blink slowly a few times. Sip water if your mouth feels dry.",
    ],
    balancedFeeling:"If the air feels neither dry nor stuffy to you, humidity may not explain much about how you feel.",
    balancedActions:[
      "If the room feels comfortable and your indoor reading is around 30–50%, you can leave it as it is and turn off a humidifier or dehumidifier that’s running.",
      "If only the bathroom mirror fogs up, use the bathroom exhaust fan. If the kitchen gets stuffy while cooking, turn on a hood that vents outside.",
      "If the room smells stale and it’s dry outside with good air quality, open two windows briefly. If the room simply feels too hot, adjust the temperature first.",
    ],
    nightFeeling:"Wanting to wind down or feeling sleepy at night is common. Zero outdoor sunlight is part of the day–night cycle.",
    nightActions:[
      "Near bedtime, switch off bright overhead lighting. Leave a warm lamp on if you need to see the bedside or walkway.",
      "If you still have homework, aim a desk lamp at the page, away from your eyes and screen. Turn it off once you finish.",
      "If you need your phone before bed, dim it to a comfortable level, set your alarm, and let the screen go to sleep.",
    ],
    dimFeeling:"If your surroundings feel dark during the day, you might feel sleepier or have less energy.",
    dimActions:[
      "If the room looks dark in daytime, open the curtains. If your desk is far from the window, move your book closer to daylight, where there’s no glare.",
      "If the page is still hard to read, light it from the side. Put the lamp to your left if you write right-handed, or to your right if you write left-handed.",
      "If you feel sleepy between classes and the weather allows, spend a few minutes in a daylit hallway or outside. On rainy days, pick a covered area.",
    ],
    brightFeeling:"If direct sun feels glaring, your eyes may tire and you might feel distracted or irritated. It can be more noticeable if you’re sensitive to light.",
    brightActions:[
      "If the sun is glaring outside, wait under a tree or shelter. On a longer walk, a hat with a brim can shade your eyes.",
      "If the window shows up as a bright patch on your monitor, turn the desk or screen sideways to the window until the reflection goes away.",
      "If sunlight falls directly on the page, close just enough of the blinds to block it. If the page then looks too dark, use a lamp aimed at the paper.",
    ],
    mediumLightFeeling:"Comfortable light can help some people feel alert. The brightness that feels right varies from person to person.",
    mediumLightActions:[
      "If the desk is already bright in daylight and there’s no glare on the screen, switch off any extra overhead lights.",
      "If the page is easy to read but the screen looks dazzling, lower only the screen brightness until it looks closer to the room’s brightness.",
      "If you’re next to a wall and your hand casts a shadow on the page, move the lamp to the side opposite your writing hand.",
    ],
  }
};

const cities = {
  guangzhou: {latitude:23.11667, longitude:113.25, country_code:"CN", zh:"广州", en:"Guangzhou"},
  shanghai: {latitude:31.22222, longitude:121.45806, country_code:"CN", zh:"上海市", en:"Shanghai"},
  singapore: {latitude:1.3521, longitude:103.8198, country_code:"SG", zh:"新加坡", en:"Singapore"},
  london: {latitude:51.5072, longitude:-0.1276, country_code:"GB", zh:"伦敦", en:"London"}
};
const metrics = [
  {key:"temperature", field:"temperature_2m", unit:"°C", icon:"♨", tone:"#ffc18f"},
  {key:"humidity", field:"relative_humidity_2m", unit:"%", icon:"◒", tone:"#9cd5da"},
  {key:"light", field:"shortwave_radiation", unit:"W/m²", icon:"☼", tone:"#f7d68a"}
];
const thresholds = {
  cool:5, mild:12, warm:28,
  balancedHumidity:35, humid:70,
  mediumLight:150, bright:500
};
const adviceScales = {
  temperature:{min:-10,max:45,step:5,breaks:[thresholds.cool,thresholds.mild,thresholds.warm],
    colors:["#57a7c3","#81b7b5","#ddb45f","#e48260"]},
  humidity:{min:0,max:100,breaks:[thresholds.balancedHumidity,thresholds.humid],
    colors:["#d6b177","#75b9ac","#438ead"]},
  light:{min:0,max:1000,step:250,breaks:[thresholds.mediumLight,thresholds.bright],
    colors:["#667d96","#9caeaf","#dfad55"]}
};
const sample = {
  kind:"demo", city:cities.guangzhou, time:"14:00", isDay:true,
  temperature:24, humidity:61, light:410, wind:2, sunshineSeconds:26280,
  hours:[0,2,4,6,8,10,12,14,16,18,20,22].map((hour,index)=>({
    time:String(hour).padStart(2,"0")+":00",
    temperature:[17,16,16,17,19,21,23,24,23,21,19,18][index],
    humidity:[79,82,84,82,74,66,62,61,64,70,75,78][index],
    light:[0,0,0,12,160,330,450,410,270,35,0,0][index]
  }))
};
const byId = id => document.getElementById(id);
const t = key => copy[language][key];
let language = "zh";
try { if (localStorage.getItem("atmos-language") === "en") language = "en"; } catch {}
let reading = sample;
let matches = [];
let selectedMatch = null;
let selectedCountry = null;
let message = "";
let activeMetric = "temperature";
let activeHour = null;
let request = null;

function placeName(city) {
  return city[language] || city.name;
}

function valueText(value, metric) {
  if (!Number.isFinite(value)) return "—";
  const number = new Intl.NumberFormat(language === "zh" ? "zh-CN" : "en", {
    maximumFractionDigits: metric.key === "temperature" ? 1 : 0
  }).format(value);
  return number;
}

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

function assess({temperature, humidity, light, isDay}) {
  const temp = !Number.isFinite(temperature) ? "unknown" :
    temperature >= thresholds.warm ? (humidity >= thresholds.humid ? "muggy" : "warm") :
    temperature >= thresholds.mild ? "mild" : temperature >= thresholds.cool ? "cool" : "cold";
  const humid = !Number.isFinite(humidity) ? "unknown" :
    humidity >= thresholds.humid ? "humid" : humidity < thresholds.balancedHumidity ? "dry" : "balanced";
  const sun = !Number.isFinite(light) ? "unknown" :
    !isDay ? "night" : light >= thresholds.bright ? "bright" : light < thresholds.mediumLight ? "dim" : "mediumLight";
  return [
    {band:temp, idea:({muggy:"heat",warm:"warm",cold:"cold",cool:"cool",mild:"mild"})[temp]},
    {band:humid, idea:humid === "humid" && temp === "muggy" ? "humidHeat" : humid},
    {band:sun, idea:sun}
  ];
}

function rangeLabel(min, max, unit) {
  if (min === null && max === null) return t("afterDark");
  const label = min === null ? "rangeBelow" : max === null ? "rangeFrom" : "rangeBetween";
  return t(label).replace("{min}",min+" "+unit).replace("{max}",max+" "+unit);
}

function actionItems(idea) {
  return t(idea+"Actions").map(action=>element("li",null,action));
}

function renderBandTables() {
  const {cool,mild,warm,balancedHumidity,humid,mediumLight,bright} = thresholds;
  const groups = [
    ["temperature","°C",[
      [null,cool,"cold","coldRangeFeeling"],[cool,mild,"cool","coolRangeFeeling"],
      [mild,warm,"mild","mildRangeFeeling"],[warm,null,"warm","warmRangeFeeling"]
    ]],
    ["humidity","%",[
      [null,balancedHumidity,"dry"],[balancedHumidity,humid,"balanced"],[humid,null,"humid"]
    ]],
    ["lightBands","W/m²",[
      [null,mediumLight,"dim"],[mediumLight,bright,"mediumLight"],[bright,null,"bright"],[null,null,"night"]
    ]]
  ];
  const container = byId("band-tables");
  for (const [label,unit,bands] of groups) {
    const table = element("table","band-table");
    table.createCaption().textContent = t(label);
    const head = table.createTHead().insertRow();
    for (const key of ["rangeColumn","bandColumn","possibleFeeling"]) {
      const heading = element("th",null,t(key));
      heading.scope = "col";
      head.append(heading);
    }
    const body = table.createTBody();
    for (const [min,max,band,feeling = band+"Feeling"] of bands) {
      const row = body.insertRow();
      row.insertCell().textContent = rangeLabel(min,max,unit);
      row.insertCell().textContent = t(band);
      const guidance = row.insertCell();
      const details = element("details","band-advice");
      const actions = element("ol","action-list");
      actions.append(...actionItems(band));
      details.append(element("summary",null,t("bandActionsLabel")),actions);
      guidance.append(element("p",null,t(feeling)),details);
    }
    container.querySelector(`[data-band-table="${label}"]`).replaceChildren(table);
  }
}

function shadedTemperature({temperature,humidity,wind}) {
  if (![temperature,humidity,wind].every(Number.isFinite) ||
      temperature <= -237.7 || humidity < 0 || humidity > 100 || wind < 0) return null;
  const vaporPressure = (humidity / 100) * 6.105 * Math.exp(17.27 * temperature / (237.7 + temperature));
  return temperature + 0.33 * vaporPressure - 0.70 * wind - 4.00;
}

function renderWeatherContext() {
  const shade = shadedTemperature(reading);
  const {kind,sunshineSeconds} = reading;
  const hasShade = Number.isFinite(shade);
  const hasSunshine = Number.isFinite(sunshineSeconds) && sunshineSeconds >= 0;
  const showShade = kind !== "manual" || hasShade;
  const showSunshine = kind !== "manual";
  byId("weather-context").hidden = !(showShade || showSunshine);
  byId("shade-estimate").hidden = !showShade;
  byId("sunshine-estimate").hidden = !showSunshine;
  byId("shade-value").textContent = hasShade ? valueText(shade,metrics[0])+" °C" : "—";
  byId("shade-note").textContent = t(hasShade ? "shadeBrief" : "shadeMissing");
  byId("sunshine-value").textContent = hasSunshine ?
    valueText(sunshineSeconds / 3600,metrics[0])+" "+t("hoursUnit") : "—";
  byId("sunshine-note").textContent = t(hasSunshine ? "sunshineBrief" : "sunshineMissing");
}

function renderChart() {
  const {hours,kind} = reading;
  for (const button of document.querySelectorAll("[data-metric]")) {
    button.setAttribute("aria-pressed",String(button.dataset.metric === activeMetric));
  }
  const controls = document.querySelector(".chart-controls");
  controls.hidden = !hours?.length;
  const chart = byId("chart");
  chart.replaceChildren();
  byId("chart-readout").textContent = "";
  chart.closest(".chart-scroll").hidden = !hours?.length;
  document.querySelector(".chart-scroll-hint").hidden = !hours?.length;
  if (!hours?.length) {
    byId("chart-note").textContent = t("chartUnavailable");
    return;
  }

  const metric = metrics.find(item => item.key === activeMetric);
  byId("chart-note").textContent = t(kind === "demo" ? "chartDemo" : "chartHint")+" · "+metric.unit;
  const values = hours.map(hour => hour[activeMetric]).filter(Number.isFinite);
  const lower = Math.min(0,...values);
  const upper = Math.max(1,...values);
  const scale = 76 / (upper - lower);
  chart.style.setProperty("--bar-tone",metric.tone);
  chart.style.setProperty("--baseline",(-lower * scale)+"%");
  for (const hour of hours) {
    const group = element("div","bar-group");
    const value = hour[activeMetric];
    const label = hour.time + " · " + (Number.isFinite(value) ? valueText(value,metric)+" "+metric.unit : t("unknown"));
    const button = element("button");
    button.type = "button";
    button.setAttribute("aria-label",label);
    button.setAttribute("aria-pressed","false");
    const bar = element("span","chart-bar");
    const displayValue = element("span","chart-value",valueText(value,metric));
    displayValue.setAttribute("aria-hidden","true");
    bar.setAttribute("aria-hidden","true");
    if (Number.isFinite(value)) {
      bar.style.setProperty("--height",(Math.abs(value) * scale)+"%");
      bar.style.setProperty("--bottom",((Math.min(value,0)-lower) * scale)+"%");
      displayValue.style.setProperty("--value-top",((Math.max(value,0)-lower) * scale)+"%");
      if (value === 0) bar.classList.add("zero");
    } else {
      bar.hidden = true;
    }
    button.append(bar,displayValue);
    button.addEventListener("click",() => {
      activeHour = hour.time;
      for (const previous of chart.querySelectorAll(".selected")) {
        previous.classList.remove("selected");
        previous.setAttribute("aria-pressed","false");
      }
      button.classList.add("selected");
      button.setAttribute("aria-pressed","true");
      byId("chart-readout").textContent = label;
    });
    if (hour.time === activeHour) {
      button.classList.add("selected");
      button.setAttribute("aria-pressed","true");
      byId("chart-readout").textContent = label;
    }
    group.append(button,element("time",null,hour.time));
    chart.append(group);
  }
  if (activeHour === null) byId("chart-readout").textContent = t("chartPick");
}

function renderReading(previous = null) {
  const {city,time,kind} = reading;
  const locationText = kind === "demo" ? t("sampleLocation") :
    city ? formatCity(city) : t("manualLocation");
  const timeText = time ? t(kind === "live" ? "modelTime" : "localTime")+" · "+time.replace("T"," ") : "";
  const sourceText = t(kind);
  byId("location").textContent = locationText;
  const sameName = city && city === selectedMatch && !isEstablishedPlace(city)
    && matches.some(place=>isEstablishedPlace(place) && samePlaceName(place,city));
  byId("location-kind").textContent = city?.placeType === "regionPlace" ? t("regionPlace")
    : sameName ? t("sameNamePlace") : "";
  byId("weather-time").textContent = timeText;
  byId("weather-coordinates").textContent = kind === "live"
    ? t("locationCoordinates")+" · "+city.latitude.toFixed(4)+", "+city.longitude.toFixed(4) : "";
  byId("weather-source").textContent = sourceText;
  byId("estimate-note").hidden = kind !== "live";
  byId("suggestion-source").textContent = kind === "demo" ? sourceText :
    [locationText,sourceText,timeText].filter(Boolean).join(" · ");
  const metricBox = byId("metrics");
  const ideas = byId("suggestions");
  metricBox.replaceChildren();
  const conditions = assess(reading);
  byId("combined-advice").hidden = conditions[0].band !== "muggy" || conditions[2].band !== "bright";
  byId("combined-actions").replaceChildren(...actionItems("combined"));
  conditions.forEach(({band,idea},index)=>{
    const metric = metrics[index];
    const card = element("article","metric "+metric.key);
    if (previous) card.classList.add("reading-arrival");
    const header = element("h4");
    const icon = element("span","mini-icon",metric.icon);
    icon.setAttribute("aria-hidden","true");
    header.append(icon,document.createTextNode(t(metric.key)));
    const value = element("p","value",valueText(reading[metric.key],metric));
    value.append(element("small",null,metric.unit));
    card.append(header,value,element("p","note",t(band)));
    if (metric.key === "temperature" && reading.temperatureRange) {
      const [min,max] = reading.temperatureRange;
      const range = t("dailyRange").replace("{min}",valueText(min,metric)).replace("{max}",valueText(max,metric));
      card.append(element("p","note temperature-range",range));
    }
    metricBox.append(card);
    const suggestion = element("article","suggestion "+metric.key);
    if (previous) suggestion.classList.add("reading-arrival");
    const suggestionHeading = element("div","suggestion-heading");
    suggestionHeading.append(element("h3",null,t(metric.key)),element("p","suggestion-band",t(band)));
    const suggestionValue = value.cloneNode(true);
    suggestionValue.className = "suggestion-value";
    suggestion.append(suggestionHeading,suggestionValue);
    const previousValue = previous?.kind === "demo" ? undefined : previous?.[metric.key];
    const meter = renderAdviceMeter(metric,reading[metric.key],band,previousValue);
    if (meter) suggestion.append(meter);
    if (band === "unknown") {
      suggestion.append(element("p",null,t("suggestionUnavailable")));
    } else {
      const tasks = element("ol","action-list");
      tasks.append(...actionItems(idea));
      suggestion.append(
        element("h4",null,t("possibleFeeling")),element("p","suggestion-feeling",t(idea+"Feeling")),
        element("h4",null,t("regulationTip")),tasks
      );
    }
    ideas.children[index].replaceChildren(suggestion);
  });
  renderWeatherContext();
  renderModelComparison();
  renderChart();
}

function renderAdviceMeter(metric, readingValue, band, previousValue) {
  if (!Number.isFinite(readingValue)) return null;
  const scale = adviceScales[metric.key];
  const min = metric.key === "temperature" && readingValue < scale.min
    ? Math.floor(readingValue / scale.step) * scale.step : scale.min;
  const max = scale.step && readingValue > scale.max
    ? Math.ceil(readingValue / scale.step) * scale.step : scale.max;
  if (readingValue < min || readingValue > max) return null;

  const toPercent = value => (value - min) / (max - min) * 100+"%";
  const breaks = band === "night" ? [] : scale.breaks;
  const boundaries = [min,...breaks,max];
  const colors = band === "night" ? ["#667d96"] : scale.colors;
  const stops = colors.map((color,index)=>color+" "+toPercent(boundaries[index])+" "+toPercent(boundaries[index+1]));
  const track = element("div","advice-meter-track");
  track.setAttribute("role","meter");
  track.setAttribute("aria-label",t(metric.key));
  track.setAttribute("aria-valuemin",String(min));
  track.setAttribute("aria-valuemax",String(max));
  track.setAttribute("aria-valuenow",String(readingValue));
  track.setAttribute("aria-valuetext",valueText(readingValue,metric)+" "+metric.unit+" · "+t(band));
  track.style.setProperty("--advice-scale",stops.length === 1 ? colors[0] : "linear-gradient(to right,"+stops.join(",")+")");
  for (const boundary of breaks) {
    const tick = element("span","advice-meter-tick");
    tick.style.setProperty("--advice-position",toPercent(boundary));
    tick.setAttribute("aria-hidden","true");
    track.append(tick);
  }
  const marker = element("span","advice-meter-marker");
  marker.style.setProperty("--advice-position",toPercent(readingValue));
  if (Number.isFinite(previousValue)) {
    const previousPosition = Math.max(min,Math.min(max,previousValue));
    if (previousPosition !== readingValue) {
      marker.style.setProperty("--advice-from",toPercent(previousPosition));
      marker.classList.add("marker-moving");
    }
  }
  marker.setAttribute("aria-hidden","true");
  track.append(marker);

  const endpoints = element("div","advice-meter-endpoints");
  endpoints.setAttribute("aria-hidden","true");
  endpoints.append(...[min,max].map(value=>element("span",null,valueText(value,metric)+" "+metric.unit)));
  const meter = element("div","advice-meter");
  meter.append(track,endpoints);
  return meter;
}

function renderModelComparison() {
  const panel = byId("model-comparison");
  panel.hidden = reading.kind !== "live";
  if (panel.hidden) return;
  const check = reading.comparison;
  const list = byId("model-values");
  list.replaceChildren();
  const rows = [];
  const units = ["°C","%"];
  if (check) {
    for (const [index,key] of ["temperature","humidity"].entries()) {
      if (!Number.isFinite(reading[key]) || !Number.isFinite(check[key])) continue;
      const metric = metrics[index];
      rows.push([
        t(index === 0 ? "modelTemperature" : "modelHumidity"),
        valueText(reading[key],metric)+" "+units[index],
        valueText(check[key],metric)+" "+units[index],
        t(key+"Difference").replace("{difference}",valueText(Math.abs(reading[key]-check[key]),metric))
      ]);
    }
    if (reading.temperatureRange && check.temperatureRange) {
      const format = range => range.map(value=>valueText(value,metrics[0])).join("–")+" °C";
      rows.push([t("modelDayRange"),format(reading.temperatureRange),format(check.temperatureRange)]);
    }
  }
  for (const [label,primary,secondary,difference] of rows) {
    const values = t("modelValues")
      .replace("{primary}",primary).replace("{model}",check.model).replace("{secondary}",secondary);
    list.append(element("dt",null,label),element("dd",null,difference ? values+" · "+difference : values));
  }
  const diverges = check && (Math.abs(reading.temperature-check.temperature) >= 2 ||
    Math.abs(reading.humidity-check.humidity) >= 10 ||
    (reading.temperatureRange && check.temperatureRange &&
      reading.temperatureRange.some((value,i)=>Math.abs(value-check.temperatureRange[i]) >= 2)));
  byId("model-summary").textContent = t(diverges ? "modelCheckWide" : "modelCheck");
  byId("model-check-note").textContent = t(rows.length ? "modelCheckNote" : check === undefined
    ? "comparisonPending" : "comparisonUnavailable");
}

function setFeedback(key) {
  message = key;
  const feedback = byId("feedback");
  feedback.hidden = !key;
  feedback.textContent = key ? t(key).replace("{country}",selectedCountry ? countryLabel(selectedCountry) : "") : "";
}

function placeTitle(place) {
  const name = placeName(place);
  const city = place.placeType === "capitalPlace" || place.placeType === "cityPlace";
  return city && place.admin1 === name+"市" ? place.admin1 : name;
}

function placeDetails(place) {
  const title = placeTitle(place);
  const country = place.country ?? (place.country_code && countryLabel(place.country_code));
  return [...new Set([place.admin3,place.admin2,place.admin1,country].filter(part=>part && part !== title))].join(" · ");
}

function formatCity(place) {
  return [placeTitle(place),placeDetails(place)].filter(Boolean).join(" · ");
}

function comparableName(name) {
  return name.normalize("NFKC").trim().toLowerCase().split(/\s+\p{Script=Mongolian}/u)[0]
    .replace(/(壮族自治区|回族自治区|维吾尔自治区|特别行政区|自治区|省|市|区|县)$/u,"");
}

function placeNames(place) {
  return [place.name,place.en,place.zh].filter(Boolean).map(comparableName);
}

function samePlaceName(first, second) {
  const names = placeNames(first);
  return placeNames(second).some(name=>names.includes(name));
}

const chineseRegions = "北京市 天津市 上海市 重庆市 北京 天津 上海 重庆 河北 山西 内蒙古 辽宁 吉林 黑龙江 江苏 浙江 安徽 福建 江西 山东 河南 湖北 湖南 广东 广西 海南 四川 贵州 云南 西藏 陕西 甘肃 青海 宁夏 新疆 香港 澳门 台湾".split(" ");

const countryData = typeof countryCityIndex === "undefined" ? {} : countryCityIndex;
const countryNames = {
  zh: new Intl.DisplayNames("zh-CN",{type:"region"}),
  en: new Intl.DisplayNames("en",{type:"region"})
};

function countryLabel(code) {
  return countryNames[language].of(code.toUpperCase());
}

const countryAliases = new Map();
for (const [code,[name]] of Object.entries(countryData)) {
  for (const label of [name,countryNames.zh.of(code),countryNames.en.of(code)]) {
    countryAliases.set(label.normalize("NFKC").toLowerCase(),code);
  }
}
for (const [alias,code] of Object.entries({
  usa:"US","united states of america":"US",uk:"GB",britain:"GB","great britain":"GB",
  "澳洲":"AU","南韩":"KR","北韩":"KP","韩国":"KR","朝鲜":"KP","俄国":"RU"
})) countryAliases.set(alias,code);

function findCountry(name, allowCode = false) {
  if (allowCode && /^[a-z]{2}$/i.test(name) && Object.hasOwn(countryData,name.toUpperCase())) {
    return name.toUpperCase();
  }
  return countryAliases.get(name.normalize("NFKC").trim().toLowerCase().replace(/\s+/g," "));
}

function locationQuery(query) {
  const parts = query.normalize("NFKC").split(",").map(part=>part.trim()).filter(Boolean);
  if (parts.length > 1) return {name:parts[0],regions:parts.slice(1)};
  const prefix = chineseRegions.find(region=>query.startsWith(region) && query.length > region.length);
  if (prefix) {
    const name = query.slice(prefix.length)
      .replace(/^(壮族自治区|回族自治区|维吾尔自治区|特别行政区|自治区|省|市)/u,"").trim();
    if ([...name].length >= 2) return {name,regions:[prefix]};
  }
  for (let index=1; index<query.length; index++) {
    const before = query.slice(0,index).trim();
    const after = query.slice(index).trim();
    if (/\s/.test(query[index - 1]) && before && after && findCountry(after)) {
      return {name:before,regions:[after]};
    }
    if (before.length >= 2 && after.length >= 2 && /\p{Script=Han}$/u.test(before) && /^\p{Script=Han}/u.test(after)) {
      if (findCountry(after)) return {name:before,regions:[after]};
      if (findCountry(before)) return {name:after,regions:[before]};
    }
  }
  return {name:query,regions:[]};
}

function matchesRegion(place, regions) {
  const available = [place.admin1,place.admin2,place.admin3,place.country,place.country_code]
    .filter(Boolean).map(comparableName);
  return regions.every(region=>available.includes(comparableName(region)) ||
    Boolean(place.country_code && findCountry(region,true) === place.country_code.toUpperCase()));
}

function renderMatches() {
  const primary = byId("matches");
  const alternatives = byId("alternate-matches");
  const additional = byId("additional-matches");
  primary.replaceChildren();
  alternatives.replaceChildren();
  additional.replaceChildren();
  const current = !selectedCountry && reading.kind === "live" && matches.includes(reading.city) ? reading.city : null;
  const visible = current
    ? matches.filter(place=>place !== current && place.country_code &&
        !["regionPlace","districtPlace"].includes(place.placeType) && samePlaceName(place,current))
    : matches;
  primary.hidden = (!selectedCountry && Boolean(selectedMatch)) || visible.length === 0;
  primary.classList.toggle("country-cities",Boolean(selectedCountry));
  byId("other-places").hidden = !current || visible.length === 0;
  const previewCount = 3;
  byId("more-places").hidden = visible.length <= previewCount;
  byId("other-places-label").textContent = t("otherPlaces").replace("{count}",visible.length);
  byId("more-places-label").textContent = t("morePlaces").replace("{count}",visible.length - previewCount);
  const regionHint = byId("region-hint");
  regionHint.hidden = Boolean(selectedMatch) || !visible.some(place=>place.placeType === "regionPlace");
  regionHint.textContent = t("regionHint");
  const reference = matches[0];
  for (const [index,place] of visible.entries()) {
    const item = element("li");
    const button = element("button");
    button.type = "button";
    if (selectedCountry && place === reading.city) button.setAttribute("aria-current","true");
    const summary = element("span");
    summary.append(element("strong","match-name",placeTitle(place)));
    const details = placeDetails(place);
    if (details || current) summary.append(element("span","match-location",details || place.country_code));
    const sameName = !current && place !== reference && !isEstablishedPlace(place) && samePlaceName(place,reference);
    button.append(summary,element("span","match-type",t(sameName ? "sameNamePlace" : place.placeType)));
    button.addEventListener("click",async () => {
      await loadWeather(place);
      if (reading.city === place) byId("location").focus();
    });
    item.append(button);
    const list = current ? (index < previewCount ? alternatives : additional) : primary;
    list.append(item);
  }
}

function resetMatches() {
  matches = [];
  selectedMatch = null;
  selectedCountry = null;
  byId("more-places").open = false;
  renderMatches();
}

function isEstablishedPlace(place) {
  return ["capitalPlace","cityPlace","townPlace","regionPlace"].includes(place.placeType)
    || (place.population ?? 0) >= 10000;
}

function preferredMatch(places, isExact) {
  const exact = places.filter(isExact);
  const capitals = exact.filter(place=>place.placeType === "capitalPlace");
  if (capitals.length === 1) return capitals[0];
  const regionalSeats = exact.filter(place=>place.feature_code === "PPLA");
  if (regionalSeats.length === 1 && exact.some(place=>/^PPLA[2-5]$/.test(place.feature_code) &&
      place.country_code === regionalSeats[0].country_code)) return regionalSeats[0];
  const established = exact.filter(isEstablishedPlace);
  if (established.length === 1 && ["capitalPlace","cityPlace"].includes(established[0].placeType)) {
    return established[0];
  }
  if (places.length === 1 && exact.length === 1 && exact[0].placeType !== "regionPlace") return exact[0];
  return null;
}

function newRequest() {
  request?.abort();
  request = new AbortController();
  return request;
}

async function fetchData(base, parameters, signal) {
  const url = new URL(base);
  url.search = new URLSearchParams(parameters);
  const response = await fetch(url,{signal:AbortSignal.any([signal,AbortSignal.timeout(10000)])});
  if (!response.ok) throw new Error("Weather service returned "+response.status);
  return response.json();
}

function geonamesType(place) {
  const code = place.feature_code ?? "";
  if (code === "PPLC") return "capitalPlace";
  if (/^PPL(?:H|CH|Q|W)$/.test(code)) return null;
  if (code === "PPLX") return "districtPlace";
  if (/^PPLA/.test(code)) return "cityPlace";
  if (/^PPL/.test(code)) return "localPlace";
  if (/^(ADM[1-5]|PCL)/.test(code)) return "regionPlace";
  return null;
}

async function geonamesPlaces(query, locale, signal, countryCode) {
  const parameters = {name:query,count:50,language:locale,format:"json"};
  if (countryCode) parameters.countryCode = countryCode;
  const data = await fetchData("https://geocoding-api.open-meteo.com/v1/search",
    parameters,signal);
  return (data.results ?? []).map(place=>({...place,placeType:geonamesType(place)}))
    .filter(place=>place.placeType && place.name && Number.isFinite(place.latitude) && Number.isFinite(place.longitude));
}

async function lookupEnglishNames(place, signal) {
  const localized = await fetchData("https://geocoding-api.open-meteo.com/v1/get",
    {id:place.id,language:"en",format:"json"},signal);
  if (localized.id !== place.id || !localized.name || comparableName(localized.name) === comparableName(place.name)) return [];
  place.en = localized.name;
  const names = await geonamesPlaces(localized.name,"en",signal);
  return names.filter(candidate=>candidate.country_code && candidate.id !== place.id && samePlaceName(candidate,place));
}

async function photonPlaces(query, locale, signal) {
  const parameters = {q:query,limit:20};
  if (locale === "en") parameters.lang = "en";
  const data = await fetchData("https://photon.komoot.io/api/",parameters,signal);
  return (data.features ?? []).flatMap(feature=>{
    const properties = feature.properties;
    const [longitude,latitude] = feature.geometry?.coordinates ?? [];
    if (!properties?.name || !Number.isFinite(latitude) || !Number.isFinite(longitude)) return [];
    const {name,country,countrycode,state,county,city,osm_key,osm_value,type} = properties;
    const settlement = {city:"cityPlace",town:"townPlace",village:"villagePlace",hamlet:"villagePlace",
      suburb:"districtPlace",quarter:"districtPlace",neighbourhood:"districtPlace"};
    const region = ["country","state","county"].includes(type);
    if (!region && osm_key !== "place") return [];
    if (["house","street","other"].includes(type)) return [];
    const placeType = region ? "regionPlace" : settlement[osm_value] ?? "localPlace";
    return [{name,country,country_code:countrycode,admin1:state,admin2:county,admin3:city,placeType,latitude,longitude}];
  });
}

function rankedPlaces(places, query) {
  const key = comparableName(query);
  const priority = {capitalPlace:5,cityPlace:4,regionPlace:4,townPlace:3,villagePlace:2,localPlace:1,districtPlace:1};
  const score = place => comparableName(place.name) === key
    ? priority[place.placeType] * 2 + Number((place.population ?? 0) > 0)
    : 0;
  const unique = [];
  for (const place of places.sort((a,b)=>score(b)-score(a))) {
    if (unique.some(other=>(place.id && place.id === other.id) ||
      (other.placeType === place.placeType && other.country_code === place.country_code &&
      samePlaceName(other,place) &&
      ((Math.abs(other.latitude-place.latitude) < 0.02 && Math.abs(other.longitude-place.longitude) < 0.02) ||
        (place.placeType === "cityPlace" && place.admin2 && place.admin2 === other.admin2 &&
          place.admin1 === other.admin1 && Math.abs(other.latitude-place.latitude) < 0.05 &&
          Math.abs(other.longitude-place.longitude) < 0.05))))) continue;
    unique.push(place);
  }
  return unique;
}

async function searchCities(query) {
  const pending = newRequest();
  resetMatches();
  query = query.normalize("NFKC").trim().replace(/\s+/g," ");
  if (!query) { setFeedback("enterCity"); return; }
  const coordinates = query.replaceAll("−","-").match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*,\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))$/);
  if (coordinates) {
    const [,lat,lon] = coordinates;
    const latitude = Number(lat);
    const longitude = Number(lon);
    if (Math.abs(latitude) > 90 || Math.abs(longitude) > 180) { setFeedback("coordinateBounds"); return; }
    return loadWeather({name:lat+", "+lon,latitude,longitude});
  }
  selectedCountry = findCountry(query);
  if (selectedCountry) {
    matches = countryData[selectedCountry].slice(1).map(([id,name,zh,latitude,longitude,capital])=>({
      id,name,zh,latitude,longitude,country_code:selectedCountry,placeType:capital ? "capitalPlace" : "cityPlace"
    }));
    renderMatches();
    setFeedback(matches.length ? "countryCities" : "countryNoCities");
    return;
  }
  setFeedback("citySearching");
  const {name,regions} = locationQuery(query);
  const qualified = regions.length > 0;
  const locale = /\p{Script=Han}/u.test(name) ? "zh"
    : qualified || /^[\p{Script=Latin}\p{Mark}\s.'’\-]+$/u.test(name) ? "en" : language;
  const key = comparableName(name);
  const appropriate = place=>matchesRegion(place,regions);
  const exact = place=>comparableName(place.name) === key;
  const strong = place=>exact(place) && (place.placeType !== "localPlace" || place.population > 0);
  const queries = qualified ? [query,name] : [name];
  if (/^\p{Script=Han}{2,}市$/u.test(name)) {
    queries.push(key);
  } else if (/^\p{Script=Han}{2,6}$/u.test(name) && !/[市区县旗镇乡村]$/u.test(name)) {
    queries.push(name+"市");
  }
  const primary = await Promise.all([...new Set(queries)].map(term=>
    geonamesPlaces(term,locale,pending.signal).catch(()=>null)));
  if (request !== pending) return;
  const primaryPlaces = primary.flatMap(result=>result ?? []).filter(appropriate);
  const countryFilter = regions.map(region=>findCountry(region,true)).find(Boolean);
  if (countryFilter && !primaryPlaces.some(exact)) {
    const scoped = await Promise.all([...new Set(queries)].filter(term=>term !== query).map(term=>
      geonamesPlaces(term,locale,pending.signal,countryFilter).catch(()=>[])));
    if (request !== pending) return;
    primaryPlaces.push(...scoped.flat().filter(appropriate));
  }
  const fallbackQuery = qualified ? [...regions,name].join(" ") : query;
  const fallback = primaryPlaces.some(strong) ? []
    : await photonPlaces(fallbackQuery,locale,pending.signal).catch(()=>null);
  if (request !== pending) return;
  matches = rankedPlaces([...primaryPlaces,...(fallback ?? []).filter(appropriate)],name);
  if (qualified && matches.some(exact)) matches = matches.filter(exact);
  const preferred = preferredMatch(matches,exact);
  if (preferred) {
    if (!qualified && locale !== "en" && preferred.id && preferred.country_code !== "CN" &&
        ["capitalPlace","cityPlace","townPlace"].includes(preferred.placeType)) {
      const alternatives = await lookupEnglishNames(preferred,pending.signal).catch(()=>[]);
      if (request !== pending) return;
      matches = rankedPlaces([...matches,...alternatives],name);
    }
    return loadWeather(preferred);
  }
  renderMatches();
  setFeedback(matches.length ? "pickCity" : primary.some(Boolean) && fallback ? "noMatches" : "searchFailed");
}

async function loadWeather(city) {
  const pending = newRequest();
  if (matches.includes(city)) {
    selectedMatch = city;
    if (!matches.includes(reading.city)) renderMatches();
  } else {
    resetMatches();
  }
  setFeedback("loadingWeather");
  const fields = metrics.map(metric=>metric.field).join(",");
  try {
    const data = await fetchData("https://api.open-meteo.com/v1/forecast",{
      latitude:city.latitude,longitude:city.longitude,
      current:fields+",is_day,wind_speed_10m",hourly:fields,
      daily:"temperature_2m_min,temperature_2m_max,sunshine_duration",timezone:"auto",forecast_days:1,wind_speed_unit:"ms"
    },pending.signal);
    if (request !== pending) return;
    if (!data.current || !metrics.some(metric=>Number.isFinite(data.current[metric.field]))) {
      throw new Error("No current weather readings");
    }
    const hours = [];
    for (const [index,time] of (data.hourly?.time ?? []).entries()) {
      if (!/T\d[02468]:00$/.test(time)) continue;
      const hour = {time:time.split("T")[1]};
      for (const metric of metrics) hour[metric.key] = data.hourly[metric.field]?.[index];
      hours.push(hour);
    }
    const previous = reading;
    reading = {kind:"live",city,time:data.current.time,timezone:data.timezone,isDay:data.current.is_day === 1,hours};
    for (const metric of metrics) reading[metric.key] = data.current[metric.field];
    reading.wind = data.current.wind_speed_10m;
    reading.sunshineSeconds = data.daily?.sunshine_duration?.[dailyIndex(data,reading.time)];
    reading.temperatureRange = dailyTemperatureRange(data,reading.time);
    activeHour = null;
    byId("more-places").open = false;
    byId("model-comparison").open = false;
    setFeedback(selectedCountry ? "countryCities" : "");
    renderReading(previous);
    renderMatches();
    compareWeather(city,reading,pending);
  } catch {
    if (request === pending && !pending.signal.aborted) {
      selectedMatch = matches.includes(reading.city) ? reading.city : null;
      renderMatches();
      setFeedback("weatherFailed");
    }
  }
}

function dailyIndex(data, time) {
  return data.daily?.time?.indexOf(time?.slice(0,10)) ?? -1;
}

function dailyTemperatureRange(data, time) {
  const index = dailyIndex(data,time);
  const range = [data.daily?.temperature_2m_min?.[index],data.daily?.temperature_2m_max?.[index]];
  return range.every(Number.isFinite) ? range : null;
}

async function compareWeather(city, readingToCheck, pending) {
  const inChina = city.country_code?.toUpperCase() === "CN" ||
    (!city.country_code && ["Asia/Shanghai","Asia/Urumqi"].includes(readingToCheck.timezone));
  const model = inChina ? "CMA GRAPES" : "NOAA GFS";
  let comparison = null;
  try {
    const data = await fetchData("https://api.open-meteo.com/v1/forecast",{
      latitude:city.latitude,longitude:city.longitude,timezone:"auto",forecast_days:1,
      models:inChina ? "cma_grapes_global" : "gfs_seamless",
      current:"temperature_2m,relative_humidity_2m",daily:"temperature_2m_min,temperature_2m_max"
    },pending.signal);
    const current = data.current?.time === readingToCheck.time ? data.current : {};
    comparison = {model,temperature:current.temperature_2m,humidity:current.relative_humidity_2m,
      temperatureRange:dailyTemperatureRange(data,readingToCheck.time)};
  } catch {
    // The main forecast remains available if the comparison fails.
  }
  if (reading !== readingToCheck) return;
  reading.comparison = comparison;
  renderModelComparison();
}

const searchForm = byId("search");
const homeHero = byId("home-hero");
const homeRefreshInterval = 15 * 60 * 1000;
const skyConditions = [
  ["clear","skyClear",[0]],
  ["partly","skyPartly",[1,2]],
  ["cloudy","skyCloudy",[3]],
  ["fog","skyFog",[45,48]],
  ["rain","skyRain",[51,53,55,56,57,61,63,65,66,67,80,81,82]],
  ["snow","skySnow",[71,73,75,77,85,86]],
  ["storm","skyStorm",[95,96,99]]
];
let homeWeather = null;
let homeWeatherPending = false;
let homeWeatherChecked = 0;

function renderThemeControl() {
  const isLight = document.documentElement.dataset.theme === "light";
  byId("theme-label").textContent = t(isLight ? "themeDark" : "themeLight");
  byId("theme-icon").textContent = isLight ? "☾" : "☼";
  byId("theme-toggle").setAttribute("aria-label",t(isLight ? "useDarkTheme" : "useLightTheme"));
  document.querySelector('meta[name="theme-color"]').content = isLight ? "#f2f7fa" : "#101a20";
}

function renderHomeWeather() {
  if (!homeWeather) return;
  const {temperature_2m:temperature,weather_code:code,is_day:isDay,time} = homeWeather;
  const [palette,label] = skyConditions.find(([, ,codes])=>codes.includes(code)) ?? ["neutral",null];
  homeHero.dataset.weather = palette;
  homeHero.dataset.daylight = isDay === 0 ? "night" : isDay === 1 ? "day" : "";
  byId("home-weather-summary").textContent = [
    placeName(cities.guangzhou),
    label ? t(label) : "",
    Number.isFinite(temperature) ? valueText(temperature,metrics[0])+" °C" : ""
  ].filter(Boolean).join(" · ");
  const localTime = typeof time === "string" ? time.split("T")[1] : "";
  byId("home-weather-time").textContent = localTime ? t("modelTime")+" · "+localTime : "";
  byId("home-weather").hidden = false;
}

async function refreshHomeWeather() {
  if (document.hidden || homeWeatherPending) return;
  homeWeatherPending = true;
  homeWeatherChecked = Date.now();
  const {latitude,longitude} = cities.guangzhou;
  try {
    const data = await fetchData("https://api.open-meteo.com/v1/forecast",{
      latitude,longitude,current:"temperature_2m,weather_code,is_day",timezone:"auto",forecast_days:1
    },new AbortController().signal);
    const current = data.current;
    if (!current || (!Number.isFinite(current.temperature_2m) && !Number.isFinite(current.weather_code))) return;
    homeWeather = current;
    renderHomeWeather();
  } catch {
    // Keep the last successful homepage reading when an update fails.
  } finally {
    homeWeatherPending = false;
  }
}

function renderLanguage() {
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  const pageTitle = searchForm ? "exploreTitle" : document.body.dataset.pageTitle;
  document.title = pageTitle ? t(pageTitle)+" · ATMOS" :
    language === "zh" ? "ATMOS · 天气与情绪" : "ATMOS · Weather & Mood";
  for (const node of document.querySelectorAll("[data-i]")) node.textContent = t(node.dataset.i);
  for (const node of document.querySelectorAll("[data-placeholder]")) node.placeholder = t(node.dataset.placeholder);
  for (const node of document.querySelectorAll("[data-aria]")) node.setAttribute("aria-label",t(node.dataset.aria));
  for (const node of document.querySelectorAll("[data-lang]")) node.setAttribute("aria-pressed",String(node.dataset.lang === language));
  for (const node of document.querySelectorAll("[data-city]")) node.textContent = placeName(cities[node.dataset.city]);
  renderThemeControl();
  if (homeHero) renderHomeWeather();
  if (searchForm) {
    setFeedback(message);
    renderMatches();
    renderReading();
  } else if (byId("band-tables")) {
    renderBandTables();
  }
}

function redirectMovedSection() {
  const hash = window.location.hash;
  if (hash === "#metric-bands") window.location.replace("./bands.html"+hash);
  if (hash === "#science-methods" || hash === "#method") window.location.replace("./science.html"+hash);
}

function setupScrollReveals() {
  if (!("IntersectionObserver" in window)) return;
  const inset = 56;
  const anchor = document.querySelector(":target");
  const triggerLine = document.documentElement.clientHeight - inset;
  const sections = [...document.querySelectorAll("[data-scroll-reveal]")].filter(section =>
    !section.contains(anchor) && section.getBoundingClientRect().top >= triggerLine
  );
  const observer = new IntersectionObserver(entries => {
    const anchor = document.querySelector(":target");
    for (const {target,isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.remove("scroll-reveal-pending");
      if (!target.contains(anchor) && !target.contains(document.activeElement)) {
        target.classList.add("scroll-reveal-entered");
      }
      observer.unobserve(target);
    }
  },{rootMargin:`0px 0px -${inset}px 0px`});
  for (const section of sections) {
    section.classList.add("scroll-reveal-pending");
    observer.observe(section);
  }
}

if (byId("weather-and-mood")) {
  redirectMovedSection();
  window.addEventListener("hashchange",redirectMovedSection);
}

byId("theme-toggle").addEventListener("click",()=>{
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try { localStorage.setItem("atmos-theme",next); } catch {}
  renderThemeControl();
});

for (const button of document.querySelectorAll("[data-lang]")) button.addEventListener("click",()=>{
  language = button.dataset.lang;
  try { localStorage.setItem("atmos-language",language); } catch {}
  renderLanguage();
});
renderLanguage();
setupScrollReveals();
if (homeHero) {
  refreshHomeWeather();
  window.setInterval(refreshHomeWeather,homeRefreshInterval);
  document.addEventListener("visibilitychange",()=>{
    if (Date.now() - homeWeatherChecked >= homeRefreshInterval) refreshHomeWeather();
  });
}
if (searchForm) {
  for (const button of document.querySelectorAll("[data-city]")) button.addEventListener("click",()=>{
    byId("city-query").value = "";
    loadWeather(cities[button.dataset.city]);
  });
  for (const button of document.querySelectorAll("[data-metric]")) button.addEventListener("click",()=>{
    activeMetric = button.dataset.metric;
    renderChart();
  });
  searchForm.addEventListener("submit",event=>{
    event.preventDefault();
    searchCities(byId("city-query").value.trim());
  });
  const dialog = byId("manual");
  byId("manual-open").addEventListener("click",()=>dialog.showModal());
  byId("manual-close").addEventListener("click",()=>dialog.close());
  byId("manual-form").addEventListener("submit",event=>{
    event.preventDefault();
    request?.abort();
    request = null;
    const data = new FormData(event.currentTarget);
    const name = data.get("place").trim();
    const previous = reading;
    reading = {kind:"manual",city:name ? {name} : null,isDay:data.get("daytime") === "day"};
    for (const metric of metrics) reading[metric.key] = Number(data.get(metric.key));
    const wind = data.get("wind");
    if (wind !== null && wind !== "") reading.wind = Number(wind);
    resetMatches();
    setFeedback("");
    dialog.close();
    renderReading(previous);
    byId("weather-content").scrollIntoView({block:"nearest"});
  });
  loadWeather(cities.guangzhou);
}

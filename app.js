/* =========================================================================
   宜居选址 · 单文件原型（无后端）
   模块顺序：演示数据 → 需求解析与评分 → 数据校验/CSV → 地图选址
             → 高德补全 → 导入与采集
   数据流：上传网页 / 粘贴文字 → 解析成 rows（小区、租金、户型、面积、地址…）
           → validateData 规范化 → 高德补全（只填空缺）→ 评分/导出 CSV
   隐私：全部在本机浏览器处理；高德 Key 只存 localStorage，不上传。
   ========================================================================= */
const OFFLINE_DEMO={
  "meta": {
    "target": "华东师范大学闵行校区正门（东川路500号）",
    "mode": "到校通勤模拟数据，非地图查询",
    "source": "校园选址算法演示，房源、片区分组、租金及通勤均为模拟",
    "collected_at": "2026-11-06",
    "synthetic": true
  },
  "rows": [
    {
      "id": "H001",
      "name": "课堂样本 H001",
      "district": "模拟分组A",
      "room": "一居室",
      "rent": 3250,
      "fees": null,
      "commute": null,
      "station": null,
      "area": 33,
      "elevator": true,
      "south": false,
      "amenities": [
        "医疗",
        "超市"
      ]
    },
    {
      "id": "H002",
      "name": "课堂样本 H002",
      "district": "模拟分组B",
      "room": "合租单间",
      "rent": 2100,
      "fees": 150,
      "commute": 25,
      "station": 350,
      "area": 35,
      "elevator": true,
      "south": true,
      "amenities": [
        "超市",
        "医疗",
        "公园"
      ]
    },
    {
      "id": "H003",
      "name": "课堂样本 H003",
      "district": "模拟分组C",
      "room": "两居室",
      "rent": 1950,
      "fees": 200,
      "commute": 62,
      "station": 1700,
      "area": 18,
      "elevator": true,
      "south": false,
      "amenities": [
        "公园",
        "医疗",
        "超市"
      ]
    },
    {
      "id": "H004",
      "name": "课堂样本 H004",
      "district": "模拟分组D",
      "room": "一居室",
      "rent": 1800,
      "fees": 100,
      "commute": 41,
      "station": 1400,
      "area": 52,
      "elevator": true,
      "south": true,
      "amenities": [
        "超市",
        "医疗"
      ]
    },
    {
      "id": "H005",
      "name": "课堂样本 H005",
      "district": "模拟分组A",
      "room": "合租单间",
      "rent": 1750,
      "fees": 200,
      "commute": 43,
      "station": 1450,
      "area": 31,
      "elevator": true,
      "south": true,
      "amenities": [
        "超市"
      ]
    },
    {
      "id": "H006",
      "name": "课堂样本 H006",
      "district": "模拟分组B",
      "room": "两居室",
      "rent": 1300,
      "fees": 150,
      "commute": 63,
      "station": 250,
      "area": 60,
      "elevator": true,
      "south": true,
      "amenities": [
        "超市",
        "医疗"
      ]
    },
    {
      "id": "H007",
      "name": "课堂样本 H007",
      "district": "模拟分组C",
      "room": "一居室",
      "rent": 2100,
      "fees": 100,
      "commute": 52,
      "station": 150,
      "area": 43,
      "elevator": true,
      "south": true,
      "amenities": [
        "超市",
        "公园",
        "医疗"
      ]
    },
    {
      "id": "H008",
      "name": "课堂样本 H008",
      "district": "模拟分组D",
      "room": "合租单间",
      "rent": 3100,
      "fees": 150,
      "commute": 31,
      "station": 1050,
      "area": 18,
      "elevator": true,
      "south": false,
      "amenities": [
        "公园",
        "医疗"
      ]
    },
    {
      "id": "H009",
      "name": "课堂样本 H009",
      "district": "模拟分组A",
      "room": "两居室",
      "rent": 3000,
      "fees": 150,
      "commute": 40,
      "station": 1000,
      "area": 52,
      "elevator": true,
      "south": false,
      "amenities": [
        "超市",
        "公园"
      ]
    },
    {
      "id": "H010",
      "name": "课堂样本 H010",
      "district": "模拟分组B",
      "room": "一居室",
      "rent": 2800,
      "fees": 200,
      "commute": 34,
      "station": 1000,
      "area": 73,
      "elevator": true,
      "south": true,
      "amenities": [
        "医疗",
        "公园",
        "超市"
      ]
    },
    {
      "id": "H011",
      "name": "课堂样本 H011",
      "district": "模拟分组C",
      "room": "合租单间",
      "rent": 2850,
      "fees": 150,
      "commute": 42,
      "station": 1750,
      "area": 41,
      "elevator": true,
      "south": false,
      "amenities": [
        "医疗"
      ]
    },
    {
      "id": "H012",
      "name": "课堂样本 H012",
      "district": "模拟分组D",
      "room": "两居室",
      "rent": 1400,
      "fees": 100,
      "commute": 59,
      "station": 1250,
      "area": 36,
      "elevator": true,
      "south": false,
      "amenities": [
        "公园",
        "医疗",
        "超市"
      ]
    },
    {
      "id": "H013",
      "name": "课堂样本 H013",
      "district": "模拟分组A",
      "room": "一居室",
      "rent": 3250,
      "fees": 150,
      "commute": 44,
      "station": 550,
      "area": 33,
      "elevator": true,
      "south": false,
      "amenities": [
        "公园",
        "医疗"
      ]
    },
    {
      "id": "H014",
      "name": "课堂样本 H014",
      "district": "模拟分组B",
      "room": "合租单间",
      "rent": 2500,
      "fees": 100,
      "commute": 38,
      "station": 1750,
      "area": 59,
      "elevator": false,
      "south": true,
      "amenities": [
        "超市",
        "医疗"
      ]
    },
    {
      "id": "H015",
      "name": "课堂样本 H015",
      "district": "模拟分组C",
      "room": "两居室",
      "rent": 1900,
      "fees": 200,
      "commute": 32,
      "station": 100,
      "area": 64,
      "elevator": false,
      "south": true,
      "amenities": [
        "公园",
        "医疗",
        "超市"
      ]
    },
    {
      "id": "H016",
      "name": "课堂样本 H016",
      "district": "模拟分组D",
      "room": "一居室",
      "rent": 1550,
      "fees": 100,
      "commute": 59,
      "station": 150,
      "area": 23,
      "elevator": true,
      "south": false,
      "amenities": [
        "公园",
        "医疗"
      ]
    },
    {
      "id": "H017",
      "name": "课堂样本 H017",
      "district": "模拟分组A",
      "room": "合租单间",
      "rent": 2100,
      "fees": 100,
      "commute": 61,
      "station": 1200,
      "area": 67,
      "elevator": true,
      "south": false,
      "amenities": [
        "医疗",
        "超市"
      ]
    },
    {
      "id": "H018",
      "name": "课堂样本 H018",
      "district": "模拟分组B",
      "room": "两居室",
      "rent": 2500,
      "fees": null,
      "commute": 53,
      "station": 500,
      "area": 49,
      "elevator": true,
      "south": false,
      "amenities": [
        "医疗",
        "超市"
      ]
    },
    {
      "id": "H019",
      "name": "课堂样本 H019",
      "district": "模拟分组C",
      "room": "一居室",
      "rent": 1750,
      "fees": 150,
      "commute": 47,
      "station": 600,
      "area": 65,
      "elevator": false,
      "south": false,
      "amenities": [
        "医疗",
        "公园",
        "超市"
      ]
    },
    {
      "id": "H020",
      "name": "课堂样本 H020",
      "district": "模拟分组D",
      "room": "合租单间",
      "rent": 2700,
      "fees": 100,
      "commute": 66,
      "station": null,
      "area": 26,
      "elevator": true,
      "south": false,
      "amenities": [
        "医疗",
        "公园"
      ]
    },
    {
      "id": "H021",
      "name": "课堂样本 H021",
      "district": "模拟分组A",
      "room": "两居室",
      "rent": 2200,
      "fees": 150,
      "commute": 64,
      "station": 450,
      "area": 71,
      "elevator": true,
      "south": true,
      "amenities": [
        "超市"
      ]
    },
    {
      "id": "H022",
      "name": "课堂样本 H022",
      "district": "模拟分组B",
      "room": "一居室",
      "rent": 1800,
      "fees": 100,
      "commute": 49,
      "station": 1250,
      "area": 58,
      "elevator": false,
      "south": true,
      "amenities": [
        "公园",
        "超市",
        "医疗"
      ]
    },
    {
      "id": "H023",
      "name": "课堂样本 H023",
      "district": "模拟分组C",
      "room": "合租单间",
      "rent": 1400,
      "fees": 100,
      "commute": 36,
      "station": 800,
      "area": 46,
      "elevator": false,
      "south": true,
      "amenities": [
        "超市",
        "公园"
      ]
    },
    {
      "id": "H024",
      "name": "课堂样本 H024",
      "district": "模拟分组D",
      "room": "两居室",
      "rent": 1350,
      "fees": 200,
      "commute": null,
      "station": 1500,
      "area": 24,
      "elevator": false,
      "south": true,
      "amenities": [
        "公园"
      ]
    },
    {
      "id": "H025",
      "name": "课堂样本 H025",
      "district": "模拟分组A",
      "room": "一居室",
      "rent": 3300,
      "fees": 200,
      "commute": 33,
      "station": 850,
      "area": 28,
      "elevator": true,
      "south": true,
      "amenities": [
        "医疗",
        "公园"
      ]
    },
    {
      "id": "H026",
      "name": "课堂样本 H026",
      "district": "模拟分组B",
      "room": "合租单间",
      "rent": 2550,
      "fees": 200,
      "commute": 62,
      "station": 850,
      "area": 47,
      "elevator": true,
      "south": true,
      "amenities": [
        "公园",
        "超市"
      ]
    },
    {
      "id": "H027",
      "name": "课堂样本 H027",
      "district": "模拟分组C",
      "room": "两居室",
      "rent": 2450,
      "fees": 150,
      "commute": 41,
      "station": 550,
      "area": 58,
      "elevator": true,
      "south": true,
      "amenities": [
        "公园",
        "医疗",
        "超市"
      ]
    },
    {
      "id": "H028",
      "name": "课堂样本 H028",
      "district": "模拟分组D",
      "room": "一居室",
      "rent": 3050,
      "fees": 200,
      "commute": 35,
      "station": 1650,
      "area": 47,
      "elevator": true,
      "south": true,
      "amenities": [
        "医疗",
        "超市",
        "公园"
      ]
    },
    {
      "id": "H029",
      "name": "课堂样本 H029",
      "district": "模拟分组A",
      "room": "合租单间",
      "rent": 2650,
      "fees": 200,
      "commute": 19,
      "station": 1350,
      "area": 37,
      "elevator": false,
      "south": false,
      "amenities": [
        "公园"
      ]
    },
    {
      "id": "H030",
      "name": "课堂样本 H030",
      "district": "模拟分组B",
      "room": "两居室",
      "rent": 3050,
      "fees": 100,
      "commute": 44,
      "station": 1300,
      "area": 24,
      "elevator": true,
      "south": true,
      "amenities": [
        "公园",
        "医疗",
        "超市"
      ]
    },
    {
      "id": "H031",
      "name": "课堂样本 H031",
      "district": "模拟分组C",
      "room": "一居室",
      "rent": 2850,
      "fees": 100,
      "commute": 40,
      "station": 1700,
      "area": 55,
      "elevator": true,
      "south": false,
      "amenities": [
        "公园"
      ]
    },
    {
      "id": "H032",
      "name": "课堂样本 H032",
      "district": "模拟分组D",
      "room": "合租单间",
      "rent": 2350,
      "fees": 200,
      "commute": 39,
      "station": 750,
      "area": 51,
      "elevator": true,
      "south": true,
      "amenities": [
        "公园",
        "超市"
      ]
    },
    {
      "id": "H033",
      "name": "课堂样本 H033",
      "district": "模拟分组A",
      "room": "两居室",
      "rent": 2500,
      "fees": 200,
      "commute": 66,
      "station": 950,
      "area": 24,
      "elevator": true,
      "south": true,
      "amenities": [
        "医疗",
        "公园",
        "超市"
      ]
    },
    {
      "id": "H034",
      "name": "课堂样本 H034",
      "district": "模拟分组B",
      "room": "一居室",
      "rent": 2450,
      "fees": 100,
      "commute": 29,
      "station": 600,
      "area": 23,
      "elevator": true,
      "south": false,
      "amenities": [
        "医疗",
        "公园",
        "超市"
      ]
    },
    {
      "id": "H035",
      "name": "课堂样本 H035",
      "district": "模拟分组C",
      "room": "合租单间",
      "rent": 2100,
      "fees": null,
      "commute": 47,
      "station": 1400,
      "area": 68,
      "elevator": true,
      "south": false,
      "amenities": [
        "超市",
        "医疗"
      ]
    },
    {
      "id": "H036",
      "name": "课堂样本 H036",
      "district": "模拟分组D",
      "room": "两居室",
      "rent": 3300,
      "fees": 100,
      "commute": 49,
      "station": 1600,
      "area": 31,
      "elevator": true,
      "south": false,
      "amenities": [
        "公园",
        "医疗",
        "超市"
      ]
    },
    {
      "id": "H037",
      "name": "课堂样本 H037",
      "district": "模拟分组A",
      "room": "一居室",
      "rent": 1900,
      "fees": 150,
      "commute": 64,
      "station": 1000,
      "area": 53,
      "elevator": false,
      "south": true,
      "amenities": [
        "超市"
      ]
    },
    {
      "id": "H038",
      "name": "课堂样本 H038",
      "district": "模拟分组B",
      "room": "合租单间",
      "rent": 2250,
      "fees": 150,
      "commute": 58,
      "station": 150,
      "area": 66,
      "elevator": false,
      "south": true,
      "amenities": [
        "公园"
      ]
    },
    {
      "id": "H039",
      "name": "课堂样本 H039",
      "district": "模拟分组C",
      "room": "两居室",
      "rent": 2050,
      "fees": 150,
      "commute": 50,
      "station": null,
      "area": 72,
      "elevator": false,
      "south": false,
      "amenities": [
        "超市",
        "医疗"
      ]
    },
    {
      "id": "H040",
      "name": "课堂样本 H040",
      "district": "模拟分组D",
      "room": "一居室",
      "rent": 2700,
      "fees": 150,
      "commute": 36,
      "station": 350,
      "area": 25,
      "elevator": true,
      "south": true,
      "amenities": [
        "公园",
        "超市"
      ]
    },
    {
      "id": "H041",
      "name": "课堂样本 H041",
      "district": "模拟分组A",
      "room": "合租单间",
      "rent": 1400,
      "fees": 100,
      "commute": 29,
      "station": 1050,
      "area": 42,
      "elevator": true,
      "south": true,
      "amenities": [
        "医疗",
        "超市",
        "公园"
      ]
    },
    {
      "id": "H042",
      "name": "课堂样本 H042",
      "district": "模拟分组B",
      "room": "两居室",
      "rent": 1450,
      "fees": 200,
      "commute": 51,
      "station": 1250,
      "area": 62,
      "elevator": false,
      "south": true,
      "amenities": [
        "超市"
      ]
    },
    {
      "id": "H043",
      "name": "课堂样本 H043",
      "district": "模拟分组C",
      "room": "一居室",
      "rent": 3300,
      "fees": 100,
      "commute": 39,
      "station": 1200,
      "area": 44,
      "elevator": true,
      "south": true,
      "amenities": [
        "超市"
      ]
    },
    {
      "id": "H044",
      "name": "课堂样本 H044",
      "district": "模拟分组D",
      "room": "合租单间",
      "rent": 2500,
      "fees": 200,
      "commute": 60,
      "station": 1500,
      "area": 23,
      "elevator": true,
      "south": true,
      "amenities": [
        "超市"
      ]
    },
    {
      "id": "H045",
      "name": "课堂样本 H045",
      "district": "模拟分组A",
      "room": "两居室",
      "rent": 2900,
      "fees": 150,
      "commute": 51,
      "station": 1200,
      "area": 18,
      "elevator": true,
      "south": false,
      "amenities": [
        "公园",
        "医疗"
      ]
    },
    {
      "id": "H046",
      "name": "课堂样本 H046",
      "district": "模拟分组B",
      "room": "一居室",
      "rent": 1500,
      "fees": 150,
      "commute": 40,
      "station": 1500,
      "area": 44,
      "elevator": true,
      "south": true,
      "amenities": [
        "医疗"
      ]
    },
    {
      "id": "H047",
      "name": "课堂样本 H047",
      "district": "模拟分组C",
      "room": "合租单间",
      "rent": 2750,
      "fees": 150,
      "commute": null,
      "station": 500,
      "area": 27,
      "elevator": true,
      "south": false,
      "amenities": [
        "超市"
      ]
    },
    {
      "id": "H048",
      "name": "课堂样本 H048",
      "district": "模拟分组D",
      "room": "两居室",
      "rent": 2500,
      "fees": 200,
      "commute": 62,
      "station": 350,
      "area": 59,
      "elevator": true,
      "south": false,
      "amenities": [
        "公园"
      ]
    },
    {
      "id": "H049",
      "name": "课堂样本 H049",
      "district": "模拟分组A",
      "room": "一居室",
      "rent": 1400,
      "fees": 150,
      "commute": 25,
      "station": 1300,
      "area": 58,
      "elevator": false,
      "south": true,
      "amenities": [
        "医疗"
      ]
    },
    {
      "id": "H050",
      "name": "课堂样本 H050",
      "district": "模拟分组B",
      "room": "合租单间",
      "rent": 2000,
      "fees": 100,
      "commute": 23,
      "station": 650,
      "area": 62,
      "elevator": true,
      "south": false,
      "amenities": [
        "公园"
      ]
    },
    {
      "id": "H051",
      "name": "课堂样本 H051",
      "district": "模拟分组C",
      "room": "两居室",
      "rent": 2900,
      "fees": 100,
      "commute": 24,
      "station": 450,
      "area": 34,
      "elevator": false,
      "south": false,
      "amenities": [
        "公园",
        "医疗",
        "超市"
      ]
    },
    {
      "id": "H052",
      "name": "课堂样本 H052",
      "district": "模拟分组D",
      "room": "一居室",
      "rent": 2250,
      "fees": null,
      "commute": 35,
      "station": 1550,
      "area": 65,
      "elevator": true,
      "south": true,
      "amenities": [
        "医疗",
        "超市"
      ]
    },
    {
      "id": "H053",
      "name": "课堂样本 H053",
      "district": "模拟分组A",
      "room": "合租单间",
      "rent": 1450,
      "fees": 150,
      "commute": 42,
      "station": 850,
      "area": 75,
      "elevator": false,
      "south": false,
      "amenities": [
        "医疗"
      ]
    },
    {
      "id": "H054",
      "name": "课堂样本 H054",
      "district": "模拟分组B",
      "room": "两居室",
      "rent": 1450,
      "fees": 150,
      "commute": 62,
      "station": 1300,
      "area": 73,
      "elevator": true,
      "south": false,
      "amenities": [
        "公园",
        "超市",
        "医疗"
      ]
    },
    {
      "id": "H055",
      "name": "课堂样本 H055",
      "district": "模拟分组C",
      "room": "一居室",
      "rent": 2350,
      "fees": 150,
      "commute": 35,
      "station": 1200,
      "area": 55,
      "elevator": true,
      "south": true,
      "amenities": [
        "公园",
        "超市"
      ]
    },
    {
      "id": "H056",
      "name": "课堂样本 H056",
      "district": "模拟分组D",
      "room": "合租单间",
      "rent": 3000,
      "fees": 100,
      "commute": 24,
      "station": 400,
      "area": 24,
      "elevator": true,
      "south": true,
      "amenities": [
        "医疗",
        "超市",
        "公园"
      ]
    },
    {
      "id": "H057",
      "name": "课堂样本 H057",
      "district": "模拟分组A",
      "room": "两居室",
      "rent": 3150,
      "fees": 100,
      "commute": 65,
      "station": 550,
      "area": 52,
      "elevator": true,
      "south": true,
      "amenities": [
        "医疗",
        "超市"
      ]
    },
    {
      "id": "H058",
      "name": "课堂样本 H058",
      "district": "模拟分组B",
      "room": "一居室",
      "rent": 2300,
      "fees": 100,
      "commute": 49,
      "station": null,
      "area": 75,
      "elevator": false,
      "south": true,
      "amenities": [
        "医疗",
        "公园",
        "超市"
      ]
    },
    {
      "id": "H059",
      "name": "课堂样本 H059",
      "district": "模拟分组C",
      "room": "合租单间",
      "rent": 3350,
      "fees": 200,
      "commute": 23,
      "station": 700,
      "area": 53,
      "elevator": false,
      "south": true,
      "amenities": [
        "公园",
        "超市",
        "医疗"
      ]
    },
    {
      "id": "H060",
      "name": "课堂样本 H060",
      "district": "模拟分组D",
      "room": "两居室",
      "rent": 1600,
      "fees": 200,
      "commute": 46,
      "station": 250,
      "area": 20,
      "elevator": false,
      "south": false,
      "amenities": [
        "医疗",
        "超市",
        "公园"
      ]
    },
    {
      "id": "H061",
      "name": "课堂样本 H061",
      "district": "模拟分组A",
      "room": "一居室",
      "rent": 1500,
      "fees": 150,
      "commute": 22,
      "station": 200,
      "area": 73,
      "elevator": true,
      "south": false,
      "amenities": [
        "医疗",
        "超市"
      ]
    },
    {
      "id": "H062",
      "name": "课堂样本 H062",
      "district": "模拟分组B",
      "room": "合租单间",
      "rent": 3350,
      "fees": 150,
      "commute": 47,
      "station": 1500,
      "area": 50,
      "elevator": true,
      "south": true,
      "amenities": [
        "公园",
        "医疗"
      ]
    },
    {
      "id": "H063",
      "name": "课堂样本 H063",
      "district": "模拟分组C",
      "room": "两居室",
      "rent": 1950,
      "fees": 150,
      "commute": 61,
      "station": 1050,
      "area": 40,
      "elevator": true,
      "south": true,
      "amenities": [
        "公园",
        "医疗",
        "超市"
      ]
    },
    {
      "id": "H064",
      "name": "课堂样本 H064",
      "district": "模拟分组D",
      "room": "一居室",
      "rent": 1200,
      "fees": 150,
      "commute": 26,
      "station": 800,
      "area": 23,
      "elevator": true,
      "south": false,
      "amenities": [
        "医疗",
        "超市"
      ]
    },
    {
      "id": "H065",
      "name": "课堂样本 H065",
      "district": "模拟分组A",
      "room": "合租单间",
      "rent": 2050,
      "fees": 200,
      "commute": 28,
      "station": 1400,
      "area": 25,
      "elevator": true,
      "south": false,
      "amenities": [
        "公园",
        "医疗"
      ]
    },
    {
      "id": "H066",
      "name": "课堂样本 H066",
      "district": "模拟分组B",
      "room": "两居室",
      "rent": 1950,
      "fees": 200,
      "commute": 30,
      "station": 1700,
      "area": 65,
      "elevator": false,
      "south": true,
      "amenities": [
        "公园",
        "超市",
        "医疗"
      ]
    },
    {
      "id": "H067",
      "name": "课堂样本 H067",
      "district": "模拟分组C",
      "room": "一居室",
      "rent": 1300,
      "fees": 200,
      "commute": 31,
      "station": 700,
      "area": 48,
      "elevator": true,
      "south": true,
      "amenities": [
        "超市",
        "公园",
        "医疗"
      ]
    },
    {
      "id": "H068",
      "name": "课堂样本 H068",
      "district": "模拟分组D",
      "room": "合租单间",
      "rent": 2900,
      "fees": 200,
      "commute": 64,
      "station": 1650,
      "area": 45,
      "elevator": false,
      "south": true,
      "amenities": [
        "超市",
        "公园",
        "医疗"
      ]
    },
    {
      "id": "H069",
      "name": "课堂样本 H069",
      "district": "模拟分组A",
      "room": "两居室",
      "rent": 1300,
      "fees": null,
      "commute": 50,
      "station": 550,
      "area": 74,
      "elevator": false,
      "south": true,
      "amenities": [
        "医疗",
        "超市",
        "公园"
      ]
    },
    {
      "id": "H070",
      "name": "课堂样本 H070",
      "district": "模拟分组B",
      "room": "一居室",
      "rent": 3300,
      "fees": 100,
      "commute": null,
      "station": 150,
      "area": 65,
      "elevator": true,
      "south": true,
      "amenities": [
        "医疗"
      ]
    },
    {
      "id": "H071",
      "name": "课堂样本 H071",
      "district": "模拟分组C",
      "room": "合租单间",
      "rent": 3300,
      "fees": 200,
      "commute": 34,
      "station": 1300,
      "area": 28,
      "elevator": true,
      "south": true,
      "amenities": [
        "公园"
      ]
    },
    {
      "id": "H072",
      "name": "课堂样本 H072",
      "district": "模拟分组D",
      "room": "两居室",
      "rent": 1600,
      "fees": 200,
      "commute": 22,
      "station": 1400,
      "area": 33,
      "elevator": false,
      "south": true,
      "amenities": [
        "公园"
      ]
    },
    {
      "id": "H073",
      "name": "课堂样本 H073",
      "district": "模拟分组A",
      "room": "一居室",
      "rent": 2250,
      "fees": 200,
      "commute": 18,
      "station": 1350,
      "area": 34,
      "elevator": false,
      "south": true,
      "amenities": [
        "医疗",
        "超市",
        "公园"
      ]
    },
    {
      "id": "H074",
      "name": "课堂样本 H074",
      "district": "模拟分组B",
      "room": "合租单间",
      "rent": 2850,
      "fees": 150,
      "commute": 61,
      "station": 350,
      "area": 72,
      "elevator": true,
      "south": false,
      "amenities": [
        "公园",
        "医疗"
      ]
    },
    {
      "id": "H075",
      "name": "课堂样本 H075",
      "district": "模拟分组C",
      "room": "两居室",
      "rent": 1200,
      "fees": 100,
      "commute": 64,
      "station": 900,
      "area": 45,
      "elevator": true,
      "south": true,
      "amenities": [
        "医疗",
        "超市"
      ]
    },
    {
      "id": "H076",
      "name": "课堂样本 H076",
      "district": "模拟分组D",
      "room": "一居室",
      "rent": 3050,
      "fees": 100,
      "commute": 60,
      "station": 650,
      "area": 19,
      "elevator": false,
      "south": true,
      "amenities": [
        "医疗"
      ]
    },
    {
      "id": "H077",
      "name": "课堂样本 H077",
      "district": "模拟分组A",
      "room": "合租单间",
      "rent": 3250,
      "fees": 200,
      "commute": 46,
      "station": null,
      "area": 75,
      "elevator": true,
      "south": false,
      "amenities": [
        "公园",
        "医疗"
      ]
    },
    {
      "id": "H078",
      "name": "课堂样本 H078",
      "district": "模拟分组B",
      "room": "两居室",
      "rent": 3000,
      "fees": 100,
      "commute": 31,
      "station": 900,
      "area": 46,
      "elevator": true,
      "south": false,
      "amenities": [
        "超市",
        "公园",
        "医疗"
      ]
    },
    {
      "id": "H079",
      "name": "课堂样本 H079",
      "district": "模拟分组C",
      "room": "一居室",
      "rent": 3150,
      "fees": 100,
      "commute": 31,
      "station": 1700,
      "area": 69,
      "elevator": true,
      "south": true,
      "amenities": [
        "超市",
        "医疗",
        "公园"
      ]
    },
    {
      "id": "H080",
      "name": "课堂样本 H080",
      "district": "模拟分组D",
      "room": "合租单间",
      "rent": 1650,
      "fees": 150,
      "commute": 31,
      "station": 1700,
      "area": 69,
      "elevator": false,
      "south": false,
      "amenities": [
        "医疗",
        "超市",
        "公园"
      ]
    }
  ]
};
/* ===== 全国城市中心坐标（GCJ-02 近似市中心）与多城市模拟数据生成器 ===== */
// 字段：city 城市名；lng/lat 市中心近似坐标；ru 租金单价(元/㎡·月)；su 房价单价(元/㎡)
const CITY_TABLE=[
 ['北京',116.4074,39.9042,110,65000],['上海',121.4737,31.2304,105,62000],['广州',113.2644,23.1291,70,40000],
 ['深圳',114.0579,22.5431,95,58000],['成都',104.0668,30.5728,55,23000],['杭州',120.1551,30.2741,75,40000],
 ['武汉',114.3055,30.5928,50,20000],['西安',108.9398,34.3416,45,17000],['南京',118.7969,32.0603,60,32000],
 ['重庆',106.5516,29.5630,45,16000],['天津',117.2010,39.0842,50,22000],['苏州',120.5853,31.2990,65,30000],
 ['长沙',112.9388,28.2282,45,14000],['青岛',120.3826,36.0671,55,24000],['郑州',113.6254,34.7466,45,16000],
 ['厦门',118.0894,24.4798,70,45000],['昆明',102.8329,24.8801,40,15000],['大连',121.6147,38.9140,48,18000],
 ['宁波',121.5498,29.8683,55,26000],['合肥',117.2272,31.8206,45,18000]
].map(a=>({city:a[0],lng:a[1],lat:a[2],ru:a[3],su:a[4]}));
const CITY_NAMES=CITY_TABLE.map(c=>c.city);
function mulberry32(seed){return function(){let t=seed+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function havKm(lng1,lat1,lng2,lat2){
  const R=6371,toRad=Math.PI/180,dLat=(lat2-lat1)*toRad,dLng=(lng2-lng1)*toRad;
  const a=Math.sin(dLat/2)**2+Math.cos(lat1*toRad)*Math.cos(lat2*toRad)*Math.sin(dLng/2)**2;
  return 2*R*Math.asin(Math.sqrt(a));
}
const MC_BRAND=['锦绣','阳光','滨江','万科','恒大','绿城','保利','中海','龙湖','华润','金地','碧桂园'];
const MC_SUFFIX=['花园','名邸','华庭','雅苑','新城','公馆','家园','湾','壹号院','首府','天悦'];
const MC_AREA=['城东','城西','高新区','滨江','老城区','新城','学府片区','中心区'];
function buildMultiCityData(){
  let seq=1;const pad=n=>String(n).padStart(4,'0');
  const rows=[];
  CITY_TABLE.forEach((city,ci)=>{
    const rnd=mulberry32(20261123+ci*7919);
    const pick=a=>a[Math.floor(rnd()*a.length)];
    const between=(a,b)=>a+rnd()*(b-a);
    const used=new Set();
    const makeName=()=>{let n;do{n=pick(MC_BRAND)+pick(MC_SUFFIX);}while(used.has(n));used.add(n);return city.city+'·'+n;};
    const mkCoord=()=>{const ang=rnd()*Math.PI*2,d=between(.012,.06);
      return{lng:city.lng+Math.cos(ang)*d*Math.cos(city.lat*Math.PI/180),lat:city.lat+Math.sin(ang)*d};};
    const mkAmen=()=>['超市','医疗','公园'].filter(()=>rnd()<.7);
    const build=(tenure,room,arange)=>{
      const area=Math.round(between(arange[0],arange[1])),c=mkCoord(),km=havKm(city.lng,city.lat,c.lng,c.lat);
      const commute=Math.max(8,Math.round(km*1000/400*between(.8,1.3)));
      const station=Math.round(between(220,1250)/10)*10;
      const base={id:'MC'+pad(seq++),name:makeName(),tenure,district:city.city+pick(MC_AREA),room,commute,station,area,
        elevator:rnd()<(tenure==='sale'?.8:.7),south:rnd()<(tenure==='sale'?.6:.65),amenities:mkAmen()};
      if(tenure==='rent'){base.rent=Math.round(city.ru*area*between(.82,1.18)/10)*10;base.fees=rnd()<.7?Math.round(between(80,380)/10)*10:null;base.price=null;}
      else{base.rent=null;base.fees=null;base.price=Math.round(city.su*area/10000*between(.9,1.1)*10)/10;}
      return base;
    };
    ['合租单间','一居室','两居室'].forEach(rm=>{const ar=rm==='合租单间'?[18,32]:rm==='一居室'?[38,58]:[62,95];rows.push(build('rent',rm,ar));});
    // 租房再补 2 条以丰富数量
    rows.push(build('rent','一居室',[38,58]));rows.push(build('rent','两居室',[62,95]));
    ['一居室','两居室','三居室'].forEach(rm=>{const ar=rm==='一居室'?[42,60]:rm==='两居室'?[68,98]:[100,140];rows.push(build('sale',rm,ar));});
  });
  return {meta:{target:'用户自定义通勤目标（演示以各城市中心为目标点）',mode:'全国多城市模拟，通勤为相对本城市中心的估算值',
    source:'程序确定性生成的算法演示样本，非平台抓取、非真实在售房源',collected_at:'2026-11-23',synthetic:true},rows};
}
const MULTI_CITY=buildMultiCityData();
// ===== 上海吴泾真实采集数据集（公开房源列表整理，2026-11-23）=====
const REAL_WUJING={
  meta:{
    target:"华东师范大学闵行校区正门（东川路500号）",
    mode:"步行通勤（沿城市道路规划）；租金、总价、面积、户型为公开列表真实字段，物业费及部分站距为同片区估算",
    source:"58同城、安居客、房天下、贝壳找房、闵行区租赁住房信息平台公开数据整理",
    source_url:"https://sh.58.com/zfjh/chuzu-8558-wujingsh/",
    collected_at:"2026-11-23",
    synthetic:false,
    verification:"公开房源列表整理，非实时在租/在售保证；物业费、个别站距与步行通勤为估算，实际以看房签约为准"
  },
  rows:[
    {id:"WJ-RENT-01",name:"万乐城",district:"吴泾",room:"一居室",tenure:"rent",rent:2400,fees:200,commute:28,station:213,area:28,elevator:true,south:true,amenities:["超市","医疗","公园"],source_url:"https://sh.58.com/zfjh/chuzu-8558-wujingsh/",source_note:"58同城：2400元/月，距15号线永德路213米，电梯朝南；物业费为估算"},
    {id:"WJ-RENT-02",name:"塘泾南苑",district:"吴泾",room:"一居室",tenure:"rent",rent:4200,fees:220,commute:26,station:551,area:68.23,elevator:null,south:null,amenities:["超市","医疗"],source_url:"https://sh.58.com/zfjh/chuzu-8558-wujingsh/",source_note:"58同城：4200元/月，距永德路551米；电梯/朝向/物业费待核验"},
    {id:"WJ-RENT-03",name:"新华小区",district:"吴泾",room:"两居室",tenure:"rent",rent:4200,fees:100,commute:31,station:2254,area:81,elevator:false,south:null,amenities:["超市","公园"],source_url:"https://sh.58.com/zfjh/chuzu-292-laominhang/",source_note:"58同城：精装81㎡，4200元/月；老公房无电梯，站距为坐标估算"},
    {id:"WJ-RENT-04",name:"新华小区",district:"吴泾",room:"两居室",tenure:"rent",rent:3800,fees:95,commute:31,station:2254,area:69.88,elevator:false,south:null,amenities:["超市","公园"],source_url:"https://sh.58.com/zfjh/chuzu-292-laominhang/",source_note:"58同城：69.88㎡，3800元/月；老公房无电梯"},
    {id:"WJ-RENT-05",name:"新华小区",district:"吴泾",room:"合租单间",tenure:"rent",rent:1550,fees:80,commute:31,station:2254,area:25,elevator:false,south:null,amenities:["超市"],source_url:"https://sh.58.com/zfjh/zfjh/chuzu-292-laominhang/",source_note:"58同城个人房源：次卧25㎡，1550元/月（合租）"},
    {id:"WJ-RENT-06",name:"双柏小区",district:"吴泾",room:"两居室",tenure:"rent",rent:3100,fees:90,commute:39,station:2824,area:55.29,elevator:false,south:null,amenities:["超市","公园"],source_url:"https://sh.58.com/zfjh/chuzu-8558-wujingsh/",source_note:"58同城：55.29㎡，3100元/月；老公房无电梯，站距为坐标估算"},
    {id:"WJ-RENT-07",name:"枫桦景苑",district:"吴泾",room:"两居室",tenure:"rent",rent:5500,fees:300,commute:30,station:1843,area:100.01,elevator:true,south:null,amenities:["超市","医疗","公园"],source_url:"https://sh.58.com/zfjh/chuzu-8558-wujingsh/",source_note:"58同城：北区100.01㎡，5500元/月，电梯中区"},
    {id:"WJ-RENT-08",name:"紫竹半岛",district:"吴泾",room:"两居室",tenure:"rent",rent:8300,fees:350,commute:18,station:1973,area:104.89,elevator:true,south:true,amenities:["公园","医疗"],source_url:"https://sh.58.com/zfjh/chuzu-8558-wujingsh/",source_note:"58同城：104.89㎡，8300元/月，距紫竹高新区1973米，电梯"},
    {id:"WJ-RENT-09",name:"现代苑",district:"吴泾",room:"两居室",tenure:"rent",rent:4400,fees:120,commute:30,station:2156,area:95,elevator:null,south:null,amenities:["超市","公园"],source_url:"https://sh.58.com/zfjh/zufang-278-wujingsh/",source_note:"58同城：95㎡，4400元/月；电梯待核验，站距为坐标估算"},
    {id:"WJ-RENT-10",name:"塘泾北苑",district:"吴泾",room:"三居室",tenure:"rent",rent:7200,fees:280,commute:31,station:926,area:124.5,elevator:null,south:null,amenities:["超市","医疗","公园"],source_url:"https://sh.58.com/zfjh/zufang-278-wujingsh/",source_note:"58同城：124.5㎡，7200元/月，距永德路926米"},
    {id:"WJ-RENT-11",name:"万科花园小城",district:"吴泾",room:"两居室",tenure:"rent",rent:4900,fees:260,commute:34,station:2568,area:87,elevator:true,south:null,amenities:["超市","公园"],source_url:"https://sh.58.com/zfjh/zufang-278-wujingsh/",source_note:"58同城：87㎡，4900元/月；电梯房，站距为坐标估算"},
    {id:"WJ-RENT-12",name:"万科花园小城",district:"吴泾",room:"两居室",tenure:"rent",rent:7200,fees:270,commute:34,station:2568,area:89,elevator:true,south:null,amenities:["超市","公园"],source_url:"https://sh.58.com/zfjh/zufang-278-wujingsh/",source_note:"58同城：89㎡，7200元/月；电梯房"},
    {id:"WJ-RENT-13",name:"永德小区",district:"吴泾",room:"一居室",tenure:"rent",rent:2400,fees:90,commute:35,station:2194,area:42.5,elevator:false,south:true,amenities:["超市","医疗","公园"],source_url:"https://sh.58.com/zfjh/zufang-712-wujingsh/",source_note:"58同城：42.5㎡，2400元/月，朝南；老公房无电梯"},
    {id:"WJ-RENT-14",name:"永德小区",district:"吴泾",room:"两居室",tenure:"rent",rent:4000,fees:100,commute:35,station:2194,area:60,elevator:false,south:true,amenities:["超市","医疗","公园"],source_url:"https://sh.58.com/zfjh/zufang-278-wujingsh/",source_note:"58同城：60㎡，4000元/月，朝南"},
    {id:"WJ-RENT-15",name:"永德小区",district:"吴泾",room:"一居室",tenure:"rent",rent:2800,fees:95,commute:35,station:2194,area:49,elevator:false,south:true,amenities:["超市","医疗"],source_url:"https://sh.zu.anjuke.com/fangyuan/4704626402582541",source_note:"安居客：49㎡，2800元/月，朝南精装"},
    {id:"WJ-RENT-16",name:"枫桦景苑",district:"吴泾",room:"三居室",tenure:"rent",rent:6200,fees:320,commute:30,station:1843,area:118,elevator:true,south:null,amenities:["超市","医疗","公园"],source_url:"https://sh.58.com/zfjh/zufang-278-wujingsh/",source_note:"58同城：南区118㎡，6200元/月；电梯房"},
    {id:"WJ-RENT-17",name:"氯碱小区",district:"吴泾",room:"两居室",tenure:"rent",rent:3300,fees:100,commute:45,station:3209,area:72.9,elevator:false,south:null,amenities:["超市"],source_url:"https://sh.58.com/zfjh/chuzu-27-wujingsh/",source_note:"58同城：72.9㎡，3300元/月；老公房无电梯，站距为坐标估算"},
    {id:"WJ-RENT-18",name:"虹梅景苑",district:"吴泾",room:"两居室",tenure:"rent",rent:4500,fees:240,commute:21,station:1125,area:93.44,elevator:true,south:true,amenities:["超市","医疗","公园"],source_url:"https://sh.58.com/zfjh/chuzu-27-wujingsh/",source_note:"58同城：二街坊93.44㎡，4500元/月，南北通透，距永德路1125米"},
    {id:"WJ-RENT-19",name:"虹梅新苑",district:"吴泾",room:"两居室",tenure:"rent",rent:4600,fees:230,commute:19,station:1623,area:93,elevator:null,south:null,amenities:["超市","医疗","公园"],source_url:"https://sh.58.com/zfjh/chuzu-8558-wujingsh/",source_note:"58同城：北区四期93㎡，4600元/月，距永德路1623米"},
    {id:"WJ-RENT-20",name:"虹梅景苑",district:"吴泾",room:"三居室",tenure:"rent",rent:7000,fees:300,commute:21,station:1651,area:136,elevator:true,south:true,amenities:["超市","医疗","公园"],source_url:"https://sh.58.com/zfjh/zufang-712-wujingsh/",source_note:"58同城：四街坊136㎡，7000元/月，距永德路1651米"},
    {id:"WJ-RENT-21",name:"嘉怡水岸",district:"吴泾",room:"一居室",tenure:"rent",rent:5000,fees:200,commute:17,station:1858,area:52,elevator:true,south:null,amenities:["医疗","公园"],source_url:"https://sh.58.com/zfjh/chuzu-8558-wujingsh/",source_note:"58同城：5000元/月；公寓面积为估算，站距为坐标估算"},
    {id:"WJ-RENT-22",name:"广南星园",district:"吴泾",room:"两居室",tenure:"rent",rent:8000,fees:250,commute:21,station:1904,area:90,elevator:null,south:null,amenities:["公园","医疗"],source_url:"https://sh.58.com/zfjh/chuzu-8558-wujingsh/",source_note:"58同城：8000元/月；面积/电梯待核验，站距为坐标估算"},
    {id:"WJ-RENT-23",name:"吴泾宝龙广场",district:"吴泾",room:"一居室",tenure:"rent",rent:2300,fees:150,commute:20,station:1105,area:30,elevator:null,south:null,amenities:["超市"],source_url:"https://sh.58.com/zfjh/zufang-278-wujingsh/",source_note:"58同城：30㎡，2300元/月，距永德路1105米"},
    {id:"WJ-RENT-24",name:"新黄浦筑梦城",district:"吴泾",room:"一居室",tenure:"rent",rent:4200,fees:100,commute:26,station:654,area:40,elevator:true,south:null,amenities:["超市","医疗","公园"],source_url:"https://zlzf.shmh.gov.cn/AffordableDetail.html?rowGuid=308120af-69e4-4975-8a43-077931935279",source_note:"政府人才公寓：备案105.2元/㎡，40㎡约4200元，距永德路约700米"},
    {id:"WJ-SALE-01",name:"虹梅景苑",district:"吴泾",room:"三居室",tenure:"sale",price:389,rent:null,commute:21,station:1125,area:127.25,elevator:true,south:true,amenities:["超市","医疗","公园"],source_url:"https://shanghai.anjuke.com/sale/minhang-q-wujingsh/v2/",source_note:"安居客：一街坊127.25㎡，389万，30570元/㎡，南北通透"},
    {id:"WJ-SALE-02",name:"紫竹半岛",district:"吴泾",room:"三居室",tenure:"sale",price:630,rent:null,commute:18,station:1973,area:104.94,elevator:true,south:true,amenities:["公园","医疗"],source_url:"https://shanghai.anjuke.com/sale/minhang-q-wujingsh/v2/",source_note:"安居客：104.94㎡，630万，60035元/㎡，电梯"},
    {id:"WJ-SALE-03",name:"虹梅景苑",district:"吴泾",room:"两居室",tenure:"sale",price:239,rent:null,commute:21,station:1125,area:86.38,elevator:true,south:true,amenities:["超市","医疗","公园"],source_url:"https://shanghai.anjuke.com/sale/minhang-q-wujingsh/v2/",source_note:"安居客：一街坊86.38㎡，239万，27669元/㎡"},
    {id:"WJ-SALE-04",name:"永德宝邸北区",district:"吴泾",room:"两居室",tenure:"sale",price:325,rent:null,commute:25,station:492,area:89.49,elevator:true,south:null,amenities:["超市","医疗","公园"],source_url:"https://shanghai.anjuke.com/sale/minhang-q-wujingsh/v2/",source_note:"安居客：89.49㎡，325万，36317元/㎡，电梯"},
    {id:"WJ-SALE-05",name:"双柏小区",district:"吴泾",room:"两居室",tenure:"sale",price:141.8,rent:null,commute:39,station:2824,area:57.41,elevator:false,south:null,amenities:["超市","公园"],source_url:"https://sh.esf.fang.com/house-a018-b05249/",source_note:"房天下：57.41㎡，141.8万，24699元/㎡"},
    {id:"WJ-SALE-06",name:"新华小区",district:"吴泾",room:"两居室",tenure:"sale",price:148,rent:null,commute:31,station:2254,area:58.09,elevator:false,south:null,amenities:["超市","公园"],source_url:"https://sh.esf.fang.com/house-a018-b05249/",source_note:"房天下：58.09㎡，148万，25477元/㎡"},
    {id:"WJ-SALE-07",name:"枫桦景苑",district:"吴泾",room:"三居室",tenure:"sale",price:380,rent:null,commute:30,station:1843,area:103.59,elevator:true,south:null,amenities:["超市","医疗","公园"],source_url:"https://sh.esf.fang.com/house-a018-b05249/",source_note:"房天下：103.59㎡，380万，36683元/㎡"},
    {id:"WJ-SALE-08",name:"虹梅新苑",district:"吴泾",room:"两居室",tenure:"sale",price:244,rent:null,commute:19,station:1623,area:93.1,elevator:null,south:true,amenities:["超市","医疗","公园"],source_url:"https://m.anjuke.com/sh/sale/ditiefang-l1018-s10399/",source_note:"安居客：北区93.1㎡，244万，26209元/㎡"},
    {id:"WJ-SALE-09",name:"万科花园小城",district:"吴泾",room:"三居室",tenure:"sale",price:310,rent:null,commute:34,station:2568,area:89,elevator:true,south:null,amenities:["超市","公园"],source_url:"https://shanghai.anjuke.com/ditie-sale/j160183/",source_note:"安居客：89㎡，310万，35086元/㎡，电梯"}
  ]
};
// Multinomial Naive Bayes trained on a small, explicitly authored classroom corpus.
const corpus={budget:['我更在乎租金便宜','希望每月花钱少一点','省钱最重要','先控制预算再看其他','尽量降低居住成本','选择价格低的住房','想节省租房开销','我愿意多走一段路换低租金'],commute:['我更在乎上课路上少花时间','希望离学校近一点','通勤效率最重要','先考虑到校方便','想减少每天路上时间','宁愿多花点钱住得近','我不想每天长途赶路','希望上班路程短'],balanced:['价格和距离都要考虑','希望各方面均衡','没有特别优先的条件','租金和通勤一样重要','想综合比较生活方便程度','多方面平衡后再选择','不偏重某一个因素','综合考虑价格出行和配套']};
function tokens(text){const s=text.replace(/[^\u4e00-\u9fff]/g,'');const out=[];for(let i=0;i<s.length;i++){out.push(s[i]);if(i+1<s.length)out.push(s.slice(i,i+2));}return out;}
function train(c=corpus){const vocab=new Set(),counts={},totals={};for(const [label,texts] of Object.entries(c)){counts[label]={};totals[label]=0;for(const t of texts)for(const token of tokens(t)){vocab.add(token);counts[label][token]=(counts[label][token]||0)+1;totals[label]++;}}return {vocab,counts,totals};}
const model=train();
function classifyPreference(text,m=model){const words=tokens(text).filter(t=>m.vocab.has(t));if(!words.length)return {label:null,confidence:0};const scores=Object.keys(m.counts).map(label=>({label,log:words.reduce((s,w)=>s+Math.log(((m.counts[label][w]||0)+1)/(m.totals[label]+m.vocab.size)),Math.log(1/3))}));const max=Math.max(...scores.map(x=>x.log));const sum=scores.reduce((s,x)=>s+Math.exp(x.log-max),0);for(const x of scores)x.confidence=Math.exp(x.log-max)/sum;scores.sort((a,b)=>b.confidence-a.confidence);return {label:scores[0].label,confidence:scores[0].confidence};}

const dimensions=['cost','commute','transit','amenities','dwelling'];
const LABELS_BY={
  rent:{cost:'租住成本',commute:'通勤效率',transit:'公共交通',amenities:'生活配套',dwelling:'居住条件'},
  sale:{cost:'购房成本',commute:'通勤效率',transit:'公共交通',amenities:'居住环境',dwelling:'户型品质'}
};
const PRESETS_BY={
  rent:{balanced:[30,30,15,15,10],budget:[45,25,10,10,10],commute:[20,45,15,10,10]},
  sale:{balanced:[30,25,15,20,10],budget:[40,20,15,15,10],commute:[20,40,15,15,10]}
};
let labels={...LABELS_BY.rent};
let presets={...PRESETS_BY.rent};
const TENURE_LABEL={rent:'租房',sale:'购房'};
const defaults={tenure:'rent',budget:2500,saleBudget:300,maxCommute:45,maxStation:null,district:'全部片区',elevator:false,room:'不限',preferElevator:true,preferSouth:true,rentWeights:[...PRESETS_BY.rent.balanced],saleWeights:[...PRESETS_BY.sale.balanced]};
const missing=x=>x===null||x===undefined||x==='';
const clamp=x=>Math.max(0,Math.min(1,x));
function weightValid(w){return Array.isArray(w)&&w.length===5&&w.every(x=>Number.isFinite(x)&&x>=0)&&w.reduce((a,b)=>a+b,0)>0;}
function activeBudget(c){return c.tenure==='sale'?c.saleBudget:c.budget;}
function activeWeightsOf(c){return c.tenure==='sale'?c.saleWeights:c.rentWeights;}
function validateConfig(c){
  if(!['rent','sale'].includes(c.tenure))throw Error('需求类型只能是租房或购房');
  for(const k of ['budget','saleBudget','maxCommute'])if(!Number.isFinite(c[k])||c[k]<=0)throw Error('预算和通勤上限必须为正数');
  if(c.maxStation!==null&&(!Number.isFinite(c.maxStation)||c.maxStation<0))throw Error('站点距离必须为非负数');
  if(!weightValid(c.rentWeights)||!weightValid(c.saleWeights))throw Error('请至少启用一项评价指标');
  return c;
}
function normalizeWeights(w){const s=w.reduce((a,b)=>a+b,0);return w.map(x=>x/s);}
// 统一校验并规范化导入数据：缺省编号自动生成；片区/户型缺失记"未标注"；数值与布尔值严格校验
function validateData(input){
  if(!input||!Array.isArray(input.rows)||!input.rows.length||input.rows.length>5000)throw Error('数据需包含1至5000条 rows');
  const meta=input.meta;
  if(!meta||!['target','mode','source','collected_at'].every(k=>typeof meta[k]==='string'&&meta[k].trim()))throw Error('请填写数据目的地、交通方式、来源和采集日期');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(meta.collected_at)||Number.isNaN(Date.parse(meta.collected_at)))throw Error('采集日期格式应为 YYYY-MM-DD');
  if(typeof meta.synthetic!=='boolean')throw Error('meta.synthetic 必须为布尔值');
  const ids=new Set();
  const rows=input.rows.map((raw,i)=>{
    const r={};
    if(typeof raw.source_url==='string'&&raw.source_url.trim()){
      if(!/^https?:\/\//.test(raw.source_url))throw Error(`第${i+1}条 来源链接无效`);
      try{r.source_url=new URL(raw.source_url).href;}catch{throw Error(`第${i+1}条 来源链接无效`);}
    }
    if(typeof raw.source_note==='string')r.source_note=raw.source_note.slice(0,500);
    if(typeof raw.name!=='string'||!raw.name.trim())throw Error(`第${i+1}条缺少名称（小区或房源标题）`);
    r.name=raw.name.trim().slice(0,160);
    let rid=typeof raw.id==='string'&&raw.id.trim()?raw.id.trim().slice(0,80):'H'+String(i+1).padStart(3,'0');
    if(ids.has(rid)&&typeof raw.id==='string'&&raw.id.trim())throw Error(`房源编号重复：${rid}`);
    while(ids.has(rid))rid='H'+String(i+1).padStart(3,'0')+'-'+(ids.size+1);
    r.id=rid;ids.add(rid);
    r.district=typeof raw.district==='string'&&raw.district.trim()?raw.district.trim().slice(0,160):'未标注';
    r.room=typeof raw.room==='string'&&raw.room.trim()?raw.room.trim().slice(0,160):'未标注';
    r.tenure=raw.tenure==='sale'?'sale':'rent';
    for(const k of ['rent','fees','commute','station','area']){const v=raw[k];if(missing(v)){r[k]=null;continue;}if(typeof v!=='number'||!Number.isFinite(v)||v<0||(k==='rent'&&v===0))throw Error(`第${i+1}条 ${k} 数值无效`);r[k]=v;}
    if(missing(raw.price)){r.price=null;}else if(typeof raw.price!=='number'||!Number.isFinite(raw.price)||raw.price<=0)throw Error(`第${i+1}条 price 购房总价（万元）无效`);else r.price=raw.price;
    for(const k of ['elevator','south']){if(missing(raw[k]))r[k]=null;else if(typeof raw[k]!=='boolean')throw Error(`第${i+1}条 ${k} 应为 true 或 false`);else r[k]=raw[k];}
    if(missing(raw.amenities))r.amenities=null;
    else if(!Array.isArray(raw.amenities)||raw.amenities.some(x=>!['超市','医疗','公园'].includes(x)))throw Error(`第${i+1}条 amenities 只允许超市、医疗、公园`);
    else r.amenities=[...new Set(raw.amenities)];
    for(const k of ['address','metroName','commuteSource','amenitiesSource'])if(typeof raw[k]==='string'&&raw[k].trim())r[k]=raw[k].trim().slice(0,300);
    for(const k of ['lng','lat','distKm'])if(Number.isFinite(raw[k]))r[k]=raw[k];
    if(raw.outOfRange===true)r.outOfRange=true;
    return r;
  });return {meta:{...meta},rows};
}
// 单条评分：先判硬性条件（不符=排除），再看未知字段（=待核验），最后加权得分
function evaluate(row,c){
  validateConfig(c);const fail=[],unknown=[];const isSale=c.tenure==='sale';
  const budget=activeBudget(c);
  const cost=isSale?row.price:(row.rent===null?null:row.rent+(row.fees||0));
  if(c.district!=='全部片区'&&row.district!=='未标注'&&row.district!==c.district)fail.push('片区不符');
  if(c.room!=='不限'&&row.room!=='未标注'&&row.room!==c.room)fail.push('户型不符');
  if(c.room!=='不限'&&row.room==='未标注')unknown.push('户型');
  if(c.district!=='全部片区'&&row.district==='未标注')unknown.push('片区');
  if(row.outOfRange)fail.push('超出采集半径');
  if(cost===null)unknown.push(isSale?'房屋总价':'月固定支出');
  else if(cost>budget)fail.push(isSale?`超出预算 ${Math.round((cost-budget)*10)/10} 万元`:`超出预算 ${Math.round(cost-budget)} 元`);
  if(row.commute===null)unknown.push('通勤时间');else if(row.commute>c.maxCommute)fail.push(`通勤超时 ${row.commute-c.maxCommute} 分钟`);
  if(c.maxStation!==null){if(row.station===null)unknown.push('站点距离');else if(row.station>c.maxStation)fail.push('站点距离超限');}
  if(c.elevator){if(row.elevator===null)unknown.push('电梯');else if(!row.elevator)fail.push('无电梯');}
  const pref=[...(c.preferElevator?['elevator']:[]),...(c.preferSouth?['south']:[])];
  const weights=normalizeWeights(isSale?c.saleWeights:c.rentWeights);
  if(weights[2]>0&&row.station===null)unknown.push('最近站点距离');
  if(weights[3]>0&&row.amenities===null)unknown.push('周边配套');
  if(weights[4]>0)for(const k of pref)if(row[k]===null)unknown.push(k==='south'?'朝向':'电梯');
  if(fail.length)return {...row,cost,status:'excluded',reasons:fail,unknown:[...new Set(unknown)]};
  if(unknown.length)return {...row,cost,status:'pending',reasons:[...new Set(unknown)].map(x=>`${x}待核验`)};
  const scores=[clamp((budget-cost)/(budget*.4)),clamp((c.maxCommute-row.commute)/Math.max(1,c.maxCommute-15)),row.station===null?0:clamp((1500-row.station)/1500),row.amenities===null?0:row.amenities.length/3,pref.length?pref.filter(k=>row[k]).length/pref.length:1];
  const contributions=scores.map((s,i)=>s*weights[i]*100);const score=contributions.reduce((a,b)=>a+b,0);
  return {...row,cost,status:'eligible',score,scores,weights,contributions,reasons:[]};
}
// 按当前条件分类：可推荐 / 待核验 / 条件不符
function rank(rows,c){
  const scoped=rows.filter(r=>r.tenure===c.tenure).filter(r=>{
    const rc=rowCity(r);return rc===null||rc.city===currentCityName;
  });
  const all=scoped.map(r=>evaluate(r,c));
  return {eligible:all.filter(x=>x.status==='eligible').sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id)),excluded:all.filter(x=>x.status==='excluded'),pending:all.filter(x=>x.status==='pending')};
}
function explain(r,c){if(r.status!=='eligible')return r.reasons.join('；');const isSale=c.tenure==='sale';const budget=activeBudget(c);const best=dimensions.map((k,i)=>({k,v:r.contributions[i]})).sort((a,b)=>b.v-a.v)[0];const costTxt=isSale?`房屋总价${r.cost}万元，距预算还余${Math.round((budget-r.cost)*10)/10}万元`:`月固定支出${r.cost}元，距预算上限还余${budget-r.cost}元`;return `${costTxt}；单程通勤${r.commute}分钟。${labels[best.k]}贡献${best.v.toFixed(1)}分。${r.station>800?'到站步行距离较长，建议核查实际路线。':'站点距离'+r.station+'米。'}`;}
function parseLocal(text){
  const patch={},notes=['本地规则只识别常见数字表达；请逐项确认。'];
  const saleMoney=config.tenure==='sale' && text.match(/(?:预算|总价)[^\d，。；]{0,10}(\d+(?:\.\d+)?)\s*万/);if(saleMoney)patch.saleBudget=Number(saleMoney[1]);
  const money=config.tenure==='rent' && text.match(/(?:预算|月租|租金|支出)[^\d，。；]{0,10}(\d+(?:\.\d+)?)\s*(千|k|K|万)?/);
  if(money){patch.budget=Number(money[1])*({千:1000,k:1000,K:1000,万:10000}[money[2]]||1);if(/预算|租金|月租/.test(text))notes.push('请确认预算是否包含物业等固定费用。');}
  const time=text.match(/(?:通勤|上班)[^\d，。；]{0,12}(\d+)\s*分钟/);if(time)patch.maxCommute=Number(time[1]);
  const station=text.match(/(?:地铁|站点)[^\d，。；]{0,10}(\d+)\s*米/);if(station)patch.maxStation=Number(station[1]);
  if(/必须(?:要|有)?电梯|一定要电梯/.test(text))patch.elevator=true;
  if(/不需要电梯|电梯无所谓/.test(text)){patch.preferElevator=false;patch.elevator=false;}
  else if(/希望有电梯|最好有电梯/.test(text))patch.preferElevator=true;
  if(/朝南/.test(text)&&!/不要求朝南|朝南无所谓/.test(text))patch.preferSouth=true;
  const wkey=config.tenure==='sale'?'saleWeights':'rentWeights',pset=PRESETS_BY[config.tenure];
  if(/预算优先|便宜优先|省钱优先/.test(text))patch[wkey]=[...pset.budget];
  else if(/通勤优先|上班近优先/.test(text))patch[wkey]=[...pset.commute];
  if(!patch[wkey]){const inferred=classifyPreference(text);if(inferred.label&&inferred.confidence>=.8){patch[wkey]=[...pset[inferred.label]];notes.push('本地朴素贝叶斯模型建议'+({budget:'预算优先',commute:'通勤优先',balanced:'均衡考虑'}[inferred.label])+'；模型类别得分不是正确率，请人工确认。');}}
  if(/最好|尽量|左右|或者|不超过.*不低于/.test(text))notes.push('发现模糊或可能矛盾的表达；识别出的数字仅为草稿，请确认硬性上限。');
  if(!Object.keys(patch).length)notes.push('未识别到明确条件，请手动填写。');
  return {patch,notes,mode:'local'};
}
const CSV_ALIAS={id:['id','编号','序号','房源编号'],name:['name','名称','小区','小区名称','楼盘','标题','房源','房源名称'],tenure:['tenure','类型','租售','租售类型'],district:['district','片区','区域','行政区','区县','板块','所在区'],room:['room','户型','房型'],rent:['rent','租金','月租','月租金','租金(元/月)'],fees:['fees','物业费','其他费用','杂费'],price:['price','总价','售价','总价(万元)','售价(万元)'],commute:['commute','通勤','通勤分钟','通勤时间','单程通勤'],station:['station','站点距离','地铁距离','到站距离','到站','步行距离','距地铁'],area:['area','面积','建筑面积'],elevator:['elevator','电梯'],south:['south','朝南','朝向'],amenities:['amenities','配套','周边配套'],address:['address','地址','详细地址','小区地址'],lng:['lng','经度','longitude','lon'],lat:['lat','纬度','latitude'],source_url:['source_url','链接','来源链接','url'],source_note:['source_note','备注','notes'],outOfRange:['outOfRange','超出范围'],metroName:['metroName','最近地铁','地铁站']};
function normHeader(h){return String(h||'').replace(/^\uFEFF/,'').replace(/[（(].*?[)）]/g,'').replace(/[\s_\-—·]/g,'').toLowerCase();}
const CSV_CANON=(()=>{const m={};for(const [k,arr] of Object.entries(CSV_ALIAS))for(const a of arr)m[normHeader(a)]=k;return m;})();
// CSV 解析：表头支持中英文（见 CSV_ALIAS）；空值保持 null，不写成 0
function parseCSV(text){
  const lines=[];let row=[],cell='',quoted=false;text=text.replace(/^\uFEFF/,'');
  for(let i=0;i<text.length;i++){const ch=text[i];if(ch==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++;}else quoted=!quoted;}else if(ch===','&&!quoted){row.push(cell);cell='';}else if((ch==='\n'||ch==='\r')&&!quoted){if(ch==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(x=>x.trim()))lines.push(row);row=[];cell='';}else cell+=ch;}
  if(quoted)throw Error('CSV引号未闭合');row.push(cell);if(row.some(x=>x.trim()))lines.push(row);
  if(lines.length<2)throw Error('CSV至少需要表头和一条数据');
  const headers=lines.shift().map(h=>CSV_CANON[normHeader(h)]||'');
  const known=headers.filter(Boolean);
  if(new Set(known).size!==known.length)throw Error('CSV表头重复（例如同时出现“小区”和“名称”）');
  if(!known.includes('name'))throw Error('CSV 至少需要一列名称（表头写“小区”或“名称”）');
  const numKeys=['rent','fees','commute','station','area','price','lng','lat','distKm'];
  const boolKeys=['elevator','south','outOfRange'];
  return lines.map((vals,i)=>{
    if(vals.length!==headers.length)throw Error(`CSV第${i+2}行列数不符（应为${headers.length}列，实际${vals.length}列）`);
    const r={};headers.forEach((k,j)=>{if(k)r[k]=vals[j].trim();});
    for(const k of numKeys){const v=r[k];if(v===undefined)continue;if(v===''){r[k]=null;continue;}const num=Number(String(v).replace(/[^\d.\-]/g,''));if(!Number.isFinite(num))throw Error(`CSV第${i+2}行 ${k} 不是数字：${v}`);r[k]=num;}
    for(const k of boolKeys){const v=r[k];if(v===undefined)continue;if(v===''){r[k]=null;continue;}if(['true','1','是','有','朝南','南'].includes(v))r[k]=true;else if(['false','0','否','无','非朝南','北'].includes(v))r[k]=false;else throw Error(`CSV第${i+2}行 ${k} 只能填 是/否 或 true/false`);}
    if(r.amenities!==undefined)r.amenities=missing(r.amenities)?null:(r.amenities==='无'?[]:r.amenities.split(/[|、,，;；]/).map(x=>x.trim()).filter(Boolean));
    if(r.tenure!==undefined)r.tenure=(/sale|购|买/i.test(String(r.tenure))?'sale':'rent');
    return r;
  });
}
function csvEscape(v){let s=v===null||v===undefined?'':String(v);if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';}

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'待核验').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const storage={get(k,f){try{return JSON.parse(localStorage.getItem(k))??f;}catch{return f;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch{toast('浏览器未允许保存，当前会话仍可使用。');}}};
let dataset,demo,config={...defaults},draftWeights=[...activeWeightsOf(config)],result,status='eligible',limit=9,selected=new Set(),trials=storage.get('submission-housing-trials',[]),modelAvailable=false;
if(!Array.isArray(trials))trials=[];
function toast(t){$('#message').textContent=t;$('#message').hidden=false;}
function download(name,content,type='application/json'){const u=URL.createObjectURL(new Blob([content],{type})),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),5000);}
function jsonDownload(name,v){download(name,JSON.stringify(v,null,2));}
function fmt(x,suffix=''){return x===null||x===undefined?'待核验':`${esc(x)}${suffix}`;}
// 卖点规则引擎：仅依据已核验字段确定性生成，不臆造；c 为当前配置（可选）
function sellingPoints(row,c){
  const pts=[];
  if(row.south===true)pts.push('朝南采光佳');
  if(row.elevator===true)pts.push('带电梯，上下楼方便');
  if(typeof row.station==='number'){
    if(row.station<=400)pts.push('距站点约'+row.station+'米，步行可达');
    else if(row.station<=800)pts.push('公共交通便利');
  }
  if(typeof row.commute==='number'){
    if(row.commute<=20)pts.push('通勤仅约'+row.commute+'分钟');
    else if(row.commute<=30)pts.push('通勤时间适中');
  }
  if(typeof row.area==='number'){
    if(row.area>=95)pts.push('面积宽敞（'+row.area+'㎡）');
    else if(row.area>=60)pts.push('面积不少于60㎡');
  }
  if(Array.isArray(row.amenities)){
    if(row.amenities.length===3)pts.push('配套成熟，超市医疗公园齐全');
    else{
      if(row.amenities.includes('公园'))pts.push('邻近公园，环境宜居');
      if(row.amenities.includes('医疗'))pts.push('医疗配套就近');
      if(row.amenities.includes('超市'))pts.push('日常购物方便');
    }
  }
  const cm=(typeof currentCityMeta==='function')?currentCityMeta():null;
  if(row.tenure==='sale'&&typeof row.price==='number'&&cm){
    const up=row.price*10000/row.area;
    if(up<cm.su*.92)pts.push('单价低于片区参考，性价比突出');
    if(row.room==='三居室')pts.push('适合家庭自住');
    if(row.room==='一居室')pts.push('适合首套置业');
  }
  if(row.tenure==='rent'&&typeof row.rent==='number'&&cm){
    const up=row.rent/row.area;
    if(up<cm.ru*.9)pts.push('租金性价比高');
    if(row.fees!==null&&row.fees<=150)pts.push('物业等附加费用低');
  }
  return [...new Set(pts)].slice(0,6);
}
function dirty(){ $('#dirty').textContent='条件尚未确认，左侧仍为上一次推荐结果。';}
function fillForm(c){for(const k of ['budget','saleBudget','maxCommute','maxStation','district','room'])$('#'+k).value=c[k]??'';for(const k of ['elevator','preferElevator','preferSouth'])$('#'+k).checked=c[k];draftWeights=[...activeWeightsOf(c)];drawWeights();}
function drawWeights(){const sum=draftWeights.reduce((a,b)=>a+b,0);$('#weights').innerHTML=dimensions.map((k,i)=>`<div class="weight-row"><label for="w-${k}">${labels[k]}</label><input id="w-${k}" type="range" min="0" max="100" step="1" value="${draftWeights[i]}" data-weight="${i}"><output>${sum?Math.round(draftWeights[i]/sum*100):0}%</output></div>`).join('');$$('[data-weight]').forEach(e=>e.oninput=()=>{draftWeights[+e.dataset.weight]=+e.value;const s=draftWeights.reduce((a,b)=>a+b,0);$$('#weights output').forEach((o,i)=>o.textContent=(s?Math.round(draftWeights[i]/s*100):0)+'%');dirty();});}
function formConfig(){const out={...config,budget:+$('#budget').value,saleBudget:+$('#saleBudget').value,maxCommute:+$('#maxCommute').value,maxStation:$('#maxStation').value===''?null:+$('#maxStation').value,district:$('#district').value,room:$('#room').value,elevator:$('#elevator').checked,preferElevator:$('#preferElevator').checked,preferSouth:$('#preferSouth').checked};if(config.tenure==='sale')out.saleWeights=[...draftWeights];else out.rentWeights=[...draftWeights];return validateConfig(out);}
function districts(){const names=['全部片区',...new Set(dataset.rows.map(x=>x.district).filter(x=>x&&x!=='未标注'))];$('#district').innerHTML=names.map(x=>`<option>${esc(x)}</option>`).join('');if(!names.includes(config.district))config.district='全部片区';const rooms=['不限',...new Set(dataset.rows.map(x=>x.room).filter(x=>x&&x!=='未标注'))];$('#room').innerHTML=rooms.map(x=>`<option>${esc(x)}</option>`).join('');if(!rooms.includes(config.room))config.room='不限';}
function update(){result=rank(dataset.rows,config);selected.clear();limit=9;$('#compare-count').textContent='0';$('#dirty').textContent='已确认。修改条件后请再次确认。';$('#message').hidden=true;const m=dataset.meta;$('#notice').textContent=`${m.synthetic?'演示数据 · 全部房源与片区均为虚构':'导入数据 · 尚需核验真实房源状态'}　/　来源：${m.source}　/　采集：${m.collected_at}`;$('#target').textContent=`通勤口径：${m.target} · ${m.mode}。更换目的地请导入新数据。`;$('#result-caption').textContent=`${m.target} · ${m.mode} · ${dataset.rows.length}条房源`;$('#stats').innerHTML=[['eligible','可推荐方案'],['pending','待核验房源'],['excluded','条件不符']].map(([k,t])=>`<div class="stat"><strong>${result[k].length.toString().padStart(2,'0')}</strong><span>${t}</span></div>`).join('');drawCards();drawData();drawExperiment();renderPendingList();storage.set('submission-housing-config',config);updateKeyChips();if(mapState.ready)renderMap().catch(e=>console.warn(e.message));}
function card(r,i){
  const ok=r.status==='eligible';const isSale=r.tenure==='sale';
  const priceHtml=r.cost===null?'待核验':(isSale?r.cost+' 万元':'¥'+r.cost)+(isSale?'<small> 总价</small>':'<small> / 月</small>');
  const sp=sellingPoints(r,config);
  const env=Array.isArray(r.amenities)&&r.amenities.length?r.amenities.join('、'):'配套待核验';
  const tenurePill=isSale?'<span class="pill" style="background:#f0e9f7;color:#6b46a3">购房</span>':'<span class="pill">租房</span>';
  const costDetail=isSale?`总价${r.price}万元，单价约${Math.round(r.price*10000/r.area)}元/㎡`:`租金${r.rent}元 + 固定费用${r.fees}元`;
  return `<article class="card"><div class="card-top"><div><div class="eyebrow">${ok?'MATCH '+String(i+1).padStart(2,'0'):'REVIEW'} / ${esc(r.id)}　${tenurePill}</div><h3>${esc(r.name)}</h3><div class="sub">${esc(r.district)} · ${esc(r.room)} · ${fmt(r.area,'㎡')}</div></div><div class="price">${priceHtml}</div></div><div class="card-metrics"><div><strong>${fmt(r.commute,' 分钟')}</strong><span>单程通勤</span></div><div><strong>${fmt(r.station,' 米')}</strong><span>到公共交通站点</span></div><div><strong>${r.elevator===null?'待核验':r.elevator?'有电梯':'无电梯'}</strong><span>${r.south===null?'朝向待核验':r.south?'朝南':'非朝南'}</span></div></div>${sp.length?`<div class="sell-points">${sp.map(s=>`<span class="sp">${esc(s)}</span>`).join('')}</div>`:''}<p class="env-line"><b>附近环境：</b>${esc(env)}${typeof r.station==='number'?' · 步行到站约'+r.station+'米':''}</p>${ok?`<div class="score-line"><span>综合匹配度 <small>／100</small></span><span class="score-number">${r.score.toFixed(1)}</span></div><div class="bars">${dimensions.map((k,j)=>`<div><small>${labels[k]}</small><div class="track"><div class="fill" style="width:${r.scores[j]*100}%"></div></div></div>`).join('')}</div>`:''}<div class="explanation">${esc(explain(r,config))}${r.source_url?`<br><a href="${esc(r.source_url)}" target="_blank" rel="noreferrer">原房源链接 ↗</a> · 状态待核验`:''}</div><div class="card-bottom"><span>${dataset.meta.synthetic?'模拟房源':'公开／导入记录'} · ${esc(dataset.meta.collected_at)}</span>${ok?`<label class="check"><input type="checkbox" data-select="${esc(r.id)}" ${selected.has(r.id)?'checked':''}> 加入对比</label>`:`<span class="pill">${r.status==='pending'?'需补充资料':'未进入评分'}</span>`}</div>${ok?`<details class="detail-line"><summary>查看评分依据</summary><p>${dimensions.map((k,j)=>`${labels[k]}：${(r.scores[j]*100).toFixed(1)}分 × ${(r.weights[j]*100).toFixed(1)}% = ${r.contributions[j].toFixed(2)}`).join('<br>')}</p><p>${costDetail}；配套：${esc(r.amenities?.join('、')||'无')}。分数接近时请结合原始指标判断。</p></details>`:''}</article>`;
}
function drawCards(){const rows=result[status];$('#cards').innerHTML=rows.length?rows.slice(0,limit).map(card).join(''):`<div class="empty"><h3>${status==='eligible'?'暂无符合条件的完整方案':'当前列表为空'}</h3><p>${status==='eligible'?'请检查待核验列表，或自行调整预算、通勤及必要条件，再确认筛选。系统不会自动放宽条件。':'所有房源已按已确认条件分类。'}</p></div>`;$('#more').hidden=limit>=rows.length;$$('[data-select]').forEach(e=>e.onchange=()=>{if(e.checked&&selected.size>=3){e.checked=false;toast('最多同时对比3套住房。');return;}e.checked?selected.add(e.dataset.select):selected.delete(e.dataset.select);$('#compare-count').textContent=selected.size;});}
function comparison(){const rows=result.eligible.filter(x=>selected.has(x.id));if(!rows.length){toast('请先勾选1至3个候选住房。');return;}const isSale=config.tenure==='sale';const keys=[[isSale?'房屋总价':'月固定支出',r=>isSale?r.cost+'万元':r.cost+'元'],['单程通勤',r=>r.commute+'分钟'],['到站距离',r=>r.station+'米'],['面积',r=>fmt(r.area,'㎡')],['电梯',r=>r.elevator===null?'未知':r.elevator?'有':'无'],['配套',r=>r.amenities?.join('、')||'无'],['总分',r=>r.score.toFixed(2)],...dimensions.map((k,j)=>[labels[k]+'贡献',r=>r.contributions[j].toFixed(2)+'分'])];$('#comparison').innerHTML=`<div class="table-scroll"><table><thead><tr><th>比较维度</th>${rows.map(r=>`<th>${esc(r.name)}</th>`).join('')}</tr></thead><tbody>${keys.map(([t,fn])=>`<tr><td>${t}</td>${rows.map(r=>`<td>${esc(fn(r))}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="fine">对比基于当前已确认条件。权重相同时，分数差异主要由实际指标差异产生。</p>`;$('#compare-dialog').showModal();}
// 数据表：租房只显示月租、购房只显示总价；状态列附具体缺失项
function drawData(){const q=$('#data-search').value.trim().toLowerCase();const rows=dataset.rows.filter(r=>[r.id,r.name,r.district].some(x=>x.toLowerCase().includes(q)));$('#data-caption').textContent=`当前数据集 · ${rows.length} / ${dataset.rows.length}条`;const allRanked=result?[...result.eligible,...result.pending,...result.excluded]:[];const head=['编号／名称','类型','片区／户型','月租金(租房)','总价(万元·购房)','通勤 分钟','到站 米','距目标','配套','核验状态'];$('#data-table').innerHTML='<thead><tr>'+head.map(t=>`<th>${t}</th>`).join('')+'</tr></thead><tbody>'+rows.slice(0,500).map(r=>{const x=allRanked.find(a=>a.id===r.id);const st=x?{eligible:'可推荐',excluded:'条件不符',pending:'待核验'}[x.status]:'其他类型';return `<tr><td>${esc(r.id)}<br><small>${esc(r.name)}</small></td><td>${r.tenure==='sale'?'购房':'租房'}</td><td>${esc(r.district)}<br>${esc(r.room)}</td><td>${r.tenure==='sale'?'—':fmt(r.rent)}</td><td>${r.tenure==='sale'?fmt(r.price):'—'}</td><td>${fmt(r.commute)}</td><td>${fmt(r.station)}${r.metroName?'<br><small>'+esc(r.metroName)+'</small>':''}</td><td>${r.distKm===undefined?'—':r.distKm+' km'}${r.outOfRange?'<br><small>超出半径</small>':''}</td><td>${r.amenities===null?'待核验':esc(r.amenities.join('、')||'无')}</td><td>${st}${x&&x.reasons&&x.reasons.length?'<br><small style="color:#869083">'+esc(x.reasons.join('、'))+'</small>':''}</td></tr>`;}).join('')+'</tbody>';}
function cfgWithWeights(w){const c={...config};if(config.tenure==='sale')c.saleWeights=w;else c.rentWeights=w;return c;}
function experimentCohort(){return rank(dataset.rows,cfgWithWeights([1,1,1,1,1])).eligible;}
function experimentData(){const ids=new Set(experimentCohort().map(r=>r.id));const cohort=dataset.rows.filter(r=>ids.has(r.id));const balancedW=config.tenure==='sale'?PRESETS_BY.sale.balanced:PRESETS_BY.rent.balanced;return [{name:'成本排序',rows:experimentCohort().slice().sort((a,b)=>a.cost-b.cost||a.id.localeCompare(b.id))},{name:'固定权重',rows:rank(cohort,cfgWithWeights(balancedW)).eligible},{name:'个性化权重',rows:rank(cohort,config).eligible}];}
function sensitivity(){const wkey=config.tenure==='sale'?'saleWeights':'rentWeights';const base=normalizeWeights(config[wkey]);return dimensions.flatMap((k,i)=>[-.05,.05].map(delta=>{const weights=base.map((x,j)=>j===i?Math.max(0,x+delta):x);return {dimension:labels[k],change:delta>0?'+5个百分点':'-5个百分点',top:rank(dataset.rows,cfgWithWeights(weights)).eligible.slice(0,3).map(r=>r.id)};}));}
function budgetScenarios() {
  const field = config.tenure === 'sale' ? 'saleBudget' : 'budget';
  return [0.8, 0.9, 1, 1.1, 1.2].map(ratio => {
    const budget = Math.max(0.01, Math.round(config[field] * ratio * 100) / 100);
    const {eligible, pending, excluded} = rank(dataset.rows, {...config, [field]: budget});
    return {budget, eligible: eligible.length, pending: pending.length, excluded: excluded.length};
  });
}
function drawExperiment(){
  const unit = config.tenure === 'sale' ? '万元' : '元/月';
  $('#budget-scenarios').innerHTML = '<thead><tr><th>预算（'+unit+'）</th><th>可推荐</th><th>待核验</th><th>已排除</th></tr></thead><tbody>' +
    budgetScenarios().map(r => '<tr><td>'+r.budget+'</td><td>'+r.eligible+'</td><td>'+r.pending+'</td><td>'+r.excluded+'</td></tr>').join('')+'</tbody>';
const groups=experimentData();$('#experiment').innerHTML=`<div class="experiment-grid">${groups.map((g,i)=>`<article class="panel"><span class="step">0${i+1}</span><h3>${g.name}</h3><ol>${g.rows.slice(0,3).map(r=>`<li>${esc(r.name)}<br><small>${r.cost}${unit} / ${r.commute}分钟</small></li>`).join('')||'暂无可比较样本'}</ol><p class="fine">共同完整候选集合：${g.rows.length}条</p></article>`).join('')}</div>`;$('#sensitivity').innerHTML='<thead><tr><th>调整维度</th><th>调整</th><th>前3名房源编号</th></tr></thead><tbody>'+sensitivity().map(x=>`<tr><td>${x.dimension}</td><td>${x.change}</td><td>${esc(x.top.join(' → ')||'无')}</td></tr>`).join('')+'</tbody>';$('#trial-count').textContent=`当前设备已保存 ${trials.length} 条匿名记录。` ;}
function csvMinTemplate(){
  const head=['小区','租金','户型','面积','片区','地址','链接'];
  const sample=['示例小区（请替换）','2500','一居室','35','闵行区','上海市闵行区东川路500号','https://example.com/listing/1'];
  download('房源采集精简模板.csv','\uFEFF'+head.join(',')+'\r\n'+sample.map(csvEscape).join(','),'text/csv;charset=utf-8');
}
function csvTemplate(){const cols=['id','name','tenure','district','room','rent','fees','price','commute','station','area','elevator','south','amenities'];const row=demo.rows[0];download('房源导入模板.csv','\uFEFF'+cols.join(',')+'\r\n'+cols.map(k=>csvEscape(k==='amenities'?row[k].join('|'):row[k])).join(','),'text/csv;charset=utf-8');}
/* ================== 地图选址模块（3D 高德 / 2D Leaflet 双引擎） ================== */
const MAP_KEY_STORE='submission-map-keys';
const getMapKeys=()=>storage.get(MAP_KEY_STORE,{key:'',secret:''});
const saveMapKeys=v=>storage.set(MAP_KEY_STORE,v);
const DEFAULT_TARGET={name:'华东师范大学闵行校区正门',lng:121.453720,lat:31.031449,address:'上海市闵行区东川路500号',city:'上海',precise:true};
let targetPoint={...DEFAULT_TARGET};
let currentCityName='上海';
function currentCityMeta(){return CITY_TABLE.find(c=>c.city===currentCityName)||CITY_TABLE[1];}
// 内置真实 POI（GCJ-02 坐标，来源：高德地名库与上海公开地名数据）
const LOCAL_POIS={
  metro:[
    {name:'紫竹高新区站 · 15号线',lng:121.451221,lat:31.023190},
    {name:'永德路站 · 15号线',lng:121.443203,lat:31.039147}
  ],
  mall:[
    {name:'吴泾宝龙广场',lng:121.451130,lat:31.038053},
    {name:'满天星生活广场',lng:121.444369,lat:31.038590}
  ],
  bus:[
    {name:'莲花南路永德路公交站',lng:121.44355,lat:31.03975},
    {name:'剑川路莲花南路公交站',lng:121.44520,lat:31.03680},
    {name:'曹家塘路永德路公交站',lng:121.44230,lat:31.04130},
    {name:'东川路莲花南路公交站',lng:121.45160,lat:31.02530}
  ],
  community:[
    {name:'永德宝邸北区',lng:121.441807,lat:31.043411},
    {name:'虹梅新苑北区',lng:121.456480,lat:31.043252},
    {name:'紫竹半岛',lng:121.465711,lat:31.025751}
  ]
};
const COMMUNITY_GEO=[...LOCAL_POIS.community,
  {name:'万乐城',lng:121.445826,lat:31.038680},
  {name:'塘泾南苑',lng:121.446250,lat:31.041834},
  {name:'塘泾北苑',lng:121.444821,lat:31.044076},
  {name:'新华小区',lng:121.466901,lat:31.039191},
  {name:'双柏小区',lng:121.472087,lat:31.045040},
  {name:'永德小区',lng:121.465421,lat:31.044484},
  {name:'枫桦景苑',lng:121.462098,lat:31.042823},
  {name:'现代苑',lng:121.466994,lat:31.037146},
  {name:'万科花园小城',lng:121.470458,lat:31.039429},
  {name:'氯碱小区',lng:121.476225,lat:31.045102},
  {name:'虹梅景苑',lng:121.451268,lat:31.043734},
  {name:'虹梅新苑',lng:121.456480,lat:31.043252},
  {name:'嘉怡水岸',lng:121.465306,lat:31.034787},
  {name:'广南星园',lng:121.463125,lat:31.036983},
  {name:'新黄浦筑梦城',lng:121.436615,lat:31.037457},
  {name:'吴泾宝龙广场',lng:121.451130,lat:31.038053},
  {name:'永德宝邸',lng:121.441807,lat:31.043411}
];
const KNOWN_DISTRICT_CENTER={'吴泾':[121.454904,31.03885]};
const STATUS_COLOR={eligible:'#2f7d5b',pending:'#c07a2b',excluded:'#9aa49d'};
const POI_META={metro:['M','#2b6cb0'],bus:['公','#3f9d63'],mall:['商','#8b5cf6']};
const POI_LABEL={metro:'地铁站点',bus:'公交车站',mall:'商业配套'};
const mapState={engine:null,adapter:null,mode:'',ready:false,
  layers:{house:true,mall:true,metro:true,bus:true,circle:true},
  points:[],markerLayers:{house:[],mall:[],metro:[],bus:[],target:null,circle:[]},
  markerById:{},routeLayers:[],geoCache:{},geocoder:null};
let mapBooted=false;
function mapHash(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return Math.abs(h>>>0);}
function loadMapScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(Error('网络脚本加载失败'));document.head.appendChild(s);});}
function loadMapCss(href){const l=document.createElement('link');l.rel='stylesheet';l.href=href;document.head.appendChild(l);}
// ---- 坐标解析 ----
function localCoordOf(row){if(!row.name)return null;for(const c of COMMUNITY_GEO){if(row.name.includes(c.name))return{lng:c.lng,lat:c.lat,synthetic:false};}return null;}
function rowCity(row){
  const hay=(row.name||'')+' '+(row.district||'');
  return CITY_TABLE.find(c=>hay.includes(c.city))||null;
}
function fallbackCoord(row){
  const cm=rowCity(row);
  const base=KNOWN_DISTRICT_CENTER[row.district]||(cm?[cm.lng,cm.lat]:[targetPoint.lng,targetPoint.lat]);
  const seed=mapHash(row.id||row.name),ang=(seed%360)*Math.PI/180,r=0.005+(seed%17)/17*0.016;
  return{lng:base[0]+Math.cos(ang)*r*0.9,lat:base[1]+Math.sin(ang)*r,synthetic:true};
}
function geocodeOne(address,city){return new Promise(res=>{
  const geocoder=new AMap.Geocoder({city:city||currentCityName,radius:1000});
  geocoder.getLocation(address,(st,result)=>{
    if(st==='complete'&&result.geocodes&&result.geocodes.length){const g=result.geocodes[0];res({lng:g.location.lng,lat:g.location.lat,synthetic:false});}else res(null);
  });});}
async function onlineGeocode(rows){for(const r of rows){const cm=rowCity(r);const g=await geocodeOne(`${r.name} ${r.district}`,cm?cm.city:currentCityName);if(g)mapState.geoCache[r.id]=g;await new Promise(x=>setTimeout(x,230));}}
async function resolvePoints(){
  const rankedMap={};
  result&&[...result.eligible,...result.pending,...result.excluded].forEach(r=>rankedMap[r.id]=r);
  const out=[],needGeo=[],isSynSet=dataset.meta.synthetic;
  for(const row of dataset.rows){
    const ranked=rankedMap[row.id];
    let g=mapState.geoCache[row.id]||localCoordOf(row);
    if(g)mapState.geoCache[row.id]=g;else if(!isSynSet)needGeo.push(row);
    out.push({...row,
      city:(rowCity(row)||{}).city||currentCityName,
      status:ranked?ranked.status:'pending',
      score:ranked?ranked.score:undefined,
      scores:ranked?ranked.scores:undefined,
      contributions:ranked?ranked.contributions:undefined,
      coord:g?{...g}:null,synthetic:g?g.synthetic:false});
  }
  if(mapState.mode==='3d'&&needGeo.length&&window.AMap)await onlineGeocode(needGeo);
  out.forEach(o=>{if(!o.coord){o.coord=mapState.geoCache[o.id]?{...mapState.geoCache[o.id]}:fallbackCoord(o);o.synthetic=o.coord.synthetic;}});
  // 同坐标多房源（同一小区）做楼座级微偏移
  const groups={};
  out.forEach(o=>{const k=o.coord.lng.toFixed(6)+','+o.coord.lat.toFixed(6);(groups[k]=groups[k]||[]).push(o);});
  Object.values(groups).forEach(g=>{if(g.length>1)g.forEach((o,i)=>{const a=i*2.4,r=0.00065+(i%3)*0.00035;o.coord={lng:o.coord.lng+Math.cos(a)*r,lat:o.coord.lat+Math.sin(a)*r,synthetic:o.synthetic};});});
  return out;
}
// ---- 引擎初始化 ----
async function initAmapEngine(){
  await loadAmapSDK();
  return await new Promise((res,rej)=>{
    let done=false;
    const map=new AMap.Map('map-canvas',{viewMode:'3D',pitch:46,rotation:0,zoom:14,zooms:[3,20],
      center:[targetPoint.lng,targetPoint.lat],showBuildingBlock:true,showLabel:true});
    map.on('complete',()=>{if(done)return;done=true;map.addControl(new AMap.Scale());res(map);});
    setTimeout(()=>{if(!done){done=true;rej(Error('地图初始化超时，请检查 Key、安全密钥与网络'));}},14000);
  });
}
async function initLeafletEngine(){
  loadMapCss('https://fastly.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css');
  await loadMapScript('https://fastly.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js');
  if(!window.L)throw Error('Leaflet 加载失败');
  const map=L.map('map-canvas',{center:[targetPoint.lat,targetPoint.lng],zoom:14,minZoom:3,maxZoom:18,fadeAnimation:false});
  L.tileLayer('https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}',
    {subdomains:['1','2','3','4'],maxZoom:18,attribution:'底图 © 高德地图'}).addTo(map);
  return map;
}
function buildMapAdapter(mode,engine){
  if(mode==='3d'){
    const info=new AMap.InfoWindow({offset:new AMap.Pixel(0,-30),autoMove:true});
    mapState.adapter={
      marker(lng,lat,html){const m=new AMap.Marker({position:[lng,lat],content:html,anchor:'bottom-center'});engine.add(m);return m;},
      circle(lng,lat,r,color,op,fill){const c=new AMap.Circle({center:[lng,lat],radius:r,strokeColor:color,strokeWeight:1.6,strokeOpacity:op,fillColor:color,fillOpacity:fill});engine.add(c);return c;},
      line(arr,color,weight){const p=new AMap.Polyline({path:arr,strokeColor:color,strokeWeight:weight||5,strokeOpacity:.9,lineJoin:'round'});engine.add(p);return p;},
      remove(o){engine.remove(o);},
      fit(){engine.setFitView(null,false,[70,60,100,400]);},
      pan(lng,lat){engine.setZoomAndCenter(16,[lng,lat]);},
      openInfo(lng,lat,html){info.setContent(html);info.open(engine,new AMap.LngLat(lng,lat));},
      flyChina(){engine.setZoomAndCenter(4,[104,35.5]);}
    };
  }else{
    mapState.adapter={
      marker(lng,lat,html){const ic=L.divIcon({html,className:'',iconSize:[28,30],iconAnchor:[14,30]});return L.marker([lat,lng],{icon:ic}).addTo(engine);},
      circle(lng,lat,r,color,op,fill){return L.circle([lat,lng],{radius:r,color,weight:1.6,opacity:op,fillColor:color,fillOpacity:fill,interactive:false}).addTo(engine);},
      line(arr,color,weight){return L.polyline(arr.map(p=>[p[1],p[0]]),{color,weight:weight||5,opacity:.9}).addTo(engine);},
      remove(o){engine.removeLayer(o);},
      fit(pts){if(pts.length===1)engine.setView([pts[0][1],pts[0][0]],15);else engine.fitBounds(L.latLngBounds(pts.map(p=>[p[1],p[0]])).pad(.08));},
      pan(lng,lat){engine.setView([lat,lng],16);},
      openInfo(m){m.openPopup();},
      flyChina(){engine.setView([35.5,104],4);}
    };
  }
}
// ---- 图标与信息窗 ----
function houseIconHtml(row){
  const label=row.rent===null?'?':(row.rent>=10000?Math.round(row.rent/1000)+'k':row.rent);
  return `<div class="map-pin" style="--pin:${STATUS_COLOR[row.status]||'#666'}"><span>${label}</span></div>`;
}
function poiIconHtml(ch,color,target){return `<div class="poi-bubble${target?' target':''}" style="--pin:${color}">${ch}</div>`;}
function housePopupHtml(row){
  const isSale=row.tenure==='sale';
  let h=`<div class="map-popup"><h4>${esc(row.name)}</h4><p class="mp-sub">${esc(row.district)} · ${esc(row.room)} · ${fmt(row.area,'㎡')}</p>`;
  h+='<div class="mp-grid">'+(isSale?'<span>房屋总价</span><b>'+fmt(row.price,row.price?' 万元':'')+'</b>':'<span>月租金</span><b>'+fmt(row.rent,row.rent?'元':'')+'</b>');
  h+='<span>单程通勤</span><b>'+fmt(row.commute,row.commute?'分钟':'')+'</b><span>到站距离</span><b>'+fmt(row.station,row.station?'米':'')+'</b><span>电梯/朝向</span><b>'+(row.elevator===null?'待核验':row.elevator?'有电梯':'无电梯')+' · '+(row.south===null?'待核验':row.south?'朝南':'非朝南')+'</b></div>';
  if(row.amenities&&row.amenities.length)h+='<p class="mp-sub">配套：'+esc(row.amenities.join('、'))+'</p>';
  const sp=sellingPoints(row,config);
  if(sp.length)h+='<p class="mp-sub">卖点：'+sp.map(esc).join('、')+'</p>';
  if(row.status==='eligible')h+=`<p class="mp-score">综合匹配度 ${row.score.toFixed(1)} / 100</p>`;
  if(row.synthetic)h+='<p class="mp-warn">示意位置：数据缺少真实地址，导入真实地址或配置 Key 后可自动精确定位</p>';
  if(mapState.mode==='3d')h+=`<button class="mp-route" type="button" data-route="${esc(row.id)}">查询到目的地公交路线</button>`;
  return h+'</div>';
}
// ---- 渲染 ----
function clearMapMarkers(){
  ['house','mall','metro','bus'].forEach(k=>{mapState.markerLayers[k].forEach(m=>mapState.adapter.remove(m));mapState.markerLayers[k]=[];});
  mapState.markerLayers.circle.forEach(c=>mapState.adapter.remove(c));mapState.markerLayers.circle=[];
  if(mapState.markerLayers.target){mapState.adapter.remove(mapState.markerLayers.target);mapState.markerLayers.target=null;}
  mapState.routeLayers.forEach(l=>mapState.adapter.remove(l));mapState.routeLayers=[];
  mapState.markerById={};
}
function addHouseMarker(row){
  const m=mapState.adapter.marker(row.coord.lng,row.coord.lat,houseIconHtml(row)),html=housePopupHtml(row);
  if(mapState.mode==='3d')m.on('click',()=>mapState.adapter.openInfo(row.coord.lng,row.coord.lat,html));else m.bindPopup(html);
  mapState.markerLayers.house.push(m);mapState.markerById[row.id]=m;
}
const POI_KEYWORD={metro:'地铁站',bus:'公交车站',mall:'商场'};
function searchNearby(keyword,radius){
  return new Promise(res=>{
    if(!window.AMap){res([]);return;}
    const ps=new AMap.PlaceSearch({pageSize:12,page:1});
    ps.searchNearBy(keyword,[targetPoint.lng,targetPoint.lat],radius,(st,result)=>{
      if(st==='complete'&&result.poiList&&result.poiList.pois)
        res(result.poiList.pois.filter(p=>p.location).map(p=>({name:p.name,lng:p.location.lng,lat:p.location.lat})));
      else res([]);
    });
  });
}
async function addPoiLayer(type){
  const[ch,color]=POI_META[type];
  let pois=[];
  if(mapState.mode==='3d'&&window.AMap)pois=await searchNearby(POI_KEYWORD[type],type==='mall'?5000:3000);
  else if(currentCityName==='上海')pois=LOCAL_POIS[type];
  pois.forEach(p=>{
    const m=mapState.adapter.marker(p.lng,p.lat,poiIconHtml(ch,color));
    const html=`<div class="map-popup"><h4>${esc(p.name)}</h4><p class="mp-sub">${POI_LABEL[type]}</p></div>`;
    if(mapState.mode==='3d')m.on('click',()=>mapState.adapter.openInfo(p.lng,p.lat,html));else m.bindPopup(html);
    mapState.markerLayers[type].push(m);
  });
}
function addTargetMarker(){
  const m=mapState.adapter.marker(targetPoint.lng,targetPoint.lat,poiIconHtml('终','#d94848',true));
  const html=`<div class="map-popup"><h4>${esc(targetPoint.name)}</h4><p class="mp-sub">通勤统一终点${targetPoint.address?' · '+esc(targetPoint.address):''}</p></div>`;
  if(mapState.mode==='3d')m.on('click',()=>mapState.adapter.openInfo(targetPoint.lng,targetPoint.lat,html));else m.bindPopup(html);
  mapState.markerLayers.target=m;
}
function drawCommuteCircles(){
  // 15/30/45 分钟三档；公交综合等效速度按 400 米/分钟估算，为距离示意而非真实等时圈
  [15,30,45].forEach((min,i)=>{mapState.markerLayers.circle.push(mapState.adapter.circle(targetPoint.lng,targetPoint.lat,min*400,'#2b6cb0',.55-i*.16,.11-i*.03));});
}
async function renderMap(){
  if(!mapState.ready)return;
  mapState.points=await resolvePoints();
  clearMapMarkers();
  const scoped=mapState.points.filter(p=>p.city===currentCityName&&p.tenure===config.tenure);
  if(mapState.layers.house)scoped.forEach(addHouseMarker);
  if(mapState.layers.mall)await addPoiLayer('mall');
  if(mapState.layers.metro)await addPoiLayer('metro');
  if(mapState.layers.bus)await addPoiLayer('bus');
  addTargetMarker();
  if(mapState.layers.circle)drawCommuteCircles();
  const pts=scoped.filter(p=>p.coord).map(p=>[p.coord.lng,p.coord.lat]);
  pts.push([targetPoint.lng,targetPoint.lat]);
  mapState.adapter.fit(pts);
  updateMapList(scoped);
}
function updateMapList(scoped){
  const list=scoped||mapState.points;
  const priceTxt=r=>r.tenure==='sale'?(r.price?r.price+'万':'待核验'):(r.rent?r.rent+'元':'待核验');
  let html=`<div class="ml-head">${currentCityName} · ${TENURE_LABEL[config.tenure]} ${list.length} 条</div>`;
  if(mapState.mode==='2d'&&currentCityName!=='上海')html+=`<div class="ml-hint">2D 零配置模式仅内置上海周边 POI；配置高德 Key 后可在任意城市真实检索地铁、公交与商圈</div>`;
  html+=list.slice(0,50).map(r=>`<button class="ml-item" type="button" data-id="${esc(r.id)}"><i style="background:${STATUS_COLOR[r.status]||'#888'}"></i><span>${esc(r.name)}</span><em>${priceTxt(r)}</em></button>`).join('');
  $('#map-list').innerHTML=html;
  $('#map-list').querySelectorAll('.ml-item').forEach(b=>b.onclick=()=>{
    const r=list.find(x=>x.id===b.dataset.id)||mapState.points.find(x=>x.id===b.dataset.id);if(!r||!r.coord)return;
    mapState.adapter.pan(r.coord.lng,r.coord.lat);
    setTimeout(()=>{if(mapState.mode==='3d')mapState.adapter.openInfo(r.coord.lng,r.coord.lat,housePopupHtml(r));else{const m=mapState.markerById[r.id];if(m)m.openPopup();}},380);
  });
}
// ---- 启动 / 销毁 / 切换 ----
function showMapBoot(msg,error){
  const boot=$('#map-boot');boot.hidden=false;
  boot.querySelector('.boot-card').classList.toggle('error',!!error);
  $('#boot-title').textContent=error?'地图暂时不可用':'地图加载中';
  $('#boot-msg').textContent=msg;
}
function hideMapBoot(){$('#map-boot').hidden=true;}
async function bootWith(mode){
  mapState.mode=mode;
  mapState.engine=mode==='3d'?await initAmapEngine():await initLeafletEngine();
  buildMapAdapter(mode,mapState.engine);
  mapState.ready=true;updateMapBadge();await renderMap();
}
async function ensureMap(){
  if(mapBooted)return;
  mapBooted=true;
  const mode=getMapKeys().key?'3d':'2d';
  showMapBoot(mode==='3d'?'正在启动高德 3D 地图…':'正在启动零配置 2D 地图（无需 Key）…');
  try{await bootWith(mode);hideMapBoot();}
  catch(e){
    if(mode==='3d'){showMapBoot('3D 启动失败（'+e.message+'），正在切换零配置 2D…');
      try{await bootWith('2d');hideMapBoot();}catch(e2){showMapBoot(e2.message,true);}}
    else showMapBoot(e.message,true);
  }
}
function destroyMapEngine(){
  if(!mapState.ready)return;
  try{mapState.mode==='3d'?mapState.engine.destroy():mapState.engine.remove();}catch{}
  mapState.ready=false;mapState.engine=null;mapState.adapter=null;
  mapState.markerLayers={house:[],mall:[],metro:[],bus:[],target:null,circle:[]};
  mapState.markerById={};mapState.routeLayers=[];
}
async function restartMapEngine(mode){
  showMapBoot(mode==='3d'?'正在启动高德 3D 地图…':'正在切换零配置 2D 地图…');
  destroyMapEngine();
  try{await bootWith(mode);hideMapBoot();}
  catch(e){if(mode==='3d'){showMapBoot('3D 失败，回退 2D…');try{await bootWith('2d');hideMapBoot();}catch(e2){showMapBoot(e2.message,true);}}else showMapBoot(e.message,true);}
}
function updateMapBadge(){
  $('#map-mode-badge').textContent=mapState.mode==='3d'?'3D 高德':'2D 零配置';
  $('#map-switch').textContent=mapState.mode==='3d'?'切换 2D':'切换 3D';
}
// ---- 公交路线规划 ----
function mapTransfer(row){return new Promise((res,rej)=>{
  const t=new AMap.Transfer({city:currentCityName});
  t.search(new AMap.LngLat(row.coord.lng,row.coord.lat),new AMap.LngLat(targetPoint.lng,targetPoint.lat),(st,result)=>{
    if(st==='complete'&&result.plans&&result.plans.length)res(result.plans[0]);else rej(Error('未找到公交方案'));
  });});}
async function showMapRoute(id){
  const row=mapState.points.find(x=>x.id===id);if(!row)return;
  mapState.routeLayers.forEach(l=>mapState.adapter.remove(l));mapState.routeLayers=[];
  try{
    toast('正在查询公交路线…');
    const plan=await mapTransfer(row);
    (plan.segments||[]).forEach(sg=>{
      const path=[];
      if(sg.walking&&sg.walking.path)path.push(...sg.walking.path);
      if(sg.transit&&sg.transit.path)path.push(...sg.transit.path);
      if(path.length)mapState.routeLayers.push(mapState.adapter.line(path,sg.transit?'#2b6cb0':'#c07a2b',sg.transit?5:3));
    });
    const d=plan.distance?Math.round(plan.distance/100)/10+' km':'';
    const mins=Number.isFinite(Number(plan.time))?Math.max(1,Math.round(Number(plan.time)/60)):'?';
    toast('公交方案：约'+mins+'分钟'+(d?'，'+d:''));
  }catch(e){toast('路线查询失败：'+e.message);}
}
function bindMapUI(){
  $$('[data-layer]').forEach(cb=>cb.onchange=()=>{mapState.layers[cb.dataset.layer]=cb.checked;renderMap().catch(e=>toast(e.message));});
  $('#map-key-btn').onclick=()=>{const k=getMapKeys();$('#mk-key').value=k.key;$('#mk-secret').value=k.secret;$('#map-key-dialog').showModal();};
  $('#mk-cancel').onclick=()=>$('#map-key-dialog').close();
  $('#mk-clear').onclick=()=>{saveMapKeys({key:'',secret:''});$('#mk-key').value='';$('#mk-secret').value='';$('#map-key-dialog').close();amapSDK=null;updateKeyChips();toast('已清除本机保存的高德 Key，补全与 3D 将不可用');if(mapState.ready&&mapState.mode==='3d')restartMapEngine('2d').catch(()=>{});};
  $('#mk-save').onclick=async()=>{
    const key=$('#mk-key').value.trim(),secret=$('#mk-secret').value.trim();
    saveMapKeys({key,secret});$('#map-key-dialog').close();
    amapSDK=null;updateKeyChips();
    if(!key){toast('已清除 Key，继续使用 2D 模式与手工录入');return;}
    if(!mapBooted){toast('已保存 Key：补全立即可用，地图 3D 在进入“地图选址”时启用。');return;}
    await restartMapEngine('3d');
  };
  $('#map-china').onclick=()=>{if(mapState.ready)mapState.adapter.flyChina();};
  $('#map-switch').onclick=async()=>{
    const next=mapState.mode==='3d'?'2d':'3d';
    if(next==='3d'&&!getMapKeys().key){const k=getMapKeys();$('#mk-key').value=k.key;$('#mk-secret').value=k.secret;$('#map-key-dialog').showModal();return;}
    await restartMapEngine(next);
  };
  document.addEventListener('click',e=>{const b=e.target.closest('[data-route]');if(b)showMapRoute(b.dataset.route);});
}
bindMapUI();
// ---- 全国目标地理编码（通用，不限城市） ----
function geocodeAddress(city,address){
  return new Promise(res=>{
    if(!window.AMap){res(null);return;}
    const geo=new AMap.Geocoder({city:city||'',radius:1000});
    geo.getLocation((city||'')+' '+(address||''),(st,result)=>{
      if(st==='complete'&&result.geocodes&&result.geocodes.length){const g=result.geocodes[0];res({lng:g.location.lng,lat:g.location.lat,formatted:g.formattedAddress});}else res(null);
    });
  });
}
function applyTenure(tenure){
  if(config.tenure===tenure)return;
  config.tenure=tenure;
  labels={...LABELS_BY[tenure]};presets={...PRESETS_BY[tenure]};
  $$('#tenure-switch button').forEach(b=>b.classList.toggle('active',b.dataset.tenure===tenure));
  $('#wrap-budget').hidden=tenure==='sale';
  $('#wrap-saleBudget').hidden=tenure!=='sale';
  status='eligible';$$('[data-status]').forEach(b=>b.classList.toggle('selected',b.dataset.status===status));
  fillForm(config);update();
}
async function locateTarget(){
  const city=$('#target-city').value;const address=$('#target-address').value.trim();
  currentCityName=city;
  let g=null;
  if(address&&hasKey()){
    try{await loadAmapSDK();}catch(e){toast('高德接口不可用：'+e.message);}
    if(window.AMap){try{g=await geocodeAddress(city,address);}catch(e){}}
  }
  if(g){
    targetPoint={name:address||(city+'通勤目标'),lng:g.lng,lat:g.lat,address:g.formatted||(city+address),city,precise:true};
    $('#target-status').textContent='已精确定位：'+targetPoint.address+'（'+g.lng.toFixed(5)+'，'+g.lat.toFixed(5)+'）';
  }else{
    const cm=CITY_TABLE.find(c=>c.city===city)||CITY_TABLE[1];
    targetPoint={name:address||(city+'·通勤目标'),lng:cm.lng,lat:cm.lat,address:city+'（市中心近似坐标）',city,precise:false};
    const why=address?(hasKey()?'未检索到该地址，':'详细地址需配置高德 Key 才能精确编码，'):'未填详细地址，';
    $('#target-status').textContent=why+'当前仅定位到'+city+'城市中心（'+cm.lng.toFixed(4)+'，'+cm.lat.toFixed(4)+'）。中心点不能参与通勤计算，请配置 Key 后重新定位。';
  }
  storage.set('submission-housing-target',targetPoint);
  updateKeyChips();
  update();
}
function show(view){
  $$('.view').forEach(x=>x.hidden=x.id!=='view-'+view);
  $$('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
  const heroEl=document.querySelector('.hero');
  const ctxEl=document.querySelector('#target-panel');
  const noticeEl=$('#notice');
  if(heroEl)heroEl.hidden=view==='map';
  if(ctxEl)ctxEl.hidden=view==='map';
  if(noticeEl)noticeEl.hidden=view==='map';
  if(view==='map'){
    window.scrollTo({top:0});
    ensureMap();
    setTimeout(()=>{if(mapState.ready&&mapState.mode==='2d')mapState.engine.invalidateSize();},120);
  }
}
function setupTargetUI(){
  $('#target-city').innerHTML=CITY_NAMES.map(c=>`<option${c===(targetPoint.city||'上海')?' selected':''}>${c}</option>`).join('');
  $$('#tenure-switch button').forEach(b=>b.onclick=()=>applyTenure(b.dataset.tenure));
  $('#target-locate').onclick=()=>{locateTarget().catch(e=>toast(e.message));};
  $('#target-city').onchange=e=>{
    currentCityName=e.target.value;
    if(targetPoint.city&&targetPoint.city!==currentCityName){targetPoint={...targetPoint,precise:false,city:currentCityName};$('#target-status').textContent='已切换城市，请重新“定位目标”。';updateKeyChips();}
  };
  $('#target-key').onclick=()=>openKeyDialog();
  const kg=$('#key-guide-open');if(kg)kg.onclick=()=>openKeyDialog();
  $('#target-poi').onclick=()=>previewCommunities().catch(e=>toast(e.message));
  $('#target-status').textContent=targetPoint.precise?('当前目标：'+targetPoint.name+'（'+targetPoint.lng.toFixed(4)+'，'+targetPoint.lat.toFixed(4)+'）'):('当前目标：'+targetPoint.name+'（尚未精确，配置高德 Key 后重新定位）');
  updateKeyChips();
}
/* ================== 数据补全：只补空缺（高德） ================== */
const ENRICH_CACHE_KEY='submission-housing-enrich-cache-v1';
let enrichCache={};try{const c=storage.get(ENRICH_CACHE_KEY,{});if(c&&typeof c==='object')enrichCache=c;}catch{}
for(const k of Object.keys(enrichCache)){const v=enrichCache[k];if(v&&Number.isFinite(v.commute)&&v.commute>600)delete v.commute;}
const enrichState={running:false,cancel:false,done:0,total:0,ok:0,fail:0,log:[]};
let amapSDK=null;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function hasKey(){try{return !!getMapKeys().key;}catch{return false;}}
function openKeyDialog(){const k=getMapKeys();$('#mk-key').value=k.key;$('#mk-secret').value=k.secret;$('#map-key-dialog').showModal();}
function updateKeyChips(){
  const on=hasKey();
  for(const id of ['#key-chip','#enrich-key-chip']){const el=$(id);if(!el)continue;el.textContent=on?'Key 已配置':'Key 未配置';el.className='chip '+(on?'ok':'warn');}
  const tc=$('#target-chip');
  if(tc){tc.textContent='目标：'+(targetPoint.precise?targetPoint.name:(targetPoint.name||'未定位')+'（未精确）');tc.className='chip '+(targetPoint.precise?'ok':'warn');}
  const ec=$('#enrich-target-chip');
  if(ec){ec.textContent='目标：'+(targetPoint.precise?targetPoint.name:'未精确定位');ec.className='chip '+(targetPoint.precise?'ok':'warn');}
  const et=$('#enrich-target-text');
  if(et)et.value=targetPoint.precise?((targetPoint.name||'')+' · '+(targetPoint.address||'')):'未精确定位：请配置 Key 并在页首点击“定位目标”';
  updateEnrichCount();
}
function updateEnrichCount(){
  const el=$('#enrich-count-chip');if(!el||!dataset)return;
  const n=dataset.rows.filter(r=>needsEnrich(r)).length;
  el.textContent=n+' 条可补全';el.className='chip '+(n?'ok':'');
}
function needsEnrich(r){
  return !Number.isFinite(r.lng)||!Number.isFinite(r.lat)||r.district==='未标注'||r.commute===null||r.station===null||r.amenities===null;
}
function missingFieldsOf(r){
  const out=[];
  if(importMode==='key'){
    if(!Number.isFinite(r.lng)||!Number.isFinite(r.lat))out.push('坐标');
    if(r.district==='未标注')out.push('片区');
  }
  if(r.commute===null)out.push('通勤');
  if(r.station===null)out.push('站点距离');
  if(r.amenities===null)out.push('配套');
  if(r.elevator===null)out.push('电梯');
  if(r.south===null)out.push('朝向');
  return out;
}
function needsCompletion(r){
  if(importMode==='key')return needsEnrich(r)||r.elevator===null||r.south===null;
  return r.commute===null||r.station===null||r.amenities===null||r.elevator===null||r.south===null||(r.tenure==='sale'?r.price===null:r.rent===null);
}
function renderPendingList(){
  const box=$('#pending-list');
  if(!box)return;
  const rows=(dataset?dataset.rows:[]).filter(needsCompletion);
  const cnt=$('#pending-count');if(cnt)cnt.textContent=rows.length;
  if(!rows.length){box.innerHTML='<p class="fine">当前没有待补全的房源。</p>';return;}
  const head='<tr><th>名称</th><th>缺失</th><th>地址</th><th>通勤(分)</th><th>到站(米)</th><th>配套</th><th>电梯</th><th>朝向</th></tr>';
  box.innerHTML='<div class="table-scroll"><table><thead>'+head+'</thead><tbody>'+rows.slice(0,100).map(r=>{
    const miss=missingFieldsOf(r);
    const elev=`<select data-elev="${esc(r.id)}"><option value="">未知</option><option value="1"${r.elevator===true?' selected':''}>有</option><option value="0"${r.elevator===false?' selected':''}>无</option></select>`;
    const south=`<select data-south="${esc(r.id)}"><option value="">未知</option><option value="1"${r.south===true?' selected':''}>朝南</option><option value="0"${r.south===false?' selected':''}>非朝南</option></select>`;
    const com=`<input type="number" min="0" data-com="${esc(r.id)}" value="${r.commute===null?'':r.commute}" placeholder="如 45">`;
    const sta=`<input type="number" min="0" data-sta="${esc(r.id)}" value="${r.station===null?'':r.station}" placeholder="如 600">`;
    const am=`<input data-am="${esc(r.id)}" value="${esc(r.amenities?r.amenities.join('|'):'')}" placeholder="超市|医疗|公园">`;
    return `<tr><td>${esc(r.name)}</td><td>${esc(miss.join('、')||'—')}</td><td><input data-addr="${esc(r.id)}" value="${esc(r.address||'')}" placeholder="区+路+号"></td><td>${com}</td><td>${sta}</td><td>${am}</td><td>${elev}</td><td>${south}</td></tr>`;
  }).join('')+'</tbody></table></div>';
}
function numOrNull(v){const t=String(v==null?'':v).trim();if(t==='')return null;const n=Number(t);return Number.isFinite(n)?n:null;}
function applyPendingEdits(){
  const box=$('#pending-list');if(!box)return;
  box.querySelectorAll('[data-addr]').forEach(inp=>{
    const row=dataset.rows.find(r=>r.id===inp.dataset.addr);if(!row)return;
    const v=inp.value.trim(),old=(row.address||'').trim();
    if(v!==old){
      if(v)row.address=v;else delete row.address;
      for(const k of ['lng','lat','distKm','station','metroName','commute','commuteSource','amenities','amenitiesSource','outOfRange'])delete row[k];
    }
  });
  const put=(sel,key,fn)=>box.querySelectorAll('['+sel+']').forEach(el=>{
    const row=dataset.rows.find(r=>r.id===el.dataset[key]);if(!row)return;fn(row,el);
  });
  put('data-elev','elev',(row,el)=>{row.elevator=el.value===''?null:el.value==='1';});
  put('data-south','south',(row,el)=>{row.south=el.value===''?null:el.value==='1';});
  put('data-com','com',(row,el)=>{const n=numOrNull(el.value);row.commute=n;if(n===null)delete row.commuteSource;else row.commuteSource='手动填写';});
  put('data-sta','sta',(row,el)=>{row.station=numOrNull(el.value);});
  put('data-am','am',(row,el)=>{const v=el.value.trim();row.amenities=v?[...new Set(v.split(/[|、,，;；]/).map(x=>x.trim()).filter(Boolean))]:null;});
}
function saveAllManual(){
  applyPendingEdits();
  storage.set('submission-housing-data-v2',dataset);
  renderPendingList();update();
  toast('已保存手动修改（未调用高德）');
}
function openManual(){
  const d=$('#manual-details');if(d)d.open=true;
  renderPendingList();
  const p=$('#manual-panel');if(p&&p.scrollIntoView){try{p.scrollIntoView({behavior:'smooth',block:'start'});}catch(e){}}
}
function closeManual(){const d=$('#manual-details');if(d)d.open=false;}
async function manualEnrich(){
  applyPendingEdits();
  if(!hasKey()){openKeyDialog();toast('用高德补全需要 Key；不补全可直接点“保存修改”。');return;}
  if(!targetPoint.precise){toast('请先在页首精确定位目标。');return;}
  const need=dataset.rows.filter(needsEnrich);
  if(!need.length){storage.set('submission-housing-data-v2',dataset);update();toast('没有需要高德补全的字段');return;}
  await retryRows(need);
}
// 二次补全：用户改过地址/电梯/朝向之后，只重跑这些房源
async function retryRows(rows){
  if(!rows.length){toast('没有待补全的房源。');return;}
  if(!hasKey()){openKeyDialog();toast('补全需要高德 Key。');return;}
  if(!targetPoint.precise){toast('请先精确定位目标（需要 Key）。');return;}
  try{await loadAmapSDK();}catch(e){toast('高德接口不可用：'+e.message);return;}
  const radiusRaw=$('#enrich-radius').value.trim();
  const radiusKm=radiusRaw===''?null:Number(radiusRaw);
  const wantCommute=$('#enrich-commute').checked,wantPoi=$('#enrich-poi').checked;
  let ok=0,fail=0;
  for(const row of rows){
    try{
      const key=groupKeyOf(row);
      delete enrichCache[key];
      await enrichGroup({key,rows:[row]},{wantCommute,wantPoi,radiusKm});
      ok++;
    }catch(e){fail++;}
    setEnrichStatus('二次补全：'+(ok+fail)+'/'+rows.length+' 条（成功 '+ok+'，失败 '+fail+'）');
    storage.set('submission-housing-data-v2',dataset);
    await sleep(120);
  }
  storage.set(ENRICH_CACHE_KEY,enrichCache);
  renderEnrichLog();renderPendingList();update();
  setEnrichStatus('二次补全完成：成功 '+ok+' 条，失败 '+fail+' 条。');
  toast('二次补全完成：成功 '+ok+' 条'+(fail?'，失败 '+fail+' 条':''));
}
function setEnrichStatus(t){const el=$('#enrich-status');if(el)el.textContent=t;}
function setEnrichProgress(p){const b=$('#enrich-bar');if(b)b.style.width=Math.max(0,Math.min(100,p))+'%';}
function enrichLog(id,name,step,ok,message){enrichState.log.push({id,name,step,ok,message,time:new Date().toISOString()});if(enrichState.log.length>400)enrichState.log.shift();}
function renderEnrichLog(){
  const el=$('#enrich-log');if(!el)return;
  if(!enrichState.log.length){el.classList.remove('on');el.innerHTML='';return;}
  el.classList.add('on');
  el.innerHTML=enrichState.log.slice(-150).map(x=>`<div class="${x.ok?'':'bad'}"><b>${esc(x.name||x.id||'—')}</b> · ${esc(x.step)} · ${esc(x.message)}</div>`).join('');
}
// ---- SDK 加载（与地图共用，不创建地图） ----
function loadAmapSDK(){
  if(amapSDK)return amapSDK;
  const k=getMapKeys();
  if(!k.key)return Promise.reject(Error('未配置高德 Key'));
  if(window.AMap)return Promise.resolve(window.AMap);
  window._AMapSecurityConfig={securityJsCode:k.secret||''};
  amapSDK=loadMapScript('https://webapi.amap.com/maps?v=2.0&key='+encodeURIComponent(k.key)+'&plugin=AMap.Scale,AMap.Geocoder,AMap.PlaceSearch,AMap.Transfer,AMap.Distance')
    .then(()=>new Promise((resolve,reject)=>{
      if(!window.AMap)return reject(Error('高德 JS API 加载失败'));
      let done=false;
      window.AMap.plugin(['AMap.Geocoder','AMap.PlaceSearch','AMap.Transfer'],()=>{done=true;resolve(window.AMap);});
      setTimeout(()=>{if(!done)reject(Error('高德插件加载超时'));},16000);
    }))
    .catch(e=>{amapSDK=null;throw e;});
  return amapSDK;
}
// ---- 接口封装 ----
function amapGeocode(query,city){
  return new Promise((resolve,reject)=>{
    const geo=new window.AMap.Geocoder({city:city||'',radius:1000});
    let done=false;const timer=setTimeout(()=>{if(!done){done=true;reject(Error('地理编码超时'));}},12000);
    geo.getLocation(query,(st,r)=>{
      if(done)return;done=true;clearTimeout(timer);
      if(st==='complete'&&r.geocodes&&r.geocodes.length){const g=r.geocodes[0];resolve({lng:g.location.lng,lat:g.location.lat,formatted:g.formattedAddress||query,level:g.level||''});}
      else reject(Error('地址未匹配'));
    });
  });
}
function amapRegeo(lng,lat){
  return new Promise((resolve,reject)=>{
    const geo=new window.AMap.Geocoder({radius:1000});
    let done=false;const timer=setTimeout(()=>{if(!done){done=true;reject(Error('逆地理编码超时'));}},12000);
    geo.getAddress([lng,lat],(st,r)=>{
      if(done)return;done=true;clearTimeout(timer);
      if(st==='complete'&&r.regeocode&&r.regeocode.addressComponent){
        const a=r.regeocode.addressComponent;
        resolve({district:a.district||'',township:a.township||'',adcode:a.adcode||'',formatted:r.regeocode.formattedAddress||''});
      }else reject(Error('逆地理编码失败'));
    });
  });
}
function amapNearby(keyword,lng,lat,radius){
  return new Promise(resolve=>{
    const ps=new window.AMap.PlaceSearch({pageSize:10,page:1});
    let done=false;const timer=setTimeout(()=>{if(!done){done=true;resolve([]);}},12000);
    ps.searchNearBy(keyword,[lng,lat],radius,(st,r)=>{
      if(done)return;done=true;clearTimeout(timer);
      if(st==='complete'&&r.poiList&&r.poiList.pois)resolve(r.poiList.pois.filter(p=>p.location).map(p=>({name:p.name,lng:p.location.lng,lat:p.location.lat,distance:Number.isFinite(p.distance)?p.distance:null})));
      else resolve([]);
    });
  });
}
function amapTransit(from,to,city){
  return new Promise((resolve,reject)=>{
    const t=new window.AMap.Transfer({city:city||''});
    let done=false;const timer=setTimeout(()=>{if(!done){done=true;reject(Error('路径规划超时'));}},15000);
    t.search(new window.AMap.LngLat(from.lng,from.lat),new window.AMap.LngLat(to.lng,to.lat),(st,r)=>{
      if(done)return;done=true;clearTimeout(timer);
      if(st==='complete'&&r.plans&&r.plans.length){
        const p=r.plans[0];
        const sec=Number(p.time);
        if(!Number.isFinite(sec)||sec<=0)return reject(Error('未返回通勤时间'));
        resolve({minutes:Math.max(1,Math.round(sec/60)),distance:Math.round(Number(p.distance)||0)});
      }
      else reject(Error('未找到公交方案'));
    });
  });
}
// ---- 文本与距离 ----
function cleanQueryText(s){return String(s||'').replace(/【[^】]*】/g,' ').replace(/[（(][^）)]*[）)]/g,' ').replace(/\d+(\.\d+)?\s*(㎡|平米|平方米|平|m²|m2|室|厅|卫|元|万)/gi,' ').replace(/[·|｜,，/]/g,' ').replace(/\s+/g,' ').trim().slice(0,60);}
function groupKeyOf(r){return [currentCityName,r.district==='未标注'?'':r.district,(r.address||cleanQueryText(r.name)||r.name)].join('|');}
function queryOf(r){
  if(r.address&&r.address.trim())return r.address.trim();
  const base=cleanQueryText(r.name)||r.name;
  const d=r.district&&r.district!=='未标注'?r.district:'';
  return d&&!base.includes(d)?d+base:base;
}
function distanceToTarget(r){if(!Number.isFinite(r.lng)||!Number.isFinite(r.lat))return null;return Math.round(havKm(r.lng,r.lat,targetPoint.lng,targetPoint.lat)*100)/100;}
function nearestPoi(list,coord){let best=null;for(const p of list){const d=Number.isFinite(p.distance)?p.distance:havKm(coord.lng,coord.lat,p.lng,p.lat)*1000;if(!best||d<best.dist)best={...p,dist:d};}return best;}
// ---- 主流程 ----
// 批量补全：按小区分组减少重复请求；只填空缺，失败项留空并进"待核验"
async function enrichDataset(){
  if(enrichState.running)return;
  if(!hasKey()){openKeyDialog();toast('补全需要高德 Key。请填写你自己的 Key，它只保存在本机浏览器，不会上传。');return;}
  if(!dataset||!dataset.rows.length){toast('请先导入房源数据。');return;}
  if(!targetPoint.precise){toast('请先在页首填写并“定位目标”。距离与通勤需要真实的目的地坐标。');return;}
  if(dataset.rows.length>300){toast('单次最多补全 300 条，请先拆分数据。');return;}
  if(dataset.meta&&dataset.meta.synthetic&&!confirm('当前是演示数据（房源名称与地址为虚构），高德无法匹配。建议先导入你自己的房源。仍要继续吗？'))return;
  const wantCommute=$('#enrich-commute').checked,wantPoi=$('#enrich-poi').checked;
  const radiusRaw=$('#enrich-radius').value.trim();
  const radiusKm=radiusRaw===''?null:Number(radiusRaw);
  if(radiusKm!==null&&(!Number.isFinite(radiusKm)||radiusKm<=0)){toast('采集半径需为正数或留空。');return;}
  const groups=new Map();
  for(const r of dataset.rows){
    if(!needsEnrich(r)&&radiusKm===null)continue;
    const key=groupKeyOf(r);
    if(!groups.has(key))groups.set(key,{key,rows:[]});
    groups.get(key).rows.push(r);
  }
  const list=[...groups.values()];
  if(!list.length){toast('没有需要补全的字段。');return;}
  enrichState.running=true;enrichState.cancel=false;enrichState.done=0;enrichState.ok=0;enrichState.fail=0;enrichState.log=[];
  enrichState.total=list.reduce((a,g)=>a+g.rows.length,0);
  renderEnrichLog();
  $('#enrich-run').disabled=true;$('#enrich-stop').disabled=false;
  $('#enrich-bar-wrap').classList.add('on');setEnrichProgress(0);
  setEnrichStatus('正在加载高德接口…');
  try{
    await loadAmapSDK();
    for(const g of list){
      if(enrichState.cancel)break;
      try{await enrichGroup(g,{wantCommute,wantPoi,radiusKm});enrichState.ok+=g.rows.length;}
      catch(e){enrichState.fail+=g.rows.length;g.rows.forEach(r=>enrichLog(r.id,r.name,'补全',false,e.message));}
      enrichState.done+=g.rows.length;
      setEnrichProgress(enrichState.done/Math.max(1,enrichState.total)*100);
      setEnrichStatus(`已处理 ${enrichState.done}/${enrichState.total} 条 · 成功 ${enrichState.ok} · 失败 ${enrichState.fail}`);
      storage.set('submission-housing-data-v2',dataset);
      await sleep(120);
    }
  }catch(e){
    enrichLog('—','—','启动',false,e.message);
    toast('补全中止：'+e.message);
  }finally{
    enrichState.running=false;$('#enrich-run').disabled=false;$('#enrich-stop').disabled=true;
    storage.set(ENRICH_CACHE_KEY,enrichCache);
    storage.set('submission-housing-data-v2',dataset);
    renderEnrichLog();updateEnrichCount();update();
    setEnrichStatus(enrichState.cancel?`已停止：处理 ${enrichState.done}/${enrichState.total} 条。`:(`补全完成：成功 ${enrichState.ok} 条，失败 ${enrichState.fail} 条。`+(radiusKm!==null?` 超出 ${radiusKm} km 的房源已标记，将在筛选中按“超出采集半径”排除。`:'')));
  }
}
// 单个小区：地理编码 → 行政区 → 到目标距离 → 地铁/配套 → 公交通勤
async function enrichGroup(group,opt){
  const rows=group.rows;
  let cache=enrichCache[group.key];
  if(cache&&cache.t&&Date.now()-cache.t>45*864e5)cache=null;
  const given=rows.find(r=>Number.isFinite(r.lng)&&Number.isFinite(r.lat));
  if((!cache||!Number.isFinite(cache.lng))&&given){cache={t:Date.now(),lng:given.lng,lat:given.lat,formatted:'使用数据中已有坐标'};enrichCache[group.key]=cache;}
  if(!cache||!Number.isFinite(cache.lng)){
    const q=queryOf(rows[0]);
    let g=null;
    try{g=await amapGeocode(q,currentCityName);}catch(e){}
    const alt=cleanQueryText(rows[0].name);
    if(!g&&alt&&alt!==q){try{g=await amapGeocode(alt,currentCityName);}catch(e){}}
    if(!g)throw Error('地址未匹配；请在 CSV 增加“地址”列，或改写为高德可识别的小区名后重试');
    cache={t:Date.now(),lng:g.lng,lat:g.lat,formatted:g.formatted};
    enrichCache[group.key]=cache;
    enrichLog(rows[0].id,rows[0].name,'地理编码',true,g.formatted+'（'+(g.level||'精度未知')+'）');
    await sleep(100);
  }else{cache.t=Date.now();}
  const coord={lng:cache.lng,lat:cache.lat};
  rows.forEach(r=>{if(!Number.isFinite(r.lng)||!Number.isFinite(r.lat)){r.lng=coord.lng;r.lat=coord.lat;}});
  if(rows.some(r=>r.district==='未标注')){
    if(cache.district===undefined){
      try{
        const rg=await amapRegeo(coord.lng,coord.lat);
        cache.district=rg.district||rg.township||'';cache.township=rg.township||'';cache.adcode=rg.adcode||'';
        if(cache.district)enrichLog(rows[0].id,rows[0].name,'行政区',true,`${cache.district}${cache.township?' · '+cache.township:''}（adcode ${cache.adcode||'—'}）`);
        else enrichLog(rows[0].id,rows[0].name,'行政区',false,'未返回区县信息，保留“未标注”');
      }catch(e){enrichLog(rows[0].id,rows[0].name,'行政区',false,e.message);}
      await sleep(100);
    }
    if(cache.district)rows.forEach(r=>{if(r.district==='未标注')r.district=cache.district;});
  }
  rows.forEach(r=>{
    const d=distanceToTarget(r);
    if(d!==null)r.distKm=d;
    if(opt.radiusKm===null)delete r.outOfRange;
    else if(d!==null)r.outOfRange=d>opt.radiusKm;
  });
  if(opt.wantPoi){
    if(cache.metro===undefined){
      const metro=await amapNearby('地铁站',coord.lng,coord.lat,2500);
      const best=nearestPoi(metro,coord);
      cache.metro=best?{name:best.name,dist:Math.round(best.dist)}:null;
      if(best)enrichLog(rows[0].id,rows[0].name,'地铁',true,best.name+'（'+Math.round(best.dist)+' 米）');
      else enrichLog(rows[0].id,rows[0].name,'地铁',false,'2.5km 内未检索到地铁站，保留待核验');
      await sleep(90);
    }
    if(cache.amenities===undefined){
      const found=[];
      if((await amapNearby('超市',coord.lng,coord.lat,1200)).length)found.push('超市');
      await sleep(90);
      if((await amapNearby('医院',coord.lng,coord.lat,2000)).length)found.push('医疗');
      await sleep(90);
      if((await amapNearby('公园',coord.lng,coord.lat,1500)).length)found.push('公园');
      cache.amenities=found;
      enrichLog(rows[0].id,rows[0].name,'配套',true,found.length?('1.2–2km 内检索到：'+found.join('、')):'周边未检索到超市/医疗/公园，保留待核验');
    }
    rows.forEach(r=>{
      if(r.station===null&&cache.metro){r.station=cache.metro.dist;r.metroName=cache.metro.name;}
      if(r.amenities===null&&cache.amenities&&cache.amenities.length){r.amenities=cache.amenities.slice();r.amenitiesSource='高德周边 POI（1.2–2km）';}
    });
  }
  if(opt.wantCommute){
    if(cache.commute===undefined){
      try{
        const plan=await amapTransit(coord,targetPoint,currentCityName);
        cache.commute=plan.minutes;cache.commuteDistance=plan.distance;
        enrichLog(rows[0].id,rows[0].name,'通勤',true,`公交约 ${plan.minutes} 分钟 · ${(plan.distance/1000).toFixed(1)} km`);
      }catch(e){enrichLog(rows[0].id,rows[0].name,'通勤',false,e.message);}
      await sleep(120);
    }
    if(cache.commute)rows.forEach(r=>{if(r.commute===null){r.commute=cache.commute;r.commuteSource='高德公交路径规划';}});
  }
}
// ---- 导出与小区预览 ----
function enrichCsv(){
  if(!dataset){toast('没有可导出的数据。');return;}
  const cols=['id','name','tenure','district','room','rent','fees','price','commute','station','area','elevator','south','amenities','lng','lat','distKm','metroName','address','source_url','outOfRange'];
  const head=cols.join(',');
  const body=dataset.rows.map(r=>cols.map(k=>{
    if(k==='amenities')return csvEscape(r.amenities===null||r.amenities===undefined?'':r.amenities.join('|'));
    if(k==='elevator'||k==='south')return csvEscape(r[k]===null||r[k]===undefined?'':(r[k]?'true':'false'));
    if(k==='outOfRange')return csvEscape(r.outOfRange?'true':'');
    return csvEscape(r[k]===null||r[k]===undefined?'':r[k]);
  }).join(',')).join('\r\n');
  download('房源规范数据.csv','\uFEFF'+head+'\r\n'+body,'text/csv;charset=utf-8');
  toast('已导出规范 CSV（补全结果与原始字段同表，空值保持为空）。');
}
function enrichLogCsv(){
  if(!enrichState.log.length){toast('还没有补全日志。');return;}
  const cols=['time','id','name','step','ok','message'];
  const body=enrichState.log.map(x=>cols.map(k=>csvEscape(x[k]===undefined?'':String(x[k]))).join(',')).join('\r\n');
  download('补全日志.csv','\uFEFF'+cols.join(',')+'\r\n'+body,'text/csv;charset=utf-8');
}
async function previewCommunities(){
  if(!hasKey()){openKeyDialog();toast('预览周边住宅区需要高德 Key。');return;}
  if(!targetPoint.precise){toast('请先配置 Key 并点击“定位目标”，再预览周边住宅区。');return;}
  const box=$('#target-preview');box.hidden=false;box.innerHTML='<p class="fine">正在检索周边住宅区…</p>';
  try{
    await loadAmapSDK();
    const km=Number($('#enrich-radius').value)||3;
    const radius=Math.min(Math.max(km*1000,500),10000);
    const raw=[...(await amapNearby('小区',targetPoint.lng,targetPoint.lat,radius)),...(await amapNearby('公寓',targetPoint.lng,targetPoint.lat,radius))];
    const seen=new Set(),items=[];
    for(const p of raw){
      if(!/小区|公寓|苑|园|城|村|府|湾|里|庭|居|家园|住宅/.test(p.name))continue;
      if(seen.has(p.name))continue;seen.add(p.name);items.push(p);
    }
    items.sort((a,b)=>(a.distance||0)-(b.distance||0));
    if(!items.length){box.innerHTML='<p class="fine">周边未检索到住宅区 POI。高德对新建小区、自建房覆盖有限，可直接按地址采集。</p>';return;}
    box.innerHTML=`<p class="fine">目标周边约 ${items.length} 个住宅区（半径 ${(radius/1000).toFixed(1)} km，仅供采集参考）：</p><div class="tp-chips">${items.slice(0,40).map(p=>`<span>${esc(p.name)}${Number.isFinite(p.distance)?' · '+Math.round(p.distance)+'m':''}</span>`).join('')}</div><div class="actions"><button type="button" id="tp-download">下载小区清单 CSV</button></div>`;
    const btn=$('#tp-download');
    if(btn)btn.onclick=()=>{
      const body=items.map(p=>[p.name,Number.isFinite(p.distance)?Math.round(p.distance):'',p.lng,p.lat].map(csvEscape).join(',')).join('\r\n');
      download('周边住宅区清单.csv','\uFEFF'+'名称,距离米,经度,纬度'+'\r\n'+body,'text/csv;charset=utf-8');
    };
  }catch(e){box.innerHTML='<p class="fine">检索失败：'+esc(e.message)+'</p>';}
}
function bindEnrichUI(){
  $('#enrich-run').onclick=()=>enrichDataset().catch(e=>toast(e.message));
  $('#enrich-stop').onclick=()=>{enrichState.cancel=true;setEnrichStatus('正在停止…');};
  $('#enrich-export').onclick=enrichCsv;
  $('#enrich-log-export').onclick=enrichLogCsv;
  $('#enrich-radius').oninput=()=>updateEnrichCount();
  $('#import-target').onblur=()=>updateEnrichCount();
}
/* ================== 粘贴采集：解析 → 补全 → 导出 ================== */
// 去标签但保留换行：把网页源码转成可逐行切分的文本
function htmlToText(html){
  return String(html||'')
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi,' ')
    .replace(/<br\s*\/?>/gi,'\n')
    .replace(/<\/(p|div|li|tr|h[1-6]|section|article|dd|dt|ul|ol|table)>/gi,'\n')
    .replace(/<[^>]+>/g,' ')
    .replace(/&nbsp;|&#160;/gi,' ')
    .replace(/&amp;/gi,'&').replace(/&lt;/gi,'<').replace(/&gt;/gi,'>')
    .replace(/[ \t]+/g,' ')
    .replace(/\n\s*\n+/g,'\n')
    .trim();
}
// 把多套房源文本切成一条一块：优先按空行；没有空行时按"价格行"找边界
function splitBlocks(text){
  const raw=String(text||'').trim();
  if(!raw)return [];
  const byBlank=raw.split(/\n\s*\n+/).map(b=>b.trim()).filter(Boolean);
  if(byBlank.length>1)return byBlank;
  const lines=raw.split(/\n/).map(l=>l.trim()).filter(Boolean);
  if(lines.length<5)return byBlank;
  const isPrice=l=>/\d{3,6}\s*元\s*\/?\s*月|\d+(\.\d+)?\s*万/.test(l);
  const idx=[];lines.forEach((l,i)=>{if(isPrice(l))idx.push(i);});
  if(idx.length<2)return byBlank;
  if(idx.every(k=>/室|㎡|平米/.test(lines[k])))return lines;
  const nameLike=l=>/^[\u4e00-\u9fff]{2,30}$/.test(String(l||'').trim());
  const startOf=k=>{
    let st=k;
    const prev=k-1>=0?lines[k-1]:'';
    if(/室|㎡|平米/.test(prev)||nameLike(prev))st=k-1;
    if(st===k-1&&k-2>=0&&nameLike(lines[k-2]))st=k-2;
    return Math.max(0,st);
  };
  const starts=idx.map(startOf);
  return starts.map((st,i)=>{
    const end=i+1<starts.length?starts[i+1]:lines.length;
    return lines.slice(st,Math.max(st+1,end)).join('\n');
  });
}
// 纯文字房源解析：从一段文本里启发式提取小区/租金/户型/面积/朝向/电梯/地址/链接
function parseListingBlock(text){
  const t=String(text||'').replace(/^\uFEFF/,'').trim();
  const r={source_note:t.slice(0,500)};
  let m;
  m=t.match(/(?:小区|楼盘|小区名称|楼盘名称)[^\S\n]*[:：]?[^\S\n]*([^\n，,;；|｜·]{2,40})/);
  if(!m)m=t.match(/^([\u4e00-\u9fffA-Za-z0-9·]{2,30}?)(?:\s|$)/);
  if(m)r.name=m[1].trim();
  r.room=normalizeRoom(t);
  m=t.match(/(\d+(?:\.\d+)?)\s*(?:㎡|平米|平方米|平)(?!米)/);
  if(m)r.area=Number(m[1]);
  m=t.match(/租金[^\d]{0,10}(\d+(?:\.\d+)?)/)||t.match(/(\d+(?:\.\d+)?)\s*元\s*(?:\/月|每月|月)/)||t.match(/(\d{3,5})\s*元/);
  if(m)r.rent=Number(m[1]);
  m=t.match(/总价[^\d]{0,6}(\d+(?:\.\d+)?)\s*万/)||t.match(/(\d+(?:\.\d+)?)\s*万(?![年月])/);
  if(m)r.price=Number(m[1]);
  if(/朝?南/.test(t)&&!/非朝南|不朝南|朝北/.test(t))r.south=true;
  else if(/朝?北/.test(t)&&!/南/.test(t))r.south=false;
  if(/电梯|带电梯/.test(t))r.elevator=true;
  else if(/无电梯|没电梯|步梯/.test(t))r.elevator=false;
  m=t.match(/(?:地址|位置|坐落)[^\S\n]*[:：][^\S\n]*([^\n，,;；]{4,60})/)
    ||t.match(/([\u4e00-\u9fff]{2,12}(?:区|县|市|镇)[\u4e00-\u9fff]{0,16}(?:路|街|大道|弄|巷|号)[\u4e00-\u9fff0-9号\-]{0,24})/)
    ||t.match(/([\u4e00-\u9fff]{2,20}(?:路|街|大道|弄|巷)[0-9]{1,6}(?:号|弄|幢|栋)?)/);
  if(m)r.address=(m[1]||m[2]||m[3]).trim();
  m=t.match(/https?:\/\/[^\s"'<>）)】]+/);
  if(m)r.source_url=m[0];
  return r;
}
function normalizeRoom(s){
  s=String(s||'').trim();
  if(!s)return undefined;
  if(/单间|合租|主卧|次卧|床位/.test(s))return '合租单间';
  const m=s.match(/(\d+)\s*室/);
  if(m){const n=+m[1];return n<=1?'一居室':n===2?'两居室':n===3?'三居室':(n+'居室');}
  if(/一居室|一室一厅/.test(s))return '一居室';
  if(/两居室|二居室/.test(s))return '两居室';
  return undefined;
}
function looksLikeHtml(t){return /<!doctype|<html|<script|<\/?[a-z][^>]*>/i.test(t)||/application\/ld\+json/i.test(t);}
function stripTags(t){return String(t||'').replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<style[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/&amp;/gi,'&').replace(/&lt;/gi,'<').replace(/&gt;/gi,'>').replace(/\s+/g,' ').trim();}
function detectTenure(t){return /购房|二手房|新房|房价|售价|fang\.anjuke/i.test(t)&&!/租房|月租|元\/月|zu\.anjuke/i.test(t);}
function collectListings(obj,out){
  if(!obj||typeof obj!=='object')return;
  if(Array.isArray(obj)){obj.forEach(o=>collectListings(o,out));return;}
  if(Array.isArray(obj.itemListElement))obj.itemListElement.forEach(o=>collectListings(o,out));
  if(obj.offers||obj.additionalProperty)out.push(obj);
}
function mapStructuredItem(item,isSale){
  const props={};
  if(Array.isArray(item.additionalProperty))for(const p of item.additionalProperty){if(p&&p.name&&p.value!==undefined&&p.value!=='')props[p.name]=String(p.value);}
  const title=String(item.name||'');
  const r={source_note:title.slice(0,500)};
  r.name=(props['小区']||title.split(/\s+/)[0]||'').trim().slice(0,80);
  r.room=normalizeRoom(props['户型'])||normalizeRoom(title);
  let am=String(props['面积']||'').match(/(\d+(?:\.\d+)?)/);
  if(am)r.area=Number(am[1]);
  else{am=title.match(/(\d+(?:\.\d+)?)\s*(?:㎡|平米|平方米)/);if(am)r.area=Number(am[1]);}
  const price=item.offers&&item.offers.price;
  const pnum=Number(price);
  if(Number.isFinite(pnum)){if(isSale)r.price=pnum;else r.rent=pnum;}
  if(isSale)r.tenure='sale';
  const region=props['所属区域']||'';
  r.district=region.split(/[\s，,]+/)[0]||undefined;
  r.address=[region,props['地址']].filter(Boolean).join(' ');
  if(props['朝向'])r.south=/南/.test(props['朝向'])?true:(/北/.test(props['朝向'])?false:undefined);
  const extra=(props['楼层']||'')+' '+(props['装修']||'');
  if(/电梯/.test(title+' '+extra))r.elevator=true;
  if(item.url)r.source_url=String(item.url);
  return r;
}
// 从网页自带的 JSON-LD 结构化数据里提取房源（安居客列表页即此类型）
function parseStructuredHtml(html){
  const out=[];
  const re=/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while((m=re.exec(html))){
    let data;
    try{data=JSON.parse(m[1]);}catch(e){continue;}
    collectListings(data,out);
  }
  const seen=new Set(),rows=[];
  for(const it of out){const key=it.url||JSON.stringify(it.name);if(seen.has(key))continue;seen.add(key);rows.push(mapStructuredItem(it,detectTenure(html)));}
  return rows.filter(r=>r.name);
}
function setImportStatus(t){const el=$('#import-status');if(el)el.textContent=t;}
let importMode=(storage.get('submission-import-mode','key')==='nokey')?'nokey':'key';
function applyImportMode(){
  const key=importMode==='key';
  const seg=$('#mode-switch');
  if(seg&&seg.querySelectorAll)seg.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.mode===importMode));
  const ep=$('#enrich-panel');if(ep)ep.style.display=key?'':'none';
  const ne=$('#nokey-example');if(ne)ne.hidden=key;
  const up=$('#upload');if(up)up.setAttribute('accept',key?'.html,.htm,.txt,.csv,.json':'.csv,.json');
  const title=$('#upload-title');if(title)title.textContent=key?'📄 上传网页 / CSV / JSON（可多选）':'📄 上传 CSV / JSON 文件（可多选）';
  const steps=$('#upload-steps');if(steps)steps.style.display=key?'':'none';
  const alt=$('#upload-alt');if(alt)alt.textContent=key?'也支持 .txt / .csv / .json；多个文件自动合并去重':'只支持 .csv / .json；模板点下方「格式速查」。';
  const chan=$('#web-channel');if(chan)chan.style.display=key?'':'none';
  const paste=$('#paste-wrap');if(paste)paste.style.display=key?'':'none';
  const fh=$('.fmt-help');if(fh)fh.style.display=key?'':'none';
  const ve=$('#verify-enrich');if(ve)ve.style.display=key?'':'none';
  const me=$('#manual-enrich');if(me)me.style.display=key?'':'none';
  const hint=$('#mode-hint');
  if(hint)hint.innerHTML=key?'最少需要：<b>小区 + 租金/总价</b>；坐标、片区、通勤、地铁、配套由高德补全。':'只支持 <b>CSV / JSON 文件</b>；必须包含：<b>小区 + 租金/总价 + 通勤 + 到站 + 配套 + 电梯 + 朝南</b>，缺项会进“待核验”。';
  renderPendingList();
}
function setImportMode(m){importMode=(m==='nokey')?'nokey':'key';storage.set('submission-import-mode',importMode);applyImportMode();}
function scoringMissing(r){
  const out=[];
  if((r.tenure==='sale'?r.price:r.rent)===null)out.push(r.tenure==='sale'?'总价':'租金');
  if(r.commute===null)out.push('通勤');
  if(r.station===null)out.push('站点距离');
  if(r.amenities===null)out.push('配套');
  if(r.elevator===null)out.push('电梯');
  if(r.south===null)out.push('朝向');
  return out;
}
function textToRows(text){
  if(looksLikeHtml(text)){
    const r=parseStructuredHtml(text);
    if(r.length)return r;
    return splitBlocks(htmlToText(text)).map(parseListingBlock);
  }
  return splitBlocks(text).map(parseListingBlock);
}
function dedupeRows(rows){
  const seen=new Set(),out=[];
  for(const r of rows){
    if(!r)continue;
    const key=(typeof r.source_url==='string'&&r.source_url.trim())?r.source_url.trim():[r.name,r.rent,r.price,r.area,r.district,r.address].join('|');
    if(seen.has(key))continue;seen.add(key);out.push(r);
  }
  return out;
}
async function readFiles(files){
  const out=[],metas=[];
  for(const f of files){
    const text=await f.text();
    const n=f.name.toLowerCase();
    if(n.endsWith('.json')){
      const d=JSON.parse(text);
      if(Array.isArray(d.rows))out.push(...d.rows);
      if(d.meta)metas.push(d.meta);
    }else if(n.endsWith('.csv')){
      out.push(...parseCSV(text));
    }else if(looksLikeHtml(text)){
      const r=parseStructuredHtml(text);
      out.push(...(r.length?r:splitBlocks(htmlToText(text)).map(parseListingBlock)));
    }else{
      out.push(...splitBlocks(text).map(parseListingBlock));
    }
  }
  return {rows:out,meta:metas[0]||null};
}
// 导入主流程：读取文件/粘贴内容 → 解析 → 去重 → 校验 → 可选补全
async function startImport(){
  const files=[...(($('#upload')&&$('#upload').files)||[])];
  const text=($('#import-text')&&$('#import-text').value||'').trim();
  if(!files.length&&!text){toast('请先上传文件或粘贴文字。');return;}
  if(importMode==='nokey'&&files.some(f=>/\.(html?|txt)$/i.test(f.name))){toast('免 Key 模式只支持 .csv / .json；网页文件请切到「用高德 Key」模式上传。');return;}
  const today=new Date().toISOString().slice(0,10);
  const meta={target:$('#import-target').value.trim()||targetPoint.name,mode:$('#import-mode').value.trim()||'用户导入（未核验）',source:$('#import-source').value.trim()||'用户上传/粘贴（未核验）',collected_at:$('#import-date').value||today,synthetic:$('#import-synthetic').checked};
  setImportStatus('正在读取 '+(files.length?files.length+' 个文件':'粘贴内容')+'…');
  let rows=[],srcMeta=null;
  try{
    if(files.length){const r=await readFiles(files);rows=r.rows;srcMeta=r.meta;}
    else rows=textToRows(text);
  }catch(e){toast('读取失败：'+e.message);return;}
  rows=dedupeRows(rows).filter(r=>r&&r.name);
  if(!rows.length){toast('没有识别到房源数据，请检查文件/文字。');return;}
  if(srcMeta&&typeof srcMeta.source==='string'&&srcMeta.source&&!$('#import-source').value.trim())meta.source=srcMeta.source;
  let next;
  try{next=validateData({meta,rows});}catch(e){toast('解析结果不完整：'+e.message);return;}
  dataset=next;storage.set('submission-housing-data-v2',dataset);districts();fillForm(config);update();
  showVerify(files.length>1);
}
function showVerify(multi){
  const box=$('#verify-box');if(!box)return;
  const rows=dataset.rows;
  const miss=rows.map(r=>({r,m:scoringMissing(r)})).filter(x=>x.m.length);
  const okN=rows.length-miss.length;
  const sample=miss.slice(0,3).map(x=>x.r.name+'：'+x.m.join('、')).join('；')+(miss.length>3?' 等':'');
  const el=$('#verify-summary');
  if(el)el.textContent='共 '+rows.length+' 条'+(multi?'（多文件合并去重）':'')+'；字段完整 '+okN+' 条；待核验 '+miss.length+' 条'+(miss.length?'（例：'+sample+'）':'')+'。';
  setImportStatus('已导入 '+rows.length+' 条，请选择是否补全。');
  box.hidden=false;
  renderPendingList();
}
function bindImportUI(){
  $('#import-parse').onclick=()=>startImport().catch(e=>toast(e.message));
  const ex=$('#import-export');if(ex)ex.onclick=()=>enrichCsv();
  $$('#mode-switch button').forEach(b=>b.onclick=()=>setImportMode(b.dataset.mode));
  $('#upload').onchange=()=>{const fs=[...(($('#upload').files)||[])];if(!fs.length)return;const el=$('#upload-file-name');if(el)el.textContent='已选择 '+fs.length+' 个文件：'+fs.map(f=>f.name).join('、');startImport().catch(e=>toast(e.message));};
  const dz=$('#upload-dropzone');
  if(dz){
    dz.addEventListener('dragover',e=>{e.preventDefault();dz.classList.add('drag');});
    dz.addEventListener('dragleave',()=>dz.classList.remove('drag'));
    dz.addEventListener('drop',e=>{
      e.preventDefault();dz.classList.remove('drag');
      const fs=[...((e.dataTransfer&&e.dataTransfer.files)||[])];
      if(!fs.length)return;
      $('#upload').files=e.dataTransfer.files;
      const el=$('#upload-file-name');if(el)el.textContent='已拖入 '+fs.length+' 个文件：'+fs.map(f=>f.name).join('、');
      startImport().catch(err=>toast(err.message));
    });
  }
  const ve=$('#verify-enrich');if(ve)ve.onclick=()=>enrichDataset().catch(e=>toast(e.message));
  const vm=$('#verify-manual');if(vm)vm.onclick=()=>openManual();
  const vs=$('#verify-skip');if(vs)vs.onclick=()=>{const b=$('#verify-box');if(b)b.hidden=true;};
  const ms=$('#manual-save');if(ms)ms.onclick=()=>saveAllManual();
  const me=$('#manual-enrich');if(me)me.onclick=()=>manualEnrich().catch(e=>toast(e.message));
  const mc=$('#manual-close');if(mc)mc.onclick=()=>closeManual();
}
async function initialize(){
  demo=validateData(OFFLINE_DEMO);const saved=storage.get('submission-housing-data-v2',null);try{dataset=saved?validateData(saved):demo;}catch{dataset=demo;}
  let resetCommute=false;
  for(const r of dataset.rows){if(Number.isFinite(r.commute)&&r.commute>600){r.commute=null;delete r.commuteSource;resetCommute=true;}}
  if(resetCommute)storage.set('submission-housing-data-v2',dataset);
  try{config=validateConfig({...defaults,...storage.get('submission-housing-config',{} )});}catch{config={...defaults};}
  const savedTarget=storage.get('submission-housing-target',null);
  if(savedTarget&&Number.isFinite(savedTarget.lng)&&Number.isFinite(savedTarget.lat)){targetPoint={...targetPoint,...savedTarget};currentCityName=targetPoint.city||currentCityName;}
  setupTargetUI();
  bindEnrichUI();
  bindImportUI();
  applyImportMode();
  districts();fillForm(config);update();
  modelAvailable=false;
  $('#model-mode').textContent=modelAvailable?'大模型已配置':'本地分类＋规则';
  setEnrichStatus('当前数据 '+dataset.rows.length+' 条。点击“开始补全”补齐坐标、通勤与配套。');
}
$$('[data-view]').forEach(b=>b.onclick=()=>show(b.dataset.view));
$('#help').onclick=()=>{show('method');window.scrollTo({top:0,behavior:'smooth'});};
$('#filters').onsubmit=e=>{e.preventDefault();try{config=formConfig();update();}catch(err){toast(err.message);}};
$('#filters').oninput=dirty;
$$('[data-preset]').forEach(b=>b.onclick=()=>{draftWeights=[...presets[b.dataset.preset]];drawWeights();dirty();});
$('#reset').onclick=()=>{config={...defaults};districts();fillForm(config);update();$('#parse-notes').textContent='';};
$$('[data-status]').forEach(b=>b.onclick=()=>{status=b.dataset.status;limit=9;$$('[data-status]').forEach(x=>x.classList.toggle('selected',x===b));drawCards();});
$('#more').onclick=()=>{limit+=9;drawCards();};$('#compare').onclick=comparison;$('#close-dialog').onclick=()=>$('#compare-dialog').close();
$('#parse').onclick=async()=>{const text=$('#query').value.trim();if(!text){toast('请先输入你的住房需求。');return;}$('#parse').disabled=true;let parsed;const initial=text;
  try{if(modelAvailable){const r=await fetch('/api/parse',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text}),signal:AbortSignal.timeout(35000)});parsed=await r.json();if(!r.ok)throw Error(parsed.error||'模型服务暂不可用');}else parsed=parseLocal(text);const known=['budget','maxCommute','maxStation','elevator','preferElevator','preferSouth','saleBudget','rentWeights','saleWeights'];const patch=Object.fromEntries(Object.entries(parsed.patch||{}).filter(([k])=>known.includes(k)));if($('#query').value.trim()!==initial){toast('输入已变化，请重新解析。');return;}const merged=validateConfig({...formConfig(),...patch});fillForm(merged);$('#parse-notes').textContent=(parsed.mode==='llm'?'大模型提取：':'本地规则提取：')+(parsed.notes||[]).join(' ');dirty();}
  catch(e){toast('解析未完成：'+e.message+'。你可以直接填写表单。');}finally{$('#parse').disabled=false;}};
$('#export').onclick=()=>{const headers=['id','name','status','cost','commute','score','reason'];const rows=[...result.eligible,...result.pending,...result.excluded];download('住房选址结果.csv','\uFEFF'+headers.join(',')+'\r\n'+rows.map(r=>headers.map(k=>csvEscape(k==='reason'?explain(r,config):r[k])).join(',')).join('\r\n'),'text/csv;charset=utf-8');jsonDownload('住房选址条件与来源.json',{exported_at:new Date().toISOString(),config,meta:dataset.meta});};
$('#data-search').oninput=drawData;$('#template').onclick=csvTemplate;$('#template-min').onclick=csvMinTemplate;$('#download-data').onclick=()=>jsonDownload('住房数据集.json',dataset);
$('#load-real').onclick=()=>{try{
  const next=validateData(REAL_WUJING);
  dataset=next;storage.set('submission-housing-data-v2',dataset);
  if(currentCityName!=='上海'){currentCityName='上海';targetPoint={...DEFAULT_TARGET};$('#target-city').value='上海';}
  districts();fillForm(config);status='eligible';
  $$('[data-status]').forEach(b=>b.classList.toggle('selected',b.dataset.status===status));
  show('recommend');update();
  toast('已载入吴泾真实采集数据（'+next.rows.length+'条：租房24、购房9），地图点位请按来源核验。');
}catch(e){toast(e.message);}};
$('#load-demo').onclick=()=>{try{const next=validateData(MULTI_CITY);dataset=next;storage.set('submission-housing-data-v2',dataset);districts();fillForm(config);status='eligible';$$('[data-status]').forEach(b=>b.classList.toggle('selected',b.dataset.status===status));update();toast('已载入全国多城市演示数据（'+next.rows.length+'条，含租房与购房）。');}catch(e){toast(e.message);}};
$('#restore-data').onclick=()=>{dataset=structuredClone(demo);storage.set('submission-housing-data-v2',dataset);districts();fillForm(config);update();};
$('#clear-local').onclick=()=>{if(!confirm('清除当前设备保存的数据、偏好、匿名试用记录和高德 Key？已下载文件不受影响。'))return;for(const k of ['submission-housing-data','submission-housing-data-v2','submission-housing-config','submission-housing-trials','submission-map-keys','submission-housing-enrich-cache-v1','submission-housing-target'])try{localStorage.removeItem(k);}catch{}dataset=structuredClone(demo);config={...defaults};trials=[];districts();fillForm(config);update();};
$('#export-experiment').onclick=()=>jsonDownload('对照实验记录.json',{time:new Date().toISOString(),meta:dataset.meta,config,candidate_ids:experimentCohort().map(x=>x.id),comparison:experimentData().map(g=>({method:g.name,top3:g.rows.slice(0,3).map(r=>({id:r.id,cost:r.cost,commute:r.commute,score:r.score}))})),sensitivity:sensitivity(),budget_scenarios:budgetScenarios(),note:'算法对照，不能替代真实用户评价。'});
$('#trial').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);trials.push({participant:f.get('participant'),method:f.get('method'),seconds:Number(f.get('seconds')),rating:Number(f.get('rating')),feedback:f.get('feedback'),time:new Date().toISOString(),meta:dataset.meta,config:structuredClone(config),candidate_ids:result.eligible.map(r=>r.id)});storage.set('submission-housing-trials',trials);e.target.reset();drawExperiment();};$('#export-trials').onclick=()=>jsonDownload('匿名试用记录.json',trials);
initialize().catch(e=>toast('初始化失败：'+e.message+'。请通过启动脚本访问页面，勿直接双击HTML。'));

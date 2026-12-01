// 所有图片均来自你提供的 10 张作品；标题为可修改的策展文案。
// 增加作品：复制对应对象，填写本地图片路径与系列。layout 可为 wide / left / right。
window.COLLECTIONS = [
  { id:'night', english:'THE SCALE OF NIGHT', title:'夜的尺度', note:'群山沉默，潮汐退去。\n抬头，是比远方更远的地方。' },
  { id:'time', english:'THE SHAPE OF TIME', title:'时间的形状', note:'当快门保持开启，\n时间便有了可以看见的轨迹。' },
  { id:'people', english:'WE, UNDER THE STARS', title:'星空下的我们', note:'车灯、望远镜、一个仰望的人。\n辽阔夜空里，留下小小的坐标。' }
];
window.PHOTOS = [
 {id:'mountains',title:'群山之上',subtitle:'Above the mountains',collection:'night',layout:'wide',src:'images/mountains-and-galaxy.jpg',alt:'银河升起在连绵的雪山之上',width:1618,height:1080,hero:true,position:'50% 50%'},
 {id:'shore',title:'海与星的静默',subtitle:'Where sea meets stars',collection:'night',layout:'left',src:'images/quiet-shore.jpg',alt:'海岸礁石与平静海面之上的繁星',width:1080,height:1922},
 {id:'moon',title:'月升的节奏',subtitle:'A rhythm of moonrise',collection:'night',layout:'right',src:'images/moonrise.jpg',alt:'海岛上空依次排列的月亮影像',width:1080,height:1092},
 {id:'orbit',title:'夜空的年轮',subtitle:'Circles of the night',collection:'time',layout:'wide',src:'images/orbit.jpg',alt:'红色雕塑和建筑上方呈同心圆的星轨',width:1618,height:1080,hero:true,position:'50% 48%'},
 {id:'city',title:'城市也在仰望',subtitle:'The city looks up',collection:'time',layout:'left',src:'images/city-and-stars.jpg',alt:'山东大学建筑上空的斜向星轨',width:1080,height:1617},
 {id:'together',title:'共赴一场星河',subtitle:'A night together',collection:'time',layout:'right',src:'images/a-night-together.jpg',alt:'车辆与摄影设备上方的圆弧星轨，右下角有绿色光绘',width:1617,height:1080},
 {id:'red',title:'站在星河里',subtitle:'A moment beneath the Milky Way',collection:'people',layout:'wide',src:'images/under-the-milky-way.jpg',alt:'红衣人站在海边岩石旁仰望银河',width:1714,height:1080},
 {id:'observer',title:'今夜，与宇宙相邻',subtitle:'In the company of stars',collection:'people',layout:'left',src:'images/night-observer.jpg',alt:'银河下，观星者坐在汽车与发着红光的望远镜之间',width:1550,height:1080,hero:true,position:'50% 50%'},
 {id:'reach',title:'伸手向星空',subtitle:'Reaching for the stars',collection:'people',layout:'right',src:'images/reach-for-stars.jpg',alt:'蓝衣人在旷野中伸展双臂，身后是明亮的银河',width:1080,height:1315},
 {id:'drive',title:'驶向夜的深处',subtitle:'Driving into the night',collection:'people',layout:'closing',src:'images/night-drive.jpg',alt:'亮着车灯的银色汽车与上方旋转的星轨',width:1038,height:750}
];


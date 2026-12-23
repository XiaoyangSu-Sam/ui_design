'use strict';
window.UDL.icons = {
  bookmark:['收藏','M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z'],
  heart:['喜欢','M12 21 4 13C-2 7 6-1 12 6 18-1 26 7 20 13Z'],
  pin:['地点','M19.5 10c0 5-7.5 11.5-7.5 11.5S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0ZM14.6 10a2.6 2.6 0 1 1-5.2 0 2.6 2.6 0 0 1 5.2 0Z'],
  home:['首页','m3 10 9-7.5 9 7.5v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z'],
  letter:['消息','M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2Zm-1.5 1 9.5 7 9.5-7','M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM4 7v2l8 5.7L20 9V7l-8 5.6Z'],
  camera:['相机','M4 7h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2Zm12 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z'],
  person:['人物','M16 7.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0Z'],
  moon:['月亮','M20.9 14.2A9.2 9.2 0 1 1 9.8 3.1 8.2 8.2 0 0 0 20.9 14.2Z'],
  compass:['方向','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM17 7l-3 7-7 3 3-7Z'],
  note:['记录','M6 3h8l5 5v12q0 1-1 1H6q-1 0-1-1V4q0-1 1-1Zm3 8h6m-6 5h5','M6 3h8l5 5v12q0 1-1 1H6q-1 0-1-1V4q0-1 1-1Zm2 7v2h8v-2Zm0 5v2h6v-2Z'],
  folder:['文件夹','M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z'],
  mountain:['山峰','M2 20 9 6l3.5 7 3-6L22 20ZM6.5 11l2 1 2.5-2','M1 20 9 5l3.6 7.4L16 6l7 14ZM6.5 12l2.1 1 1.4-1 1.5 1-2.6-5Z'],
  star:['星标','m12 2 3.2 6.3 7 1-5 5 .9 7-6.1-3.2-6.1 3.2.9-7-5-5 7-1Z'],
  play:['播放','m6 4 14 8-14 8Z'],
  grid:['网格','M3 3h7v7H3Zm11 0h7v7h-7ZM3 14h7v7H3Zm11 0h7v7h-7Z'],
  leaf:['叶子','M5 19C1 15 2 7 10 6q6-1 10-4 4 22-15 17Zm-2 2 12-10','M5 19C1 15 2 7 10 6q6-1 10-4 4 22-15 18l11-10Z']
};
window.UDL.icon = function(id,kind='outline',color='currentColor',size=24){
 const [,line,solid]=window.UDL.icons[id], filled=kind==='solid';
 const shape=filled?'fill="'+color+'" fill-rule="evenodd"':'fill="none" stroke="'+color+'" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"';
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" aria-hidden="true"><path '+shape+' d="'+(filled?solid||line:line)+'"/></svg>';
};

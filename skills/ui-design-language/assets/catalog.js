'use strict';
// Stable keys are also the sample IDs in the dictionary.
window.UDL = {
  styles: {
    outdoor: ['复古旅行','复古印刷的颗粒和暖白纸面，像装进背包的旅行票。','paper','pine','serif','riso','outline'],
    quiet: ['安静克制','低饱和的灰蓝和细线图，重点留给文字。','matte','slate','sans','line','outline'],
    editorial: ['杂志编辑','衬线大标题配版画和朱红强调，像一本独立刊物。','paper','cherry','serif','woodcut','outline'],
    machine: ['精密工业','单色拉丝表面配等宽数字，强调仪表的精确感。','metal','graphite','mono','isometric','outline'],
    pop: ['活泼撞色','用鼓起的软边、饱和色块和实心图形强调可触感。','clay','orchid','sans','flat','solid'],
    digital: ['深色科技','夜色、透光表面与规整的数字，像一块悬浮的显示面板。','glass','graphite','mono','night','outline']
  },
  palettes: {
    pine: ['松林绿','#194F43','#B84022','#FFF8E9','#182F27'],
    marine: ['海蓝','#154E99','#046975','#F1F9FA','#142D48'],
    slate: ['灰蓝','#3E536B','#486782','#F1F3F6','#182535'],
    orchid: ['兰紫','#65338D','#AF2453','#FBF0FE','#32173C'],
    amber: ['琥珀','#804004','#A14715','#FFF3D7','#452E1D'],
    cherry: ['樱桃红','#9C1634','#AB3420','#FFF2EC','#371A24'],
    graphite: ['石墨黑','#D5E3E9','#FBB370','#1D292F','#F1F8F9'],
    moss: ['苔绿','#3E5A26','#805718','#F4F6DE','#22341F']
  },
  materials: {
    glass: ['磨砂玻璃','Frosted glass','背景透进来，轮廓被柔化。底下换成纯色时，玻璃感会变弱。'],
    paper: ['颗粒纸张','Paper grain','细小的随机颗粒打破光滑感，边缘薄、反光少。'],
    metal: ['拉丝金属','Brushed metal','同向细纹穿过一条宽高光。纹理有方向，和随机纸纹不同。'],
    matte: ['哑光','Matte','反光宽而淡，轮廓清楚，文字周围没有强烈亮斑。'],
    clay: ['软陶','Claymorphism','边缘圆鼓，柔和的内外光影像能按下去。'],
    gloss: ['亮面','Glossy finish','上沿有集中的高光，像刚上釉。亮带避开正文。']
  },
  types: {
    serif:['宋体衬线','Serif','Georgia, "Songti SC", SimSun, "Noto Serif CJK SC", serif'],
    sans:['无衬线','Sans serif','Inter, "Segoe UI", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif'],
    mono:['等宽数字','Monospace','Consolas, "SFMono-Regular", "Courier New", "Microsoft YaHei", monospace']
  },
  art: {
    riso:['孔版套印','Risograph','有限的油墨色、细颗粒和略有错位的色层。'],
    line:['钢笔线描','Line art','用线条和疏密交代形状，画面留白多。'],
    flat:['扁平色块','Flat illustration','用大块形状分层，让轮廓先被看见。'],
    night:['渐变星夜','Gradient illustration','光从天边过渡到夜色，重点在气氛。'],
    woodcut:['双色木刻','Woodcut','排线像刻刀留下的痕迹，明暗对比鲜明。'],
    isometric:['等距立体','Isometric','从斜上方同时看到几个面，像桌上的小模型。']
  },
  gestures: {
    free:['随手放','Free drag','像挪冰箱贴，手在哪里松开，卡片就留在哪里。','抓住卡片移动，松手观察落点。'],
    threshold:['防误拖','Drag threshold','轻微挪动不会移走卡片。挪过一小段才开始跟手，松开后停在当前位置。','先挪一点点，再拖远。示例把起拖距离放大到 12 像素。'],
    gain:['拖动轻重','Control–display gain','手走两格，卡片只走一格。全程按一半的比例移动，松手就停。','沿着网格拖动，对比手指和卡片分别走了多远。'],
    dial:['旋钮分档','Continuous vs. stepped','比较连续转动与一格格切换。外圈的防滑细纹叫滚花，能看见的分档不代表设备会产生振动。','沿圆周拖动，切换「连续」和「分档」后再试。'],
    snap:['贴边吸附','Edge snapping','手指离开后，卡片贴到较近的左边或右边。','在不同位置松手，看看它往哪边走。'],
    spring:['弹回原位','Spring return','拖动时跟手，松手回到原来的位置，带一点余摆。','将卡片拉离中心，再松手。'],
    swipe:['横滑换张','Swipe','左右划是一个切换指令，改变的是当前内容。','试试短拉和划过一段再松手。'],
    reorder:['拖拽排序','Drag to reorder','抓住其中一项，把它放到另外两项之间。','移动一行，再看其他行是否让开。'],
    rubber:['越界回弹','Rubber-banding','到了尽头还能多拉一点，越拉越吃力，松手回到边界。','在内容尽头继续往外拉。'],
    inertia:['惯性滑行','Momentum','松手之后仍朝原方向滑一段，慢慢停下。','先慢拖，再快速甩开，对比停下的位置。']
  }
};

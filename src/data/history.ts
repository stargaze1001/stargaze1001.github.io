export type HistoryGroup = 'memory' | 'archive' | 'discovery';
export type HistoryDimension = 'personal' | 'family' | 'local' | 'nature';
export type HistoryLocation = 'street' | 'hill' | 'river' | 'village';

export type HistoryEntry = {
  id: string;
  isSample: true;
  group: HistoryGroup;
  dimension: HistoryDimension;
  locationKey: HistoryLocation;
  title: string;
  location: string;
  era: string;
  summary: string;
  permission: '公开' | '家族' | '待审';
  privacyNote: string;
  credibility: '口述待考' | '文献支持' | '实地考证';
  progress: '待核实' | '待采访' | '待拍照' | '已确认';
  sourceNote: string;
  templateNote: string;
};

export const historyGroups: { key: HistoryGroup; label: string; description: string }[] = [
  {
    key: 'memory',
    label: '我的瓜沥记忆',
    description: '普通居民的个人经历、家族往事与生活口述。',
  },
  {
    key: 'archive',
    label: '瓜沥档案',
    description: '地方人物、老街、庙宇与公共记忆的整理线索。',
  },
  {
    key: 'discovery',
    label: '自然人文发现',
    description: '古建、遗址、山林与自然观察中的新发现。',
  },
];

export const historyEntries: HistoryEntry[] = [
  {
    id: 'weikeng-tiaotangzha-oral',
    isSample: true,
    group: 'memory',
    dimension: 'family',
    locationKey: 'river',
    title: '围垦挑塘渣口述',
    location: '围垦河道边',
    era: '1960s—1970s',
    summary: '一段关于挑塘渣、垒土与集体出工的家族回忆线索，具体时间、人物和工段仍待核实。',
    permission: '家族',
    privacyNote: '涉及家族长辈姓名与口述录音，公开前需经讲述者及家属同意，并隐去未成年人信息。',
    credibility: '口述待考',
    progress: '待采访',
    sourceNote: '来源为学生实践整理的模拟采访提纲，尚未形成正式口述稿，不能作为史志定论。',
    templateNote: '采用个人与家族口述模板：先记录讲述者关系、采访授权和可公开范围，再核对时间地点。',
  },
  {
    id: 'dachang-jiangyuan',
    isSample: true,
    group: 'memory',
    dimension: 'family',
    locationKey: 'street',
    title: '塘头老街大昌酱园',
    location: '塘头老街',
    era: '民国至20世纪中后期',
    summary: '由老街居民提及的酱园经营记忆，包含门面位置、酿造气味与家族帮工的待考线索。',
    permission: '待审',
    privacyNote: '可能涉及商户后人、租约与经营记录；公开前应核验家族同意、商标与经营资料授权。',
    credibility: '口述待考',
    progress: '待核实',
    sourceNote: '来源为模拟街坊回忆，缺少契约、账册、旧照或后人确认，年代和店址均为示例待考。',
    templateNote: '采用家族经营记忆模板：区分公共店史与家庭隐私，旧账册和私人照片不默认公开。',
  },
  {
    id: 'kanshan-lace-workers',
    isSample: true,
    group: 'memory',
    dimension: 'personal',
    locationKey: 'village',
    title: '坎山万缕丝花边女工',
    location: '坎山一带村社',
    era: '20世纪中期',
    summary: '关于花边女工学艺、交货和补贴家用的示例口述，保留劳动经验但不公开私人住址。',
    permission: '家族',
    privacyNote: '涉及女工姓名、家庭收入与工作场所，公开音视频前需逐人授权，收入数字建议匿名化。',
    credibility: '口述待考',
    progress: '待采访',
    sourceNote: '来源为模拟人物线索，尚缺工坊、订单或亲历者访谈记录，仅用于说明档案整理方式。',
    templateNote: '采用个人劳动记忆模板：人物姓名可选匿名，重点记录技艺流程、工具和劳动节奏。',
  },
  {
    id: 'grandma-recipes-menu',
    isSample: true,
    group: 'memory',
    dimension: 'personal',
    locationKey: 'village',
    title: '奶奶的拿手菜菜单',
    location: '村社家庭厨房',
    era: '当代 · 家庭日常',
    summary: '把家常菜的材料、步骤与长辈口述整理成可保存的家庭菜单，作为个人生活记忆示例。',
    permission: '家族',
    privacyNote: '菜谱可公开文字整理版，但语音、家庭合影和厨房原址照片需经本人及家属同意。',
    credibility: '口述待考',
    progress: '已确认',
    sourceNote: '来源设为家庭口述与手写便笺的模拟组合，正式发布前仍需核对分量和家族表述。',
    templateNote: '采用家庭生活模板：保留方言菜名与口头经验，同时注明地域、季节和讲述者授权。',
  },
  {
    id: 'weikeng-family-chest',
    isSample: true,
    group: 'memory',
    dimension: 'family',
    locationKey: 'river',
    title: '围垦搬家时的一只木箱',
    location: '围垦区域老宅',
    era: '20世纪中后期',
    summary: '以一只随家人搬迁的木箱为线索，记录围垦时期安家、分地和邻里互助的示例家族记忆。',
    permission: '家族',
    privacyNote: '木箱上的姓名、旧地址和家庭合影属于私人物件，公开前须由家属逐项确认授权范围。',
    credibility: '口述待考',
    progress: '待采访',
    sourceNote: '来源为模拟家庭物件线索，尚缺讲述者录音、搬迁年代与旧地址核对。',
    templateNote: '采用家庭物件档案模板：先记录物件现状与持有人授权，再用物件引出生活史，而非鉴定价值。',
  },
  {
    id: 'ren-bonian-clues',
    isSample: true,
    group: 'archive',
    dimension: 'local',
    locationKey: 'hill',
    title: '任伯年',
    location: '瓜沥航坞山一带',
    era: '晚清',
    summary: '围绕任伯年籍里、交游和地方记忆形成的示例资料卡，具体表述须以后续文献核对为准。',
    permission: '公开',
    privacyNote: '仅整理公开史料与通行介绍，不收录后裔私人信息；引用文献和图像前仍需确认版权。',
    credibility: '文献支持',
    progress: '待核实',
    sourceNote: '来源为公开通行介绍的模拟摘录，尚未完成版本对照，不能据此下地方史定论。',
    templateNote: '采用地方人物档案模板：区分生卒、籍里、作品与后世纪念，逐条标记文献出处。',
  },
  {
    id: 'hangwushan-bailong-temple',
    isSample: true,
    group: 'archive',
    dimension: 'local',
    locationKey: 'hill',
    title: '航坞山白龙寺',
    location: '航坞山',
    era: '年代待考',
    summary: '记录白龙寺的山地位置、登临路线和地方称呼，寺史、始建年代与碑刻仍待现场核对。',
    permission: '公开',
    privacyNote: '公共建筑与路线可作说明，宗教活动参与者正脸、个人祈愿文字和内部区域不默认拍摄。',
    credibility: '文献支持',
    progress: '待拍照',
    sourceNote: '来源为地方介绍与模拟路线记录，未完成碑刻、寺志或管理部门资料核实。',
    templateNote: '采用地方场所档案模板：分别记录建筑、路线、口述和地方称呼，避免把传说直接写成史实。',
  },
  {
    id: 'kanshan-shili-street',
    isSample: true,
    group: 'archive',
    dimension: 'local',
    locationKey: 'street',
    title: '坎山十里长街',
    location: '坎山老街',
    era: '近现代',
    summary: '以街道走向、店铺类型和公共节点为线索整理长街记忆，范围与旧称仍需地方资料核对。',
    permission: '公开',
    privacyNote: '街道公共空间可记录，沿街住户门牌、私人院落和未经同意的店主肖像需模糊或省略。',
    credibility: '文献支持',
    progress: '待核实',
    sourceNote: '来源为公开地方介绍的模拟整理，缺少连续地图、门牌沿革与多方交叉印证。',
    templateNote: '采用街巷档案模板：以公共节点串起路线，区分现状照片、旧影与个人回忆。',
  },
  {
    id: 'old-street-sound-walk',
    isSample: true,
    group: 'archive',
    dimension: 'local',
    locationKey: 'street',
    title: '老街声音散步地图',
    location: '瓜沥老街',
    era: '当代记录',
    summary: '把叫卖、脚步、店门和河埠声音标在散步路线上的示例，声音均以文字占位说明。',
    permission: '待审',
    privacyNote: '环境声也可能录到清晰对话、店名或住址；公开音频前须回听、取得同意并处理可识别信息。',
    credibility: '实地考证',
    progress: '待核实',
    sourceNote: '来源为模拟声音采集清单，尚无真实音频、采集坐标或授权记录。',
    templateNote: '采用声景档案模板：记录时间、天气、地点层级、采集设备与授权范围，不公开私人对话。',
  },
  {
    id: 'dangshan-nandafang-xu',
    isSample: true,
    group: 'discovery',
    dimension: 'local',
    locationKey: 'village',
    title: '党山南大房与许氏',
    location: '党山南大房一带',
    era: '明清时期线索',
    summary: '关于南大房古建格局、家族脉络和地方称呼的人文古建发现，年代与族谱信息均待考。',
    permission: '待审',
    privacyNote: '涉及许氏后人、族谱和居住空间；建筑外部需确认管理许可，族谱和室内照片不得擅自公开。',
    credibility: '文献支持',
    progress: '待核实',
    sourceNote: '来源为公开建筑介绍的模拟汇集，未完成现场测绘、碑刻释读和后人家属确认。',
    templateNote: '采用人文古建模板：记录建筑形制、修缮痕迹、地方称谓和家族授权，不把它归为自然物。',
  },
  {
    id: 'beihaitang-site',
    isSample: true,
    group: 'discovery',
    dimension: 'local',
    locationKey: 'river',
    title: '北海塘遗址',
    location: '北海塘沿线',
    era: '历史海塘遗存',
    summary: '围绕海塘走向、石塘痕迹与水患记忆的发现线索，具体遗存边界和年代须专业资料核实。',
    permission: '公开',
    privacyNote: '只记录公共沿线景观，不公开监控位置、居民通行细节或可被用于破坏遗存的精确点位。',
    credibility: '实地考证',
    progress: '待拍照',
    sourceNote: '来源为模拟沿线踏查，尚缺测量基线、文献图对照与现场标志记录。',
    templateNote: '采用遗址发现模板：记录路线、观察日期、可见遗存和疑点，不采集或移动实物。',
  },
  {
    id: 'hangwushan-luosifeng-forest',
    isSample: true,
    group: 'discovery',
    dimension: 'nature',
    locationKey: 'hill',
    title: '航坞山洛思峰中山林',
    location: '航坞山洛思峰',
    era: '当代自然观察',
    summary: '记录洛思峰一带的中山林片段、季相与鸟类声音线索，物种名称均待现场复核。',
    permission: '公开',
    privacyNote: '不公开珍稀或受扰动物种的精确坐标；观察照片不采集鸟巢、幼体位置，不播放诱鸟声。',
    credibility: '实地考证',
    progress: '待核实',
    sourceNote: '来源为模拟自然观察笔记，缺少日期序列、样方、影像元数据与物种交叉确认。',
    templateNote: '采用自然观察模板：记录天气、海拔、生境、观察方式与不确定项，坚持不采集、不干扰。',
  },
];

export const locationFilters: { key: 'all' | HistoryLocation; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'street', label: '老街' },
  { key: 'hill', label: '航坞山' },
  { key: 'river', label: '河道' },
  { key: 'village', label: '村社' },
];

export const dimensionFilters: { key: 'all' | HistoryDimension; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'personal', label: '个人' },
  { key: 'family', label: '家族' },
  { key: 'local', label: '地方' },
  { key: 'nature', label: '自然' },
];

export const historyDimensionLabels: Record<HistoryDimension, string> = {
  personal: '个人',
  family: '家族',
  local: '地方',
  nature: '自然',
};

export const featuredTopicIds = [
  'weikeng-tiaotangzha-oral',
  'weikeng-family-chest',
  'beihaitang-site',
];

export const featuredTopicEntries = featuredTopicIds
  .map((id) => historyEntries.find((entry) => entry.id === id))
  .filter((entry): entry is HistoryEntry => Boolean(entry));

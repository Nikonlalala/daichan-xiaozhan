/* =========================================================
   待产小站 · 35周待产包互动清单
   Vanilla JS, no dependencies. All progress stays in localStorage.
   ========================================================= */
(() => {
  'use strict';

  const ICONS = {
    docs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3.5h6.8l4.7 4.7V20a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z"/><path d="M13.5 3.8v4.8h4.8M9 13h6M9 16.5h4.5"/></svg>',
    mom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.6C7.1 17.7 3.6 14.6 3.6 10.4A4.7 4.7 0 0 1 12 7.3a4.7 4.7 0 0 1 8.4 3.1c0 4.2-3.5 7.3-8.4 10.2Z"/><path d="M7.2 12.4h2.1l1.3-2.6 2.2 5.1 1.3-2.5h2.6"/></svg>',
    recovery: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.2 3.8 12 9l5.2 1.8L12 12.6l-1.8 5.2-1.8-5.2-5.2-1.8L8.4 9l1.8-5.2Z"/><path d="m18.4 14.2.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9.9-2.4ZM18.5 3v3M17 4.5h3"/></svg>',
    baby: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="7.8"/><path d="M12 5.2c-.5-1.6.2-2.7 1.8-3.2M9.4 12.2h.1m4.9 0h.1M9.1 15.5c1.5 1.5 4.1 1.5 5.8 0"/><circle cx="8.2" cy="13.8" r="1" fill="currentColor" stroke="none" opacity=".35"/><circle cx="15.8" cy="13.8" r="1" fill="currentColor" stroke="none" opacity=".35"/></svg>',
    partner: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.4 20c.2-3.6 2.2-5.6 5.6-5.6s5.4 2 5.6 5.6M16 5.2a3.1 3.1 0 0 1 0 6M16.8 14.6c2.3.2 3.6 2 3.8 5.4"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 11.6 12 4.2l8.5 7.4M6.2 10v10.1h11.6V10"/><path d="M12 16.9c-1.9-1.2-3.2-2.3-3.2-3.8a1.8 1.8 0 0 1 3.2-1 1.8 1.8 0 0 1 3.2 1c0 1.5-1.3 2.6-3.2 3.8Z"/></svg>'
  };

  const PRIORITY_LABEL = { must: '必备', recommended: '建议', optional: '机动' };

  /* Quantities are general reference ranges for a typical 2–4 day hospital stay.
     They are not universal medical standards. Always follow the chosen hospital and clinician. */
  const CATEGORIES = [
    {
      id: 'docs', icon: 'docs', title: '证件与随身小包', nav: '证件随身', accent: '#3F79A6', soft: '#EAF3FB',
      desc: '放同一个防水文件袋，由陪产人随身背；进门先交资料，别压在行李箱底层。',
      items: [
        { id: 'd-id', name: '双方身份证（原件）', qty: '各 1 张', priority: 'must', note: '入院登记、出生医学证明等可能用到。原件放防水袋，另在手机留清晰照片备份。' },
        { id: 'd-insurance', name: '医保卡／社保卡／就诊卡', qty: '各 1 张', priority: 'must', note: '确认当地医保结算和医院建档要求；实体卡与电子凭证都备好，别只依赖手机。' },
        { id: 'd-book', name: '产检本与全部产检报告', qty: '1 套', priority: 'must', note: '按时间顺序整理 B 超、血尿检、胎心监护、心电图等；产检本通常最重要，也可拍照备份。' },
        { id: 'd-medlist', name: '用药、过敏史与手术史清单', qty: '1 张', priority: 'must', note: '写清目前用药名称、剂量、过敏药物／食物和既往手术；药物保留原包装方便医护核对。' },
        { id: 'd-plan', name: '分娩偏好清单', qty: '1 份', priority: 'recommended', note: '写出镇痛、陪伴、喂养等意愿，并注明“以母婴安全和医生判断为先”。提前与产科沟通，它不是必须照做的合同。' },
        { id: 'd-admission', name: '入院凭证、押金与支付方式', qty: '按医院要求', priority: 'recommended', note: '提前问清押金金额与支付方式；备好银行卡、可扫码余额和少量现金应急。' },
        { id: 'd-reimburse', name: '生育登记／商保报销资料', qty: '按当地要求', priority: 'optional', note: '各地医保、单位报销和商保所需材料不同；让家人提前确认要原件还是复印件、各几份。' },
        { id: 'd-folder', name: '防水文件袋＋紧急联系人卡', qty: '1 套', priority: 'recommended', note: '把证件与报告集中在一起；联系人卡写陪产人、备用家属和产科急诊电话。' },
        { id: 'd-phone', name: '手机、加长充电线、满电充电宝', qty: '1 套', priority: 'must', note: '产房插座可能离床远，线尽量长；充电宝提前充满。证件照片可存在加密相册，但原件仍要带。' }
      ]
    },
    {
      id: 'labor', icon: 'mom', title: '妈妈 · 待产与住院', nav: '妈妈待产', accent: '#C55A43', soft: '#FFF0E9',
      desc: '从进产房到住院恢复前几天优先用到：柔软、好更换、方便哺乳，比“好看”更重要。',
      items: [
        { id: 'm-nightwear', name: '前开襟哺乳睡衣／宽松 T 恤', qty: '2–3 套', priority: 'recommended', note: '纯棉、前开襟、宽松好哺乳，产后出汗多方便更换；剖宫产可选高腰不磨伤口款。' },
        { id: 'm-bra', name: '无钢圈哺乳文胸', qty: '2–3 件', priority: 'recommended', note: '按孕晚期和产后胸围选可调节款，准备太多容易尺码不合；不必提前穿紧身款。' },
        { id: 'm-slippers', name: '防滑拖鞋', qty: '1 双', priority: 'must', note: '选防滑、包跟或后带更稳，方便待产走动、洗漱和产后下床；不要穿薄底一次性拖鞋。' },
        { id: 'm-socks', name: '宽松长袜', qty: '3–5 双', priority: 'recommended', note: '选不勒脚口的纯棉袜，产房与夜间保暖；如医生建议医用弹力袜，另按医嘱准备。' },
        { id: 'm-underwear', name: '一次性高腰内裤', qty: '10–15 条', priority: 'recommended', note: '住院期省去洗护；选透气纯棉裆、宽松高腰，剖宫产避免松紧带压到切口。' },
        { id: 'm-pads', name: '产褥垫', qty: '10–20 片', priority: 'must', note: '铺在待产床／病床防渗漏，也用于产后检查。先问医院是否提供、要求什么尺寸，再按住院天数备。' },
        { id: 'm-sanitary', name: '夜用卫生巾／安睡裤', qty: '20–30 片／条', priority: 'must', note: '产后恶露期按流量勤换，前几天下床用裤型更方便；医院可能提供一部分，不必过量囤货。' },
        { id: 'm-toiletries', name: '洗漱包', qty: '1 套', priority: 'recommended', note: '软毛牙刷、牙膏、温和洁面、梳子、发圈等；住院时间短，带旅行装减少负担。' },
        { id: 'm-towels', name: '毛巾', qty: '2–3 条', priority: 'recommended', note: '擦脸、擦身、会阴清洁分开使用并做好标记；问清医院是否提供毛巾、脸盆。' },
        { id: 'm-tissues', name: '抽纸、湿巾或卷纸', qty: '抽纸 2 包＋湿巾 1 包', priority: 'must', note: '住院清洁、如厕与擦拭常用，按住院天数调整；易耗品可让家人随时补送。' },
        { id: 'm-bottle', name: '带吸管的保温杯／水杯', qty: '1 个', priority: 'must', note: '待产躺着也能喝水，产后喝温水方便；若医护要求限制液体量，按医嘱执行。' },
        { id: 'm-lip', name: '润唇膏', qty: '1 支', priority: 'recommended', note: '呼吸、口干与空调房容易嘴唇干裂；选成分简单、无香精款，放随身小包。' },
        { id: 'm-glasses', name: '备用眼镜／隐形眼镜护理液', qty: '按日常习惯', priority: 'recommended', note: '平时戴眼镜者带备用镜；待产和住院不建议长时间戴隐形眼镜，带护理液与镜盒。' },
        { id: 'm-meds', name: '医生确认可继续使用的个人药物', qty: '遵医嘱', priority: 'must', note: '只带产科医生确认孕期／哺乳期可继续用的药，保留原包装与清单；不要自行带安眠药、止痛药或大量保健品。' },
        { id: 'm-snacks', name: '待产小零食／电解质饮料', qty: '少量', priority: 'optional', note: '先确认医院是否允许待产进食；可选小包装、易入口食物。妊娠糖尿病、可能需要手术者务必先问医生。' },
        { id: 'm-warm', name: '保暖外套、披肩或开衫', qty: '1 件', priority: 'recommended', note: '待产走动、空调房与出院保暖；按季节选轻便易穿脱款，不必过度捂汗。' },
        { id: 'm-outfit', name: '宽松出院衣服', qty: '1 套', priority: 'must', note: '选适合孕晚期／产后腹部的宽松衣裤或哺乳裙，材质柔软；出院时换上即可。' }
      ]
    },
    {
      id: 'recovery', icon: 'recovery', title: '妈妈 · 产后舒适加分', nav: '产后加分', accent: '#9B5C84', soft: '#F8EDF4',
      desc: '这一组全部是机动项，不计入核心进度。按分娩方式、喂养计划与医院条件选择，放进“产后安心箱”。',
      items: [
        { id: 'r-bottle', name: '会阴冲洗器', qty: '1 个', priority: 'optional', note: '如厕后温水冲洗可能更舒适，是否适用及冲洗方式按医护指导；不能替代消毒或治疗。' },
        { id: 'r-toiletcovers', name: '一次性马桶垫', qty: '10–20 片', priority: 'optional', note: '多人病房共用卫生间时更安心，轻便不占地方；不是必需。' },
        { id: 'r-coldpads', name: '会阴冷敷垫', qty: '按需 1–2 盒', priority: 'optional', note: '顺产后早期可能帮助缓解局部肿痛；是否适用、冷敷多久与禁忌请先问医护。' },
        { id: 'r-breastpads', name: '防溢乳垫', qty: '1 盒（约 30–50 片）', priority: 'optional', note: '开始泌乳、奶阵时防弄湿衣服；先备少量，按需再补，是否使用取决于喂养方式与个人情况。' },
        { id: 'r-lanolin', name: '纯羊毛脂乳头霜', qty: '1 支', priority: 'optional', note: '如计划母乳喂养，可咨询医护后准备以缓解干燥；持续皲裂或剧痛要找哺乳指导或医生，不能只靠涂霜硬扛。' },
        { id: 'r-pillow', name: '哺乳枕', qty: '1 个', priority: 'optional', note: '帮助减轻抱娃喂奶时的肩颈和手臂压力；不是必需，可用家中枕头调整到舒适位置。' },
        { id: 'r-binder', name: '产后束腹带', qty: '按医嘱', priority: 'optional', note: '不自行早用或勒紧。剖宫产术后是否使用、何时用、怎么用，请问医生或康复治疗师。' },
        { id: 'r-pump', name: '吸奶器与储奶用品（产后按需）', qty: '不用提前囤', priority: 'optional', note: '先了解医院可提供或租赁什么；产后根据哺乳情况和泌乳顾问建议，再选择合适类型与喇叭罩尺寸。' }
      ]
    },
    {
      id: 'baby', icon: 'baby', title: '宝宝 · 入院与出院', nav: '宝宝用品', accent: '#9D6C17', soft: '#FFF5DC',
      desc: '新生儿长得快，衣物和纸尿裤先少量准备，够住院和回家头几天用即可；提前问医院提供哪些。',
      items: [
        { id: 'b-diapers', name: '新生儿纸尿裤 NB 码', qty: '30–50 片', priority: 'must', note: '住院约 3 天可能用到 30–50 片，实际按每天 8–12 片和宝宝体重调整；先买小包装／试用装，不囤太多 NB 码。' },
        { id: 'b-wipes', name: '婴儿手口湿巾', qty: '1–2 小包', priority: 'recommended', note: '选成分简单、无酒精无香精；便后温水清洗也很好。避免含刺激性消毒成分的产品接触宝宝口眼。' },
        { id: 'b-cream', name: '屏障型护臀膏', qty: '1 支', priority: 'recommended', note: '可选含氧化锌等屏障型护臀膏，清洁擦干后薄涂预防红臀；若皮疹破溃、起疱或伴发热，请就医。' },
        { id: 'b-clothes', name: '和尚服／包屁衣／连体衣 NB 码', qty: '2–4 件', priority: 'must', note: '纯棉、无骨缝、前开或按扣易穿脱，按季节选厚薄；提前清洗晾干。医院若统一提供住院衣物，可相应少备。' },
        { id: 'b-outfit', name: '宝宝出院包被／外出服', qty: '按天气 1 套', priority: 'recommended', note: '出院时穿戴即可，厚度适合气温。不要用厚包被或羽绒服垫在汽车安全座椅安全带下面。' },
        { id: 'b-hat', name: '新生儿小帽子', qty: '1–2 顶', priority: 'recommended', note: '刚出生与外出时保暖，选柔软纯棉、不紧勒头围；室内温度合适时不必一直戴着。' },
        { id: 'b-socks', name: '婴儿小袜子', qty: '2–3 双', priority: 'optional', note: '脚凉或外出时穿，选松口无骨缝款；主要靠合适衣物与包被保暖，不必戴手套限制小手活动。' },
        { id: 'b-blanket', name: '婴儿包被／盖毯', qty: '1–2 条', priority: 'must', note: '按季节选纯棉或纱布材质，住院时用于包裹保暖；回家睡眠时床上不放松软被毯，宝宝应仰卧在平坦坚实床面。' },
        { id: 'b-gauze', name: '纱布小方巾／拍嗝巾', qty: '5–8 条', priority: 'recommended', note: '喂奶擦嘴、拍嗝、清洁用，多备几条方便换洗；不同用途可用颜色区分，避免混用。' },
        { id: 'b-carseat', name: '新生儿汽车安全座椅', qty: '1 个', priority: 'must', note: '选适合新生儿体重身高的后向式安全座椅，按说明书或专业指导正确安装并提前练习；出院接宝宝回家必备。' },
        { id: 'b-cord', name: '脐带护理用品', qty: '按医院指导', priority: 'optional', note: '保持脐带残端清洁干燥，尿布前缘向下翻折；不要自行撒粉末或涂偏方，按出院医嘱消毒和观察。' },
        { id: 'b-nails', name: '婴儿指甲剪／磨甲器', qty: '1 个', priority: 'optional', note: '新生儿指甲软，可在回家后趁睡着修剪或轻轻磨短，别剪太深；不建议长期戴手套限制小手活动。' },
        { id: 'b-formula', name: '小罐配方奶／即用奶液与合适奶瓶', qty: '按需少量', priority: 'optional', note: '纯母乳计划不必提前囤。母乳不足、有医学指征或选择配方奶时，遵医护指导从正规渠道选婴儿配方，严格按说明冲调，不自行喂水、稀释或换奶粉。' }
      ]
    },
    {
      id: 'partner', icon: 'partner', title: '陪产家人 · 给准爸爸', nav: '陪产家人', accent: '#257B77', soft: '#E6F3F0',
      desc: '陪产人不是旁观者：东西在哪、下一步做什么、什么时候该叫医护，都要心里有数。',
      items: [
        { id: 'p-clothes', name: '陪产人换洗衣物与袜子', qty: '1–2 套', priority: 'recommended', note: '陪产可能十几个小时甚至跨天，带舒适易穿脱衣物与薄外套；医院空调可能偏凉或偏热。' },
        { id: 'p-toiletries', name: '陪护洗漱包', qty: '1 小包', priority: 'optional', note: '牙刷、毛巾、湿巾等小样即可；如果中途回家，可再补齐。' },
        { id: 'p-shoes', name: '舒适防滑鞋／薄外套', qty: '各 1', priority: 'recommended', note: '需要来回奔走、站着安抚，鞋底防滑、衣服轻便；陪产时少带杂物，双手留给妈妈。' },
        { id: 'p-snacks', name: '陪产水与小零食', qty: '少量', priority: 'recommended', note: '家属保持体力，带水和小包装、少气味的食物；是否能在产房进食，听医院规定。' },
        { id: 'p-notebook', name: '小本子与笔', qty: '1 份', priority: 'optional', note: '记录医护交待、用药时间、喂养和大小便等信息，比只靠记忆可靠；用手机备忘录也可以。' },
        { id: 'p-plan', name: '路线、停车与后备联系人方案', qty: '1 份', priority: 'must', note: '提前确认产科急诊入口、停车位置、备用交通与夜间联系人，把医院电话、证件放置位置和这份清单发给陪产人。' }
      ]
    },
    {
      id: 'home', icon: 'home', title: '家中 · 产后与喂养', nav: '居家准备', accent: '#5C8148', soft: '#EFF5E8',
      desc: '出院后的安全睡眠、喂养与照护环境，提前一周准备好；家人的实际支持也是必需品。',
      items: [
        { id: 'h-sleep', name: '安全睡眠区（婴儿床）', qty: '1 处', priority: 'must', note: '首选符合安全标准的独立婴儿床，床垫平坦坚实、床单贴合，建议与父母同房不同床。每次睡眠仰卧，面部无遮挡，床上不放枕头、松软被、床围和毛绒玩具。' },
        { id: 'h-bath', name: '婴儿浴巾、小方巾与温和洗护', qty: '1 套', priority: 'recommended', note: '浴巾、洗脸巾分开；婴儿沐浴露并非每天必需，清水或按说明使用温和产品即可，注意水温防烫并全程看护。' },
        { id: 'h-clothes', name: '居家换洗衣物', qty: '2–3 套', priority: 'recommended', note: '按天气与吐奶、漏尿换洗频率准备，不必囤太多；提前清洗晾干，选舒适易穿脱款。' },
        { id: 'h-diapers', name: '宝宝居家纸尿裤与湿巾补货', qty: '约 1–2 周量', priority: 'recommended', note: '先备少量，观察宝宝体重与尺码再补货，NB 码很快可能穿不下；不要用爽身粉代替清洁。' },
        { id: 'h-thermo', name: '婴儿电子体温计', qty: '1 支', priority: 'recommended', note: '选电子体温计或合适耳温枪并按说明使用。新生儿体温异常或精神差不等于普通感冒，应及时联系儿科／医院，不自行乱用退烧药。' },
        { id: 'h-vitd', name: '婴儿维生素 D 补充剂', qty: '按医生建议', priority: 'recommended', note: '出生后从何时补、每日多少单位，按儿科医生建议；不同喂养方式用量可能不同，不要自行叠加多种补剂。' },
        { id: 'h-feed', name: '喂养支持资源', qty: '1 份', priority: 'recommended', note: '提前了解医院母乳喂养门诊、哺乳顾问或儿科咨询渠道。如选择配方奶，也准备好清洁消毒和按说明冲调的用品。' },
        { id: 'h-support', name: '产后家庭分工与照护安排', qty: '1 份', priority: 'must', note: '提前约定谁做饭、谁洗衣、谁夜间搭把手，给妈妈留出连续睡眠与按时吃饭的时间。关注产后情绪，持续低落或有伤害自己／宝宝的念头，要立即求助专业人员及家人。' }
      ]
    }
  ];

  const ALL_ITEMS = CATEGORIES.flatMap(cat => cat.items.map(item => ({ ...item, categoryId: cat.id })));
  const ITEM_BY_ID = new Map(ALL_ITEMS.map(item => [item.id, item]));
  const CORE_ITEMS = ALL_ITEMS.filter(item => item.priority !== 'optional');
  const TOTAL = ALL_ITEMS.length;
  const CORE_TOTAL = CORE_ITEMS.length;
  const STORAGE_KEY = 'daichanbao_v1';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  let completed = new Set();
  let storageAvailable = true;
  let activeCategory = 'all';
  let navHighlight = 'all';
  let scrollSpyFrame = 0;
  let statusFilter = 'all';
  let priorityFilter = 'all';
  let searchQuery = '';
  let toastTimer = null;

  const els = {
    headerRing: $('#headerRing'), headerPct: $('#headerPct'), headerCount: $('#headerCount'),
    saveState: $('#saveState'), progressRing: $('#progressRing'), progressPct: $('#progressPct'),
    checkedCount: $('#checkedCount'), coreCount: $('#coreCount'), optionalCount: $('#optionalCount'),
    progressTitle: $('#progressTitle'), progressHint: $('#progressHint'),
    mustDone: $('#mustDone'), mustTotal: $('#mustTotal'), mustBar: $('#mustBar i'),
    recDone: $('#recDone'), recTotal: $('#recTotal'), recBar: $('#recBar i'),
    optDone: $('#optDone'), optTotal: $('#optTotal'), optBar: $('#optBar i'),
    categoryNav: $('#categoryNav'), itemsRoot: $('#itemsRoot'), resultSummary: $('#resultSummary'),
    emptyState: $('#emptyState'), completionNote: $('#completionNote'), completionTitle: $('#completionTitle'), completionText: $('#completionText'),
    searchInput: $('#searchInput'), priorityFilter: $('#priorityFilter'), resetBtn: $('#resetBtn'),
    resetDialog: $('#resetDialog'), resetCount: $('#resetCount'), cancelReset: $('#cancelReset'), confirmReset: $('#confirmReset'),
    printBtn: $('#printBtn'), clearFiltersBtn: $('#clearFiltersBtn'), toast: $('#toast')
  };

  /* ---------- Persistence ---------- */
  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      const ids = Array.isArray(parsed.checked) ? parsed.checked : [];
      completed = new Set(ids.filter(id => ITEM_BY_ID.has(id)));
    } catch (error) {
      storageAvailable = detectStorage();
    }
  }
  function detectStorage() {
    try { const k = '__dcb_test__'; window.localStorage.setItem(k, '1'); window.localStorage.removeItem(k); return true; } catch (e) { return false; }
  }
  function saveState() {
    if (!storageAvailable) return false;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, checked: Array.from(completed), updatedAt: new Date().toISOString() }));
      els.saveState.classList.remove('pulse'); void els.saveState.offsetWidth; els.saveState.classList.add('pulse');
      return true;
    } catch (error) {
      storageAvailable = false;
      els.saveState.innerHTML = '<i style="background:#B55844"></i><span>仅本次打开有效</span>';
      return false;
    }
  }
  function showToast(message) {
    window.clearTimeout(toastTimer); els.toast.textContent = message; els.toast.classList.add('show');
    toastTimer = window.setTimeout(() => els.toast.classList.remove('show'), 2200);
  }

  /* ---------- Rendering ---------- */
  function checked(id) { return completed.has(id); }
  function pct(done, total) { return total === 0 ? 0 : Math.round(done / total * 100); }

  function renderNavigation() {
    const selectedNav = activeCategory === 'all' ? navHighlight : activeCategory;
    const activeAttrs = id => `${selectedNav === id ? 'is-active' : ''}" aria-pressed="${selectedNav === id}"${selectedNav === id ? ' aria-current="location"' : ''}`;
    const allButton = `<button type="button" class="cat-btn ${activeAttrs('all')} data-cat="all" style="--cat-accent:#183C35;--cat-soft:#F1E9DA"><span class="cat-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="m8 11 2.3 2.3L8 15.6m5-4.6h3m-3 4h3"/></svg></span><span class="cat-text"><strong>全部清单</strong></span><span class="cat-count">${completed.size}/${TOTAL}</span></button>`;
    els.categoryNav.innerHTML = allButton + CATEGORIES.map(cat => {
      const done = cat.items.filter(i => checked(i.id)).length;
      return `<button type="button" class="cat-btn ${activeAttrs(cat.id)} data-cat="${cat.id}" style="--cat-accent:${cat.accent};--cat-soft:${cat.soft}"><span class="cat-ico">${ICONS[cat.icon]}</span><span class="cat-text"><strong>${escapeHtml(cat.nav)}</strong></span><span class="cat-count">${done}/${cat.items.length}</span></button>`;
    }).join('');
    keepActiveNavVisible(selectedNav, 'auto');
  }

  // While the full list is shown, the dark active pill follows the section
  // currently being read. On narrow screens the horizontal category strip
  // also scrolls sideways so that the active pill stays in view.
  function keepActiveNavVisible(id, behavior) {
    if (!els.categoryNav || els.categoryNav.scrollWidth <= els.categoryNav.clientWidth + 1) return;
    const button = els.categoryNav.querySelector(`.cat-btn[data-cat="${id}"]`);
    if (!button) return;
    const targetLeft = button.offsetLeft - (els.categoryNav.clientWidth - button.offsetWidth) / 2;
    els.categoryNav.scrollTo({ left: Math.max(0, targetLeft), behavior });
  }

  function setNavHighlight(id) {
    if (navHighlight === id) return;
    navHighlight = id;
    if (activeCategory !== 'all') return;
    $$('.cat-btn', els.categoryNav).forEach(button => {
      const on = button.dataset.cat === id;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', String(on));
      if (on) button.setAttribute('aria-current', 'location'); else button.removeAttribute('aria-current');
    });
    keepActiveNavVisible(id, 'smooth');
  }

  function updateScrollSpy() {
    if (activeCategory !== 'all') return;
    const blocks = $$('.category-block', els.itemsRoot);
    if (!blocks.length) { setNavHighlight('all'); return; }
    // A section becomes current when its heading crosses the reading line
    // just below the sticky header. Above the first section, "全部清单"
    // stays highlighted.
    const readingLine = Math.min(220, Math.max(140, window.innerHeight * 0.2));
    let current = 'all';
    for (const block of blocks) {
      if (block.getBoundingClientRect().top <= readingLine) current = block.dataset.category;
      else break;
    }
    setNavHighlight(current);
  }

  function queueScrollSpy() {
    if (scrollSpyFrame) return;
    scrollSpyFrame = window.requestAnimationFrame(() => {
      scrollSpyFrame = 0;
      updateScrollSpy();
    });
  }

  function renderItem(item) {
    const isChecked = checked(item.id);
    return `<label class="item ${isChecked ? 'is-checked' : ''}" for="item-${item.id}">
      <input type="checkbox" id="item-${item.id}" data-id="${item.id}" ${isChecked ? 'checked' : ''}>
      <span class="checkmark" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none"><path d="M3.2 8.4 6.5 11.5 12.7 4.8" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      <span class="item-body">
        <span class="item-top"><span class="item-name">${escapeHtml(item.name)}</span><span class="pri pri-${item.priority === 'must' ? 'must' : item.priority === 'recommended' ? 'rec' : 'opt'}">${PRIORITY_LABEL[item.priority]}</span></span>
        <span class="item-note">${escapeHtml(item.note)}</span>
      </span>
      <span class="item-qty"><strong>${escapeHtml(item.qty)}</strong></span>
    </label>`;
  }

  function renderCategoryBlock(cat, items, animate) {
    const done = cat.items.filter(i => checked(i.id)).length;
    const percent = pct(done, cat.items.length);
    return `<section class="category-block" data-category="${cat.id}" aria-labelledby="cat-title-${cat.id}" style="--accent:${cat.accent};--soft:${cat.soft};${animate ? '' : 'animation:none'}">
      <header class="category-head">
        <span class="cat-icon-lg" aria-hidden="true">${ICONS[cat.icon]}</span>
        <div class="cat-heading"><h3 id="cat-title-${cat.id}">${escapeHtml(cat.title)}</h3><p>${escapeHtml(cat.desc)}</p></div>
        <div class="cat-progress" aria-label="本分类已备 ${done} / ${cat.items.length} 项"><strong>${done}</strong><small>/ ${cat.items.length} 已备</small><em><i style="width:${percent}%"></i></em></div>
      </header>
      <div class="items">${items.map(renderItem).join('')}</div>
    </section>`;
  }

  function visibleItems(cat) {
    const q = searchQuery.trim().toLowerCase();
    return cat.items.filter(item => {
      if (statusFilter === 'todo' && checked(item.id)) return false;
      if (statusFilter === 'done' && !checked(item.id)) return false;
      if (priorityFilter !== 'all' && item.priority !== priorityFilter) return false;
      if (q) {
        const haystack = `${item.name} ${item.note} ${item.qty} ${PRIORITY_LABEL[item.priority]}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  function renderChecklist(animate = false) {
    const groups = [];
    CATEGORIES.forEach(cat => {
      if (activeCategory !== 'all' && activeCategory !== cat.id) return;
      const items = visibleItems(cat);
      if (items.length) groups.push({ cat, items });
    });
    const visibleCount = groups.reduce((sum, g) => sum + g.items.length, 0);
    els.itemsRoot.innerHTML = groups.map(g => renderCategoryBlock(g.cat, g.items, animate)).join('');
    els.emptyState.hidden = visibleCount > 0;
    els.itemsRoot.hidden = visibleCount === 0;
    els.resultSummary.hidden = visibleCount === 0;
    if (visibleCount > 0) {
      let label = '全部清单';
      if (activeCategory !== 'all') label = CATEGORIES.find(c => c.id === activeCategory).title;
      if (searchQuery.trim()) label = `搜索“${escapeHtml(searchQuery.trim())}”`;
      const filterBits = [];
      if (statusFilter === 'todo') filterBits.push('仅未准备');
      if (statusFilter === 'done') filterBits.push('仅已备齐');
      if (priorityFilter !== 'all') filterBits.push(PRIORITY_LABEL[priorityFilter]);
      els.resultSummary.innerHTML = `<span>正在显示：<strong>${label}</strong>${filterBits.length ? ' · ' + filterBits.join(' · ') : ''}　共 ${visibleCount} 项</span><span class="legend"><span><i class="lg-must"></i>必备</span><span><i class="lg-rec"></i>建议</span><span><i class="lg-opt"></i>机动加分</span></span>`;
    }
    updateCounts();
    updateScrollSpy();
  }

  function updateCounts() {
    const coreDone = CORE_ITEMS.filter(i => checked(i.id)).length;
    const corePercent = pct(coreDone, CORE_TOTAL);
    const allDone = CATEGORIES.reduce((sum, c) => sum + c.items.filter(i => checked(i.id)).length, 0);
    const groups = { must: ALL_ITEMS.filter(i => i.priority === 'must'), recommended: ALL_ITEMS.filter(i => i.priority === 'recommended'), optional: ALL_ITEMS.filter(i => i.priority === 'optional') };
    const doneBy = key => groups[key].filter(i => checked(i.id)).length;
    const mustDoneN = doneBy('must'), recDoneN = doneBy('recommended'), optDoneN = doneBy('optional');
    [['must', 'must', mustDoneN], ['rec', 'recommended', recDoneN], ['opt', 'optional', optDoneN]].forEach(([key, groupKey, n]) => {
      els[key + 'Done'].textContent = n;
      els[key + 'Total'].textContent = groups[groupKey].length;
      els[key + 'Bar'].style.width = pct(n, groups[groupKey].length) + '%';
    });
    els.progressRing.style.setProperty('--value', corePercent);
    els.progressRing.setAttribute('aria-valuenow', String(corePercent));
    els.progressPct.textContent = corePercent + '%';
    els.headerRing.style.setProperty('--value', corePercent);
    els.headerPct.textContent = corePercent + '%';
    els.headerCount.textContent = `${coreDone} / ${CORE_TOTAL} 项`;
    els.checkedCount.textContent = allDone; els.coreCount.textContent = CORE_TOTAL; els.optionalCount.textContent = groups.optional.length;
    els.mustTotal.textContent = groups.must.length; els.recTotal.textContent = groups.recommended.length; els.optTotal.textContent = groups.optional.length;
    $('#todoCount').textContent = TOTAL - allDone; $('#doneCount').textContent = allDone;
    $$('.filter-btn').forEach(btn => { const on = btn.dataset.status === statusFilter; btn.classList.toggle('is-active', on); btn.setAttribute('aria-pressed', String(on)); });
    $('#totalItemCount').textContent = TOTAL;

    // Dynamic next-step guidance
    const docsCat = CATEGORIES.find(c => c.id === 'docs');
    const docsDone = docsCat.items.filter(i => checked(i.id)).length;
    const missingMust = groups.must.find(i => !checked(i.id));
    const missingRec = groups.recommended.find(i => !checked(i.id));
    if (coreDone === CORE_TOTAL) {
      els.progressTitle.textContent = allDone === TOTAL ? '全部清单已备齐，太棒了！' : '核心待产包已就绪！';
      els.progressHint.textContent = '带上证件小包，确认路线与陪产人，留意身体信号。机动项按医院要求与分娩方式准备即可，不必为凑进度而买。';
    } else if (docsDone < docsCat.items.length) {
      els.progressTitle.textContent = '先装好证件与随身小包';
      els.progressHint.textContent = '把身份证、医保卡、产检资料和手机充电用品集中放进一个防水袋，由陪产人随身背，出发时拿上就走。';
    } else if (missingMust) {
      els.progressTitle.textContent = `还有 ${groups.must.length - mustDoneN} 项必备待准备`;
      els.progressHint.textContent = `建议先处理「${missingMust.name}」。必备项备齐后，再按住院时长补齐建议项。`;
    } else {
      els.progressTitle.textContent = '必备已齐，继续补齐建议项';
      els.progressHint.textContent = `核心还差 ${CORE_TOTAL - coreDone} 项建议物品，先从「${missingRec ? missingRec.name : '可机动的产后用品'}」开始，按实际需要准备即可。`;
    }
    els.completionNote.hidden = coreDone !== CORE_TOTAL;
    if (coreDone === CORE_TOTAL) {
      els.completionTitle.textContent = allDone === TOTAL ? '全部 61 项都准备好了，安心迎接宝宝！' : '核心待产包已备齐，给自己一个赞！';
      els.completionText.textContent = '还要记得：确认去医院的路线与夜间联系人，把紧急信号告诉陪产人。其余的机动项，按医院要求与宝宝出生后的实际需要再准备。';
    }
  }

  function updateAll(animate = false) {
    renderNavigation(); renderChecklist(animate); updateCounts();
  }

  /* ---------- Events ---------- */
  els.itemsRoot.addEventListener('change', event => {
    const input = event.target.closest('input[type="checkbox"]');
    if (!input) return;
    const id = input.dataset.id;
    if (!ITEM_BY_ID.has(id)) return;
    if (input.checked) completed.add(id); else completed.delete(id);
    saveState();
    const wasScrolled = window.scrollY;
    updateAll(false);
    if (statusFilter !== 'all') {
      // If filtering only checked/unchecked, keep focus on a sensible remaining item.
      const next = $('#itemsRoot input[type="checkbox"]');
      if (next) next.focus({ preventScroll: true });
    } else {
      const restored = document.getElementById('item-' + id);
      if (restored && document.activeElement === document.body) restored.focus({ preventScroll: true });
    }
    if (Math.abs(window.scrollY - wasScrolled) > 2) window.scrollTo({ top: wasScrolled, behavior: 'instant' });
  });

  els.categoryNav.addEventListener('click', event => {
    const btn = event.target.closest('.cat-btn'); if (!btn) return;
    const next = btn.dataset.cat;
    if (activeCategory === next) return;
    const previousScrollY = window.scrollY;
    const previousScrollX = window.scrollX;
    // Switching category changes how many cards are rendered. Clear any previous
    // height reservation first so we measure the new natural document height.
    els.itemsRoot.style.paddingBottom = '';
    activeCategory = next; renderNavigation(); renderChecklist(true);
    // Never scroll the page to the checklist heading on category click.
    // If the shorter category list reduces the document height below the
    // current viewport position, reserve just enough space to keep the exact
    // scroll offset. The reservation is removed on the next category switch.
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const missingHeight = previousScrollY - maxScroll;
    if (missingHeight > 0) els.itemsRoot.style.paddingBottom = `${Math.ceil(missingHeight)}px`;
    if (window.scrollY !== previousScrollY || window.scrollX !== previousScrollX) {
      window.scrollTo({ top: previousScrollY, left: previousScrollX, behavior: 'instant' });
    }
    const activeButton = els.categoryNav.querySelector(`.cat-btn[data-cat="${next}"]`);
    if (activeButton) activeButton.focus({ preventScroll: true });
    updateScrollSpy();
  });

  $$('.filter-btn').forEach(btn => btn.addEventListener('click', () => { statusFilter = btn.dataset.status; renderChecklist(false); }));

  els.priorityFilter.addEventListener('change', () => { priorityFilter = els.priorityFilter.value; renderChecklist(false); });

  let searchTimer;
  els.searchInput.addEventListener('input', () => {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => {
      searchQuery = els.searchInput.value;
      if (searchQuery.trim() && activeCategory !== 'all') { activeCategory = 'all'; }
      if (searchQuery.trim()) { statusFilter = 'all'; priorityFilter = 'all'; els.priorityFilter.value = 'all'; }
      updateAll(false);
    }, 80);
  });

  function clearFilters() {
    searchQuery = ''; els.searchInput.value = ''; statusFilter = 'all'; priorityFilter = 'all'; els.priorityFilter.value = 'all'; activeCategory = 'all';
    updateAll(false);
  }
  els.clearFiltersBtn.addEventListener('click', clearFilters);

  els.resetBtn.addEventListener('click', () => {
    els.resetCount.textContent = completed.size;
    if (typeof els.resetDialog.showModal === 'function') els.resetDialog.showModal(); else if (window.confirm('确定清空所有勾选记录吗？')) { completed.clear(); saveState(); updateAll(false); }
  });
  els.cancelReset.addEventListener('click', () => els.resetDialog.close());
  els.resetDialog.addEventListener('click', event => { if (event.target === els.resetDialog) els.resetDialog.close(); });
  els.confirmReset.addEventListener('click', () => {
    completed.clear(); saveState(); els.resetDialog.close(); updateAll(false);
    showToast('已清空全部勾选，重新开始吧');
  });

  els.printBtn.addEventListener('click', () => {
    clearFilters();
    showToast('已展开全部清单，准备打印…');
    window.setTimeout(() => window.print(), 180);
  });

  window.addEventListener('beforeprint', () => { clearFilters(); });
  window.addEventListener('scroll', queueScrollSpy, { passive: true });
  window.addEventListener('resize', queueScrollSpy, { passive: true });

  /* ---------- Boot ---------- */
  loadState();
  if (!storageAvailable) { els.saveState.innerHTML = '<i style="background:#B55844"></i><span>仅本次打开有效</span>'; }
  updateAll(true);
})();

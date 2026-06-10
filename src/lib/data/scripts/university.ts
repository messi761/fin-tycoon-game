import type { Script } from "@/types";

export const UNIVERSITY_SCRIPT: Script = {
  chapter: "university",
  ageRange: [18, 22],
  stages: [
    // ============ 大一·上 ============
    {
      semester: 1,
      title: "大一·上学期",
      events: [
        {
          id: "orientation",
          type: "narrative",
          text: "拖着行李箱走进校门的那一刻，你深吸一口气。前世的一切仿佛一场梦。这一世，你叫林晨，18岁，金融系大一新生。你暗自发誓：这一次，一定要不一样。",
        },
        {
          id: "dorm_assignment",
          type: "narrative",
          text: "宿舍是四人间。三个室友分别来自不同省份：东北的李明大大咧咧、江浙的张伟精明务实、广东的陈浩热情开朗。你们彼此打量，寒暄中透着初识的拘谨。",
        },
        {
          id: "first_class_choice",
          type: "choice",
          text: "第一堂课是《微观经济学》。教授提问了一个供需曲线的问题，全班沉默。你知道答案。",
          choices: [
            {
              text: "举手回答，展示实力",
              effects: { "skills.finance": 5, "player.reputation": 15, "skills.speech": 2, "flags.showedOff": true },
              narrative: "你站起来，条理清晰地给出了完美答案。教授推了推眼镜：'很好，你叫什么名字？' 全班侧目。",
            },
            {
              text: "低调记笔记，不引人注目",
              effects: { "skills.finance": 3, "skills.excel": 2, "flags.stayedLowKey": true },
              narrative: "你在笔记本上默默写下答案。锋芒太露未必是好事，你有四年时间慢慢来。",
            },
          ],
        },
        {
          id: "club_fair",
          type: "choice",
          text: "社团招新日，校园里横幅飘扬。金融协会的学长在讲K线图，编程社团的摊位摆着机器人，辩论队的学姐口若悬河。",
          choices: [
            {
              text: "加入金融协会",
              effects: { "skills.social": 5, "flags.joinedFinanceClub": true },
              narrative: "你加入了金融协会。这里聚集了全校对金融市场最痴迷的一群人，你如鱼得水。",
            },
            {
              text: "加入编程社团",
              effects: { "skills.python": 5, "flags.joinedCodingClub": true },
              narrative: "你加入了编程社团。前世你对代码一窍不通，这一世你要掌握这个新时代的必备技能。",
            },
            {
              text: "加入辩论队",
              effects: { "skills.speech": 5, "skills.social": 3, "flags.joinedDebate": true },
              narrative: "辩论队的气氛让你血脉贲张。逻辑、表达、临场反应——这些是金融人的核心能力。",
            },
            {
              text: "都不参加，独自泡图书馆",
              effects: { "skills.finance": 4, "skills.python": 3, "player.energy": -5 },
              narrative: "你婉拒了所有社团。社交可以等，但基础必须打牢。图书馆成了你的第二个宿舍。",
            },
          ],
        },
        {
          id: "first_midterm",
          type: "narrative",
          text: "期中考试成绩公布。你站在公告栏前，从上往下找自己的名字——第一名，GPA 3.9。室友们开始叫你'学霸'。",
          effects: { "player.reputation": 10, "player.mood": 10 },
        },
        {
          id: "weekend_choice",
          type: "choice",
          text: "周末到了。室友们有的去网吧开黑，有的去逛街。你怎么安排？",
          choices: [
            {
              text: "去图书馆自习",
              effects: { "skills.finance": 3, "skills.python": 2, "player.energy": -10 },
              narrative: "你在图书馆从早上待到闭馆。自律，是重生者最大的武器。",
            },
            {
              text: "和室友们去聚餐团建",
              effects: { "skills.social": 4, "player.mood": 15, "player.money": -200 },
              narrative: "一顿火锅拉近了室友距离。李明说你是'闷骚型学霸'，大家都笑了。",
            },
            {
              text: "去操场跑步锻炼",
              effects: { "player.energy": 15, "player.mood": 5 },
              narrative: "身体是革命的本钱。前世你在加班中透支了健康，这一世你要活得更好。",
            },
          ],
        },
        {
          id: "first_friend",
          type: "narrative",
          text: "某天在图书馆，陈浩坐到了你对面。他盯着你的《证券分析》，眼睛发亮：'你也看这个？' 从那天起，你们成了最好的朋友。",
          effects: { "skills.social": 3, "player.mood": 10 },
        },
        {
          id: "semester1_end_choice",
          type: "choice",
          text: "寒假将至。你有整整一个月的自由时间。",
          choices: [
            {
              text: "提前学下学期的课",
              effects: { "skills.finance": 5, "skills.excel": 3, "flags.preppedAhead": true },
              narrative: "你借了下学期的教材，寒假啃完了三门专业课。下学期，你将一骑绝尘。",
            },
            {
              text: "找个短期兼职攒钱",
              effects: { "player.money": 2000, "skills.social": 2, "flags.workedOverBreak": true },
              narrative: "你在家附近的奶茶店做了一个月兼职。钱不多，但体会到赚钱的辛苦。",
            },
            {
              text: "好好休息，陪陪家人",
              effects: { "player.energy": 20, "player.mood": 15, "player.money": -500 },
              narrative: "你陪爸妈去了趟旅游。重生一次，你更懂得珍惜和家人在一起的时光。",
            },
          ],
        },
        {
          id: "budget_crisis",
          type: "choice",
          text: "月底了，你看了看银行卡余额——只剩下800块。距离下个月生活费到账还有两周。室友李明在群里喊聚餐。",
          choices: [
            {
              text: "坦诚说没钱，不去了",
              effects: { "player.mood": -5, "skills.social": -2, "player.money": 50 },
              narrative: "你在宿舍煮了碗泡面。省钱的滋味不好受，但至少没打肿脸充胖子。",
            },
            {
              text: "硬着头皮去，AA制少点点",
              effects: { "player.money": -150, "player.mood": 10, "skills.social": 3 },
              narrative: "你去了，点了一份最便宜的炒饭。大家聊得热火朝天，你觉得这150块花得值。",
            },
            {
              text: "用花呗支付，下个月再说",
              effects: { "player.money": -200, "player.mood": 8, "skills.social": 3, "flags.firstHuabei": true },
              narrative: "你打开花呗付了账。现在的你需要社交——这200块是社交投资，不是消费。",
            },
          ],
        },
      ],
    },
    // ============ 大一·下 ============
    {
      semester: 2,
      title: "大一·下学期",
      events: [
        {
          id: "spring_return",
          type: "narrative",
          text: "新学期开始了。校园里的玉兰花开了，你对这个学期的课程充满信心。",
          condition: { "flags.preppedAhead": true },
        },
        {
          id: "spring_return_alt",
          type: "narrative",
          text: "新学期开始。寒假休息得不错，你精神饱满地迎接新课程。",
          condition: { "flags.preppedAhead": false },
        },
        {
          id: "stock_first_choice",
          type: "choice",
          text: "你在网上看到一篇关于股票投资的文章。手里攒了几千块，心里痒痒的。",
          choices: [
            {
              text: "买入人生第一支股票",
              effects: { "flags.boughtFirstStock": true, "skills.finance": 3, "player.money": -2000, "flags.aggressiveInvestor": true },
              narrative: "你买了某科技股。下完单那一刻心跳加速——这是真正的金融实战。",
            },
            {
              text: "先用模拟盘练习",
              effects: { "skills.finance": 4, "flags.cautiousInvestor": true },
              narrative: "你下载了一个模拟交易APP。先练手，不急着用真金白银冒险。",
            },
            {
              text: "把钱存定期，专心学习",
              effects: { "skills.finance": 2, "player.money": 50, "flags.noInvestYet": true },
              narrative: "你觉得自己知识还不够。与其盲目入场，不如先把基础打扎实。",
            },
          ],
        },
        {
          id: "stock_profit",
          type: "narrative",
          text: "你买的那支股票涨了20%！室友们围在你电脑前惊叹。这种'信息优势'的快感让你欲罢不能。",
          effects: { "player.money": 500, "player.mood": 15, "player.reputation": 10 },
          condition: { "flags.boughtFirstStock": true },
        },
        {
          id: "stock_fomo",
          type: "narrative",
          text: "你没买的那支股票大涨了。室友们都在讨论赚了多少。你心里有点后悔——但也更加坚定了学好投资的决心。",
          effects: { "skills.finance": 3 },
          condition: { "flags.cautiousInvestor": true },
        },
        {
          id: "excel_showdown",
          type: "choice",
          text: "《统计学》课程要求用Excel做数据分析作业。大部分同学只会用计算器，但你发现了更高效的方法。",
          choices: [
            {
              text: "教室友一起学Excel",
              effects: { "skills.excel": 3, "skills.social": 4, "player.reputation": 10, "flags.helpedOthers": true },
              narrative: "你花了一个晚上教三个室友用VLOOKUP和数据透视表。他们看你的眼神像在看大神。",
            },
            {
              text: "自己闷头钻研高阶技巧",
              effects: { "skills.excel": 6, "player.energy": -10 },
              narrative: "你自学了宏和VBA。在别人还在手动计算的时候，你已经一键出表了。",
            },
          ],
        },
        {
          id: "competition_notice",
          type: "choice",
          text: "学院公告栏贴出了'全国大学生金融建模大赛'的海报。一等奖5000元，还能去上海参加颁奖典礼。",
          choices: [
            {
              text: "果断报名，挑战自我",
              effects: { "flags.enteredCompetition": true, "player.energy": -15, "skills.finance": 2 },
              narrative: "你报了名。就算拿不到奖，准备比赛的过程本身就是最好的学习。",
            },
            {
              text: "觉得自己火候还不够",
              effects: {},
              narrative: "你看了历年获奖作品的难度，决定再修炼一年。明年再来。",
            },
          ],
        },
        {
          id: "dorm_bonding",
          type: "narrative",
          text: "期末考试前夜，宿舍四人通宵复习。凌晨三点，李明泡了四碗泡面，张伟放起了音乐。你们围着桌子边吃边聊，从考试聊到理想，从理想聊到人生。",
          effects: { "player.mood": 15, "player.energy": -5 },
        },
        {
          id: "freshman_year_end",
          type: "narrative",
          text: "大一结束了。你坐在操场的看台上，看着夕阳落下。一年前你拖着行李箱走进校门，一年后你已经不再是那个懵懂的新生。",
          effects: { "player.mood": 10 },
        },
        {
          id: "summer_internet_business",
          type: "choice",
          text: "暑假闲来无事，你在网上看到一个'闲鱼无货源电商'的教程。投入500块，据说一个月能赚两三千。",
          choices: [
            {
              text: "试试看，反正投入不大",
              effects: { "player.money": 1500, "skills.social": 2, "flags.triedSideHustle": true },
              narrative: "你折腾了一个月，从选品到客服全部自己来。虽然累，但赚到了第一笔'被动收入'。你开始理解了商业的本质——信息差和执行力。",
            },
            {
              text: "这是智商税，不碰",
              effects: { "skills.finance": 2 },
              narrative: "你仔细分析了商业模式后觉得利润太薄。有这时间不如多学点硬技能。但你还是把这个商业模型记在了笔记里——批判性思考本身就是收获。",
            },
          ],
        },
        {
          id: "parents_call",
          type: "narrative",
          text: "晚上妈妈打来电话。她问你学习怎么样、有没有好好吃饭、钱够不够花。你听着电话那头熟悉的声音，想起前世因为工作忙而错过的无数次家庭聚会。这一世，你要对得起这份爱。",
          effects: { "player.mood": 10 },
        },
        {
          id: "rainy_day_reading",
          type: "narrative",
          text: "一个下雨的周三下午，你窝在宿舍看书。窗外雨声淅沥，你读到巴菲特那句'别人贪婪时我恐惧，别人恐惧时我贪婪'，突然觉得这句话比任何技术分析都有力量。投资，本质上是人性的博弈。",
          effects: { "skills.finance": 3, "player.mood": 5 },
        },
      ],
    },
    // ============ 大二·上 ============
    {
      semester: 3,
      title: "大二·上学期",
      events: [
        {
          id: "sophomore_start",
          type: "narrative",
          text: "大二了。你走在校园里，新生们叫你'学长'。这种感觉很奇妙——一年前你还在问路，现在你在给别人指路。",
          effects: { "player.reputation": 20 },
        },
        {
          id: "python_choice",
          type: "choice",
          text: "你意识到金融行业正在被科技改变。量化交易、算法做市、智能投顾——不懂编程的金融人正在被淘汰。",
          choices: [
            {
              text: "全力学Python，转型量化",
              effects: { "skills.python": 8, "flags.quantPath": true },
              narrative: "你买了一本《Python金融数据分析》，每天写代码到深夜。量化金融的大门正在向你打开。",
            },
            {
              text: "重点学金融理论，走传统路线",
              effects: { "skills.finance": 6, "skills.speech": 2, "flags.traditionalPath": true },
              narrative: "你选择了深耕传统金融。巴菲特、格雷厄姆、达摩达兰——你一个个啃过去。",
            },
            {
              text: "两手都要抓，均衡发展",
              effects: { "skills.finance": 3, "skills.python": 4, "skills.excel": 2 },
              narrative: "你觉得两者都重要。白天学金融理论，晚上写代码，虽然累但充实。",
            },
          ],
        },
        {
          id: "club_leader_opportunity",
          type: "choice",
          text: "你所在的社团面临换届。老会长私下找你：'我觉得你最合适。'",
          choices: [
            {
              text: "主动请缨，担任会长",
              effects: { "flags.became_club_leader": true, "skills.social": 5, "skills.speech": 5, "player.reputation": 30 },
              condition: { "flags.joinedFinanceClub": true },
              narrative: "你站了起来。'我愿意。' 三个字，开启了你大学最辉煌的一段经历。",
            },
            {
              text: "主动请缨，担任会长",
              effects: { "flags.became_club_leader": true, "skills.python": 3, "skills.social": 5, "player.reputation": 25 },
              condition: { "flags.joinedCodingClub": true },
              narrative: "你接任了编程社团的会长。第一次开全员大会，台下五十双眼睛看着你。",
            },
            {
              text: "婉拒，专注学业",
              effects: { "skills.finance": 5, "skills.python": 5 },
              narrative: "你摇了摇头。领导社团意味着每周至少十个小时的投入，你有更重要的事。",
            },
          ],
        },
        {
          id: "campus_lecture",
          type: "narrative",
          text: "一位从高盛回来的校友回校做讲座。她讲量化交易、风险管理、全球市场。你在台下听得入神——那才是你想要的未来。",
          effects: { "skills.finance": 3, "player.mood": 10 },
        },
        {
          id: "side_hustle_choice",
          type: "choice",
          text: "有同学在校园里做起了小生意——代购、二手书、甚至炒鞋。陈浩问你要不要一起搞。",
          choices: [
            {
              text: "和陈浩合伙做校园代购",
              effects: { "player.money": 3000, "skills.social": 4, "flags.didBusiness": true },
              narrative: "你们建了一个微信群，帮同学代购潮牌。一个月下来居然赚了三千块。陈浩说：'你小子有商业头脑！'",
            },
            {
              text: "研究怎么用Python做量化交易",
              effects: { "skills.python": 4, "skills.finance": 3, "player.energy": -10, "flags.builtBot": true },
              narrative: "你开始尝试用Python写一个简单的交易策略回测。虽然第一个策略亏了（模拟），但方向是对的。",
            },
            {
              text: "不折腾，保持专注",
              effects: { "skills.finance": 3, "player.energy": 10 },
              narrative: "你觉得学生主业还是学习。赚钱的机会以后多的是。",
            },
          ],
        },
        {
          id: "first_research",
          type: "narrative",
          text: "你主动找到了金融系的导师，想参与他的量化研究项目。导师给了你一堆数据让你处理。你用Python三小时搞定了别人三天的工作量。导师很惊讶。",
          effects: { "skills.finance": 3, "skills.python": 3, "skills.excel": 3, "player.reputation": 15 },
        },
        {
          id: "coding_club_project",
          type: "narrative",
          text: "编程社团的项目评比中，你用pandas做的股票分析报告拿了第一名。评委老师说'这已经是大三的水平了'。",
          effects: { "skills.python": 5, "player.reputation": 15 },
          condition: { "flags.joinedCodingClub": true },
        },
        {
          id: "zhangwei_business",
          type: "choice",
          text: "室友张伟做起了校园代理，卖U盘和键盘。他拉你入伙：'你懂金融，我懂营销，咱俩合伙搞个校园电商平台怎么样？'",
          choices: [
            {
              text: "一起搞！注册个小程序",
              effects: { "player.money": 2000, "skills.social": 3, "player.reputation": 10, "flags.didBusiness": true },
              narrative: "你们在微信上开了个小程序商城，一个月流水破万。张伟拍着你的肩膀说：'咱俩是黄金搭档！'",
            },
            {
              text: "婉拒，但给他一些财务建议",
              effects: { "skills.finance": 2, "skills.social": 2 },
              narrative: "你帮张伟算了一下成本和定价策略。他感激地说：'不愧是学金融的。'",
            },
          ],
        },
        {
          id: "roommate_hangout",
          type: "narrative",
          text: "周末晚上，李明提议打牌。四个人围坐在宿舍，输了的人要接受真心话大冒险。张伟输得最惨，被迫给隔壁班的女生发了一条表白消息——后来那女生居然真的答应了。你们笑疯了。",
          effects: { "player.mood": 15, "skills.social": 2 },
        },
      ],
    },
    // ============ 大二·下 ============
    {
      semester: 4,
      title: "大二·下学期",
      events: [
        {
          id: "internship_season",
          type: "narrative",
          text: "暑期实习招聘季来了。你走在校园里，到处是穿着正装去面试的同学。空气中弥漫着焦虑和期待。",
        },
        {
          id: "internship_strategy",
          type: "choice",
          text: "投简历的策略很重要。你打算怎么定位自己？",
          choices: [
            {
              text: "海投大公司，争取名企光环",
              effects: { "flags.appliedBigFirms": true, "player.energy": -15, "skills.speech": 3 },
              narrative: "你投了中信、中金、华泰、招商……每份简历都根据JD精心修改。",
            },
            {
              text: "聚焦量化岗，发挥技术优势",
              effects: { "flags.appliedQuant": true, "skills.python": 3, "player.energy": -10 },
              narrative: "你的Python能力是你的王牌。你专门投了量化研究岗位，差异化竞争。",
              condition: { "flags.quantPath": true },
            },
            {
              text: "先找小公司练手",
              effects: { "flags.appliedSmallFirms": true, "skills.social": 2, "player.mood": 5 },
              narrative: "你觉得第一份实习不必太挑。先上车，积累经验再说。",
            },
          ],
        },
        {
          id: "interview_challenge",
          type: "choice",
          text: "一家不错的公司给了你面试。面试官问了一个你没有准备的刁钻问题：'如果美联储明天加息50个基点，你会怎么调整投资组合？'",
          choices: [
            {
              text: "用框架思维回答，诚实但不怯场",
              effects: { "flags.gotInternship": true, "player.reputation": 20, "player.mood": 15, "skills.speech": 3 },
              narrative: "'这个问题我还没系统研究过，但我的思路是……' 你的分析框架清晰，面试官频频点头。你拿到了offer。",
            },
            {
              text: "凭借积累的知识，给出专业回答",
              effects: { "flags.gotInternship": true, "player.reputation": 30, "skills.finance": 3 },
              narrative: "这个问题你刚好在《投资学》里学过。你从利率传导机制讲到资产配置再平衡，面试官当场给了你offer。",
            },
            {
              text: "紧张了，回答得不太理想",
              effects: { "player.mood": -10, "skills.speech": 2 },
              narrative: "面试后你很沮丧。但走出大楼时你告诉自己：这只是第一次，怕什么。",
            },
          ],
        },
        {
          id: "first_internship_start",
          type: "narrative",
          text: "你开始了人生第一份实习。每天早上六点半起床挤地铁，晚上回宿舍还要复盘白天学到的东西。累，但是很充实。",
          effects: { "flags.had_internship": true, "player.money": 3000, "skills.finance": 5, "player.energy": -15 },
          condition: { "flags.gotInternship": true },
        },
        {
          id: "no_internship_yet",
          type: "narrative",
          text: "这次没拿到心仪的offer。但你并不气馁——暑假你用这段时间自学了量化交易的进阶内容。有时候，慢就是快。",
          effects: { "skills.python": 5, "skills.finance": 3 },
          condition: { "flags.gotInternship": false },
        },
        {
          id: "investment_decision",
          type: "choice",
          text: "实习工资到手，加上之前的积蓄，你手里有了一笔小钱。怎么处理？",
          choices: [
            {
              text: "投入股市，让钱生钱",
              effects: { "player.money": -3000, "flags.heavyInvestor": true },
              narrative: "你把大部分钱投进了你研究已久的几支股票。高风险高回报——这正是你重生的意义。",
            },
            {
              text: "存一半投一半",
              effects: { "player.money": -1500 },
              narrative: "你留了一半做安全垫，另一半用于投资。稳健但不保守。",
            },
          ],
          condition: { "flags.gotInternship": true },
        },
        {
          id: "sophomore_year_end",
          type: "narrative",
          text: "两年了。你照了照镜子，发现自己的眼神变得更加坚定。你不再是那个需要'重生'才能翻盘的失败者——你正在亲手创造属于自己的人生。",
          effects: { "player.mood": 10 },
        },
        {
          id: "dorm_renovation",
          type: "choice",
          text: "室友张伟提议合资买一台空调扇：'夏天太热了，四个人每人出150就够了。' 但你最近手头有点紧。",
          choices: [
            {
              text: "出钱，改善宿舍条件",
              effects: { "player.money": -150, "player.mood": 10, "skills.social": 2 },
              narrative: "空调扇到了的那天，四个人围在出风口前像个傻子一样笑。小确幸，就是和室友一起对抗夏天的感觉。",
            },
            {
              text: "提议大家一起省钱，靠风扇扛过去",
              effects: { "player.money": 50, "player.reputation": 5 },
              narrative: "你说服了室友们：'省下的钱可以投资。' 虽然热了点，但四个人一起熬过的夏天，也是一段回忆。",
            },
          ],
        },
        {
          id: "chenhao_family_issue",
          type: "narrative",
          text: "陈浩最近情绪低落。他妈妈生病住院了，但他不想让室友知道。你无意中看到他半夜在走廊里打电话，声音哽咽。第二天早上，你在他的桌上放了一杯热豆浆——什么都没说。",
          effects: { "player.mood": 5, "skills.social": 3 },
        },
        {
          id: "first_credit_card",
          type: "choice",
          text: "银行来学校推广信用卡。开卡送一个行李箱，首年免年费。你在想要不要办一张。",
          choices: [
            {
              text: "办一张，建立信用记录",
              effects: { "player.money": 100, "flags.hasCreditCard": true },
              narrative: "你办了一张。理性使用信用卡是理财的必修课——这是你给自己的金融教育。",
            },
            {
              text: "不办，信用卡是消费主义的陷阱",
              effects: { "skills.finance": 2 },
              narrative: "你想了想，觉得自己现在的消费习惯还没稳定。等更成熟了再说。",
            },
          ],
        },
      ],
    },
    // ============ 大三·上 ============
    {
      semester: 5,
      title: "大三·上学期",
      events: [
        {
          id: "junior_start",
          type: "narrative",
          text: "大三了。走在校园里，你已经是'老学长'了。有时候你会看到大一新生迷茫的眼神，就像两年前的自己。",
        },
        {
          id: "networking_event",
          type: "choice",
          text: "学院组织了金融行业校友交流会。很多在投行、基金、私募工作的校友都回来了。",
          choices: [
            {
              text: "主动出击，加遍所有人微信",
              effects: { "skills.social": 5, "player.reputation": 20, "skills.speech": 3, "flags.builtNetwork": true },
              narrative: "你端着一杯橙汁，和每一个校友都聊了几句。一个做PE的师兄甚至当场说'你明年可以来我们这儿实习'。",
            },
            {
              text: "精挑细选，只和感兴趣的人聊",
              effects: { "skills.finance": 3, "skills.social": 3, "player.reputation": 10 },
              narrative: "你只找了两个做量化的校友深聊。一个小时的深度交流，比加五十个微信更有价值。",
            },
            {
              text: "不去，在图书馆学习",
              effects: { "skills.finance": 4, "skills.python": 3 },
              narrative: "你看了看活动通知，又看了看桌上的书。人脉重要，但实力更重要。",
            },
          ],
        },
        {
          id: "competition_final",
          type: "narrative",
          text: "你终于参加了金融建模大赛。和陈浩组队奋战两个月，你们拿到了全国二等奖——奖金1万元，还收到了好几家公司的面试邀请。",
          effects: { "flags.won_competition": true, "player.money": 10000, "player.reputation": 50, "skills.finance": 5 },
          condition: { "flags.enteredCompetition": true },
        },
        {
          id: "late_competition",
          type: "choice",
          text: "又看到金融建模大赛的通知。去年你放弃了，今年呢？",
          choices: [
            {
              text: "这次必须参加",
              effects: { "flags.won_competition": true, "player.money": 8000, "player.reputation": 35, "skills.finance": 4 },
              narrative: "经过一年的准备，你的实力今非昔比。虽然没有拿到一等奖，但二等奖也足够证明自己。",
            },
            {
              text: "还是专注在其他事上",
              effects: { "skills.finance": 2, "skills.python": 2 },
              narrative: "每个人的路不同。你觉得比赛不是衡量能力的唯一标准。",
            },
          ],
          condition: { "flags.enteredCompetition": false },
        },
        {
          id: "trading_lesson",
          type: "choice",
          text: "市场突然大跌，你的持仓浮亏15%。陈浩慌了，问你怎么办。",
          choices: [
            {
              text: "冷静分析，逢低加仓",
              effects: { "player.money": -2000, "skills.finance": 5, "flags.heldThroughCrash": true },
              narrative: "你在别人恐慌时加仓了。前世你见过太多这样的轮回——恐惧是机会的代名词。",
            },
            {
              text: "止损离场，保存实力",
              effects: { "skills.finance": 2, "player.mood": -5 },
              narrative: "你果断止损。留得青山在，不怕没柴烧。这次损失了，但本金还在。",
            },
          ],
          condition: { "flags.heavyInvestor": true },
        },
        {
          id: "club_legacy",
          type: "narrative",
          text: "你带的社团在这一届被评为'十佳社团'。看着新一届的学弟学妹站在你当初站的位置，你意识到——传承，就是大学的意义之一。",
          effects: { "player.reputation": 25, "player.mood": 15 },
          condition: { "flags.became_club_leader": true },
        },
        {
          id: "professor_research_choice",
          type: "choice",
          text: "王教授找到你：'我在做一个量化交易的研究项目，需要一个助手。你有兴趣吗？' 你知道这个机会很难得。",
          choices: [
            {
              text: "加入项目，全力投入",
              effects: { "skills.finance": 8, "skills.python": 8, "player.energy": -20, "flags.joinedResearch": true },
              narrative: "你成为了王教授研究组里唯一的本科生。每周两次组会，大量文献阅读——压力很大，但成长更快。",
            },
            {
              text: "婉拒，专注自己的计划",
              effects: { "skills.finance": 3 },
              narrative: "你仔细考虑后觉得时间不够。与其什么都做不好，不如把自己的主线做好。",
            },
          ],
        },
        {
          id: "roommate_wang_coding",
          type: "narrative",
          text: "隔壁的小王看你天天写Python，主动来交流。你们一起用pandas和matplotlib做了一个股票回测可视化工具。小王说：'其实我们可以把这个做成一个小产品，给学校其他同学用。'",
          effects: { "skills.python": 5, "skills.social": 3, "player.reputation": 10 },
        },
      ],
    },
    // ============ 大三·下 ============
    {
      semester: 6,
      title: "大三·下学期",
      events: [
        {
          id: "big_decision",
          type: "choice",
          text: "两条路摆在你面前。这是你人生中最重要的决定之一。",
          choices: [
            {
              text: "考研，冲击名校金融硕士",
              effects: { "flags.preparingPostgrad": true, "skills.finance": 8, "skills.python": 3, "player.energy": -20 },
              narrative: "你决定考研。清北复交的金融硕士，是你下一站的跳板。这将是一场硬仗。",
            },
            {
              text: "直接工作，在实战中成长",
              effects: { "flags.directWork": true, "player.money": 5000, "player.reputation": 20, "skills.social": 3 },
              narrative: "你决定直接工作。三年实战经验未必比一个硕士学位差。你已经等不及进入真实世界了。",
            },
            {
              text: "gap一年，出国交换",
              effects: { "flags.goingAbroad": true, "skills.speech": 5, "skills.social": 5, "player.money": -5000 },
              narrative: "你申请了去美国交换一年的项目。去看看华尔街，看看更大的世界。",
            },
          ],
        },
        {
          id: "summer_internship",
          type: "narrative",
          text: "你拿到了头部券商的暑期实习。Bloomberg终端、机构客户、百亿规模的资产配置——你第一次见到了真正的金融世界。",
          effects: { "player.money": 8000, "skills.finance": 8, "player.reputation": 30, "player.energy": -15 },
          condition: { "flags.directWork": true },
        },
        {
          id: "grad_school_grind",
          type: "narrative",
          text: "你开始了魔怔般的考研复习。早上六点到晚上十一点，图书馆、食堂、宿舍三点一线。咖啡是你的燃料，真题是你的武器。",
          effects: { "skills.finance": 8, "skills.python": 3, "player.energy": -25, "player.mood": -10 },
          condition: { "flags.preparingPostgrad": true },
        },
        {
          id: "abroad_prep",
          type: "narrative",
          text: "你开始准备出国材料：推荐信、个人陈述、语言成绩。每一个文书你都改了不下十遍。世界很大，你要去看看。",
          effects: { "skills.speech": 5, "player.energy": -10 },
          condition: { "flags.goingAbroad": true },
        },
        {
          id: "mentorship_choice",
          type: "choice",
          text: "一个大一的学弟找到你，想让你做他的'导师'。他眼里满是崇拜，就像当年的你看学长学姐一样。",
          choices: [
            {
              text: "认真带他，倾囊相授",
              effects: { "player.reputation": 15, "player.mood": 15, "skills.social": 3, "flags.mentoredOthers": true },
              narrative: "你每周花一小时和他聊学习、聊职业、聊人生。看到他成长，你比自己进步还开心。",
            },
            {
              text: "给些建议，但不过多投入",
              effects: { "player.reputation": 5, "skills.finance": 2 },
              narrative: "你给了他一些学习路线和书单。路还是要自己走的。",
            },
          ],
        },
        {
          id: "junior_year_reflection",
          type: "narrative",
          text: "三年了。你从金融小白变成了别人眼里的'大佬'。但你知道，真正的挑战还没开始。",
          effects: { "player.mood": 5 },
        },
        {
          id: "housing_choice",
          type: "choice",
          text: "学校通知大三可以申请校外租房。张伟已经在看房子了，问你要不要合租。校外自由但贵，宿舍便宜但拥挤。",
          choices: [
            {
              text: "和张伟合租校外",
              effects: { "player.money": -3000, "player.mood": 15, "player.energy": 10, "flags.livesOffCampus": true },
              narrative: "你们在学校旁的小区租了一套两居室。有了自己的空间，学习效率和心情都提升了不少。张伟在客厅挂了块白板，你们经常在上面讨论投资策略。",
            },
            {
              text: "继续住宿舍，把钱省下来",
              effects: { "player.money": 3000, "skills.social": 2 },
              narrative: "你决定继续住宿舍。省下的钱你投进了股市——在校内住一年，等于多了一笔启动资金。",
            },
          ],
        },
        {
          id: "part_time_ta",
          type: "choice",
          text: "金融系在招本科生助教，周薪300。但要占用每周8小时——批改作业、辅导答疑。",
          choices: [
            {
              text: "申请做助教，边教边学",
              effects: { "skills.finance": 4, "skills.speech": 3, "player.reputation": 15, "player.money": 3600, "player.energy": -10 },
              narrative: "你成了学弟学妹们口中的'助教学长'。教别人的过程中，你发现自己对很多概念的理解也更深了。",
            },
            {
              text: "时间太宝贵，不申请",
              effects: { "skills.finance": 2, "player.energy": 5 },
              narrative: "你想了想，每周8小时可以做很多事——读两本投资经典，或者写一个量化策略。",
            },
          ],
        },
        {
          id: "campus_love_rumor",
          type: "narrative",
          text: "食堂里，陈浩神秘兮兮地凑过来：'听说没？隔壁班的林学姐好像对你有点意思，她昨天在社团群里夸你聪明。' 你愣了一下。感情这种事，在前世你总是处理不好。",
          effects: { "player.mood": 10 },
        },
        {
          id: "investment_loss_lesson",
          type: "choice",
          text: "你的一笔投资突然跌了30%。晚上躺在床上，你脑子里全是那个红色的数字。怎么办？",
          choices: [
            {
              text: "分析原因，写复盘笔记",
              effects: { "skills.finance": 5, "player.mood": -5 },
              narrative: "你在笔记本上写了满满三页。这次亏的不是钱，是学费。每一笔亏损都是一堂课——只要你在学，就没有浪费。",
            },
            {
              text: "找几个朋友聊聊，排解情绪",
              effects: { "skills.social": 3, "player.mood": 5 },
              narrative: "你和朋友吐槽了一个晚上。说出来之后，30%的跌幅好像也没那么可怕了。",
            },
          ],
        },
        {
          id: "chenhao_dream_talk",
          type: "choice",
          text: "深夜，陈浩翻来覆去睡不着。他小声问你：'你说……我们真的能成大事吗？' 窗外月光很亮。",
          choices: [
            {
              text: "'当然能。我们是重生者。'",
              effects: { "player.mood": 15, "skills.social": 3 },
              narrative: "陈浩愣了一下，然后笑了：'你每次说这种话都特别认真。但我信你。' 你们聊到了凌晨三点，聊梦想，聊未来，聊所有的可能性。",
            },
            {
              text: "'只要你相信，就有可能。'",
              effects: { "player.mood": 10, "skills.speech": 2 },
              narrative: "'我信的不是运气。' 陈浩说，'是你。' 你们沉默了很久。有些话，不用说出来。",
            },
          ],
        },
        {
          id: "senior_liu_advice",
          type: "narrative",
          text: "刘学姐回校了。她现在已经是高盛的Vice President。她说在你们身上看到了自己当年的影子，主动请了你们几个学弟学妹吃饭。席间她分享了很多职场经验：'金融圈很小，口碑很重要。诚信和能力，缺一不可。'",
          effects: { "skills.social": 3, "player.reputation": 10, "player.mood": 10 },
        },
      ],
    },
    // ============ 大四·上 ============
    {
      semester: 7,
      title: "大四·上学期",
      events: [
        {
          id: "senior_year_start",
          type: "narrative",
          text: "大四。你是这个校园里最老的一批人了。走在路上，看着匆匆忙忙的新生，想起三年前拖着行李箱的自己。",
          effects: { "player.reputation": 20, "player.mood": 10 },
        },
        {
          id: "career_fair_choice",
          type: "choice",
          text: "秋招开始了。各大金融机构的校招如火如荼。你的简历投出去，收到了好几个面试。",
          choices: [
            {
              text: "主攻头部券商和基金",
              effects: { "player.money": 20000, "player.reputation": 40, "skills.finance": 5, "flags.IBDPath": true },
              narrative: "你把目标锁定了行业顶尖的几家。竞争激烈，但你的实力配得上野心。",
            },
            {
              text: "探索量化私募和科技金融",
              effects: { "player.money": 25000, "skills.python": 6, "player.reputation": 25, "flags.techPath": true },
              narrative: "你选择了正在崛起的新兴领域。这里有更少的官僚主义和更多的技术含量。",
            },
            {
              text: "创业，做自己的老板",
              effects: { "player.money": -5000, "skills.social": 5, "flags.entrepreneur": true },
              narrative: "你和陈浩决定做一个金融科技方向的创业项目。风险很大，但年轻的资本就是输得起。",
            },
          ],
          condition: { "flags.directWork": true },
        },
        {
          id: "multiple_offers",
          type: "choice",
          text: "好消息——你同时收到了三个offer！中金的研究部、一家量化私募的核心策略岗、还有蚂蚁集团的金融科技岗。",
          choices: [
            {
              text: "中金研究部——平台和光环",
              effects: { "player.money": 15000, "player.reputation": 50, "skills.finance": 5 },
              narrative: "你选择了中金。这里是金融圈的黄埔军校。你会在最好的平台上，和最好的人一起成长。",
            },
            {
              text: "量化私募——技术和薪资",
              effects: { "player.money": 30000, "skills.python": 8, "skills.finance": 3 },
              narrative: "量化私募开出的薪资让人无法拒绝。更重要的是，这里的技术栈和策略是最前沿的。",
            },
            {
              text: "蚂蚁金科——未来和影响力",
              effects: { "player.money": 20000, "skills.python": 5, "player.reputation": 30 },
              narrative: "金融科技是未来。你想做的不仅是金融，更是用科技重塑金融。",
            },
          ],
          condition: { "flags.gotInternship": true },
        },
        {
          id: "single_offer",
          type: "narrative",
          text: "你拿到了一份不错的工作offer。虽然不是最顶尖的，但你知道这只是起点。你的天花板远不止于此。",
          effects: { "player.money": 10000, "player.reputation": 20 },
          condition: { "flags.gotInternship": false },
        },
        {
          id: "thesis_struggle",
          type: "choice",
          text: "毕业论文写了一半遇到了瓶颈。数据结果和预期不符，deadline越来越近。",
          choices: [
            {
              text: "推倒重来，换个角度",
              effects: { "skills.finance": 3, "skills.python": 3, "player.energy": -15 },
              narrative: "你重新设计了研究框架，又熬了两周夜。最终论文拿了优秀。导师说你的坚持让他印象深刻。",
            },
            {
              text: "找导师求助，调整预期",
              effects: { "skills.social": 2, "skills.finance": 2, "player.energy": -5 },
              narrative: "和导师聊完后你豁然开朗。有时候，换个角度比硬扛更聪明。",
            },
          ],
        },
        {
          id: "last_class",
          type: "narrative",
          text: "最后一堂课。下课铃响的时候，教授放下粉笔，看着大家说：'祝你们前程似锦。' 教室里沉默了三秒，然后响起了掌声。",
          effects: { "player.mood": 10 },
        },
        {
          id: "roommate_future_talk",
          type: "narrative",
          text: "晚上四个人在宿舍喝了点酒。李明说他要回老家考公务员，张伟已经签了一个互联网大厂，陈浩还在纠结要不要读研。你看着这三个陪你走过四年的兄弟，突然觉得——人生的分岔路口，真的来了。",
          effects: { "player.mood": 8 },
        },
        {
          id: "resume_polish",
          type: "choice",
          text: "你在修改简历。四年的经历写下来，发现已经满满当当——实习、竞赛、社团、研究。但总觉得少了点什么。",
          choices: [
            {
              text: "加一段量化策略回测，展示硬实力",
              effects: { "skills.python": 3, "skills.finance": 2, "player.reputation": 10 },
              narrative: "你花了三天做了一个完整的量化策略回测，附在了简历里。HR后来说，正是这个项目让你从300份简历里脱颖而出。",
            },
            {
              text: "写一段深刻的求职信",
              effects: { "skills.speech": 3, "player.mood": 5 },
              narrative: "你在求职信里写了自己从重生到现在的成长历程（当然，隐去了'重生'的部分）。真诚，有时候比技巧更有力量。",
            },
          ],
        },
        {
          id: "last_days_countdown",
          type: "narrative",
          text: "离毕业还有一个月。你开始疯狂地拍照——食堂、教学楼、操场、图书馆。每一个角落都有一段故事。你知道这些日子永远不会再有了。",
          effects: { "player.mood": 5 },
        },
      ],
    },
    // ============ 大四·下 ============
    {
      semester: 8,
      title: "大四·下学期",
      events: [
        {
          id: "final_semester",
          type: "narrative",
          text: "最后一个学期。课已经很少了，大部分时间在准备毕业。你知道，象牙塔的日子正在倒数。",
        },
        {
          id: "graduation_trip",
          type: "choice",
          text: "室友们提议毕业旅行。去云南还是去西藏？大家吵得不可开交。",
          choices: [
            {
              text: "组织大家去云南",
              effects: { "player.mood": 20, "skills.social": 3, "player.money": -2000 },
              narrative: "大理的洱海边，你们骑着电瓶车环湖。李明说：'以后每年都得聚一次。' 你点了点头。",
            },
            {
              text: "留在学校，收尾各种事",
              effects: { "skills.finance": 2, "player.money": 500 },
              narrative: "毕业季有太多事要处理。你选择留下，把每一件事都画上完美的句号。",
            },
          ],
        },
        {
          id: "last_gathering",
          type: "narrative",
          text: "散伙饭。四年前你们还是陌生人，现在却像亲兄弟。陈浩喝多了，搂着你说：'以后你当了大佬，可别忘了兄弟。' 你笑着说不会的。",
          effects: { "player.mood": 15 },
        },
        {
          id: "professor_parting",
          type: "choice",
          text: "毕业前，导师找你单独谈话。他问了你一个问题：'你觉得大学四年最重要的是什么？'",
          choices: [
            {
              text: "学到了知识和技能",
              effects: { "skills.finance": 3 },
              narrative: "'知识是可以量化的。' 你认真地说。导师笑了笑，不置可否。",
            },
            {
              text: "学会了如何学习",
              effects: { "player.mood": 10 },
              narrative: "'方法是更底层的能力。' 导师点了点头：'你比我想象的更成熟。'",
            },
            {
              text: "认识了你们这些人",
              effects: { "skills.social": 3, "player.mood": 10 },
              narrative: "导师愣了一下，然后笑了。'这个答案，我给你满分。'",
            },
          ],
        },
        {
          id: "graduation_day",
          type: "narrative",
          text: "毕业典礼。当校长把你的毕业证书交到你手中时，你握紧它，想起了四年前拖着行李箱走进校门的那个少年。那个少年对自己说：'这一世，一定要不一样。' 你做到了。但这只是一个开始。更大的舞台，还在前方。",
        },
        {
          id: "parents_at_graduation",
          type: "narrative",
          text: "毕业典礼上，你在人群中看到了爸妈。妈妈红着眼眶，爸爸努力板着脸但嘴角在抽搐。你走过去给了他们一个拥抱。前世你没让他们骄傲过，这一世——你做到了。",
          effects: { "player.mood": 20 },
        },
        {
          id: "final_goodbye",
          type: "choice",
          text: "最后一个离开宿舍的是你。你站在空荡荡的房间里，墙上还贴着四年前买的金融大亨海报。要不要带走？",
          choices: [
            {
              text: "带走，这是你的起点",
              effects: { "player.mood": 10 },
              narrative: "你小心翼翼地把海报卷起来。这张海报见证了你从零开始的每一步。从今天起，你不只是金融大亨的梦想家——你将去成为它。",
            },
            {
              text: "留给下一个住进来的学弟",
              effects: { "player.mood": 10, "player.reputation": 5 },
              narrative: "你在海报背面写了一段话：'看到这张海报的学弟：别怕迷茫，别怕失败。努力的人，运气不会太差。' 然后轻轻关上了门。",
            },
          ],
        },
      ],
    },
  ],
};

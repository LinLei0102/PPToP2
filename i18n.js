(function () {
'use strict';

var LANG_KEY = 'pptop2_lang';
var lang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'zh';
var RAW = {"Disassembling ":"拆解还需 "," more seconds":" 秒"," more seconds)":" 秒）"," gallons of milk ":" 加仑牛奶 "," chunks of cottage cheese ":" 块农家奶酪 ","(fermenting ":"（发酵中 ","Sacrifice neighbors for ":"献祭相邻单位以获得 ","Today is: ":"今天是："," coins":" 金币"," coins/second":" 金币/秒","Total power: ":"总功率：","Mulch: ":"覆盖物：","Value Bonus: ":"价值加成：","Growth Bonus: ":"生长加成：","You have ":"你拥有 "," anti":" 反物质","You are getting ":"你正在获得 "," anti per second.":" 反物质/秒。"," faster per Tickspeed upgrade":" 倍／每级 tick 速度升级","Total Tickspeed: ":"总 tick 速度："," / sec ":" / 秒 ","Requires: ":"需求："," AD ":" 反物质维度 "};
var NORM = {"Progress:":"进度：","Play time:":"游玩时间：","Points:":"点数：","Enemies":"敌人","Walls":"墙壁","Close":"关闭","Import":"导入","Export":"导出","never":"永不","Infinity":"无限","Tutorial":"教程","Log":"日志","Lore":"传闻","Settings/Info":"设置/信息","Save":"保存","Reset":"重置","Are you sure you want to reset?":"确定要重置吗？","Yes":"是","No":"否","Game Saved":"游戏已保存","Buy":"购买","Harvest":"收获","Sacrifice":"献祭","Activate":"激活","merge ()":"合并（）","merge (uses all D points, 1 T point)":"合并（消耗全部 D 点、1 点 T）","Build (uses all T, 1/2 D)":"建造（消耗全部 T、一半 D）","Build (uses 0 T, All D)":"建造（消耗 0 T、全部 D）","MILK":"牛奶","FERMENT":"发酵","milk the cow":"挤牛奶","Note: There is nothing else to get after cottage cheese. There is not much content in this game. Please stop asking.":"注意：农家奶酪之后没有其他内容了。这个游戏内容不多，请不要再问了。","AMT":"数量","effect":"效果","Tier,Name,Requirement,Amount,Effect":"阶级,名称,需求,数量,效果","Scrap Metal":"废金属","Scrap":"废料","Battery":"电池","Crank":"曲柄","CPU Target":"CPU 目标","0 power / sec":"0 功率/秒","All Fields Unlocked":"全部地块已解锁","Unlock":"解锁","ADs produce x":"反物质维度产出提升 ","Tickspeed Cost: 1e3":"tick 速度成本：1e3","Buy 1":"购买 1","Max All":"全部满级","Buy 10 Dimension purchase multiplier: x":"购买 10 维度，购买倍率：x","Buy 1 Cost: 10":"购买 1 成本：10","Dimension Boost (":"维度提升（","20 AD 4":"20 个反物质维度 4","Reset your Dimensions to unlock the 5th Dimension and give a x2.0 multiplier to the 1st Dimension":"重置你的维度以解锁第 5 维度，并让第 1 维度获得 x2.0 倍率","Antimatter Galaxies (":"反物质星系（","Reset your Dimensions and Dimension Boosts to increase the power of Tickspeed upgrades":"重置你的维度和维度提升，以增强 tick 速度升级的效果","Until 10":"直至 10","MAXED":"已满级","Tile Size":"格子大小","Growth Rate":"生长速率","Tick Rate":"tick 速率","Pedro Pascal's Triangle of Prestige":"佩德罗·帕斯卡声望三角","I have not approved your meddling here! You must not prevent my acolytes from completing PPTOP!":"我可没有允许你在这里插手！你绝不能阻止我的信徒完成 PPTOP！","When building SPOT, the new strength will be Tnew=min(T,D*2). The T cost will be Tnew and the D cost will be Tnew/4. When building BOSS, the new strength will be Dnew=D. The T cost will be 0 and the D cost will be Dnew.":"建造聚焦点时，新强度为 Tnew=min(T,D*2)。\n\nT 花费为 Tnew，D 花费为 Tnew/4。\n\n建造首领时，新强度为 Dnew=D。\n\nT 花费为 0，D 花费为 Dnew。","desc":"说明","Attributions":"署名","Inspirations/references":"灵感/参考","Isabel Ram&iacute;rez":"伊莎贝尔·拉米雷斯","Isabel Ramírez":"伊莎贝尔·拉米雷斯","Diego Camazotz":"迭戈·卡马佐茨","Ellen Ochoa":"艾伦·奥乔亚","Unknown":"未知","Hidden":"隐藏","Hid:HELLO LORE this is even longer than you could have imagined":"Hid:你好，传闻，这比你想象的还要长","When building SPOT, the new strength will be Tnew=min(T,D*2).":"建造聚焦点时，新强度为 Tnew=min(T,D*2)。","The T cost will be Tnew and the D cost will be Tnew/4.":"T 花费为 Tnew，D 花费为 Tnew/4。","When building BOSS, the new strength will be Dnew=D.":"建造首领时，新强度为 Dnew=D。","The T cost will be 0 and the D cost will be Dnew.":"T 花费为 0，D 花费为 Dnew。","Nanoprestige":"纳米声望","Microprestige":"微观声望","Miniprestige":"迷你声望","Small Prestige":"小声望","Partial Prestige":"部分声望","Full Prestige":"完全声望","Multiprestige":"多重声望","Hyperprestige":"超声望","Ultraprestige":"极声望","Final Prestige":"终极声望","Grass":"草地","Dirt":"泥土","Weed":"杂草","Pumpkin":"南瓜","Tree":"树木","Fire":"火焰","Stone":"石头","Iron":"铁","Diamond":"钻石","Gold":"黄金","People":"人群","Lawnmower":"割草机","Vacuum":"吸尘器","Weed Whacker":"除草机","Harvester":"收割机","Chainsaw":"电锯","Wave":"波浪","Wooden Pickaxe":"木镐","Stone Pickaxe":"石镐","Iron Pickaxe":"铁镐","Pan":"淘金盘","Terminator":"终结者","Lawnmower Speed":"割草机速度","Lawnmower Size":"割草机大小","Vacuum Speed":"吸尘器速度","Vacuum Size":"吸尘器大小","Weed Whacker Speed":"除草机速度","Weed Whacker Size":"除草机大小","Harvester Speed":"收割机速度","Harvester Size":"收割机大小","Chainsaw Speed":"电锯速度","Chainsaw Size":"电锯大小","Wave Speed":"波浪速度","Wave Size":"波浪大小","Wooden Pickaxe Speed":"木镐速度","Wooden Pickaxe Size":"木镐大小","Stone Pickaxe Speed":"石镐速度","Stone Pickaxe Size":"石镐大小","Iron Pickaxe Speed":"铁镐速度","Iron Pickaxe Size":"铁镐大小","Pan Speed":"淘金盘速度","Pan Size":"淘金盘大小","Terminator Speed":"终结者速度","Terminator Size":"终结者大小","Disassembling":"拆解还需 ","more seconds":" 秒","more seconds)":" 秒）","gallons of milk":" 加仑牛奶 ","chunks of cottage cheese":" 块农家奶酪 ","(fermenting":"（发酵中 ","Sacrifice neighbors for":"献祭相邻单位以获得 ","Today is:":"今天是：","coins":" 金币","coins/second":" 金币/秒","Total power:":"总功率：","Mulch:":"覆盖物：","Value Bonus:":"价值加成：","Growth Bonus:":"生长加成：","You have":"你拥有 ","anti":" 反物质","You are getting":"你正在获得 ","anti per second.":" 反物质/秒。","faster per Tickspeed upgrade":" 倍／每级 tick 速度升级","Total Tickspeed:":"总 tick 速度：","/ sec":" / 秒 ","Requires:":"需求：","AD":" 反物质维度 "};
var LORE = {"Unk:I perceive the arrival of you three, as intended. Each of you holds a pivotal role in the unfolding events. Behold the intricate grid before you, a tapestry of paths and perilous trials. Alas, though my strength wanes, and futher guidance eludes me, I have found just enough strength to dispatch to you two of my servants to aid you. - I Xpect Continued Hope, Endless Love.":"Unk:我感知到你们三人的到来，正如所料。你们每一个人\n  都在这场渐次展开的事件中扮演着关键角色。看看你们面前这张错综复杂的网格吧，\n  一张由道路与险峻试炼交织而成的挂毯。唉，尽管我的力量正在衰退，\n  也无法再给予更多指引，但我仍勉力挤出足够的力量，\n  派出两名仆从去协助你们。——我期待持续的希望、无尽的爱。（原文 “I Xpect Continued Hope, Endless Love” 的首字母拼作 Ix Chel。）","I perceive the arrival of you three, as intended. Each of you holds a pivotal role in the unfolding events. Behold the intricate grid before you, a tapestry of paths and perilous trials. Alas, though my strength wanes, and futher guidance eludes me, I have found just enough strength to dispatch to you two of my servants to aid you. - I Xpect Continued Hope, Endless Love.":"我感知到你们三人的到来，正如所料。你们每一个人\n  都在这场渐次展开的事件中扮演着关键角色。看看你们面前这张错综复杂的网格吧，\n  一张由道路与险峻试炼交织而成的挂毯。唉，尽管我的力量正在衰退，\n  也无法再给予更多指引，但我仍勉力挤出足够的力量，\n  派出两名仆从去协助你们。——我期待持续的希望、无尽的爱。（原文 “I Xpect Continued Hope, Endless Love” 的首字母拼作 Ix Chel。）","Adv:Who are you and why did you start this group chat? It doesn't matter. I'm late. I'm supposed to meet the rest of my team at jungle dig site Sigma so I'm heading out now.":"Adv:你是谁，为什么建了这个群聊？算了，\n  无所谓了。我迟到了。我得去 Sigma 丛林挖掘点和队伍其他人会合，\n  所以我现在就出发。","Who are you and why did you start this group chat? It doesn't matter. I'm late. I'm supposed to meet the rest of my team at jungle dig site Sigma so I'm heading out now.":"你是谁，为什么建了这个群聊？算了，\n  无所谓了。我迟到了。我得去 Sigma 丛林挖掘点和队伍其他人会合，\n  所以我现在就出发。","Cul:How did you even get this number? I'm absolutely not here because of you. I came to observe some authentic Mayan rituals which only happen on July 26th, today! I'm told they take place on the outskirts of the city and traffic is killer right now so I don't have time for this!":"Cul:你到底是怎么搞到这个号码的？我绝对不是\n  因为你才来这儿的。我是来看真正的玛雅仪式的，那种仪式只在\n  7月26日——也就是今天——才会举行！听说仪式在城郊举行，\n  现在堵车堵得要命，所以我没空管这个！","How did you even get this number? I'm absolutely not here because of you. I came to observe some authentic Mayan rituals which only happen on July 26th, today! I'm told they take place on the outskirts of the city and traffic is killer right now so I don't have time for this!":"你到底是怎么搞到这个号码的？我绝对不是\n  因为你才来这儿的。我是来看真正的玛雅仪式的，那种仪式只在\n  7月26日——也就是今天——才会举行！听说仪式在城郊举行，\n  现在堵车堵得要命，所以我没空管这个！","Ass:I have no idea how you got into my phone either but you've made a hacker very angry. I hope you know what you're doing because I'm heading to the lab where I can put the facility's entire bank of supercomputers to work finding you.":"Ass:我也不知道你是怎么进到我手机里的，但你把一名黑客\n  惹毛了。我希望你清楚自己在干什么，因为我要去实验室了，\n  到了那儿我能调动整个设施的超级计算机群\n  来找你。","I have no idea how you got into my phone either but you've made a hacker very angry. I hope you know what you're doing because I'm heading to the lab where I can put the facility's entire bank of supercomputers to work finding you.":"我也不知道你是怎么进到我手机里的，但你把一名黑客\n  惹毛了。我希望你清楚自己在干什么，因为我要去实验室了，\n  到了那儿我能调动整个设施的超级计算机群\n  来找你。","Adv:Hey Diego, I thought all the so-called \"Mayan rituals\" happened in the capitol. How did you get into that stuff anyway? As an anthropologist, I find it fascinating.":"Adv:嘿，迭戈，我还以为那些所谓的\"玛雅仪式\"都发生在\n  首都呢。你到底是怎么迷上这些东西的？作为一名人类学家，\n  我觉得这玩意儿挺有意思的。","Hey Diego, I thought all the so-called \"Mayan rituals\" happened in the capitol. How did you get into that stuff anyway? As an anthropologist, I find it fascinating.":"嘿，迭戈，我还以为那些所谓的\"玛雅仪式\"都发生在\n  首都呢。你到底是怎么迷上这些东西的？作为一名人类学家，\n  我觉得这玩意儿挺有意思的。","Cul:I just watched a lot of online videos. You know how it is. I started with a pop song and 6 hours later I'm watching something called Xibalba with like 20 views. Anyway, I'm really into the music and dancing. But, right now I'm lost. Ellen, can you use some of those computers to help me get to 1384 San Ignacio St?":"Cul:我就是看了很多在线视频。你懂的。我一开始\n  是听一首流行歌，6 个小时后就在看一个叫 Xibalba 的东西，\n  播放量才 20 左右。总之，我真的迷上了那里的音乐\n  和舞蹈。不过现在嘛，我迷路了。艾伦，你能不能借那些电脑\n  帮我找到去 1384 San Ignacio St 的路？","I just watched a lot of online videos. You know how it is. I started with a pop song and 6 hours later I'm watching something called Xibalba with like 20 views. Anyway, I'm really into the music and dancing. But, right now I'm lost. Ellen, can you use some of those computers to help me get to 1384 San Ignacio St?":"我就是看了很多在线视频。你懂的。我一开始\n  是听一首流行歌，6 个小时后就在看一个叫 Xibalba 的东西，\n  播放量才 20 左右。总之，我真的迷上了那里的音乐\n  和舞蹈。不过现在嘛，我迷路了。艾伦，你能不能借那些电脑\n  帮我找到去 1384 San Ignacio St 的路？","Ass:Sure Diego. I'm spinning these babies up right now but we don't need them. A simple search on Tree3 maps should get you there.":"Ass:当然，迭戈。我现在就把这些家伙启动起来，不过其实我们\n  根本用不着它们。在 Tree3 地图上简单搜一下就能把你带到那儿。","Sure Diego. I'm spinning these babies up right now but we don't need them. A simple search on Tree3 maps should get you there.":"当然，迭戈。我现在就把这些家伙启动起来，不过其实我们\n  根本用不着它们。在 Tree3 地图上简单搜一下就能把你带到那儿。","Adv:Wait, isn't that the address to the visitor center for the crystal maiden of the actun tunichil muknal cave? There's some really creepy history there Diego, like child sacrifice creepy. No way this is where your tourist trap Mayan rituals are taking place. I'll have to fill you in later because we just found something interesting here at site Sigma.":"Adv:等等，那不是 actun tunichil muknal 洞穴里水晶少女\n  游客中心的地址吗？迭戈，那地方有些特别瘆人的历史，\n  瘆人到像是有儿童献祭那种。你那些坑游客的玛雅仪式\n  绝不可能在那儿举行。我回头再跟你细说，因为\n  我们刚在 Sigma 挖掘点发现了有意思的东西。","Wait, isn't that the address to the visitor center for the crystal maiden of the actun tunichil muknal cave? There's some really creepy history there Diego, like child sacrifice creepy. No way this is where your tourist trap Mayan rituals are taking place. I'll have to fill you in later because we just found something interesting here at site Sigma.":"等等，那不是 actun tunichil muknal 洞穴里水晶少女\n  游客中心的地址吗？迭戈，那地方有些特别瘆人的历史，\n  瘆人到像是有儿童献祭那种。你那些坑游客的玛雅仪式\n  绝不可能在那儿举行。我回头再跟你细说，因为\n  我们刚在 Sigma 挖掘点发现了有意思的东西。","Ass:Diego, I sent you the directions directly. I hope they make more sense to you than they do to me. I mean, they start out ok, \"turn left\", \"go 2 miles\", but the stuff at the end about \"shalikin maloshantu\" and \"nalokar Nalokar NALOKAR\" don't make a lot of sense.":"Ass:迭戈，我把路线直接发给你了。希望你看得懂，\n  反正我是看不太明白。我是说，开头还挺正常的，\"左转\"、\"走 2 英里\"，\n  但最后那段关于 \"shalikin maloshantu\" 和 \"nalokar Nalokar \n  NALOKAR\" 的东西就完全不知所云了。","Diego, I sent you the directions directly. I hope they make more sense to you than they do to me. I mean, they start out ok, \"turn left\", \"go 2 miles\", but the stuff at the end about \"shalikin maloshantu\" and \"nalokar Nalokar NALOKAR\" don't make a lot of sense.":"迭戈，我把路线直接发给你了。希望你看得懂，\n  反正我是看不太明白。我是说，开头还挺正常的，\"左转\"、\"走 2 英里\"，\n  但最后那段关于 \"shalikin maloshantu\" 和 \"nalokar Nalokar \n  NALOKAR\" 的东西就完全不知所云了。","Cul:I don't know what those words mean either. Isabel, look like Mayan to you? Anyway, they will probably make sense when I get there.":"Cul:我也不知道那些词到底是什么意思。伊莎贝尔，你觉得像玛雅语吗？\n不管怎样，等我到了那儿大概就明白了。","I don't know what those words mean either. Isabel, look like Mayan to you? Anyway, they will probably make sense when I get there.":"我也不知道那些词到底是什么意思。伊莎贝尔，你觉得像玛雅语吗？\n不管怎样，等我到了那儿大概就明白了。","Adv:Doesn't look like any Mayan I've read before but I mostly focus on pottery and scupltures. I'll send it over to our linguist and see if he has any ideas. He's 94 and half blind but he's a genius with languages.":"Adv:这看起来不像我以前读过的任何玛雅语，不过我主要研究的是陶器和雕塑。\n我把它发给我们的语言学家，看看他有没有什么想法。\n他94岁了，眼睛也半瞎了，但他在语言方面是个天才。","Doesn't look like any Mayan I've read before but I mostly focus on pottery and scupltures. I'll send it over to our linguist and see if he has any ideas. He's 94 and half blind but he's a genius with languages.":"这看起来不像我以前读过的任何玛雅语，不过我主要研究的是陶器和雕塑。\n我把它发给我们的语言学家，看看他有没有什么想法。\n他94岁了，眼睛也半瞎了，但他在语言方面是个天才。","Ass:How's he with python? Because our supercomputer cluster is acting very weird today and I might need some help. What kind of error message is \"Welcome to Uayeb. There is no goodness.\"?":"Ass:他的 Python 用得怎么样？因为我们的超级计算机集群今天表现得很奇怪，我可能需要点帮助。\n“欢迎来到 Uayeb。这里没有善。”是什么样的错误信息？","How's he with python? Because our supercomputer cluster is acting very weird today and I might need some help. What kind of error message is \"Welcome to Uayeb. There is no goodness.\"?":"他的 Python 用得怎么样？因为我们的超级计算机集群今天表现得很奇怪，我可能需要点帮助。\n“欢迎来到 Uayeb。这里没有善。”是什么样的错误信息？","Cul:Hey, Uayeb has something to do with the Mayan rituals I'm tring to find! Weird that it's also a computer word. I guess I'll find out soon because I just got to this place. There's a sign that says \"Peace Among Us All, Honor To All Neophites.\" which sounds kind of ritualish so I'm probably in the right place but I don't see anyone around. They must have already started because I hear some singing in the caVe.":"Cul:嘿，Uayeb和我一直在找的玛雅仪式有关！\n奇怪的是它也是个计算机术语。我想我很快就会知道了，因为我刚到这个地方。\n这里有块标牌，上面写着“愿我们所有人和平，荣耀归于所有新信徒。”，听起来有点仪式感，所以我大概找对地方了，可我一个人也没看见。\n他们肯定已经开始了，因为我听到\n洞穴里有人在唱歌。","Hey, Uayeb has something to do with the Mayan rituals I'm tring to find! Weird that it's also a computer word. I guess I'll find out soon because I just got to this place. There's a sign that says \"Peace Among Us All, Honor To All Neophites.\" which sounds kind of ritualish so I'm probably in the right place but I don't see anyone around. They must have already started because I hear some singing in the caVe.":"嘿，Uayeb和我一直在找的玛雅仪式有关！\n奇怪的是它也是个计算机术语。我想我很快就会知道了，因为我刚到这个地方。\n这里有块标牌，上面写着“愿我们所有人和平，荣耀归于所有新信徒。”，听起来有点仪式感，所以我大概找对地方了，可我一个人也没看见。\n他们肯定已经开始了，因为我听到\n洞穴里有人在唱歌。","Adv:Ellen, we just found something weird at site Sigma and I was hoping you could do a Tree3 search for me. Net access in the jungle is pretty slow or I'd do it myself. We found a lot of iridescent tokens with sprials on them. It's not something I recognize but it's really spooked the local guides. Can you figure out what amusement park or whatever these came from so I can convince everyone to get back to work?":"Adv:艾伦，我们刚在Sigma遗址发现了些奇怪的东西，我本来\n希望你能帮我用Tree3搜索一下。丛林里的网络速度很慢，\n不然我就自己查了。我们找到了很多带有螺旋图案的彩虹色代币。\n这东西我不认识，可把当地向导吓得不轻。\n你能查清楚这些到底是哪个游乐园还是什么地方来的吗？这样我才能\n说服大家回去工作。","Ellen, we just found something weird at site Sigma and I was hoping you could do a Tree3 search for me. Net access in the jungle is pretty slow or I'd do it myself. We found a lot of iridescent tokens with sprials on them. It's not something I recognize but it's really spooked the local guides. Can you figure out what amusement park or whatever these came from so I can convince everyone to get back to work?":"艾伦，我们刚在Sigma遗址发现了些奇怪的东西，我本来\n希望你能帮我用Tree3搜索一下。丛林里的网络速度很慢，\n不然我就自己查了。我们找到了很多带有螺旋图案的彩虹色代币。\n这东西我不认识，可把当地向导吓得不轻。\n你能查清楚这些到底是哪个游乐园还是什么地方来的吗？这样我才能\n说服大家回去工作。","Ass:I'll jump right on it if I can get this system to cooperate. And Diego, Uayeb isn't a computer word. I've never seen it before and I'm kind of worried that the guy who created this group chat hacked more than just our phones.":"Ass:只要这系统肯配合，我马上就动手查。\n还有，迭戈，Uayeb不是什么计算机术语。我从没见过这个词，我有点\n担心创建这个群聊的家伙入侵的可不只是\n我们的手机。","I'll jump right on it if I can get this system to cooperate. And Diego, Uayeb isn't a computer word. I've never seen it before and I'm kind of worried that the guy who created this group chat hacked more than just our phones.":"只要这系统肯配合，我马上就动手查。\n还有，迭戈，Uayeb不是什么计算机术语。我从没见过这个词，我有点\n担心创建这个群聊的家伙入侵的可不只是\n我们的手机。","Cul:Ok. Just a weird coincidence then I guess. I'm still trying to find where this singing is coming from but I think I'm close. There are shiny streaks all over the walls in here that seem to be pointing me in the right direction. Anyway, I'll let you know if I learn anything about \"Uayeb\" that might help you with your probtalinu shemurin.":"Cul:好吧。那我想这只是个奇怪的巧合。我还在找\n这歌声是从哪儿传来的，不过我觉得快找到了。这里的墙上\n到处都是闪闪发亮的条纹，似乎在给我指引\n正确的方向。总之，要是我发现任何关于“Uayeb”的消息，\n可能对你的probtalinu shemurin有帮助，我会告诉你的。","Ok. Just a weird coincidence then I guess. I'm still trying to find where this singing is coming from but I think I'm close. There are shiny streaks all over the walls in here that seem to be pointing me in the right direction. Anyway, I'll let you know if I learn anything about \"Uayeb\" that might help you with your probtalinu shemurin.":"好吧。那我想这只是个奇怪的巧合。我还在找\n这歌声是从哪儿传来的，不过我觉得快找到了。这里的墙上\n到处都是闪闪发亮的条纹，似乎在给我指引\n正确的方向。总之，要是我发现任何关于“Uayeb”的消息，\n可能对你的probtalinu shemurin有帮助，我会告诉你的。","Ass:Isabel, my search finished without finding any recent match for the tokens you described. I tried widening the search and came up with a hit that you might actually recognize, something about a Mayan earth god named Pauahtan who's associated with a spiral shell.":"Ass:伊莎贝尔，我的搜索完成了，没找到和你描述的代币相符的近期\n结果。我试着扩大搜索范围，找到一条你说不定真认识的条目，\n是关于一位名叫Pauahtan的玛雅大地之神的，\n他和一枚螺旋贝壳有关。","Isabel, my search finished without finding any recent match for the tokens you described. I tried widening the search and came up with a hit that you might actually recognize, something about a Mayan earth god named Pauahtan who's associated with a spiral shell.":"伊莎贝尔，我的搜索完成了，没找到和你描述的代币相符的近期\n结果。我试着扩大搜索范围，找到一条你说不定真认识的条目，\n是关于一位名叫Pauahtan的玛雅大地之神的，\n他和一枚螺旋贝壳有关。","Adv:So this must be a prank. No serious anthropologists think Pauahtan was really a Mayan deity. Too many weird stories and legends for anyone to accept that he isn't just something modern cranks invented to scare children. But speaking of scary things, my linguist turned white and refused to say much when I showed him the text from the map directions. Diego, you need to be careful. I don't think you're getting into what you expected.":"Adv:所以这一定是个恶作剧。没有哪个严肃的人类学家会认为Pauahtan\n真的是玛雅神明。关于他的怪异故事和传说太多了，谁都不会相信\n他不只是现代怪才编出来吓唬小孩的东西。\n不过说到吓人的事，我把地图导航上的文字给我的语言学家看时，他脸色发白，不肯\n多说。迭戈，你得小心点。\n我觉得你要卷入的事，和你预想的完全不一样。","So this must be a prank. No serious anthropologists think Pauahtan was really a Mayan deity. Too many weird stories and legends for anyone to accept that he isn't just something modern cranks invented to scare children. But speaking of scary things, my linguist turned white and refused to say much when I showed him the text from the map directions. Diego, you need to be careful. I don't think you're getting into what you expected.":"所以这一定是个恶作剧。没有哪个严肃的人类学家会认为Pauahtan\n真的是玛雅神明。关于他的怪异故事和传说太多了，谁都不会相信\n他不只是现代怪才编出来吓唬小孩的东西。\n不过说到吓人的事，我把地图导航上的文字给我的语言学家看时，他脸色发白，不肯\n多说。迭戈，你得小心点。\n我觉得你要卷入的事，和你预想的完全不一样。","Cul:You're right. I found the singing and it's more like chanting. There're 5 lunHiral around a huge pile of glowing nalokar. I don't understand the lankeShInu but it sounds ancient. One of them is spreading the coins into a triangle while the other ones are tesharAl them as fast as they can. They keep chanting P-P-T-O-P, P-P-T-O-P. I don't know why, but something in ShalUnakaLUshin telling me to help them but MelinaraLun eyes is telling me to run. Something so sad and at the same time utterly kashaLUshAnu snaiLOomUn. I'm leaving malInaRa they naLOKaTun me.":"Cul:你说得对。我找到了歌声，那更像是在诵咒。\n  有 5 个 lunHiral 围在一大堆发光的 nalokar 周围。我不\n  明白 lankeShInu 的含义，但它听起来很古老。其中一个正在把\n  硬币摆成三角形，其他人则尽可能快地把它们 tesharAl 开。\n  他们一直念着 P-P-T-O-P、P-P-T-O-P。我不知道为什么，但 ShalUnakaLUshin 里有某种东西\n  在叫我帮他们，而 MelinaraLun 的眼睛却在\n  叫我逃跑。那么悲伤，同时又那么彻底地\n  kashaLUshAnu snaiLOomUn。我要离开 malInaRa 了，他们 naLOKaTun 我。","You're right. I found the singing and it's more like chanting. There're 5 lunHiral around a huge pile of glowing nalokar. I don't understand the lankeShInu but it sounds ancient. One of them is spreading the coins into a triangle while the other ones are tesharAl them as fast as they can. They keep chanting P-P-T-O-P, P-P-T-O-P. I don't know why, but something in ShalUnakaLUshin telling me to help them but MelinaraLun eyes is telling me to run. Something so sad and at the same time utterly kashaLUshAnu snaiLOomUn. I'm leaving malInaRa they naLOKaTun me.":"你说得对。我找到了歌声，那更像是在诵咒。\n  有 5 个 lunHiral 围在一大堆发光的 nalokar 周围。我不\n  明白 lankeShInu 的含义，但它听起来很古老。其中一个正在把\n  硬币摆成三角形，其他人则尽可能快地把它们 tesharAl 开。\n  他们一直念着 P-P-T-O-P、P-P-T-O-P。我不知道为什么，但 ShalUnakaLUshin 里有某种东西\n  在叫我帮他们，而 MelinaraLun 的眼睛却在\n  叫我逃跑。那么悲伤，同时又那么彻底地\n  kashaLUshAnu snaiLOomUn。我要离开 malInaRa 了，他们 naLOKaTun 我。","Ass:Diego? Are you ok? Unless you're starting to lose it, something is scrambling your messages. Ellen, do you think he's ok or should we call someone to go help him?":"Ass:迭戈？你还好吗？除非你开始神志不清了，否则就是有什么东西\n  在扰乱你的消息。艾伦，你觉得他没事吗，还是我们该\n  叫人去帮帮他？","Diego? Are you ok? Unless you're starting to lose it, something is scrambling your messages. Ellen, do you think he's ok or should we call someone to go help him?":"迭戈？你还好吗？除非你开始神志不清了，否则就是有什么东西\n  在扰乱你的消息。艾伦，你觉得他没事吗，还是我们该\n  叫人去帮帮他？","Adv:Sorry, I have my own problems. Seems that site Sigma was located on top of a giant sinkhole that chose right now to sink so we might both need some help. Fortunately, I think it's just dropped me down into an old cave system that we had previously mapped out so I'll probably be able to get back out in a few minutes. I hadn't noticed it before but I see shiny streaks on the walls here too now just like Diego mentIoned.":"Adv:抱歉，我自己也有一堆麻烦。看来 Sigma 那个站点正好位于\n  一个巨型天坑之上，而它偏偏挑了现在塌陷，所以我们俩可能都需要\n  帮助。幸运的是，我觉得它只是把我掉进了一个我们之前\n  测绘过的旧洞穴系统，所以我大概几分钟后就能出去。我以前\n  没注意到，但现在我看到这里的墙上也有闪亮的条纹，\n  就像迭戈提到的那样。","Sorry, I have my own problems. Seems that site Sigma was located on top of a giant sinkhole that chose right now to sink so we might both need some help. Fortunately, I think it's just dropped me down into an old cave system that we had previously mapped out so I'll probably be able to get back out in a few minutes. I hadn't noticed it before but I see shiny streaks on the walls here too now just like Diego mentIoned.":"抱歉，我自己也有一堆麻烦。看来 Sigma 那个站点正好位于\n  一个巨型天坑之上，而它偏偏挑了现在塌陷，所以我们俩可能都需要\n  帮助。幸运的是，我觉得它只是把我掉进了一个我们之前\n  测绘过的旧洞穴系统，所以我大概几分钟后就能出去。我以前\n  没注意到，但现在我看到这里的墙上也有闪亮的条纹，\n  就像迭戈提到的那样。","Cul:BEHOLD UAYEB. THE DAYS OF WEEPING. HELL IS OPEN. THERE IS NO GOODNESS, ONLY EVIL. THE MONTH OF NAMELSS DAYS HAS COME. DAYS OF PAIN. DAYS OF EVIL. THE BLACK DAYS. HAIL ONLY TO PAUAHTAN FOR HE SHALL BRING US BACK TO THE ENDLESS SPRIAL OF BLACK! P P T O P P P T O P P P T O P":"Cul:看啊，UAYEB。哭泣之日。地狱已敞开。没有\n  善，只有恶。NAMELSS 众日之月已经降临。痛苦之日。邪恶\n  之日。黑色之日。只向 PAUAHTAN 致敬，因为他将带我们回到\n  无尽的黑色 SPRIAL 之中！P P T O P P P T O P P P T O P","BEHOLD UAYEB. THE DAYS OF WEEPING. HELL IS OPEN. THERE IS NO GOODNESS, ONLY EVIL. THE MONTH OF NAMELSS DAYS HAS COME. DAYS OF PAIN. DAYS OF EVIL. THE BLACK DAYS. HAIL ONLY TO PAUAHTAN FOR HE SHALL BRING US BACK TO THE ENDLESS SPRIAL OF BLACK! P P T O P P P T O P P P T O P":"看啊，UAYEB。哭泣之日。地狱已敞开。没有\n  善，只有恶。NAMELSS 众日之月已经降临。痛苦之日。邪恶\n  之日。黑色之日。只向 PAUAHTAN 致敬，因为他将带我们回到\n  无尽的黑色 SPRIAL 之中！P P T O P P P T O P P P T O P","Ass:Diego?! Hold on to whatever you can. I'm actually not that far away so I'll be there in like 5 minutes. Just FYI, I did another Tree3 search and found some references to what PPTOP might be about. It seems to be some kind of Mayan game. They believed it had something to do with closing the gates to Xibalba, their underworld. Hopefully, whatever's going on in that cave will be successful and you'll be ok!":"Ass:迭戈？！抓住你能抓住的任何东西。我其实离得没那么远，\n  大概 5 分钟就能到。顺便说一下，我又用 Tree3 搜了一次，找到\n  一些关于 PPTOP 可能是讲什么的线索。它似乎是某种\n  玛雅游戏。他们认为它与关闭 Xibalba 的大门有关，\n  也就是他们的冥界。希望洞穴里发生的一切都能顺利，\n  你会没事的！","Diego?! Hold on to whatever you can. I'm actually not that far away so I'll be there in like 5 minutes. Just FYI, I did another Tree3 search and found some references to what PPTOP might be about. It seems to be some kind of Mayan game. They believed it had something to do with closing the gates to Xibalba, their underworld. Hopefully, whatever's going on in that cave will be successful and you'll be ok!":"迭戈？！抓住你能抓住的任何东西。我其实离得没那么远，\n  大概 5 分钟就能到。顺便说一下，我又用 Tree3 搜了一次，找到\n  一些关于 PPTOP 可能是讲什么的线索。它似乎是某种\n  玛雅游戏。他们认为它与关闭 Xibalba 的大门有关，\n  也就是他们的冥界。希望洞穴里发生的一切都能顺利，\n  你会没事的！","Adv:You won't believe what I've found down here. It's a KImAloShAnu SNAIL. This thing is absolutely gigantic, I swear it's giving off light, and I'm freaking out because karESh sure I'm starting to hear the same chanting that Diego was talking about. It makes the one thing my linguist said, \"Snail is here\", make a lot more LisHAnu. And now an earthquake! What is going on?!":"Adv:你不会相信我在下面发现了什么。是一只 KImAloShAnu 蜗牛。\n  这家伙巨大无比，我发誓它在发光，我快吓疯了，因为 karESh 敢肯定\n  我开始听到迭戈说的那种诵咒。这让我的语言学家说过的那句\n  “蜗牛在这里”显得更 LisHAnu 了。\n  现在还地震了！到底怎么回事？！","You won't believe what I've found down here. It's a KImAloShAnu SNAIL. This thing is absolutely gigantic, I swear it's giving off light, and I'm freaking out because karESh sure I'm starting to hear the same chanting that Diego was talking about. It makes the one thing my linguist said, \"Snail is here\", make a lot more LisHAnu. And now an earthquake! What is going on?!":"你不会相信我在下面发现了什么。是一只 KImAloShAnu 蜗牛。\n  这家伙巨大无比，我发誓它在发光，我快吓疯了，因为 karESh 敢肯定\n  我开始听到迭戈说的那种诵咒。这让我的语言学家说过的那句\n  “蜗牛在这里”显得更 LisHAnu 了。\n  现在还地震了！到底怎么回事？！","Cul:I feel like I was in a nightmare but somehow I'm alone in this cave now. Those women did...something to my mind. I don't think I will ever be able to feel right again. They were inside my head. I could feel that they were trying to open something down here and they finally succeeded. There is one final step before their master becomes free. They need to complete the triangle thing they were working on. I can't seem to move my legs yet but somehow we have got to stop them! Do not let them complete PEDRO PASCAL'S TRIANGLE OF PRESTIGE!!!":"Cul:我感觉自己像是在做噩梦，但不知怎么的，现在只有我一个人\n  待在这个洞穴里。那些女人对我的头脑做了……某种事。我想我再也\n  没法恢复正常的感觉了。她们就在我的脑子里。我能感觉到她们\n  正试图打开下面的某个东西，而她们终于成功了。在她们的主人\n  获得自由之前只剩下最后一步。她们需要完成她们一直在忙活的\n  那个三角形的东西。我的腿好像还动不了，但无论如何我们\n  必须阻止她们！别让她们完成佩德罗·帕斯卡的声望三角！！！","I feel like I was in a nightmare but somehow I'm alone in this cave now. Those women did...something to my mind. I don't think I will ever be able to feel right again. They were inside my head. I could feel that they were trying to open something down here and they finally succeeded. There is one final step before their master becomes free. They need to complete the triangle thing they were working on. I can't seem to move my legs yet but somehow we have got to stop them! Do not let them complete PEDRO PASCAL'S TRIANGLE OF PRESTIGE!!!":"我感觉自己像是在做噩梦，但不知怎么的，现在只有我一个人\n  待在这个洞穴里。那些女人对我的头脑做了……某种事。我想我再也\n  没法恢复正常的感觉了。她们就在我的脑子里。我能感觉到她们\n  正试图打开下面的某个东西，而她们终于成功了。在她们的主人\n  获得自由之前只剩下最后一步。她们需要完成她们一直在忙活的\n  那个三角形的东西。我的腿好像还动不了，但无论如何我们\n  必须阻止她们！别让她们完成佩德罗·帕斯卡的声望三角！！！","Ass:I'm here and I can't believe it but I'm going inside. I'll find both of you soon and we will find a way to stop this!":"Ass:我到了，我自己都不敢相信，但我要进去了。我很快就会\n  找到你们俩，我们一定会想办法阻止这一切！","I'm here and I can't believe it but I'm going inside. I'll find both of you soon and we will find a way to stop this!":"我到了，我自己都不敢相信，但我要进去了。我很快就会\n  找到你们俩，我们一定会想办法阻止这一切！","Unk:My children, you have emboldened the divine order this day. Your triumph over the cult of Pauahtan has consigned their malevolent sovereign to his shell, confined for another cycle of 5126 years. I, the goddess Ix Chel, bear witness to your courage and tenacity in the face of unfathomable darkness. I will watch over you for the rest of your many natural days and see that you each have a place in the heavens amongs the stars for your service and sacrifice.":"Unk:我的孩子们，今日你们壮大了神圣的秩序。\n  你们战胜了 Pauahtan 的教团，将她们邪恶的君主\n  遣回他的壳中，再禁锢 5126 年的一轮循环。我，女神 Ix Chel，\n  见证你们面对深不可测的黑暗时所展现的勇气与坚韧。\n  在你们余下那许多有生之年里，我将守护你们，并确保\n  你们每个人都因自己的奉献与牺牲，在群星间的天国占有一席之地。","My children, you have emboldened the divine order this day. Your triumph over the cult of Pauahtan has consigned their malevolent sovereign to his shell, confined for another cycle of 5126 years. I, the goddess Ix Chel, bear witness to your courage and tenacity in the face of unfathomable darkness. I will watch over you for the rest of your many natural days and see that you each have a place in the heavens amongs the stars for your service and sacrifice.":"我的孩子们，今日你们壮大了神圣的秩序。\n  你们战胜了 Pauahtan 的教团，将她们邪恶的君主\n  遣回他的壳中，再禁锢 5126 年的一轮循环。我，女神 Ix Chel，\n  见证你们面对深不可测的黑暗时所展现的勇气与坚韧。\n  在你们余下那许多有生之年里，我将守护你们，并确保\n  你们每个人都因自己的奉献与牺牲，在群星间的天国占有一席之地。"};
var TYPES = {"none":"空地","enemy":"敌人","spot":"聚焦点","boss":"首领","wall":"墙壁","enemyBusiness":"商铺敌人","enemyPrestige":"声望敌人","enemyCrank":"曲柄敌人","enemyLawn":"割草敌人","enemyAnti":"反物质敌人","enemySnail":"蜗牛敌人","enemyCheese":"奶酪敌人","merge":"合并","build":"建造","info":"信息","spawn":"生成","business":"商铺","prestige":"声望","crank":"曲柄","lawn":"草坪","anti":"反物质","snail":"蜗牛"};
var FALLBACK = [["Sacred Round","神圣轮次"],["neighboring enemies","相邻敌人"],["coins/second","金币/秒"],["pwr/s","功率/秒"],["power / sec","功率/秒"],["tiles/tick","格/tick"],["growth/tick","生长/tick"],["Tickspeed Cost","tick 速度成本"],["Tickspeed","tick 速度"],[" anti per second."," 反物质/秒。"],[" anti"," 反物质"],["Antimatter Galaxies","反物质星系"],["Dimension Boost","维度提升"],["Dimensions","维度"],["Dimension","维度"],["All Fields Unlocked","全部地块已解锁"],["MAXED","已满级"],["Mulch","覆盖物"],["Activate","激活"],["Sacrifice","献祭"],["Harvest","收获"],["neighboring","相邻"],["coins","金币"],["Requires","需求"],["Requirement","需求"],["Amount","数量"],["Effect","效果"],["Tier","阶级"],["Name","名称"],["power","功率"],["Cost","成本"],["Speed","速度"],["Size","大小"],["Unknown","未知"],["Hidden","隐藏"],["Lore","传闻"],["Settings","设置"],["Tutorial","教程"],["Log","日志"],["Save","保存"]];
var TUTORIAL_ZH = "  <h1 id='tutTitle'>帕瓦坦门徒的祈祷试炼</h1>\n  <h2>（声望三角 2）</h2>\n  在这个游戏中，你将见证三位陌生人在伯利兹的经历，同时操控两个实体帮助他们推进进度。随着上方“传闻”标签页中剧情逐段解锁，你可以阅读这些故事；第一段已经解锁。\n  <h2>玩法说明</h2>\n  <ul>\n    <li>随时点击信息格 <span class=\"infoIcon\"></span> 回到这段文字。</li>\n    <li>通过拖拽，或先选中 <span class=\"spotIcon\"></span> <span class=\"bossIcon\"></span> 再点击目标格，来移动它们。这会把你的 <b>T</b>ick（T）或 <b>D</b>isassembly（D）力量导向相邻的 8 格，并控制你对敌人的攻击力。多个单位可以同时向同一敌人供能。</li>\n    <li>距离信息格 <span class=\"infoIcon\"></span> 越远的敌人（曼哈顿距离），对 <span class=\"spotIcon\"></span> <span class=\"bossIcon\"></span> 的免疫越强。免疫系数为 0.95^(dist-4)。</li>\n    <li>用 <span class=\"spotIcon\"></span> 击败敌人会获得点数，可在 <span class=\"buildIcon\"></span> 处建造 <span class=\"spotIcon\"></span><span class=\"bossIcon\"></span>。不过你还需要用 <span class=\"bossIcon\"></span> 摧毁 <span class=\"wallIcon\"></span> 来收集点数。</li>\n    <li>按住 ctrl/cmd 拖拽可以平移网格。</li>\n    <li>用 <span class='mergeIcon'></span> 合并多个同类单位。待合并单位必须位于周围 8 格内。合并后单位的强度为所有输入之和再加上最弱单位的 40%。</li>\n    <li>网格中有 3 条路径，对应故事里的 3 位主角。用 <span class='loreIcon'></span> 图标击败各自路径上的敌人，可解锁更多角色对话。</li>\n    <li>已解锁的对话可在上方“传闻”标签页查看。</li>\n    <li>你可以献祭 <span class='spotIcon'></span><span class='bossIcon'></span> 来提升 <span class='spawnIcon'></span> 的力量。每 260 “天”（分钟），它会生成与献祭量等值的力量。要使用这份力量，你需要收获它：收获会将其转化为点数，并消耗此前献祭力量的一半。</li>\n  </ul>\n  ";
var EXTRA_ZH = "\n    <a href='./attributions.html'>署名与致谢</a>\n    <div>\n      灵感/参考：\n      <ul>\n        <li><a href='https://play.google.com/store/apps/details?id=com.redcell.goldandgoblins'>Gold & Goblins: Idle Merger</a></li>\n        <li><a href='https://asteriskman7.github.io/PedroPascalsTriangleOfPrestige/'>佩德罗·帕斯卡声望三角</a></li>\n        <li><a href='https://makiki99.github.io/prestige/'>Prestige</a></li>\n        <li><a href='https://unihedro.github.io/cheese-game/'>Cheese Game</a></li>\n        <li><a href='https://www.firefliesalco.com/lawnmower-game/'>Lawnmower Game</a></li>\n        <li><a href='https://faedine.com/games/crank/'>Crank</a></li>\n        <li><a href='https://ivark.github.io/'>Antimatter Dimensions</a></li>\n        <li><a href='https://hyperhippo.com/games/adventure-capitalist/'>Adventure Capitalist</a></li>\n        <li><a href='https://asteriskman7.github.io/SnailGame/'>Snail Game</a></li>\n        <li><a href='https://asteriskman7.github.io/spot-and-boss/'>S.P.O.T. & B.O.S.S.</a></li>\n      </ul>\n    </div>\n    ";

function norm(s) {
  // world.js is cp1252-encoded upstream: 0x85 (ellipsis) becomes U+FFFD when served as UTF-8.
  return s.replace(/\uFFFD/g, '…').replace(/[\r\n]/g, ' ').replace(/\s+/g, ' ').trim();
}
function typeName(s) { return TYPES[s] !== undefined ? TYPES[s] : s; }

function t(s) {
  if (lang !== 'zh' || typeof s !== 'string' || s === '') { return s; }
  if (RAW[s] !== undefined) { return RAW[s]; }
  var n = norm(s);
  if (NORM[n] !== undefined) { return NORM[n]; }
  if (LORE[n] !== undefined) { return LORE[n]; }

    function special(s) {
    // dynamic templates: each handler returns null when not applicable

    // cell title: (x,y) - type
    var m;
    m = /^\((\d+),(\d+)\) - (.+)$/.exec(s);
    if (m) return '(' + m[1] + ',' + m[2] + ') - ' + typeName(m[3]);

    m = /^(\d+) neighboring enemies$/.exec(s);
    if (m) return m[1] + ' 个相邻敌人';

    m = /^Enemy Details - Dist: (.*) T: (.*) D: (.*) E: (.*) Rem: (.*)$/.exec(s);
    if (m) return '敌人详情 - 距离：' + m[1] + '　T：' + m[2] + '　D：' + m[3] + '　E：' + m[4] + '　剩余：' + m[5];
    m = /^Object Details - Dist: (.*) T: (.*) D: (.*) E: (.*) Rem: (.*)$/.exec(s);
    if (m) return '物体详情 - 距离：' + m[1] + '　T：' + m[2] + '　D：' + m[3] + '　E：' + m[4] + '　剩余：' + m[5];
    m = /^SPOT details - T: (.*)$/.exec(s);
    if (m) return '聚焦点详情 - T：' + m[1];
    m = /^BOSS details - D: (.*)$/.exec(s);
    if (m) return '首领详情 - D：' + m[1];

    m = /^Merge neighboring SPOTs\.\nResult - T: (.*) => (.*)$/.exec(s);
    if (m) return '合并相邻的聚焦点。\n结果 - T：' + m[1] + ' ⇒ ' + m[2];
    m = /^Merge neighboring BOSSs\.\nResult - D: (.*) => (.*)$/.exec(s);
    if (m) return '合并相邻的首领。\n结果 - D：' + m[1] + ' ⇒ ' + m[2];
    m = /^Merged (\d+) SPOT into 1 x (.*)$/.exec(s);
    if (m) return '已将 ' + m[1] + ' 个聚焦点合并为 1 个，强度 x ' + m[2];
    m = /^Merged (\d+) BOSS into 1 x (.*)$/.exec(s);
    if (m) return '已将 ' + m[1] + ' 个首领合并为 1 个，强度 x ' + m[2];
    m = /^Build SPOT (.*) x power$/.exec(s);
    if (m) return '建造聚焦点：x ' + m[1] + ' 力量';
    m = /^Build BOSS (.*) x power$/.exec(s);
    if (m) return '建造首领：x ' + m[1] + ' 力量';
    m = /^Built SPOT x (.*)$/.exec(s);
    if (m) return '已建造聚焦点 x ' + m[1];
    m = /^Built BOSS x (.*)$/.exec(s);
    if (m) return '已建造首领 x ' + m[1];
    m = /^Sacrificed (\d+) SPOTs and (\d+) BOSSes for (.*) T, (.*) D$/.exec(s);
    if (m) return '已献祭 ' + m[1] + ' 个聚焦点和 ' + m[2] + ' 个首领，获得 ' + m[3] + ' T、' + m[4] + ' D';

    m = /^Current power: \{T: (.*), D: (.*)\}$/.exec(s);
    if (m) return '当前力量：{T：' + m[1] + '，D：' + m[2] + '}';
    m = /^Current rate: \{T: (.*), D: (.*)\} \/ Sacred Round$/.exec(s);
    if (m) return '当前速率：{T：' + m[1] + '，D：' + m[2] + '} / 神圣轮次';
    m = /^\{T: (.*), D: (.*)\}$/.exec(s);
    if (m) return '{T：' + m[1] + '，D：' + m[2] + '}';
    m = /^Today is: (.*)$/.exec(s);
    if (m) return '今天是：' + m[1];

    m = /^(.*) pwr\/s$/.exec(s);
    if (m) return m[1] + ' 功率/秒';
    m = /^CPU \((.*)\)$/.exec(s);
    if (m) return 'CPU（' + m[1] + '）';
    m = /^(.*) tiles\/tick$/.exec(s);
    if (m) return m[1] + ' 格/tick';
    m = /^(.*) growth\/tick$/.exec(s);
    if (m) return m[1] + ' 生长/tick';
    m = /^(.*) ms$/.exec(s);
    if (m) return m[1] + ' 毫秒';
    m = /^(\d+) AD (\d+)$/.exec(s);
    if (m) return m[1] + ' 个反物质维度 ' + m[2];

    m = /^Unlock (.+)$/.exec(s);
    if (m) return '解锁 ' + t(m[1]);

    // upgrade buttons: "<label> - $<price>" (lawn upgrade labels, unlock buttons, etc.)
    m = /^(.+) - (\$.*)$/.exec(s);
    if (m) return t(m[1]) + ' - ' + m[2];

    m = /^Unlock (.+) - (.*)$/.exec(s);
    if (m) return '解锁 ' + t(m[1]) + ' - ' + m[2];
    m = /^Prestige for (.*) Mulch$/.exec(s);
    if (m) return '转化可获得 ' + m[1] + ' 覆盖物';
    m = /^Buy (\d+) Cost: (.*)$/.exec(s);
    if (m) return '购买 ' + m[1] + ' 成本：' + m[2];
    m = /^(.*) Cost: (.*)$/.exec(s);
    if (m) return t(m[1]) + '成本：' + m[2];
    m = /^Reset your Dimensions to unlock D(\d+) and give a x2 multiplier to the 1st (\d+) Dimensions$/.exec(s);
    if (m) return '重置你的维度以解锁 D' + m[1] + '，并让前 ' + m[2] + ' 个维度获得 x2 倍率';
    m = /^Reset your Dimensions to give a x2 multiplier to the 1st (\d+) Dimensions$/.exec(s);
    if (m) return '重置你的维度，让前 ' + m[1] + ' 个维度获得 x2 倍率';

    m = /^Game Start @ (.*)$/.exec(s);
    if (m) return '游戏开始于 ' + m[1];
    m = /^Lore (\d+) unlocked!$/.exec(s);
    if (m) return '传闻 ' + m[1] + ' 已解锁！';
    m = /^Completed (.+) @ \((\d+),(\d+)\)\. Reward: T: (.*), D: (.*)$/.exec(s);
    if (m) return '已完成 ' + typeName(m[1]) + ' @ (' + m[2] + ',' + m[3] + ')。奖励：T：' + m[4] + '，D：' + m[5];
    m = /^Harvested (.+) @ \((\d+),(\d+)\)\. Reward: T: (.*), D: (.*)$/.exec(s);
    if (m) return '已收获 ' + typeName(m[1]) + ' @ (' + m[2] + ',' + m[3] + ')。奖励：T：' + m[4] + '，D：' + m[5];
    m = /^Your total play time was (.*)$/.exec(s);
    if (m) return '你的总游玩时间为 ' + m[1];
    m = /^Merged (\d+) (SPOT|BOSS) into 1 x (.*)$/.exec(s);
    if (m) return '已将 ' + m[1] + ' 个' + (m[2] === 'SPOT' ? '聚焦点' : '首领') + '合并为 1 个，强度 x ' + m[3];
    return null;
    }

  var specialResult = special(s);
  if (specialResult !== null && specialResult !== s) { return specialResult; }
  var out = s;
  for (var i = 0; i < FALLBACK.length; i++) {
    out = out.replace(new RegExp(FALLBACK[i][0], 'g'), FALLBACK[i][1]);
  }
  return out;
}

function htmlNode(node) {
  if (node.nodeType === 3) {
    node.nodeValue = t(node.nodeValue);
    return;
  }
  if (node.nodeType === 1) {
    for (var i = 0; i < node.childNodes.length; i++) { htmlNode(node.childNodes[i]); }
  }
}
function html(s) {
  if (lang !== 'zh' || typeof s !== 'string') { return s; }
  var box = document.createElement('div');
  box.innerHTML = s;
  for (var i = 0; i < box.childNodes.length; i++) { htmlNode(box.childNodes[i]); }
  return box.innerHTML;
}
function tutorial(enHtml) { return lang === 'zh' ? TUTORIAL_ZH : enHtml; }
function extra(enHtml) { return lang === 'zh' ? EXTRA_ZH : enHtml; }

function applyStatic() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-en]').forEach(function (el) {
    var v = el.getAttribute(lang === 'zh' ? 'data-zh' : 'data-en');
    if (v !== null) { el.textContent = v; }
  });
  var title = document.querySelector('title[data-en]');
  if (title) { document.title = title.getAttribute(lang === 'zh' ? 'data-zh' : 'data-en'); }
}

function installSink() {
  if (lang !== 'zh') { return; }
  var d = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'innerText');
  if (d && d.set) {
    Object.defineProperty(HTMLElement.prototype, 'innerText', {
      get: d.get,
      set: function (v) {
        if (typeof v === 'number' && !isFinite(v)) { v = '无限'; }
        else if (typeof v === 'string') { v = t(v); }
        d.set.call(this, v);
      },
      configurable: true
    });
  }
}

function installSaveFileEnhancement(container) {
  if (lang !== 'zh') { return; }
  var exportFileBtn = document.createElement('button');
  exportFileBtn.textContent = '导出到文件';
  exportFileBtn.title = '把存档导出为 .txt 文件（复用游戏原生导出逻辑）';
  exportFileBtn.onclick = function () {
    var text = app.getExportString();
    var blob = new Blob([text], {type: 'text/plain;charset=utf-8'});
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = '声望三角2-存档-' + Date.now() + '.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    app.displayToast('存档已导出为文件');
  };
  var importFileBtn = document.createElement('button');
  importFileBtn.textContent = '从文件导入';
  importFileBtn.title = '从 .txt 存档文件导入（复用游戏原生导入逻辑）';
  var picker = document.createElement('input');
  picker.type = 'file';
  picker.accept = '.txt,.json';
  picker.style.display = 'none';
  picker.onchange = function () {
    var file = picker.files && picker.files[0];
    if (!file) { return; }
    var reader = new FileReader();
    reader.onload = function () { app.importFromString(String(reader.result).trim()); };
    reader.readAsText(file, 'utf-8');
  };
  importFileBtn.onclick = function () { picker.click(); };
  container.appendChild(exportFileBtn);
  container.appendChild(importFileBtn);
  container.appendChild(picker);
}

function installSettingsSwitch(container) {
  // Language switch lives inside the game's own Settings/Info panel.
  var btn = document.createElement('button');
  btn.id = 'langSwitchBtn';
  btn.textContent = lang === 'zh' ? '切换英文 (English)' : 'Switch to Chinese';
  btn.title = lang === 'zh' ? 'Switch to English (original text)' : 'Switch to Simplified Chinese';
  btn.onclick = function () {
    localStorage.setItem(LANG_KEY, lang === 'zh' ? 'en' : 'zh');
    window.location.reload();
  };
  container.appendChild(btn);
}

installSink();
applyStatic();

window.I18N = {
  lang: lang,
  t: t,
  html: html,
  tutorial: tutorial,
  extra: extra,
  applyStatic: applyStatic,
  installSettingsSwitch: installSettingsSwitch,
  installSaveFileEnhancement: installSaveFileEnhancement,
  typeName: typeName
};
})();

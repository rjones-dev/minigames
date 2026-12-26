/* TEA LEAVES: puzzles and personal touches.
   Add new puzzles to the END of POOL, so earlier days keep their puzzle.
   "|" splits a word into leaves (2 or 3 letters is best; awkward breaks are harder); spaces are kept for display only.
   Shape: [secret, reveal line, symbol, [[word, clue] x5]]
   Rule of thumb: each clue should point at the word's OTHER meaning, not the one the secret uses. */

const PERSONAL = {
  name: "",            // e.g. "Alice" greets her by name
  notes: {             // a private line under the result on that date, "MM-DD"
    // "06-14": "Happy anniversary. Tea's on me."
  }
};

const FIRST_DAY = [2026, 12, 26];   // puzzle no. 1

// Puzzles tied to a date, "MM-DD". They take that day's place every year.
const DATED = {
"12-26": ["CH|RI|STM|AS","All five turn up at Christmas.","star",[["TU|RK|EY","Three strikes in a row, at the bowling"],["SP|RO|UT","Shoot up"],["CAR|OL","King who made the album Tapestry"],["HO|LLY","Red Dwarf's ship computer"],["CR|AC|KER","Robbie Coltrane's psychologist drama"]]],
"12-31": ["FIR|EWO|RKS","All five go off with a bang tonight.","star",[["RO|CK|ET","Peppery salad leaf"],["BA|NG|ER","Sausage, with mash"],["FOU|NTA|IN","Trafalgar Square water feature"],["SPA|RKL|ER","Diamond, slangily"],["WH|EEL","What a hamster runs in"]]],
"01-01": ["CA|LE|ND|AR","All five are months. Happy new year.","sun",[["MA|RCH","Surname of Jo in Little Women"],["AU|GU|ST","Venerable and dignified"],["APR|IL","O'Neil, friend of the Ninja Turtles"],["JU|NE","Carter who married Johnny Cash"],["OC|TO|BER","Red submarine hunted by Sean Connery"]]],
"01-25": ["BU|RN|S NI|GHT","All five belong at a Burns supper.","star",[["PIP|ES","Plumber's supplies"],["HA|GG|IS","Mythical Highland beast with uneven legs"],["WH|IS|KY","Galore! In an Ealing comedy"],["TA|RT|AN","Pattern with a clan"],["TOA|ST","Cooked under the grill, then buttered"]]],
"02-14": ["VA|LE|NTI|NE","All five say Valentine's Day.","heart",[["RO|SE","Got up"],["CUP|ID","One of Santa's reindeer"],["CA|RD","Joker, for one"],["HEA|RT","What the Tin Man wanted"],["KI|SS","Rock band in black and white face paint"]]],
"03-01": ["WA|LES","All five are emblems of Wales.","flower",[["LE|EK","Sounds like a drip"],["DA|FFO|DIL","One of a golden host, for Wordsworth"],["DR|AG|ON","TV investor with a den"],["CH|OIR","Gareth Malone's sort of project"],["COR|GI","Elizabeth II's favourite companion"]]]
};

const POOL = [
["TE|A CA|DDY","All five are types of tea.","cup",[["EAR|L G|REY","Reformer on a tall column in Newcastle"],["AS|SAM","Indian state of one-horned rhinos"],["CE|YL|ON","Sri Lankans lived here until 1972"],["JA|SM|INE","Princess courted by magic carpet"],["GR|EEN","New to the job"]]],
["BI|SCU|IT T|IN","All five live in the biscuit tin.","cup",[["HOB|NOB","Mingle with the upper crust"],["BO|URB|ON","Kentucky's famous whiskey"],["GAR|IBA|LDI","Leader of a thousand Redshirts"],["DIG|EST|IVE","Like your gut"],["RI|CH T|EA","Loaded meal"]]],
["BRI|TIS|H BI|RDS","All five are British birds.","bird",[["RO|BIN","Batman's sidekick"],["SWI|FT","Gulliver's creator"],["WR|EN","Wartime woman in the Navy"],["MA|RT|IN","Doc of Portwenn"],["SW|ALL|OW","Believe, a bit gullibly"]]],
["BE|SID|E TH|E S|EA","All five are waiting at the seaside.","boat",[["PU|NCH","Satirical magazine founded in 1841"],["DO|NK|EY","It gets a tail pinned on at parties"],["BU|CK|ET","Kick this and you're gone"],["RO|CK","Sway"],["PI|ER","Sounds like an equal"]]],
["CH|ES|S S|ET","All five are chess pieces.","crown",[["BIS|HOP","Comedian John, of Liverpool"],["QU|EEN","Mercury's group"],["CA|ST|LE","Barbara who championed equal pay"],["KN|IG|HT","Gladys, with her Pips"],["PA|WN","Hock"]]],
["HER|B G|ARD|EN","All five grow in the herb garden.","leaf",[["SA|GE","Guru"],["TH|YME","Sounds like the great healer"],["MI|NT","Perfect, as condition goes"],["BAS|IL","Brush with a boom boom"],["RO|SEM|ARY","Clooney, George's aunt"]]],
["TUB|E LI|NES","All five are lines on the Underground.","key",[["VI|CTO|RIA","Wood or Beckham"],["CENT|RAL","Sort of heating"],["JU|BI|LEE","Bank holiday excuse in 2022"],["PIC|CA|DI|LLY","Manchester's main station"],["DIS|TR|ICT","Sort of nurse"]]],
["MR M|EN","All five are Mr Men.","sun",[["TI|CK|LE","Catch a trout by hand"],["BU|MP","Mum-to-be's front"],["GR|EE|DY","Grasping"],["HA|PPY","One of Snow White's seven"],["SN|EE|ZE","Pepper's doing"]]],
["ST|RIC|TLY","All five are danced on Strictly.","star",[["TA|NGO","You know when you've been this"],["SA|LSA","Sauce, in Spain"],["FO|XTR|OT","It comes just before golf"],["SA|MBA","Classic Adidas trainer"],["CHA|RLE|ST|ON","City where the US Civil War began"]]],
["CH|EES|E BO|ARD","All five go on the cheeseboard.","moon",[["CH|EDD|AR","Gorge with a very old skeleton"],["BR|IE","Larson who played Captain Marvel"],["ED|AM","Made a comeback?"],["CAE|RPH|ILLY","Welsh castle with a leaning tower"],["WE|NSL|EYD|ALE","Yorkshire valley near Aysgarth Falls"]]],
["PA|DDI|NGT|ON","All five belong to Paddington's world.","umbrella",[["PE|RU","Home of the pisco sour"],["MA|RMA|LA|DE","They took Ob-La-Di to number one"],["SUI|TCA|SE","Two words for a legal action, together"],["BRO|WN","Chancellor before Darling"],["WE|LL|IES","Glastonbury's unofficial uniform"]]],
["RHY|MIN|G SL|ANG","Stairs, wife, look, mate and hair: all Cockney rhyming slang.","house",[["AP|PL|ES","They inspired Newton"],["TR|OUB|LE","Double's partner in Macbeth"],["BU|TCH|ERS","Slaughters"],["CH|INA","Best crockery"],["BA|RN|ET","Wars of the Roses battle, 1471"]]],
["HA|T ST|AND","All five are hats.","umbrella",[["BO|WL|ER","Jimmy Anderson, for one"],["BO|AT|ER","Someone out on the river"],["PA|NA|MA","A man, a plan, a canal: ___!"],["TR|IL|BY","Svengali's singer, in the novel"],["PIL|LB|OX","Concrete wartime lookout"]]],
["FUL|L EN|GL|ISH","All five are on the breakfast plate.","sun",[["TOA|ST","Finished, done for"],["BA|CON","Francis, painter of screaming popes"],["MUS|HR|OOM","Cloud shape to dread"],["BEA|NS","Jack swapped a cow for these"],["KI|PP|ER","Someone having forty winks?"]]],
["CH|OCO|LAT|E BA|RS","All five are chocolate bars.","heart",[["GAL|AXY","What the Hitchhiker's Guide guides you to"],["BOU|NTY","Reward for a wanted outlaw"],["PIC|NIC","It's no ___, if it's hard"],["FLA|KE","Friend who always cancels"],["DO|UB|LE D|EC|KER","Sandwich with three slices of bread"]]],
["KNI|TT|IN|G B|AG","All five come out with the knitting.","cat",[["PU|RL","Harbor, by the sound of it"],["CA|BLE","Old-fashioned telegram"],["MO|SS","What a rolling stone misses out on"],["NE|ED|LE","Haystack's hidden item"],["YA|RN","Sailor's tall story"]]],
["SH|IPP|IN|G FO|REC|AST","All five are areas in the Shipping Forecast.","boat",[["DOG|GER","Shirley Hughes's lost toy dog"],["HUM|BER","Old British make of car"],["PO|RTL|AND","Biggest city in Oregon"],["FIS|HER","Carrie, in a galaxy far, far away"],["PL|YMO|UTH","Where Drake finished his bowls, they say"]]],
["FL|OW|ER B|ED","All five are in the flower bed.","flower",[["IR|IS","Murdoch, novelist"],["RO|SE","Doctor Who's Miss Tyler"],["DA|ISY","Gatsby's great love"],["VI|OL|ET","She turned into a blueberry at Wonka's"],["LI|LY","Allen who sang Smile"]]],
["BA|KE O|FF","All five are things you do in baking.","cup",[["PR|OVE","Back up with evidence"],["KN|EAD","What a contented cat does to your lap"],["WH|ISK","Carry off in a hurry"],["FO|LD","Where the sheep sleep"],["CR|EAM","The best of the crop"]]],
["CL|UE|DO","All five are Cluedo weapons.","house",[["RE|VOL|VER","Album that opens with Taxman"],["DA|GG|ER","Is this one, that Macbeth sees before him?"],["SPA|NN|ER","Thrown in the works"],["RO|PE","Hitchcock film made to look like one take"],["CA|NDL|EST|ICK","Jack jumped over it"]]],
["HUN|DRE|D AC|RE W|OOD","All five live in the Hundred Acre Wood.","tree",[["PIG|LET","One of a farrow"],["RA|BB|IT","Natter on and on"],["CHR|IST|OPH|ER","Wren or Nolan"],["TIG|GER","Big cat with a G too many"],["EEY|ORE","Bray, as a Cockney might say it"]]],
["OL|D M|ON|EY","All five are old British money.","crown",[["CR|OWN","It covers a bad tooth"],["GU|IN|EA","Pig or fowl opener"],["TA|NN|ER","Leather worker"],["SOV|ER|EI|GN","Monarch"],["PE|NNY","It drops when you finally get it"]]],
["CR|UF|TS","All five are breeds you'd meet at Crufts.","heart",[["BO|XER","Orwell's hard-working horse"],["PO|INT|ER","Cursor"],["SE|TT|ER","Jelly, given time"],["HU|SKY","Low and hoarse"],["BE|AG|LE","Britain's lost Mars lander"]]],
["MON|OPO|LY T|OKE|NS","All five have gone round the Monopoly board.","key",[["TH|IMB|LE","Peter Pan's idea of a kiss"],["TOP |HAT","Astaire and Rogers film of 1935"],["BO|OT","Start up, as a computer"],["IR|ON","Press"],["BA|TTL|ESH|IP","Potemkin, on film"]]],
["GA|RD|EN S|HED","All five are kept in the shed.","flower",[["RA|KE","Hogarth painted his progress"],["SP|ADE","Detective Sam in The Maltese Falcon"],["HO|SE","Tights, to a Tudor"],["FO|RK","Split in the road"],["SH|EA|RS","Fleece removers"]]],
["HA|BER|DAS|HE|RY","All five come by the metre at the haberdashery.","cat",[["TW|EED","River that reaches the sea at Berwick"],["CO|TT|ON","Dot, late of Albert Square"],["LA|CE","Add a drop of brandy to"],["JE|RS|EY","Springsteen's New home"],["CA|NV|AS","Boxer's unwanted landing place"]]],
["NE|WSA|GE|NT","All five are newspapers.","key",[["MI|RR|OR","It reflects well on you"],["GUA|RD|IAN","Legal stand-in for a parent"],["TIM|ES","Multiplied by"],["TEL|EGR|APH","It carried Morse's messages"],["EX|PR|ESS","Poirot's murderous Orient train"]]],
["WI|MBL|ED|ON","All five are part of the tennis.","sun",[["LO|VE","Courtney of the band Hole"],["SE|RVE","Do time"],["VO|LL|EY","Burst of gunfire"],["RA|CK|ET","Criminal scheme"],["CO|URT","Woo"]]],
["OR|CH|EST|RA","All five play in the orchestra.","bell",[["TR|IAN|GLE","Bermuda's danger zone"],["VI|OLA","Shipwrecked twin in Twelfth Night"],["HO|RN","A rhino's pride"],["BA|SS","Fish often served with samphire"],["HA|RP","Go on and on (about)"]]],
["WOO|DL|AN|D WA|LK","All five are trees.","tree",[["HAZ|EL","Watership Down's hero"],["EL|DER","Sort of statesman"],["PI|NE","Yearn"],["HO|LLY","Miss Golightly, who breakfasts at Tiffany's"],["ROW|AN","Williams, former Archbishop"]]],
["RO|AL|D D|AHL","All five star in Roald Dahl books.","star",[["MA|TI|LDA","King Stephen's royal rival"],["TWI|TS","Wallies"],["WI|TCH|ES","Trio stirring a pot in Macbeth"],["GE|OR|GE","Curious monkey"],["CHA|RL|IE","C, over the radio"]]],
["CRI|SP P|ACK|ET","All five come in crisp packets.","moon",[["QU|AVE|RS","Trembles"],["SK|IPS","Misses out"],["HUL|A H|OO|PS","Rings to twirl round your hips"],["DIS|COS","Nights out under a mirrorball"],["TW|IGL|ETS","Tiny branches"]]],
["DOW|NIN|G S|TRE|ET","All five surnames have lived at Number 10.","house",[["HE|ATH","Ledger who played the Joker"],["MA|JOR","Tom, lost in space"],["TH|ATC|HER","Roofer of chocolate-box cottages"],["ED|EN","Garden with a strict fruit policy"],["PI|TT","Brad of Fight Club"]]],
["PAI|NT C|HA|RT","All five are colours.","flower",[["NA|VY","Nelson's lot"],["TE|AL","Small wild duck"],["MA|RO|ON","Leave on a desert island"],["OLI|VE","Martini dweller"],["COR|AL","What reefs are made of"]]],
["CHI|P S|HOP","All five are found at the chippy.","fish",[["PL|AI|CE","Sounds like a location"],["HA|DD|OCK","Tintin's friend the Captain"],["SKA|TE","Do as Torvill and Dean did"],["BA|TT|ER","Root or Stokes, say"],["SC|RA|PS","Bits left over"]]],
["JE|WE|LLE|RY B|OX","All five belong in the jewellery box.","crown",[["RU|BY","Wax who interviewed the famous"],["AMB|ER","Jurassic Park's mosquito trap"],["PE|ARL","Harbor attacked in 1941"],["EM|ER|ALD","Ireland's sort of isle"],["DI|AMO|ND","Baseball field"]]],
["EN|GLI|SH C|ITI|ES","All five are English cities.","house",[["BA|TH","Home for a rubber duck"],["WE|LLS","Wishing spots"],["DE|RBY","City v United, for example"],["LI|NC|OLN","Oscar-winning Day-Lewis role"],["LA|NCA|ST|ER","Burt of Hollywood"]]],
["PO|TAT|OES","All five are ways to have potatoes.","moon",[["JA|CK|ET","Book's outer wrap"],["MA|SH","Sitcom set in a Korean War hospital"],["CH|IP","Computer's brain"],["ROA|ST","Mock a celebrity, for laughs"],["WE|DGE","It holds the door open"]]],
["BO|ATY|ARD","All five are boats.","boat",[["PU|NT","Small bet"],["FE|RRY","Bryan of Roxy Music"],["JU|NK","Spam"],["BA|RGE","Shove (into)"],["LA|UN|CH","Big moment for a rocket"]]],
["DE|TE|CTI|VES","All five are detectives on British TV.","key",[["MO|RSE","Dotty inventor?"],["LE|WIS","Hamilton, at speed"],["VE|RA","Lynn who sang We'll Meet Again"],["FR|OST","Nixon's TV interviewer"],["LU|TH|ER","Monk with 95 complaints"]]],
["SHO|E R|ACK","All five are shoes.","cat",[["BR|OG|UE","Irish lilt"],["MU|LE","Moscow's ginger beer cocktail"],["OX|FO|RD","University city on the Isis"],["CL|OG","Block up, like a drain"],["LO|AF|ER","Idle sort"]]],
["BR|ITI|SH S|ITC|OMS","All five are British sitcoms.","star",[["MI|RA|NDA","Prospero's daughter"],["EXT|RAS","Crowd on a film set"],["PO|RRI|DGE","Goldilocks was fussy about it"],["BO|TT|OM","Shakespeare's weaver with a donkey's head"],["BRE|AD","Money, to a hippy"]]],
["PLA|YG|ROU|ND","All five are in the playground.","sun",[["SWI|NG","Glenn Miller's kind of music"],["SL|IDE","One page of a PowerPoint"],["SE|ES|AW","Look now, and looked before"],["RO|UN|DAB|OUT","Give way to the right here"],["SA|NDP|IT","Quarry for beach material?"]]],
["HA|IRD|RES|SER","All five are hairstyles.","bird",[["MU|LL|ET","Fish that can be red or grey"],["FR|IN|GE","Edinburgh's huge August festival"],["BE|EHI|VE","Where workers serve their queen"],["CR|OP","Trim a photo"],["PO|NYT|AIL","It swishes behind a Shetland"]]],
["FOR|D C|ARS","All five are Ford cars.","key",[["FI|ES|TA","Party in Spain"],["FO|CUS","What a camera lens needs to do"],["ES|CO|RT","Accompany"],["CA|PRI","Island of the Blue Grotto"],["MU|STA|NG","American fighter plane of WWII"]]],
["CR|IC|KET","All five are heard at the cricket.","sun",[["SL|IP","Freudian blunder"],["COV|ER","New version of an old song"],["DU|CK","Get your head down!"],["MA|ID|EN","Iron ___, heavy metal band"],["GU|LLY","Small ravine"]]],
["HAP|PY H|OUR","All five are cocktails.","moon",[["MAN|HAT|TAN","Woody Allen film in black and white"],["SID|EC|AR","Gromit's seat on the motorbike"],["BE|LL|INI","Composer of the opera Norma"],["ZOM|BIE","Shaun of the Dead extra"],["BL|OOD|Y M|ARY","Tudor queen's grim nickname"]]],
["BA|KE|RY","All five are sold at the bakery.","leaf",[["BLO|OM|ER","Embarrassing mistake"],["CRU|MP|ET","Dated slang for attractive people"],["MU|FF|IN","Fifties TV puppet mule"],["FAR|MHO|USE","Home for the Archers"],["BAT|CH","Group made in one go"]]],
["TH|ING|S WI|TH K|EYS","All five have keys.","key",[["PI|ANO","Softly, in a score"],["FL|ORI|DA","The Sunshine State"],["GA|OL|ER","Prison warder, the old-fashioned way"],["LA|PT|OP","Where a cat sits, then the summit"],["AT|LAS","Titan who held up the sky"]]],
["SP|IC|E GI|RLS","All five are Spice Girls.","crown",[["SC|ARY","Like a good ghost story"],["BA|BY","New arrival"],["SP|OR|TY","Always in trainers"],["GI|NG|ER","Rogers who danced with Fred"],["PO|SH","Port out, starboard home, supposedly"]]]
];
if (typeof module !== "undefined") module.exports = { POOL, DATED, PERSONAL, FIRST_DAY };

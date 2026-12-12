import type { TrickDef } from '../domain/types';

// Obstacle tricks: grinds, slides and transition (ramp) tricks.
// FS/BS naming follows the modern convention:
// - grinds: BS = obstacle on your heel side (back to it), FS = toe side (facing it);
// - boardslides: named by the side you approach from (BS = back to the bar, you slide facing forward);
// - nose/tail/lip/bluntslides: FS = you slide facing forward, BS = back to the direction of travel;
// - transition: FS = turn toward your toes, facing the wall; BS = toward your heels, back to the wall.

export const OBSTACLE_TRICKS: TrickDef[] = [
  // ─────────────────────────── Grinds ───────────────────────────
  {
    id: '50-50',
    name: '50-50',
    category: 'grind',
    difficulty: 3,
    risk: 2,
    prereqs: ['ollie'],
    sides: true,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['ledge', 'manualpad', 'flatbar', 'quarter', 'bowl', 'pyramid', 'rail'],
    summary: {
      en: 'Grinding on both trucks along the edge, board parallel to the obstacle.',
      ru: '50-50 (фифти-фифти): грайнд на обоих траках вдоль края, доска параллельна препятствию.',
    },
    steps: [
      {
        en: 'Standing still, set both trucks on a waxed curb or low box. Find the balance: weight centered, shoulders right over the edge.',
        ru: 'Стоя на месте, поставь оба трака на натёртый воском бордюр или низкий бокс. Найди баланс: вес по центру, плечи прямо над краем.',
      },
      {
        en: 'Roll alongside the box at walking pace, ollie up onto the top and roll off the end. No grinding yet — just get on and off clean.',
        ru: 'Подъезжай вдоль бокса на скорости шага, запрыгни олли наверх и съезжай с торца. Пока без грайнда — просто чисто заехать и съехать.',
      },
      {
        en: 'Approach at a slight angle, ollie and set both trucks on the edge at once. Grind a short bit, then turn your shoulders slightly away to hop off.',
        ru: 'Заезжай под небольшим углом, олли и поставь оба трака на край одновременно. Проедь чуть-чуть и спрыгни, слегка развернув плечи от препятствия.',
      },
      {
        en: 'Bring more speed and stay on longer. Knees bent, weight centered, eyes on the end of the ledge.',
        ru: 'Добавь скорости и держись дольше. Колени согнуты, вес по центру, взгляд на конец леджа.',
      },
      {
        en: 'Grind all the way to the end, ride off it and roll away clean. Then go longer, higher, and try the other side.',
        ru: 'Дограйнди до самого конца, съезжай с торца и укатывай чисто. Дальше — длиннее, выше и в другую сторону.',
      },
    ],
    mistakes: [
      {
        en: 'Only the front truck lands and you slip off — ollie a bit higher and set both trucks down together.',
        ru: 'Приземляется только передний трак, и ты соскальзываешь — олли чуть выше и ставь оба трака одновременно.',
      },
      {
        en: 'Leaning away from the ledge out of fear — keep your shoulders stacked over the edge; you fall off toward the side you lean.',
        ru: 'Отклоняешься от леджа из страха — держи плечи над краем: падаешь туда, куда наклоняешься.',
      },
      {
        en: 'The grind dies halfway — wax the edge and bring more speed than feels comfy.',
        ru: 'Грайнд глохнет на середине — натри край воском и заезжай быстрее, чем кажется комфортным.',
      },
      {
        en: 'Approaching too close and too parallel — start a bit wider with a slight angle so you have room to pop.',
        ru: 'Подъезжаешь слишком близко и параллельно — начинай чуть дальше и под небольшим углом, чтобы было место для щелчка.',
      },
    ],
    obstacleTips: {
      ledge: {
        en: 'Start on a waxed curb or low box. Come in at a shallow angle, about a foot from the edge, and pop onto it, not over it.',
        ru: 'Начни с натёртого бордюра или низкого бокса. Заезжай под небольшим углом, сантиметрах в 30 от края, и щёлкай на край, а не через него.',
      },
      manualpad: {
        en: 'The edge of a manual pad is low and forgiving — a great first spot. Wax the corner and keep speed moderate, pads are short.',
        ru: 'Край мануал-пада низкий и прощает ошибки — отличное место для первого грайнда. Натри угол воском и не разгоняйся сильно: пад короткий.',
      },
      flatbar: {
        en: 'Pick a low bar and approach almost parallel. Ollie just above it and land both trucks centered on top — a round bar punishes leaning, so stay stacked over it.',
        ru: 'Выбери низкий флэтбар и заезжай почти параллельно. Олли чуть выше трубы и ставь оба трака ровно сверху — круглая труба не прощает наклонов, держись прямо над ней.',
      },
      quarter: {
        en: 'On coping: carve up at an angle, lift the front truck over the lip and lock both trucks. To come back in, lift the nose a bit and turn your shoulders down into the ramp. Helmet and pads on.',
        ru: 'На копинге: заезжай вверх под углом, перекинь передний трак через край и защёлкни оба трака. Чтобы вернуться, чуть приподними нос и разверни плечи вниз в рампу. Шлем и защита обязательно.',
      },
      bowl: {
        en: 'Same as on a quarter, but the coping curves. Start on a straight section and let the carve carry you along — don\'t fight it by leaning out.',
        ru: 'Как на квотере, но копинг изгибается. Начни с прямого участка и дай карву нести тебя вдоль — не борись с ним, отклоняясь наружу.',
      },
      pyramid: {
        en: 'Funbox ledges are often short or run down the slope. Start on a flat section at mellow speed, and ride the bank out after you hop off.',
        ru: 'Леджи на фанбоксе часто короткие или идут вниз по склону. Начни с ровного участка на спокойной скорости и после грайнда выкатывайся по склону.',
      },
      rail: {
        en: 'A down handrail is a big step from a flatbar: you need real speed and full commitment. Only once flatbar 50-50s are automatic — look at the bottom, stay centered, ride it out.',
        ru: 'Перила вниз — большой шаг после флэтбара: нужны скорость и полная решимость. Только когда 50-50 на флэтбаре на автомате — смотри вниз на выезд, держи вес по центру и выкатывай.',
      },
    },
    sideNotes: {
      fs: {
        en: 'Frontside: you approach facing the obstacle — it\'s on your toe side, and you see the edge the whole way.',
        ru: 'Фронтсайд: подъезжаешь лицом к препятствию — оно со стороны носков, и край видно всё время.',
      },
      bs: {
        en: 'Backside: you approach with your back to the obstacle — it\'s on your heel side, and you spot it over your shoulder.',
        ru: 'Бэксайд: подъезжаешь спиной к препятствию — оно со стороны пяток, и ты высматриваешь его через плечо.',
      },
    },
  },
  {
    id: '5-0',
    name: '5-0',
    category: 'grind',
    difficulty: 4,
    risk: 2,
    prereqs: ['50-50', 'manual'],
    sides: true,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['ledge', 'manualpad', 'flatbar', 'quarter', 'bowl', 'rail'],
    summary: {
      en: 'Grinding on the back truck only with the nose up — a manual on the edge.',
      ru: '5-0 (файв-оу): грайнд только на заднем траке с поднятым носом — мануал на краю.',
    },
    steps: [
      {
        en: 'Dial your manual on flat first: hold it a few meters with your weight over the back truck and the tail off the ground.',
        ru: 'Сначала доведи мануал на флэте: держи его несколько метров, вес над задним траком, тейл не касается земли.',
      },
      {
        en: 'Standing still on a waxed curb, put the back truck on the edge and find the balance point with the nose up.',
        ru: 'Стоя на натёртом бордюре, поставь задний трак на край и найди точку баланса с поднятым носом.',
      },
      {
        en: 'Do a 50-50, then shift your weight back and lift the nose for a moment — a 50-50 that turns into a 5-0.',
        ru: 'Сделай 50-50 и по ходу перенеси вес назад, приподняв нос, — 50-50, который переходит в 5-0.',
      },
      {
        en: 'Now ollie straight into it: land with the back truck on the edge and the front truck hovering just above. Keep them short.',
        ru: 'Теперь олли сразу в 5-0: приземляйся задним траком на край, передний висит чуть над ним. Пока коротко.',
      },
      {
        en: 'Add speed and length, then exit off the end — set the nose down and ride away, or pop a small ollie out.',
        ru: 'Добавь скорости и длины, выходи с торца — опусти нос и укатывай или выщелкни небольшое олли.',
      },
    ],
    mistakes: [
      {
        en: 'The tail drags on the ledge — your weight is too far back; keep it right over the back truck, like in a manual.',
        ru: 'Тейл чиркает по леджу — вес слишком сзади; держи его прямо над задним траком, как в мануале.',
      },
      {
        en: 'The front truck slaps down and it turns into a 50-50 — commit more weight back on landing and keep the front foot light.',
        ru: 'Передний трак падает, и выходит 50-50 — сильнее садись назад при приземлении, передняя нога лёгкая.',
      },
      {
        en: 'The board slides off sideways — approach more parallel and lock the back truck right on the corner.',
        ru: 'Доска соскальзывает вбок — заезжай параллельнее и ставь задний трак точно на угол.',
      },
    ],
    obstacleTips: {
      ledge: {
        en: 'Learn on a waxed low ledge with a smooth, sharp edge. Approach almost parallel and a little faster than for a 50-50.',
        ru: 'Учи на низком натёртом ледже с ровным острым краем. Заезжай почти параллельно и чуть быстрее, чем на 50-50.',
      },
      manualpad: {
        en: 'Lock the back truck on the pad\'s edge — a low pad means you can bail by just stepping off.',
        ru: 'Ставь задний трак на край мануал-пада — он низкий, и если что, просто сходишь с доски.',
      },
      flatbar: {
        en: 'Harder than a ledge: the back truck has to sit dead center and you balance both ways. Low bar, good speed.',
        ru: 'Сложнее, чем на ледже: задний трак должен стоять точно по центру трубы, и баланс держишь в обе стороны. Низкий флэтбар, хорошая скорость.',
      },
      quarter: {
        en: 'On coping: ride up at an angle and lock the back truck on the coping with the nose up. Start with a 5-0 stall, then let it grind. Helmet and pads.',
        ru: 'На копинге: заезжай под углом и ставь задний трак на копинг с поднятым носом. Начни со стола в 5-0, потом пусть грайндит. Шлем и защита.',
      },
      bowl: {
        en: 'Pick a straight, smooth piece of coping. The carve keeps you on — trust it and keep your weight over the back truck.',
        ru: 'Выбери прямой гладкий участок копинга. Карв держит тебя на нём — доверься и держи вес над задним траком.',
      },
      rail: {
        en: 'Down a handrail the board wants to tip nose-first, so you need extra weight on the back truck and lots of speed. A big step from a flatbar — get it solid there first.',
        ru: 'На перилах вниз доску тянет носом вперёд, поэтому нужно больше веса на задний трак и много скорости. Большой шаг после флэтбара — сначала доведи там.',
      },
    },
    sideNotes: {
      fs: {
        en: 'Frontside: approach facing the obstacle — it\'s on your toe side.',
        ru: 'Фронтсайд: подъезжаешь лицом к препятствию — оно со стороны носков.',
      },
      bs: {
        en: 'Backside: approach with your back to the obstacle — it\'s on your heel side.',
        ru: 'Бэксайд: подъезжаешь спиной к препятствию — оно со стороны пяток.',
      },
    },
  },
  {
    id: 'nosegrind',
    name: 'Nosegrind',
    category: 'grind',
    difficulty: 5,
    risk: 2,
    prereqs: ['50-50', 'nose-manual'],
    sides: true,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['ledge', 'manualpad', 'flatbar', 'quarter', 'rail'],
    summary: {
      en: 'Grinding on the front truck only with the tail up — a nose manual on the edge.',
      ru: 'Ноузграйнд: грайнд только на переднем траке с поднятым тейлом — ноуз-мануал на краю.',
    },
    steps: [
      {
        en: 'Get your nose manual steady on flat: weight over the front truck, nose off the ground.',
        ru: 'Доведи ноуз-мануал на флэте: вес над передним траком, нос не касается земли.',
      },
      {
        en: 'Standing still on a waxed curb, put the front truck on the edge and find the balance with the tail up.',
        ru: 'Стоя на натёртом бордюре, поставь передний трак на край и найди баланс с поднятым тейлом.',
      },
      {
        en: 'Pop a smaller, flatter ollie and aim the front truck at the edge while the back truck stays up. Short ones first.',
        ru: 'Щёлкни олли пониже и поровнее и целься передним траком в край, задний держи наверху. Сначала коротко.',
      },
      {
        en: 'Lean over your front foot and look at the end of the ledge. Add speed to make it longer.',
        ru: 'Нагнись над передней ногой и смотри на конец леджа. Добавляй скорость, чтобы ехать дольше.',
      },
      {
        en: 'Exit off the end: level the board as the front truck leaves the edge, or pop out with a little nollie.',
        ru: 'Выход с торца: выровняй доску, когда передний трак сходит с края, или выщелкни небольшое нолли.',
      },
    ],
    mistakes: [
      {
        en: 'The nose catches the ledge and you stop dead — you\'re too far forward; land on the truck, not the nose.',
        ru: 'Нос цепляется за ледж, и ты встаёшь как вкопанный — слишком много веса вперёд; приземляйся на трак, а не на нос.',
      },
      {
        en: 'The back truck drops and it turns into a 50-50 — lift the back foot more and keep your shoulders over the front truck.',
        ru: 'Задний трак падает, и выходит 50-50 — сильнее поднимай заднюю ногу и держи плечи над передним траком.',
      },
      {
        en: 'Sitting back out of fear of going over the front — commit forward; leaning back is what kills it. Start slow on a low curb.',
        ru: 'Отклоняешься назад из страха перелететь вперёд — переноси вес вперёд решительно: именно отклонение назад всё ломает. Начни медленно на низком бордюре.',
      },
    ],
    obstacleTips: {
      ledge: {
        en: 'Waxed low ledge, approach almost parallel. Pop smaller than for a 50-50 — you\'re aiming one truck, not jumping the whole board on.',
        ru: 'Низкий натёртый ледж, заезд почти параллельно. Щёлкай меньше, чем на 50-50: целишься одним траком, а не запрыгиваешь всей доской.',
      },
      manualpad: {
        en: 'A manual pad edge is perfect: low, short, easy to step off. If you have nose manuals on top of it, its edge is the next step.',
        ru: 'Край мануал-пада — идеальное место: низко, коротко, легко сойти. Если ноуз-мануалы по паду уже есть, его край — следующий шаг.',
      },
      flatbar: {
        en: 'Center the front truck on the bar and keep your shoulders square to it. Low bar, good speed.',
        ru: 'Ставь передний трак точно по центру трубы и держи плечи ровно вдоль неё. Низкий флэтбар, хорошая скорость.',
      },
      quarter: {
        en: 'On coping: ride up at a shallow angle, set the front truck on the coping, stay over it, then turn your shoulders back into the ramp. Helmet and pads.',
        ru: 'На копинге: заезжай под небольшим углом, ставь передний трак на копинг, держи вес над ним, потом разворачивай плечи обратно в рампу. Шлем и защита.',
      },
      rail: {
        en: 'A down handrail is a big step from a flatbar: you have to commit your weight forward down the slope at speed. Only once flatbar nosegrinds are automatic.',
        ru: 'Перила вниз — большой шаг после флэтбара: нужно на скорости уверенно переносить вес вперёд по склону. Только когда ноузграйнды на флэтбаре на автомате.',
      },
    },
    sideNotes: {
      fs: {
        en: 'Frontside: approach facing the obstacle — it\'s on your toe side.',
        ru: 'Фронтсайд: подъезжаешь лицом к препятствию — оно со стороны носков.',
      },
      bs: {
        en: 'Backside: approach with your back to the obstacle — it\'s on your heel side.',
        ru: 'Бэксайд: подъезжаешь спиной к препятствию — оно со стороны пяток.',
      },
    },
  },
  {
    id: 'crooked-grind',
    name: 'Crooked grind',
    category: 'grind',
    difficulty: 6,
    risk: 2,
    prereqs: ['nosegrind'],
    sides: true,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['ledge', 'flatbar', 'rail'],
    summary: {
      en: 'A nosegrind with the board angled across the edge: the front truck grinds while the side of the nose rubs on top.',
      ru: 'Крукед: ноузграйнд с доской под углом к краю — передний трак грайндит, а бок носа трётся сверху.',
    },
    steps: [
      {
        en: 'Get nosegrinds solid first — a crook is a nosegrind with a twist.',
        ru: 'Сначала доведи ноузграйнд — крукед это ноузграйнд с доворотом.',
      },
      {
        en: 'Standing still on a waxed ledge, set the crook position: front truck on the edge, nose turned slightly across the top, weight over the front foot.',
        ru: 'Стоя на натёртом ледже, поставь доску в позицию крукеда: передний трак на краю, нос чуть развёрнут поперёк верха, вес на передней ноге.',
      },
      {
        en: 'Ride in and ollie into a nosegrind, but turn your shoulders a little toward the ledge so the nose swings over the top. Short ones.',
        ru: 'Заезжай и делай ноузграйнд, но чуть разверни плечи к леджу, чтобы нос заехал на верх. Пока коротко.',
      },
      {
        en: 'Keep nearly all your weight on the front foot so the nose stays pinned. Look down the ledge, not at your feet.',
        ru: 'Почти весь вес на передней ноге, чтобы нос был прижат. Смотри вдоль леджа, а не под ноги.',
      },
      {
        en: 'At the end, pop off the nose and straighten the board in the air to land rolling. Then add speed and length.',
        ru: 'В конце выщелкни с носа и выпрями доску в воздухе, чтобы приземлиться на ходу. Потом добавляй скорость и длину.',
      },
    ],
    mistakes: [
      {
        en: 'The board turns too far and you end up in a noseslide — turn your shoulders less; the angle is small.',
        ru: 'Доску разворачивает слишком сильно, и выходит ноузслайд — меньше доворачивай плечи: угол небольшой.',
      },
      {
        en: 'Weight drifts back and the tail drops — keep the front knee bent over the truck and look ahead down the ledge.',
        ru: 'Вес уходит назад, и тейл падает — держи переднее колено согнутым над траком и смотри вперёд вдоль леджа.',
      },
      {
        en: 'Locked in but can\'t get out — pop the nose as the front truck reaches the end and straighten your shoulders.',
        ru: 'Крукед встаёт, но выйти не получается — щёлкни носом, когда передний трак доходит до конца, и выпрями плечи.',
      },
    ],
    obstacleTips: {
      ledge: {
        en: 'Start on a waxed low ledge with a crisp edge. Approach almost parallel with decent speed — crooks need momentum to slide the nose.',
        ru: 'Начни с низкого натёртого леджа с чётким краем. Заезжай почти параллельно на приличной скорости — крукеду нужен разгон, чтобы нос скользил.',
      },
      flatbar: {
        en: 'On a bar the nose hooks over the top instead of resting on a flat surface — it locks well once you\'re on, but center the front truck carefully. Low bar first.',
        ru: 'На флэтбаре нос цепляется за трубу сверху, а не лежит на плоскости — встаёт хорошо, но передний трак нужно ставить точно по центру. Сначала низкая труба.',
      },
      rail: {
        en: 'Crooks lock in nicely on handrails, but the speed and height make bailing serious. A big step from a flatbar — pads and full commitment.',
        ru: 'На перилах крукед встаёт плотно, но скорость и высота делают падения серьёзными. Большой шаг после флэтбара — защита и полная решимость.',
      },
    },
    sideNotes: {
      fs: {
        en: 'Frontside: approach facing the obstacle (toe side). The nose swings over the top in front of you.',
        ru: 'Фронтсайд: подъезжаешь лицом к препятствию (со стороны носков). Нос заходит на верх перед тобой.',
      },
      bs: {
        en: 'Backside: approach with your back to the obstacle (heel side). The common ledge version — lean over the front truck and look down the ledge.',
        ru: 'Бэксайд: подъезжаешь спиной к препятствию (со стороны пяток). Самый частый вариант на леджах — нагнись над передним траком и смотри вдоль леджа.',
      },
    },
  },
  {
    id: 'smith-grind',
    name: 'Smith grind',
    category: 'grind',
    difficulty: 6,
    risk: 2,
    prereqs: ['5-0'],
    sides: true,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['ledge', 'flatbar', 'quarter', 'rail'],
    summary: {
      en: 'The back truck grinds the edge while the front truck dips below it on the outside.',
      ru: 'Смит: задний трак грайндит по краю, а передний опущен ниже края с внешней стороны.',
    },
    steps: [
      {
        en: 'Get 5-0s solid — a smith starts the same way, on the back truck.',
        ru: 'Доведи 5-0 — смит начинается так же, на заднем траке.',
      },
      {
        en: 'Standing still on a waxed knee-high ledge, set the position: back truck on the edge, nose tipped down and slightly away, front truck below the top.',
        ru: 'Стоя на натёртом ледже высотой примерно по колено, поставь позицию: задний трак на краю, нос опущен вниз и чуть наружу, передний трак ниже верха.',
      },
      {
        en: 'Ollie as for a 5-0, then press the front foot down and out so the nose dips below the edge. Short ones.',
        ru: 'Олли как на 5-0, затем дави передней ногой вниз и наружу, чтобы нос ушёл под край. Пока коротко.',
      },
      {
        en: 'Keep most of your weight over the back truck and your shoulders lined up with the ledge — the front foot only steers the dip.',
        ru: 'Основной вес над задним траком, плечи вдоль леджа — передняя нога только направляет нос вниз.',
      },
      {
        en: 'Exit at the end: pop off the back truck, lift the front foot and level the board so you land on all four wheels.',
        ru: 'Выход в конце: щёлкни с заднего трака, подними переднюю ногу и выровняй доску, чтобы встать на все четыре колеса.',
      },
    ],
    mistakes: [
      {
        en: 'The front truck catches the side of the ledge — dip the nose slightly away from the ledge, not straight down against it.',
        ru: 'Передний трак цепляется за бок леджа — опускай нос чуть от леджа, а не прямо вниз вдоль стенки.',
      },
      {
        en: 'All your weight on the front foot and you slide off — most of it stays over the back truck.',
        ru: 'Весь вес на передней ноге, и ты съезжаешь — основной вес остаётся над задним траком.',
      },
      {
        en: 'Hanging up on the exit — pop at the end and lift the front foot so the board levels out before you land.',
        ru: 'Цепляешься на выходе — щёлкни в конце и подними переднюю ногу, чтобы доска выровнялась до приземления.',
      },
    ],
    obstacleTips: {
      ledge: {
        en: 'A waxed ledge around knee height works best — on a tiny curb the nose has no room to dip. Approach almost parallel with good speed.',
        ru: 'Лучше всего натёртый ледж примерно по колено — на низком бордюре носу некуда опускаться. Заезжай почти параллельно на хорошей скорости.',
      },
      flatbar: {
        en: 'On a bar the nose dips beside it. Center the back truck on top and keep the front truck clear of the bar.',
        ru: 'На флэтбаре нос уходит вниз сбоку от трубы. Задний трак точно по центру сверху, передний не должен задевать трубу.',
      },
      quarter: {
        en: 'On coping: ride up at a shallow angle, lock the back truck on the coping and let the nose dip toward the ramp, then turn back in. Helmet and pads.',
        ru: 'На копинге: заезжай под небольшим углом, ставь задний трак на копинг и опускай нос в сторону рампы, потом разворачивайся обратно. Шлем и защита.',
      },
      rail: {
        en: 'Smiths down a handrail are a serious step from a flatbar: speed, a steep angle and a hard landing. Only once flatbar smiths feel automatic.',
        ru: 'Смит на перилах вниз — серьёзный шаг после флэтбара: скорость, крутой угол и жёсткое приземление. Только когда смиты на флэтбаре на автомате.',
      },
    },
    sideNotes: {
      fs: {
        en: 'Frontside: approach facing the obstacle (toe side). The nose dips down on your heel side, so you press with your front heel.',
        ru: 'Фронтсайд: подъезжаешь лицом к препятствию (со стороны носков). Нос уходит вниз со стороны пяток — давишь передней пяткой.',
      },
      bs: {
        en: 'Backside: approach with your back to the obstacle (heel side). The nose dips on your toe side, so you press with your front toes.',
        ru: 'Бэксайд: подъезжаешь спиной к препятствию (со стороны пяток). Нос уходит вниз со стороны носков — давишь носком передней ноги.',
      },
    },
  },
  {
    id: 'feeble-grind',
    name: 'Feeble grind',
    category: 'grind',
    difficulty: 6,
    risk: 3,
    prereqs: ['50-50', '5-0'],
    sides: true,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['flatbar', 'ledge', 'quarter', 'rail'],
    summary: {
      en: 'The back truck grinds on top while the front truck hangs over the far side, board angled across the obstacle.',
      ru: 'Фибл: задний трак грайндит сверху, а передний свешивается на дальнюю сторону — доска стоит наискосок через препятствие.',
    },
    steps: [
      {
        en: 'Have 50-50s and 5-0s solid on a flatbar, and wear pads — a feeble that hangs up throws you over the bar.',
        ru: 'Доведи 50-50 и 5-0 на флэтбаре и надень защиту — если фибл зацепится, тебя перебросит через трубу.',
      },
      {
        en: 'Standing still on a low waxed flatbar, set the position: back truck on top, front truck over the far side, board angled down across the bar.',
        ru: 'Стоя на низком натёртом флэтбаре, поставь позицию: задний трак сверху, передний — за трубой с дальней стороны, доска наклонена поперёк трубы.',
      },
      {
        en: 'Approach at a slight angle, ollie a bit higher than the bar and land the back truck on it while the front truck goes over.',
        ru: 'Заезжай под небольшим углом, олли чуть выше трубы и ставь на неё задний трак, а передний переносишь на другую сторону.',
      },
      {
        en: 'Keep your weight mostly over the back truck and your shoulders in line with the bar. Short ones first.',
        ru: 'Вес в основном над задним траком, плечи вдоль трубы. Сначала коротко.',
      },
      {
        en: 'At the end, level the board out and ride away, or pop off the back truck. Then add speed and length.',
        ru: 'В конце выровняй доску и укатывай или выщелкни с заднего трака. Потом добавляй скорость и длину.',
      },
    ],
    mistakes: [
      {
        en: 'The front truck catches and you go over the bar — ollie higher so it clears, and keep your weight back.',
        ru: 'Передний трак цепляется, и тебя бросает через трубу — олли выше, чтобы он прошёл, и держи вес сзади.',
      },
      {
        en: 'Too much weight on the front foot pulls you down the far side — stay over the back truck like in a 5-0.',
        ru: 'Много веса на передней ноге тянет тебя на дальнюю сторону — держись над задним траком, как в 5-0.',
      },
      {
        en: 'A steep run-up angle — come in almost parallel; the board angle comes from the ollie, not the approach.',
        ru: 'Слишком крутой угол заезда — заезжай почти параллельно: угол доски появляется в олли, а не на подъезде.',
      },
    ],
    obstacleTips: {
      flatbar: {
        en: 'Start on a low, waxed flatbar — a round bar lets the front truck hang over naturally. Moderate speed, slight angle.',
        ru: 'Начни с низкого натёртого флэтбара — по круглой трубе передний трак сам свешивается. Средняя скорость, небольшой угол.',
      },
      ledge: {
        en: 'On a ledge the front truck rides over the top surface instead of hanging down. Wax well and keep the board angle small.',
        ru: 'На ледже передний трак проходит над верхом, а не свешивается вниз. Хорошо натри воском и держи угол доски небольшим.',
      },
      quarter: {
        en: 'On coping: go up, lock the back truck on the coping with the front truck over the deck, then pull back in. Learn it as a stall before you grind it. Helmet and pads.',
        ru: 'На копинге: заезжай, ставь задний трак на копинг, передний — над площадкой, потом возвращайся в рампу. Сначала учи как стол, потом как грайнд. Шлем и защита.',
      },
      rail: {
        en: 'Feebles are a classic handrail trick, but a down rail is a huge step from a flatbar: speed, height, and a hangup means a big slam. Pads, and only once flatbar feebles are automatic.',
        ru: 'Фибл — классика на перилах, но перила вниз — огромный шаг после флэтбара: скорость, высота, и зацеп означает жёсткое падение. Защита, и только когда фиблы на флэтбаре на автомате.',
      },
    },
    sideNotes: {
      fs: {
        en: 'Frontside: approach facing the bar (toe side); the front truck goes over to the far side in front of you. The more common handrail version.',
        ru: 'Фронтсайд: подъезжаешь лицом к трубе (со стороны носков), передний трак уходит на дальнюю сторону перед тобой. Самый частый вариант на перилах.',
      },
      bs: {
        en: 'Backside: approach with your back to the bar (heel side); you spot it over your shoulder and the front truck hangs over the far side behind you.',
        ru: 'Бэксайд: подъезжаешь спиной к трубе (со стороны пяток), высматриваешь её через плечо, а передний трак свешивается на дальнюю сторону у тебя за спиной.',
      },
    },
  },

  // ─────────────────────────── Slides ───────────────────────────
  {
    id: 'boardslide',
    name: 'Boardslide',
    category: 'slide',
    difficulty: 4,
    risk: 2,
    prereqs: ['ollie'],
    sides: true,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['flatbar', 'ledge', 'pyramid', 'rail'],
    summary: {
      en: 'Sliding on the middle of the board across the obstacle, board perpendicular, obstacle between your feet.',
      ru: 'Бордслайд: скольжение серединой доски поперёк препятствия — доска перпендикулярна ему, препятствие между ногами.',
    },
    steps: [
      {
        en: 'Standing still, set the board across a low waxed flatbar with the bar right between your feet. Feel the balance and keep your weight centered.',
        ru: 'Стоя на месте, положи доску поперёк низкого натёртого флэтбара, труба ровно между ногами. Почувствуй баланс, вес по центру.',
      },
      {
        en: 'On flat, practice popping and swinging the board 90° in the air, then swinging it back straight before you land.',
        ru: 'На флэте потренируй: щёлкни, разверни доску в воздухе на 90° и верни прямо до приземления.',
      },
      {
        en: 'Roll along the bar at walking speed, ollie and swing the nose over so the bar ends up between your trucks. Just land on it and step off.',
        ru: 'Подъезжай вдоль трубы на скорости шага, олли и перекинь нос через трубу, чтобы она оказалась между траками. Просто встань на неё и сойди.',
      },
      {
        en: 'Stay centered with knees bent, look at the end of the bar and let it slide. Add speed bit by bit.',
        ru: 'Вес по центру, колени согнуты, смотри на конец трубы и дай доске скользить. Скорость добавляй понемногу.',
      },
      {
        en: 'Once the board clears the end, turn your shoulders back straight and land rolling forward.',
        ru: 'Когда доска сходит с конца трубы, разверни плечи обратно прямо и приземляйся на ходу вперёд.',
      },
    ],
    mistakes: [
      {
        en: 'Leaning back so the board shoots out from under you — keep your weight stacked right over the bar.',
        ru: 'Отклоняешься назад, и доска выстреливает из-под ног — держи вес прямо над трубой.',
      },
      {
        en: 'Not turning enough and a truck lands on the bar — swing the full 90° so the bar sits between your trucks.',
        ru: 'Недоворачиваешь, и трак встаёт на трубу — разворачивай на полные 90°, чтобы труба была между траками.',
      },
      {
        en: 'Turning out before the end so a truck hangs up — slide until the board clears the end, then turn.',
        ru: 'Разворачиваешься до конца трубы, и трак цепляется — скользи, пока доска не сойдёт с конца, потом разворачивайся.',
      },
    ],
    obstacleTips: {
      flatbar: {
        en: 'The classic place to learn: a low flatbar. Approach almost parallel, about a foot away, and ollie just high enough to clear it.',
        ru: 'Классическое место, чтобы научиться, — низкий флэтбар. Заезжай почти параллельно, сантиметрах в 30, и олли ровно настолько, чтобы перескочить трубу.',
      },
      ledge: {
        en: 'On a ledge the middle of the board slides on the edge while the front truck hangs over the top. Wax it well and pop high enough to clear the corner.',
        ru: 'На ледже середина доски скользит по краю, а передний трак висит над верхом. Хорошо натри воском и щёлкай достаточно высоко, чтобы пройти угол.',
      },
      pyramid: {
        en: 'Funbox rails are often short or run down the slope. Start on a flat section at mellow speed, and ride the bank out after.',
        ru: 'Трубы на фанбоксе часто короткие или идут вниз по склону. Начни с ровного участка на спокойной скорости и после слайда выкатывайся по склону.',
      },
      rail: {
        en: 'A down handrail is a big step from a flatbar: real speed, full commitment, and your weight leaning with the slope, not back. Only once flatbar boardslides are boring.',
        ru: 'Перила вниз — большой шаг после флэтбара: нужна скорость, полная решимость и вес по склону, а не назад. Только когда бордслайды на флэтбаре уже скучны.',
      },
    },
    sideNotes: {
      bs: {
        en: 'Backside: approach with the bar behind you, on your heel side, and swing the nose over it — you slide facing forward, looking down the bar. The one most people learn first.',
        ru: 'Бэксайд: подъезжаешь, когда труба за спиной, со стороны пяток, и перекидываешь нос через неё — скользишь лицом вперёд, видишь всю трубу. С него обычно и начинают.',
      },
      fs: {
        en: 'Frontside: approach facing the bar, on your toe side, and swing the nose over — you slide with your back to the direction of travel, so it\'s blind and harder. Heads-up: older skaters may know these two names swapped; the name used to follow which way you faced, now it follows the side you approach from.',
        ru: 'Фронтсайд: подъезжаешь лицом к трубе, со стороны носков, и перекидываешь нос — скользишь спиной вперёд, вслепую, поэтому сложнее. Важно: в старой школе эти названия были наоборот — раньше называли по тому, куда смотришь, а сейчас по стороне заезда.',
      },
    },
  },
  {
    id: 'noseslide',
    name: 'Noseslide',
    category: 'slide',
    difficulty: 4,
    risk: 2,
    prereqs: ['ollie'],
    sides: true,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['ledge', 'manualpad', 'flatbar', 'quarter'],
    summary: {
      en: 'Sliding on the underside of the nose, board perpendicular to the edge, the rest of it hanging off your side.',
      ru: 'Ноузслайд: скольжение нижней стороной носа по краю, доска перпендикулярна ему, остальная часть свисает с твоей стороны.',
    },
    steps: [
      {
        en: 'Standing still on a waxed curb, put the nose on top of the edge with the board sticking out across it. Feel your weight over the front foot.',
        ru: 'Стоя на натёртом бордюре, положи нос на край, доска торчит поперёк. Почувствуй вес на передней ноге.',
      },
      {
        en: 'On flat, practice ollie 90s in the direction you\'ll turn for the slide, and back to straight before landing.',
        ru: 'На флэте потренируй олли с разворотом на 90° в ту сторону, куда будешь поворачивать в слайде, и обратно прямо до приземления.',
      },
      {
        en: 'Roll slowly alongside a low ledge, ollie and turn 90° to set the nose on top. Just tap it and come back off.',
        ru: 'Медленно подъезжай вдоль низкого леджа, олли и разворот на 90°, чтобы положить нос наверх. Просто коснись и сходи обратно.',
      },
      {
        en: 'Lock it in: weight over your front foot, back foot light, shoulders turned with the board. Let it slide a bit.',
        ru: 'Встань плотно: вес на передней ноге, задняя лёгкая, плечи развёрнуты вместе с доской. Дай немного проскользить.',
      },
      {
        en: 'Turn back straight at the end or when you slow down, push the nose off and ride away forward. Then add speed and length.',
        ru: 'В конце или когда замедляешься — разворачивайся обратно прямо, столкни нос с края и укатывай вперёд. Потом добавляй скорость и длину.',
      },
    ],
    mistakes: [
      {
        en: 'The front truck smacks the side of the ledge — ollie higher so the truck clears the top.',
        ru: 'Передний трак бьётся в стенку леджа — олли выше, чтобы трак прошёл над верхом.',
      },
      {
        en: 'Weight on the back foot so the nose slips off — lean over the front foot; the nose has to carry you.',
        ru: 'Вес на задней ноге, и нос соскальзывает — нагнись над передней ногой: нос должен держать тебя.',
      },
      {
        en: 'Over-rotating past 90° — stop the turn with your head and shoulders, not your feet.',
        ru: 'Перекручиваешь больше 90° — останавливай разворот головой и плечами, а не ногами.',
      },
    ],
    obstacleTips: {
      ledge: {
        en: 'Waxed low ledge with a smooth edge. Approach almost parallel and fairly close, ollie up and lay the nose on top.',
        ru: 'Низкий натёртый ледж с гладким краем. Заезжай почти параллельно и довольно близко, олли и клади нос наверх.',
      },
      manualpad: {
        en: 'Manual pad edges are perfect — low, with a wide flat top for the nose. Slow approach, short slides.',
        ru: 'Край мануал-пада — идеален: низко и широкий плоский верх для носа. Медленный заезд, короткие слайды.',
      },
      flatbar: {
        en: 'On a bar the nose sits on a round surface — less to hold on to, so center it and keep your weight right over it. Low bar first.',
        ru: 'На флэтбаре нос лежит на круглой трубе — держаться не за что, поэтому ставь точно по центру и вес прямо над ней. Сначала низкая труба.',
      },
      quarter: {
        en: 'On coping: ride up at an angle, swing the nose onto the coping and slide, then turn back into the ramp. Helmet and pads.',
        ru: 'На копинге: заезжай под углом, закинь нос на копинг и скользи, потом разворачивайся обратно в рампу. Шлем и защита.',
      },
    },
    sideNotes: {
      bs: {
        en: 'Backside: approach facing the ledge (toe side) and turn backside — your back turns toward where you\'re going. Usually learned first, since you see the ledge the whole approach.',
        ru: 'Бэксайд: подъезжаешь лицом к леджу (со стороны носков) и разворачиваешься бэксайдом — спиной по ходу движения. Обычно учат первым: ледж видно весь заезд.',
      },
      fs: {
        en: 'Frontside: approach with your back to the ledge (heel side) and turn frontside, so you slide facing forward. Yes, the approach is the opposite of the name — nose and tail slides are named by which way you turn.',
        ru: 'Фронтсайд: подъезжаешь спиной к леджу (со стороны пяток) и разворачиваешься фронтсайдом — скользишь лицом вперёд. Да, сторона заезда противоположна названию: ноуз- и тейлслайды называют по направлению разворота.',
      },
    },
  },
  {
    id: 'tailslide',
    name: 'Tailslide',
    category: 'slide',
    difficulty: 5,
    risk: 2,
    prereqs: ['ollie'],
    sides: true,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['ledge', 'manualpad', 'flatbar', 'quarter'],
    summary: {
      en: 'Sliding on the underside of the tail, board perpendicular to the edge, the nose hanging off your side.',
      ru: 'Тейлслайд: скольжение нижней стороной тейла по краю, доска перпендикулярна ему, нос свисает с твоей стороны.',
    },
    steps: [
      {
        en: 'Standing still on a waxed curb, put the tail on top of the edge with the board sticking out across it. Weight over your back foot.',
        ru: 'Стоя на натёртом бордюре, положи тейл на край, доска торчит поперёк. Вес на задней ноге.',
      },
      {
        en: 'On flat, practice ollie 90s turning the tail toward where the ledge would be, then back straight before landing.',
        ru: 'На флэте потренируй олли на 90° тейлом в сторону, где был бы ледж, и обратно прямо до приземления.',
      },
      {
        en: 'Roll slowly alongside a low ledge or manual pad, ollie and turn 90° to set the tail on top. Tap it and come off.',
        ru: 'Медленно подъезжай вдоль низкого леджа или мануал-пада, олли и разворот на 90°, чтобы положить тейл наверх. Коснись и сходи.',
      },
      {
        en: 'Lock it: weight over the back foot, shoulders turned with the board, eyes along the ledge. Let it slide.',
        ru: 'Встань плотно: вес на задней ноге, плечи развёрнуты вместе с доской, взгляд вдоль леджа. Дай доске скользить.',
      },
      {
        en: 'At the end, turn back straight, push the tail off and ride away forward. Then add speed and length.',
        ru: 'В конце разворачивайся обратно прямо, столкни тейл с края и укатывай вперёд. Потом добавляй скорость и длину.',
      },
    ],
    mistakes: [
      {
        en: 'The back truck hits the side of the ledge — ollie higher so it clears the top.',
        ru: 'Задний трак бьётся в стенку леджа — олли выше, чтобы он прошёл над верхом.',
      },
      {
        en: 'Weight too far forward so the tail slips off — sit over your back foot.',
        ru: 'Вес слишком впереди, и тейл соскальзывает — садись на заднюю ногу.',
      },
      {
        en: 'Weight hanging behind the tail and you fall off the back — keep your shoulders over the board, not past the tail.',
        ru: 'Вес вывешен за тейл, и ты падаешь назад — держи плечи над доской, а не за тейлом.',
      },
      {
        en: 'Stopping dead halfway — bring more speed; a tailslide eats momentum faster than a grind.',
        ru: 'Встаёшь на середине — заезжай быстрее: тейлслайд гасит скорость сильнее, чем грайнд.',
      },
    ],
    obstacleTips: {
      ledge: {
        en: 'Waxed low ledge. Approach almost parallel and fairly close, ollie up and turn the tail onto the top.',
        ru: 'Низкий натёртый ледж. Заезжай почти параллельно и довольно близко, олли и заводи тейл наверх.',
      },
      manualpad: {
        en: 'Manual pad edges are great for tailslides: low, flat on top, easy to bail. Slow approach.',
        ru: 'Край мануал-пада отлично подходит для тейлслайда: низко, плоский верх, легко сойти. Медленный заезд.',
      },
      flatbar: {
        en: 'On a bar the tail rests on a round surface — center it and keep your weight right over it. Low bar first.',
        ru: 'На флэтбаре тейл лежит на круглой трубе — ставь точно по центру и держи вес прямо над ней. Сначала низкая труба.',
      },
      quarter: {
        en: 'On coping: ride up at an angle, swing the tail onto the coping and slide, then turn back into the ramp. Helmet and pads.',
        ru: 'На копинге: заезжай под углом, закинь тейл на копинг и скользи, потом разворачивайся обратно в рампу. Шлем и защита.',
      },
    },
    sideNotes: {
      fs: {
        en: 'Frontside: approach facing the ledge (toe side) and turn frontside — you slide facing forward and can see the end of the ledge.',
        ru: 'Фронтсайд: подъезжаешь лицом к леджу (со стороны носков) и разворачиваешься фронтсайдом — скользишь лицом вперёд и видишь конец леджа.',
      },
      bs: {
        en: 'Backside: approach with your back to the ledge (heel side) and turn backside — you slide with your back to the direction of travel, so it feels blind at first.',
        ru: 'Бэксайд: подъезжаешь спиной к леджу (со стороны пяток) и разворачиваешься бэксайдом — скользишь спиной вперёд, поначалу как вслепую.',
      },
    },
  },
  {
    id: 'lipslide',
    name: 'Lipslide',
    category: 'slide',
    difficulty: 5,
    risk: 2,
    prereqs: ['boardslide'],
    sides: true,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['flatbar', 'ledge', 'quarter', 'rail'],
    summary: {
      en: 'Like a boardslide, but you swing the tail over the obstacle instead of the nose.',
      ru: 'Липслайд: как бордслайд, только через препятствие перекидываешь тейл, а не нос.',
    },
    steps: [
      {
        en: 'Get boardslides on a flatbar dialed — the slide feels the same, only the way on is different.',
        ru: 'Доведи бордслайд на флэтбаре — сам слайд ощущается так же, отличается только заход.',
      },
      {
        en: 'On flat, practice ollies swinging the tail 90° and back. The tail has to go up and over, so pop higher than for a boardslide.',
        ru: 'На флэте потренируй олли с выносом тейла на 90° и обратно. Тейлу нужно пройти вверх и через трубу, так что щёлкай выше, чем на бордслайд.',
      },
      {
        en: 'Next to a low waxed flatbar, roll slowly, pop and swing the tail over so the bar ends up between your trucks. Just land and step off.',
        ru: 'У низкого натёртого флэтбара медленно подъезжай, щёлкни и перекинь тейл через трубу, чтобы она оказалась между траками. Просто встань и сойди.',
      },
      {
        en: 'Keep your weight centered over the bar, knees bent, eyes on the end. Add speed.',
        ru: 'Вес по центру над трубой, колени согнуты, взгляд на конец. Добавляй скорость.',
      },
      {
        en: 'Once the board clears the end, turn your shoulders back and land rolling forward.',
        ru: 'Когда доска сходит с конца, разверни плечи обратно и приземляйся на ходу вперёд.',
      },
    ],
    mistakes: [
      {
        en: 'The tail clips the bar on the way over — pop higher and pull your back knee up.',
        ru: 'Тейл задевает трубу при перекидывании — щёлкай выше и подтягивай заднее колено.',
      },
      {
        en: 'Not swinging far enough so the back truck lands on the bar — turn the full 90°, led by your hips.',
        ru: 'Недоворачиваешь, и задний трак встаёт на трубу — разворачивай на полные 90°, ведя бёдрами.',
      },
      {
        en: 'Leaning back so the board shoots out — keep your weight stacked over the bar.',
        ru: 'Отклоняешься назад, и доска выстреливает — держи вес прямо над трубой.',
      },
    ],
    obstacleTips: {
      flatbar: {
        en: 'Learn on a low flatbar, where you can see the tail clear it. Slower than a boardslide, with a higher pop.',
        ru: 'Учи на низком флэтбаре — видно, как тейл проходит над трубой. Медленнее, чем бордслайд, и щелчок выше.',
      },
      ledge: {
        en: 'On a ledge the tail goes up over the edge onto the top. Wax it and pop high — the back truck has to clear the corner.',
        ru: 'На ледже тейл уходит через край на верх. Натри воском и щёлкай высоко — задний трак должен пройти угол.',
      },
      quarter: {
        en: 'On coping: ride up at a shallow angle, lift the tail over onto the deck and slide on the middle of the board, then bring it back into the ramp. Helmet and pads.',
        ru: 'На копинге: заезжай под небольшим углом, перекинь тейл на площадку и скользи серединой доски, потом возвращай её в рампу. Шлем и защита.',
      },
      rail: {
        en: 'Lipslides are a classic down-rail trick, but a handrail is a big step from a flatbar: lots of speed, full commitment, weight leaning with the slope. Only once flatbar lipslides are easy.',
        ru: 'Липслайд — классика на перилах, но перила вниз — большой шаг после флэтбара: много скорости, полная решимость, вес по склону. Только когда липслайды на флэтбаре даются легко.',
      },
    },
    sideNotes: {
      fs: {
        en: 'Frontside: approach facing the bar (toe side) and swing the tail over — you slide facing forward, in the same body position as a BS boardslide.',
        ru: 'Фронтсайд: подъезжаешь лицом к трубе (со стороны носков) и перекидываешь тейл — скользишь лицом вперёд, в той же позе, что и в BS бордслайде.',
      },
      bs: {
        en: 'Backside: approach with your back to the bar (heel side) and swing the tail over — you slide with your back to the direction of travel, like a FS boardslide. Blind and harder to spot.',
        ru: 'Бэксайд: подъезжаешь спиной к трубе (со стороны пяток) и перекидываешь тейл — скользишь спиной вперёд, как в FS бордслайде. Вслепую, трубу видно хуже.',
      },
    },
  },
  {
    id: 'bluntslide',
    name: 'Bluntslide',
    category: 'slide',
    difficulty: 7,
    risk: 3,
    prereqs: ['tailslide'],
    sides: true,
    stances: ['regular', 'fakie'],
    obstacles: ['ledge', 'quarter'],
    summary: {
      en: 'A tailslide taken further: the back truck goes up over the edge, the tail presses on top and the board points up and back out.',
      ru: 'Блантслайд: продолжение тейлслайда — задний трак уходит за край наверх, тейл прижат сверху, а доска торчит вверх и наружу.',
    },
    steps: [
      {
        en: 'Get tailslides solid and wear pads — a bluntslide that comes up short hangs up and pitches you forward.',
        ru: 'Доведи тейлслайд и надень защиту — недотянутый блантслайд цепляется и бросает тебя вперёд.',
      },
      {
        en: 'Standing still on a low waxed ledge, set the position: back wheels up on top, tail pressed down, nose up in the air over the side you came from.',
        ru: 'Стоя на низком натёртом ледже, поставь позицию: задние колёса наверху, тейл прижат, нос задран вверх над стороной, откуда заезжаешь.',
      },
      {
        en: 'Do tailslides with a higher pop and a bit more turn until the back wheels start bumping the top — that\'s the blunt trying to happen.',
        ru: 'Делай тейлслайды с более высоким щелчком и чуть бóльшим разворотом, пока задние колёса не начнут задевать верх, — это блант уже пытается получиться.',
      },
      {
        en: 'Commit: pop higher than a tailslide, push the back truck up and over the edge and press the tail down. Lean over the board, not back.',
        ru: 'Решайся: щёлкай выше, чем на тейлслайд, закидывай задний трак за край и прижимай тейл. Наклон над доской, а не назад.',
      },
      {
        en: 'Exit by popping off the tail and turning back straight. Short ones first, then let it slide longer.',
        ru: 'Выход — щелчок с тейла и разворот обратно прямо. Сначала коротко, потом дольше.',
      },
    ],
    mistakes: [
      {
        en: 'Coming up short, the back truck hits the edge and you get thrown — pop higher and lift your back knee; half-commitment is the dangerous one.',
        ru: 'Недотягиваешь, задний трак бьётся о край, и тебя бросает — щёлкай выше и подтягивай заднее колено: опаснее всего сделать наполовину.',
      },
      {
        en: 'Leaning back off the ledge — keep your chest over the board and your weight on the tail.',
        ru: 'Отклоняешься назад от леджа — держи грудь над доской, а вес на тейле.',
      },
      {
        en: 'Stalling and falling back off — bluntslides need more speed than tailslides.',
        ru: 'Встаёшь и сваливаешься назад — блантслайду нужно больше скорости, чем тейлслайду.',
      },
    ],
    obstacleTips: {
      ledge: {
        en: 'Start on a waxed, low ledge with a smooth top — knee height or lower. Approach almost parallel with good speed; a taller ledge makes the pop much harder.',
        ru: 'Начни с низкого натёртого леджа с гладким верхом — по колено или ниже. Заезжай почти параллельно на хорошей скорости: на высоком ледже щёлкнуть гораздо труднее.',
      },
      quarter: {
        en: 'On coping it\'s usually a blunt stall: ride up, hook the back wheels onto the deck, stall and push back in. Low mini ramp, helmet and pads, and commit — hesitating hangs you up.',
        ru: 'На копинге это обычно блант-стол: заезжай, закидывай задние колёса на площадку, стой и толкайся обратно. Низкая мини-рампа, шлем и защита, и решительно — сомнения приводят к зацепу.',
      },
    },
    sideNotes: {
      fs: {
        en: 'Frontside: approach facing the ledge (toe side) and turn frontside like a FS tailslide — you slide facing forward.',
        ru: 'Фронтсайд: подъезжаешь лицом к леджу (со стороны носков) и разворачиваешься фронтсайдом, как в FS тейлслайде, — скользишь лицом вперёд.',
      },
      bs: {
        en: 'Backside: approach with your back to the ledge (heel side) and turn backside like a BS tailslide — your back faces the way you\'re going, so you look over your shoulder.',
        ru: 'Бэксайд: подъезжаешь спиной к леджу (со стороны пяток) и разворачиваешься бэксайдом, как в BS тейлслайде, — едешь спиной вперёд и смотришь через плечо.',
      },
    },
  },

  // ───────────────────────── Transition ─────────────────────────
  {
    id: 'kickturn',
    name: 'Kickturn',
    category: 'transition',
    difficulty: 1,
    risk: 1,
    prereqs: [],
    sides: true,
    stances: ['regular', 'fakie'],
    obstacles: ['flat', 'quarter', 'bank', 'bowl'],
    summary: {
      en: 'Lift the front wheels and pivot on the back wheels to change direction — the base move of ramp skating.',
      ru: 'Киктёрн: приподнять передние колёса и развернуться на задних — базовое движение для рампы.',
    },
    steps: [
      {
        en: 'Standing still on flat, press the tail lightly so the front wheels lift a few centimeters, and pivot a little toward your toes, then your heels.',
        ru: 'Стоя на месте на флэте, слегка надави на тейл, чтобы передние колёса поднялись на пару сантиметров, и доверни немного в сторону носков, потом пяток.',
      },
      {
        en: 'Rolling slowly on flat, use small kickturns to steer — lift, pivot, set down. Link them toe side and heel side.',
        ru: 'Медленно катясь по флэту, рули маленькими киктёрнами: подними, доверни, опусти. Связывай их в обе стороны — на носки и на пятки.',
      },
      {
        en: 'Move to a mellow bank or the low part of a quarter: ride up a little, kickturn, roll back down forward.',
        ru: 'Перейди на пологий бэнк или нижнюю часть квотера: заезжай немного вверх, киктёрн, скатывайся обратно вперёд.',
      },
      {
        en: 'Go higher up the wall and turn further, up to a full 180. Head and shoulders lead, the board follows.',
        ru: 'Заезжай выше по стенке и разворачивайся сильнее, до полных 180°. Голова и плечи ведут, доска идёт следом.',
      },
      {
        en: 'Turn near the top of a quarter or around a bowl, both sides, in a smooth rhythm.',
        ru: 'Разворачивайся у самого верха квотера или по стенкам боула, в обе стороны, в ровном ритме.',
      },
    ],
    mistakes: [
      {
        en: 'Leaning back on the tail so the board shoots out — keep your weight over the back truck, not behind it.',
        ru: 'Отклоняешься назад на тейл, и доска выстреливает — вес над задним траком, а не за ним.',
      },
      {
        en: 'Turning with your feet only — turn your head and shoulders first and the board follows.',
        ru: 'Поворачиваешь только ногами — сначала голова и плечи, доска пойдёт за ними.',
      },
      {
        en: 'Waiting at the top until you roll back fakie — start the turn just before you stop moving up.',
        ru: 'Зависаешь наверху и откатываешься фейки — начинай поворот чуть раньше, чем остановишься.',
      },
    ],
    obstacleTips: {
      flat: {
        en: 'Smooth flat ground is enough. Tiny lifts — the front wheels only need to clear the ground by a few centimeters. On flat, just think toe-side and heel-side turns.',
        ru: 'Хватит ровного флэта. Маленький подъём — передним колёсам достаточно оторваться на пару сантиметров. На флэте думай просто о поворотах на носки и на пятки.',
      },
      quarter: {
        en: 'Start low on the transition and work up. Look where you want to come back down before you turn. Helmet and pads — ramp habits start here.',
        ru: 'Начни внизу радиуса и постепенно поднимайся. Перед поворотом посмотри, куда будешь съезжать. Шлем и защита — привычки на рампе закладываются здесь.',
      },
      bank: {
        en: 'A bank is the gentlest wall: ride up at an angle, kickturn and come back down. A good bridge between flat and a quarter.',
        ru: 'Бэнк — самая пологая стенка: заезжай под углом, киктёрн и обратно вниз. Хороший мостик между флэтом и квотером.',
      },
      bowl: {
        en: 'In a bowl, kickturns link around the walls. Start in the shallow end and use small turns before going high.',
        ru: 'В боуле киктёрны связываются по стенкам. Начни с мелкой части и делай маленькие развороты, прежде чем лезть выше.',
      },
    },
    sideNotes: {
      fs: {
        en: 'Frontside: turn toward your toes — you face the wall as you go up and around.',
        ru: 'Фронтсайд: разворот в сторону носков — на подъёме и в развороте ты смотришь на стенку.',
      },
      bs: {
        en: 'Backside: turn toward your heels — your back is to the wall and you look over your shoulder.',
        ru: 'Бэксайд: разворот в сторону пяток — спиной к стенке, смотришь через плечо.',
      },
    },
  },
  {
    id: 'pump',
    name: 'Pumping',
    category: 'transition',
    difficulty: 2,
    risk: 1,
    prereqs: ['kickturn'],
    sides: false,
    stances: ['regular', 'fakie'],
    obstacles: ['quarter', 'bowl'],
    summary: {
      en: 'Gaining speed on transition without pushing, by pressing into the curve with your legs.',
      ru: 'Пампинг (качка): набор скорости на радиусе без толчков — давишь ногами в изгиб.',
    },
    steps: [
      {
        en: 'On a mini ramp, ride back and forth with kickturns on each wall and no pushing. Notice where you lose speed.',
        ru: 'На мини-рампе катайся туда-обратно с киктёрнами на каждой стенке, без толчков. Заметь, где теряешь скорость.',
      },
      {
        en: 'Feel the push: as you roll down from the top, press your legs into the board through the curve, like pushing the ramp away.',
        ru: 'Почувствуй толчок: скатываясь сверху, дави ногами в доску на изгибе, будто отталкиваешь рампу от себя.',
      },
      {
        en: 'Add the other half: stay tall across the flat, then bend your knees as you get near the top of the next wall, where you slow down.',
        ru: 'Добавь вторую половину: по флэту едешь выпрямившись, а ближе к верху следующей стенки, где замедляешься, сгибай колени.',
      },
      {
        en: 'Link it: crouch near the top, push through the curve, on every wall. Try to gain a little height each time without a single push.',
        ru: 'Свяжи: присядь у верха — дави на изгибе, на каждой стенке. Старайся каждый раз подниматься чуть выше без единого толчка.',
      },
      {
        en: 'Pump up to the coping and hold that speed for a whole run. In a bowl, pump through the corners too.',
        ru: 'Накачайся до копинга и держи скорость весь заезд. В боуле качайся и на поворотах.',
      },
    ],
    mistakes: [
      {
        en: 'Bobbing your upper body and head — the push comes from your legs and hips; keep your shoulders calm.',
        ru: 'Качаешь корпусом и головой — толчок идёт из ног и бёдер, плечи спокойны.',
      },
      {
        en: 'Timing backwards: crouching in the curve and standing up at the top — push where the ramp curves, crouch where you slow down.',
        ru: 'Тайминг наоборот: приседаешь на изгибе и выпрямляешься наверху — дави там, где рампа изгибается, приседай там, где замедляешься.',
      },
      {
        en: 'Leaning back on the way down — stay over the board, square to the ramp surface. Leaning back is how you slam.',
        ru: 'Отклоняешься назад на спуске — держись над доской, перпендикулярно поверхности рампы. Отклон назад — главный путь к падению.',
      },
    ],
    obstacleTips: {
      quarter: {
        en: 'Best on a mini ramp with two walls facing each other. Start low and work up — and wear a helmet and pads even just pumping.',
        ru: 'Лучше всего на мини-рампе с двумя стенками друг напротив друга. Начни низко и поднимайся постепенно — шлем и защита даже для пампинга.',
      },
      bowl: {
        en: 'In a bowl you pump through the corners too: push down as you carve through the curved section, leaning on your toes or heels for the turn.',
        ru: 'В боуле качаешься и на поворотах: дави вниз, когда карвишь по изогнутому участку, загружая носки или пятки для поворота.',
      },
    },
  },
  {
    id: 'drop-in',
    name: 'Drop in',
    category: 'transition',
    difficulty: 2,
    risk: 2,
    prereqs: ['kickturn'],
    sides: false,
    stances: ['regular'],
    obstacles: ['quarter', 'bowl'],
    summary: {
      en: 'Starting a run from the top of a ramp: tail on the coping, then lean in and ride down.',
      ru: 'Дроп-ин: заезд с копинга — тейл на копинге, наклоняешься вперёд и съезжаешь вниз.',
    },
    steps: [
      {
        en: 'Gear up: helmet, knee pads, wrist guards. On flat, stand on the tail with the nose up, then stomp the front foot down over the front bolts and roll off — that\'s the drop-in motion.',
        ru: 'Экипировка: шлем, наколенники, защита запястий. На флэте встань на тейл с поднятым носом, затем резко опусти переднюю ногу на передние болты и покатись — это и есть движение дроп-ина.',
      },
      {
        en: 'On the lowest ramp you can find, set the tail on the coping with the back wheels hooked over it, back foot on the tail, nose sticking out over the ramp.',
        ru: 'На самой низкой рампе, какую найдёшь, поставь тейл на копинг, задние колёса зацеплены за него со стороны площадки, задняя нога на тейле, нос торчит над рампой.',
      },
      {
        en: 'Put your front foot on the front bolts and lean forward — chest over the front truck, as if you were falling down the ramp. Commit all at once.',
        ru: 'Поставь переднюю ногу на передние болты и наклонись вперёд — грудь над передним траком, будто падаешь в рампу. Решайся одним движением.',
      },
      {
        en: 'Keep your weight forward and knees bent as the front wheels touch, ride down and across the flat.',
        ru: 'Когда передние колёса коснутся рампы, держи вес впереди и колени согнутыми, съезжай и выкатывайся по флэту.',
      },
      {
        en: 'Once it feels automatic, try slightly taller ramps and drop into a bowl.',
        ru: 'Когда станет на автомате, пробуй рампы чуть выше и дроп-ин в боул.',
      },
    ],
    mistakes: [
      {
        en: 'Leaning back so the board shoots out and you land on your back — lean forward more than feels right; the ramp catches you.',
        ru: 'Отклоняешься назад, доска выстреливает, и ты падаешь на спину — наклоняйся вперёд сильнее, чем кажется правильным: рампа тебя подхватит.',
      },
      {
        en: 'Stepping the front foot down halfway and hesitating — stomp it down in one move.',
        ru: 'Опускаешь переднюю ногу наполовину и зависаешь — ставь её одним решительным движением.',
      },
      {
        en: 'Back wheels not hooked behind the coping, so the board slips early — set them on the deck side before you stand on it.',
        ru: 'Задние колёса не зацеплены за копинг, и доска уезжает раньше времени — ставь их со стороны площадки, прежде чем вставать.',
      },
    ],
    obstacleTips: {
      quarter: {
        en: 'Start on a low mini ramp or small quarter, around waist height. Look at the flat bottom, not down at the drop, and commit.',
        ru: 'Начни с низкой мини-рампы или маленького квотера, примерно по пояс. Смотри на флэт внизу, а не под ноги, и решайся.',
      },
      bowl: {
        en: 'Drop into the shallow end first. Bowl walls can be steeper and the coping chunkier, so set the tail firmly and pick your line before you go.',
        ru: 'Сначала дроп-ин в мелкой части. Стенки боула бывают круче, а копинг массивнее, так что ставь тейл плотно и выбери линию заранее.',
      },
    },
  },
  {
    id: 'rock-to-fakie',
    name: 'Rock to fakie',
    category: 'transition',
    difficulty: 3,
    risk: 2,
    prereqs: ['drop-in'],
    sides: false,
    stances: ['regular'],
    obstacles: ['quarter', 'bowl'],
    summary: {
      en: 'Ride up, put the front truck over the coping so the middle of the board rocks on it, then come back down fakie.',
      ru: 'Рок-ту-фейки: заезжаешь, перекидываешь передний трак через копинг, качаешься серединой доски на нём и съезжаешь обратно фейки.',
    },
    steps: [
      {
        en: 'Get comfortable riding up near the coping and rolling back down fakie.',
        ru: 'Привыкни заезжать почти до копинга и скатываться обратно фейки.',
      },
      {
        en: 'Standing on the deck, set the position: middle of the board on the coping, front wheels on the deck, back wheels over the ramp. Practice lifting the nose to clear the coping.',
        ru: 'Стоя на площадке, поставь позицию: середина доски на копинге, передние колёса на площадке, задние над рампой. Потренируй подъём носа, чтобы перескочить копинг.',
      },
      {
        en: 'Ride straight up with enough speed to reach the coping, lift your front wheels just over it and set the board down with the coping under its middle.',
        ru: 'Заезжай прямо вверх с такой скоростью, чтобы доехать до копинга, приподними передние колёса над ним и опусти доску так, чтобы копинг был под серединой.',
      },
      {
        en: 'Rock back: lift the nose so the front wheels clear the coping and ride down fakie with your weight centered.',
        ru: 'Качнись обратно: подними нос, чтобы передние колёса прошли копинг, и съезжай фейки, вес по центру.',
      },
      {
        en: 'Make it one smooth motion — up, set down, lift, back in. Then try it in a bowl.',
        ru: 'Сделай одним плавным движением — заезд, рок, подъём носа, обратно. Потом попробуй в боуле.',
      },
    ],
    mistakes: [
      {
        en: 'The front wheels catch the coping on the way back — lift the nose clearly before you come back in.',
        ru: 'Передние колёса цепляются за копинг на выходе — чётко поднимай нос, прежде чем возвращаться.',
      },
      {
        en: 'Not enough speed, the board stops short of the coping — pump a bit more on the way up.',
        ru: 'Не хватает скорости, и доска не доезжает до копинга — подкачайся сильнее на подъезде.',
      },
      {
        en: 'Leaning back on the way down fakie — stay centered over the board; leaning back slides it out.',
        ru: 'Отклоняешься назад на спуске фейки — держись по центру доски: отклон назад выбивает её из-под ног.',
      },
    ],
    obstacleTips: {
      quarter: {
        en: 'A mini ramp with smooth, round coping is best. Ride straight up the wall, not at an angle. Helmet and pads.',
        ru: 'Лучше всего мини-рампа с гладким круглым копингом. Заезжай прямо по стенке, а не под углом. Шлем и защита.',
      },
      bowl: {
        en: 'Pick a straight wall section with smooth coping — in the corners the board tends to slide sideways.',
        ru: 'Выбери прямой участок стенки с гладким копингом — в углах доску тянет вбок.',
      },
    },
  },
  {
    id: 'axle-stall',
    name: 'Axle stall',
    category: 'transition',
    difficulty: 3,
    risk: 2,
    prereqs: ['drop-in'],
    sides: true,
    stances: ['regular', 'fakie'],
    obstacles: ['quarter', 'bowl'],
    summary: {
      en: 'Stalling on both trucks on the coping, then turning back into the ramp.',
      ru: 'Аксель-стол: стоишь обоими траками на копинге, потом разворачиваешься обратно в рампу.',
    },
    steps: [
      {
        en: 'Have high kickturns on both sides and solid drop-ins — you come back in from an axle stall a lot like a drop-in.',
        ru: 'Нужны высокие киктёрны в обе стороны и уверенный дроп-ин — из аксель-стола возвращаешься почти как в дроп-ине.',
      },
      {
        en: 'Standing on the deck, set both trucks on the coping and practice coming back in: lift the nose, turn it toward the ramp and lean in.',
        ru: 'Стоя на площадке, поставь оба трака на копинг и потренируй возврат: подними нос, разверни его в рампу и наклонись вперёд.',
      },
      {
        en: 'Ride up at a slight angle and kickturn right at the top so both trucks land on the coping. Stall for a moment.',
        ru: 'Заезжай под небольшим углом и делай киктёрн у самого верха, чтобы оба трака встали на копинг. Задержись на мгновение.',
      },
      {
        en: 'Come back in: lift the front truck, turn your shoulders down the ramp and lean forward as you drop in.',
        ru: 'Возвращайся: подними передний трак, разверни плечи вниз в рампу и наклонись вперёд, как в дроп-ине.',
      },
      {
        en: 'Make it fluent at speed, then stall longer and learn the other side.',
        ru: 'Сделай это плавно на скорости, потом стой дольше и учи другую сторону.',
      },
    ],
    mistakes: [
      {
        en: 'Only the back truck reaches the coping — ride up with more speed and turn a little later.',
        ru: 'На копинг встаёт только задний трак — заезжай быстрее и поворачивай чуть позже.',
      },
      {
        en: 'Leaning back on the way in — lean forward over the front truck like a drop-in.',
        ru: 'Отклоняешься назад при возврате — наклонись вперёд над передним траком, как в дроп-ине.',
      },
      {
        en: 'Turning before you reach the coping — wait until both trucks are at the lip, then turn.',
        ru: 'Поворачиваешь, не доехав до копинга, — дождись, пока оба трака окажутся у края, и только тогда поворачивай.',
      },
    ],
    obstacleTips: {
      quarter: {
        en: 'A mini ramp with steel coping is ideal. Approach at a shallow angle so you\'re moving along the coping a little — both trucks lock easier.',
        ru: 'Идеальна мини-рампа с металлическим копингом. Заезжай под небольшим углом, чтобы немного двигаться вдоль копинга, — так оба трака встают легче.',
      },
      bowl: {
        en: 'Start on a straight wall, not a corner. Pool coping grips more than steel, so be decisive coming back in.',
        ru: 'Начни на прямой стенке, а не в углу. Бетонный пул-копинг держит сильнее металлического, так что возвращайся решительно.',
      },
    },
    sideNotes: {
      fs: {
        en: 'Frontside: turn toward your toes, facing the coping — you see it the whole time.',
        ru: 'Фронтсайд: разворот в сторону носков, лицом к копингу — видишь его всё время.',
      },
      bs: {
        en: 'Backside: turn toward your heels, back to the coping — you look over your shoulder, and you stall facing down into the ramp.',
        ru: 'Бэксайд: разворот в сторону пяток, спиной к копингу — смотришь через плечо и стоишь лицом в рампу.',
      },
    },
  },
  {
    id: 'tail-stall',
    name: 'Tail stall',
    category: 'transition',
    difficulty: 3,
    risk: 2,
    prereqs: ['drop-in'],
    sides: false,
    stances: ['regular'],
    obstacles: ['quarter', 'bowl'],
    summary: {
      en: 'Ride up fakie, set the tail on the coping, stall, and drop back in forward.',
      ru: 'Тейл-стол: заезжаешь фейки, ставишь тейл на копинг, стоишь и заезжаешь обратно вперёд, как в дроп-ине.',
    },
    steps: [
      {
        en: 'Have drop-ins solid — a tail stall ends with one.',
        ru: 'Доведи дроп-ин — тейл-стол им и заканчивается.',
      },
      {
        en: 'Ride up the wall fakie and roll back down a few times, without trying anything, until you can reach just under the coping.',
        ru: 'Несколько раз заедь вверх фейки и скатись обратно, ничего не пытаясь, пока не научишься доезжать почти до копинга.',
      },
      {
        en: 'Ride up fakie with a bit more speed, let the back wheels go over the coping and press the tail down onto it. You\'re now in drop-in position.',
        ru: 'Заезжай фейки чуть быстрее, дай задним колёсам перейти через копинг и прижми тейл к нему. Теперь ты в позиции для дроп-ина.',
      },
      {
        en: 'Stall for a moment, then lean forward and drop back in exactly like a drop-in.',
        ru: 'Задержись на мгновение, потом наклонись вперёд и заезжай обратно — ровно как в дроп-ине.',
      },
      {
        en: 'Make it one smooth motion, then do it higher and in a bowl.',
        ru: 'Сделай одним плавным движением, потом выше и в боуле.',
      },
    ],
    mistakes: [
      {
        en: 'Not enough speed, the tail misses the coping — pump a little more on the way up.',
        ru: 'Не хватает скорости, и тейл не достаёт до копинга — подкачайся сильнее на подъезде.',
      },
      {
        en: 'The back wheels don\'t make it over and the tail slips off — ride up a touch faster and press the tail down firmly.',
        ru: 'Задние колёса не перешли через копинг, и тейл соскальзывает — заезжай чуть быстрее и плотно прижимай тейл.',
      },
      {
        en: 'Leaning back on the way in, same as a bad drop-in — lean forward over the front truck.',
        ru: 'Отклоняешься назад при возврате, как в неудачном дроп-ине, — наклонись вперёд над передним траком.',
      },
    ],
    obstacleTips: {
      quarter: {
        en: 'A mini ramp with smooth coping; ride straight up fakie, not at an angle. Helmet and pads — a missed tail stall means sliding down on your knee pads.',
        ru: 'Мини-рампа с гладким копингом; заезжай фейки прямо, а не под углом. Шлем и защита — при промахе съедешь вниз на наколенниках.',
      },
      bowl: {
        en: 'Pick a straight wall. Pool coping sticks out more, so the tail hooks easier, but drop back in decisively.',
        ru: 'Выбери прямую стенку. Пул-копинг выступает сильнее — тейл цепляется легче, но заезжай обратно решительно.',
      },
    },
  },
  {
    id: 'nose-stall',
    name: 'Nose stall',
    category: 'transition',
    difficulty: 4,
    risk: 2,
    prereqs: ['tail-stall'],
    sides: false,
    stances: ['regular'],
    obstacles: ['quarter', 'bowl'],
    summary: {
      en: 'Ride up forward, set the nose on the coping with the front wheels over it, stall, and come back down fakie.',
      ru: 'Ноуз-стол: заезжаешь вперёд, ставишь нос на копинг, передние колёса за ним, стоишь и съезжаешь обратно фейки.',
    },
    steps: [
      {
        en: 'Have tail stalls and fakie riding on transition comfortable.',
        ru: 'Нужны уверенный тейл-стол и езда фейки по радиусу.',
      },
      {
        en: 'Standing on the deck, practice the position: front truck over the coping, nose pressed on it, back truck lifted. Feel your weight over the front foot.',
        ru: 'Стоя на площадке, потренируй позицию: передний трак за копингом, нос прижат к нему, задний трак поднят. Почувствуй вес на передней ноге.',
      },
      {
        en: 'Ride straight up with enough speed, lift the front wheels over the coping and press the nose onto it while lifting the back truck.',
        ru: 'Заезжай прямо вверх с достаточной скоростью, перекинь передние колёса через копинг и прижми нос, поднимая задний трак.',
      },
      {
        en: 'Stall, then shift your weight back and push off the nose to roll back in fakie. Shoulders stay over the board.',
        ru: 'Постой, потом перенеси вес назад и оттолкнись носом, чтобы скатиться обратно фейки. Плечи остаются над доской.',
      },
      {
        en: 'Make it smooth and a bit higher, then try it in a bowl.',
        ru: 'Сделай плавно и чуть выше, потом попробуй в боуле.',
      },
    ],
    mistakes: [
      {
        en: 'The front wheels catch the coping on the way back — pull the nose up and back clearly before you roll in.',
        ru: 'Передние колёса цепляются за копинг на выходе — чётко подними и отведи нос назад, прежде чем скатываться.',
      },
      {
        en: 'Too much weight forward and you tip onto the deck — stay right over the nose, not past it.',
        ru: 'Много веса вперёд, и ты вываливаешься на площадку — держись ровно над носом, не дальше.',
      },
      {
        en: 'Leaning back on the way down fakie — stay over the board; leaning back slides it out.',
        ru: 'Отклоняешься назад на спуске фейки — держись над доской: отклон назад выбивает её.',
      },
    ],
    obstacleTips: {
      quarter: {
        en: 'A mini ramp with smooth coping; ride straight up. Wear pads — overshoot and you step onto the deck, undershoot and you slide down on your knees.',
        ru: 'Мини-рампа с гладким копингом, заезд прямо вверх. Защита обязательна: при перелёте сходишь на площадку, при недолёте съезжаешь на коленях.',
      },
      bowl: {
        en: 'Straight wall, smooth coping. Coming back fakie in a bowl, glance over your shoulder to pick the line.',
        ru: 'Прямая стенка, гладкий копинг. Возвращаясь фейки в боуле, глянь через плечо, чтобы выбрать линию.',
      },
    },
  },
  {
    id: 'rock-n-roll',
    name: 'Rock\'n\'roll',
    category: 'transition',
    difficulty: 4,
    risk: 2,
    prereqs: ['rock-to-fakie'],
    sides: false,
    stances: ['regular'],
    obstacles: ['quarter', 'bowl'],
    summary: {
      en: 'A rock that you turn out of: rock on the coping, then kickturn 180 back in riding forward.',
      ru: 'Рок-н-ролл: рок на копинге, из которого выходишь киктёрном на 180° и съезжаешь вперёд.',
    },
    steps: [
      {
        en: 'Have rock to fakies and high kickturns solid.',
        ru: 'Нужны уверенный рок-ту-фейки и высокие киктёрны.',
      },
      {
        en: 'Standing on the deck, set the rock position and practice the exit: lift the front wheels, turn your shoulders and pivot on the back wheels toward the ramp.',
        ru: 'Стоя на площадке, поставь позицию рока и потренируй выход: подними передние колёса, разверни плечи и повернись на задних колёсах в сторону рампы.',
      },
      {
        en: 'Ride up, rock, and turn out only partway at first — come down at an angle.',
        ru: 'Заезжай, делай рок и сначала поворачивай не до конца — съезжай под углом.',
      },
      {
        en: 'Go for the full 180: lift the nose off the coping, pivot on the back truck and lean forward into the ramp.',
        ru: 'Иди на полные 180°: подними нос с копинга, развернись на заднем траке и наклонись вперёд в рампу.',
      },
      {
        en: 'Make it one flow: rock, lift, turn, roll away forward.',
        ru: 'Сделай одним потоком: рок, подъём, разворот, укатываешь вперёд.',
      },
    ],
    mistakes: [
      {
        en: 'Not rocking far enough so the front wheels sit on the coping — push the front truck fully over onto the deck.',
        ru: 'Недоводишь рок, и передние колёса стоят на копинге — перекидывай передний трак полностью на площадку.',
      },
      {
        en: 'The front wheels catch the coping as you turn — lift the nose clearly before you pivot.',
        ru: 'Передние колёса цепляются за копинг при повороте — чётко подними нос, прежде чем разворачиваться.',
      },
      {
        en: 'Leaning back during the turn — lean forward into the ramp; your weight leads the board down.',
        ru: 'Отклоняешься назад в развороте — наклонись вперёд в рампу: вес ведёт доску вниз.',
      },
    ],
    obstacleTips: {
      quarter: {
        en: 'A mini ramp with smooth coping; ride straight up. Helmet and pads — a hung-up rock\'n\'roll usually ends in a knee slide.',
        ru: 'Мини-рампа с гладким копингом, заезд прямо. Шлем и защита — зацепившийся рок-н-ролл обычно заканчивается съездом на коленях.',
      },
      bowl: {
        en: 'Start on a straight section. Once it\'s solid, use the curve of the bowl wall to flow out of the turn.',
        ru: 'Начни на прямом участке. Когда получится уверенно, используй изгиб стенки боула, чтобы плавно выходить из разворота.',
      },
    },
  },
  {
    id: 'disaster',
    name: 'Disaster',
    category: 'transition',
    difficulty: 5,
    risk: 2,
    prereqs: ['rock-to-fakie', 'ollie-180'],
    sides: true,
    stances: ['regular'],
    obstacles: ['quarter', 'bowl'],
    summary: {
      en: 'A 180 at the top of the wall that lands with the middle of the board on the coping, then you rock back in forward.',
      ru: 'Дизастер: разворот на 180° наверху стенки с приземлением серединой доски на копинг, потом качаешься обратно и съезжаешь вперёд.',
    },
    steps: [
      {
        en: 'Have rock to fakies and flat ollie 180s solid. Helmet and pads on.',
        ru: 'Нужны уверенные рок-ту-фейки и олли на 180° на флэте. Шлем и защита.',
      },
      {
        en: 'Standing on the deck, set the disaster position: middle of the board on the coping, back wheels on the deck, nose pointing into the ramp. Practice rolling in from it like a drop-in.',
        ru: 'Стоя на площадке, поставь позицию дизастера: середина доски на копинге, задние колёса на площадке, нос смотрит в рампу. Потренируй заезд из неё, как дроп-ин.',
      },
      {
        en: 'On the ramp, do big 180 kickturns right at the top to get the rotation timing on the wall.',
        ru: 'На рампе делай большие киктёрны на 180° у самого верха, чтобы поймать тайминг разворота на стенке.',
      },
      {
        en: 'Ride up at a slight angle, pop a small 180 at the lip and set the board down across the coping, back truck on the deck.',
        ru: 'Заезжай под небольшим углом, щёлкни небольшой разворот на 180° у края и опусти доску поперёк копинга, задний трак на площадке.',
      },
      {
        en: 'Push the front truck down into the ramp and ride in forward, weight over the front truck.',
        ru: 'Продави передний трак вниз в рампу и заезжай вперёд, вес над передним траком.',
      },
      {
        en: 'Make it fluent — pop, turn, land, roll in — then learn the other side.',
        ru: 'Сделай слитно — щелчок, разворот, приземление, заезд — потом учи другую сторону.',
      },
    ],
    mistakes: [
      {
        en: 'Under-rotating so the back truck lands on the coping — turn the full 180 and look at the deck while you turn.',
        ru: 'Недокрут, и задний трак встаёт на копинг — доворачивай полные 180° и смотри на площадку во время разворота.',
      },
      {
        en: 'Too little height, the back wheels hit the coping — pop at the lip and lift your knees.',
        ru: 'Мало высоты, задние колёса бьются о копинг — щёлкай у самого края и подтягивай колени.',
      },
      {
        en: 'Leaning back as you rock in — lean forward over the front truck like a drop-in.',
        ru: 'Отклоняешься назад при заезде — наклонись вперёд над передним траком, как в дроп-ине.',
      },
    ],
    obstacleTips: {
      quarter: {
        en: 'A mini ramp with smooth coping and a flat deck. Approach at a slight angle. Helmet and pads — an under-rotated disaster hangs up and you go down with the board.',
        ru: 'Мини-рампа с гладким копингом и ровной площадкой. Заезд под небольшим углом. Шлем и защита — при недокруте доска цепляется, и ты падаешь вместе с ней.',
      },
      bowl: {
        en: 'Pick a straight wall. Pool coping and uneven decks make the landing less predictable — get it on a mini first.',
        ru: 'Выбери прямую стенку. Пул-копинг и неровная площадка делают приземление менее предсказуемым — сначала доведи на мини-рампе.',
      },
    },
    sideNotes: {
      fs: {
        en: 'Frontside: rotate toward your toes, facing the wall as you turn — you keep the coping in sight the whole way.',
        ru: 'Фронтсайд: разворот в сторону носков, лицом к стенке — копинг всё время перед глазами.',
      },
      bs: {
        en: 'Backside: rotate toward your heels, back to the wall — you look over your shoulder to spot the coping.',
        ru: 'Бэксайд: разворот в сторону пяток, спиной к стенке — копинг высматриваешь через плечо.',
      },
    },
  },
  {
    id: 'air',
    name: 'Air',
    category: 'transition',
    difficulty: 6,
    risk: 3,
    prereqs: ['drop-in', 'ollie'],
    sides: true,
    stances: ['regular'],
    obstacles: ['quarter', 'bowl'],
    summary: {
      en: 'Getting the whole board above the coping, turning 180 in the air and landing back in the transition — grabbed or as an ollie.',
      ru: 'Эйр: вылет всей доской выше копинга, разворот на 180° в воздухе и приземление обратно на радиус — с грэбом или олли.',
    },
    steps: [
      {
        en: 'Helmet and pads are non-negotiable. Get pumping and high kickturns smooth on both sides, and practice knee slides so you know how to bail.',
        ru: 'Шлем и защита обязательны. Доведи пампинг и высокие киктёрны в обе стороны и потренируй съезд на коленях, чтобы знать, как падать.',
      },
      {
        en: 'Pump until your wheels reach the coping, and kickturn right at the lip — that\'s your speed and timing.',
        ru: 'Накачивайся, пока колёса не начнут доставать до копинга, и делай киктёрн у самого края — это твои скорость и тайминг.',
      },
      {
        en: 'Practice the grab during those kickturns: crouch, reach down with a bent arm, grab the board, let go before you come down.',
        ru: 'Тренируй грэб на этих киктёрнах: присядь, потянись согнутой рукой, схвати доску, отпусти до спуска.',
      },
      {
        en: 'Go up a bit faster so the back wheels just clear the coping, turn 180 in the air and set it down in the transition just below the coping.',
        ru: 'Заезжай чуть быстрее, чтобы задние колёса едва вышли над копингом, развернись на 180° в воздухе и опусти доску на радиус чуть ниже копинга.',
      },
      {
        en: 'Land with your weight forward over the front truck and the board pointing down the ramp — leaning back here is how you slam.',
        ru: 'Приземляйся с весом вперёд над передним траком, доска смотрит вниз по рампе — отклон назад здесь и есть падение.',
      },
      {
        en: 'Add height a few centimeters at a time. Only go bigger when the small ones feel boring.',
        ru: 'Добавляй высоту по паре сантиметров. Выше — только когда маленькие уже скучны.',
      },
    ],
    mistakes: [
      {
        en: 'Leaning back on landing — keep the front knee bent and weight forward; the board has to point down the ramp.',
        ru: 'Отклоняешься назад при приземлении — переднее колено согнуто, вес вперёд, доска должна смотреть вниз по рампе.',
      },
      {
        en: 'Under-rotating and landing sideways on the coping — turn your head and shoulders the full 180 and look at the landing.',
        ru: 'Недокручиваешь и приземляешься боком на копинг — доворачивай голову и плечи на полные 180° и смотри на место приземления.',
      },
      {
        en: 'Pushing away from the wall and coming down too far out — go straight up along the wall and turn above the coping.',
        ru: 'Отталкиваешься от стенки и приземляешься слишком далеко — лети прямо вверх вдоль стенки и разворачивайся над копингом.',
      },
      {
        en: 'Holding the grab too long — let go before landing so your feet can press the board down.',
        ru: 'Держишь грэб слишком долго — отпускай до приземления, чтобы ноги прижали доску.',
      },
    ],
    obstacleTips: {
      quarter: {
        en: 'A mini ramp or quarter with smooth coping and enough transition. Start tiny, wheels just above the coping. Helmet, knee pads, and knee slides practiced first.',
        ru: 'Мини-рампа или квотер с гладким копингом и нормальным радиусом. Начни с совсем маленьких — колёса чуть выше копинга. Шлем, наколенники и отработанный съезд на коленях.',
      },
      bowl: {
        en: 'Bowl airs come off a carve. Get them on a quarter or mini first, then try a straight wall of the bowl.',
        ru: 'В боуле эйры делаются из карва. Сначала доведи на квотере или мини-рампе, потом пробуй на прямой стенке боула.',
      },
    },
    sideNotes: {
      fs: {
        en: 'Frontside: approach facing the wall and turn toward your toes — you see the landing the whole time.',
        ru: 'Фронтсайд: заезжаешь лицом к стенке и разворачиваешься в сторону носков — место приземления видно всё время.',
      },
      bs: {
        en: 'Backside: approach with your back to the wall and turn toward your heels — you look over your shoulder to find the landing.',
        ru: 'Бэксайд: заезжаешь спиной к стенке и разворачиваешься в сторону пяток — место приземления ищешь через плечо.',
      },
    },
  },
];

import type { TrickDef } from '../domain/types';

export const FLAT_TRICKS: TrickDef[] = [
  // ───────────────────────────── Ollie ─────────────────────────────
  {
    id: 'ollie',
    name: 'Ollie',
    category: 'flat',
    difficulty: 2,
    risk: 1,
    prereqs: [],
    sides: false,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['flat', 'kicker', 'manualpad', 'pyramid', 'bank', 'stairs', 'gap'],
    summary: {
      en: 'The base of everything: snap the tail, slide your front foot up and the board jumps with you.',
      ru: 'Основа всего: щёлкаешь хвостом, протягиваешь переднюю ногу — и доска прыгает вместе с тобой.',
    },
    steps: [
      {
        en: 'On grass or carpet so the board can\'t roll: ball of the back foot on the tail, front foot just behind the front bolts. Snap the tail and slide the side of your front shoe up toward the nose; hold a rail or a friend for balance.',
        ru: 'На траве или ковре, чтобы доска не каталась: подушечка задней ноги на хвосте, передняя — сразу за передними болтами. Щёлкни хвостом и протяни боковину переднего кеда к носу; для баланса держись за перила или за друга.',
      },
      {
        en: 'Same spot: jump higher and pull both knees up so the board levels out under you. Land with both feet over the bolts.',
        ru: 'Там же: прыгай выше и подтягивай колени, чтобы доска выровнялась под тобой. Приземляйся обеими ногами на болты.',
      },
      {
        en: 'Roll slowly on smooth flat ground and just pop the tail to lift the front wheels. Get used to the snap while moving.',
        ru: 'Кати медленно по ровному асфальту и просто щёлкай хвостом, отрывая передние колёса. Привыкай к щелчку в движении.',
      },
      {
        en: 'At walking speed, do the full thing: pop, slide, knees up. Land on the bolts with bent knees and roll away.',
        ru: 'На скорости шага делай целиком: щелчок, протяжка, колени вверх. Приземляйся на болты на согнутых ногах и укатывайся.',
      },
      {
        en: 'Ollie over a crack or a chalk line, then over something small and soft like a shoe or a rolled-up hoodie.',
        ru: 'Олли через трещину или линию мелом, потом через что-то небольшое и мягкое — кед или свёрнутую толстовку.',
      },
      {
        en: 'Build speed and height bit by bit. A solid ollie at normal pushing speed opens up every obstacle.',
        ru: 'Понемногу добавляй скорость и высоту. Уверенный олли на обычной скорости открывает дорогу на любые фигуры.',
      },
    ],
    mistakes: [
      {
        en: 'Nose stays down, only the tail pops — slide the side of your front shoe all the way up toward the nose.',
        ru: 'Нос не поднимается, отрывается только хвост — протягивай боковину переднего кеда до самого носа.',
      },
      {
        en: 'Board shoots out in front of you — you\'re leaning back; keep your shoulders level and over the board.',
        ru: 'Доска уезжает вперёд из-под ног — ты отклоняешься назад; держи плечи ровно над доской.',
      },
      {
        en: 'Jumping forward off the board — jump straight up; the board is already moving with you.',
        ru: 'Прыгаешь вперёд с доски — прыгай строго вверх, доска и так едет вместе с тобой.',
      },
      {
        en: 'Stiff legs on landing — land on the bolts and bend your knees to soak it up.',
        ru: 'Прямые ноги при приземлении — приземляйся на болты и сгибай колени, гаси удар.',
      },
    ],
    obstacleTips: {
      flat: {
        en: 'Learn it here first. Medium speed, shoulders lined up with the board, eyes on the board as you pop.',
        ru: 'Учи сначала здесь. Средняя скорость, плечи вдоль доски, в момент щелчка смотри на доску.',
      },
      kicker: {
        en: 'Start with a low kicker. Roll up at moderate speed, weight centered, pop right at the lip and land on flat with bent knees.',
        ru: 'Начни с низкого кикера. Заезжай на умеренной скорости, вес по центру, щёлкай прямо на краю и приземляйся на флэт на согнутых ногах.',
      },
      manualpad: {
        en: 'Ollie off the end of the pad first. Then ollie up onto it: approach almost straight, pop a bit before the edge and pull your back foot up so the back wheels clear it.',
        ru: 'Сначала олли с края пада вниз. Потом заезд олли наверх: подъезжай почти прямо, щёлкай чуть раньше кромки и подтягивай заднюю ногу, чтобы задние колёса её не цепанули.',
      },
      pyramid: {
        en: 'Begin by ollieing off the flat top onto the down slope, leaning forward with it. Later ollie up one slope, over the top and land on the other side.',
        ru: 'Начни с олли с верхней площадки пирамиды на спуск, наклоняясь вместе со склоном. Потом — олли с одного склона через верх с приземлением на другой.',
      },
      bank: {
        en: 'Down is easier: ollie off the top onto the slope and lean forward with it. Up the bank: approach straight, pop just before the front wheels hit the bottom and lean into the slope.',
        ru: 'Вниз проще: олли с верха бэнка на склон, наклоняясь вперёд вместе с ним. Вверх: заезжай прямо, щёлкай перед тем, как передние колёса коснутся низа склона, и наклонись к нему.',
      },
      stairs: {
        en: 'Start with two or three stairs and check there\'s room to roll out. Come in a bit faster than feels right, pop at the last moment by the edge and spot your landing.',
        ru: 'Начни с 2–3 ступенек и проверь, есть ли место для выката. Заезжай чуть быстрее, чем хочется, щёлкай в последний момент у края и смотри на место приземления.',
      },
      gap: {
        en: 'Practice the same distance on flat first, between two chalk lines. Carry speed, pop right at the edge and land with your weight over the bolts.',
        ru: 'Сначала отработай ту же длину на флэте, между двумя линиями мелом. Держи скорость, щёлкай прямо у края и приземляйся с весом над болтами.',
      },
    },
  },

  // ─────────────────────────── Shove-it ────────────────────────────
  {
    id: 'shuvit',
    name: 'Shove-it',
    category: 'flat',
    difficulty: 2,
    risk: 1,
    prereqs: [],
    sides: true,
    stances: ['regular', 'fakie'],
    obstacles: ['flat'],
    summary: {
      en: 'The board spins 180 under your feet while you hop up and land back on it — no pop needed.',
      ru: 'Доска поворачивается на 180 под тобой, пока ты подпрыгиваешь и встаёшь обратно — без щелчка.',
    },
    steps: [
      {
        en: 'On grass or carpet, standing next to the board: put your back foot on the tail and sweep it around 180. Feel how little push it takes.',
        ru: 'На траве или ковре встань рядом с доской, поставь заднюю ногу на хвост и разверни доску на 180 одним движением. Почувствуй, как мало усилия нужно.',
      },
      {
        en: 'Now stand on it, still on grass: back foot on the tail, front foot light near the front bolts. Push the tail around, hop up a little and let the board turn under you.',
        ru: 'Теперь встань на доску, всё ещё на траве: задняя нога на хвосте, передняя легко у передних болтов. Толкни хвост, слегка подпрыгни и дай доске повернуться под тобой.',
      },
      {
        en: 'Do it on smooth flat ground standing still, holding a rail or a friend. Land with both feet over the bolts.',
        ru: 'Повтори на ровном асфальте на месте, держась за перила или за друга. Приземляйся обеими ногами на болты.',
      },
      {
        en: 'Roll slowly and try it. Keep your shoulders still and hop straight up — the board turns, you don\'t.',
        ru: 'Кати медленно и пробуй. Плечи не крути, прыгай строго вверх — поворачивается доска, а не ты.',
      },
      {
        en: 'Add a little speed and land it smoothly, rolling away. Then learn the other side.',
        ru: 'Добавь немного скорости и приземляйся чисто, укатываясь. Потом учи другую сторону.',
      },
    ],
    mistakes: [
      {
        en: 'Shoulders turn with the board and you land sideways — keep your chest facing the same way the whole time.',
        ru: 'Плечи поворачиваются вместе с доской, и ты приземляешься боком — держи корпус в одном положении всё время.',
      },
      {
        en: 'Board stops at 90 — push the tail more firmly and follow through with the back foot.',
        ru: 'Доска поворачивается только на 90 — толкай хвост увереннее и доводи движение задней ногой.',
      },
      {
        en: 'You hop forward and the board spins behind you — hop straight up over the board.',
        ru: 'Прыгаешь вперёд, и доска крутится позади — прыгай вверх, прямо над доской.',
      },
    ],
    obstacleTips: {
      flat: {
        en: 'Learn it rolling slowly on smooth flat ground. It works at any speed, so get comfy slow before you go faster.',
        ru: 'Учи на ровном асфальте на малой скорости. Трюк работает на любой скорости — сначала освойся медленно, потом ускоряйся.',
      },
    },
    sideNotes: {
      bs: {
        en: 'Backside: the tail swings behind you, past your heels. Your back foot pushes the tail toward the heel side. Most people learn this one first.',
        ru: 'Бэксайд: хвост уходит за спину, мимо пяток. Задняя нога толкает хвост в сторону пяток. Обычно начинают с него.',
      },
      fs: {
        en: 'Frontside: the tail swings in front of you, past your toes. Your back foot pushes the tail forward toward the toe side.',
        ru: 'Фронтсайд: хвост проходит перед тобой, мимо носков. Задняя нога толкает хвост вперёд, в сторону носков.',
      },
    },
  },

  // ───────────────────────── Pop shove-it ──────────────────────────
  {
    id: 'pop-shuvit',
    name: 'Pop shove-it',
    category: 'flat',
    difficulty: 3,
    risk: 1,
    prereqs: ['ollie', 'shuvit'],
    sides: true,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['flat', 'kicker', 'manualpad', 'pyramid', 'stairs', 'gap'],
    summary: {
      en: 'Pop the tail and scoop it so the board spins 180 in the air under you, then land back on it.',
      ru: 'Щёлкаешь хвостом и закручиваешь его — доска делает 180 в воздухе под тобой, и ты встаёшь на неё обратно.',
    },
    steps: [
      {
        en: 'On grass or carpet, standing still: back foot on the edge of the tail you\'ll scoop from (toe side for backside), front foot loose near the front bolts. Pop and scoop the tail around 180, jump up and watch the board spin; hold a rail if you need to.',
        ru: 'На траве или ковре, на месте: задняя нога на краю хвоста, с которого будешь закручивать (для бэксайда — со стороны носков), передняя свободно у передних болтов. Щёлкни и закрути хвост на 180, подпрыгни и смотри, как крутится доска; если нужно — держись за перила.',
      },
      {
        en: 'Same spot: let it spin and catch it with both feet over the bolts. If it over- or under-spins, change the scoop, not your shoulders.',
        ru: 'Там же: дай доске провернуться и поймай её обеими ногами на болтах. Перекрутило или недокрутило — меняй силу закрутки, а не плечи.',
      },
      {
        en: 'Rolling at walking speed on smooth ground: jump straight up with level shoulders and let the board turn under you.',
        ru: 'На скорости шага по ровному асфальту: прыгай строго вверх, плечи ровно, доска поворачивается под тобой сама.',
      },
      {
        en: 'Commit: land with both feet at once, knees bent, and ride away.',
        ru: 'Не сливай: приземляйся сразу обеими ногами на согнутых коленях и укатывайся.',
      },
      {
        en: 'Add speed and pop higher. Then learn the other side.',
        ru: 'Добавь скорость и щёлкай выше. Потом учи другую сторону.',
      },
    ],
    mistakes: [
      {
        en: 'Your body turns with the board — keep your shoulders lined up the way the board started; only the board spins.',
        ru: 'Корпус поворачивается вместе с доской — держи плечи по исходному направлению доски, крутится только она.',
      },
      {
        en: 'Board barely spins — pop and scoop in one motion, pushing the tail around, not just down.',
        ru: 'Доска почти не крутится — щелчок и закрутка одним движением: толкай хвост вокруг, а не только вниз.',
      },
      {
        en: 'Front foot pins the board down — keep it light and lifted; it only floats and catches.',
        ru: 'Передняя нога прижимает доску — держи её лёгкой и приподнятой, она только зависает и ловит.',
      },
      {
        en: 'Board flies off ahead or behind — jump up, not forward, and keep the scoop under you.',
        ru: 'Доска улетает вперёд или назад — прыгай вверх, а не вперёд, и закручивай доску под собой.',
      },
    ],
    obstacleTips: {
      flat: {
        en: 'Learn it rolling slowly on smooth flat ground. Once it lands nearly every try, speed it up.',
        ru: 'Учи на ровном асфальте на малой скорости. Когда заходит почти каждая попытка — ускоряйся.',
      },
      kicker: {
        en: 'Low kicker, moderate speed, pop at the lip and land on flat. The extra airtime gives you more time to catch it.',
        ru: 'Низкий кикер, умеренная скорость, щелчок на краю, приземление на флэт. Больше времени в воздухе — проще поймать доску.',
      },
      manualpad: {
        en: 'Start with a pop shove-it off the end of the pad down to flat. A pop shove-it up onto the pad comes later and needs more speed and a higher pop.',
        ru: 'Начни с поп-шовита с края пада вниз на флэт. Поп-шовит на пад наверх — позже: там нужно больше скорости и щелчок выше.',
      },
      pyramid: {
        en: 'Pop it off the flat top down onto the slope and lean forward as you land. Later take it over the top from one slope to the other.',
        ru: 'Делай с верхней площадки пирамиды вниз на склон и при приземлении наклоняйся вперёд. Потом — через верх с одного склона на другой.',
      },
      stairs: {
        en: 'Only once it\'s solid on flat and off a kicker. Smallest set first, good speed, pop near the edge and catch it early so you\'re on the board well before landing.',
        ru: 'Только когда он стабилен на флэте и с кикера. Начни с самой маленькой лесенки, хорошая скорость, щелчок у края — лови доску пораньше, чтобы стоять на ней задолго до приземления.',
      },
      gap: {
        en: 'Land it over a gap marked out on flat first. Then carry speed, pop at the edge and catch it early.',
        ru: 'Сначала приземли его через гэп, отмеченный на флэте. Потом держи скорость, щёлкай у края и лови доску пораньше.',
      },
    },
    sideNotes: {
      bs: {
        en: 'Backside pop shove-it: the tail swings behind you, past your heels. Back foot sits on the toe-side edge of the tail and scoops back. This is the one most people learn first.',
        ru: 'Бэксайд поп-шовит: хвост уходит за спину, мимо пяток. Задняя нога стоит на краю хвоста со стороны носков и закручивает назад. Обычно его учат первым.',
      },
      fs: {
        en: 'Frontside pop shove-it: the tail swings in front of you, past your toes. Back foot sits toward the heel-side edge and pushes the tail forward. Feels awkward at first, and it\'s the base for varial heelflips and hardflips.',
        ru: 'Фронтсайд поп-шовит: хвост проходит перед тобой, мимо носков. Задняя нога ближе к краю со стороны пяток и толкает хвост вперёд. Поначалу непривычно, зато это база для варил-хилфлипа и хардфлипа.',
      },
    },
  },

  // ───────────────────────────── 180 ───────────────────────────────
  {
    id: 'ollie-180',
    name: '180',
    category: 'flat',
    difficulty: 3,
    risk: 1,
    prereqs: ['ollie'],
    sides: true,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['flat', 'kicker', 'pyramid', 'bank', 'stairs', 'gap'],
    summary: {
      en: 'An ollie where you and the board turn 180 together and ride away the other way.',
      ru: 'Олли, в котором ты и доска вместе поворачиваетесь на 180 и укатываетесь в обратную сторону.',
    },
    steps: [
      {
        en: 'Rolling slowly, do 180 kickturns: lift the front wheels and swing the board around on the back wheels. This teaches the shoulder wind-up.',
        ru: 'На малой скорости делай кик-тёрны на 180: приподними передние колёса и разверни доску на задних. Так ставится закрутка плечами.',
      },
      {
        en: 'Ride fakie a lot, so rolling backward after the landing feels normal.',
        ru: 'Побольше катайся в фейки, чтобы езда назад после приземления стала привычной.',
      },
      {
        en: 'On grass or carpet, standing still: wind up your shoulders, then ollie and turn 180 with the board. Hold a rail if needed.',
        ru: 'На траве или ковре, на месте: закрути плечи, потом олли и разворот на 180 вместе с доской. Если нужно — держись за перила.',
      },
      {
        en: 'Rolling slowly: start with ollie 90s and turn a bit further every try. Shoulders lead, hips and board follow.',
        ru: 'На малой скорости начни с олли на 90 и с каждой попыткой доворачивай дальше. Ведут плечи, за ними бёдра и доска.',
      },
      {
        en: 'Full 180: wind up, then pop and turn as one move. Land over the bolts with bent knees and roll away fakie.',
        ru: 'Полные 180: закрутка, потом щелчок и разворот одним движением. Приземляйся на болты на согнутых ногах и укатывайся в фейки.',
      },
      {
        en: 'Add speed and pop. Frontside usually comes first; then learn backside.',
        ru: 'Добавляй скорость и щелчок. Обычно первым идёт фронтсайд, потом бэксайд.',
      },
    ],
    mistakes: [
      {
        en: 'Stopping at 90 — wind up before the pop and let your shoulders lead the turn all the way.',
        ru: 'Останавливаешься на 90 — закручивай плечи до щелчка и веди ими разворот до конца.',
      },
      {
        en: 'Spinning before the pop, so the wheels drag around — pop and turn in the same moment.',
        ru: 'Начинаешь крутиться до щелчка, и колёса волочатся по земле — щелчок и разворот в один момент.',
      },
      {
        en: 'Landing on the tail and slipping out — land centered with your weight over both bolts.',
        ru: 'Приземляешься на хвост и вылетаешь — приземляйся по центру, с весом на обоих болтах.',
      },
      {
        en: 'Bailing because rolling fakie feels weird — put time into riding fakie until it doesn\'t.',
        ru: 'Спрыгиваешь, потому что фейки непривычен — катайся в фейки, пока он не станет обычным делом.',
      },
    ],
    obstacleTips: {
      flat: {
        en: 'Start here at walking speed. Look where you\'re turning and keep your weight over the board.',
        ru: 'Начни здесь на скорости шага. Смотри туда, куда разворачиваешься, и держи вес над доской.',
      },
      kicker: {
        en: 'Moderate speed, wind up before the kicker, pop at the lip and turn in the air. Land on flat rolling fakie with bent knees.',
        ru: 'Умеренная скорость, закрути плечи до кикера, щёлкай на краю и разворачивайся в воздухе. Приземляйся на флэт в фейки на согнутых ногах.',
      },
      pyramid: {
        en: 'Ride up one slope and do the 180 off the flat top onto the down slope, landing fakie. You need less speed than you think — the slope helps the pop.',
        ru: 'Заезжай по склону пирамиды и делай 180 с верхней площадки на спуск, приземляясь в фейки. Скорости нужно меньше, чем кажется: склон помогает щелчку.',
      },
      bank: {
        en: 'The classic: ride up the bank at medium speed, ollie 180 near the top and roll back down fakie. Turning on the slope is often easier than on flat.',
        ru: 'Классика: заезжай на бэнк на средней скорости, делай 180 ближе к верху и скатывайся вниз в фейки. На склоне разворот часто даётся легче, чем на флэте.',
      },
      stairs: {
        en: 'Only once 180s are solid on flat. Smallest set first, wind up early, pop at the edge and be ready to roll away fakie.',
        ru: 'Только когда 180 уверенно заходят на флэте. Начни с самой маленькой лесенки, закручивайся заранее, щёлкай у края и сразу настраивайся укатываться в фейки.',
      },
      gap: {
        en: 'Mark the distance on flat first. Carry speed, wind up before the edge and spot the landing as you come around.',
        ru: 'Сначала отметь дистанцию на флэте. Держи скорость, закручивайся до края и ищи глазами место приземления, пока разворачиваешься.',
      },
    },
    sideNotes: {
      fs: {
        en: 'Frontside 180: your chest turns toward the direction you\'re rolling, so you can see the landing the whole way. Usually the easier one to learn.',
        ru: 'Фронтсайд 180: грудь поворачивается в сторону движения, и ты всё время видишь место приземления. Обычно его учат первым.',
      },
      bs: {
        en: 'Backside 180: your back turns toward the direction you\'re rolling, so the landing is blind for a moment — look over your lead shoulder. Done from fakie, it\'s called a half-cab.',
        ru: 'Бэксайд 180: в сторону движения разворачивается спина, и на мгновение ты не видишь приземление — смотри через переднее плечо. Из фейки он называется хафкэб (half-cab).',
      },
    },
  },

  // ─────────────────────────── Kickflip ────────────────────────────
  {
    id: 'kickflip',
    name: 'Kickflip',
    category: 'flat',
    difficulty: 4,
    risk: 2,
    prereqs: ['ollie'],
    sides: false,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['flat', 'kicker', 'manualpad', 'pyramid', 'bank', 'stairs', 'gap'],
    summary: {
      en: 'An ollie where your front foot flicks the board into a full spin along its length.',
      ru: 'Олли, в котором передняя нога смахивает доску, и она делает полный оборот вдоль своей оси.',
    },
    steps: [
      {
        en: 'On grass or carpet, standing still and holding a rail: back foot on the tail, front foot just behind the front bolts with toes angled slightly toward the nose. Pop and drag the side of your front shoe up and off the heel-side corner of the nose — up and out, not down.',
        ru: 'На траве или ковре, на месте, держась за перила: задняя нога на хвосте, передняя сразу за передними болтами, носок чуть развёрнут к носу доски. Щёлкни, протяни боковину переднего кеда вверх и смахни её с угла носа со стороны пяток — вверх и в сторону, а не вниз.',
      },
      {
        en: 'Same spot: first just flick and watch the board flip. Then jump up and land on it after the flip, both feet over the bolts.',
        ru: 'Там же: сначала просто смахивай и смотри, как доска флипается. Потом подпрыгивай и вставай на неё после оборота, обеими ногами на болты.',
      },
      {
        en: 'Rolling slowly on smooth ground: pop and flick, and at first land with just your back foot to feel the timing on the move.',
        ru: 'На малой скорости по ровному: щелчок и смах, поначалу приземляйся только задней ногой, чтобы почувствовать тайминг в движении.',
      },
      {
        en: 'Commit at the same slow speed: land with both feet on the bolts at once, knees bent. This takes lots of tries — that\'s normal.',
        ru: 'Не сливай на той же скорости: приземляйся сразу обеими ногами на болты, колени согнуты. Тут нужно много попыток — это нормально.',
      },
      {
        en: 'Clean it up: pull your knees up after the flick so the board has room, catch it with your feet and roll away.',
        ru: 'Доводи до чистоты: после смаха подтягивай колени, чтобы доске было где крутиться, лови её ногами и укатывайся.',
      },
      {
        en: 'Add speed and pop until it feels easy at normal pushing speed.',
        ru: 'Добавляй скорость и щелчок, пока не станет легко на обычной скорости.',
      },
    ],
    mistakes: [
      {
        en: 'Flicking down, so the board barely flips or slams into the ground — flick up and out off the heel-side corner of the nose.',
        ru: 'Смахиваешь вниз, и доска почти не флипается или бьётся об асфальт — смахивай вверх и в сторону, с угла носа со стороны пяток.',
      },
      {
        en: 'Board flips away from you — you\'re leaning back or flicking too wide; keep your shoulders level over the board and flick more forward.',
        ru: 'Доска улетает от тебя — ты отклоняешься назад или смахиваешь слишком широко; держи плечи ровно над доской и смахивай больше вперёд.',
      },
      {
        en: 'Board hits your shin — pull your front knee up right after the flick. Shin guards save a lot of pain while learning.',
        ru: 'Доска бьёт по голени — сразу после смаха подтягивай переднее колено. Пока учишь, щитки на голени сберегут много нервов.',
      },
      {
        en: 'Landing on one foot or jumping off — commit: knees up, eyes on the board, both feet on the bolts.',
        ru: 'Приземляешься на одну ногу или спрыгиваешь — не сливай: колени вверх, глаза на доску, обе ноги на болты.',
      },
    ],
    obstacleTips: {
      flat: {
        en: 'Learn it here at slow speed. Get it landing most tries before you take it anywhere else.',
        ru: 'Учи здесь на малой скорости. Добейся, чтобы он заходил в большинстве попыток, прежде чем нести его на фигуры.',
      },
      kicker: {
        en: 'Low kicker, moderate speed. Pop at the lip and flick as you leave it — the extra airtime makes the catch easier. Land on flat with bent knees.',
        ru: 'Низкий кикер, умеренная скорость. Щёлкай на краю и смахивай на вылете — лишнее время в воздухе помогает поймать доску. Приземляйся на флэт на согнутых ногах.',
      },
      manualpad: {
        en: 'Kickflip off the end of the pad first. Kickflip up onto it comes later and needs a high pop and a confident ollie-up.',
        ru: 'Сначала кикфлип с края пада вниз. Кикфлип на пад наверх — позже: нужен высокий щелчок и уверенный заезд олли.',
      },
      pyramid: {
        en: 'Start by kickflipping off the flat top onto the down slope — the slope softens the landing. Later flip over the top from one slope to the other.',
        ru: 'Начни с кикфлипа с верхней площадки на спуск — склон смягчает приземление. Потом флипай через верх с одного склона на другой.',
      },
      bank: {
        en: 'Down first: kickflip off the top onto the slope, leaning forward with it. Up a bank needs speed and a pop just before the front wheels hit the bottom.',
        ru: 'Сначала вниз: кикфлип с верха бэнка на склон, наклоняясь вперёд вместе с ним. Вверх по бэнку нужна скорость и щелчок прямо перед низом склона.',
      },
      stairs: {
        en: 'Only when it\'s consistent on flat at speed. Smallest set first, pop right at the edge, catch it early and spot the landing.',
        ru: 'Только когда он стабилен на флэте на скорости. Начни с самой маленькой лесенки, щёлкай у самого края, лови доску пораньше и смотри на место приземления.',
      },
      gap: {
        en: 'Land it across chalk lines on flat at the same distance first. Bring enough speed so you don\'t have to throw the pop forward.',
        ru: 'Сначала приземли его через две линии мелом на флэте на ту же длину. Набирай достаточно скорости, чтобы не тянуть щелчок вперёд.',
      },
    },
  },

  // ─────────────────────────── Heelflip ────────────────────────────
  {
    id: 'heelflip',
    name: 'Heelflip',
    category: 'flat',
    difficulty: 4,
    risk: 2,
    prereqs: ['ollie'],
    sides: false,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['flat', 'kicker', 'manualpad', 'pyramid', 'bank', 'stairs', 'gap'],
    summary: {
      en: 'An ollie where your front heel kicks the board into a full flip, the opposite way to a kickflip.',
      ru: 'Олли, в котором передняя нога пяткой закручивает доску в полный флип — в обратную от кикфлипа сторону.',
    },
    steps: [
      {
        en: 'On grass or carpet, standing still and holding a rail: back foot on the tail, front foot just behind the front bolts with your toes hanging a little off the toe-side edge. Pop and kick your heel forward and out off the toe-side corner of the nose.',
        ru: 'На траве или ковре, на месте, держась за перила: задняя нога на хвосте, передняя сразу за передними болтами, носок чуть свисает с края со стороны носков. Щёлкни и выбей пяткой вперёд и в сторону, с угла носа со стороны носков.',
      },
      {
        en: 'Same spot: watch it flip a few times, then jump and land on it after the flip, both feet over the bolts.',
        ru: 'Там же: сначала посмотри, как доска флипается, потом прыгай и вставай на неё после оборота, обеими ногами на болты.',
      },
      {
        en: 'Rolling slowly: pop and kick, catching it with your back foot first to feel the timing.',
        ru: 'На малой скорости: щелчок и удар пяткой, поначалу лови доску задней ногой, чтобы почувствовать тайминг.',
      },
      {
        en: 'Commit at walking speed: both feet at once, knees bent, chest over the board.',
        ru: 'Не сливай на скорости шага: обе ноги сразу, колени согнуты, корпус над доской.',
      },
      {
        en: 'Add speed and pop. Keep the kick more forward than sideways so the board stays under you.',
        ru: 'Добавляй скорость и щелчок. Бей пяткой больше вперёд, чем в сторону, — тогда доска остаётся под тобой.',
      },
    ],
    mistakes: [
      {
        en: 'Board shoots out in front of you — kick your heel more forward toward the nose, less out to the toe side.',
        ru: 'Доска улетает вперёд от тебя — бей пяткой больше вперёд к носу доски, меньше в сторону носков.',
      },
      {
        en: 'Shoulders open up and you land turned — keep your shoulders lined up with the board the whole time.',
        ru: 'Плечи раскрываются, и ты приземляешься с разворотом — держи плечи вдоль доски всё время.',
      },
      {
        en: 'Board only half-flips — hang your toes a bit further off the edge and make the heel kick sharper.',
        ru: 'Доска делает только полфлипа — сдвинь носок чуть дальше за край и бей пяткой резче.',
      },
      {
        en: 'Leaning back on your heels and missing the board — jump up, not back, and keep your weight over the bolts.',
        ru: 'Заваливаешься на пятки и не попадаешь на доску — прыгай вверх, а не назад, держи вес над болтами.',
      },
    ],
    obstacleTips: {
      flat: {
        en: 'Learn it here at slow speed until it lands most tries. Heelflips like a smooth surface — pick the best flat in the park.',
        ru: 'Учи здесь на малой скорости, пока не начнёт заходить в большинстве попыток. Выбирай самый гладкий флэт в парке.',
      },
      kicker: {
        en: 'Low kicker, moderate speed. Pop at the lip, kick as you leave and keep your chest over the board; land on flat with bent knees.',
        ru: 'Низкий кикер, умеренная скорость. Щёлкай на краю, бей пяткой на вылете и держи корпус над доской; приземляйся на флэт на согнутых ногах.',
      },
      manualpad: {
        en: 'Heelflip off the end of the pad first. Heelflip up onto it needs a high pop and a solid ollie-up — save it for later.',
        ru: 'Сначала хилфлип с края пада вниз. Хилфлип на пад наверх требует высокого щелчка и уверенного заезда олли — оставь на потом.',
      },
      pyramid: {
        en: 'Heelflip off the flat top onto the down slope first — the slope makes landing soft. Then take it over the top.',
        ru: 'Сначала хилфлип с верхней площадки на спуск — склон смягчает приземление. Потом через верх.',
      },
      bank: {
        en: 'Down first: heelflip off the top onto the slope and lean forward with it. Up a bank comes later and needs speed and an early pop.',
        ru: 'Сначала вниз: хилфлип с верха бэнка на склон, наклоняясь вперёд вместе с ним. Вверх — позже: нужна скорость и ранний щелчок.',
      },
      stairs: {
        en: 'Only when it\'s consistent on flat at speed. Smallest set first, pop at the edge, keep the kick forward so the board doesn\'t drift away.',
        ru: 'Только когда он стабилен на флэте на скорости. Начни с самой маленькой лесенки, щёлкай у края и бей пяткой вперёд, чтобы доску не уносило в сторону.',
      },
      gap: {
        en: 'Practice the distance between chalk lines on flat first. Carry speed and catch it early so you\'re set before the landing.',
        ru: 'Сначала отработай дистанцию между линиями мелом на флэте. Держи скорость и лови доску пораньше, чтобы стоять на ней до приземления.',
      },
    },
  },

  // ───────────────────────── 360 shove-it ──────────────────────────
  {
    id: '360-shuvit',
    name: '360 shove-it',
    category: 'flat',
    difficulty: 5,
    risk: 1,
    prereqs: ['pop-shuvit'],
    sides: true,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['flat', 'kicker', 'pyramid', 'stairs', 'gap'],
    summary: {
      en: 'A pop shove-it where the board spins a full 360 under you.',
      ru: 'Поп-шовит, в котором доска делает полный оборот на 360 под тобой.',
    },
    steps: [
      {
        en: 'On grass or carpet, standing still and holding a rail: back foot on the tail edge you scoop from (toe side for backside) with toes hanging a little, front foot loose near the front bolts. Scoop hard, back and around, and watch the board spin.',
        ru: 'На траве или ковре, на месте, держась за перила: задняя нога на краю хвоста, с которого закручиваешь (для бэксайда — со стороны носков), носок чуть свисает, передняя свободно у передних болтов. Закрути хвост сильно, назад и вокруг, и смотри, как крутится доска.',
      },
      {
        en: 'Same spot: jump higher and let it spin the full 360 before you catch it with both feet.',
        ru: 'Там же: прыгай выше и дай доске сделать полные 360, прежде чем ловить её обеими ногами.',
      },
      {
        en: 'Rolling slowly: if it doesn\'t come around, don\'t chase it with your body — scoop harder.',
        ru: 'На малой скорости: если доска не докручивается, не помогай корпусом — закручивай сильнее.',
      },
      {
        en: 'Commit: both feet over the bolts at once, chest still facing the same way.',
        ru: 'Не сливай: обе ноги сразу на болты, корпус смотрит туда же, куда и до прыжка.',
      },
      {
        en: 'Add speed and jump higher so you can catch it a bit earlier.',
        ru: 'Добавь скорость и прыгай выше, чтобы ловить доску чуть раньше.',
      },
    ],
    mistakes: [
      {
        en: 'Board stops at 180 — scoop harder and longer, more around than down.',
        ru: 'Доска останавливается на 180 — закручивай сильнее и дольше, больше вокруг, чем вниз.',
      },
      {
        en: 'You turn with the board and land sideways — keep your chest still; only the board spins.',
        ru: 'Поворачиваешься вместе с доской и приземляешься боком — держи корпус неподвижным, крутится только доска.',
      },
      {
        en: 'Board shoots out behind you — jump up over it, not forward, and keep the scoop under you.',
        ru: 'Доска улетает назад — прыгай вверх над ней, а не вперёд, и закручивай под собой.',
      },
      {
        en: 'Front foot blocks the spin — lift it early and keep it up until the board comes around.',
        ru: 'Передняя нога мешает доске крутиться — поднимай её сразу и держи наверху, пока доска не прокрутится.',
      },
    ],
    obstacleTips: {
      flat: {
        en: 'Learn it rolling slowly on smooth flat. The scoop does the work, so you don\'t need much speed.',
        ru: 'Учи на малой скорости по ровному асфальту. Всё делает закрутка, большая скорость не нужна.',
      },
      kicker: {
        en: 'A kicker gives the board time to come all the way around. Moderate speed, scoop at the lip, catch it and land on flat.',
        ru: 'Кикер даёт доске время докрутиться. Умеренная скорость, закрутка на краю — поймай доску и приземляйся на флэт.',
      },
      pyramid: {
        en: 'Do it off the flat top onto the down slope, leaning forward on the landing. Later take it over the top.',
        ru: 'Делай с верхней площадки на спуск, наклоняясь вперёд при приземлении. Потом — через верх.',
      },
      stairs: {
        en: 'Smallest set first, and only when it\'s solid on flat. Scoop at the edge and catch it early — a late catch down stairs is how ankles get hurt.',
        ru: 'Начни с самой маленькой лесенки и только когда он стабилен на флэте. Закручивай у края и лови доску пораньше — поздняя ловля на лесенке бьёт по голеностопу.',
      },
      gap: {
        en: 'Mark the distance on flat first. Carry speed, scoop at the edge and get your feet on it early.',
        ru: 'Сначала отметь дистанцию на флэте. Держи скорость, закручивай у края и вставай на доску пораньше.',
      },
    },
    sideNotes: {
      bs: {
        en: 'Backside 360 shove-it: the tail swings behind you, past your heels, for a full 360. Scoop from the toe-side edge of the tail. The common one, and the base for tre flips.',
        ru: 'Бэксайд 360 шовит: хвост уходит за спину, мимо пяток, на полные 360. Закручивай с края хвоста со стороны носков. Самый ходовой вариант и база для трешки.',
      },
      fs: {
        en: 'Frontside 360 shove-it: the tail swings in front of you, past your toes, for a full 360. Back foot pushes forward from the heel side. Harder for most people.',
        ru: 'Фронтсайд 360 шовит: хвост проходит перед тобой, мимо носков, на полные 360. Задняя нога толкает вперёд со стороны пяток. Большинству даётся тяжелее.',
      },
    },
  },

  // ──────────────────────── Varial kickflip ────────────────────────
  {
    id: 'varial-kickflip',
    name: 'Varial kickflip',
    category: 'flat',
    difficulty: 5,
    risk: 2,
    prereqs: ['kickflip', 'pop-shuvit'],
    sides: false,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['flat', 'kicker', 'pyramid', 'stairs', 'gap'],
    summary: {
      en: 'A kickflip mixed with a backside pop shove-it: the board flips and spins 180 at once.',
      ru: 'Кикфлип вместе с бэксайд поп-шовитом: доска одновременно флипается и поворачивается на 180.',
    },
    steps: [
      {
        en: 'Make sure your backside pop shove-it is solid — the scoop is the core of this trick.',
        ru: 'Убедись, что бэксайд поп-шовит у тебя уверенный — закрутка здесь главное.',
      },
      {
        en: 'On grass or carpet, standing still and holding a rail: back foot on the toe-side edge of the tail, front foot a bit further back than for a kickflip. Scoop like a backside pop shove-it and give a light kickflip flick forward off the nose.',
        ru: 'На траве или ковре, на месте, держась за перила: задняя нога на краю хвоста со стороны носков, передняя чуть дальше от носа, чем для кикфлипа. Закрути, как бэксайд поп-шовит, и слегка смахни передней ногой вперёд с носа.',
      },
      {
        en: 'Same spot: watch it flip and turn, then start catching it with both feet on the bolts.',
        ru: 'Там же: посмотри, как доска флипается и поворачивается, потом начинай ловить её обеими ногами на болтах.',
      },
      {
        en: 'Rolling slowly: the scoop does most of the work and the flick stays light. Catch with your back foot first if you need to.',
        ru: 'На малой скорости: основную работу делает закрутка, смах лёгкий. Если нужно, поначалу лови задней ногой.',
      },
      {
        en: 'Commit with both feet, knees up, shoulders still. Then add speed and pop.',
        ru: 'Не сливай: обе ноги на доску, колени вверх, плечи не крутятся. Потом добавляй скорость и щелчок.',
      },
    ],
    mistakes: [
      {
        en: 'Too much flick, so it turns into a sketchy kickflip — scoop harder, flick lighter and more forward.',
        ru: 'Слишком сильный смах, и выходит кривой кикфлип — закручивай сильнее, смахивай легче и больше вперёд.',
      },
      {
        en: 'Board shoots back behind you — jump up over it and keep the scoop under you.',
        ru: 'Доска улетает назад — прыгай вверх над ней и закручивай под собой.',
      },
      {
        en: 'Shoulders turn with the board — keep your chest facing the same way; the board does the spinning.',
        ru: 'Плечи поворачиваются вместе с доской — держи корпус в одном направлении, крутится только доска.',
      },
    ],
    obstacleTips: {
      flat: {
        en: 'Learn it at slow speed on smooth flat until you catch it with both feet most tries.',
        ru: 'Учи на малой скорости по ровному, пока не начнёшь ловить доску обеими ногами в большинстве попыток.',
      },
      kicker: {
        en: 'Low kicker, moderate speed. Scoop and flick at the lip; the extra air gives the board time to finish, so catch it and land on flat.',
        ru: 'Низкий кикер, умеренная скорость. Закрутка и смах на краю; лишнее время в воздухе даёт доске докрутиться — лови и приземляйся на флэт.',
      },
      pyramid: {
        en: 'Do it off the flat top onto the down slope first and lean forward on the landing. Then try it over the top.',
        ru: 'Сначала делай с верхней площадки на спуск и наклоняйся вперёд при приземлении. Потом пробуй через верх.',
      },
      stairs: {
        en: 'Smallest set first, once it\'s consistent on flat at speed. Pop at the edge and catch it early so you\'re standing on it before the landing.',
        ru: 'Начни с самой маленькой лесенки, когда трюк стабилен на флэте на скорости. Щёлкай у края и лови доску пораньше, чтобы стоять на ней до приземления.',
      },
      gap: {
        en: 'Practice the distance on flat between chalk lines first. Carry speed and keep the scoop under you so the board doesn\'t drift.',
        ru: 'Сначала отработай дистанцию на флэте между линиями мелом. Держи скорость и закручивай под собой, чтобы доску не уносило.',
      },
    },
  },

  // ──────────────────────── Varial heelflip ────────────────────────
  {
    id: 'varial-heelflip',
    name: 'Varial heelflip',
    category: 'flat',
    difficulty: 6,
    risk: 2,
    prereqs: ['heelflip', 'pop-shuvit'],
    sides: false,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['flat', 'kicker', 'pyramid', 'stairs', 'gap'],
    summary: {
      en: 'A heelflip mixed with a frontside pop shove-it: the board heelflips and spins 180 at once.',
      ru: 'Хилфлип вместе с фронтсайд поп-шовитом: доска одновременно делает хилфлип и поворот на 180.',
    },
    steps: [
      {
        en: 'Get a solid frontside pop shove-it first — it\'s half of this trick.',
        ru: 'Сначала добейся уверенного фронтсайд поп-шовита — это половина трюка.',
      },
      {
        en: 'On grass or carpet, standing still and holding a rail: back foot toward the heel-side edge of the tail, front foot with toes slightly off the toe-side edge. Push the tail forward like a frontside shove-it and kick your heel forward.',
        ru: 'На траве или ковре, на месте, держась за перила: задняя нога ближе к краю хвоста со стороны пяток, носок передней чуть свисает с края со стороны носков. Толкни хвост вперёд, как во фронтсайд шовите, и выбей пяткой вперёд.',
      },
      {
        en: 'Same spot: catch it with both feet once it comes around.',
        ru: 'Там же: лови доску обеими ногами, когда она прокрутится.',
      },
      {
        en: 'Rolling slowly: commit with both feet, chest over the board.',
        ru: 'На малой скорости: не сливай, обе ноги на доску, корпус над ней.',
      },
      {
        en: 'Add speed and pop; keep the heel kick forward so the board stays under you.',
        ru: 'Добавляй скорость и щелчок; бей пяткой вперёд, чтобы доска оставалась под тобой.',
      },
    ],
    mistakes: [
      {
        en: 'Board flies out in front — kick your heel more forward, less out to the toe side.',
        ru: 'Доска улетает вперёд от тебя — бей пяткой больше вперёд, меньше в сторону носков.',
      },
      {
        en: 'It heelflips but barely turns — push the tail forward harder; the back foot does the spin.',
        ru: 'Флип есть, а поворота почти нет — толкай хвост вперёд сильнее, поворот делает задняя нога.',
      },
      {
        en: 'Leaning back and missing the board — jump up, not back, shoulders over the board.',
        ru: 'Заваливаешься назад и не попадаешь на доску — прыгай вверх, а не назад, плечи над доской.',
      },
    ],
    obstacleTips: {
      flat: {
        en: 'Learn it at slow speed on the smoothest flat you can find.',
        ru: 'Учи на малой скорости на самом гладком флэте, какой найдёшь.',
      },
      kicker: {
        en: 'Low kicker, moderate speed. Push and kick at the lip, then wait for the board to come around before you catch it; land on flat.',
        ru: 'Низкий кикер, умеренная скорость. Толчок хвоста и удар пяткой на краю, дождись, пока доска прокрутится, и лови; приземление на флэт.',
      },
      pyramid: {
        en: 'Start off the flat top onto the down slope and lean forward as you land. Then try it over the top.',
        ru: 'Начни с верхней площадки на спуск, при приземлении наклоняйся вперёд. Потом пробуй через верх.',
      },
      stairs: {
        en: 'Smallest set first, and only once it\'s consistent on flat. Keep the kick forward — a board drifting out in front is dangerous down stairs.',
        ru: 'Начни с самой маленькой лесенки и только когда трюк стабилен на флэте. Бей пяткой вперёд: доска, уходящая в сторону, на лесенке опасна.',
      },
      gap: {
        en: 'Get the distance on flat between chalk lines first. Carry speed, pop at the edge and catch it early.',
        ru: 'Сначала возьми дистанцию на флэте между линиями мелом. Держи скорость, щёлкай у края и лови доску пораньше.',
      },
    },
  },

  // ─────────────────────────── Bigspin ─────────────────────────────
  {
    id: 'bigspin',
    name: 'Bigspin',
    category: 'flat',
    difficulty: 5,
    risk: 2,
    prereqs: ['360-shuvit', 'ollie-180'],
    sides: true,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['flat', 'kicker', 'pyramid', 'stairs'],
    summary: {
      en: 'The board does a 360 shove-it while your body turns 180 the same way, so you ride away in the other stance.',
      ru: 'Доска делает 360 шовит, а ты — 180 в ту же сторону и укатываешься в другой стойке (из обычной — в фейки).',
    },
    steps: [
      {
        en: 'Have 360 shove-its and 180s solid on flat first, both turning the same way (backside for most people).',
        ru: 'Сначала добейся уверенных 360 шовитов и 180 на флэте, в одну и ту же сторону (обычно бэксайд).',
      },
      {
        en: 'On grass or carpet, standing still and holding a rail: scoop a 360 shove-it and turn your body 180 the same way, landing on the board.',
        ru: 'На траве или ковре, на месте, держась за перила: закрути 360 шовит и развернись корпусом на 180 в ту же сторону, вставая на доску.',
      },
      {
        en: 'Rolling slowly: scoop first, then turn with your shoulders — the board leads, you follow.',
        ru: 'На малой скорости: сначала закрутка, потом разворот плечами — доска ведёт, ты за ней.',
      },
      {
        en: 'Commit with both feet, knees bent, and ride away fakie.',
        ru: 'Не сливай: обе ноги на доску, колени согнуты, укатывайся в фейки.',
      },
      {
        en: 'Add speed and pop. Once it\'s comfy, try the other side.',
        ru: 'Добавляй скорость и щелчок. Когда станет комфортно — пробуй другую сторону.',
      },
    ],
    mistakes: [
      {
        en: 'Board only does 180 — scoop harder; the board has to travel twice as far as you.',
        ru: 'Доска делает только 180 — закручивай сильнее: доске нужно провернуться вдвое больше, чем тебе.',
      },
      {
        en: 'Body stops short and you land sideways — wind up your shoulders before the pop and keep turning.',
        ru: 'Корпус недокручивается, и ты приземляешься боком — закручивай плечи до щелчка и доводи разворот.',
      },
      {
        en: 'Board shoots back behind you — jump up, not back, and keep the scoop under you.',
        ru: 'Доска улетает назад — прыгай вверх, а не назад, и закручивай под собой.',
      },
    ],
    obstacleTips: {
      flat: {
        en: 'Learn it at slow to medium speed on smooth flat. Get used to riding away fakie before taking it anywhere.',
        ru: 'Учи на малой или средней скорости по ровному. Привыкни укатываться в фейки, прежде чем нести трюк на фигуры.',
      },
      kicker: {
        en: 'Low kicker, moderate speed. Scoop and turn at the lip; the extra air helps both board and body finish. Land on flat rolling fakie.',
        ru: 'Низкий кикер, умеренная скорость. Закрутка и разворот на краю; лишнее время в воздухе помогает докрутиться и доске, и тебе. Приземляйся на флэт в фейки.',
      },
      pyramid: {
        en: 'Ride up one slope and bigspin off the flat top onto the down slope, landing fakie. Go slower than you would for an ollie.',
        ru: 'Заезжай по склону и делай бигспин с верхней площадки на спуск, приземляясь в фейки. Скорость меньше, чем для обычного олли.',
      },
      stairs: {
        en: 'Smallest set first, once it\'s consistent on flat. Wind up before the edge, catch the board early and be ready to roll away fakie.',
        ru: 'Начни с самой маленькой лесенки, когда трюк стабилен на флэте. Закручивайся до края, лови доску пораньше и сразу настраивайся укатываться в фейки.',
      },
    },
    sideNotes: {
      bs: {
        en: 'Backside bigspin: a backside 360 shove-it (tail swings behind your heels) with a backside 180 body turn. The standard bigspin.',
        ru: 'Бэксайд бигспин: бэксайд 360 шовит (хвост уходит за спину, мимо пяток) плюс бэксайд 180 корпусом. Классический бигспин.',
      },
      fs: {
        en: 'Frontside bigspin: a frontside 360 shove-it (tail swings past your toes) with a frontside 180 body turn. Harder for most people.',
        ru: 'Фронтсайд бигспин: фронтсайд 360 шовит (хвост проходит перед тобой, мимо носков) плюс фронтсайд 180 корпусом. Большинству даётся тяжелее.',
      },
    },
  },

  // ───────────────────────── 180 kickflip ──────────────────────────
  {
    id: 'kickflip-180',
    name: '180 kickflip',
    category: 'flat',
    difficulty: 6,
    risk: 2,
    prereqs: ['kickflip', 'ollie-180'],
    sides: true,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['flat', 'kicker', 'pyramid', 'stairs', 'gap'],
    summary: {
      en: 'A kickflip while you and the board turn 180 together — the frontside or backside flip.',
      ru: 'Кикфлип, во время которого ты и доска вместе поворачиваетесь на 180, — FS-флип или BS-флип.',
    },
    steps: [
      {
        en: 'Have kickflips and 180s solid on flat first, on the side you\'re learning.',
        ru: 'Сначала добейся уверенных кикфлипов и 180 на флэте в ту сторону, которую учишь.',
      },
      {
        en: 'On grass or carpet, standing still and holding a rail: wind up, then pop, flick and turn 180 with the board. Land on it if you can.',
        ru: 'На траве или ковре, на месте, держась за перила: закрутка, потом щелчок, смах и разворот на 180 вместе с доской. Получится — вставай на неё.',
      },
      {
        en: 'Rolling slowly: wind up your shoulders before the pop, then pop, flick and turn in one motion. Catch it with your back foot first if you need to.',
        ru: 'На малой скорости: закрути плечи до щелчка, потом щелчок, смах и разворот одним движением. Если нужно, поначалу лови задней ногой.',
      },
      {
        en: 'Commit with both feet and ride away fakie, knees bent.',
        ru: 'Не сливай: обе ноги на доску, укатывайся в фейки на согнутых коленях.',
      },
      {
        en: 'Add speed and pop until it lands as easily as your 180.',
        ru: 'Добавляй скорость и щелчок, пока он не будет заходить так же легко, как обычный 180.',
      },
    ],
    mistakes: [
      {
        en: 'Flick and turn fight each other and the board flips out sideways — wind up before the pop and let your shoulders lead the whole way.',
        ru: 'Смах и разворот мешают друг другу, доску уносит в сторону — закручивайся до щелчка и веди разворот плечами до конца.',
      },
      {
        en: 'Stopping at 90 — commit to the turn and look over your shoulder for the landing.',
        ru: 'Останавливаешься на 90 — доводи разворот и ищи глазами место приземления через плечо.',
      },
      {
        en: 'Flicking too hard mid-spin — a smaller, controlled flick is much easier to catch.',
        ru: 'Слишком сильный смах во время разворота — небольшой контролируемый смах ловить намного проще.',
      },
    ],
    obstacleTips: {
      flat: {
        en: 'Learn it on smooth flat at slow speed. Get used to catching it and rolling away fakie.',
        ru: 'Учи на ровном флэте на малой скорости. Привыкни ловить доску и укатываться в фейки.',
      },
      kicker: {
        en: 'Low kicker, moderate speed. Wind up before it, pop and flick at the lip and finish the turn in the air; land on flat rolling fakie.',
        ru: 'Низкий кикер, умеренная скорость. Закрутись до кикера, щелчок и смах на краю, доворачивай в воздухе; приземляйся на флэт в фейки.',
      },
      pyramid: {
        en: 'Do it off the flat top onto the down slope and land fakie. The slope softens the landing while you dial in the rotation.',
        ru: 'Делай с верхней площадки на спуск с приземлением в фейки. Склон смягчает приземление, пока ты настраиваешь разворот.',
      },
      stairs: {
        en: 'Smallest set first, only once it\'s consistent on flat at speed. Wind up early, pop at the edge and spot the landing over your shoulder.',
        ru: 'Начни с самой маленькой лесенки и только когда трюк стабилен на флэте на скорости. Закручивайся заранее, щёлкай у края и ищи приземление через плечо.',
      },
      gap: {
        en: 'Mark the distance on flat first. Carry speed, wind up before the edge and catch it early so you land with both feet.',
        ru: 'Сначала отметь дистанцию на флэте. Держи скорость, закручивайся до края и лови доску пораньше, чтобы приземлиться обеими ногами.',
      },
    },
    sideNotes: {
      bs: {
        en: 'Backside flip: a kickflip with a backside 180, your back turning toward the direction you\'re rolling. Many find the flick and turn flow together nicely, but the landing is blind for a moment.',
        ru: 'Бэксайд флип: кикфлип с бэксайд 180, в сторону движения разворачивается спина. Многим кажется, что смах и разворот тут хорошо сочетаются, но на мгновение приземление не видно.',
      },
      fs: {
        en: 'Frontside flip: a kickflip with a frontside 180, your chest turning toward the direction you\'re rolling. You see the landing, but timing the flick with the turn usually takes longer.',
        ru: 'Фронтсайд флип: кикфлип с фронтсайд 180, в сторону движения поворачивается грудь. Приземление видно, но синхронизировать смах с разворотом обычно дольше.',
      },
    },
  },

  // ─────────────────────────── Tre flip ────────────────────────────
  {
    id: 'tre-flip',
    name: 'Tre flip',
    category: 'flat',
    difficulty: 7,
    risk: 2,
    prereqs: ['varial-kickflip', '360-shuvit'],
    sides: false,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['flat', 'kicker', 'pyramid', 'stairs', 'gap'],
    summary: {
      en: 'A kickflip mixed with a backside 360 shove-it: the board flips and spins a full 360 at once.',
      ru: 'Трешка (360 флип): кикфлип вместе с бэксайд 360 шовитом — доска одновременно флипается и делает полный оборот.',
    },
    steps: [
      {
        en: 'Get 360 shove-its and varial kickflips solid first — a tre is both of them in one.',
        ru: 'Сначала добейся уверенных 360 шовитов и варил-кикфлипов — трешка состоит из них.',
      },
      {
        en: 'On grass or carpet, standing still and holding a rail: back foot on the toe-side edge of the tail with toes hanging a little, front foot behind the front bolts, angled. Scoop hard back and around; the front foot gives only a small flick forward off the nose.',
        ru: 'На траве или ковре, на месте, держась за перила: задняя нога на краю хвоста со стороны носков, носок чуть свисает, передняя за передними болтами под углом. Сильно закрути хвост назад и вокруг; передняя нога только слегка смахивает вперёд с носа.',
      },
      {
        en: 'Same spot: let it come all the way around and catch it with both feet. Hundreds of reps here are normal.',
        ru: 'Там же: дай доске прокрутиться до конца и лови обеими ногами. Сотни повторов тут — норма.',
      },
      {
        en: 'Rolling slowly: jump high and scoop — most of the trick is in the back foot. Catch it with your back foot first if needed.',
        ru: 'На малой скорости: прыгай высоко и закручивай — почти весь трюк в задней ноге. Если нужно, сначала лови задней.',
      },
      {
        en: 'Commit: catch it with both feet and land rolling, knees bent.',
        ru: 'Не сливай: лови доску обеими ногами и приземляйся в движении на согнутых коленях.',
      },
      {
        en: 'Add speed and pop until it spins level and floats.',
        ru: 'Добавляй скорость и щелчок, пока доска не начнёт крутиться ровно и «зависать».',
      },
    ],
    mistakes: [
      {
        en: 'Too much flick, so it becomes a varial flip or double-flips — scoop harder, flick lighter.',
        ru: 'Слишком сильный смах, и выходит варил-флип или двойной флип — закручивай сильнее, смахивай легче.',
      },
      {
        en: 'Board shoots out behind you — scoop more around, less back, and jump up over the board.',
        ru: 'Доска улетает назад — закручивай больше вокруг, меньше назад, и прыгай вверх над доской.',
      },
      {
        en: 'Front foot blocks the spin — jump high and pull your knees up so the board has room.',
        ru: 'Передняя нога мешает доске — прыгай высоко и подтягивай колени, чтобы доске было где крутиться.',
      },
      {
        en: 'Shoulders open and you land sideways — keep your chest facing the same way the whole time.',
        ru: 'Плечи раскрываются, и ты приземляешься боком — держи корпус в одном направлении всё время.',
      },
    ],
    obstacleTips: {
      flat: {
        en: 'Learn it at slow speed on smooth flat. Speed doesn\'t help a tre until the scoop is dialed.',
        ru: 'Учи на малой скорости по ровному. Пока закрутка не отлажена, скорость трешке не помогает.',
      },
      kicker: {
        en: 'Low kicker, moderate speed. Scoop at the lip and let the extra air give the board time to come around; land on flat.',
        ru: 'Низкий кикер, умеренная скорость. Закручивай на краю — лишнее время в воздухе даёт доске докрутиться; приземление на флэт.',
      },
      pyramid: {
        en: 'Start off the flat top onto the down slope and lean forward as you land. Over the top comes once it\'s consistent.',
        ru: 'Начни с верхней площадки на спуск, при приземлении наклоняйся вперёд. Через верх — когда трюк станет стабильным.',
      },
      stairs: {
        en: 'Smallest set first, only once it\'s consistent on flat at speed. Scoop at the edge and catch it early — late tre catches down stairs are rough on ankles.',
        ru: 'Начни с самой маленькой лесенки и только когда трешка стабильна на флэте на скорости. Закручивай у края и лови пораньше — поздняя ловля на лесенке бьёт по голеностопу.',
      },
      gap: {
        en: 'Get the distance on flat between chalk lines first. Carry speed, pop at the edge and keep the scoop under you.',
        ru: 'Сначала возьми дистанцию на флэте между линиями мелом. Держи скорость, щёлкай у края и закручивай под собой.',
      },
    },
  },

  // ─────────────────────────── Hardflip ────────────────────────────
  {
    id: 'hardflip',
    name: 'Hardflip',
    category: 'flat',
    difficulty: 7,
    risk: 2,
    prereqs: ['kickflip', 'pop-shuvit'],
    sides: false,
    stances: ['regular', 'fakie', 'nollie', 'switch'],
    obstacles: ['flat', 'kicker', 'pyramid', 'stairs', 'gap'],
    summary: {
      en: 'A kickflip mixed with a frontside pop shove-it: the board flips up vertically between your legs.',
      ru: 'Кикфлип вместе с фронтсайд поп-шовитом: доска переворачивается вертикально между ног.',
    },
    steps: [
      {
        en: 'Get frontside pop shove-its solid and your kickflips consistent first.',
        ru: 'Сначала добейся уверенного фронтсайд поп-шовита и стабильного кикфлипа.',
      },
      {
        en: 'Turn the board through the hardflip motion with your hands so you know what it should look like.',
        ru: 'Покрути доску руками, повторяя движение хардфлипа, чтобы понимать, как она должна вращаться.',
      },
      {
        en: 'On grass or carpet, standing still and holding a rail: back foot toward the heel-side edge of the tail, front foot just behind the front bolts. Pop hard and push the tail forward like a frontside pop shove-it while the front foot gives a short flick forward off the nose.',
        ru: 'На траве или ковре, на месте, держась за перила: задняя нога ближе к краю хвоста со стороны пяток, передняя сразу за передними болтами. Сильно щёлкни и толкни хвост вперёд, как во фронтсайд поп-шовите, а передней ногой коротко смахни вперёд с носа.',
      },
      {
        en: 'Same spot: jump high and spread your knees so the board can pass between your legs, then catch it.',
        ru: 'Там же: прыгай высоко и разводи колени, чтобы доска прошла между ног, потом лови её.',
      },
      {
        en: 'Rolling slowly: commit with both feet. The back foot does most of the work; the front foot flicks and gets out of the way.',
        ru: 'На малой скорости: не сливай, обе ноги на доску. Основную работу делает задняя нога, передняя смахивает и уходит с дороги.',
      },
      {
        en: 'Add speed and pop until it lands clean and rolls away straight.',
        ru: 'Добавляй скорость и щелчок, пока он не начнёт заходить чисто и ты не будешь укатываться ровно.',
      },
    ],
    mistakes: [
      {
        en: 'Board hits your front leg — flick, then lift your front leg up and out of the way right away.',
        ru: 'Доска бьёт по передней ноге — после смаха сразу поднимай переднюю ногу и убирай её с дороги.',
      },
      {
        en: 'It turns into a messy kickflip — push the tail forward harder; the frontside shove is the main move.',
        ru: 'Выходит кривой кикфлип — толкай хвост вперёд сильнее, главное тут фронтсайд-толчок.',
      },
      {
        en: 'Board flips out to the side away from you — keep the flick short and forward and jump straight up over the board.',
        ru: 'Доску уносит в сторону от тебя — смахивай коротко и вперёд и прыгай строго вверх над доской.',
      },
    ],
    obstacleTips: {
      flat: {
        en: 'Learn it at slow speed on smooth flat. Wear shin guards — hardflips love front shins.',
        ru: 'Учи на малой скорости по ровному. Надень щитки на голени — хардфлип любит бить по передней ноге.',
      },
      kicker: {
        en: 'Low kicker, moderate speed. Pop and push at the lip; the extra air gives the board time to come back down flat before you catch it. Land on flat.',
        ru: 'Низкий кикер, умеренная скорость. Щелчок и толчок хвоста на краю; лишнее время в воздухе даёт доске выровняться до того, как ты её поймаешь. Приземление на флэт.',
      },
      pyramid: {
        en: 'Do it off the flat top onto the down slope first and lean forward on the landing. Then try it over the top.',
        ru: 'Сначала делай с верхней площадки на спуск и наклоняйся вперёд при приземлении. Потом пробуй через верх.',
      },
      stairs: {
        en: 'Smallest set first, only once it\'s consistent on flat at speed. Pop at the edge and get your front leg out of the way early.',
        ru: 'Начни с самой маленькой лесенки и только когда трюк стабилен на флэте на скорости. Щёлкай у края и пораньше убирай переднюю ногу с дороги.',
      },
      gap: {
        en: 'Get the distance on flat between chalk lines first. Carry speed, pop at the edge and catch it early.',
        ru: 'Сначала возьми дистанцию на флэте между линиями мелом. Держи скорость, щёлкай у края и лови доску пораньше.',
      },
    },
  },

  // ─────────────────────────── Manual ──────────────────────────────
  {
    id: 'manual',
    name: 'Manual',
    category: 'manual',
    difficulty: 2,
    risk: 1,
    prereqs: [],
    sides: false,
    stances: ['regular', 'fakie', 'switch'],
    obstacles: ['flat', 'manualpad'],
    summary: {
      en: 'Balance on your back wheels and roll without letting the tail touch the ground.',
      ru: 'Баланс на задних колёсах: едешь, не касаясь хвостом земли.',
    },
    steps: [
      {
        en: 'On grass or carpet, standing still and holding a rail: back foot over the back bolts (not on the tip of the tail), front foot just behind the front bolts. Lean back slowly until you find the balance point.',
        ru: 'На траве или ковре, на месте, держась за перила: задняя нога над задними болтами (не на самом краю хвоста), передняя сразу за передними болтами. Медленно отклоняйся назад, пока не найдёшь точку баланса.',
      },
      {
        en: 'Rolling slowly on smooth flat: lift the front wheels for a second, then set them down. Arms out, eyes ahead. If you tip too far, just step off the back.',
        ru: 'На малой скорости по ровному: оторви передние колёса на секунду и опусти. Руки в стороны, взгляд вперёд. Если заваливаешься назад — просто сойди с доски назад.',
      },
      {
        en: 'Find the sweet spot and hold it longer, using light front-foot pressure to keep the tail off the ground. Knees bent, hips over the back truck.',
        ru: 'Найди точку баланса и держи дольше, лёгким давлением передней ноги не давая хвосту коснуться земли. Колени согнуты, бёдра над задней подвеской.',
      },
      {
        en: 'Pick two cracks a few meters apart and manual from one to the other. Then stretch the distance.',
        ru: 'Выбери две трещины в паре метров друг от друга и держи мануал от одной до другой. Потом увеличивай дистанцию.',
      },
      {
        en: 'Work on the exit: set the nose down smoothly and roll away. Then try it at a bit more speed.',
        ru: 'Отработай выход: плавно опусти нос и укатывайся. Потом пробуй на скорости побольше.',
      },
    ],
    mistakes: [
      {
        en: 'Tail keeps scraping — your back foot is too far back or you\'re leaning too much; move it onto the bolts and lean less.',
        ru: 'Хвост постоянно чиркает — задняя нога слишком далеко или ты слишком отклоняешься; поставь её на болты и отклоняйся меньше.',
      },
      {
        en: 'Board shoots out from under you — you\'re throwing your shoulders back; keep your chest over the back truck and knees bent.',
        ru: 'Доска вылетает из-под ног — ты заваливаешь плечи назад; держи корпус над задней подвеской, колени согнуты.',
      },
      {
        en: 'Stiff legs, so you can\'t correct — keep your knees soft and make small adjustments with the front foot.',
        ru: 'Прямые ноги, и нечем корректировать — держи колени мягкими и подруливай баланс передней ногой.',
      },
      {
        en: 'Staring at the board — look ahead at where you want the manual to end.',
        ru: 'Смотришь на доску — смотри вперёд, туда, где мануал должен закончиться.',
      },
    ],
    obstacleTips: {
      flat: {
        en: 'Learn it here at slow to medium speed. Once you have the feel, a bit more speed actually makes balancing easier.',
        ru: 'Учи здесь на малой или средней скорости. Когда появится чувство баланса, чуть больше скорости даже помогает держать мануал.',
      },
      manualpad: {
        en: 'Pick a low, long pad. Ollie up, roll across and ollie off a few times first; then ollie up straight into a manual, hold it to the end and drop off.',
        ru: 'Выбери низкий длинный пад. Сначала несколько раз заскочи олли, прокатись по нему и спрыгни; потом заезжай олли сразу в мануал, держи до края и скатывайся вниз.',
      },
    },
  },

  // ───────────────────────── Nose manual ───────────────────────────
  {
    id: 'nose-manual',
    name: 'Nose manual',
    category: 'manual',
    difficulty: 3,
    risk: 1,
    prereqs: ['manual'],
    sides: false,
    stances: ['regular', 'fakie', 'switch'],
    obstacles: ['flat', 'manualpad'],
    summary: {
      en: 'Balance on your front wheels and roll without letting the nose touch the ground.',
      ru: 'Баланс на передних колёсах: едешь, не касаясь носом земли.',
    },
    steps: [
      {
        en: 'On grass or carpet, standing still and holding a rail: front foot over the front bolts, back foot just in front of the back bolts. Lean forward slowly until the back wheels lift.',
        ru: 'На траве или ковре, на месте, держась за перила: передняя нога над передними болтами, задняя сразу перед задними болтами. Медленно наклоняйся вперёд, пока задние колёса не оторвутся.',
      },
      {
        en: 'Rolling slowly: shift your weight onto the front foot and lift the back wheels for a second, then set them down. If you tip too far, step off forward.',
        ru: 'На малой скорости: перенеси вес на переднюю ногу, оторви задние колёса на секунду и опусти. Если заваливаешься вперёд — сойди с доски вперёд.',
      },
      {
        en: 'Hold it longer: hips over the front truck, small corrections with light back-foot pressure.',
        ru: 'Держи дольше: бёдра над передней подвеской, мелкие поправки лёгким давлением задней ноги.',
      },
      {
        en: 'Nose manual between two cracks on flat, then stretch the distance.',
        ru: 'Держи ноуз-мануал от одной трещины до другой на флэте, потом увеличивай дистанцию.',
      },
      {
        en: 'Clean exit: put the back wheels down smoothly and roll away. Then add some speed.',
        ru: 'Чистый выход: плавно опусти задние колёса и укатывайся. Потом добавь скорости.',
      },
    ],
    mistakes: [
      {
        en: 'Nose scrapes — front foot too far forward or too much lean; move it back onto the bolts.',
        ru: 'Нос чиркает — передняя нога слишком далеко или слишком сильный наклон; сдвинь её назад, на болты.',
      },
      {
        en: 'Leaning only with your shoulders — move your hips forward over the front truck, not just your upper body.',
        ru: 'Наклоняешься только плечами — выводи над передней подвеской бёдра, а не один корпус.',
      },
      {
        en: 'Staring at the nose — eyes ahead; it keeps your weight from pitching forward.',
        ru: 'Смотришь на нос — смотри вперёд, так вес не будет заваливаться вперёд.',
      },
    ],
    obstacleTips: {
      flat: {
        en: 'Learn it here slowly. It usually feels sketchier than a manual at first, so keep the speed low until the balance point feels natural.',
        ru: 'Учи здесь медленно. Поначалу он обычно ощущается страшнее мануала, так что держи скорость низкой, пока баланс не станет естественным.',
      },
      manualpad: {
        en: 'Low, long pad first. Ollie up and roll across a few times, then ollie up and press straight into the nose manual with your weight slightly forward; hold it to the end and roll off.',
        ru: 'Сначала низкий длинный пад. Несколько раз заскочи олли и прокатись, потом заезжай олли и сразу дави в ноуз-мануал, вес чуть вперёд; держи до края и скатывайся.',
      },
    },
  },
];

const RU_COMMON_NAMES: Record<string, string> = {
  'Jade Plant': 'Толстянка (денежное дерево)',
  'Avocado Seed Propagation': 'Авокадо из косточки',
  'Swiss Cheese Plant': 'Монстера деликатесная',
  'Swiss Cheese Plant (Monstera)': 'Монстера деликатесная',
  'Fiddle Leaf Fig': 'Фикус лировидный',
  'Snake Plant': 'Сансевиерия',
  'Peace Lily': 'Спатифиллум',
  'Spider Plant': 'Хлорофитум',
  'Golden Pothos': 'Эпипремнум золотистый',
  'Aloe Vera': 'Алоэ вера',
  'Rosette Echeveria': 'Эхеверия (каменная роза)',
  'Custom Plant': 'Моё растение',
};

const RU_LOCATIONS: Record<string, string> = {
  'South Living Room Sill': 'Южный подоконник в гостиной',
  'East Kitchen Window': 'Восточное окно на кухне',
  'Kitchen Bright Window': 'Светлое окно на кухне',
  'Kitchen East Counter': 'Восточная столешница на кухне',
  'East Living Room Corner': 'Восточный угол гостиной',
  'Study Corner Moss Pole': 'Угол кабинета у опоры со мхом',
  'Shady Desk Shelf': 'Затенённая полка у стола',
  'Sunny Patio / Balcony': 'Солнечный балкон / патио',
  'Sunny Windowsill': 'Солнечный подоконник',
  'Custom Spot': 'Своё место',
  'Living Room': 'Гостиная',
  Bedroom: 'Спальня',
  Kitchen: 'Кухня',
  Balcony: 'Балкон',
  Patio: 'Патио',
  'Unspecified Spot': 'Место не указано',
  'New York, United States': 'Нью-Йорк, США',
};

const RU_SEED_TEXT: Record<string, string> = {
  // Seeded baseline care specs & guardrails
  'Bright direct to strong indirect sun (4–6 hrs daily)':
    'Яркий прямой или интенсивный рассеянный свет (4–6 ч в день)',
  '50% pumice/perlite + 50% sifted cactus compost in an unglazed terracotta pot.':
    '50% пемзы/перлита + 50% грунта для кактусов в неглазурованном терракотовом горшке.',
  'Crassulaceae Guardrail: Never mist leaves or water on a shallow schedule. Wait for 100% soil dry-back between deep soakings.':
    'Защита толстянковых: никогда не опрыскивайте листья и не поливайте понемногу. Ждите 100% просыхания грунта между обильными поливами.',
  'Bright indirect warmth (20–25°C) away from cold drafts':
    'Яркий рассеянный свет и тепло (20–25°C), без холодных сквозняков',
  'Clean oxygenated water suspension until taproot reaches 10 cm, then pot into 60% potting mix + 40% perlite.':
    'Чистая отстоянная вода до длины стержневого корня 10 см, затем пересадка в 60% грунта + 40% перлита.',
  'Keep the top half of the seed above the waterline and swap water every 5 days to maintain dissolved oxygen.':
    'Держите верхнюю половину косточки над водой и меняйте воду каждые 5 дней для притока кислорода.',
  'Bright indirect light (east or filtered south window)':
    'Яркий рассеянный свет (восточное или притенённое южное окно)',
  'Chunky aroid mix: 40% pine bark, 30% perlite, 30% coco coir + worm castings.':
    'Рыхлый грунт для ароидных: 40% сосновой коры, 30% перлита, 30% кокосового субстрата и биогумус.',
  'Allow the top 5 cm of chunky aroid mix to dry between deep waterings.':
    'Давайте верхним 5 см грунта просохнуть между обильными поливами.',
  'Bright indirect light': 'Яркий рассеянный свет',
  'Well-draining indoor potting mix':
    'Рыхлый дренированный грунт для комнатных растений',
  'Check top 2 inches of soil before watering.':
    'Проверяйте верхние 5 см почвы перед поливом.',

  // Seeded pet safety details
  'Unknown glycosides / saponins': 'Гликозиды / сапонины',
  'Toxic to cats and dogs if ingested; can cause vomiting, lethargy, and incoordination.':
    'Токсично для кошек и собак при проглатывании; может вызывать рвоту, вялость и нарушение координации.',
  'Persin (leaves, bark, skin, and pit)':
    'Персин (листья, кора, кожура и косточка)',
  'Keep pit and foliage out of reach of pets and small children; persin can cause GI upset and myocardial stress in animals.':
    'Держите косточку и листья вдали от питомцев и детей; персин опасен для ЖКТ и сердца животных.',
  'Insoluble calcium oxalate crystals':
    'Нерастворимые кристаллы оксалата кальция',
  'Chewing leaves or stems causes immediate oral irritation, drooling, and swelling in cats, dogs, and children.':
    'При разжёвывании листьев или стеблей вызывает раздражение слизистой, слюнотечение и отёк у животных и детей.',

  // Seeded health assessments
  'Two lower leaves showing mild yellowing & edema spots after back-to-back waterings':
    'На двух нижних листьях лёгкое пожелтение и следы отёка после частых поливов',
  'Slight internodal stretching (1.8 cm spacing) suggesting it wants stronger direct sun':
    'Лёгкое вытягивание междоузлий (1,8 см) — растению нужно больше прямого солнца',
  'Cross-referencing your photo with two watering logs in the past 12 days indicates mild rhizosphere moisture excess. Because Crassula ovata stores water in fleshy obovate leaves, it needs a longer dry-back period and brighter direct light.':
    'Сопоставление фото с двумя поливами за последние 12 дней указывает на лёгкий избыток влаги в корнях. Поскольку Crassula ovata запасает воду в мясистых листьях, ей нужна более долгая просушка и более яркий прямой свет.',
  'Do the bottom leaves feel firm or soft/translucent when gently pinched?':
    'Нижние листья на ощупь плотные или мягкие/полупрозрачные при лёгком нажатии?',
  'Is the bottom third of the terracotta pot completely dry when checked with a wooden skewer?':
    'Нижняя треть терракотового горшка полностью сухая при проверке деревянной палочкой?',
  'Hold off on watering for the full 16-day interval until 100% of the gritty mix is bone-dry.':
    'Воздержитесь от полива на весь 16-дневный интервал до 100% просыхания грунта.',
  'Prevents root hypoxia and lets swollen parenchyma cells rebalance.':
    'Предотвращает кислородное голодание корней и нормализует тургор тканей.',
  'Shift 25 cm closer to the unobstructed South window pane for 4+ hours of direct sun.':
    'Передвиньте на 25 см ближе к южному окну для 4+ часов прямого солнечного света.',
  'Tightens internode spacing and brings out healthy red leaf margins.':
    'Уменьшает вытягивание побегов и возвращает здоровый красноватый кант листьев.',
  'Do NOT mist foliage; use only the "Soak and Dry" bottom-soak or soil drench method.':
    'НЕ опрыскивайте листья; используйте только метод глубокого пролива с полной просушкой.',
  'Crassulaceae guardrail against foliar fungal rot.':
    'Защита толстянковых от грибковой гнили листьев.',
  'Crassulaceae Guardrail Active: Misting & shallow watering disabled; 16-day Soak-and-Dry interval enforced.':
    'Защита толстянковых активна: опрыскивание и поверхностный полив отключены; установлен 16-дневный цикл просушки.',

  'Vigorous 9.5 cm creamy-white primary taproot with secondary lateral root primordia':
    'Крепкий стержневой корень 9,5 см с развитыми боковыми корешками',
  'Healthy 12 cm apical stem shoot with 4 bronze-green juvenile leaves unfurling':
    'Здоровый побег 12 см с 4 молодыми бронзово-зелёными листьями',
  'Your Persea americana seed propagation is in peak condition. Root elongation and apical shoot emergence are synchronized with zero signs of bacterial sliminess.':
    'Ваш черенок авокадо (Persea americana) в отличном состоянии. Рост корня и побега гармоничен, признаков загнивания нет.',
  'Are you planning to transition this sapling into an aerated perlite/soil terracotta pot within the next 2 weeks?':
    'Планируете ли вы пересадить саженец в рыхлый грунт с перлитом в ближайшие 2 недели?',
  'Swap propagation jar water with fresh room-temperature filtered water to replenish dissolved oxygen.':
    'Замените воду в банке на свежую фильтрованную комнатной температуры для притока кислорода.',
  'Water renewal is due every 5 days to prevent hypoxic root tip browning.':
    'Обновление воды каждые 5 дней предотвращает потемнение кончиков корней.',
  'Pinch the top growth tip once the stem reaches 18 cm to encourage lateral branching.':
    'Прищипните верхушку, когда стебель достигнет 18 см, для стимуляции ветвления.',
  'Breaks apical dominance for a sturdier, multi-branched canopy.':
    'Формирует более крепкую и пышную крону.',

  'New fenestrated leaf with 6 inner perforations hardened off cleanly':
    'Новый резной лист с 6 перфорациями полностью окреп',
  'Aerial roots actively anchoring into coco coir pole':
    'Воздушные корни активно цепляются за кокосовую опору',
  'Strong photosynthetic vigor and healthy petiole turgor. Ready for its routine 8-day deep drench.':
    'Отличный тонус листьев и крепкие черешки. Растение готово к плановому обильному поливу раз в 8 дней.',
  'Water thoroughly until 15% runoff drains from the bottom hole, then empty the catch saucer.':
    'Обильно полейте до выхода ~15% воды из дренажного отверстия, затем слейте воду из поддона.',
  'Scheduled 8-day hydration cycle is due today.':
    'Сегодня день планового 8-дневного полива.',

  // Seeded notebook timeline entries
  'AI Health & Condition Scan': 'ИИ-диагностика состояния',
  'Detected mild moisture stress on two lower leaves after two close waterings. Adjusted watering interval to 16 days with Crassulaceae Soak-and-Dry guardrails.':
    'Обнаружен лёгкий избыток влаги на двух нижних листьях после частых поливов. Интервал полива скорректирован до 16 дней.',
  'Top Watered (200 ml)': 'Верхний полив (200 мл)',
  'Watered slightly early before weekend trip; top 3 cm was dry but bottom of terracotta pot still held faint moisture.':
    'Полив чуть раньше графика перед поездкой; верхние 3 см были сухими, но на дне горшка ещё оставалась влага.',
  'Deep Bottom Soak (Soak & Dry)': 'Глубокий нижний полив (пролив и просушка)',
  'Bottom-soaked terracotta pot for 15 minutes after 14 days of complete dryness. Leaves plumped up within 24 hours.':
    'Нижний полив терракотового горшка в течение 15 минут после 14 дней полной просушки. Листья восстановили упругость за сутки.',
  'Repotted into 14 cm Unglazed Terracotta':
    'Пересадка в терракотовый горшок 14 см',
  'Upgraded from plastic nursery pot to breathable terracotta with 50% pumice and 50% cactus soil.':
    'Пересадка из пластикового горшка в дышащую терракоту (50% пемзы и 50% грунта для кактусов).',
  'Milestone: 4 Juvenile Leaves Unfurled':
    'Веха: раскрылись 4 молодых листа',
  'Apical shoot reached 12.0 cm and expanded 4 glossy bronze-green leaves. Taproot measured at 9.5 cm with healthy white lateral roots.':
    'Побег достиг 12,0 см и раскрыл 4 глянцевых листа. Длина стержневого корня — 9,5 см, есть здоровые боковые корешки.',
  'Propagation Reservoir Water Change': 'Замена воды в ёмкости для черенкования',
  'Replaced glass vessel water with fresh filtered water at 22°C; rinsed seed coat gently.':
    'Заменена вода в стеклянной ёмкости на свежую фильтрованную (22°C); аккуратно промыта косточка.',
  'Milestone: Apical Stem Shoot Emerged': 'Веха: появился верхушечный побег',
  'Plumule shoot broke through the top cleft of the split avocado pit! Taproot is now 5.8 cm long.':
    'Росток пробился через верхнюю трещину косточки авокадо! Длина стержневого корня — 5,8 см.',
  'Milestone: Vertical Pit Fissure & Taproot Tip':
    'Веха: трещина косточки и кончик корня',
  'Seed split cleanly down the seam after 14 days in damp paper towel bag; transferred to glass propagation vessel with 2 cm root submerged.':
    'Косточка треснула по шву через 14 дней во влажной салфетке; перенесена в стеклянную ёмкость (корень 2 см в воде).',
  'Deep Drench + Liquid Kelp': 'Обильный полив + экстракт водорослей',
  'Watered with 600 ml filtered water + 1/4 strength seaweed extract until runoff.':
    'Полив 600 мл фильтрованной воды с 1/4 дозы экстракта водорослей до дренажа.',
  'Guided Aerial Root into Moss Pole':
    'Воздушный корень направлен в опору со мхом',
  'Tucked the longest 18 cm aerial root into the damp sphagnum pole with velcro plant tape.':
    'Закреплён самый длинный воздушный корень (18 см) на влажной опоре со мхом садовой лентой.',
};

/**
 * Translate known default plant common names when Russian is active.
 */
export function localizeCommonName(name: string, language: string): string {
  if (!language.startsWith('ru')) return name;
  return RU_COMMON_NAMES[name.trim()] ?? name;
}

/**
 * Translate known default room/location/city names when Russian is active.
 */
export function localizeLocation(location: string, language: string): string {
  if (!language.startsWith('ru')) return location;
  return RU_LOCATIONS[location.trim()] ?? location;
}

/**
 * Translate known seeded botanical notes, care specs, pet safety details,
 * and timeline logs when Russian is active; user-authored text passes through untouched.
 */
export function localizeSeedText(text: string, language: string): string {
  if (!language.startsWith('ru')) return text;
  return RU_SEED_TEXT[text.trim()] ?? text;
}

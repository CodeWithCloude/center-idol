// Art list for Gemini. id = file name in assets/img. ref = portraits attached so faces stay the same.
export const STYLE = 'STYLE: Polished semi-realistic Korean webtoon (manhwa) illustration for a game. Clean thin line art, soft cel shading with gentle gradients, natural adult proportions, tall and slender figures, moderately sized eyes. Dark navy night palette with neon pink and violet stage-light accents, cinematic composition, rich detailed background. Original fictional characters only, not resembling any real person. No text, no captions, no watermark, no logo.';
const ME = 'the protagonist Haneul, a slender young Korean woman about 20 years old with long straight black hair, soft see-through bangs and dark brown eyes';
const KEEP = ' The attached image shows her face and hair: keep the same face, hair and art style, but draw a completely new scene, pose and outfit.';
const WIDE = ' Wide landscape image, aspect ratio 16:9. Every person is drawn completely with a normal detailed face.';
const SQ = ' Square image, aspect ratio 1:1. Bust portrait from the chest up, facing the viewer, soft blurred stage lights in pink and violet behind her. Single character. Face completely clean: no moles, no marks.';

const scene = (id, text, ref = ['me']) => ({ id, ref, prompt: `${STYLE}\n\nSCENE: ${text}${ref.includes('me') ? KEEP : ''}${WIDE}` });

export const PORTRAITS = [
  { id: 'me', ref: [], prompt: `${STYLE}\n\nPORTRAIT: ${ME}. She wears a plain grey practice hoodie. Calm determined look, lips closed.${SQ}` },
  { id: 'queen', ref: [], prompt: `${STYLE}\n\nPORTRAIT: Yoon Seora, an elegant Korean woman about 27 years old, the top star of an idol agency. Long wavy ash-brown hair, cool confident gaze, faint smile, pearl earrings, white satin stage blazer.${SQ}` },
  { id: 'ace', ref: [], prompt: `${STYLE}\n\nPORTRAIT: Kang Mirae, a Korean woman about 20 years old, the ace idol trainee. Sharp chin-length black bob with wine-red inner color, sharp eyes, one eyebrow slightly raised, confident smirk, black cropped leather jacket.${SQ}` },
  { id: 'friend', ref: [], prompt: `${STYLE}\n\nPORTRAIT: Han Dabin, a Korean woman about 20 years old, a friendly idol trainee. Shoulder-length warm brown hair tied in a low ponytail, round gentle eyes, warm open smile, pastel yellow sweatshirt.${SQ}` },
];

export const SCENES = [
  scene('title', `${ME} stands at the center of a huge dark concert arena, seen from a low angle, her body turned away and looking back over her shoulder at the viewer, holding a microphone, in a glittering white and pink stage outfit. Behind her a sea of pink and violet lightsticks and crossing spotlight beams.`),
  scene('intro', `An idol practice room with a full mirror wall, wooden floor and cold fluorescent light. ${ME}, in a grey hoodie and black leggings, puts one duffel bag down in the corner. In the mirror, several other trainee girls stretch and practice. All of them are young women, no men.`),
  scene('ev-evalweek', `Monthly trainee evaluation. ${ME} stands alone in the middle of a practice room under harsh light, in a white t-shirt and black training pants, hands at her sides. In the foreground, seen from behind, three executives in dark suits sit at a long table with clipboards.`),
  scene('ev-survival', `A TV survival audition show studio: a huge triangular stage with rows of trainee girls in matching white shirts and pleated grey skirts, camera cranes and blinding lights above. ${ME} stands in the front row looking up at the lights. All contestants are young women.`),
  scene('ev-diet', `A small dorm kitchen at dawn. ${ME}, in an oversized t-shirt, sits at the table with her chin on her hand, looking at a small plate with one sweet potato and two boiled eggs. A bathroom scale lies on the floor nearby.`),
  scene('ev-injury', `A practice room late at night. ${ME} sits on the wooden floor in training clothes, wrapping a bandage around her swollen ankle, an ice pack and a water bottle beside her, her reflection in the mirror wall, dark window.`),
  scene('ev-friendhelp', `Outside a trainee dorm entrance at night under one street lamp. Han Dabin, a young woman with a brown low ponytail and a pastel yellow sweatshirt, stands holding her bag strap with both hands and looking at the ground. ${ME} stands facing her in the doorway in a grey hoodie. The second attached image shows Dabin: keep her face and hair.`, ['me', 'friend']),
  scene('ev-bully', `A dark dorm room at night. ${ME} sits on her bed hugging her knees, her face lit only by the phone in her hand, pale blue light, many small glowing notification bubbles without any readable text floating around the phone.`),
  scene('ev-fancam', `A music show stage. ${ME} is caught mid-dance in a glittering pink stage outfit, hair flying, a spotlight on her. In the foreground the audience holds up many phones, each phone screen showing her small figure.`),
  scene('ev-dating', `A paparazzi shot at night outside a small restaurant, with a dark lens vignette and a camera flash glare. ${ME}, wearing a black cap and a long beige coat, walks beside a tall man in a dark coat who is seen from behind. Wet street, warm restaurant light.`),
  scene('ev-variety', `A bright colorful TV variety show set with big studio lights. ${ME}, in a pastel blouse, sits on a guest sofa laughing with her hand over her mouth, while a male host in a loud checkered suit points at her with cue cards in his hand.`),
  scene('ev-conflict', `A recording studio hallway with soundproof doors and dim lights. ${ME} holds a sheet of paper and faces Kang Mirae, a young woman with a sharp black bob with wine-red inner color and a black leather jacket, who leans against the wall with her arms crossed. Tense mood. The second attached image shows Mirae: keep her face and hair.`, ['me', 'ace']),
  scene('ev-cf', `A glass meeting room at night. A businessman in a grey suit sits on one side of the table, seen from the side, sliding a contract and a thick envelope across the glass table. ${ME} sits opposite him in a neat blouse, looking down at the papers and hesitating.`),
  scene('ev-sasaeng', `A dorm corridor at night, eerie mood. ${ME}, in pajamas, looks out through a slightly opened door at a white envelope lying on the floor. The long shadow of a person stretches along the corridor wall from around the corner.`),
  scene('ev-charity', `A flood relief shelter inside a school gym. ${ME}, in a yellow raincoat and rubber boots, hands a box of supplies to an elderly woman with both hands. Volunteers carry boxes and blankets in the background, rain on the high windows.`),
  scene('ev-acting', `A TV drama film set at night. ${ME}, in a beige trench coat, stands on her mark under a street-lamp prop, while in the foreground a film camera, a boom microphone and a crew member holding a clapperboard frame the shot.`),
  scene('ev-tour', `Backstage corridor of a world tour. ${ME} sits exhausted on a black flight case in her stage outfit, a towel around her neck and in-ear monitors hanging from her collar, a water bottle in her hand, while tour staff hurry past with equipment.`),
  scene('ev-cafe', `A quiet hometown street corner at sunset. A small empty cafe with warm light in its window and a blank lease sign hanging on the door. ${ME}, in a cap and a casual jacket, stands outside looking in through the window.`),
  scene('ev-renewal', `An agency executive office at dusk with a city skyline behind the window. In the foreground a contract and a fountain pen lie on a large desk. A woman executive in her fifties sits behind the desk with her hands folded. ${ME} stands in front of the desk in a smart casual outfit.`),
  scene('end-legend', `${ME}, now in her early thirties, stands on a grand award stage in a white gown holding a golden trophy, golden confetti falling, giant screens behind her and a sea of lightsticks.`),
  scene('end-national', `A big city crossing at night with huge building billboards that all show the same idol portrait of ${ME}. In the foreground, seen from behind, she herself stands in the crowd on the crosswalk in a cap and coat, looking up at the billboards.`),
  scene('end-label', `${ME}, now in her early thirties in a smart navy blazer, sits behind a long table in a practice room with a pen and clipboard, watching a teenage trainee girl perform in front of the mirror wall.`),
  scene('end-actor', `A film awards red carpet at night. ${ME}, now in her early thirties, in an elegant black dress, turns to wave while rows of photographers fire camera flashes behind a barrier.`),
  scene('end-top', `The end of a sold-out anniversary concert in a concert hall. ${ME}, in a sparkling stage dress, bows deeply holding a bouquet, fans holding banners and lightsticks, warm golden light.`),
  scene('end-center', `A five-member girl group in their final pose on stage under pink lights. ${ME} stands in the center front, the four other members posed around her. All of them are young women, no men.`),
  scene('end-steady', `A small cozy fan-sign event. ${ME}, in a soft cardigan, sits at a table signing an album and smiling at a young woman fan, a small birthday cake with candles on the table, a few fans waiting in line.`),
  scene('end-obscure', `A small bare rented room in afternoon light. ${ME}, in a plain sweater, kneels on the floor folding a sparkling stage outfit into a cardboard box, job magazines and a laptop on the floor.`),
  scene('end-retire', `A small corner cafe in the morning sun. ${ME}, in an apron with her hair tied back, stands behind the counter pouring milk into a latte and smiling, plants on the shelves, two regular customers at a window table.`),
  scene('end-neverdebut', `Dusk in autumn outside an idol agency building. ${ME}, in a padded jacket with one duffel bag over her shoulder, walks away and glances back up at the lit practice room windows, fallen leaves on the pavement.`),
  scene('end-dropped', `An emptied dorm room with bare bunk beds. ${ME}, in a hoodie, carries a cardboard box out through the door, a key card left alone on the empty desk, afternoon light through the window.`),
  scene('end-faded', `A quiet TV station waiting room. ${ME} sits alone in front of a makeup mirror with half of its bulbs off, her phone lying face-down on the table, an empty wall calendar behind her.`),
  scene('end-shelved', `An empty dark practice room, the lights off except a green exit sign. ${ME} stands alone in training clothes holding her phone, her dim reflection in the mirror wall, dust in the air.`),
  scene('end-scandal', `Night outside an agency building. ${ME}, in a black cap and a black mask with her head lowered, walks through a crowd of reporters who push cameras and microphones toward her, harsh camera flashes.`),
  scene('end-collapse', `A hospital room at night. ${ME} lies in a hospital bed with an IV drip, looking out of the window at the city where a concert billboard glows, a sparkling stage outfit hanging over the chair beside the bed.`),
];

// ---- extra content set ----
PORTRAITS.push(
  { id: 'reporter', ref: [], prompt: `${STYLE}\n\nPORTRAIT: Baek Juwon, a Korean man about 35 years old, an entertainment news reporter. Short neat black hair, thin metal glasses, sharp tired eyes, slight knowing smile, dark trench coat, a camera strap on his shoulder. Square image, aspect ratio 1:1. Bust portrait from the chest up, facing the viewer, soft blurred city night lights behind him. Single character.` },
  { id: 'junior', ref: [], prompt: `${STYLE}\n\nPORTRAIT: Seo Ain, a Korean woman about 19 years old, a rising rookie idol. Black hair in two high buns with pink tips, big bright eyes, wide fearless smile, white and pink varsity jacket.${SQ}` },
);
SCENES.push(
  scene('end-global', `${ME}, now in her early thirties, performs in a huge open-air stadium in a foreign city at night, foreign skyline behind the stage, a crowd of people of many nationalities holding lightsticks and flags, fireworks.`),
  scene('end-producer', `A recording studio control room. ${ME}, now in her early thirties in a casual sweater and headphones around her neck, sits at the mixing console and gives a thumbs up through the glass to three young women singers in the recording booth.`),
  scene('end-mc', `A bright weekend TV music show stage, the big screens show only abstract colorful shapes and no words. ${ME}, now in her early thirties in an elegant host dress, stands at the center holding a cue card and a microphone, smiling at the camera, audience seats and studio lights behind her.`),
  scene('end-musical', `A grand theater stage during a musical. ${ME}, now in her early thirties in a period costume gown, sings with one arm stretched out under a single warm spotlight, red curtains and the orchestra pit in front.`),
  scene('end-duo', `A cozy winter concert stage with snow-like lights. ${ME} and Han Dabin, a woman with a brown low ponytail, sit side by side on stools with microphones and one acoustic guitar, laughing at each other. The second attached image shows Dabin: keep her face and hair.`, ['me', 'friend']),
  scene('end-trainer', `An idol practice room with a mirror wall. ${ME}, now in her early thirties in a tracksuit with her hair tied back, gently corrects the arm position of a teenage trainee girl while other trainee girls watch. All of them are women.`),
  scene('end-abroad', `A morning street in a foreign university town with old brick buildings and autumn trees. ${ME}, in a coat and scarf with a backpack and a notebook of sheet music under her arm, walks to class smiling, no mask, students of many nationalities around.`),
  scene('end-wedding', `A small garden wedding in soft afternoon light. ${ME}, in a simple white wedding dress holding a small bouquet, laughs while four women friends in pastel dresses throw flower petals. The groom stands beside her seen from behind.`),
  scene('end-disband', `A small Korean restaurant at night. ${ME} and four other young women, the members of her group, sit around a table with grilled meat and drinks, some smiling, one wiping her eyes, a last dinner together. All of them are young women.`),
  scene('end-freedom', `The steps of a courthouse in daylight. ${ME}, in a neat black suit, walks down the steps holding a folder, calm faint smile, a woman lawyer beside her, reporters with microphones waiting at the bottom.`),
  scene('end-blacklist', `A dark empty TV station corridor. ${ME}, in a plain coat, stands in front of a closed studio door with a red ON AIR lamp glowing above it, seen from the side, her shadow long on the floor.`),
);

// ---- event pack images (one per event in src/data/packs) ----
const R = {
  queen: 'Yoon Seora, an elegant woman about 27 with long wavy ash-brown hair',
  ace: 'Kang Mirae, a young woman with a sharp black bob with wine-red inner color',
  friend: 'Han Dabin, a young woman with a brown low ponytail',
  reporter: 'Baek Juwon, a man about 35 with short black hair, thin metal glasses and a dark trench coat',
  junior: 'Seo Ain, a young woman about 19 with black hair in two high buns with pink tips',
};
const ev = (id, text) => scene('ev-' + id, text);
const ev2 = (id, who, text) => scene('ev-' + id, `${text(R[who])} The second attached image shows ${R[who].split(',')[0]}: keep that face and hair.`, ['me', who]);
SCENES.push(
  // trainee
  ev('roommate', `A trainee dorm room at night with bunk beds and moonlight. ${ME}, in pajamas, sits on the edge of the lower bunk looking up at the top bunk, where another young woman lies turned to the wall under a blanket.`),
  ev('vocalcoach', `A small vocal practice room with an upright piano. A woman vocal coach in her forties sits at the piano with her arms crossed. ${ME} stands in training clothes holding sheet music.`),
  ev('phoneban', `A trainee dorm hallway at night. A male manager holds a plastic box full of smartphones. ${ME}, in pajamas, places her phone into the box while other trainee girls wait in line behind her.`),
  ev('parents', `A dorm rooftop at dusk with laundry lines and a city view. ${ME} sits on the rooftop steps in a hoodie, talking on her phone and looking at the sky.`),
  ev('leaderpick', `An idol practice room. Six trainee girls sit on the floor in a circle, and ${ME} among them raises her hand. A woman dance teacher stands holding a clipboard. All of them are women.`),
  ev('latenight', `An empty practice room at two in the morning lit by a single ceiling light. ${ME} dances alone in the middle of a spin, her hair flying, her reflection in the mirror wall, a wall clock above the door.`),
  ev('cut', `A train station platform in the early morning. ${ME} carries a suitcase for another trainee girl who walks beside her with her head down, a train arriving behind them.`),
  ev('scoutrival', `Outside a convenience store at night. A man in a grey suit holds out a business card to ${ME}, who wears a hoodie and holds a small plastic shopping bag.`),
  ev('shoes', `An idol practice room. ${ME} sits on the wooden floor holding a worn dance sneaker whose sole is peeling off, wrapping it with tape, a roll of tape beside her.`),
  ev('monthlyvideo', `An idol practice room set up for filming with a video camera on a tripod and two lights. A row of trainee girls in matching black outfits stand in dance formation, ${ME} at the front center. All of them are young women.`),
  ev('language', `A small classroom in the morning with a whiteboard covered in scribbles. ${ME} sits at a desk writing in a notebook, a few other trainee girls yawn, and a woman teacher points at the board.`),
  ev('trainerharsh', `An idol practice room. A strict woman dance teacher points sharply at ${ME}, who stands with her head slightly lowered in training clothes. Other trainee girls stand frozen behind, looking at the floor.`),
  ev('debutlineup', `An agency corridor with a notice board that holds one blank sheet of paper. A cluster of trainee girls whisper together, while ${ME} stands apart looking at the board.`),
  ev('streetcast', `A lively university street on a weekend afternoon. ${ME} sings into a microphone with a small speaker, a young woman friend plays guitar beside her, a circle of passersby watches, an open guitar case on the ground.`),
  ev('sickday', `A photo studio with a white backdrop and softbox lights. ${ME}, in a neat blouse with flushed cheeks, sits on a stool while a woman makeup artist dabs her forehead and a photographer adjusts his camera.`),
  ev2('seniorerrand', 'queen', q => `The doorway of an idol practice room. ${q}, in a white blazer, holds out a payment card with one hand without looking, toward ${ME} who stands in training clothes.`),
  ev2('dormfood', 'friend', q => `A dorm rooftop at night with city lights. ${ME} and ${q} sit on the floor in pajamas sharing a box of fried chicken, laughing quietly.`),
  // rookie
  ev('debutstage', `A TV music show stage with bright lights. ${ME}, in a rookie stage outfit, holds her hand microphone away from her mouth and looks at it in surprise in the middle of a song, other members dancing behind her.`),
  ev('fansign', `A fan-sign event room with rows of mostly empty chairs and about a dozen fans sitting in front. ${ME} sits at a long table, leaning forward and talking warmly with a young woman fan.`),
  ev('musicshow', `A TV station corridor at three in the morning. ${ME} and three other members in stage outfits under long padded coats walk half asleep holding coffee cups, a wall clock above them. All of them are young women.`),
  ev('nickname', `An idol waiting room. ${ME} looks at her phone and covers half her face with one hand, half laughing, while a member beside her laughs and points at the phone.`),
  ev('radio', `A radio booth at night. ${ME}, wearing headphones, speaks into a studio microphone, a male DJ sits across the table, a red lamp glows on the wall.`),
  ev('hairdye', `A hair salon. ${ME} sits in a salon cape with silver foil folded in her hair while a woman hairstylist applies bleach with a brush, a large mirror in front of them.`),
  ev('settlement', `A small agency office. ${ME} holds a long printed statement and frowns at it, while a male accountant sits at a desk with a calculator and stacks of folders.`),
  ev('fancafe', `Inside a van at night. ${ME} types on a laptop on her knees, city lights streaking past the window, another member asleep beside her under a blanket.`),
  ev('choreochange', `An idol practice room. ${ME}, wearing knee pads, drops to her knees in a dramatic dance move, a male choreographer demonstrating the same move beside her.`),
  ev('busking', `A small outdoor stage outside a shopping mall in daytime. ${ME}, in a stage outfit, has stepped down from the stage and dances with a small child, a handful of onlookers smiling, her members on the stage behind.`),
  ev('outfit', `An idol dressing room. ${ME} holds up a very short sparkling stage outfit on a hanger in front of a mirror with a doubtful look, a woman stylist with a measuring tape around her neck standing beside her.`),
  ev('membersick', `Backstage at a music show. A member girl lies on a sofa with a cooling patch on her forehead, a male manager kneeling beside her. ${ME} stands in a stage outfit holding a lyric sheet, looking determined.`),
  ev('yearend', `A huge year-end music festival stage with fireworks and giant LED screens. ${ME} is lifted high by her members in a dance lift pose, arms spread, confetti falling. All of them are young women.`),
  ev('airport', `An airport arrival gate at dawn. ${ME}, without stage makeup, in a hoodie and pulling a suitcase, walks out toward a wall of photographers holding cameras.`),
  ev('livemistake', `A dorm room livestream setup with a ring light and a phone on a tripod. ${ME} covers her mouth with both hands, eyes wide, having just said something wrong.`),
  ev2('subunit', 'ace', q => `A recording booth. ${ME} and ${q} stand side by side wearing headphones and sing into one studio microphone.`),
  ev('fanproject', `A subway station at dawn. A large lit advertisement board shows an idol portrait of ${ME} with balloons around it. She herself, in a cap and mask, sticks a small note on the corner of the board.`),
  // fame
  ev('brand', `A luxury boutique photo shoot. ${ME} poses in an elegant designer dress holding a handbag, a photographer and studio lights in front of her, brand staff watching.`),
  ev('plagiarism', `A music studio at night. ${ME} sits at a computer with headphones on, two monitors showing audio waveforms, one hand on her forehead.`),
  ev('documentary', `A dorm living room. A cameraman and a woman director film ${ME}, who sits on the floor in a hoodie eating from a lunch box and glancing at the camera.`),
  ev('hate', `An agency mail room. An opened cardboard parcel sits on the table. ${ME} steps back with her hand over her mouth while a woman staff member closes the box flaps.`),
  ev('politics', `A press conference with a long table and microphones. ${ME}, in a formal outfit, pauses before answering while many reporters raise their hands.`),
  ev('award', `Backstage at an award show. ${ME}, in an evening gown, looks down at her phone with a troubled face, golden trophies on a shelf behind her and stage light through a curtain.`),
  ev('overseas', `A recording studio in a foreign city with a big window showing palm trees and a sunset skyline. ${ME} stands at the microphone wearing headphones while a foreign male producer at the console gives a thumbs up.`),
  ev('musical', `A theater rehearsal room. ${ME}, in rehearsal clothes, sings while holding a script, a male director watching with folded arms, a pianist at an upright piano, a costume rack behind.`),
  ev('mcjob', `A TV music show host desk. ${ME}, in a bright host outfit, holds cue cards and stands beside a male co-host, a big studio camera with a red light in the foreground.`),
  ev('producejr', `A music studio. ${ME} sits at a keyboard playing a melody for three teenage rookie girls who lean in to listen. All of them are women.`),
  ev('stalkercar', `Inside a van at night on an expressway. ${ME}, in the back seat, turns to look through the rear window at the headlights of a grey car close behind, a male driver in front.`),
  ev('leak', `An agency meeting room at night. ${ME} and three staff members stare at a laptop on the table, one woman staff member talking on a phone, tense mood.`),
  ev('burnout', `A bedroom in the grey early morning. ${ME} sits on the edge of her bed in pajamas staring at the floor, curtains half open, a stage outfit hanging on the door, a lit phone on the bedside table.`),
  ev2('fanwar', 'queen', q => `An idol waiting room with a mirror. ${ME} sits looking at her phone with a worried face, and in the doorway behind her ${q} stands with her arms crossed.`),
  ev('tax', `An accountant's office. A male accountant in a suit with a sly smile pushes a document across the desk toward ${ME}, who raises one eyebrow.`),
  ev('hometown', `A small town market square with a blank welcome banner and a little stage. ${ME} sings on the stage in a simple dress, townspeople and elderly women clapping in front.`),
  ev('duet', `A warm studio stage with two microphone stands. ${ME} sings beside a veteran male singer in his fifties who holds an acoustic guitar.`),
  // people
  ev2('miraeoffer', 'ace', q => `A small music studio at night. ${q} leans on the door frame holding out one earphone, while ${ME} sits at a keyboard turning toward her.`),
  ev2('seoraadvice', 'queen', q => `A star's dressing room with a bulb mirror. ${q} sits applying lipstick and looks at ${ME} through the mirror. ${ME} stands by the closed door in a rookie stage outfit.`),
  ev2('dabindebut', 'friend', q => `An idol practice room. ${q}, in training clothes, holds both hands of ${ME} and pleads, while ${ME} wears a stage jacket.`),
  ev2('dabinbetray', 'friend', q => `Inside a van at night. ${ME} holds a tablet whose screen shows ${q} sitting on a sofa giving an interview, the screen light on her face.`),
  ev2('reporterdeal', 'reporter', q => `A quiet cafe corner at night. ${q} slides a brown envelope across the table toward ${ME}, who wears a cap and sits with her arms close to her body.`),
  ev2('reporterinterview', 'reporter', q => `A plain interview room with two chairs and a voice recorder on the table. ${q} holds a notebook and pen, and ${ME} sits upright facing him, answering.`),
  ev2('juniorask', 'junior', q => `The doorway of an idol practice room. ${q}, in training clothes, bows with her hands together, and ${ME} stands holding a towel and a water bottle.`),
  ev2('juniorcopy', 'junior', q => `A city street at night with a large billboard that shows ${q} in a sparkling pink stage outfit. ${ME}, in a cap and coat, stands on the pavement looking up at it, seen in three-quarter view.`),
  ev('managerquit', `An underground parking garage at night beside a black van. A male manager in his thirties holds car keys and looks down, and ${ME} faces him holding two coffee cups.`),
  ev('disband', `An agency meeting room. Five young women, ${ME} among them, sit along a table with their heads lowered, and a male executive stands at the head of the table. The five members are all young women.`),
  ev('trainerjob', `A training director's office with a window overlooking a practice room below. A woman director in her forties holds out a staff ID lanyard to ${ME}.`),
  ev('abroad', `A dorm desk at night under a lamp. ${ME} holds an opened airmail envelope and a letter, smiling in disbelief, postcards of foreign cities on the wall.`),
  ev('wedding', `A quiet restaurant table by a window at night. A small open ring box sits beside the plate of ${ME}, who looks at it with one hand on her chest. A man sits opposite her, seen from behind.`),
  ev('lawsuit', `A law office with shelves of books. A woman lawyer points at a clause in a thick contract on the desk, and ${ME} leans in to read it.`),
  ev('reunion', `A Korean barbecue restaurant at night. ${ME} and a young woman friend in casual clothes grill pork at the table and laugh together.`),
  ev('mentor', `A TV survival show studio. ${ME} sits at the judges' desk holding a tablet, looking at the stage where a row of trainee girls in uniforms stand waiting.`),
  ev('anniversary', `A small concert hall. ${ME} sits on a stool on stage with an acoustic guitar, balloons shaped like the number 10 behind her, fans holding lightsticks in the dark.`),
);

// ---- speakers on dialogue cards (src/data/talk.js) ----
const NPC = (id, text, bg = 'soft blurred stage lights in pink and violet') => ({ id: 'npc-' + id, ref: [], prompt: `${STYLE}\n\nPORTRAIT: ${text} Square image, aspect ratio 1:1. Bust portrait from the chest up, facing the viewer, ${bg} behind. Single character.` });
PORTRAITS.push(
  NPC('coach', 'Coach Park, a strict Korean woman dance and vocal trainer about 42 years old. Black hair in a tight high ponytail, sharp eyes, lips pressed in a thin line, black training jacket, a whistle on a cord around her neck, arms crossed.', 'a blurred practice room with a mirror wall'),
  NPC('stylist', 'Minju, a cheerful Korean woman stylist about 30 years old. Short bleached blonde bob, bright smile, a makeup brush tucked behind her ear, denim apron with pockets full of brushes and hair clips.', 'a blurred dressing room with mirror bulbs'),
  NPC('fan', 'a Korean girl fan about 17 years old. Black hair in twin braids, round glasses, sparkling excited eyes, big smile, school cardigan, holding a pink lightstick near her face.', 'a blurred concert crowd with pink lightsticks'),
  NPC('manager', 'Manager Oh, a tired but kind Korean man about 34 years old. Short messy black hair, light stubble, loose tie over a white shirt, a staff pass around his neck, holding a paper coffee cup and car keys.', 'a blurred parking garage with a black van'),
  NPC('ceo', 'CEO Choi, an elegant Korean woman about 55 years old, head of an idol agency. Silver-grey hair in a neat low bun, calm piercing eyes, faint unreadable smile, dark tailored suit with a small brooch.', 'a blurred executive office with a night city window'),
  NPC('staff', 'a Korean woman stage crew member about 26 years old. Hair in a messy bun under a black cap, headset with microphone, warm grateful smile, black crew t-shirt, clipboard held to her chest.', 'a blurred backstage area with flight cases'),
  NPC('pr', 'PR chief Hong, a sharp Korean woman about 38 years old. Sleek shoulder-length black hair, thin gold-rimmed glasses, confident half smile, grey blazer, a smartphone held near her ear.', 'a blurred office with monitors showing news feeds'),
  NPC('producer', 'Producer Jay, a relaxed Korean man about 36 years old, a music producer. Wavy hair under a beanie, short beard, headphones around his neck, thoughtful smile, oversized hoodie.', 'a blurred recording studio with a mixing console'),
);

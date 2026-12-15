/**
 * Everything about CAK3D shown on the PC: the showcase pages, the terminal,
 * the browser bookmarks and the newspaper rack all read from here.
 * Content comes from https://real-cak3d.github.io and the CAK3D_Creations hub
 * (https://cak3dcreations.vercel.app), which is the catalog of every build.
 *
 * Projects link to their live site or their hub page, never to source repos.
 */

export const GITHUB = 'https://github.com/real-CAK3D';
export const HUB = 'https://cak3dcreations.vercel.app';

/** Same slug the hub uses for app.html?id=... */
export const hubSlug = (name: string) =>
    name
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
export const hubPage = (name: string) => `${HUB}/app.html?id=${hubSlug(name)}`;

export const links = {
    site: 'https://real-cak3d.github.io/',
    hub: HUB,
    flasher: `${HUB}/flash.html`,
    github: GITHUB,
    discord: 'https://discord.gg/mahQZmTZxJ',
    cak3dBotDiscord: 'https://discord.gg/6NFd2cx9KU',
    zBotDiscord: 'http://www.discord.gg/8J5F9KjkS6',
    instagram: 'http://www.instagram.com/real_cak3d',
    x: 'https://x.com/_CAK3D_',
    youtube: 'https://youtube.com/@real_cak3d',
    spotify: 'https://open.spotify.com/user/rastaman_420',
    paypal: 'https://paypal.me/CAK3D',
    buyMeACoffee: 'https://buymeacoffee.com/CAK3D',
    patreon: 'https://www.patreon.com/CAK3D',
    nitrado: 'https://server.nitrado.net/eng/donations/donate2/5301837/0',
    booking:
        'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1HngNEL6goNuJZbdsJSRgDCU-JKBKkS0nqnJARcsCUt-MNs53D58yN4zRUkcjzT2lG7gpJOg_-?gv=true',
    stats: 'https://stats.hyo.dev/stats/real-CAK3D',
};

/** Socials, in the order they show on the contact page and in the terminal */
export const socials = [
    { name: 'Discord', url: links.discord },
    { name: 'CAK3DBot Discord', url: links.cak3dBotDiscord },
    { name: 'ZBot Discord', url: links.zBotDiscord },
    { name: 'Instagram', url: links.instagram },
    { name: 'X', url: links.x },
    { name: 'YouTube', url: links.youtube },
    { name: 'GitHub', url: links.github },
];

export type Project = {
    name: string;
    description: string;
    /** Platforms it runs on, e.g. "Android, Web" */
    platforms?: string;
    category?: string;
    wip?: boolean;
    /** Live site (or invite) to open */
    url?: string;
    /** The build's page on the CAK3D_Creations hub (installs, flashing, details) */
    hub?: string;
    /** Legacy field some loaded items still carry; treated as a project page link */
    repo?: string;
    language?: string;
};

/** The headline projects from real-cak3d.github.io */
export const featured: Project[] = [
    {
        name: 'CAK3DBot',
        description:
            'A Discord server bot for the ꧁ᙃᥲყ Z ᙅᗣҜӠᙃ꧂ Discord and DayZ servers. Livonia and Sakhal are up and running, with Chernarus on the way.',
        platforms: 'Discord',
        wip: true,
        url: links.cak3dBotDiscord,
        hub: hubPage('CAK3DBot'),
    },
    {
        name: 'ZBot',
        description:
            "The all-seeing, all-doing powerhouse that keeps the God's of Z's server running day in and day out. Backup bot for CAK3DBot.",
        platforms: 'Discord',
        url: links.zBotDiscord,
    },
    {
        name: 'Sullivan Connect',
        description:
            'Your trusty shop companion, a Discord bot built for the technicians at an auto shop, streamlining the day-to-day of the location. Now growing into the Sullivan Connect App: full inventory and re-stock system plus an interactive "Team" point system.',
        platforms: 'Discord, Android, Web',
        hub: hubPage('Sullivan Connect'),
    },
    {
        name: 'The ᙃᥲყⱿZ ᙅᗣҜӠᙃ Nitrado Servers',
        description:
            'DayZ servers tuned for glitch-free, immersive, realistic survival. Expect some struggle with a nice relaxing accomplished feel.',
        platforms: 'DayZ · Nitrado',
        url: links.nitrado,
    },
];

const p = (category: string, name: string, platforms: string, description: string, url?: string, wip?: boolean): Project => ({
    name,
    description,
    platforms,
    category,
    url,
    wip,
    hub: hubPage(name),
});

/** Every build in the CAK3D_Creations hub catalog, grouped like the hub */
export const projectCategories = ['RF & Sensing', 'Field & Everyday', 'Games & Pets', 'Music & Media', '3D & Sim'];
export const apps: Project[] = [
    // RF & Sensing
    p('RF & Sensing', 'Flocked Up', 'ESP32', 'Crow-themed standalone Flipper-style firmware for the LilyGo T-Embed CC1101 Plus: sub-GHz, Wi-Fi, BLE, NFC and IR with a fluid pixel-art crow, part of the Flying Flocks fleet.', links.flasher),
    p('RF & Sensing', 'Flying Flocks', 'Android, ESP32', 'Drive and the invisible lights up: Wi-Fi, Bluetooth, sub-GHz, cameras, mesh and aircraft, mapped live and scored. Runs on a fleet of ESP32-C5 "Biscuit" boards or just the phone.'),
    p('RF & Sensing', 'What the Flock!', 'Android, Web, ESP32', 'Spot Flock Safety plate cameras on the road: detector firmware on a XIAO ESP32-S3 plus a phone app with camera-aware navigation.'),
    p('RF & Sensing', 'MaurCAK3D', 'ESP32', 'An ESP32 Marauder fork for the XIAO ESP32-C5 that joins the Flying Flocks fleet over BLE: Wi-Fi recon that streams straight onto your map, no cable.', links.flasher),
    p('RF & Sensing', 'wtBLEep', 'ESP32', 'A dual-band Wi-Fi + sub-GHz sensor node for the Flying Flocks fleet: a XIAO ESP32-C5 with a CC1101 that sees the 5 GHz networks other boards miss and listens across 315–915 MHz.', links.flasher),
    p('RF & Sensing', 'Hu-Motian', 'Web, ESP32', 'A human radar: an ESP32 + 24 GHz mmWave sensor with a live 3D room where jointed figures walk, sit and lie down where it senses you.', 'https://hu-motian.vercel.app'),
    p('RF & Sensing', 'CAK3Dvision', 'Web, Windows', "A spy-satellite view of the planet with real data: flights, ships, satellites, weather, quakes and public cameras on a photorealistic 3D globe. CAK3D's home-hosted build of God's Eye View."),
    p('RF & Sensing', 'CAK3Dmap', 'Web', 'A live world map of breaking events: conflicts, protests and disasters plotted as they happen, colour-coded by threat level, with country intel and military bases one click away.', 'https://cak3dmap.vercel.app'),
    p('RF & Sensing', 'Spac3-Gh0st', 'Raspberry Pi, Web', 'A windowed Pi hacker-companion with a Pwnagotchi-style face: passive Wi-Fi/BT/LAN awareness and a 10-theme glass dashboard for your own lab.'),
    // Field & Everyday
    p('Field & Everyday', 'Shelf & Stock', 'Web, Android', 'Your whole kitchen in your pocket: every cabinet, the fridge and the garage, a smart shopping list, meal planning, and recipes from what you already have.', 'https://shelfandstock.vercel.app'),
    p('Field & Everyday', 'Home Inventory', 'Web, Android', 'Find any box on the shelf: photograph the whole storage wall, then "blender → Section 7 › Box 41" and it lights up on a map of the shelves.', 'https://home-inventory-37.vercel.app'),
    p('Field & Everyday', 'MapPI3', 'Android, Web, Raspberry Pi', 'A phone-first trail companion: plan, launch and navigate hikes with offline route packs and OSM trail geometry, headed for a Raspberry Pi field kit.'),
    p('Field & Everyday', 'GTA-Watch', 'ESP32, Android', 'A GTA-style minimap and turn-by-turn watch on an ESP32-S3 AMOLED, with an Android companion app.'),
    p('Field & Everyday', 'TorqueClock', 'Android, Web', 'A phone-first mechanic shift and job timer: clock jobs, tally the day, and keep the shop running on time.'),
    p('Field & Everyday', 'Arachnotes', 'Android, Web', 'Give it any text and an animated spider crawls it keyword by keyword, sorts the keywords into topics, and spins it into a study guide, flashcards, a keyword map and cited notes.', 'https://arachnotes-web.vercel.app'),
    p('Field & Everyday', 'Cell-u-Lure', 'Android', 'See and control any of your linked Android phones from any other: a floating bubble opens a live view of another phone, and you can tap, swipe and type on it.'),
    p('Field & Everyday', 'AlarmMEing', 'Android', "An Android alarm clock built for every-other-week schedules that stock clock apps can't handle: custody weeks, rotating shifts, A/B school weeks."),
    p('Field & Everyday', 'CAK3D360', 'Web, Android', "A free, private family locator: live GPS, places with arrive and leave alerts, SOS, chat, and voice and video calls, on phones, tablets and PCs.", 'https://cak3d360.vercel.app'),
    p('Field & Everyday', 'Sullivan Connect App', 'Android, Web', 'Sullivan Connect, grown from a Discord bot into a full app: inventory and employee management for the workplace, on phone or browser.', undefined, true),
    p('Field & Everyday', 'Onstell', 'Windows, macOS, Linux', 'A cross-platform software KVM in early development: make several computers feel like one desk, with the pointer, keyboard and clipboard following whichever screen you are on.', undefined, true),
    p('Field & Everyday', 'CAK3D-Creations Shop', 'Web', 'The CAK3D-Creations storefront: the business side of the workshop, being built into an online shop for CAK3D builds and gear.', 'https://cak3d-creations.vercel.app', true),
    // Games & Pets
    p('Games & Pets', 'Scanimal', 'Android', 'A tamagotchi-style pocket buddy you raise by scanning the world: feed it barcodes, QR codes and NFC tags, take it on walks, and let it sniff Wi-Fi, Bluetooth and cell towers on a pulsing radar.'),
    p('Games & Pets', 'Pokédex', 'Android, Web', 'A real-life Kanto-style Pokédex for your phone: walk a real map to find and catch all 1025 Pokémon, scan them in AR, and raise your buddy TamaPoke-style.'),
    p('Games & Pets', 'ZeeT Chat', 'Web', 'Hang out with your friends: video and voice rooms, private chats and a group wall, plus study, workout and game sessions together.', 'https://zeetchat.vercel.app'),
    p('Games & Pets', 'CYD Buddy', 'ESP32', 'A desk-buddy face for the CYD (ESP32 "Cheap Yellow Display"): animated eyes, moods and touch reactions, with its own life stats, menus and an SD-card phrase bank.'),
    // Music & Media
    p('Music & Media', 'Foldman', 'Android', "A walkman for the Galaxy Z Fold: folded it's a portable cassette player, unfolded it lays down into a deck with real latching keys and VU needles. Free radio, podcasts, YouTube audio and Spotify, six skins. A fork of deveshrai's Foldman."),
    p('Music & Media', 'Classipod', 'Android', "The classic click-wheel music player on your phone: spin to scroll, Cover Flow, your own library, now with a free Online menu: radio, podcasts, YouTube audio and Spotify control. A fork of Aditya R's Classipod."),
    p('Music & Media', 'NostalgiaVue', 'Web, Windows', 'A 1980s–2000s TV set in your browser: remote, channel guide, static and 770+ channels surfing archive.org, YouTube and your own clips.', 'https://nostalgiavue.vercel.app'),
    p('Music & Media', 'The Corner Chronicle', 'Web', 'A newsstand on your home screen: every paper on the rack with its own cover and an unread badge, ringing when a new issue lands.'),
    // 3D & Sim
    p('3D & Sim', 'Platform of Things', 'Web', "A first-person 3D portfolio world: walk through CAK3D's bots, servers, apps, the garage and the trail, each its own little place.", 'https://real-cak3d.github.io/platform-of-things/'),
    p('3D & Sim', 'Tiny Truck', 'Web', "Drive a little truck around a 3D world of CAK3D's work: physics, dust, and big name-letters in the landing zone.", 'https://cak3d-truck.vercel.app'),
    p('3D & Sim', '3D PC', 'Web', "An explorable 3D computer: boot it up, sit at the desk and poke around the machine. (You're in it.)", 'https://cak3d-pc.vercel.app'),
    p('3D & Sim', 'CAK3Dhole', 'Web, Windows, macOS, Linux', 'Your notes as a galaxy: a black hole sits in the middle, every note orbits it as a star, and light bends around it. Runs on your GPU, fully on your computer.', 'https://cak3dhole.vercel.app'),
    p('3D & Sim', 'theZen', 'Web', "A 3D zen garden for your phone: rake real-feeling sand with your finger, arrange bonsai, stones, bridges and lanterns, and read the day's quotes carved into stone.", 'https://thezen.vercel.app'),
    p('3D & Sim', 'CAK3D Build', 'Web', "Ideas, built as machines: a gallery of interactive isometric figures you hover, drag and type to work, including my own ESP32 multi-radio handheld. Made with Ryan's Anatomy skill.", 'https://cak3dbuild.vercel.app'),
    p('3D & Sim', 'NeuroLab', 'Web', 'A browser mission-control dashboard for a living clean-room facility simulation: persistent state and live snapshots.'),
];

/** What CAK3D builds with, and where it runs */
export const skills = {
    languages: ['JavaScript', 'TypeScript', 'Python', 'HTML/CSS', 'C++', 'C', 'Kotlin', 'Shell/Bash', 'PowerShell', 'SQL (PostgreSQL / PLpgSQL)', 'Java', 'GLSL (shaders)'],
    tools: ['Node.js', 'NPM', 'Discord.js', 'React', 'Vite', 'Three.js', 'Electron', 'Android (Kotlin)', 'Arduino / ESP-IDF / PlatformIO', 'Git', 'GitHub', 'GitHub Actions', 'VS Code', 'Claude Code', 'Unity', 'Unreal Engine', 'DayZ Editor', 'Blender', 'GIMP', 'CAD', 'OpenAL', 'IFTTT'],
    platforms: ['Web / PWA', 'Android', 'Windows', 'macOS', 'Linux', 'Raspberry Pi', 'ESP32 (LilyGo T-Embed CC1101, CYD, watch)', 'Discord'],
    services: ['Vercel', 'GitHub Pages', 'GitHub Releases', 'Supabase', 'Tailscale', 'Nitrado', 'Discord', 'MongoDB', 'Heroku'],
    hardware: ['GMK Tec M7 NUCbox (AMD)', 'Raspberry Pi', 'Flipper Zero', 'LilyGo T-Embed CC1101 Plus', 'ESP32 boards', 'Cheap Yellow Display', 'Boss RC-505', 'MacBook'],
};

export type Site = { name: string; url: string; repo?: string; note?: string };

/** Bookmarks in the browser */
export const sites: Site[] = [
    { name: 'real-cak3d.github.io', url: links.site, note: 'Host site for CAK3D projects and applications' },
    { name: 'CAK3D_Creations', url: links.hub, note: 'Every build, with install and flash pages' },
    { name: 'Flasher', url: links.flasher, note: 'Flash CAK3D firmware to an ESP32 from the browser' },
    { name: 'CAK3D-Creations Shop', url: 'https://cak3d-creations.vercel.app', note: 'The storefront (work in progress)' },
    { name: 'Platform of Things', url: 'https://real-cak3d.github.io/platform-of-things/', note: 'Walk through it in 3D' },
    { name: 'Tiny Truck', url: 'https://cak3d-truck.vercel.app', note: 'Drive around in 3D' },
    { name: 'CAK3Dmap', url: 'https://cak3dmap.vercel.app', note: 'Live global threat map' },
    { name: 'Arachnotes', url: 'https://arachnotes-web.vercel.app', note: 'Study reader' },
    { name: 'Shelf & Stock', url: 'https://shelfandstock.vercel.app', note: 'Kitchen inventory' },
    { name: 'Home Inventory', url: 'https://home-inventory-37.vercel.app' },
    { name: 'IbbyAutoWorks', url: 'https://ibbyautoworks.github.io/', note: 'Mobile Auto Service' },
    { name: 'Ibby: Request Service', url: 'https://ibbyautoworks.vercel.app/request', note: 'Book a mobile repair' },
    { name: "Zayne's Birthday", url: 'https://zaynes-birthday.vercel.app' },
    { name: 'TheRealZayne', url: 'https://the-realzayne.github.io/', note: 'Gamer, music producer, content creator, and outdoor enthusiast.' },
    { name: 'MyPetID', url: 'https://mypetid.vercel.app/' },
];

export type Paper = {
    id: string;
    name: string;
    when: string;
    motto: string;
    by: string;
    repo?: string;
    color: string;
    ink: string;
};

/** Every paper on The Corner Chronicle's rack (NewsStand/papers.json) */
export const NEWSSTAND_URL = 'https://terminal-vnic.tailac984b.ts.net:8444';
export const papers: Paper[] = [
    { id: 'double-wide', name: 'The Double Wide', when: 'Daily', motto: "All the news that's fit to roll", by: 'Ganja', color: '#e07a24', ink: '#1b1510' },
    { id: 're-up', name: 'The Re-Up', when: 'Daily', motto: 'What the Garden needs', by: 'Ganja', color: '#f5eedb', ink: '#9c2a1c' },
    { id: 'dime-bags', name: 'Dime Bags', when: 'Nightly', motto: "Tonight's lines · last night's results", by: 'Disco Stu', color: '#1f4a2a', ink: '#e8d9a8' },
    { id: 'crossword-times', name: 'The Crossword Times', when: 'Daily + extras', motto: 'Pencils down at midnight', by: 'the Garden', color: '#ffffff', ink: '#111111' },
    { id: 'sunday-smoke', name: 'The Sunday Smoke', when: 'Sundays', motto: 'The whole week, rolled up', by: 'Ganja', color: '#6a4a8a', ink: '#f6e9ff' },
    { id: 'roach-clips', name: 'Roach Clips', when: 'Tuesdays + nightly', motto: 'Clip it · Try it · Keep it', by: 'B.I.G', color: '#c43d3d', ink: '#ffffff' },
    { id: 'trail-mix', name: 'Trail Mix', when: 'Monthly · the 1st', motto: 'Salty, sweet, a little nutty', by: 'Maple & Herbie', color: '#8a6a3a', ink: '#fff6e0' },
    { id: 'dab', name: 'DAB', when: 'Monthly', motto: "The Garden's humor magazine", by: 'the whole Garden', color: '#ffd23d', ink: '#2a1200' },
    { id: 'hashish', name: 'HASHISH', when: 'Monthly · the 15th', motto: 'Centerfold · interview · strain of the month', by: 'Disco Stu', color: '#3a2618', ink: '#e0b42b' },
    { id: 'seed-catalog', name: 'The Seed Catalog', when: 'New packs monthly', motto: 'Plant an idea, grow a project', by: 'B.I.G & CHRONIC', color: '#4f8a3a', ink: '#ffffff' },
    { id: 'perennial', name: 'The Perennial', when: 'Grows every month', motto: 'Comes back every year, deeper rooted', by: 'the Garden', color: '#2f6b4f', ink: '#d9ffe2' },
    { id: 'baked-goods', name: 'Baked Goods', when: 'New recipes Saturdays', motto: 'Tried, tested & fresh out of the oven', by: 'CHRONIC', color: '#c9a070', ink: '#3a1a00' },
    { id: 'green-thumb', name: 'The Green Thumb', when: 'Always on the shelf', motto: 'Every device, app & login', by: 'the agents', color: '#5bd16a', ink: '#0d1f12' },
    { id: 'yearbook', name: "The Garden '26", when: 'Yearly', motto: 'Stay rad, never change', by: 'the Class of 2026', color: '#7a3fd1', ink: '#ffffff' },
];

export const experience = [
    { title: 'Cannabis Cultivation', icon: '🌱', years: '20+ years', text: 'Mastered the art of growing, from soil to harvest.' },
    { title: 'CO2 Extraction', icon: '🧪', years: '8+ years', text: 'Specialized in extracting high-quality cannabis concentrates.' },
    { title: 'Music Production', icon: '🎵', years: '15+ years', text: 'Producing tracks with a focus on layering and live looping.' },
    { title: 'Event Promotion', icon: '🎉', years: '10+ years', text: 'Promoted and curated music festivals, handpicking artists and crafting immersive vibes.' },
    { title: 'Mechanic', icon: '🔧', years: '8 years', text: 'Fixing cars for a living, from diagnostics to full rebuilds. Drives a Subaru WRX, so lives for performance.' },
    { title: 'Development', icon: '🎮', years: '5 years', text: 'Dabbled in Unity, Unreal Engine, and DayZ editor and server builds. Now shipping web apps, Android apps, ESP32 firmware, Raspberry Pi tools and 3D worlds.' },
    { title: 'Programming', icon: '💻', years: '3 years', text: 'JavaScript, TypeScript, Python, HTML/CSS, C++, C, Kotlin, Shell/Bash, PowerShell, SQL, Java and GLSL shaders. Node.js, Discord.js, React, Vite, Three.js, Electron, Android and ESP32 (Arduino / ESP-IDF / PlatformIO). Comfortable with VS Code, Claude Code, Git, GitHub, GitHub Actions, Supabase, Vercel, MongoDB, Heroku.' },
    { title: 'CAD', icon: '📐', years: '3 years', text: 'Creating precise designs for mechanical and creative projects.' },
];

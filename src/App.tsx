import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { NEWS_POSTS } from "./news";

const illustrationKinds = [
  "sun",
  "cloud",
  "cat",
  "dog",
  "hamster",
  "fish",
  "flower",
  "home",
  "tree",
  "bird",
  "rabbit",
  "butterfly",
  "turtle",
  "bear",
  "fox",
  "hedgehog",
  "rainbow",
  "watering-can",
  "heart-hands",
  "seedling",
  "teacup",
  "open-book",
] as const;
type Drawing = Exclude<(typeof illustrationKinds)[number], "sun" | "cloud">;
type Cause = {
  title: string;
  place: string;
  category: string;
  color: string;
  image: string;
  note: string;
  description: string;
  organization: string;
  url: string;
};

/**
 * ─────────────────────────────────────────────────────────
 *  ADD A NEW CARD
 *  Copy one block below (the part between the { and the },
 *  paste it anywhere in this list, and change the words.
 *  `drawing` picks one of the little illustrations already
 *  drawn above — reuse any kind you like, they can repeat.
 *  `color` is one of: peach, blue, yellow, lavender, green,
 *  pink, sand, sky.
 * ─────────────────────────────────────────────────────────
 */
const causes: Cause[] = [
  {
    title: "Little lives.\nBrighter tomorrows.",
    place: "CHILDREN IN GAZA",
    category: "Children & families",
    color: "peach",
    image: "cat",
    note: "Every child deserves a chance.",
    description:
      "Help UNICEF deliver clean water, nutrition, health care, and protection to children and families affected by the crisis in Gaza.",
    organization: "UNICEF Philippines",
    url: "https://www.unicef.org/emergencies/children-gaza-need-lifesaving-support",
  },
  {
    title: "Good things\nstart with water.",
    place: "CLEAN WATER IN AFRICA",
    category: "Food & water",
    color: "blue",
    image: "whale",
    note: "A little ripple. A big difference.",
    description:
      "A nearby well changes everything. Help fund clean water projects so families spend less time collecting water and more time learning, working, and living.",
    organization: "Water Wells for Africa",
    url: "https://waterwellsforafrica.org/",
  },
  {
    title: "Full bowls.\nFuller hearts.",
    place: "FOOD RELIEF IN SOMALIA",
    category: "Food & water",
    color: "yellow",
    image: "cherries",
    note: "Let’s make room for everyone.",
    description:
      "Support emergency food and nutrition assistance for families in Somalia facing severe hunger from drought, conflict, and rising food prices.",
    organization: "World Food Programme",
    url: "https://donate.wfp.org/1243/donation/regular?campaign=4585&survey=true",
  },
  {
    title: "Small humans.\nBig possibilities.",
    place: "CHILDREN IN THE PHILIPPINES",
    category: "Children & families",
    color: "lavender",
    image: "jellyfish-pink",
    note: "A kinder world to grow up in.",
    description:
      "Help protect children’s rights and support health, education, and emergency relief for children and families in the Philippines.",
    organization: "Save the Children",
    url: "https://www.savethechildren.org.ph/",
  },
  {
    title: "A little hope.\nA place to bloom.",
    place: "CRISIS RELIEF IN SUDAN",
    category: "Children & families",
    color: "green",
    image: "clover",
    note: "Hope grows when we show up.",
    description:
      "Support humanitarian response in Sudan, helping local organizations reach people facing displacement with essential aid and protection.",
    organization: "UN Crisis Relief",
    url: "https://crisisrelief.un.org/",
  },
  {
    title: "Everyone deserves\na place to land.",
    place: "FAMILIES FROM SYRIA",
    category: "Children & families",
    color: "pink",
    image: "turtle",
    note: "Safety should feel like home.",
    description:
      "Help UNHCR provide protection and vital support for people displaced by the crisis in Syria, both inside the country and in neighboring communities.",
    organization: "UNHCR",
    url: "https://www.unhcr.org/emergencies/syria-emergency",
  },
  {
    title: "Rooting for\na better tomorrow.",
    place: "HUMANITARIAN AID IN YEMEN",
    category: "Food & water",
    color: "sand",
    image: "seedling",
    note: "Little by little, we grow.",
    description:
      "Support the Yemen Humanitarian Fund and frontline responders bringing urgent assistance to families facing hunger, displacement, and hardship.",
    organization: "UN Crisis Relief",
    url: "https://crisisrelief.un.org/en/ramadan-2026-yemen",
  },
  {
    title: "Let her dreams\ntake flight.",
    place: "WOMEN IN AFGHANISTAN",
    category: "Women & girls",
    color: "sky",
    image: "bee",
    note: "A world of possibility, for her.",
    description:
      "Stand with women and girls in Afghanistan. Support UN Women’s on-the-ground work to deliver humanitarian assistance and champion their rights.",
    organization: "UN Women",
    url: "https://donate.unwomen.org/en/help-women-in-afghanistan",
  },
  {
    title: "New beginnings.\nStronger women.",
    place: "WOMEN’S EMPOWERMENT",
    category: "Women & girls",
    color: "yellow",
    image: "butterfly",
    note: "Every new chapter holds hope.",
    description:
      "Meet Development Action for Women Network (DAWN), supporting women through social services, alternative livelihood opportunities, research, and advocacy in the Philippines.",
    organization: "DAWN Philippines",
    url: "https://dawnphil.com/",
  },
  {
    title: "Her health.\nHer choice.",
    place: "WOMEN’S HEALTH & EQUALITY",
    category: "Women & girls",
    color: "pink",
    image: "tulips",
    note: "Care, dignity, and a voice.",
    description:
      "Learn how Likhaan works with women and young people in disadvantaged communities to advance sexual and reproductive health, equality, and the right to accessible care.",
    organization: "Likhaan",
    url: "https://www.likhaan.org/about-us",
  },
  {
    title: "A safe start.\nA fresh chapter.",
    place: "REFUGEES & CRISIS RESPONSE",
    category: "Crisis relief",
    color: "sky",
    image: "dolphin",
    note: "A helping hand to begin again.",
    description:
      "The International Rescue Committee helps people affected by humanitarian crises survive, recover, and rebuild their lives. Explore ways to support refugees and displaced families.",
    organization: "International Rescue Committee",
    url: "https://www.rescue.org/",
  },
  {
    title: "When life changes,\nkindness shows up.",
    place: "EMERGENCY AID IN THE PHILIPPINES",
    category: "Crisis relief",
    color: "peach",
    image: "starfish",
    note: "Be someone’s helping paw.",
    description:
      "Support the Philippine Red Cross and its humanitarian work, including disaster response, health services, and community assistance. Explore its official ways to donate.",
    organization: "Philippine Red Cross",
    url: "https://redcross.org.ph/ways-to-donate/",
  },
  {
    title: "A little support.\nA lifeline of hope.",
    place: "PALESTINE REFUGEES",
    category: "Crisis relief",
    color: "green",
    image: "jellyfish-blue",
    note: "Let hope take root.",
    description:
      "Help UNRWA provide vital assistance, education, and health care for Palestine refugees. Visit its official donation page to learn how your support can help.",
    organization: "UNRWA",
    url: "https://donate.unrwa.org/int/en/general",
  },
  {
    title: "Little hearts.\nHealing hands.",
    place: "MEDICAL CARE FOR CHILDREN",
    category: "Children & families",
    color: "lavender",
    image: "fish",
    note: "More care. More tomorrows.",
    description:
      "Support the Palestine Children’s Relief Fund’s medical and humanitarian work, including treatment, medical missions, and relief for children and families who need care.",
    organization: "Palestine Children’s Relief Fund",
    url: "https://www.pcrf.net/donate",
  },
  {
    title: "Every child.\nEvery possibility.",
    place: "CHILDREN AROUND THE WORLD",
    category: "Children & families",
    color: "blue",
    image: "stars",
    note: "Big dreams belong to everyone.",
    description:
      "Discover Save the Children’s international work helping children survive, learn, and stay protected, including emergency response and longer-term support for their futures.",
    organization: "Save the Children International",
    url: "https://www.savethechildren.net/",
  },
  {
    title: "A softer space.\nA listening ear.",
    place: "MENTAL HEALTH IN THE PHILIPPINES",
    category: "Health & wellbeing",
    color: "sky",
    image: "stars",
    note: "No one should feel alone.",
    description:
      "Help the Philippine Mental Health Association make mental health services more accessible through education, advocacy, clinical services, and community programs.",
    organization: "Philippine Mental Health Association",
    url: "https://www.pmha.org.ph/donations",
  },
  {
    title: "Share a meal.\nNourish a future.",
    place: "FIGHTING HUNGER WORLDWIDE",
    category: "Food & water",
    color: "sand",
    image: "swirl",
    note: "A little giving goes a long way.",
    description:
      "Explore the World Food Programme’s Giving Tuesday appeal and learn how food assistance supports families facing extreme hunger and humanitarian emergencies.",
    organization: "World Food Programme",
    url: "https://www.wfp.org/support-us/stories/wfp-giving-tuesday",
  },
  {
    title: "Equal rights.\nBrighter horizons.",
    place: "WOMEN’S RIGHTS WORLDWIDE",
    category: "Women & girls",
    color: "yellow",
    image: "hearts",
    note: "Let equality bloom.",
    description:
      "Explore Amnesty International’s work on women’s rights and learn about standing against discrimination and advocating for equality. Read more and find ways to get involved.",
    organization: "Amnesty International",
    url: "https://www.amnesty.org/en/what-we-do/discrimination/womens-rights/",
  },
  {
    title: "Stand together.\nGrow change.",
    place: "RACIAL JUSTICE & HUMAN RIGHTS",
    category: "Human rights",
    color: "pink",
    image: "cherries-small",
    note: "A fairer world starts with us.",
    description:
      "Visit Black Lives Matter’s action page to learn about its advocacy and explore ways to get involved in the movement for racial justice and Black communities.",
    organization: "Black Lives Matter",
    url: "https://blacklivesmatter.com/take-action/",
  },
  {
    title: "Speak up.\nStand tall.",
    place: "HUMAN RIGHTS WORLDWIDE",
    category: "Human rights",
    color: "sky",
    image: "stars",
    note: "Courage is contagious.",
    description:
      "Support Amnesty International’s global work to defend people’s rights, expose abuses, and stand with those speaking out for justice.",
    organization: "Amnesty International",
    url: "https://www.amnesty.org/en/donate/",
  },
  {
    title: "Every voice.\nEvery right.",
    place: "UN HUMAN RIGHTS",
    category: "Human rights",
    color: "lavender",
    image: "swirl",
    note: "Dignity belongs to everyone.",
    description:
      "Contribute to the UN Human Rights Office, which works to protect and promote human rights for people everywhere.",
    organization: "UN Human Rights Office (OHCHR)",
    url: "https://www.ohchr.org/en/donation",
  },
  {
    title: "Rights at home.\nHope for all.",
    place: "HUMAN RIGHTS IN THE PHILIPPINES",
    category: "Human rights",
    color: "peach",
    image: "hearts",
    note: "Justice starts close to home.",
    description:
      "Help Amnesty International Philippines campaign for human rights, justice, and dignity for people across the country.",
    organization: "Amnesty International Philippines",
    url: "https://www.amnesty.org.ph/donate/",
  },
  {
    title: "Hunger can’t wait.\nNeither can hope.",
    place: "HUNGER APPEAL IN SOMALIA",
    category: "Food & water",
    color: "sand",
    image: "seedling",
    note: "One meal can change a day.",
    description:
      "Support the World Food Programme’s emergency response, helping families in Somalia facing severe hunger get life-saving food.",
    organization: "World Food Programme",
    url: "https://www.wfp.org/support-us/stories/somalia-hunger-appeal",
  },
  {
    title: "Curious minds.\nHealthier futures.",
    place: "MEDICAL RESEARCH & CARE",
    category: "Health & wellbeing",
    color: "yellow",
    image: "butterfly",
    note: "Today’s discovery, tomorrow’s cure.",
    description:
      "Help power medical research, teaching, and patient care at UW Medicine, so more people can get the care they need.",
    organization: "UW Medicine",
    url: "https://give.uwmedicine.org/help-power-the-future-of-medicine/",
  },
  {
    title: "Wishes\nworth making.",
    place: "WISHES FOR CHILDREN",
    category: "Children & families",
    color: "lavender",
    image: "sun",
    note: "Joy is strong medicine.",
    description:
      "Make-A-Wish International grants life-changing wishes to children with critical illnesses in nearly 50 countries.",
    organization: "Make-A-Wish International",
    url: "https://worldwish.org/",
  },
  {
    title: "Be a champion.\nFor every child.",
    place: "CHILDREN AROUND THE WORLD",
    category: "Children & families",
    color: "pink",
    image: "bee",
    note: "Little gifts, big futures.",
    description:
      "Join UNICEF Philippines’ Champions for Children and give regularly to help children get health, nutrition, education, and protection.",
    organization: "UNICEF Philippines",
    url: "https://donate.unicef.ph/campaign/champions-for-children",
  },
  {
    title: "Every cat\ndeserves a home.",
    place: "COMMUNITY CATS",
    category: "Animals",
    color: "sky",
    image: "cat",
    note: "Small paws, big hearts.",
    description:
      "Support Alley Cat Allies’ work to protect and improve the lives of community cats and kittens.",
    organization: "Alley Cat Allies",
    url: "https://secure.alleycat.org/page/105088/donate/1",
  },
  {
    title: "Paws up\nfor kindness.",
    place: "ANIMAL WELFARE IN THE PHILIPPINES",
    category: "Animals",
    color: "green",
    image: "turtle",
    note: "Be their voice.",
    description:
      "Help PAWS Philippines rescue, shelter, and care for animals, and promote kindness toward all creatures.",
    organization: "PAWS Philippines",
    url: "https://paws.org.ph/donate/",
  },
  {
    title: "Kindness\nhas no species.",
    place: "STOP CRUELTY TO ANIMALS",
    category: "Animals",
    color: "lavender",
    image: "jellyfish-blue",
    note: "Speak up for the ones who can’t.",
    description:
      "Learn how to stand against animal cruelty and report abuse with PAWS Philippines.",
    organization: "PAWS Philippines",
    url: "https://paws.org.ph/stop-cruelty-to-animals/",
  },
  {
    title: "Safe paws.\nSecond chances.",
    place: "RESCUE IN THE PHILIPPINES",
    category: "Animals",
    color: "peach",
    image: "fish",
    note: "Every rescue is a fresh start.",
    description:
      "Support CARA Welfare Philippines in rescuing, caring for, and rehoming dogs and cats in need.",
    organization: "CARA Welfare Philippines",
    url: "https://carawelfare.ph/donate/",
  },
];

const categories = ["All causes", ...new Set(causes.map((cause) => cause.category))];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h15m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Art({ kind, className = "" }: { kind: Drawing | "sun" | "cloud"; className?: string }) {
  const pencilId = `pencil-${useId().replace(/:/g, "")}`;
  return (
    <svg
      className={`art ${className}`}
      viewBox="0 0 240 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <filter
          id={pencilId}
          x="-10%"
          y="-10%"
          width="120%"
          height="120%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.055"
            numOctaves="3"
            seed="8"
            result="wobble"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="wobble"
            scale="1.15"
            xChannelSelector="R"
            yChannelSelector="G"
            result="sketch"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65 0.32"
            numOctaves="3"
            seed="12"
            result="paper"
          />
          <feColorMatrix in="paper" type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="linear" slope="0.5" intercept="0.02" />
            <feFuncG type="linear" slope="0.5" intercept="0.02" />
            <feFuncB type="linear" slope="0.5" intercept="0.02" />
          </feComponentTransfer>
          <feBlend in2="sketch" mode="screen" />
          <feComposite in2="sketch" operator="in" result="grain" />
          <feOffset in="sketch" dx="0.7" dy="-0.5" />
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.18 0" />
          <feMerge>
            <feMergeNode />
            <feMergeNode in="grain" />
          </feMerge>
        </filter>
      </defs>
      <g
        stroke="#47443b"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#${pencilId})`}
      >
        {kind === "cat" && (
          <>
            <path
              d="M165 135c42 13 49-29 30-34-17-5-20 17-9 19"
              strokeWidth="12"
              stroke="#e97848"
            />
            <path
              d="M66 149c-4-28 3-51 26-58h53c27 12 31 35 28 60-20 13-82 13-107-2Z"
              fill="#f6f2e6"
            />
            <path
              d="m72 70 1-42 34 22c13-3 24-3 36 0l30-22 2 46c14 41-2 62-53 62-49 0-66-24-50-66Z"
              fill="#f6f2e6"
            />
            <path d="m75 30 32 21-25 28-10-9Z" fill="#e97848" stroke="none" />
            <path d="m150 48 23-18 2 39-19-2Z" fill="#e97848" stroke="none" />
            <path d="m83 63 6-17m68 16 5-15" strokeWidth="2" />
            <path d="M99 85v5m43-5v5" strokeWidth="5" />
            <path d="m116 99 6 4 6-4m-6 4v7m0 0c-5 6-10 3-12 0m12 0c5 6 10 3 12 0M66 94l-20-4m20 15-20 4m130-16 19-6m-20 17 21 3" />
            <path d="M96 142v16m44-16v16" />
            <path d="m39 47 4-10 5 10 11 4-11 4-4 11-5-11-10-4Z" fill="#e97848" stroke="none" />
          </>
        )}
        {kind === "fish" && (
          <>
            <path
              d="M74 34h91m-81 0-13 24c-41 32-30 95 14 107 20 7 53 7 74 0 44-14 51-73 13-106l-14-25"
              fill="#f6f2e6"
            />
            <path
              d="M60 89c24-10 37 9 61 0s39-4 60 2c13 30 1 61-24 71-23 8-56 7-76-1-25-11-34-46-21-72Z"
              fill="#8bc3cb"
              stroke="none"
            />
            <path d="m140 112 22-15v38l-22-12c-12 22-44 22-53-5 10-24 41-25 53-6Z" fill="#ee7644" />
            <circle cx="103" cy="115" r="2.5" fill="#292b25" stroke="none" />
            <path d="m118 107 7 10-7 11" strokeWidth="2" />
            <circle cx="92" cy="77" r="5" />
            <circle cx="105" cy="60" r="3" />
            <path d="m180 38 4-10 4 10 10 4-10 4-4 10-4-10-10-4Z" fill="#f3bd46" stroke="none" />
          </>
        )}
        {kind === "hamster" && (
          <>
            <circle cx="84" cy="57" r="21" fill="#bd8050" />
            <circle cx="154" cy="57" r="21" fill="#bd8050" />
            <circle cx="84" cy="57" r="10" fill="#f4c8b7" stroke="none" />
            <circle cx="154" cy="57" r="10" fill="#f4c8b7" stroke="none" />
            <path
              d="M66 104c-2-68 110-69 109 0 31 50-2 65-55 65-54 0-83-17-54-65Z"
              fill="#c68c57"
            />
            <path
              d="M89 96c11-3 17 13 31 13s23-17 35-11c22 12 22 37 3 50-17 12-60 11-77-2-17-14-13-42 8-50Z"
              fill="#fff4db"
              stroke="none"
            />
            <path d="M96 89v3m48-3v3" strokeWidth="5" />
            <path d="m114 103 6 4 6-4m-6 4v6" />
            <ellipse cx="79" cy="114" rx="11" ry="6" fill="#efae8b" stroke="none" />
            <ellipse cx="159" cy="114" rx="11" ry="6" fill="#efae8b" stroke="none" />
            <path d="m107 137 13-15 13 15-13 19Z" fill="#f0be49" />
            <path d="m105 133-8-3m37 3 8-3" />
            <path d="M99 169v5m42-5v5" strokeWidth="9" />
            <path d="m192 61 4-9m-1 22h10M48 54l-7-6" />
          </>
        )}
        {kind === "dog" && (
          <>
            <path d="M92 116c-21 10-31 34-27 48h102c4-23-8-43-30-48" fill="#f7f0df" />
            <path
              d="M93 40c-28-2-41 12-39 38-16 39 8 56 25 30l14-68Zm49 0c28-2 41 12 39 38 16 39-8 56-25 30l-14-68Z"
              fill="#986e50"
            />
            <path d="M79 65c0-45 79-45 79 0v38c0 51-80 52-79 0V65Z" fill="#f7f0df" />
            <path d="M82 66c0-23 16-29 28-29v42c-13 10-23 5-28-13Z" fill="#986e50" stroke="none" />
            <path d="M100 83v3m38-3v3" strokeWidth="5" />
            <path d="M109 103q10-8 20 0l-10 8Z" fill="#292b25" />
            <path d="M119 111v7m-15 0c8 7 22 7 30 0" />
            <path d="M114 122v10c0 10 12 10 12 0v-10" fill="#e9a0a3" />
            <path d="m82 141 36 9 33-9-5-11-27 9-31-9Z" fill="#df744a" />
            <circle cx="119" cy="148" r="6" fill="#efc648" />
            <path d="M87 154v10m62-10v10" />
            <path
              d="M187 43c-12-17-26-2-13 10l13 11 13-11c13-12-1-27-13-10Z"
              fill="#df744a"
              stroke="none"
            />
          </>
        )}
        {kind === "flower" && (
          <>
            <path
              d="M121 164V89m0 55c-28 1-41-13-41-26 28-2 39 13 41 26Zm0-18c28 1 41-13 41-26-28-2-39 13-41 26Z"
              fill="#54805c"
            />
            <path
              d="M100 45c-11-35 32-40 40-10 25-20 51 13 24 31 35 8 19 47-11 33 2 34-38 40-43 7-25 23-54-8-29-30-33-8-17-46 19-31Z"
              fill="#ed9eab"
            />
            <circle cx="123" cy="70" r="24" fill="#f6cb55" />
            <path d="M115 65v3m16-3v3m-17 12q9 8 18-1" />
            <path d="M92 166h58" />
            <path d="m45 105 5-10 5 10 10 4-10 5-5 10-5-10-10-5Z" fill="#f6cb55" stroke="none" />
          </>
        )}
        {kind === "home" && (
          <>
            <path d="M60 83v81h120V83" fill="#f4eedc" />
            <path d="m43 86 77-60 77 60-12 15-65-49-64 49Z" fill="#df7854" />
            <path d="M101 164v-52h37v52" fill="#9db6a3" />
            <circle cx="128" cy="139" r="2" fill="#292b25" />
            <path d="M71 106h20v25H71Zm78 0h20v25h-20Z" fill="#f0c95a" />
            <path d="M81 106v25m-10-12h20m68-13v25m-10-12h20" strokeWidth="2" />
            <path d="M105 77c-8-11-19-1-10 7l10 9 10-9c9-8-2-18-10-7Z" fill="#df7854" />
            <path d="M44 165h151m-24-120V24h13v30" />
            <path d="M190 25c7-8 1-13 9-21" stroke="#9e7773" strokeDasharray="3 7" />
          </>
        )}
        {kind === "tree" && (
          <>
            <path d="M111 167V85h20v82" fill="#b98858" />
            <path
              d="M120 31c-29-22-60 5-49 29-36 6-36 51-3 58-8 27 27 45 51 22 24 23 63 5 53-22 34-10 34-47-2-58 8-29-22-50-50-29Z"
              fill="#719a6c"
            />
            <path d="M120 145V75m0 39-24-20m24 33 24-24" />
            <path d="M91 168h61" />
            <path d="m188 44 4-10 4 10 10 4-10 4-4 10-4-10-10-4Z" fill="#d99e3f" stroke="none" />
            <path
              d="M42 136c-8-10-18 0-10 7l10 8 10-8c8-7-2-17-10-7Z"
              fill="#dc895e"
              stroke="none"
            />
          </>
        )}
        {kind === "bird" && (
          <>
            <path
              d="M171 82c-1-43-55-47-65-10L53 48l20 49-33 5c18 34 38 51 72 48 32-2 51-20 54-50l27-11Z"
              fill="#f6f0db"
            />
            <path d="m166 83 27 6-27 11" fill="#e4a841" />
            <path d="M111 107c-33-2-46-28-56-51 34-3 69 15 77 40" fill="#eaa17f" />
            <circle cx="149" cy="78" r="3" fill="#292b25" />
            <path d="M103 149v15m19-17v17m-27 0h16m4 0h16" />
            <path d="m179 115 14-14m-9 12 17 1m-18 0-1 16" stroke="#527f5c" />
            <path d="M46 30 38 20m28 7-1-14" />
            <path
              d="M192 51c-8-11-19 0-10 8l10 9 10-9c9-8-2-19-10-8Z"
              fill="#eaa17f"
              stroke="none"
            />
          </>
        )}
        {kind === "sun" && (
          <>
            <g stroke="#df7347" strokeWidth="3">
              <path d="M120 17v18m0 120v18M42 95H24m192 0h-18M65 40l13 13m85 85 13 13M65 150l13-13m85-85 13-13M88 23l6 17m53 111 7 17M47 65l17 6m112 47 17 7M47 125l17-7m112-47 17-6M88 167l6-16m53-111 7-17" />
            </g>
            <circle cx="120" cy="95" r="49" fill="#f3c650" stroke="#df7347" />
            <path d="M105 88v5m30-5v5m-31 16q16 16 32 0" strokeWidth="3" />
            <circle cx="93" cy="103" r="6" fill="#eaa174" stroke="none" />
            <circle cx="147" cy="103" r="6" fill="#eaa174" stroke="none" />
          </>
        )}
        {kind === "rabbit" && (
          <>
            <path
              d="M87 77C59 31 76 8 89 19c12 10 14 32 17 51m23 0c0-41 9-60 22-53 16 9 0 46-7 61"
              fill="#fff4de"
            />
            <path d="m86 33 9 30m47-30-7 30" stroke="#e69ba9" strokeWidth="6" />
            <path d="M87 123c-17 7-24 28-22 43h109c0-24-13-40-28-45" fill="#fff4de" />
            <path d="M70 99c-1-44 93-47 97-2 20 42-3 50-48 50-46 0-65-15-49-48Z" fill="#fff4de" />
            <path d="M97 102v3m44-3v3" strokeWidth="4" />
            <path d="m114 115 5 4 5-4m-5 4v6m-8 0q8 7 16 0" />
            <ellipse cx="84" cy="118" rx="10" ry="5" fill="#efb6b3" stroke="none" />
            <ellipse cx="152" cy="118" rx="10" ry="5" fill="#efb6b3" stroke="none" />
            <path d="M150 164v-29m0 17 12-8" stroke="#648956" />
            <path d="M151 128c-12-18-24 3-9 7-6 14 17 18 17 3 18-2 8-23-8-10Z" fill="#e994ac" />
            <circle cx="151" cy="135" r="5" fill="#f3ca55" />
            <path d="m48 70 4-9 4 9 9 4-9 4-4 9-4-9-9-4Z" fill="#ceab55" stroke="none" />
          </>
        )}
        {kind === "butterfly" && (
          <>
            <path
              d="M112 91C81 23 30 24 43 74c4 16 24 27 46 32-57-12-61 40-30 45 25 4 41-15 54-35"
              fill="#ed987f"
            />
            <path
              d="M128 91c31-68 82-67 69-17-4 16-24 27-46 32 57-12 61 40 30 45-25 4-41-15-54-35"
              fill="#c0aadf"
            />
            <path d="M104 89C79 51 54 50 61 74c5 12 22 20 43 15Z" fill="#f3cf6d" />
            <path d="M136 89c25-38 50-39 43-15-5 12-22 20-43 15Z" fill="#f6dc9b" />
            <path
              d="M90 120c-20-10-33 1-23 11 9 8 18-1 23-11Zm60 0c20-10 33 1 23 11-9 8-18-1-23-11Z"
              fill="#f7e7c8"
            />
            <path d="M111 85c-9-20-6-29-16-30m34 30c9-20 6-29 16-30" />
            <circle cx="95" cy="54" r="3" fill="#47443b" />
            <circle cx="145" cy="54" r="3" fill="#47443b" />
            <path d="M110 93c0-19 20-19 20 0v39c0 22-20 22-20 0Z" fill="#f4d483" />
            <path d="M115 94v2m10-2v2m-10 10q5 5 10 0" strokeWidth="2.5" />
            <path d="M111 120h18m-17 9h16m-14 9h12M29 40l-6-6m184 92 9 3m-9-15 5-6" />
          </>
        )}
        {kind === "turtle" && (
          <>
            <path
              d="m58 132-16 7 13-18m23 24-5 21c12 8 22 0 23-18m48-4 4 22c14 4 20-7 16-22"
              fill="#9fb77b"
            />
            <path d="M62 129c-5-82 107-83 113 0Z" fill="#80a47c" />
            <path d="m104 76 31-1 17 26-17 29h-31l-17-29Zm0 0L91 65m44 10 13-11m4 37 18-5m-35 34 8 13m-39-13-8 13m-9-42-22-5" />
            <path d="M56 127c30 11 88 11 122 0l-2 19H59Z" fill="#c8d499" />
            <path d="M172 125c0-42 51-43 51-7 0 25-29 33-49 22" fill="#c8d499" />
            <path d="M204 112v3m-7 12q7 5 13-1" strokeWidth="3" />
            <circle cx="192" cy="121" r="5" fill="#e9b09a" stroke="none" />
            <path d="M48 168h154m-144-115 5-9m-20 17-9-2" />
            <path d="M171 48c-9-13-22-1-12 9l12 11 12-11c10-10-3-22-12-9Z" fill="#de916e" />
          </>
        )}
        {kind === "bear" && (
          <>
            <circle cx="79" cy="49" r="22" fill="#bb8b66" />
            <circle cx="160" cy="49" r="22" fill="#bb8b66" />
            <circle cx="79" cy="49" r="11" fill="#e9bf95" stroke="none" />
            <circle cx="160" cy="49" r="11" fill="#e9bf95" stroke="none" />
            <path d="M78 111c-24 14-20 46-10 53h102c12-14 10-42-8-53" fill="#91b9b4" />
            <path d="M62 80c-3-61 117-65 117 0 0 39-26 52-58 52-34 0-59-13-59-52Z" fill="#bb8b66" />
            <ellipse cx="120" cy="99" rx="26" ry="20" fill="#f3dbb4" stroke="none" />
            <path d="M96 77v4m48-4v4" strokeWidth="4.5" />
            <path d="m113 93 7 5 7-5Zm7 5v10m-10 0q10 9 20 0" fill="#47443b" />
            <path d="M119 144c-12-17-28-1-15 12l15 13 15-13c13-13-3-29-15-12Z" fill="#dd8878" />
            <path d="M82 142q-12 13 12 17m62-17q12 13-12 17" strokeWidth="9" stroke="#bb8b66" />
            <path d="m42 79 4-9 4 9 9 4-9 4-4 9-4-9-9-4Z" fill="#e5bc55" stroke="none" />
          </>
        )}
        {kind === "fox" && (
          <>
            <path d="M159 145c47 5 56-39 38-65-4 30-29 24-40 37" fill="#d78c55" />
            <path d="M197 80c-1 14-8 22-16 27l17 18c9-16 10-29-1-45Z" fill="#f9e9ce" />
            <path d="M88 110c-23 12-29 44-22 56h98c7-26-1-46-25-56" fill="#d78c55" />
            <path d="m60 40 46 20h28l44-22-10 57-51 43-49-41Z" fill="#dc945b" />
            <path d="m71 53 23 14-19 18Zm94-1-20 15 15 19Z" fill="#a36951" stroke="none" />
            <path d="m68 97 49 41 51-43-31-9-20 25-22-24Z" fill="#fff0d6" stroke="none" />
            <path d="M93 86v4m46-4v4" strokeWidth="4" />
            <path d="m110 112 7 5 7-5Z" fill="#47443b" />
            <path d="m90 132 51 28m-54-20 51-6v35H87Z" fill="#9bb7ae" />
            <path d="M107 144h11v15h-11Zm-5 5h21v5h-21Z" fill="#f7e5bd" stroke="none" />
            <path d="M42 117l-7 2m12 10-4 7" />
          </>
        )}
        {kind === "hedgehog" && (
          <>
            <path
              d="m61 148-16-19 11-10-12-17 19-6-5-21 22 2 6-22 19 11 16-23 15 21 21-10 4 23 23-1-3 24 17 11-14 16 9 23Z"
              fill="#aa8266"
            />
            <path
              d="M81 113c-13 13-14 34-4 42 21 18 77 17 91-4 13-18-5-60-30-56-18 3-26 22-57 18Z"
              fill="#f6dfb8"
            />
            <path d="M62 120c-19 0-23 10-12 17l30 8" fill="#f6dfb8" />
            <circle cx="49" cy="127" r="5" fill="#47443b" />
            <path d="M84 122v3m49-14v3m-43 25q7 6 13 1m-24 24-4 5m65-5 5 5" strokeWidth="3" />
            <path d="m72 86 7 11m16-24 6 11m19-15 1 11m23-4-4 10m27 9-9 5" />
            <path
              d="M137 140c-17-11-32 5-23 22 10 18 20 9 23 10 9 5 21-6 24-20 3-13-11-22-24-12Z"
              fill="#df8c78"
            />
            <path
              d="M137 141c-2-12 3-18 9-20m-8 9c12 2 18-3 19-11-12-2-18 3-19 11Z"
              fill="#86a66d"
            />
            <path d="m184 51 4-8 4 8 8 4-8 4-4 8-4-8-8-4Z" fill="#e5bc55" stroke="none" />
          </>
        )}
        {kind === "rainbow" && (
          <>
            <path d="M49 130V99a71 71 0 0 1 142 0v31" stroke="#de8f78" strokeWidth="18" />
            <path d="M67 130V99a53 53 0 0 1 106 0v31" stroke="#e6bd61" strokeWidth="17" />
            <path d="M84 130V99a36 36 0 0 1 72 0v31" stroke="#8db39b" strokeWidth="16" />
            <path d="M99 130V99a21 21 0 0 1 42 0v31" stroke="#9da7d3" strokeWidth="14" />
            <path d="M42 152c-27 0-26-32-6-35 2-25 35-26 42-4 24-3 32 33 8 39Z" fill="#fff5dd" />
            <path d="M160 152c-25 0-28-30-7-35 0-26 35-28 41-4 26-2 31 34 6 39Z" fill="#fff5dd" />
            <path
              d="M49 132v2m17-2v2m-17 8q9 6 17 0m99-10v2m17-2v2m-17 8q9 6 17 0"
              strokeWidth="2.7"
            />
            <path
              d="m32 64 4-9 4 9 9 4-9 4-4 9-4-9-9-4Zm169-32 3-7 3 7 8 3-8 4-3 7-3-7-8-4Z"
              fill="#d8b55d"
              stroke="none"
            />
          </>
        )}
        {kind === "watering-can" && (
          <>
            <path d="M142 83c30-25 55 2 42 26-7 14-21 19-40 17" stroke="#669d9b" strokeWidth="14" />
            <path d="M143 83c30-25 55 2 42 26-7 14-21 19-40 17" strokeWidth="2" />
            <path d="m72 101-34-24-11 12 44 47" fill="#8bb8b1" />
            <path d="m23 74 18 9-10 18-17-10Z" fill="#c8d9bf" />
            <path d="m72 81-3 75c19 14 58 14 80-1l-4-74Z" fill="#8bb8b1" />
            <ellipse cx="108" cy="81" rx="36" ry="10" fill="#c8d9bf" />
            <path
              d="M108 70V43m0 16c-19 1-28-9-27-20 20 1 27 11 27 20Zm0-9c19 1 28-9 27-20-20 1-27 11-27 20Z"
              fill="#8daa72"
            />
            <path d="M95 120v3m25-3v3m-22 13q10 9 21-1" strokeWidth="3" />
            <path d="m21 112-4 7m14 5-4 8m14 5-4 8" stroke="#7babc3" strokeWidth="3" />
            <path d="m184 48 4-8 4 8 8 4-8 4-4 8-4-8-8-4Z" fill="#dfb958" stroke="none" />
          </>
        )}
        {kind === "heart-hands" && (
          <>
            <path d="M120 61C96 23 57 54 79 80l41 38 40-38c24-28-17-57-40-19Z" fill="#df8e92" />
            <path
              d="M35 146c10-25 19-45 27-61 7-14 19-9 15 4l-8 27c24-27 36-24 32-10l-16 25 22 12c10 6 9 18-3 18H65l-17 15"
              fill="#d7ae89"
            />
            <path
              d="M205 146c-10-25-19-45-27-61-7-14-19-9-15 4l8 27c-24-27-36-24-32-10l16 25-22 12c-10 6-9 18 3 18h39l17 15"
              fill="#a97f62"
            />
            <path d="m29 147 14-6 24 29-13 9Zm182 0-14-6-24 29 13 9Z" fill="#91aaa9" />
            <path d="m94 62-4 5m-51-8-8-6m20-7-2-10m145 22 8-6m-20-6 2-10" />
            <path d="M110 19v-9m19 10 4-8" stroke="#bf9d52" />
          </>
        )}
        {kind === "seedling" && (
          <>
            <path
              d="M119 108V58m0 31C89 91 74 72 77 53c28 1 43 16 42 36Zm0-16c30 1 49-19 46-41-30 3-46 19-46 41Z"
              fill="#8cac74"
            />
            <path d="m86 63 32 25m36-43-34 28" stroke="#60805a" />
            <path d="m75 111 15 55c19 8 44 8 61 0l14-55Z" fill="#d99474" />
            <path d="M70 105h101v16H70Z" fill="#e4b18b" />
            <path d="M107 137v3m27-3v3m-26 12q12 9 25 0" strokeWidth="3" />
            <ellipse cx="97" cy="147" rx="6" ry="3" fill="#ecbf9b" stroke="none" />
            <ellipse cx="144" cy="147" rx="6" ry="3" fill="#ecbf9b" stroke="none" />
            <path d="M76 175h90m-111-89 7-5m-8-10-6-4m137 9 5-7" />
            <path d="m184 34 4-9 4 9 9 4-9 4-4 9-4-9-9-4Z" fill="#d8b55d" stroke="none" />
          </>
        )}
        {kind === "teacup" && (
          <>
            <path d="M160 88c49-16 51 49 7 49" stroke="#b39bc8" strokeWidth="13" />
            <path d="M160 88c49-16 51 49 7 49" />
            <path d="M66 86h105l-5 49c-6 39-88 39-95 0Z" fill="#c7b5dc" />
            <ellipse cx="118" cy="86" rx="53" ry="12" fill="#ede2c9" />
            <ellipse cx="118" cy="86" rx="42" ry="6" fill="#af8d6a" stroke="none" />
            <path d="M119 116c-12-17-29-1-15 12l15 12 15-12c13-13-4-29-15-12Z" fill="#f4d4c0" />
            <path d="M55 165c24 16 101 16 128 0Z" fill="#e4d9e9" />
            <path
              d="M96 65c-19-20 14-24 1-43m23 41c-19-20 14-24 1-43m23 45c-19-20 14-24 1-43"
              stroke="#b39a83"
            />
            <path d="M174 40c-6-9-16-1-9 6l9 8 9-8c7-7-3-15-9-6Z" fill="#dc9b95" stroke="none" />
            <path d="m47 107-9-3m11 17-9 3" />
          </>
        )}
        {kind === "open-book" && (
          <>
            <path
              d="M120 75C94 58 65 56 40 65v86c26-8 54-5 80 12 25-17 55-20 81-12V65c-29-9-57-6-81 10Z"
              fill="#c19a77"
            />
            <path
              d="M120 69C97 52 69 51 47 58v84c25-6 49-3 73 13 24-16 48-19 74-13V58c-26-7-50-5-74 11Z"
              fill="#fff0cd"
            />
            <path
              d="M120 69v86m-59-75c14-1 29 2 42 8m-42 8c14-1 29 2 42 8m-42 8c14-1 29 2 42 8m-42 8c10-1 20 1 28 4"
              stroke="#a0876e"
            />
            <path
              d="M157 126V97m0 17c-17 0-24-9-23-19 16 0 25 9 23 19Zm0-12c17 1 24-9 23-19-16 1-24 10-23 19Z"
              fill="#94b385"
            />
            <path
              d="m141 130 28-1m-12-57V41m0 15c-15 0-22-8-21-17 15 0 22 8 21 17Zm0-9c15 0 24-10 23-20-16 1-24 10-23 20Z"
              fill="#94b385"
            />
            <path d="m88 35 4-9 4 9 9 4-9 4-4 9-4-9-9-4Z" fill="#d8b55d" stroke="none" />
            <path d="m206 41 6-6m-2 20 9-1M26 121l-7-3" />
          </>
        )}
        {kind === "cloud" && (
          <path
            d="M55 119c-25 0-28-33-5-39-6-27 30-39 43-16 10-41 64-33 66 2 36-12 56 39 20 52Z"
            fill="#f9f7ef"
            stroke="#8297a2"
            strokeWidth="2"
          />
        )}
      </g>
    </svg>
  );
}

type DoodleSpot = {
  src: string;
  className: string;
  rotate: number;
  size: number;
  delay?: number;
  duration?: number;
};

/** One of Elya's drawings, scattered and floating. Click one for fun. */
function Doodle({ src, className, rotate, size, delay = 0, duration = 7 }: DoodleSpot) {
  const [bounced, setBounced] = useState(false);
  return (
    <div
      className={`doodle-spot ${className}`}
      style={{ "--rot": `${rotate}deg` } as CSSProperties}
    >
      <img
        src={`/doodles/${src}`}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`doodle-img${bounced ? " bounced" : ""}`}
        style={
          {
            width: `${size}px`,
            "--delay": `${delay}s`,
            "--dur": `${duration}s`,
          } as CSSProperties
        }
        onPointerDown={() => setBounced(true)}
        onAnimationEnd={(event) => {
          if (event.animationName === "doodle-bounce") setBounced(false);
        }}
      />
    </div>
  );
}

/** Reveals .doodle-spot elements as they enter the viewport, and hides them again on the way back out. */
function useDoodleReveal(dependency: unknown) {
  useEffect(() => {
    const spots = Array.from(document.querySelectorAll<HTMLElement>(".doodle-spot"));
    if (!spots.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("in-view", entry.isIntersecting);
        }
      },
      { threshold: 0.2 },
    );
    spots.forEach((spot) => observer.observe(spot));
    return () => observer.disconnect();
  }, [dependency]);
}

const homeDoodles: DoodleSpot[] = [
  { src: "star-cluster.png", className: "decor-hero-1", rotate: -8, size: 54, delay: 0.2 },
  { src: "hearts.png", className: "decor-hero-2", rotate: 10, size: 58, delay: 1.1, duration: 6 },
  { src: "clover.png", className: "decor-causes-1", rotate: -12, size: 50, delay: 0.4 },
  { src: "bee.png", className: "decor-causes-2", rotate: 9, size: 46, delay: 0.9, duration: 5.5 },
  { src: "turtle.png", className: "decor-causes-3", rotate: -6, size: 64, delay: 0.1, duration: 8 },
  { src: "butterfly-blue.png", className: "decor-causes-4", rotate: 14, size: 44, delay: 1.4 },
  { src: "jellyfish-pink.png", className: "decor-banner-1", rotate: -9, size: 50, delay: 0.3 },
  {
    src: "music-notes.png",
    className: "decor-banner-2",
    rotate: 11,
    size: 42,
    delay: 0.7,
    duration: 6.5,
  },
  { src: "cherries-small.png", className: "decor-footer-1", rotate: -10, size: 40, delay: 0.2 },
];

const aboutDoodles: DoodleSpot[] = [
  { src: "swirl.png", className: "decor-about-1", rotate: -10, size: 56, delay: 0.1 },
  {
    src: "cherries-big.png",
    className: "decor-about-2",
    rotate: 8,
    size: 48,
    delay: 0.6,
    duration: 6,
  },
  {
    src: "sun-small.png",
    className: "decor-about-3",
    rotate: -14,
    size: 44,
    delay: 1,
    duration: 7.5,
  },
  { src: "butterfly-blue.png", className: "decor-about-4", rotate: 12, size: 42, delay: 0.4 },
];

const newsDoodles: DoodleSpot[] = [
  { src: "tulips.png", className: "decor-news-1", rotate: -9, size: 58, delay: 0.2 },
  { src: "starfish.png", className: "decor-news-2", rotate: 13, size: 46, delay: 0.8, duration: 6 },
  {
    src: "dolphin.png",
    className: "decor-news-3",
    rotate: -8,
    size: 60,
    delay: 0.3,
    duration: 7.5,
  },
];

function AboutPage() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const maxLength = 1500;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim() || status === "sending") return;
    setStatus("sending");
    try {
      // Swap YOUR_FORM_ID below for your real Formspree form ID.
      const response = await fetch("https://formspree.io/f/xbgoeyjo", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      if (response.ok) {
        setStatus("sent");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="about-page" aria-labelledby="about-title">
      {aboutDoodles.map((spot) => (
        <Doodle key={spot.className} {...spot} />
      ))}
      <div className="about-grid">
        <div className="about-portrait">
          <img
            src="/elya-hero.png"
            alt="A little cartoon drawing of Elya, with her cat curled up asleep on top of her head."
          />
        </div>
        <div className="about-copy">
          <p className="eyebrow">ABOUT ME</p>
          <h1 id="about-title" className="page-title">
            Hi, I’m <span className="title-period">Elya</span>
            <span className="title-period">.</span>
          </h1>
          <p>
            There are many ways to support children and families affected by the crisis. Whether you give, share, or volunteer, every action helps. Here’s how you can show up and help provide urgent humanitarian aid through trusted organizations working on the ground to deliver food, clean water, health care, and protection to those who need it most.
          </p>
          <p>
            Every cause here links straight to the organization doing the work. And the News page is
            where I share what’s happening out there, so more of us are paying attention.
          </p>
          <p>
            Want to add more causes or news items? Or just say hi? You can do that here, too. I read every message, and I’ll respond if you leave a way for me to reach you:)
          </p>
          <form className="message-form" onSubmit={handleSubmit}>
            <label htmlFor="anon-message">
              Say something. <em>Nobody has to know it’s you.</em>
            </label>
            <textarea
              id="anon-message"
              placeholder="Type whatever's on your mind..."
              maxLength={maxLength}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
            />
            <div className="message-form-bottom">
              <span>
                Feel free to send a message:) {message.length}/{maxLength}
              </span>
              <button type="submit" disabled={status === "sending" || !message.trim()}>
                {status === "sending" ? "Sending…" : "Send it over"} <Arrow />
              </button>
            </div>
            {status === "sent" && (
              <p className="form-note form-success">Sent, with a little hope. Thank you. ♡</p>
            )}
            {status === "error" && (
              <p className="form-note form-error">
                That didn’t quite go through — mind giving it another try?
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function NewsPage() {
  return (
    <section className="news-page" aria-labelledby="news-title">
      {newsDoodles.map((spot) => (
        <Doodle key={spot.className} {...spot} />
      ))}
      <p className="eyebrow section-eyebrow">WHAT’S HAPPENING OUT THERE</p>
      <h1 id="news-title" className="page-title">
        The news<span className="title-period">.</span>
      </h1>
      <p className="news-intro">
        Things happening in the world, shared here so more of us know about them.
      </p>
      <div className="news-list">
        {NEWS_POSTS.map((post, index) => (
          <article className="news-post" key={`${post.date}-${index}`}>
            <p className="news-date">{post.date}</p>
            {post.image && <img className="news-post-image" src={post.image} alt="" />}
            <h2>{post.title}</h2>
            {post.text.split("\n\n").map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>{paragraph}</p>
            ))}
          </article>
        ))}
      </div>
    </section>
  );
}

function pageFromHash(): "home" | "about" | "news" {
  const hash = window.location.hash;
  if (hash.startsWith("#/about")) return "about";
  if (hash.startsWith("#/news")) return "news";
  return "home";
}

function App() {
  const [filter, setFilter] = useState("All causes");
  const [flipped, setFlipped] = useState<Set<number>>(new Set());
  const [explored, setExplored] = useState<Set<number>>(new Set());
  const [dialog, setDialog] = useState<"about" | "how" | null>(null);
  const [shared, setShared] = useState(false);
  const [page, setPage] = useState<"home" | "about" | "news">(() => pageFromHash());
  const firstRender = useRef(true);

  useEffect(() => {
    function syncFromHash() {
      setPage(pageFromHash());
    }
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (page === "home" && window.location.hash === "#causes") {
      const timer = window.setTimeout(() => {
        document.getElementById("causes")?.scrollIntoView({ behavior: "smooth" });
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [page]);

  useDoodleReveal(page);
  function flip(index: number) {
    setFlipped((previous) => {
      const next = new Set(previous);
      next.has(index) ? next.delete(index) : next.add(index);
      return next;
    });
    setExplored((previous) => new Set(previous).add(index));
  }
  function surprise() {
    const remaining = causes.map((_, i) => i).filter((i) => !explored.has(i));
    const pool = remaining.length ? remaining : causes.map((_, i) => i);
    const selected = pool[Math.floor(Math.random() * pool.length)];
    setFilter("All causes");
    setFlipped((previous) => new Set(previous).add(selected));
    setExplored((previous) => new Set(previous).add(selected));
    window.setTimeout(
      () =>
        document
          .getElementById(`cause-${selected}`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" }),
      80,
    );
  }
  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      window.setTimeout(() => setShared(false), 3000);
    } catch {
      setDialog("about");
    }
  }
  return (
    <div className="site-shell">
      <header className="header">
        <a href="#" className="brand" aria-label="Make a Difference home">
          <img className="brand-sun" src="/cards/sun.png" alt="" />
          <span>
            Make a<span className="brand-small">Difference.</span>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#causes">
            The good stuff <span className="nav-count">{causes.length}</span>
          </a>
          <button onClick={() => setDialog("how")}>How it works</button>
          <a href="#/news" className={page === "news" ? "active" : ""}>
            News
          </a>
          <a href="#/about" className={page === "about" ? "active" : ""}>
            About
          </a>
          <button onClick={() => setDialog("about")}>
            My little why <Arrow diagonal />
            <br />
          </button>
        </nav>
        <span className="header-note">
          <span /> A little kindness goes a long way
        </span>
      </header>

      <main>
        {page === "home" && (
          <>
            <section className="hero" aria-labelledby="hero-title">
              <Doodle {...homeDoodles[0]} />
              <Doodle {...homeDoodles[1]} />
              <div className="hero-doodle sun-doodle">
                <img className="art" src="/cards/sun.png" alt="" />
                <span>hey, sunshine!</span>
              </div>
              <div className="hero-content">
                <p className="eyebrow">
                  <span /> SMALL ACTS. REAL-WORLD GOOD. <span />
                </p>
                <h1 id="hero-title">
                  A little care.
                  <br />A <span className="fg-inline-italic">lot</span> of change
                  <span className="title-period">.</span>
                </h1>
                <p className="hero-description">
                  The world could use a little more good.
                  <br />
                  Find a cause, meet a friend, and show up in your own way.
                </p>
                <a href="#causes" className="primary-button">
                  Find your little way <Arrow />
                </a>
                <span className="hero-handnote">
                  big hearts welcome here <span>⌁</span>
                </span>
              </div>
              <div className="hero-cat">
                <img className="art" src="/cards/cat.png" alt="" />
                <span>you can make a difference.</span>
                <svg className="cat-arrow" viewBox="0 0 75 55" fill="none">
                  <path
                    d="M69 4C60 41 23 8 8 43m0 0 1-14M8 43l14-5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="hero-tree">
                <img className="art" src="/cards/seedling.png" alt="" />
                <span>good grows here.</span>
              </div>
              <span className="hero-spark spark-one">✧</span>
              <span className="hero-spark spark-two">✧</span>
              <div className="ground-line" />
            </section>

            <section id="causes" className="causes-section">
              <Doodle {...homeDoodles[2]} />
              <Doodle {...homeDoodles[3]} />
              <Doodle {...homeDoodles[4]} />
              <Doodle {...homeDoodles[5]} />
              <div className="section-heading">
                <div>
                  <p className="eyebrow section-eyebrow">A LITTLE COLLECTION OF GOOD</p>
                  <h2>
                    Pick a card. <span>Find your cause.</span>
                  </h2>
                </div>
                <div className="flip-note">
                  a little curiosity looks good on you
                  <svg width="58" height="30" viewBox="0 0 58 30" fill="none">
                    <path
                      d="M3 3c7 23 33 4 48 19m0 0-12-2m12 2-2-12"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
              <div className="collection-toolbar">
                <div className="filters" aria-label="Filter causes">
                  {categories.map((label) => (
                    <button
                      className={filter === label ? "filter active" : "filter"}
                      onClick={() => setFilter(label)}
                      aria-pressed={filter === label}
                      key={label}
                    >
                      {label}
                      {label === "All causes" && <span>{causes.length}</span>}
                    </button>
                  ))}
                </div>
                <button className="surprise-button" onClick={surprise}>
                  <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path
                      d="m3 4 14 12m-4 0h4v-4M3 16 17 4m-4 0h4v4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>{" "}
                  Surprise me
                </button>
              </div>
              <div className="card-grid">
                {causes.map(
                  (cause, index) =>
                    (filter === "All causes" || filter === cause.category) && (
                      <article
                        id={`cause-${index}`}
                        className={`cause-card ${cause.color} ${flipped.has(index) ? "is-flipped" : ""}`}
                        key={`${cause.url}-${index}`}
                      >
                        <div className="card-inner">
                          <button
                            className="card-face card-front"
                            onClick={() => flip(index)}
                            aria-label={`Flip card: ${cause.place}`}
                            aria-expanded={flipped.has(index)}
                            tabIndex={flipped.has(index) ? -1 : 0}
                            inert={flipped.has(index)}
                          >
                            <span className="card-top">
                              <span className="card-place">{cause.place}</span>
                              <span className="card-number">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                            </span>
                            <h3>
                              {cause.title.split("\n").map((line, i) => (
                                <span key={i}>{line}</span>
                              ))}
                            </h3>
                            <img className="card-img" src={`/cards/${cause.image}.png`} alt="" draggable={false} />
                            <span className="card-note">{cause.note}</span>
                            <span className="card-bottom">
                              <span>Little act, big impact</span>
                              <span className="flip-label">
                                Flip me{" "}
                                <svg width="17" height="17" viewBox="0 0 20 20" fill="none">
                                  <path
                                    d="M16 7a6 6 0 1 0 0 6m0-10v4h-4"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </span>
                            </span>
                          </button>
                          <div className="card-face card-back" inert={!flipped.has(index)}>
                            <div className="card-top">
                              <span className="card-place">{cause.place}</span>
                              <button
                                className="close-card"
                                onClick={() => flip(index)}
                                aria-label="Flip card back"
                              >
                                ↶
                              </button>
                            </div>
                            <span className="back-eyebrow">HERE’S HOW YOU CAN SHOW UP</span>
                            <h3>{cause.title.replace("\n", " ")}</h3>
                            <p>{cause.description}</p>
                            <div className="card-organization">
                              ON THE GROUND WITH<strong>{cause.organization}</strong>
                            </div>
                            <a
                              href={cause.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="donate-link"
                            >
                              Visit & make a difference <Arrow diagonal />
                            </a>
                          </div>
                        </div>
                      </article>
                    ),
                )}
              </div>
              <div className="collection-bottom">
                <span>
                  <img className="tiny-sun" src="/cards/sun.png" alt="" /> Different causes. One shared world.
                </span>
                <span>
                  {explored.size} of {causes.length} little possibilities explored{" "}
                  <span className="progress-dots">
                    {causes.map((_, index) => (
                      <i key={index} className={explored.has(index) ? "seen" : ""} />
                    ))}
                  </span>
                </span>
              </div>
            </section>
            <section className="kindness-banner">
              <Doodle {...homeDoodles[6]} />
              <Doodle {...homeDoodles[7]} />
              <img className="banner-sun" src="/cards/sun.png" alt="" />
              <div>
                <p className="eyebrow">YOU DON’T HAVE TO DO EVERYTHING.</p>
                <h2>
                  Just a little something <em>means a lot.</em>
                </h2>
                <p>Give if you can. Share if you can’t. Caring is a pretty good place to start.</p>
              </div>
              <button onClick={share}>
                {shared ? "Link copied. Pass it on!" : "Pass a little good along"}{" "}
                <Arrow diagonal />
              </button>
            </section>
          </>
        )}
        {page === "news" && <NewsPage />}
        {page === "about" && <AboutPage />}
      </main>
      <footer>
        <Doodle {...homeDoodles[8]} />
        <a className="footer-brand" href="#">
          Make a Difference.
        </a>
        <span>A small corner of the internet. A softer spot for the world.</span>
        <button onClick={() => setDialog("about")}>
          Made with a little hope <span>♡</span>
        </button>
        <a href="#" className="back-top" aria-label="Back to top">
          ↑
        </a>
      </footer>
      {dialog && (
        <div className="modal-overlay" onClick={() => setDialog(null)}>
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            className="info-modal"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Escape") setDialog(null);
            }}
          >
            <button
              className="modal-close"
              onClick={() => setDialog(null)}
              autoFocus
              aria-label="Close dialog"
            >
              ×
            </button>
            <img className="modal-spark-img" src="/cards/sun.png" alt="" />
            <p className="eyebrow">A LITTLE KINDNESS, EXPLAINED</p>
            <h2 id="dialog-title">
              {dialog === "how" ? "Small steps. Real good." : "A softer spot for the world."}
            </h2>
            {dialog === "how" ? (
              <ol>
                <li>
                  <strong>Follow your curiosity.</strong> Browse the cards or choose a cause close
                  to your heart.
                </li>
                <li>
                  <strong>Give it a flip.</strong> Meet the organizations helping people on the
                  ground.
                </li>
                <li>
                  <strong>Show up your way.</strong> Visit their website to give, learn, or share
                  their work.
                </li>
              </ol>
            ) : (
              <>
                <p>
                  This little collection makes it easier to find ways to support people in crisis.
                  I believe caring can be the beginning of something bigger.
                </p>
                <p>I’m an independent resource, not a charity or fundraising platform. Every
                  donation link takes you directly to the organization. Please review their work and
                  donation terms before giving.</p>
                <p>
                  Let's all Make a Difference together!
                </p>
              </>
            )}
            <button className="primary-button" onClick={() => setDialog(null)}>
              Let’s do a little good together <Arrow />
            </button>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;

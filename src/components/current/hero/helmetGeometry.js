/**
 * REV-A-THON 3.0
 * Angular Kabuto + Aggressive Oni Menpo
 *
 * Geometry-only SVG data.
 * Centre axis: x = 330
 */

export const VIEW = {
  x: 0,
  y: -24,
  w: 660,
  h: 680,
};

const W = 660;

/* =====================================================
   HELPERS
===================================================== */

export const mirror = (d) =>
  d.replace(
    /(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g,
    (_, x, y) =>
      `${+(W - Number(x)).toFixed(2)},${y}`
  );

const pair = (leftId, rightId, d, extra = {}) => [
  { id: leftId, d, ...extra },
  { id: rightId, d: mirror(d), ...extra },
];

/* =====================================================
   LAYERS
===================================================== */

export const LAYERS = [

  /* 01. CONSTRUCTION */

  {
    id: "construction",
    phase: "construction",
    tone: "construction",
    paths: [
      { id: "axis", d: "M330,0 L330,630" },
      { id: "hornGuide", d: "M80,140 L580,140" },
      { id: "crestGuide", d: "M140,204 L520,204" },
      { id: "bowlGuide", d: "M110,352 L550,352" },
      { id: "visorGuide", d: "M100,426 L560,426" },
      { id: "faceGuide", d: "M150,540 L510,540" },
      {
        id: "bowlArc",
        d: "M160,352 L176,286 L214,230 L270,198 L330,184 L390,198 L446,230 L484,286 L500,352",
      },
    ],
  },

  /* 02. NECK GUARD */

  {
    id: "neckGuard",
    phase: "guards",
    tone: "main",
    paths: [
      ...pair(
        "neckGuardLeft",
        "neckGuardRight",
        `
          M174,374
          L150,426
          L102,480
          L78,550
          L112,568
          L164,556
          L210,516
          L242,432
          Z
        `,
        { fill: true }
      ),

      ...pair(
        "neckEdgeLeft",
        "neckEdgeRight",
        `
          M102,480
          L150,474
          L204,434
        `
      ),

      ...pair(
        "neckLaceLeft",
        "neckLaceRight",
        `
          M116,498
          L138,516
          L160,500
          L182,518
        `,
        { fine: true }
      ),

      ...pair(
        "neckLayer1Left",
        "neckLayer1Right",
        `
          M174,388
          L152,434
          L102,476
          L88,520
          L124,516
          L198,462
          L214,410
          Z
        `,
        { fill: true }
      ),

      ...pair(
        "neckLayer2Left",
        "neckLayer2Right",
        `
          M194,424
          L170,462
          L126,520
          L114,548
          L150,542
          L214,488
          L230,446
          Z
        `,
        { fill: true }
      ),

      ...pair(
        "neckLayer3Left",
        "neckLayer3Right",
        `
          M216,462
          L194,498
          L158,552
          L150,578
          L186,574
          L242,522
          L254,484
          Z
        `,
        { fill: true }
      ),

      ...pair(
        "neckLayerEdgeLeft",
        "neckLayerEdgeRight",
        `
          M88,520
          L124,516
          L164,494
          L198,462
        `
      ),

      ...pair(
        "neckBottomLeft",
        "neckBottomRight",
        `
          M150,578
          L186,586
          L214,570
          L242,550
        `
      ),
    ],
  },

  /* 03. CRESCENT HORNS */

  {
    id: "horns",
    phase: "crest",
    tone: "main",
    paths: [
      {
        id: "hornLeft",
        d: `
          M294,222
          C276,190 252,166 224,151
          C194,135 166,112 140,80
          C119,54 96,30 70,22
          C91,57 112,91 128,127
          C147,178 179,219 222,252
          C220,231 218,209 216,188
          C246,164 275,186 294,222
          Z
        `,
        fill: true,
      },

      {
        id: "hornRight",
        d: `
          M366,222
          C384,190 408,166 436,151
          C466,135 494,112 520,80
          C541,54 564,30 590,22
          C569,57 548,91 532,127
          C513,178 481,219 438,252
          C440,231 442,209 444,188
          C414,164 385,186 366,222
          Z
        `,
        fill: true,
      },

      {
        id: "hornOutlineLeft",
        d: `
          M294,222
          C276,190 252,166 224,151
          C194,135 166,112 140,80
          C119,54 96,30 70,22
        `,
      },

      {
        id: "hornOutlineRight",
        d: `
          M366,222
          C384,190 408,166 436,151
          C466,135 494,112 520,80
          C541,54 564,30 590,22
        `,
      },

      {
        id: "hornInnerLeft",
        d: `
          M70,22
          C112,65 151,113 166,157
          C178,193 196,224 222,252
        `,
      },

      {
        id: "hornInnerRight",
        d: `
          M590,22
          C548,65 509,113 494,157
          C482,193 464,224 438,252
        `,
      },

      {
        id: "hornRidgeLeft",
        d: `
          M94,38
          C139,81 178,124 205,163
          C226,181 251,191 274,211
        `,
        fine: true,
      },

      {
        id: "hornRidgeRight",
        d: `
          M566,38
          C521,81 482,124 455,163
          C434,181 409,191 386,211
        `,
        fine: true,
      },

      {
        id: "hornBaseLeft",
        d: "M266,190 L246,212 L230,246",
      },

      {
        id: "hornBaseRight",
        d: "M394,190 L414,212 L430,246",
      },
    ],
  },

  /* 04. ANGULAR SHELL */

  {
    id: "shell",
    phase: "shell",
    tone: "main",
    paths: [
      {
        id: "bowl",
        d: `
          M160,352
          L176,286
          L214,230
          L270,198
          L330,184
          L390,198
          L446,230
          L484,286
          L500,352
          Z
        `,
        fill: true,
      },

      {
        id: "bowlOutline",
        d: `
          M160,352
          L176,286
          L214,230
          L270,198
          L330,184
          L390,198
          L446,230
          L484,286
          L500,352
        `,
      },

      {
        id: "bowlCentreRidge",
        d: "M330,184 L330,352",
      },

      {
        id: "bowlRibs",
        d: `
          M330,184 L270,198 L214,230 L176,286
          M330,184 L390,198 L446,230 L484,286
          M330,202 L270,232 L230,276 L206,336
          M330,202 L390,232 L430,276 L454,336
          M270,198 L286,246 L296,296 L306,352
          M390,198 L374,246 L364,296 L354,352
          M214,230 L248,270 L268,310 L280,352
          M446,230 L412,270 L392,310 L380,352
        `,
        fine: true,
      },

      {
        id: "bowlPanelLeft",
        d: "M176,286 L230,276 L270,232 L330,202",
        fine: true,
      },

      {
        id: "bowlPanelRight",
        d: "M484,286 L430,276 L390,232 L330,202",
        fine: true,
      },

      {
        id: "bowlLowerRim",
        d: `
          M160,352
          L220,366
          L280,372
          L330,374
          L380,372
          L440,366
          L500,352
        `,
      },

      {
        id: "rearBowlSeam",
        d: "M214,230 L270,218 L330,210 L390,218 L446,230",
        fine: true,
      },
    ],
  },

  /* 05. FRONTAL BAND */

  {
    id: "frontalBand",
    phase: "shell",
    tone: "main",
    paths: [
      {
        id: "band",
        d: `
          M156,300
          L218,286
          L270,280
          L330,278
          L390,280
          L442,286
          L504,300
          L494,348
          L430,364
          L330,370
          L230,364
          L166,348
          Z
        `,
        fill: true,
      },

      {
        id: "bandTop",
        d: "M156,300 L218,286 L270,280 L330,278 L390,280 L442,286 L504,300",
      },

      {
        id: "bandBottom",
        d: "M166,348 L230,364 L330,370 L430,364 L494,348",
      },

      {
        id: "bandUpperRim",
        d: "M162,310 L230,298 L330,292 L430,298 L498,310",
        fine: true,
      },

      {
        id: "bandScallop",
        d: `
          M166,348
          L186,342 L206,350 L226,344
          L246,354 L266,346 L286,356
          L306,350 L330,360 L354,350
          L374,356 L394,346 L414,354
          L434,344 L454,350 L474,342
          L494,348
        `,
        fine: true,
      },
    ],
  },

  /* 06. CENTRAL CREST */

  {
    id: "ornament",
    phase: "crest",
    tone: "main",
    paths: [
      {
        id: "crestBase",
        d: `
          M292,304
          L300,278
          L330,256
          L360,278
          L368,304
          L360,342
          L300,342
          Z
        `,
        fill: true,
      },

      {
        id: "crestBaseOutline",
        d: "M292,304 L300,278 L330,256 L360,278 L368,304 L360,342 L300,342 Z",
      },

      {
        id: "monOuter",
        d: "M330,270 A25,25 0 1,0 330,320 A25,25 0 1,0 330,270",
      },

      {
        id: "monInner",
        d: "M330,280 L344,296 L330,310 L316,296 Z",
        fine: true,
      },

      {
        id: "monCentre",
        d: "M330,290 L330,300",
        fine: true,
      },

      {
        id: "crestLowerRidge",
        d: "M300,342 L330,354 L360,342",
      },
    ],
  },

  /* 07. SIDE ORNAMENTS */

  {
    id: "sideOrnaments",
    phase: "guards",
    tone: "main",
    paths: [
      ...pair(
        "flapLeft",
        "flapRight",
        `
          M168,286
          L126,278
          L82,310
          L66,344
          L76,376
          L110,394
          L158,382
          L188,348
          Z
        `,
        { fill: true }
      ),

      ...pair(
        "flapBorderLeft",
        "flapBorderRight",
        "M168,298 L132,290 L102,310 L82,340 L96,370 L124,378 L158,366"
      ),

      ...pair(
        "flapInnerLeft",
        "flapInnerRight",
        "M104,330 L124,310 L150,330 L148,354 L128,358",
        { fine: true }
      ),

      {
        id: "flapMonLeft",
        d: "M104,338 A18,18 0 1,0 140,338 A18,18 0 1,0 104,338",
      },

      {
        id: "flapMonRight",
        d: "M520,338 A18,18 0 1,0 556,338 A18,18 0 1,0 520,338",
      },
    ],
  },

  /* 08. VISOR */

  {
    id: "visor",
    phase: "face",
    tone: "main",
    paths: [
      {
        id: "visor",
        d: `
          M150,366
          L214,382
          L270,390
          L330,394
          L390,390
          L446,382
          L510,366
          L494,422
          L432,444
          L330,450
          L228,444
          L166,422
          Z
        `,
        fill: true,
      },

      {
        id: "visorOutline",
        d: "M150,366 L214,382 L270,390 L330,394 L390,390 L446,382 L510,366",
      },

      {
        id: "visorLower",
        d: "M166,422 L228,444 L330,450 L432,444 L494,422",
      },

      {
        id: "visorLip",
        d: "M164,400 L230,416 L330,422 L430,416 L496,400",
        fine: true,
      },

      {
        id: "visorCentre",
        d: "M330,394 L330,450",
        fine: true,
      },
    ],
  },

  
 
  /* 09. EXTENDED ONI MENPO */

  {
    id: "face",
    phase: "face",
    tone: "main",
    paths: [

      /* Extended faceplate silhouette */

      {
        id: "mask",
        d: `
          M194,430
          L466,430
          L450,510
          L430,568
          L386,626
          L330,652
          L274,626
          L230,568
          L210,510
          Z
        `,
        fill: true,
      },

      {
        id: "maskOutline",
        d: `
          M194,430
          L466,430
          L450,510
          L430,568
          L386,626
          L330,652
          L274,626
          L230,568
          L210,510
          Z
        `,
      },

      /* Upper open face — no eyes or brows.
         The helmet visor forms the upper boundary. */

      ...pair(
        "templeOpeningLeft",
        "templeOpeningRight",
        `
          M210,454
          L246,466
          L276,484
          L300,504
        `,
        { fine: true }
      ),

      /* Broad angular nose bridge */

      {
        id: "noseBridge",
        d: `
          M310,472
          L350,472
          L362,510
          L350,532
          L330,542
          L310,532
          L298,510
          Z
        `,
        fill: true,
      },

      {
        id: "noseOutline",
        d: `
          M310,472
          L350,472
          L362,510
          L350,532
          L330,542
          L310,532
          L298,510
          Z
        `,
      },

      {
        id: "noseRidge",
        d: "M330,476 L330,526",
        fine: true,
      },

      /* Flared nostrils */

      ...pair(
        "nostrilLeft",
        "nostrilRight",
        `
          M300,520
          L314,512
          L324,526
          L310,532
          Z
        `,
        { fill: true }
      ),

      ...pair(
        "nostrilRimLeft",
        "nostrilRimRight",
        "M300,520 L314,512 L324,526"
      ),

      /* Extended cheek armour */

      ...pair(
        "cheekLeft",
        "cheekRight",
        `
          M198,486
          L232,492
          L270,516
          L300,540
          L278,566
          L246,552
          L216,530
          Z
        `,
        { fill: true }
      ),

      ...pair(
        "cheekBoneUpperLeft",
        "cheekBoneUpperRight",
        `
          M198,486
          L232,492
          L270,516
          L300,540
        `
      ),

      ...pair(
        "cheekBoneLowerLeft",
        "cheekBoneLowerRight",
        `
          M216,530
          L246,552
          L278,566
          L300,540
        `
      ),

      ...pair(
        "cheekFacetLeft",
        "cheekFacetRight",
        `
          M232,492
          L240,526
          L260,550
          L278,566
        `,
        { fine: true }
      ),

      /* Open snarling mouth */

      {
        id: "mouthCavity",
        d: `
          M246,532
          L278,522
          L306,530
          L330,540
          L354,530
          L382,522
          L414,532
          L402,580
          L374,606
          L330,620
          L286,606
          L258,580
          Z
        `,
        fill: true,
      },

      {
        id: "mouthOutline",
        d: `
          M246,532
          L278,522
          L306,530
          L330,540
          L354,530
          L382,522
          L414,532
          L402,580
          L374,606
          L330,620
          L286,606
          L258,580
          Z
        `,
      },

      /* Upper lip */

      {
        id: "upperLip",
        d: `
          M246,532
          L278,522
          L306,530
          L330,540
          L354,530
          L382,522
          L414,532
        `,
      },

      /* Long downward-curving tusks */

      ...pair(
        "fangLeft",
        "fangRight",
        `
          M272,534
          C280,538 290,540 294,548
          C300,564 292,590 280,612
          C284,588 278,568 272,554
          C268,546 268,538 272,534
          Z
        `,
        { fill: true, fillTone: "main" }
      ),

      ...pair(
        "fangEdgeLeft",
        "fangEdgeRight",
        `
          M272,534
          C280,542 292,542 294,552
          C298,570 290,594 280,612
        `
      ),

      /* Lower teeth */

      ...pair(
        "lowerToothLeft",
        "lowerToothRight",
        `
          M296,602
          L312,590
          L322,606
          L316,616
          Z
        `,
        { fill: true, fillTone: "main" }
      ),

      {
        id: "lowerToothCentre",
        d: "M324,610 L330,596 L336,610 L330,618 Z",
        fill: true,
        fillTone: "main",
      },

      /* Long jaw structure */

      {
        id: "jawRidge",
        d: `
          M258,580
          L278,626
          L330,652
          L382,626
          L402,580
        `,
      },

      {
        id: "chinDetail",
        d: `
          M294,632
          L330,642
          L366,632
        `,
      },

      /* Muzzle separation */

      {
        id: "muzzleRidge",
        d: `
          M310,540
          L330,550
          L350,540
        `,
        fine: true,
      },

      /* Side facial grooves */

      ...pair(
        "templeGrooveLeft",
        "templeGrooveRight",
        `
          M210,478
          L226,518
          L246,542
        `,
        { fine: true }
      ),
    ],
  },



  /* 10. FINE DETAILS */

  {
    id: "details",
    phase: "details",
    tone: "fine",
    paths: [
      {
        id: "hornEtchLeft",
        d: `
          M96,42
          C134,82 164,119 184,156
          M116,64
          C151,103 177,137 196,171
        `,
      },

      {
        id: "hornEtchRight",
        d: `
          M564,42
          C526,82 496,119 476,156
          M544,64
          C509,103 483,137 464,171
        `,
      },

      {
        id: "rivetBowlLeft",
        d: "M242,286 A4,4 0 1,0 250,286 A4,4 0 1,0 242,286",
      },

      {
        id: "rivetBowlRight",
        d: "M410,286 A4,4 0 1,0 418,286 A4,4 0 1,0 410,286",
      },

      {
        id: "rivetBowlLowerLeft",
        d: "M210,332 A4,4 0 1,0 218,332 A4,4 0 1,0 210,332",
      },

      {
        id: "rivetBowlLowerRight",
        d: "M442,332 A4,4 0 1,0 450,332 A4,4 0 1,0 442,332",
      },

      {
        id: "bandRivetLeft",
        d: "M210,326 A4,4 0 1,0 218,326 A4,4 0 1,0 210,326",
      },

      {
        id: "bandRivetRight",
        d: "M442,326 A4,4 0 1,0 450,326 A4,4 0 1,0 442,326",
      },

      {
        id: "bandRivetCentreLeft",
        d: "M302,326 A4,4 0 1,0 310,326 A4,4 0 1,0 302,326",
      },

      {
        id: "bandRivetCentreRight",
        d: "M350,326 A4,4 0 1,0 358,326 A4,4 0 1,0 350,326",
      },

      {
        id: "noseRivet",
        d: "M326,516 A4,4 0 1,0 334,516 A4,4 0 1,0 326,516",
      },

      ...pair(
        "cheekRivetLeft",
        "cheekRivetRight",
        "M260,526 L266,526"
      ),

      ...pair(
        "laceA",
        "laceB",
        "M96,466 L112,450"
      ),

      ...pair(
        "laceC",
        "laceD",
        "M110,482 L126,466"
      ),

      ...pair(
        "laceE",
        "laceF",
        "M124,498 L140,482"
      ),

      ...pair(
        "maskSeamLeft",
        "maskSeamRight",
        "M210,490 L232,510 L258,530",
        { fine: true }
      ),
    ],
  },
];

/* =====================================================
   CRIMSON HIGHLIGHTS
===================================================== */

export const HIGHLIGHT_IDS = [
  "hornOutlineLeft",
  "hornOutlineRight",
  "bowlOutline",
  "bandTop",
  "visorOutline",
  "flapBorderLeft",
  "flapBorderRight",
  "maskOutline",
  "mouthOutline",
  "cheekBoneUpperLeft",
  "cheekBoneUpperRight",
  "cheekBoneLowerLeft",
  "cheekBoneLowerRight",
];

/* =====================================================
   COLOURS
===================================================== */

export const TONES = {
  main: "#DC143C",
  fine: "#8B1028",
  construction: "#460817",
  annotation: "#FF355E",
  highlight: "#DC143C",
  shadow: "#460817",
  glow: "#FF355E",
  occluder: "#000000",
};

/* =====================================================
   STROKE WIDTHS
===================================================== */

export const STROKE_WIDTH = {
  main: 2.2,
  fine: 1.15,
  construction: 0.9,
  annotation: 0.85,
  highlight: 2.4,
};

/* =====================================================
   ANIMATION PHASES
===================================================== */

export const PHASES = [
  "construction",
  "crest",
  "shell",
  "guards",
  "face",
  "details",
];
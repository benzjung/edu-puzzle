const artworkVariants = {
  science: [
    {
      title: 'ห้องทดลองแสนสนุก',
      colors: ['#c5f5e8', '#80d5d4'],
      scene: `<rect x="74" y="286" width="352" height="28" rx="14" fill="#538b8b"/><path d="M118 314v56m263-56v56" stroke="#538b8b" stroke-width="16" stroke-linecap="round"/><path d="M166 104h64m-48 0v55l-42 94q-12 26 17 26h84q29 0 17-26l-42-94v-55" fill="#f8ffff" stroke="#558b9d" stroke-width="10" stroke-linejoin="round"/><path d="M151 230q42-18 83 0l17 30q4 10-10 10h-96q-15 0-10-10z" fill="#ffb16e"/><circle cx="181" cy="244" r="8" fill="#fff"/><circle cx="212" cy="252" r="6" fill="#fff"/><path d="M306 175h45v82h-45z" fill="#fff" stroke="#64748b" stroke-width="8"/><path d="M328 173v-45h46m-55 45 34-32m-10 90h-45" fill="none" stroke="#64748b" stroke-width="12" stroke-linecap="round"/><circle cx="369" cy="126" r="15" fill="#f28a78"/>`,
    },
    {
      title: 'ผจญภัยในอวกาศ',
      colors: ['#26336e', '#7968c8'],
      scene: `<circle cx="250" cy="208" r="82" fill="#ffcf68"/><circle cx="224" cy="181" r="22" fill="#ffe59b"/><path d="M91 210a160 76 0 1 0 318 0a160 76 0 1 0-318 0" fill="none" stroke="#e9e9ff" stroke-width="8" transform="rotate(-18 250 210)"/><circle cx="121" cy="155" r="25" fill="#55c8cc"/><circle cx="381" cy="242" r="31" fill="#f284a5"/><path d="m105 112 5 15 16 1-12 10 4 15-13-8-13 8 4-15-12-10 16-1zM380 112l4 12 13 1-10 8 3 12-10-7-11 7 4-12-10-8 13-1zM179 83l3 9 10 1-8 6 3 9-8-5-8 5 3-9-8-6 10-1z" fill="#fff"/><circle cx="138" cy="302" r="7" fill="#fff"/><circle cx="337" cy="326" r="10" fill="#fff"/>`,
    },
    {
      title: 'ธรรมชาติรอบตัว',
      colors: ['#d4f3ba', '#77c99d'],
      scene: `<path d="M67 326q91-53 183 0t183 0v54H67z" fill="#4ab7a0"/><path d="M68 326q91-53 183 0t183 0" fill="none" stroke="#d7fbeb" stroke-width="12"/><path d="M247 306V138" stroke="#76563f" stroke-width="23" stroke-linecap="round"/><circle cx="246" cy="134" r="83" fill="#47b979"/><circle cx="190" cy="168" r="52" fill="#68ce87"/><circle cx="297" cy="170" r="55" fill="#36a96d"/><path d="M112 313q32-61 65-10l-18 20zm224 1q26-50 54-7l-17 19z" fill="#f3a978"/><circle cx="156" cy="302" r="5" fill="#243b36"/><circle cx="367" cy="306" r="5" fill="#243b36"/><path d="M89 118q27-29 49 0-22 31-49 0zm23-4 18-21m187 45q30-28 55 0-25 31-55 0zm27-5 18-20" fill="#fff" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M142 220q18-32 36 0-18 24-36 0m150 38q18-32 36 0-18 24-36 0" fill="#a8e567"/>`,
    },
  ],
  math: [
    {
      title: 'ตัวเลขและรูปทรง',
      colors: ['#e7d9ff', '#a8a4f5'],
      scene: `<rect x="87" y="142" width="122" height="122" rx="28" fill="#fff"/><text x="148" y="222" text-anchor="middle" font-size="75" font-weight="800" fill="#7758d8">＋</text><circle cx="326" cy="201" r="67" fill="#fff"/><text x="326" y="224" text-anchor="middle" font-size="72" font-weight="800" fill="#f18f73">÷</text><path d="m247 277 73 91H174z" fill="#ffcd65" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><circle cx="117" cy="327" r="26" fill="#55c6b0"/><rect x="353" y="291" width="54" height="54" rx="12" fill="#f57ea2" transform="rotate(18 380 318)"/><text x="253" y="115" text-anchor="middle" font-size="35" font-weight="800" fill="#fff">3 × 4 = 12</text>`,
    },
    {
      title: 'กราฟและแผนภาพ',
      colors: ['#d6f1ff', '#8cc8ef'],
      scene: `<rect x="94" y="111" width="312" height="248" rx="24" fill="#fff" opacity=".94"/><path d="M142 316V163m0 153h218" stroke="#64748b" stroke-width="8" stroke-linecap="round"/><path d="M178 315v-60h37v60m36 0v-108h37v108m36 0v-143h37v143" fill="#7e8ce8"/><path d="m159 224 80-38 62 25 63-66" fill="none" stroke="#f59b69" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><circle cx="159" cy="224" r="10" fill="#f59b69"/><circle cx="239" cy="186" r="10" fill="#f59b69"/><circle cx="301" cy="211" r="10" fill="#f59b69"/><circle cx="364" cy="145" r="10" fill="#f59b69"/><path d="M126 136h60" stroke="#53b9a2" stroke-width="12" stroke-linecap="round"/><circle cx="362" cy="112" r="22" fill="#ffd46a"/>`,
    },
    {
      title: 'เรขาคณิตรอบตัว',
      colors: ['#fff0c7', '#f7be91'],
      scene: `<path d="m141 132 72 42v83l-72 42-72-42v-83z" fill="#72c9b4" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="M278 135h125v125H278z" rx="16" fill="#8a84e8" stroke="#fff" stroke-width="9"/><circle cx="168" cy="342" r="48" fill="#f17da4"/><path d="M253 300h144v78H253z" rx="18" fill="#fff"/><text x="325" y="354" text-anchor="middle" font-size="38" font-weight="800" fill="#e58d54">90°</text><path d="m317 85 34 29-34 29-34-29z" fill="#ffd66e"/><circle cx="113" cy="118" r="16" fill="#fff"/>`,
    },
  ],
  tech: [
    {
      title: 'หุ่นยนต์นักประดิษฐ์',
      colors: ['#cce8ff', '#8ec5ef'],
      scene: `<rect x="155" y="133" width="190" height="150" rx="42" fill="#fff" stroke="#5279a9" stroke-width="10"/><path d="M250 132V99" stroke="#5279a9" stroke-width="10" stroke-linecap="round"/><circle cx="250" cy="87" r="17" fill="#f6a66f"/><rect x="190" y="184" width="37" height="43" rx="18" fill="#69c8c0"/><rect x="273" y="184" width="37" height="43" rx="18" fill="#69c8c0"/><path d="M216 249q34 26 68 0" fill="none" stroke="#5279a9" stroke-width="9" stroke-linecap="round"/><path d="M155 190h-36m226 0h36M197 284l-21 52m128-52 21 52" stroke="#5279a9" stroke-width="12" stroke-linecap="round"/><circle cx="113" cy="190" r="14" fill="#ffd36c"/><circle cx="387" cy="190" r="14" fill="#f17ea0"/><path d="m91 119 8 17 18 2-14 12 4 18-16-9-16 9 4-18-14-12 18-2z" fill="#fff"/>`,
    },
    {
      title: 'คอมพิวเตอร์และโค้ด',
      colors: ['#c7e9ff', '#8baef0'],
      scene: `<rect x="81" y="120" width="338" height="218" rx="25" fill="#314c83"/><rect x="98" y="137" width="304" height="180" rx="14" fill="#e9fbff"/><circle cx="250" cy="300" r="7" fill="#fff"/><path d="M250 339v27m-77 0h154" stroke="#314c83" stroke-width="14" stroke-linecap="round"/><text x="133" y="193" font-size="34" font-weight="800" fill="#7964d7">&lt;/&gt;</text><path d="M134 226h129m-129 25h92m-92 25h151" stroke="#5aa9d3" stroke-width="9" stroke-linecap="round"/><circle cx="339" cy="221" r="35" fill="#f8c967"/><path d="M324 222h30m-15-15v30" stroke="#fff" stroke-width="8" stroke-linecap="round"/><circle cx="362" cy="160" r="9" fill="#f28ba3"/>`,
    },
    {
      title: 'วงจรอัจฉริยะ',
      colors: ['#c8f4df', '#76cdb5'],
      scene: `<rect x="89" y="102" width="322" height="270" rx="28" fill="#315c68"/><path d="M119 145h78v57h-78zm183 0h78v57h-78zM119 274h78v57h-78zm183 0h78v57h-78z" fill="none" stroke="#f7cf67" stroke-width="10"/><rect x="216" y="194" width="68" height="80" rx="13" fill="#eefaff"/><path d="M250 165v29m0 80v38m-131-83h97m68 0h96M158 202v72m183-72v72" fill="none" stroke="#f7cf67" stroke-width="8"/><circle cx="157" cy="173" r="13" fill="#f28a9b"/><circle cx="340" cy="302" r="13" fill="#73d0bf"/><circle cx="158" cy="302" r="13" fill="#8f8af0"/><circle cx="341" cy="173" r="13" fill="#ffad70"/><path d="M250 120v-20m-45 0h90" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,
    },
  ],
  english: [
    {
      title: 'ตัวอักษร A–Z',
      colors: ['#ffe2d4', '#f5ae91'],
      scene: `<rect x="75" y="118" width="350" height="258" rx="27" fill="#fffaf4"/><rect x="106" y="151" width="102" height="110" rx="18" fill="#f17e9f"/><rect x="218" y="151" width="102" height="110" rx="18" fill="#72c8b4"/><rect x="330" y="151" width="64" height="110" rx="18" fill="#8a84e6"/><text x="157" y="235" text-anchor="middle" font-size="76" font-weight="800" fill="#fff">A</text><text x="269" y="235" text-anchor="middle" font-size="76" font-weight="800" fill="#fff">B</text><text x="362" y="235" text-anchor="middle" font-size="70" font-weight="800" fill="#fff">C</text><path d="M118 304h265" stroke="#e7b6a4" stroke-width="9" stroke-linecap="round"/><circle cx="153" cy="333" r="12" fill="#f8c960"/><circle cx="211" cy="333" r="12" fill="#8a84e6"/><circle cx="269" cy="333" r="12" fill="#f17e9f"/><circle cx="327" cy="333" r="12" fill="#72c8b4"/>`,
    },
    {
      title: 'คำศัพท์รอบตัว',
      colors: ['#fff0bd', '#f7c878'],
      scene: `<rect x="84" y="123" width="146" height="205" rx="25" fill="#fff"/><rect x="270" y="123" width="146" height="205" rx="25" fill="#fff"/><circle cx="157" cy="205" r="45" fill="#ed6f72"/><path d="M157 158q-22-21-34-4m34 4q23-24 38-9" fill="none" stroke="#579b60" stroke-width="11" stroke-linecap="round"/><path d="M319 226q-22-54 15-57 34 2 17 53l-13 16z" fill="#ffd454"/><path d="M319 214q-20-10-14 12 13 24 30 9 14 16 29-4 8-20-12-19" fill="#fff"/><rect x="112" y="348" width="90" height="14" rx="7" fill="#eaa28f"/><rect x="297" y="348" width="90" height="14" rx="7" fill="#eaa28f"/><text x="157" y="391" text-anchor="middle" font-size="28" font-weight="800" fill="#4c6484">apple</text><text x="343" y="391" text-anchor="middle" font-size="28" font-weight="800" fill="#4c6484">bird</text>`,
    },
    {
      title: 'บทสนทนาในชีวิตประจำวัน',
      colors: ['#d8eaff', '#aab8f1'],
      scene: `<path d="M93 132q0-24 24-24h151q24 0 24 24v74q0 24-24 24h-89l-36 31 8-31h-34q-24 0-24-24z" fill="#fff"/><path d="M207 260q0-22 22-22h147q22 0 22 22v63q0 22-22 22h-30l10 28-36-28h-91q-22 0-22-22z" fill="#ffe28d"/><text x="189" y="177" text-anchor="middle" font-size="32" font-weight="800" fill="#5473ab">Hello!</text><text x="303" y="294" text-anchor="middle" font-size="29" font-weight="800" fill="#805d8b">How are you?</text><circle cx="144" cy="327" r="37" fill="#f2a47d"/><path d="M96 383q8-46 48-46t48 46" fill="#6fbeb7"/><circle cx="368" cy="367" r="34" fill="#bd8ce0"/><path d="M325 405q9-41 43-41t44 41" fill="#f27f98"/>`,
    },
  ],
  social: [
    {
      title: 'โลกและแผนที่',
      colors: ['#bcebe8', '#75c6d1'],
      scene: `<circle cx="250" cy="229" r="127" fill="#388cae" stroke="#fff" stroke-width="12"/><path d="M160 153q35-41 81-24l20 31-18 24-31-3-18 32-32-8-17-31zm128-18 38 14 22 34-27 21-38-22zm-17 100 48-18 40 25-10 44-35 19-9 44-33-22-8-42-30-19zM170 264l36 5 22 30-22 34-35-16-15-29z" fill="#d2efa9"/><path d="M129 230h242M250 103v252M168 127q82 100 0 204m164-204q-82 100 0 204" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/><path d="M250 89v-33m-16 16h32" stroke="#f8c95b" stroke-width="8" stroke-linecap="round"/>`,
    },
    {
      title: 'ประวัติศาสตร์และวัฒนธรรม',
      colors: ['#ffe6b9', '#efb47e'],
      scene: `<path d="M103 198h294v166H103z" fill="#fff5df"/><path d="m84 199 166-91 166 91z" fill="#d98664" stroke="#fff" stroke-width="8" stroke-linejoin="round"/><path d="M132 218v124m58-124v124m59-124v124m59-124v124m58-124v124" stroke="#d69c70" stroke-width="23"/><path d="M92 360h316" stroke="#855f50" stroke-width="14" stroke-linecap="round"/><path d="M232 279q18-31 36 0v63h-36z" fill="#f2bf75"/><circle cx="250" cy="266" r="17" fill="#f2bf75"/><path d="M139 143q23-41 46 0m130 0q23-41 46 0" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><circle cx="154" cy="126" r="9" fill="#fff"/><circle cx="346" cy="126" r="9" fill="#fff"/>`,
    },
    {
      title: 'ชุมชนของเรา',
      colors: ['#d8f1c8', '#88cda1'],
      scene: `<path d="M70 323q86-51 180 0t180 0v65H70z" fill="#7bcbb2"/><path d="M94 221h111v104H94z" fill="#fff4d8"/><path d="m81 223 68-62 70 62z" fill="#ef8c78"/><rect x="135" y="266" width="31" height="59" rx="6" fill="#88a8df"/><rect x="250" y="209" width="145" height="116" rx="12" fill="#fff"/><path d="m238 211 84-68 85 68z" fill="#f4c55e"/><rect x="278" y="245" width="34" height="30" rx="5" fill="#89c7e3"/><rect x="335" y="245" width="34" height="30" rx="5" fill="#89c7e3"/><path d="M320 260v65" stroke="#d78a72" stroke-width="18"/><path d="M82 347h337" stroke="#d9e8a8" stroke-width="13" stroke-linecap="round"/><circle cx="109" cy="177" r="22" fill="#ffd56c"/><path d="M112 326v-54m-22 21 22-21 20 21" fill="none" stroke="#528b65" stroke-width="9" stroke-linecap="round"/>`,
    },
  ],
  art: [
    {
      title: 'จานสีและพู่กัน',
      colors: ['#ffe0ed', '#f5a9c5'],
      scene: `<path d="M248 105q-145 0-157 132-9 105 112 117 37 4 39-31 2-28-19-39-22-11-7-31 14-20 45-9 80 28 111-45 46-94-113-94" fill="#fff" stroke="#b56e91" stroke-width="10"/><circle cx="148" cy="195" r="19" fill="#f17e9d"/><circle cx="205" cy="154" r="19" fill="#f6bf55"/><circle cx="278" cy="156" r="19" fill="#5bbda9"/><circle cx="340" cy="197" r="19" fill="#7e8be1"/><circle cx="357" cy="261" r="19" fill="#f09a61"/><path d="m293 281 90-132q13-19 30-7t4 30l-91 132z" fill="#fff"/><path d="m383 153 28 19-26 37-29-19z" fill="#f5c45c"/><path d="m326 236 29 20-29 42-31-21z" fill="#d77da8"/>`,
    },
    {
      title: 'เสียงดนตรีสร้างสรรค์',
      colors: ['#dedbff', '#aaa8ef'],
      scene: `<path d="M287 119v173q0 45-43 45-37 0-37-29 0-31 47-34V145l132-28v145q0 43-42 43-37 0-37-29 0-29 43-34V144z" fill="#fff"/><path d="M287 150v45l99-21v-45z" fill="#f28a9d"/><circle cx="112" cy="170" r="16" fill="#ffd15c"/><circle cx="147" cy="132" r="12" fill="#65c6b3"/><circle cx="118" cy="250" r="12" fill="#fff"/><path d="M126 262q47-38 91 0" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M107 323q32-29 65 0v53h-65z" fill="#f2a56d"/><path d="M172 323q32-29 64 0v53h-64z" fill="#66bcae"/><path d="M115 340h43m-43 17h43m-43 17h43m22-34h43m-43 17h43m-43 17h43" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
    },
    {
      title: 'งานประดิษฐ์แสนสนุก',
      colors: ['#fff0c9', '#f3c27b'],
      scene: `<path d="M107 144h286v206H107z" rx="22" fill="#fffaf0" stroke="#fff" stroke-width="10"/><path d="m154 286 97-124 50 38-98 123z" fill="#68b8d7"/><path d="m251 162 25-32q12-15 27-4l22 17-24 35z" fill="#f17fa0"/><path d="m153 286 48 37-69 19z" fill="#f2a85c"/><path d="M319 151q22-26 45 0l-7 58q-15 15-31 0z" fill="#9a85de"/><circle cx="341" cy="170" r="8" fill="#fff"/><path d="M129 353q32-29 64 0m-32-28v55" fill="none" stroke="#65b99e" stroke-width="9" stroke-linecap="round"/><path d="m339 271 8 18 20 2-15 13 5 19-18-10-17 10 5-19-15-13 20-2z" fill="#f4c958"/><circle cx="360" cy="335" r="12" fill="#ed8095"/>`,
    },
  ],
};

function escapeXml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function getSubjectArtwork(subject, random = Math.random) {
  const variants = artworkVariants[subject?.artwork] || artworkVariants.science;
  const randomIndex = Math.min(variants.length - 1, Math.floor(random() * variants.length));
  const variant = variants[randomIndex];
  const subjectName = escapeXml(subject?.name || 'การเรียนรู้');
  const title = escapeXml(variant.title);
  const [startColor, endColor] = variant.colors;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><defs><linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${startColor}"/><stop offset="1" stop-color="${endColor}"/></linearGradient></defs><rect width="500" height="500" rx="42" fill="url(#bg)"/><circle cx="66" cy="74" r="46" fill="#fff" opacity=".16"/><circle cx="442" cy="365" r="75" fill="#fff" opacity=".18"/>${variant.scene}<rect x="54" y="398" width="392" height="78" rx="24" fill="#fff" opacity=".92"/><text x="250" y="431" text-anchor="middle" font-family="Prompt,Arial,sans-serif" font-size="23" font-weight="700" fill="#334155">${title}</text><text x="250" y="461" text-anchor="middle" font-family="Prompt,Arial,sans-serif" font-size="17" font-weight="600" fill="#64748b">${subjectName}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

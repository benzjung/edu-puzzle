const questions = {
  science: [
    { question: 'ดาวเคราะห์ดวงใดได้รับสมญาว่า “ดาวเคราะห์สีแดง”?', choices: ['ดาวศุกร์', 'ดาวอังคาร', 'ดาวพฤหัสบดี', 'ดาวพุธ'], answer: 1, explanation: 'ฝุ่นที่มีธาตุเหล็กเป็นองค์ประกอบทำให้ดาวอังคารมีสีแดงที่เราคุ้นเคย' },
    { question: 'พืชดูดซับก๊าซใดจากอากาศเพื่อใช้ในการสังเคราะห์ด้วยแสง?', choices: ['ออกซิเจน', 'ไนโตรเจน', 'คาร์บอนไดออกไซด์', 'ฮีเลียม'], answer: 2, explanation: 'พืชใช้น้ำ คาร์บอนไดออกไซด์ และแสงอาทิตย์ในการสร้างน้ำตาล' },
    { question: 'ส่วนกลางของอะตอมเรียกว่าอะไร?', choices: ['นิวเคลียส', 'วงโคจร', 'เซลล์', 'แกนกลาง'], answer: 0, explanation: 'นิวเคลียสของอะตอมประกอบด้วยโปรตอนและนิวตรอน' },
    { question: 'สสารสถานะใดมีรูปร่างและปริมาตรคงที่?', choices: ['แก๊ส', 'ของเหลว', 'พลาสมา', 'ของแข็ง'], answer: 3, explanation: 'ของแข็งมีรูปร่างและปริมาตรคงที่ เว้นแต่จะมีแรงมากระทำให้เปลี่ยนแปลง' },
    { question: 'ดาวฤกษ์ดวงใดอยู่ใกล้โลกมากที่สุด?', choices: ['ดาวซิริอุส', 'ดวงอาทิตย์', 'ดาวเหนือ', 'พร็อกซิมาคนครึ่งม้า'], answer: 1, explanation: 'ดวงอาทิตย์เป็นดาวฤกษ์ที่อยู่ใกล้โลกที่สุด และเป็นศูนย์กลางของระบบสุริยะ' },
  ],
  mathematics: [
    { question: '8 × 7 มีค่าเท่าใด?', choices: ['54', '56', '64', '48'], answer: 1, explanation: 'การบวก 7 จำนวน 8 กลุ่มได้ผลลัพธ์เป็น 56' },
    { question: 'มุมฉากมีขนาดกี่องศา?', choices: ['45°', '90°', '180°', '360°'], answer: 1, explanation: 'มุมฉากมีขนาดเท่ากับ 90 องศาพอดี' },
    { question: 'เศษส่วนใดมีค่าเท่ากับหนึ่งส่วนสอง?', choices: ['2/3', '3/8', '4/8', '5/6'], answer: 2, explanation: '4 หารด้วย 8 แล้วเขียนอย่างต่ำได้เท่ากับ 1/2' },
    { question: 'สี่เหลี่ยมจัตุรัสที่มีด้านยาว 5 ซม. มีความยาวรอบรูปเท่าใด?', choices: ['10 ซม.', '15 ซม.', '20 ซม.', '25 ซม.'], answer: 2, explanation: 'สี่เหลี่ยมจัตุรัสมี 4 ด้านยาวเท่ากัน ดังนั้น 4 × 5 = 20 ซม.' },
    { question: 'จำนวนเฉพาะถัดจาก 7 คือจำนวนใด?', choices: ['8', '9', '10', '11'], answer: 3, explanation: '11 หารลงตัวได้เพียง 1 และตัวมันเอง จึงเป็นจำนวนเฉพาะ' },
  ],
  technology: [
    { question: 'CPU ย่อมาจากคำใด?', choices: ['หน่วยประมวลผลกลาง', 'อุปกรณ์จ่ายไฟคอมพิวเตอร์', 'ผู้ใช้โปรแกรมหลัก', 'หน่วยพิมพ์กลาง'], answer: 0, explanation: 'CPU ทำหน้าที่ประมวลผลคำสั่งและควบคุมการทำงานต่าง ๆ ของคอมพิวเตอร์' },
    { question: 'ข้อใดเป็นวิธีตั้งรหัสผ่านที่ปลอดภัย?', choices: ['ใช้วันเกิดของตนเอง', 'ใช้รหัสผ่านเดิมซ้ำหลายบัญชี', 'ใช้ข้อความรหัสผ่านที่ยาวและไม่ซ้ำใคร', 'บอกรหัสผ่านให้เพื่อน'], answer: 2, explanation: 'ข้อความรหัสผ่านที่ยาวและไม่ซ้ำใครคาดเดาได้ยากกว่า และช่วยลดความเสี่ยงจากการนำรหัสเดิมไปใช้ซ้ำ' },
    { question: 'เว็บเบราว์เซอร์ช่วยให้เราทำสิ่งใดได้?', choices: ['เปิดดูเว็บไซต์', 'ชาร์จแบตเตอรี่', 'พิมพ์ธนบัตร', 'ระบายความร้อนคอมพิวเตอร์'], answer: 0, explanation: 'เว็บเบราว์เซอร์ เช่น Firefox และ Chrome ใช้เปิดและเข้าชมเว็บไซต์' },
    { question: 'ระบบเลขฐานใดใช้ตัวเลขเพียง 0 และ 1?', choices: ['ฐานสิบ', 'ฐานสอง', 'เลขโรมัน', 'ฐานสิบหก'], answer: 1, explanation: 'ระบบเลขฐานสองใช้เลข 0 และ 1 ในการแทนข้อมูล' },
    { question: 'อัลกอริทึมคืออะไร?', choices: ['หน้าจอคอมพิวเตอร์', 'ขั้นตอนคำสั่งที่เรียงลำดับเพื่อแก้ปัญหา', 'แบตเตอรี่ชนิดหนึ่ง', 'ภาษาเขียนโปรแกรมเท่านั้น'], answer: 1, explanation: 'อัลกอริทึมคือขั้นตอนที่เรียงลำดับไว้เพื่อแก้ปัญหาหรือทำงานให้สำเร็จ' },
  ],
  english: [
    { question: 'คำว่า “curious” มีความหมายใกล้เคียงกับข้อใด?', choices: ['อยากรู้อยากเห็น', 'ง่วงนอนมาก', 'เสียงดังมาก', 'รู้สึกหนาว'], answer: 0, explanation: 'คำว่า “curious” ใช้บรรยายคนที่อยากเรียนรู้หรือค้นหาสิ่งใหม่ ๆ' },
    { question: 'คำใดเป็นคำกริยาในประโยค “Birds fly south”?', choices: ['Birds', 'fly', 'south', 'the'], answer: 1, explanation: '“fly” เป็นคำกริยาที่บอกการกระทำของนก' },
    { question: 'คำพหูพจน์ของ “child” คือข้อใด?', choices: ['childs', 'childes', 'children', 'childrens'], answer: 2, explanation: '“children” เป็นรูปพหูพจน์ที่ไม่เป็นไปตามกฎทั่วไปของคำว่า “child”' },
    { question: 'เครื่องหมายวรรคตอนใดใช้ลงท้ายประโยคคำถาม?', choices: ['จุลภาค (,)', 'มหัพภาค (.)', 'อัศเจรีย์ (!)', 'ปรัศนี (?)'], answer: 3, explanation: 'ประโยคคำถามโดยตรงลงท้ายด้วยเครื่องหมายปรัศนี (?)' },
    { question: 'คำใดเป็นคำคุณศัพท์ในประโยค “The bright moon glowed”?', choices: ['The', 'bright', 'moon', 'glowed'], answer: 1, explanation: '“bright” เป็นคำคุณศัพท์ที่ใช้ขยายคำนาม “moon”' },
  ],
  social: [
    { question: 'ข้อใดเป็นลักษณะสำคัญของระบอบประชาธิปไตย?', choices: ['ประชาชนมีสิทธิเลือกตั้ง', 'มีคนเพียงคนเดียวกำหนดกฎทุกอย่าง', 'ไม่มีใครต้องปฏิบัติตามกฎหมาย', 'ทุกการตัดสินใจเป็นความลับ'], answer: 0, explanation: 'ในระบอบประชาธิปไตย ประชาชนมีส่วนร่วมในการเลือกผู้แทนหรือผู้นำได้' },
    { question: 'คำอธิบายสัญลักษณ์บนแผนที่มีไว้เพื่ออะไร?', choices: ['ใช้ไขประตู', 'อธิบายความหมายของสัญลักษณ์บนแผนที่', 'ใช้วัดเวลา', 'ใช้ตั้งชื่อประเทศ'], answer: 1, explanation: 'คำอธิบายสัญลักษณ์หรือคำอธิบายแผนที่ช่วยบอกว่าสัญลักษณ์ต่าง ๆ หมายถึงอะไร' },
    { question: 'ทิศใดอยู่ตรงข้ามกับทิศตะวันออก?', choices: ['ทิศเหนือ', 'ทิศใต้', 'ทิศตะวันตก', 'ทิศตะวันออกเฉียงเหนือ'], answer: 2, explanation: 'ทิศตะวันตกอยู่ตรงข้ามกับทิศตะวันออกบนเข็มทิศ' },
    { question: 'ชุมชนหมายถึงอะไร?', choices: ['กลุ่มคนที่อาศัยหรือทำงานอยู่ในพื้นที่เดียวกัน', 'ภูเขาชนิดหนึ่ง', 'อาคารเพียงหลังเดียว', 'รูปแบบของสภาพอากาศ'], answer: 0, explanation: 'ชุมชนคือกลุ่มคนที่มีความเชื่อมโยงกันจากการอยู่ในพื้นที่เดียวกันหรือมีความสนใจร่วมกัน' },
    { question: 'แหล่งพลังงานใดเป็นพลังงานหมุนเวียน?', choices: ['ถ่านหิน', 'น้ำมัน', 'ก๊าซธรรมชาติ', 'ลม'], answer: 3, explanation: 'ลมเกิดขึ้นตามธรรมชาติอย่างต่อเนื่อง และไม่หมดไปเมื่อเรานำมาใช้ผลิตพลังงาน' },
  ],
  art: [
    { question: 'สีปฐมภูมิที่ใช้ในการวาดภาพแบบดั้งเดิมมีสีใดบ้าง?', choices: ['แดง เหลือง และน้ำเงิน', 'เขียว ส้ม และม่วง', 'ดำ ขาว และเทา', 'ชมพู เขียวอมฟ้า และทอง'], answer: 0, explanation: 'การผสมสีแบบดั้งเดิมใช้สีแดง สีเหลือง และสีน้ำเงินเป็นสีปฐมภูมิ' },
    { question: 'การจัดวางองค์ประกอบภาพซ้ำ ๆ เรียกว่าอะไร?', choices: ['ภาพเหมือน', 'ลวดลาย', 'เงา', 'กรอบภาพ'], answer: 1, explanation: 'ลวดลายเกิดจากการจัดเรียงรูปทรง เส้น หรือสีซ้ำกันอย่างเป็นระเบียบ' },
    { question: 'ส่วนใดของภาพวาดดูเหมือนอยู่ใกล้ผู้ชมมากที่สุด?', choices: ['ฉากหลัง', 'เส้นขอบฟ้า', 'ฉากหน้า', 'เส้นรอบรูป'], answer: 2, explanation: 'ฉากหน้าคือส่วนของงานศิลปะที่ดูเหมือนอยู่ใกล้ผู้ชมมากที่สุด' },
    { question: 'อุปกรณ์ใดนิยมใช้เกลี่ยสีจากดินสอสี?', choices: ['ไม้บรรทัด', 'วงเวียน', 'เครื่องเย็บกระดาษ', 'แท่งเกลี่ยสี'], answer: 3, explanation: 'แท่งเกลี่ยสีช่วยเกลี่ยและผสมสีจากดินสอสีหรือดินสอกราไฟต์ให้เรียบเนียน' },
    { question: 'สีคู่ตรงข้ามของสีน้ำเงินคือสีใด?', choices: ['สีส้ม', 'สีเขียว', 'สีม่วง', 'สีเหลือง'], answer: 0, explanation: 'ในวงล้อสีแบบดั้งเดิม สีส้มอยู่ตรงข้ามกับสีน้ำเงิน' },
  ],
};

const subjects = [
  { id: 'science', name: 'วิทยาศาสตร์', subtitle: 'สำรวจจักรวาลของเรา', emoji: '🔬', color: '#62c7b3', tint: '#e4f6f1', artwork: 'science', questions: questions.science },
  { id: 'mathematics', name: 'คณิตศาสตร์', subtitle: 'ตัวเลข รูปทรง และตรรกะ', emoji: '➗', color: '#a68af1', tint: '#f0ebff', artwork: 'math', questions: questions.mathematics },
  { id: 'technology', name: 'เทคโนโลยีและคอมพิวเตอร์', subtitle: 'คิดสร้างสรรค์เหมือนนักประดิษฐ์', emoji: '💻', color: '#6aa8ee', tint: '#eaf3ff', artwork: 'tech', questions: questions.technology },
  { id: 'english', name: 'ภาษาอังกฤษ', subtitle: 'เปิดโลกใหม่ด้วยภาษา', emoji: '📚', color: '#f29b79', tint: '#fff0e8', artwork: 'english', questions: questions.english },
  { id: 'social', name: 'สังคมศึกษา', subtitle: 'ผู้คน สถานที่ และโลกของเรา', emoji: '🌍', color: '#5ac5ad', tint: '#e5f7f1', artwork: 'social', questions: questions.social },
  { id: 'art', name: 'ศิลปะและความคิดสร้างสรรค์', subtitle: 'สร้างสรรค์ผลงานในแบบของคุณ', emoji: '🎨', color: '#f079a8', tint: '#ffedf4', artwork: 'art', questions: questions.art },
];

export const difficulties = [
  { id: 'easy', name: 'ง่าย', pieces: 9, rows: 3, duration: 180, note: '9 ชิ้น · 3 × 3' },
  { id: 'normal', name: 'ปานกลาง', pieces: 16, rows: 4, duration: 240, note: '16 ชิ้น · 4 × 4' },
  { id: 'hard', name: 'ยาก', pieces: 25, rows: 5, duration: 360, note: '25 ชิ้น · 5 × 5' },
  { id: 'expert', name: 'ผู้เชี่ยวชาญ', pieces: 36, rows: 6, duration: 480, note: '36 ชิ้น · 6 × 6' },
];

export const modes = [
  { id: '2d', name: 'จิ๊กซอว์ 2 มิติ', note: 'ต่อชิ้นส่วนภาพให้ครบ', emoji: '🧩' },
  { id: '3d', name: 'เวิร์กช็อป 3 มิติ', note: 'ประกอบระบบสุริยะ', emoji: '🪐' },
];

export function getSubjectArtwork(subject) {
  const pictures = {
    science: `<circle cx="250" cy="210" r="95" fill="#ffe89b"/><circle cx="220" cy="180" r="28" fill="#fff6d5"/><path d="M336 105a148 148 0 0 1 36 208" fill="none" stroke="#fff" stroke-width="8" opacity=".8"/><path d="M390 92v56m-28-28h56m-41-20 40 40m0-40-40 40" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="112" cy="333" r="46" fill="#fff" opacity=".25"/><circle cx="374" cy="357" r="24" fill="#fff" opacity=".35"/>`,
    math: `<rect x="98" y="130" width="130" height="130" rx="26" fill="#fff" opacity=".84" transform="rotate(-8 163 195)"/><path d="M157 164v62m-31-31h62" stroke="#9575e8" stroke-width="14" stroke-linecap="round"/><circle cx="326" cy="185" r="67" fill="#fff" opacity=".78"/><path d="M306 185h40m-20-20v40" stroke="#f59b83" stroke-width="11" stroke-linecap="round"/><path d="m250 300 82 66h-164z" fill="#ffdb7c" opacity=".95"/><circle cx="145" cy="350" r="16" fill="#fff" opacity=".65"/>`,
    tech: `<rect x="97" y="130" width="290" height="188" rx="24" fill="#243f75"/><rect x="112" y="145" width="260" height="158" rx="14" fill="#e1f4ff"/><path d="m192 196-32 26 32 25m91-51 32 26-32 25m-35-64-26 80" fill="none" stroke="#64a5eb" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M226 319v31m32-31v31m-69 0h138" stroke="#38588d" stroke-width="12" stroke-linecap="round"/><circle cx="348" cy="111" r="30" fill="#ffd66e"/><path d="m348 91 6 13 14 2-10 10 2 14-12-7-12 7 3-14-10-10 14-2z" fill="#fff"/>`,
    english: `<path d="M111 160q68-35 133 0v193q-65-35-133 0z" fill="#fff4e9"/><path d="M244 160q67-35 133 0v193q-66-35-133 0z" fill="#fff"/><path d="M244 162v190" stroke="#ef9b7c" stroke-width="7"/><path d="M140 205h78m-78 27h70m-70 27h78m81-54h77m-77 27h67m-67 27h76" stroke="#edb49a" stroke-width="8" stroke-linecap="round"/><path d="m311 100 48 32-48 32z" fill="#ffc863"/><circle cx="104" cy="105" r="24" fill="#fff" opacity=".6"/>`,
    social: `<circle cx="253" cy="238" r="116" fill="#70d4bf"/><path d="M165 172q35-45 82-30l22 30-10 26-28 3-12 31-31-5-7 32-27-12-12-38 20-20z" fill="#d9f2ad"/><path d="m286 147 35 13 11 31-23 13-27-18zM302 235l47-11 38 32-19 35-40-7-18 25-29-24zM192 302l30 9 10 28-29 12-29-19z" fill="#d9f2ad"/><path d="M90 367q161-48 327 0" fill="none" stroke="#fff" stroke-width="8" opacity=".7" stroke-linecap="round"/><circle cx="126" cy="121" r="25" fill="#ffd56c"/>`,
    art: `<path d="m137 320 130-198q17-26 42-9t8 43L190 355z" fill="#fff"/><path d="m268 140 43 29-34 51-43-28z" fill="#ffca65"/><path d="m234 191 43 29-92 135-48-35z" fill="#f57ba9"/><path d="m137 320 48 35-55 18z" fill="#406a93"/><circle cx="315" cy="292" r="64" fill="#fff" opacity=".92"/><circle cx="315" cy="246" r="13" fill="#f27f9c"/><circle cx="357" cy="276" r="13" fill="#f4ba65"/><circle cx="342" cy="325" r="13" fill="#70c8b3"/><circle cx="292" cy="333" r="13" fill="#8d8ae5"/><circle cx="273" cy="284" r="13" fill="#63a9e8"/>`,
  };
  const subjectName = subject?.name || 'การเรียนรู้';
  const artLabel = {
    science: 'วิทยาศาสตร์',
    math: 'คณิตศาสตร์',
    tech: 'เทคโนโลยี',
    english: 'ภาษาอังกฤษ',
    social: 'สังคมศึกษา',
    art: 'ศิลปะ',
  }[subject?.artwork] || subjectName;
  const safeSubjectName = artLabel.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const artwork = pictures[subject?.artwork] || pictures.science;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><defs><linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${subject?.color || '#62c7b3'}"/><stop offset="1" stop-color="${subject?.tint || '#e4f6f1'}"/></linearGradient></defs><rect width="500" height="500" rx="42" fill="url(#bg)"/><circle cx="66" cy="74" r="46" fill="#fff" opacity=".16"/><circle cx="442" cy="429" r="75" fill="#fff" opacity=".18"/>${artwork}<text x="250" y="446" text-anchor="middle" font-family="Arial,sans-serif" font-size="31" font-weight="700" fill="#fff" stroke="#253651" stroke-opacity=".14" stroke-width="5" paint-order="stroke">${safeSubjectName}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export { subjects };

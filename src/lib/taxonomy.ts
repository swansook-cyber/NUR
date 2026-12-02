export const categories = [
  ['quran','อัลกุรอาน'],['hadith','หะดีษ'],['tafsir','ตัฟซีร'],['dua-dhikr','ดุอาอ์และซิกิร'],
  ['faith','หลักศรัทธา'],['worship','ศาสนกิจ'],['prophets','เรื่องราวบรรดานบี'],
  ['history','ประวัติศาสตร์อิสลาม'],['family','ครอบครัว'],['character','คุณธรรมและมารยาท'],
  ['daily-life','ชีวิตประจำวัน'],['intro','รู้จักอิสลาม']
] as const;
export const categoryName = (id: string) => categories.find(([key]) => key === id)?.[1] ?? id;
export const series = [
  {id:'islamic-reflections',title:'Islamic Reflections',th:'ข้อคิดจากอิสลาม',description:'ชุดการเรียนรู้ที่รอการตรวจทานก่อนเผยแพร่'},
  {id:'islam-for-beginners',title:'Islam for Beginners',th:'อิสลามสำหรับผู้เริ่มต้น',description:'พื้นฐานสำหรับผู้เริ่มต้นเรียนรู้อิสลาม'},
  {id:'quran-journey',title:'Quran Journey',th:'เรียนรู้อัลกุรอาน',description:'เส้นทางการเรียนรู้เกี่ยวกับอัลกุรอาน'},
  {id:'learn-to-pray',title:'Learn to Pray',th:'เรียนรู้การละหมาด',description:'ชุดการเรียนรู้เรื่องการละหมาด'},
  {id:'stories-of-the-prophets',title:'Stories of the Prophets',th:'เรื่องราวบรรดานบี',description:'ชุดการเรียนรู้เรื่องราวบรรดานบี'}
] as const;

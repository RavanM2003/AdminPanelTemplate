export const navGroups = [
  {
    label: "Əsas modul",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
      { title: "Görüşlər", href: "/meetings", icon: "BriefcaseBusiness" },
      { title: "Təqvim", href: "/calendar", icon: "CalendarDays" },
      { title: "İştirakçılar", href: "/participants", icon: "UsersRound" },
      { title: "Otaqlar və məkanlar", href: "/rooms", icon: "MapPinned" },
      { title: "Hesabatlar", href: "/reports", icon: "BarChart3" },
    ],
  },
  {
    label: "Əməliyyat nəzarəti",
    items: [
      { title: "Bildirişlər", href: "/notifications", icon: "BellRing" },
      { title: "Rollar", href: "/roles", icon: "ShieldCheck" },
      { title: "Loglar", href: "/logs", icon: "ClipboardList" },
      { title: "Ayarlar", href: "/settings", icon: "Settings2" },
    ],
  },
];

export const dashboardStats = [
  { label: "Bugünkü görüşlər", value: 18, change: "+3", suffix: "", tone: "info" },
  { label: "Yaxınlaşan görüşlər", value: 42, change: "+12%", suffix: "", tone: "primary" },
  { label: "Gözləyən təsdiqlər", value: 7, change: "-2", suffix: "", tone: "warning" },
  { label: "İştirakçı sayı", value: 128, change: "+9%", suffix: "", tone: "success" },
];

export const weeklyMeetingsSeries = [
  { name: "B.e", planlaşdırılıb: 12, tamamlanıb: 9, ləğv: 1 },
  { name: "Ç.a", planlaşdırılıb: 15, tamamlanıb: 13, ləğv: 0 },
  { name: "Ç", planlaşdırılıb: 11, tamamlanıb: 8, ləğv: 1 },
  { name: "C.a", planlaşdırılıb: 17, tamamlanıb: 12, ləğv: 2 },
  { name: "C", planlaşdırılıb: 14, tamamlanıb: 10, ləğv: 1 },
  { name: "Ş", planlaşdırılıb: 8, tamamlanıb: 5, ləğv: 0 },
  { name: "B", planlaşdırılıb: 6, tamamlanıb: 4, ləğv: 0 },
];

export const roomUsageSeries = [
  { name: "Atlas", usage: 86 },
  { name: "Summit", usage: 74 },
  { name: "Lakeside", usage: 61 },
  { name: "Boardroom A", usage: 58 },
  { name: "Hybrid Hub", usage: 46 },
];

export const meetingTypeBreakdown = [
  { name: "Status görüşü", value: 34 },
  { name: "Müştəri görüşü", value: 27 },
  { name: "Müsahibə", value: 16 },
  { name: "Workshop", value: 13 },
  { name: "Təlim", value: 10 },
];

export const meetingsSeed = [
  {
    id: 101,
    title: "Satış komandası ilə həftəlik planlama",
    description: "Aprel satış hədəfləri, riskli lead-lər və növbəti həftə aksiyaları üzrə koordinasiya görüşü.",
    host: "Nigar Əsədova",
    participants: "Murad Qurbanlı, Ləman Hüseynli, Tural Kərimov",
    participantCount: 4,
    date: "2026-04-13",
    displayDate: "13 Apr 2026",
    startTime: "09:00",
    endTime: "10:00",
    location: "Atlas otağı",
    meetingType: "Status görüşü",
    priority: "Yüksək",
    status: "Planlaşdırılıb",
    notes: "Q1 performans slaydları görüşdən 15 dəqiqə əvvəl paylaşılmalıdır.",
    approval: "Təsdiqlənib",
  },
  {
    id: 102,
    title: "Müştəri təqdimatı: Caspian Tech",
    description: "Yeni korporativ müqavilə üçün məhsul demoları və texniki inteqrasiya cədvəli müzakirə ediləcək.",
    host: "Orxan İbrahimov",
    participants: "Aysel Məmmədli, Rəna Əliyeva",
    participantCount: 3,
    date: "2026-04-13",
    displayDate: "13 Apr 2026",
    startTime: "11:30",
    endTime: "12:30",
    location: "Boardroom A",
    meetingType: "Müştəri görüşü",
    priority: "Kritik",
    status: "Təsdiq gözləyir",
    notes: "Müştərinin hüquq komandası da onlayn qoşulacaq.",
    approval: "Gözləyir",
  },
  {
    id: 103,
    title: "HR müsahibəsi: Frontend namizəd",
    description: "Texniki müsahibə və komanda uyğunluğu qiymətləndirilməsi.",
    host: "Rəna Əliyeva",
    participants: "Elvin Məlikov, Nigar Əsədova",
    participantCount: 3,
    date: "2026-04-13",
    displayDate: "13 Apr 2026",
    startTime: "15:00",
    endTime: "15:45",
    location: "Hybrid Hub",
    meetingType: "Müsahibə",
    priority: "Orta",
    status: "Planlaşdırılıb",
    notes: "Namizəd uzaqdan qoşulacağı üçün bağlantı testi lazımdır.",
    approval: "Təsdiqlənib",
  },
  {
    id: 104,
    title: "İcra heyəti ilə aylıq nəticələr",
    description: "Maliyyə, əməliyyat və resurs istifadəsi üzrə aylıq yekun iclas.",
    host: "Nigar Əsədova",
    participants: "Murad Qurbanlı, Aysel Məmmədli, Kənan Rüstəmov",
    participantCount: 4,
    date: "2026-04-14",
    displayDate: "14 Apr 2026",
    startTime: "10:00",
    endTime: "11:30",
    location: "Summit zalı",
    meetingType: "Status görüşü",
    priority: "Kritik",
    status: "Planlaşdırılıb",
    notes: "İcra xülasəsi 09:00-da panelə yüklənməlidir.",
    approval: "Təsdiqlənib",
  },
  {
    id: 105,
    title: "Layihə workshop-u: yeni təqvim modulu",
    description: "Təqvim UX axını, sürətli yaradılma forması və reschedule prosesi üzrə workshop.",
    host: "Murad Qurbanlı",
    participants: "Ləman Hüseynli, Orxan İbrahimov, Tural Kərimov",
    participantCount: 4,
    date: "2026-04-14",
    displayDate: "14 Apr 2026",
    startTime: "14:00",
    endTime: "16:00",
    location: "Lakeside studio",
    meetingType: "Workshop",
    priority: "Yüksək",
    status: "Davam edir",
    notes: "Wireframe review üçün məhsul komandasından rəy toplanacaq.",
    approval: "Təsdiqlənib",
  },
  {
    id: 106,
    title: "Məkan yoxlaması və otaq audit görüşü",
    description: "Növbəti həftənin böyük görüşləri üçün otaq hazırlığı və avadanlıq vəziyyəti yoxlanılır.",
    host: "Kənan Rüstəmov",
    participants: "Tural Kərimov, Aysel Məmmədli",
    participantCount: 3,
    date: "2026-04-15",
    displayDate: "15 Apr 2026",
    startTime: "09:30",
    endTime: "10:15",
    location: "Atlas otağı",
    meetingType: "Daxili koordinasiya",
    priority: "Orta",
    status: "Planlaşdırılıb",
    notes: "Projektor və video-konfrans sistemi üçün check-list hazırlanıb.",
    approval: "Gözləyir",
  },
  {
    id: 107,
    title: "Təlim sessiyası: moderator qaydaları",
    description: "Yeni moderatorlar üçün görüş idarəetməsi və iştirakçı davranış qaydaları.",
    host: "Rəna Əliyeva",
    participants: "Ləman Hüseynli, Tural Kərimov, Sevda Rzayeva",
    participantCount: 4,
    date: "2026-04-15",
    displayDate: "15 Apr 2026",
    startTime: "13:00",
    endTime: "14:30",
    location: "Hybrid Hub",
    meetingType: "Təlim",
    priority: "Aşağı",
    status: "Planlaşdırılıb",
    notes: "Sessiyadan sonra qısa bilik yoxlaması ediləcək.",
    approval: "Təsdiqlənib",
  },
  {
    id: 108,
    title: "Müştəri görüşü: Atlas Retail follow-up",
    description: "Keçən həftə ləğv olunmuş görüşün yenidən planlanması və növbəti addımlar.",
    host: "Orxan İbrahimov",
    participants: "Nigar Əsədova, Murad Qurbanlı",
    participantCount: 3,
    date: "2026-04-16",
    displayDate: "16 Apr 2026",
    startTime: "16:00",
    endTime: "17:00",
    location: "Boardroom A",
    meetingType: "Müştəri görüşü",
    priority: "Yüksək",
    status: "Təxirə salınıb",
    notes: "Müştəri tərəfi yeni saat təklif edəcək.",
    approval: "Gözləyir",
  },
  {
    id: 109,
    title: "Marketinq və satış sinxronlaşdırma",
    description: "Webinar ardınca gələn sorğuların görüşə çevrilmə nisbəti dəyərləndirilir.",
    host: "Murad Qurbanlı",
    participants: "Aysel Məmmədli, Ləman Hüseynli",
    participantCount: 3,
    date: "2026-04-17",
    displayDate: "17 Apr 2026",
    startTime: "10:30",
    endTime: "11:15",
    location: "Summit zalı",
    meetingType: "Status görüşü",
    priority: "Orta",
    status: "Planlaşdırılıb",
    notes: "Yeni funnel göstəriciləri ekran paylaşımı ilə təqdim olunacaq.",
    approval: "Təsdiqlənib",
  },
  {
    id: 110,
    title: "Risk eskalasiyası: gecikən təsdiqlər",
    description: "Gözləyən görüş təsdiqləri, otaq blokları və avtomatik reminder axını müzakirə olunur.",
    host: "Nigar Əsədova",
    participants: "Kənan Rüstəmov, Rəna Əliyeva, Tural Kərimov",
    participantCount: 4,
    date: "2026-04-18",
    displayDate: "18 Apr 2026",
    startTime: "12:00",
    endTime: "13:00",
    location: "Atlas otağı",
    meetingType: "Daxili koordinasiya",
    priority: "Kritik",
    status: "Ləğv olunub",
    notes: "Yeni vaxt gələn həftə üçün açılacaq.",
    approval: "Rədd edilib",
  },
];

export const participantsSeed = [
  { id: 201, fullName: "Nigar Əsədova", email: "nigar.esedova@meet.az", phone: "+994 50 410 10 21", department: "İdarəetmə", role: "Moderator", participationStatus: "Aktiv", attendance: "94%", city: "Bakı", notes: "İcra görüşlərinin əsas moderatorudur." },
  { id: 202, fullName: "Murad Qurbanlı", email: "murad.qurbanli@meet.az", phone: "+994 55 380 11 22", department: "Analitika", role: "Koordinator", participationStatus: "Aktiv", attendance: "89%", city: "Bakı", notes: "Həftəlik planlama görüşlərini koordinasiya edir." },
  { id: 203, fullName: "Rəna Əliyeva", email: "rena.eliyeva@meet.az", phone: "+994 70 420 12 45", department: "İnsan resursları", role: "Moderator", participationStatus: "Aktiv", attendance: "91%", city: "Sumqayıt", notes: "Müsahibə və təlim görüşlərinə cavabdehdir." },
  { id: 204, fullName: "Orxan İbrahimov", email: "orxan.ibrahimov@meet.az", phone: "+994 50 565 13 18", department: "Məhsul", role: "Menecer", participationStatus: "Aktiv", attendance: "86%", city: "Bakı", notes: "Müştəri təqdimatlarını aparır." },
  { id: 205, fullName: "Tural Kərimov", email: "tural.kerimov@meet.az", phone: "+994 51 600 14 07", department: "Əməliyyatlar", role: "İştirakçı", participationStatus: "Gözləyir", attendance: "72%", city: "Gəncə", notes: "Məkan auditləri və otaq hazırlığı üçün dəvət olunur." },
  { id: 206, fullName: "Aysel Məmmədli", email: "aysel.memmedli@meet.az", phone: "+994 55 455 15 19", department: "Maliyyə", role: "Viewer", participationStatus: "Passiv", attendance: "67%", city: "Bakı", notes: "Yalnız maliyyə təsdiqləri tələb olunan görüşlərə qoşulur." },
];

export const roomsSeed = [
  { id: 301, name: "Atlas otağı", type: "İclas otağı", capacity: 12, location: "Bakı ofisi, 3-cü mərtəbə", availability: "Məşğul", equipment: "Monitor, kamera, mikrofon", status: "Aktiv", notes: "Həftənin çox hissəsi icra görüşləri üçün ayrılır." },
  { id: 302, name: "Summit zalı", type: "Konfrans zalı", capacity: 24, location: "Bakı ofisi, 5-ci mərtəbə", availability: "Boşdur", equipment: "Led ekran, səsgücləndirici", status: "Aktiv", notes: "Aylıq rəhbərlik görüşləri üçün əsas zal." },
  { id: 303, name: "Boardroom A", type: "Müştəri otağı", capacity: 10, location: "Bakı ofisi, 2-ci mərtəbə", availability: "Rezervdədir", equipment: "Video-konfrans, interaktiv ekran", status: "Aktiv", notes: "Müştəri görüşləri üçün premium otaq." },
  { id: 304, name: "Hybrid Hub", type: "Hibrid studio", capacity: 8, location: "Bakı ofisi, media zonası", availability: "Texniki baxışda", equipment: "Streaming kamera, akustik sistem", status: "Texniki baxış", notes: "Onlayn qoşulmalı görüşlər üçün istifadə edilir." },
  { id: 305, name: "Lakeside studio", type: "Workshop sahəsi", capacity: 16, location: "Bakı ofisi, əlavə bina", availability: "Boşdur", equipment: "Ağ lövhə, mobil masa düzəni", status: "Aktiv", notes: "Workshop və təlim sessiyaları üçün uyğundur." },
];

export const notificationsSeed = [
  { id: 401, title: "Sabahkı icra görüşü üçün xatırlatma", channel: "Email", audience: "İcra heyəti", notificationType: "Xatırlatma", status: "Aktiv", date: "2026-04-13", createdAt: "13 Apr 2026", notes: "Görüşdən 12 saat əvvəl avtomatik göndərilir." },
  { id: 402, title: "Təqvimdə dəyişiklik edildi", channel: "Panel", audience: "Bütün iştirakçılar", notificationType: "Cədvəl yeniləmə", status: "Aktiv", date: "2026-04-14", createdAt: "12 Apr 2026", notes: "Reschedule olunan görüşlər üçün sistem daxili banner." },
  { id: 403, title: "Ləğv edilmiş görüş bildirişi", channel: "SMS", audience: "Müştəri qrupu", notificationType: "Ləğv", status: "Passiv", date: "2026-04-15", createdAt: "11 Apr 2026", notes: "Təcililiyə görə SMS kanalı açılır." },
  { id: 404, title: "Təsdiq gözləyən görüş üçün reminder", channel: "Email", audience: "Koordinatorlar", notificationType: "Təsdiq", status: "Aktiv", date: "2026-04-16", createdAt: "10 Apr 2026", notes: "Təsdiq olmadan 4 saat keçdikdə göndərilir." },
  { id: 405, title: "İştirakçı davamiyyət xülasəsi", channel: "Panel", audience: "Moderatorlar", notificationType: "Xülasə", status: "Draft", date: "2026-04-17", createdAt: "09 Apr 2026", notes: "Həftə sonu üçün hazırlanan hesabat mesajı." },
];

export const rolesSeed = [
  { id: 501, name: "Super Admin", scope: "Bütün sistem", usersCount: 2, permissions: "Tam giriş", status: "Aktiv", createdAt: "02 Yan 2026", notes: "Təqvim, görüşlər, rollar və sistem ayarları daxil olmaqla tam səlahiyyət." },
  { id: 502, name: "Koordinator", scope: "Görüşlər və bildirişlər", usersCount: 6, permissions: "Yarat, yenilə, sil", status: "Aktiv", createdAt: "15 Yan 2026", notes: "Görüş planlama və bildiriş axınlarına nəzarət edir." },
  { id: 503, name: "Moderator", scope: "Təqvim və iştirakçılar", usersCount: 8, permissions: "Oxu, yenilə", status: "Aktiv", createdAt: "01 Fev 2026", notes: "Sessiyaları idarə edir və davamiyyət qeydlərini aparır." },
  { id: 504, name: "Manager", scope: "Hesabatlar və məkanlar", usersCount: 4, permissions: "Oxu, ixrac, təsdiq", status: "Gözləyir", createdAt: "18 Fev 2026", notes: "Resurs istifadəsi və performans hesabatlarını təsdiqləyir." },
  { id: 505, name: "Viewer", scope: "Baxış rejimi", usersCount: 11, permissions: "Yalnız baxış", status: "Passiv", createdAt: "24 Fev 2026", notes: "Oxu hüquqları ilə məhdud rol." },
];

export const logsSeed = [
  { id: 601, event: "Görüş yaradıldı", actor: "Murad Qurbanlı", module: "Görüşlər", severity: "Məlumat", status: "Bağlanıb", createdAt: "13 Apr 2026 08:42", ip: "10.24.1.12", notes: "Satış planlama görüşü yaradıldı." },
  { id: 602, event: "Otaq dəyişdirildi", actor: "Kənan Rüstəmov", module: "Otaqlar", severity: "Xəbərdarlıq", status: "İzlənir", createdAt: "13 Apr 2026 09:18", ip: "10.24.1.24", notes: "Boardroom A müvəqqəti texniki baxışa alındı." },
  { id: 603, event: "Görüş ləğv edildi", actor: "Sistem", module: "Təqvim", severity: "Kritik", status: "Araşdırılır", createdAt: "12 Apr 2026 17:03", ip: "10.24.2.30", notes: "Müştəri tərəfdə təsdiq alınmadığı üçün avtomatik ləğv." },
  { id: 604, event: "İştirakçı əlavə edildi", actor: "Rəna Əliyeva", module: "İştirakçılar", severity: "Məlumat", status: "Bağlanıb", createdAt: "12 Apr 2026 14:11", ip: "10.24.2.18", notes: "Yeni moderator təlim sessiyasına daxil edildi." },
  { id: 605, event: "Bildiriş göndərişi gecikdi", actor: "Sistem", module: "Bildirişlər", severity: "Xəbərdarlıq", status: "İzlənir", createdAt: "11 Apr 2026 20:55", ip: "10.24.3.11", notes: "SMTP gecikməsi səbəbilə 6 dəqiqəlik delay qeydə alındı." },
];

export const todayMeetings = meetingsSeed.filter((item) => item.date === "2026-04-13");
export const upcomingMeetings = meetingsSeed.filter((item) => item.date >= "2026-04-14").slice(0, 5);

export const approvalQueue = [
  { title: "Müştəri təqdimatı: Caspian Tech", owner: "Orxan İbrahimov", due: "Bu gün, 10:30", status: "Gözləyir" },
  { title: "Məkan audit görüşü", owner: "Kənan Rüstəmov", due: "15 Apr, 09:00", status: "Gözləyir" },
  { title: "Atlas Retail follow-up", owner: "Nigar Əsədova", due: "16 Apr, 15:30", status: "Riskdə" },
];

export const recentActivity = [
  { title: "Yeni görüş yaradıldı", time: "8 dəq əvvəl", accent: "info" },
  { title: "Boardroom A üçün məkan dəyişikliyi edildi", time: "22 dəq əvvəl", accent: "warning" },
  { title: "Reminder bildirişi uğurla göndərildi", time: "41 dəq əvvəl", accent: "success" },
  { title: "Ləğv olunmuş görüş üçün reschedule sorğusu açıldı", time: "1 saat əvvəl", accent: "danger" },
];

export const weeklySchedule = [
  { time: "09:00", title: "Satış planlama görüşü", detail: "Atlas otağı · Nigar Əsədova" },
  { time: "11:30", title: "Caspian Tech təqdimatı", detail: "Boardroom A · Orxan İbrahimov" },
  { time: "15:00", title: "Frontend namizəd müsahibəsi", detail: "Hybrid Hub · Rəna Əliyeva" },
  { time: "16:30", title: "Reminder axınına baxış", detail: "Onlayn · Murad Qurbanlı" },
];

export const notificationSummary = [
  { title: "Xatırlatma göndərişləri", value: "24 aktiv axın", note: "Bu gün 6 görüş üçün reminder planlanıb." },
  { title: "Ləğv bildirişləri", value: "2 açıq əməliyyat", note: "1 SMS, 1 panel bildirişi gözləyir." },
  { title: "Təsdiq sorğuları", value: "7 gözləyən", note: "Koordinator təsdiqi tələb olunur." },
];

export const reportMetrics = [
  { title: "Ümumi görüşlər", value: "184", note: "Son 30 gün", trend: "+11%" },
  { title: "Tamamlanan görüşlər", value: "142", note: "İcra nisbəti 77%", trend: "+8%" },
  { title: "Davamiyyət dərəcəsi", value: "88%", note: "Bütün iştirakçılar üzrə", trend: "+4%" },
  { title: "Otaq istifadəsi", value: "72%", note: "Pik saat 11:00 - 15:00", trend: "-3%" },
];

export const reportTrendSeries = [
  { period: "1-ci həftə", görüş: 38, davamiyyət: 81, ləğv: 4 },
  { period: "2-ci həftə", görüş: 44, davamiyyət: 84, ləğv: 3 },
  { period: "3-cü həftə", görüş: 47, davamiyyət: 87, ləğv: 5 },
  { period: "4-cü həftə", görüş: 55, davamiyyət: 88, ləğv: 2 },
];

export const reportBreakdown = [
  { name: "Atlas otağı", value: 29 },
  { name: "Summit zalı", value: 23 },
  { name: "Boardroom A", value: 18 },
  { name: "Hybrid Hub", value: 16 },
  { name: "Lakeside studio", value: 14 },
];

export const settingsSections = {
  profile: {
    fullName: "Nigar Əsədova",
    title: "Əməliyyat rəhbəri",
    email: "nigar.esedova@meet.az",
    phone: "+994 50 410 10 21",
    bio: "Görüş planlama axınları, moderator heyəti və sistem səviyyəli scheduling qaydalarına nəzarət edir.",
  },
  scheduling: {
    timezone: "Asia/Baku",
    workStart: "09:00",
    workEnd: "18:00",
    defaultDuration: "45 dəqiqə",
    buffer: "15 dəqiqə",
  },
};

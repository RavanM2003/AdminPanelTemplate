export const navGroups = [
  {
    label: "Əsas bölmələr",
    items: [
      { title: "İdarə paneli", href: "/dashboard", icon: "LayoutDashboard" },
      { title: "İstifadəçilər", href: "/users", icon: "UsersRound" },
      { title: "Sifarişlər", href: "/orders", icon: "ShoppingCart" },
      { title: "Məhsullar", href: "/products", icon: "Package" },
      { title: "Hesabatlar", href: "/reports", icon: "BarChart3" },
    ],
  },
  {
    label: "Sistem idarəetməsi",
    items: [
      { title: "Bildirişlər", href: "/notifications", icon: "Bell" },
      { title: "Rollar", href: "/roles", icon: "ShieldCheck" },
      { title: "Sistem qeydləri", href: "/logs", icon: "ClipboardList" },
      { title: "Ayarlar", href: "/settings", icon: "Settings2" },
    ],
  },
];

export const dashboardStats = [
  { label: "Aylıq gəlir", value: 482000, change: "+18.4%", tone: "primary" },
  { label: "Aktiv istifadəçi", value: 12840, change: "+6.2%", tone: "info" },
  { label: "Yeni sifarişlər", value: 324, change: "+12.9%", tone: "success" },
  { label: "Açıq sorğular", value: 94, change: "-12.1%", tone: "warning" },
];

export const revenueSeries = [
  { name: "Yan", gəlir: 42, xərc: 28 },
  { name: "Fev", gəlir: 51, xərc: 31 },
  { name: "Mar", gəlir: 49, xərc: 35 },
  { name: "Apr", gəlir: 68, xərc: 39 },
  { name: "May", gəlir: 74, xərc: 42 },
  { name: "İyn", gəlir: 71, xərc: 46 },
  { name: "İyl", gəlir: 86, xərc: 51 },
];

export const funnelSeries = [
  { name: "Yeni lead", value: 840 },
  { name: "Demo", value: 640 },
  { name: "Təklif", value: 420 },
  { name: "Razılaşma", value: 218 },
];

export const activityFeed = [
  { title: "Yeni sifariş təsdiqləndi", time: "8 dəq əvvəl", accent: "info" },
  { title: "Rol icazələri yeniləndi", time: "24 dəq əvvəl", accent: "success" },
  { title: "Ödəniş sistemi üzrə xəbərdarlıq bağlandı", time: "1 saat əvvəl", accent: "warning" },
  { title: "Həftəlik hesabat ixrac edildi", time: "3 saat əvvəl", accent: "neutral" },
];

export const tasks = [
  { title: "Yeni sifariş axınını yoxla", team: "Əməliyyatlar", progress: 82 },
  { title: "Məhsul kateqoriyalarını təsdiqlə", team: "Kataloq idarəetməsi", progress: 58 },
  { title: "Rol matrisi üçün baxış keçir", team: "Təhlükəsizlik", progress: 37 },
];

export const schedule = [
  { time: "09:30", title: "Gündəlik əməliyyat iclası" },
  { time: "11:00", title: "Satış göstəriciləri baxışı" },
  { time: "14:30", title: "Yeni məhsul yerləşdirmə planı" },
  { time: "16:00", title: "Hesabat nəticələri təqdimatı" },
];

export const transactions = [
  { id: "#TRX-2401", name: "Northline Group", amount: 28400, status: "Tamamlandı", method: "Korporativ köçürmə" },
  { id: "#TRX-2402", name: "CoreStack", amount: 12650, status: "Yoxlanılır", method: "Kart" },
  { id: "#TRX-2403", name: "Mira Systems", amount: 35100, status: "Tamamlandı", method: "Abunəlik" },
  { id: "#TRX-2404", name: "Atlas Retail", amount: 9200, status: "Gecikir", method: "Manual" },
];

export const usersSeed = [
  { id: 1, name: "Nigar Əsədova", email: "nigar.asadova@nova.az", role: "Super admin", team: "İdarəetmə", location: "Bakı", status: "Aktiv", joined: "12 Yan 2025", score: 96, note: "Platforma üzrə əsas qərarverici." },
  { id: 2, name: "Murad Qurbanlı", email: "murad.qurbanli@nova.az", role: "Analitik", team: "Hesabatlar", location: "Gəncə", status: "Aktiv", joined: "26 Fev 2025", score: 88, note: "Həftəlik icra hesabatlarını hazırlayır." },
  { id: 3, name: "Ləman Hüseynli", email: "laman.huseynli@nova.az", role: "Menecer", team: "Əməliyyatlar", location: "Sumqayıt", status: "Gözləmədə", joined: "03 Mar 2025", score: 73, note: "Onboarding mərhələsindədir." },
  { id: 4, name: "Kənan Rüstəmov", email: "kenan.rustamov@nova.az", role: "Dəstək rəhbəri", team: "Müştəri xidməti", location: "Bakı", status: "Aktiv", joined: "17 Apr 2025", score: 91, note: "Dəstək SLA göstəricilərinə nəzarət edir." },
  { id: 5, name: "Aysel Məmmədli", email: "aysel.mammadli@nova.az", role: "Maliyyə admini", team: "Maliyyə", location: "Şəki", status: "Deaktiv", joined: "29 Apr 2025", score: 64, note: "Müvəqqəti giriş məhdudlaşdırılıb." },
  { id: 6, name: "Orxan İbrahimov", email: "orxan.ibrahimov@nova.az", role: "Məhsul sahibi", team: "Məhsul", location: "Bakı", status: "Aktiv", joined: "08 May 2025", score: 93, note: "Məhsul yol xəritəsinə cavabdehdir." },
  { id: 7, name: "Rəna Əliyeva", email: "rena.aliyeva@nova.az", role: "HR admin", team: "İnsan resursları", location: "Bakı", status: "Aktiv", joined: "19 May 2025", score: 85, note: "Yeni istifadəçi qeydiyyatlarını təsdiqləyir." },
  { id: 8, name: "Tural Kərimov", email: "tural.karimov@nova.az", role: "Müşahidəçi", team: "Audit", location: "Quba", status: "Gözləmədə", joined: "06 İyn 2025", score: 70, note: "Müşahidəçi rolunda giriş gözləyir." },
];

export const ordersSeed = [
  { id: 101, orderNo: "ORD-2401", customer: "Araz Market", total: 1240, payment: "Ödənilib", status: "Tamamlandı", channel: "Veb", createdAt: "12 Apr 2026", items: 4, note: "Çatdırılma vaxtında tamamlanıb." },
  { id: 102, orderNo: "ORD-2402", customer: "Caspian Tech", total: 820, payment: "Gözləyir", status: "Hazırlanır", channel: "Satış komandası", createdAt: "11 Apr 2026", items: 2, note: "Qismən ödəniş təsdiqi gözlənilir." },
  { id: 103, orderNo: "ORD-2403", customer: "Baku Retail", total: 3120, payment: "Ödənilib", status: "Göndərildi", channel: "Mobil", createdAt: "10 Apr 2026", items: 8, note: "Kuryer izləmə linki təqdim olunub." },
  { id: 104, orderNo: "ORD-2404", customer: "Mira Holding", total: 560, payment: "Uğursuz", status: "Ləğv edildi", channel: "Veb", createdAt: "09 Apr 2026", items: 1, note: "Ödəniş xətası səbəbilə ləğv olunub." },
  { id: 105, orderNo: "ORD-2405", customer: "Green Supply", total: 1490, payment: "Ödənilib", status: "Yeni", channel: "Marketpleys", createdAt: "08 Apr 2026", items: 5, note: "Anbar təsdiqi gözləyir." },
  { id: 106, orderNo: "ORD-2406", customer: "Atlas Store", total: 2300, payment: "Ödənilib", status: "Tamamlandı", channel: "Veb", createdAt: "07 Apr 2026", items: 6, note: "Geri dönüş qeydi yoxdur." },
];

export const productsSeed = [
  { id: 201, name: "Nova POS Terminal", sku: "PRD-1001", category: "Avadanlıq", price: 890, stock: 42, status: "Aktiv", createdAt: "05 Apr 2026", note: "Pərakəndə satış nöqtələri üçün əsas model." },
  { id: 202, name: "Smart Anbar Sensoru", sku: "PRD-1002", category: "IoT", price: 240, stock: 18, status: "Aktiv", createdAt: "28 Mar 2026", note: "Temperatur və hərəkət monitorinqi üçün." },
  { id: 203, name: "İdarəetmə Lisenziyası Pro", sku: "PRD-1003", category: "Proqram təminatı", price: 1200, stock: 999, status: "Aktiv", createdAt: "20 Mar 2026", note: "İllik abunəlik modeli." },
  { id: 204, name: "Mobil Kassa Printeri", sku: "PRD-1004", category: "Avadanlıq", price: 320, stock: 7, status: "Az qalıb", createdAt: "18 Mar 2026", note: "Aşağı stok səbəbilə yenilənmə lazımdır." },
  { id: 205, name: "ERP Inteqrasiya Paketi", sku: "PRD-1005", category: "Xidmət", price: 4300, stock: 16, status: "Deaktiv", createdAt: "11 Mar 2026", note: "Yeni versiya gözlənilir." },
  { id: 206, name: "Sürətli Ödəniş Modulu", sku: "PRD-1006", category: "Proqram təminatı", price: 760, stock: 126, status: "Aktiv", createdAt: "06 Mar 2026", note: "Ödəniş qapısı ilə uyğun işləyir." },
];

export const notificationsSeed = [
  { id: 301, title: "Yeni kampaniya aktivdir", channel: "Email", audience: "Bütün istifadəçilər", status: "Göndərildi", priority: "Orta", createdAt: "12 Apr 2026", note: "Aprel kampaniyası üzrə ümumi bildiriş." },
  { id: 302, title: "Təhlükəsizlik xəbərdarlığı", channel: "Panel", audience: "Adminlər", status: "Planlaşdırılıb", priority: "Yüksək", createdAt: "11 Apr 2026", note: "İki addımlı doğrulama barədə xatırlatma." },
  { id: 303, title: "Yeni sifariş təsdiqi", channel: "SMS", audience: "Müştərilər", status: "Göndərildi", priority: "Normal", createdAt: "10 Apr 2026", note: "Sifariş təsdiqi avtomatik mesajı." },
  { id: 304, title: "Sistem yenilənməsi", channel: "Email", audience: "İdarəetmə", status: "Gözləyir", priority: "Orta", createdAt: "09 Apr 2026", note: "Planned maintenance barədə ön bildiriş." },
  { id: 305, title: "Aylıq hesabat hazırdır", channel: "Panel", audience: "Menecerlər", status: "Göndərildi", priority: "Aşağı", createdAt: "08 Apr 2026", note: "İcra xülasəsi linki əlavə olunub." },
];

export const rolesSeed = [
  { id: 401, name: "Super admin", scope: "Bütün sistem", usersCount: 3, status: "Aktiv", permissions: "Tam giriş", createdAt: "15 Fev 2026", note: "Bütün modullar və ayarlar üzərində tam hüquq." },
  { id: 402, name: "Əməliyyat meneceri", scope: "Sifarişlər və məhsullar", usersCount: 8, status: "Aktiv", permissions: "Oxu, yaz, yenilə", createdAt: "20 Fev 2026", note: "Sifariş və məhsul modulları üçün əsas rol." },
  { id: 403, name: "Analitik", scope: "Hesabatlar", usersCount: 6, status: "Aktiv", permissions: "Oxu və ixrac", createdAt: "01 Mar 2026", note: "Hesabat və analitika blokları üçün giriş." },
  { id: 404, name: "Müşahidəçi", scope: "Oxu rejimi", usersCount: 11, status: "Gözləmədə", permissions: "Yalnız baxış", createdAt: "14 Mar 2026", note: "Dəvət olunan istifadəçilər üçün müvəqqəti rol." },
  { id: 405, name: "Maliyyə nəzarətçisi", scope: "Ödənişlər", usersCount: 4, status: "Deaktiv", permissions: "Oxu, təsdiq", createdAt: "29 Mar 2026", note: "Maliyyə axınları üçün məhdud nəzarət." },
];

export const logsSeed = [
  { id: 501, event: "İstifadəçi giriş etdi", actor: "Nigar Əsədova", module: "İstifadəçilər", severity: "Məlumat", status: "Tamamlandı", createdAt: "12 Apr 2026 09:12", ip: "10.10.0.15", note: "Yeni sessiya yaradıldı." },
  { id: 502, event: "Rol icazəsi dəyişdirildi", actor: "Murad Qurbanlı", module: "Rollar", severity: "Xəbərdarlıq", status: "Tamamlandı", createdAt: "12 Apr 2026 08:41", ip: "10.10.0.24", note: "Müşahidəçi roluna yeni hüquq əlavə edildi." },
  { id: 503, event: "Sifariş ləğv edildi", actor: "Sistem", module: "Sifarişlər", severity: "Kritik", status: "Araşdırılır", createdAt: "11 Apr 2026 18:04", ip: "10.10.2.18", note: "Ödəniş xətası üzrə avtomatik ləğv." },
  { id: 504, event: "Yeni məhsul yaradıldı", actor: "Orxan İbrahimov", module: "Məhsullar", severity: "Məlumat", status: "Tamamlandı", createdAt: "11 Apr 2026 15:20", ip: "10.10.1.14", note: "Kataloqa yeni xidmət paketi əlavə edildi." },
  { id: 505, event: "Bildiriş göndərişi uğursuz oldu", actor: "Sistem", module: "Bildirişlər", severity: "Xəbərdarlıq", status: "Gözləyir", createdAt: "10 Apr 2026 13:16", ip: "10.10.4.30", note: "SMTP xidmətində gecikmə müşahidə edildi." },
];

export const reportMetrics = [
  { title: "Ümumi dövriyyə", value: "₼ 2.84M", note: "Son 30 gün", trend: "+14%" },
  { title: "Xalis marja", value: "31.8%", note: "Hədəfdən yuxarı", trend: "+2.1%" },
  { title: "İstifadə nisbəti", value: "74%", note: "Platforma intensivliyi", trend: "+5.4%" },
  { title: "Risk siqnalları", value: "12", note: "Aşağı prioritet", trend: "-18%" },
];

export const trendSeries = [
  { period: "1-ci həftə", satış: 82, əməliyyat: 68, servis: 52 },
  { period: "2-ci həftə", satış: 91, əməliyyat: 72, servis: 58 },
  { period: "3-cü həftə", satış: 96, əməliyyat: 78, servis: 61 },
  { period: "4-cü həftə", satış: 102, əməliyyat: 81, servis: 66 },
];

export const reportBreakdown = [
  { name: "ERP", value: 28 },
  { name: "CRM", value: 24 },
  { name: "Əməliyyat", value: 19 },
  { name: "Analitika", value: 17 },
  { name: "Digər", value: 12 },
];

export const settingsSections = {
  profile: {
    fullName: "Nigar Əsədova",
    title: "Platforma rəhbəri",
    email: "nigar.asadova@nova.az",
    phone: "+994 50 555 12 34",
    bio: "Mərkəzləşdirilmiş idarəetmə, məhsul strategiyası və super admin əməliyyatları üçün cavabdehdir.",
  },
};

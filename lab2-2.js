// 1. Перевірка IP
function isIPAddress(ip) {
    const regex = /^(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/;
    return regex.test(ip);
}
console.log("1. IP 192.168.0.1 →", isIPAddress("192.168.0.1")); // true
console.log("1. IP 256.0.0.1 →", isIPAddress("256.0.0.1"));   // false

// 2. Пошук rgba
function findRGBA(text) {
    const regex = /rgba\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(0|0?\.\d+|1(\.0)?)\s*\)/i;
    const match = text.match(regex);
    return match ? match[0] : null;
}
console.log("2. RGBA →", findRGBA("Колір: rgba(255, 0, 128, 0.5)")); // rgba(255, 0, 128, 0.5)
console.log("2. RGBA →", findRGBA("Колір: rgb(255,0,0)")); // null

// 3. Пошук Hex кольору
function findHexColor(text) {
    const regex = /#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/;
    const match = text.match(regex);
    return match ? match[0] : null;
}
console.log("3. Hex →", findHexColor("Колір: #FF00AA")); // #FF00AA
console.log("3. Hex →", findHexColor("Колір: #GGG")); // null

// 4. Пошук тегів
function findTags(text, tag) {
    const regex = new RegExp(`<${tag}\\b[^>]*>.*?<\\/${tag}>`, 'gi');
    const matches = text.match(regex);
    return matches || [];
}
console.log("4. Tags →", findTags("<div>Test</div><div>Hi</div>", "div")); // ["<div>Test</div>", "<div>Hi</div>"]

// 5. Пошук додатних чисел
function findPosNum(text) {
    const regex = /\b\d+(\.\d+)?\b/g;
    const matches = text.match(regex);
    return matches ? matches.map(Number).filter(n => n > 0) : [];
}
console.log("5. Positive numbers →", findPosNum("Цифри: 12, -5, 3.5, 0")); // [12, 3.5]

// 6. Пошук дат
function findDates(text) {
    const regex = /\b\d{4}-\d{2}-\d{2}\b/g;
    const matches = text.match(regex);
    return matches || [];
}
console.log("6. Dates →", findDates("Дати: 2023-01-15, 2024-12-01")); // ["2023-01-15", "2024-12-01"]

// 7. Пошук email
function findEmail(text) {
    const regex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
    const matches = text.match(regex);
    return matches || [];
}
console.log("7. Emails →", findEmail("Пошта: test@mail.com, wrong@mail, abc@xyz.org")); // ["test@mail.com", "abc@xyz.org"]


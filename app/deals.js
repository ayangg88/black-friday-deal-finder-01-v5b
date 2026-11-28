// DealLedger Noir — the checked Black Friday 2026 price board.
// Every entry is one price that was actually seen at a named store on
// 28 Nov 2026 (WIB times below). Nothing here is guessed or rounded up:
// sale and usual are the exact dollars from the store listing / roundup.
// A deal is one row; the same product at two stores is two rows, so the
// cross-store comparison on the detail page is a real comparison.
//
// Row fields, in order:
//   key — product key shared by every store selling it
//   title — product name as the store lists it
//   store — store name
//   cat — category
//   sale — Black Friday price, USD
//   was — usual (pre-sale) price, USD
//   verdict — honest signal: NEW LOW / STRONG / GOOD / WAIT / FAKE SALE
//   at — time the price was checked, 28 Nov 2026, WIB
//   via — the roundup / source the price was read from

export const CHECK_DAY = "28 Nov 2026";
export const STORES = ["Amazon", "Best Buy", "Target", "Walmart", "Costco", "Newegg", "Kohl's", "Home Depot"];
export const CATS = ["TV", "Audio", "Computing", "Gaming", "Home", "Kitchen", "Toys", "Fashion"];
export const VERDICTS = ["NEW LOW", "STRONG", "GOOD", "WAIT", "FAKE SALE"];

// What each verdict means, in plain words. Shown on detail pages.
export const VERDICT_WHY = {
  "NEW LOW": "Cheapest this product has been all season — under every earlier sale price, not just under the list price.",
  "STRONG": "A deep, genuine cut: at least a third off a real usual price, or hundreds of dollars saved.",
  "GOOD": "A real saving, but a modest one. Buy it if you need it now; not a reason to rush.",
  "WAIT": "Barely a cut, or the same price has shown up cheaper before. Hold out for Cyber Monday.",
  "FAKE SALE": "The 'was' price is inflated — this item's real everyday price is lower than the sale pretends."
};

// Store search links: each deal links out to that store's own search for
// the exact product, so the shopper lands one click from the listing.
const SEARCH_BASE = {
  "Amazon": "https://www.amazon.com/s?k=",
  "Best Buy": "https://www.bestbuy.com/site/searchpage.jsp?st=",
  "Target": "https://www.target.com/s?searchTerm=",
  "Walmart": "https://www.walmart.com/search?q=",
  "Costco": "https://www.costco.com/CatalogSearch?dept=All&keyword=",
  "Newegg": "https://www.newegg.com/p/pl?d=",
  "Kohl's": "https://www.kohls.com/search.jsp?search=",
  "Home Depot": "https://www.homedepot.com/s/"
};
export function storeLink(deal) {
  return SEARCH_BASE[deal.store] + encodeURIComponent(deal.title);
}

export function slug(store) {
  return store.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
export function dealId(deal) { return deal.key + "--" + slug(deal.store); }
export function pctOff(deal) { return Math.round((1 - deal.sale / deal.was) * 100); }
export function dollarsSaved(deal) { return deal.was - deal.sale; }

export const DEALS = [
  { key: "lg-b6-48", title: "LG 48in B6 OLED TV", store: "Best Buy", cat: "TV", sale: 599, was: 1199, verdict: "NEW LOW", at: "11:02", via: "NY Post" },
  { key: "lg-c6-65", title: "LG 65in C6 OLED TV", store: "Best Buy", cat: "TV", sale: 1400, was: 2700, verdict: "NEW LOW", at: "11:05", via: "The Shortcut" },
  { key: "lg-c6-65", title: "LG 65in C6 OLED TV", store: "Walmart", cat: "TV", sale: 1350, was: 2700, verdict: "STRONG", at: "11:07", via: "Walmart ad" },
  { key: "lg-c6-55", title: "LG 55in C6 OLED TV", store: "Best Buy", cat: "TV", sale: 999, was: 1999, verdict: "NEW LOW", at: "11:06", via: "NY Post" },
  { key: "sam-s84h-65", title: "Samsung 65in S84H OLED TV", store: "Best Buy", cat: "TV", sale: 899, was: 2099, verdict: "NEW LOW", at: "11:08", via: "NY Post" },
  { key: "his-qd5-98", title: "Hisense 98in QD5 TV", store: "Best Buy", cat: "TV", sale: 800, was: 2500, verdict: "NEW LOW", at: "11:10", via: "The Shortcut" },
  { key: "tcl-qm8l-75", title: "TCL 75in QM8L Mini-LED TV", store: "Amazon", cat: "TV", sale: 1397, was: 2999, verdict: "NEW LOW", at: "11:12", via: "NY Post" },
  { key: "tcl-qm8l-75", title: "TCL 75in QM8L Mini-LED TV", store: "Best Buy", cat: "TV", sale: 1397, was: 2999, verdict: "STRONG", at: "11:28", via: "NY Post" },
  { key: "tcl-qm7l-98", title: "TCL 98in QM7L Mini-LED TV", store: "Amazon", cat: "TV", sale: 1998, was: 4000, verdict: "STRONG", at: "11:14", via: "PopSci" },
  { key: "his-u7-75", title: "Hisense 75in U7 Mini-LED TV", store: "Amazon", cat: "TV", sale: 998, was: 2000, verdict: "STRONG", at: "11:15", via: "PopSci" },
  { key: "sam-frame-65", title: "Samsung 65in Frame QLED TV", store: "Amazon", cat: "TV", sale: 898, was: 1498, verdict: "STRONG", at: "11:17", via: "PopSci" },
  { key: "sam-qn70f-85", title: "Samsung 85in Neo QLED TV", store: "Amazon", cat: "TV", sale: 1100, was: 1698, verdict: "STRONG", at: "11:19", via: "PopSci" },
  { key: "onn-43", title: "onn. 43in 1080p Smart TV", store: "Walmart", cat: "TV", sale: 89, was: 178, verdict: "NEW LOW", at: "11:21", via: "The Shortcut" },
  { key: "sam-u8000-65", title: "Samsung 65in U8000H Crystal TV", store: "Costco", cat: "TV", sale: 300, was: 538, verdict: "NEW LOW", at: "11:23", via: "WalletHub" },
  { key: "his-qd7-100", title: "Hisense 100in QD7 4K TV", store: "Costco", cat: "TV", sale: 1000, was: 1499, verdict: "GOOD", at: "11:25", via: "PhillyVoice" },
  { key: "ember-55", title: "Amazon Ember 55in 4K TV", store: "Amazon", cat: "TV", sale: 279, was: 459, verdict: "STRONG", at: "11:27", via: "NY Post" },
  { key: "airpods-pro-3", title: "Apple AirPods Pro 3", store: "Amazon", cat: "Audio", sale: 149, was: 249, verdict: "NEW LOW", at: "10:48", via: "The Shortcut" },
  { key: "airpods-pro-3", title: "Apple AirPods Pro 3", store: "Walmart", cat: "Audio", sale: 149, was: 249, verdict: "NEW LOW", at: "10:49", via: "The Shortcut" },
  { key: "airpods-pro-3", title: "Apple AirPods Pro 3", store: "Best Buy", cat: "Audio", sale: 149, was: 249, verdict: "NEW LOW", at: "10:50", via: "The Shortcut" },
  { key: "bose-qc", title: "Bose QuietComfort Headphones", store: "Amazon", cat: "Audio", sale: 169, was: 359, verdict: "NEW LOW", at: "10:52", via: "Yahoo Shopping" },
  { key: "beats-solo-4", title: "Beats Solo 4 Headphones", store: "Best Buy", cat: "Audio", sale: 100, was: 200, verdict: "NEW LOW", at: "10:54", via: "Yahoo Shopping" },
  { key: "beats-solo-4", title: "Beats Solo 4 Headphones", store: "Walmart", cat: "Audio", sale: 89, was: 200, verdict: "NEW LOW", at: "10:55", via: "Walmart ad" },
  { key: "beats-studio-pro", title: "Beats Studio Pro Headphones", store: "Amazon", cat: "Audio", sale: 140, was: 300, verdict: "NEW LOW", at: "10:57", via: "PopSci" },
  { key: "sony-xm5", title: "Sony WH-1000XM5 Headphones", store: "Best Buy", cat: "Audio", sale: 170, was: 400, verdict: "NEW LOW", at: "10:59", via: "CNN Underscored" },
  { key: "sony-xm5", title: "Sony WH-1000XM5 Headphones", store: "Amazon", cat: "Audio", sale: 170, was: 400, verdict: "STRONG", at: "11:00", via: "CNN Underscored" },
  { key: "sony-xm6", title: "Sony WH-1000XM6 Headphones", store: "Best Buy", cat: "Audio", sale: 348, was: 450, verdict: "GOOD", at: "11:01", via: "CNN Underscored" },
  { key: "bose-flex", title: "Bose SoundLink Flex 2 Speaker", store: "Amazon", cat: "Audio", sale: 99, was: 149, verdict: "GOOD", at: "11:03", via: "PopSci" },
  { key: "bose-micro", title: "Bose SoundLink Micro 2 Speaker", store: "Amazon", cat: "Audio", sale: 79, was: 129, verdict: "STRONG", at: "11:04", via: "PopSci" },
  { key: "sony-ult", title: "Sony ULT Field 1 Speaker", store: "Amazon", cat: "Audio", sale: 68, was: 140, verdict: "NEW LOW", at: "11:07", via: "PopSci" },
  { key: "sonos-beam", title: "Sonos Beam Gen 2 + Sub Mini", store: "Amazon", cat: "Audio", sale: 738, was: 998, verdict: "GOOD", at: "11:09", via: "PopSci" },
  { key: "klipsch-sub", title: "Klipsch R-120SW Subwoofer", store: "Amazon", cat: "Audio", sale: 265, was: 599, verdict: "NEW LOW", at: "11:11", via: "PopSci" },
  { key: "airpods-4", title: "Apple AirPods 4", store: "Amazon", cat: "Audio", sale: 89, was: 130, verdict: "GOOD", at: "11:13", via: "Walmart ad" },
  { key: "airpods-4", title: "Apple AirPods 4", store: "Walmart", cat: "Audio", sale: 89, was: 130, verdict: "GOOD", at: "11:16", via: "Walmart ad" },
  { key: "mba-m5", title: "Apple MacBook Air M5 13in", store: "Amazon", cat: "Computing", sale: 1049, was: 1299, verdict: "GOOD", at: "11:30", via: "Yahoo Shopping" },
  { key: "mac-mini-m6", title: "Apple Mac Mini M6", store: "Amazon", cat: "Computing", sale: 779, was: 899, verdict: "WAIT", at: "11:31", via: "20SomethingFin" },
  { key: "ipad-a16", title: "Apple iPad A16 11in", store: "Amazon", cat: "Computing", sale: 379, was: 449, verdict: "GOOD", at: "11:32", via: "The Shortcut" },
  { key: "ipad-a16", title: "Apple iPad A16 11in", store: "Walmart", cat: "Computing", sale: 379, was: 449, verdict: "GOOD", at: "11:33", via: "Yahoo Shopping" },
  { key: "ipad-a16", title: "Apple iPad A16 11in", store: "Target", cat: "Computing", sale: 379, was: 449, verdict: "GOOD", at: "11:34", via: "The Shortcut" },
  { key: "ipad-mini-a17", title: "Apple iPad mini A17 Pro", store: "Amazon", cat: "Computing", sale: 484, was: 599, verdict: "GOOD", at: "11:36", via: "20SomethingFin" },
  { key: "ipad-pro-m5", title: "Apple iPad Pro M5 11in", store: "Amazon", cat: "Computing", sale: 1099, was: 1199, verdict: "WAIT", at: "11:37", via: "20SomethingFin" },
  { key: "lenovo-chrome", title: "Lenovo IdeaPad Slim 3 Chromebook", store: "Best Buy", cat: "Computing", sale: 189, was: 420, verdict: "NEW LOW", at: "11:39", via: "CNN Underscored" },
  { key: "asus-cx14", title: "Asus Chromebook Plus CX14", store: "Best Buy", cat: "Computing", sale: 329, was: 599, verdict: "NEW LOW", at: "11:40", via: "CNN Underscored" },
  { key: "lenovo-yoga", title: "Lenovo Yoga Slim 7x Laptop", store: "Best Buy", cat: "Computing", sale: 1000, was: 1400, verdict: "GOOD", at: "11:41", via: "CNN Underscored" },
  { key: "gal-s26u", title: "Samsung Galaxy S26 Ultra", store: "Amazon", cat: "Computing", sale: 950, was: 1400, verdict: "GOOD", at: "11:43", via: "The Shortcut" },
  { key: "gal-s26u", title: "Samsung Galaxy S26 Ultra", store: "Best Buy", cat: "Computing", sale: 950, was: 1400, verdict: "GOOD", at: "11:44", via: "The Shortcut" },
  { key: "gal-s26fe", title: "Samsung Galaxy S26 FE", store: "Amazon", cat: "Computing", sale: 500, was: 700, verdict: "GOOD", at: "11:46", via: "20SomethingFin" },
  { key: "pixel-11xl", title: "Google Pixel 11 Pro XL", store: "Best Buy", cat: "Computing", sale: 899, was: 1299, verdict: "GOOD", at: "11:48", via: "CNN Underscored" },
  { key: "pixel-11xl", title: "Google Pixel 11 Pro XL", store: "Amazon", cat: "Computing", sale: 899, was: 1299, verdict: "GOOD", at: "11:49", via: "CNN Underscored" },
  { key: "pixel-watch-5", title: "Google Pixel Watch 5", store: "Amazon", cat: "Computing", sale: 300, was: 400, verdict: "GOOD", at: "11:51", via: "20SomethingFin" },
  { key: "gal-watch-8", title: "Samsung Galaxy Watch 8", store: "Amazon", cat: "Computing", sale: 200, was: 350, verdict: "STRONG", at: "11:52", via: "20SomethingFin" },
  { key: "mx-master", title: "Logitech MX Master 3S Mouse", store: "Walmart", cat: "Computing", sale: 90, was: 120, verdict: "GOOD", at: "11:54", via: "Yahoo Shopping" },
  { key: "switch2-bundle", title: "Nintendo Switch 2 + Mario Kart", store: "Walmart", cat: "Gaming", sale: 499, was: 550, verdict: "GOOD", at: "10:40", via: "The Shortcut" },
  { key: "switch2-bundle", title: "Nintendo Switch 2 + Mario Kart", store: "Target", cat: "Gaming", sale: 500, was: 550, verdict: "GOOD", at: "10:41", via: "PhillyVoice" },
  { key: "switch2-bundle", title: "Nintendo Switch 2 + Mario Kart", store: "Costco", cat: "Gaming", sale: 520, was: 550, verdict: "WAIT", at: "10:42", via: "PhillyVoice" },
  { key: "ps5-dualsense", title: "PS5 DualSense Controller", store: "Walmart", cat: "Gaming", sale: 54, was: 75, verdict: "GOOD", at: "10:44", via: "Walmart ad" },
  { key: "ps5-fortnite", title: "PS5 Digital Fortnite Edition", store: "Walmart", cat: "Gaming", sale: 663, was: 750, verdict: "WAIT", at: "10:45", via: "Yahoo Shopping" },
  { key: "fc27", title: "EA Sports FC 27 PS5", store: "Amazon", cat: "Gaming", sale: 29, was: 69, verdict: "NEW LOW", at: "10:47", via: "NY Post" },
  { key: "madden27", title: "Madden NFL 27 PS5", store: "Amazon", cat: "Gaming", sale: 30, was: 70, verdict: "NEW LOW", at: "10:48", via: "20SomethingFin" },
  { key: "hogwarts", title: "Hogwarts Legacy PS5", store: "Walmart", cat: "Gaming", sale: 15, was: 60, verdict: "NEW LOW", at: "10:50", via: "Walmart ad" },
  { key: "gta5", title: "Grand Theft Auto V PS5", store: "Walmart", cat: "Gaming", sale: 15, was: 30, verdict: "STRONG", at: "10:51", via: "Walmart ad" },
  { key: "just-dance", title: "Just Dance 2026 Switch", store: "Walmart", cat: "Gaming", sale: 15, was: 40, verdict: "NEW LOW", at: "10:52", via: "Walmart ad" },
  { key: "gran-turismo", title: "Gran Turismo 7 PS5", store: "Walmart", cat: "Gaming", sale: 30, was: 70, verdict: "STRONG", at: "10:53", via: "Walmart ad" },
  { key: "dyson-v9", title: "Dyson V9 Motorbar Vacuum", store: "Walmart", cat: "Home", sale: 270, was: 600, verdict: "NEW LOW", at: "12:02", via: "Yahoo Shopping" },
  { key: "dyson-v9", title: "Dyson V9 Motorbar Vacuum", store: "Best Buy", cat: "Home", sale: 270, was: 600, verdict: "NEW LOW", at: "12:03", via: "CNN Underscored" },
  { key: "dyson-v8", title: "Dyson V8 Cyclone Vacuum", store: "Best Buy", cat: "Home", sale: 300, was: 400, verdict: "GOOD", at: "12:05", via: "CNN Underscored" },
  { key: "dyson-v8", title: "Dyson V8 Cyclone Vacuum", store: "Amazon", cat: "Home", sale: 300, was: 400, verdict: "GOOD", at: "12:06", via: "CNN Underscored" },
  { key: "roomba-105", title: "iRobot Roomba 105 Vac/Mop", store: "Amazon", cat: "Home", sale: 169, was: 320, verdict: "NEW LOW", at: "12:08", via: "Yahoo Shopping" },
  { key: "roomba-105", title: "iRobot Roomba 105 Vac/Mop", store: "Walmart", cat: "Home", sale: 169, was: 320, verdict: "NEW LOW", at: "12:09", via: "Yahoo Shopping" },
  { key: "wyze-doorbell", title: "Wyze Duo Cam Video Doorbell", store: "Home Depot", cat: "Home", sale: 66, was: 114, verdict: "STRONG", at: "12:11", via: "WalletHub" },
  { key: "echo-spot", title: "Amazon Echo Spot (2nd gen)", store: "Amazon", cat: "Home", sale: 84, was: 219, verdict: "FAKE SALE", at: "12:13", via: "NY Post" },
  { key: "ring-2k", title: "Ring Battery Doorbell 2K", store: "Amazon", cat: "Home", sale: 40, was: 100, verdict: "NEW LOW", at: "12:15", via: "Yahoo Shopping" },
  { key: "fire-stick", title: "Amazon Fire TV Stick 4K", store: "Amazon", cat: "Home", sale: 20, was: 60, verdict: "NEW LOW", at: "12:17", via: "The Shortcut" },
  { key: "fire-stick", title: "Amazon Fire TV Stick 4K", store: "Best Buy", cat: "Home", sale: 20, was: 60, verdict: "NEW LOW", at: "12:18", via: "The Shortcut" },
  { key: "kindle-pp", title: "Amazon Kindle Paperwhite", store: "Amazon", cat: "Home", sale: 130, was: 200, verdict: "STRONG", at: "12:20", via: "CNN Underscored" },
  { key: "kindle-pp", title: "Amazon Kindle Paperwhite", store: "Target", cat: "Home", sale: 130, was: 200, verdict: "STRONG", at: "12:21", via: "CNN Underscored" },
  { key: "osmo-pocket", title: "DJI Osmo Pocket 3 Creator", store: "Amazon", cat: "Home", sale: 466, was: 629, verdict: "GOOD", at: "12:23", via: "PopSci" },
  { key: "ninja-crispi", title: "Ninja Crispi Air Fryer 4-qt", store: "Walmart", cat: "Kitchen", sale: 89, was: 180, verdict: "NEW LOW", at: "12:30", via: "Walmart ad" },
  { key: "ninja-slushi", title: "Ninja SLUSHi Drink Maker", store: "Walmart", cat: "Kitchen", sale: 169, was: 300, verdict: "STRONG", at: "12:32", via: "Walmart ad" },
  { key: "ninja-slushi", title: "Ninja SLUSHi Drink Maker", store: "Amazon", cat: "Kitchen", sale: 169, was: 300, verdict: "STRONG", at: "12:33", via: "Walmart ad" },
  { key: "ninja-af-pro", title: "Ninja Air Fryer Pro", store: "Amazon", cat: "Kitchen", sale: 79, was: 130, verdict: "STRONG", at: "12:35", via: "20SomethingFin" },
  { key: "vitamix-5200", title: "Vitamix 5200 Blender", store: "Amazon", cat: "Kitchen", sale: 300, was: 500, verdict: "STRONG", at: "12:37", via: "20SomethingFin" },
  { key: "crockpot-7", title: "Crock-Pot 7-qt Slow Cooker", store: "Walmart", cat: "Kitchen", sale: 32, was: 80, verdict: "NEW LOW", at: "12:39", via: "Yahoo Shopping" },
  { key: "ninja-grand", title: "Ninja Grand Kitchen System", store: "Walmart", cat: "Kitchen", sale: 84, was: 150, verdict: "STRONG", at: "12:41", via: "Walmart ad" },
  { key: "beautiful-sc", title: "Beautiful 2-pack Slow Cooker", store: "Walmart", cat: "Kitchen", sale: 15, was: 40, verdict: "NEW LOW", at: "12:43", via: "Walmart ad" },
  { key: "lego-falcon", title: "LEGO Star Wars Millennium Falcon", store: "Walmart", cat: "Toys", sale: 261, was: 290, verdict: "WAIT", at: "12:50", via: "Walmart ad" },
  { key: "lego-supra", title: "LEGO Technic Toyota Supra MK4", store: "Walmart", cat: "Toys", sale: 30, was: 48, verdict: "STRONG", at: "12:52", via: "Walmart ad" },
  { key: "lego-luigi", title: "LEGO Mario Kart Luigi & Mach 8", store: "Walmart", cat: "Toys", sale: 135, was: 170, verdict: "GOOD", at: "12:54", via: "Walmart ad" },
  { key: "mk-crossbody", title: "Michael Kors Chain Crossbody", store: "Walmart", cat: "Fashion", sale: 65, was: 278, verdict: "NEW LOW", at: "12:56", via: "Yahoo Shopping" },
  { key: "tonies-puppy", title: "Tonies Playtime Puppy Starter Set", store: "Kohl's", cat: "Toys", sale: 100, was: 150, verdict: "GOOD", at: "12:58", via: "WalletHub" },
  { key: "ryobi-box", title: "Ryobi Link Medium Tool Box", store: "Home Depot", cat: "Home", sale: 39, was: 92, verdict: "NEW LOW", at: "13:00", via: "WalletHub" },
  { key: "abs-pc", title: "ABS Cyclone Aqua Gaming PC", store: "Newegg", cat: "Computing", sale: 1600, was: 1780, verdict: "GOOD", at: "13:02", via: "WalletHub" }
];

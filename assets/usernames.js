/* ==========================================================================
   YOUR USERNAMES — edit this file only.
   --------------------------------------------------------------------------
   One placeholder listing per category is below. Replace the values with your
   real usernames, then add more objects to the list if you want.

     platform : instagram | tiktok | x | discord | snapchat
     user     : the handle, without "@"
     category : 3c 3l 3cr 3n 3cs   (3-Character Pack)
                4c 4l 4cr 4n 4cs   (4-Character Pack)
                special
     price    : a number in dollars, or 0 for "Ask"
     url      : the page the Buy Now button opens. Leave "" to use CONTACT_URL.
     note     : optional small text on the card (not shown by default)

   The category controls the tag and the filters. A username must match its
   category: 3c = 3 characters mixed, 3l = 3 letters, 3n = 3 numbers,
   3cs = 3 characters with a dot or underscore, 3cr = 3 characters with a
   repeated character. Same for the 4- forms.
   ========================================================================== */

const CONTACT_URL = "https://t.me/controversiaI"; // e.g. "https://t.me/yourname" or "buy.html"

const USERNAMES = [
  // ---- 3-Character Pack ----
 // { platform: "instagram", user: "abc",  category: "3l",  price: 2850, url: "" }, // 3-Letter
  //{ platform: "instagram", user: "a1b",  category: "3c",  price: 1000, url: "" }, // 3-Character Mix
  //{ platform: "instagram", user: "a.b",  category: "3cs", price: 1850, url: "" }, // 3C Semi
  //{ platform: "instagram", user: "aaa",  category: "3cr", price: 750,  url: "" }, // 3C Repeated
  //{ platform: "tiktok",    user: "123",  category: "3n",  price: 300,  url: "" }, // 3-Number

  // ---- 4-Character Pack ----
  { platform: "instagram",    user: "pedv", category: "4l",  price: 100, url: "" }, // 4-Letter
  //{ platform: "instagram",         user: "sold", category: "4l",  price: 90, url: "" }, // 4-Character Mix
  //{ platform: "x",         user: "a.bc", category: "4cs", price: 900,  url: "" }, // 4C Semi
  //{ platform: "discord",   user: "aabb", category: "4cr", price: 650,  url: "" }, // 4C Repeated
  //{ platform: "snapchat",  user: "1234", category: "4n",  price: 1100, url: "" }, // 4-Number
  { platform: "tiktok",         user: "wzf9", category: "4c", price: 8,  url: "" },
  { platform: "tiktok",         user: "apo9", category: "4c", price: 8,  url: "" },
  { platform: "tiktok",         user: "17bv", category: "4c", price: 8,  url: "" },
  { platform: "tiktok",         user: "l7v9", category: "4c", price: 8,  url: "" },
  { platform: "tiktok",         user: "lf0p", category: "4c", price: 8,  url: "" },
  { platform: "tiktok",         user: "j7wc", category: "4c", price: 8,  url: "" },
  { platform: "tiktok",         user: "ctb7", category: "4c", price: 8,  url: "" },
  { platform: "tiktok",         user: "g06h", category: "4c", price: 8,  url: "" },
  { platform: "tiktok",         user: "g3yt", category: "4c", price: 8,  url: "" },
  { platform: "tiktok",         user: "hvp1", category: "4c", price: 8,  url: "" },
  { platform: "tiktok",         user: "hy09", category: "4c", price: 8,  url: "" },
  { platform: "tiktok",         user: "jh92", category: "4c", price: 8,  url: "" },
  { platform: "tiktok",         user: "nsm4", category: "4c", price: 8,  url: "" },
  { platform: "tiktok",         user: "yx48", category: "4c", price: 8,  url: "" },
   
  { platform: "tiktok",         user: "wdi", category: "3c", price: 180,  url: "" },
   

  // ---- Special Handles ----
  { platform: "tiktok", user: "employed", category: "special", price: 250, url: "" },
  { platform: "tiktok", user: "winning", category: "special", price: 350, url: "" },
  { platform: "tiktok", user: "cuck", category: "special", price: 10000, url: "" },
  { platform: "tiktok", user: "forfeit", category: "special", price: 700, url: "" },
   { platform: "tiktok", user: "pills", category: "special", price: 1500, url: "" },
   { platform: "tiktok", user: "slide", category: "special", price: 2000, url: "" },
   { platform: "tiktok", user: "failure", category: "special", price: 850, url: "" },
  //{ platform: "discord",   user: "handle", category: "special", price: 5000, url: "" },
  { platform: "tiktok", user: "node.js", category: "special", price: 5000, url: "" },
  { platform: "instagram", user: "ltcthief", category: "special", price: 400, url: "" },
  { platform: "discord", user: "mn7", category: "3c", price: 350, url: "" },
  { platform: "x", user: "sweepkii", category: "special", price: 2000, url: "" }
];

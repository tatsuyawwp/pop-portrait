// i18n + order buttons for the static shop page. No tracking, no cookies.
const T = {
  ja: {
    h1: "うちの子を、飾れるアートに",
    lead: "ペットの写真を1枚送って、絵柄を選ぶだけ。ポップ・浮世絵風・水彩風のアートにして、印刷できる高解像度のデータを2〜3日でお届けします。",
    cta: "注文する",
    s_pop: "ポップ", s_ukiyoe: "浮世絵風", s_watercolor: "水彩風",
    before: "← この写真1枚から、上の3枚を作りました（見本はフリー素材の猫の写真です）。",
    room: "黒い額縁ではなく、リビングに飾れる明るい1枚に。アクリル板やキャンバスに印刷して飾れます（画像は合成のイメージです）。",
    how_h: "流れ",
    how1: "下のボタンから絵柄を選んでお支払いください。",
    how2: "お支払いの後に表示される宛先へ、写真をメールで送ってください。",
    how3: "写真をもとにアートを作り、人が仕上がりを確認します。",
    how4: "2〜3日でダウンロード用のリンクをメールでお届けします。",
    ai: "アートは画像生成AI（GoogleのGemini）で写真をもとに描き、人が確認してからお渡しします。",
    order_h: "ご注文",
    includes: "絵柄1つ・データ1点（2048×2048ピクセル）。気に入らなければ1回作り直し、それでもだめなら全額返金します。",
    soon: "ただいま準備中です。もうすぐ注文できるようになります。",
    pay: "絵柄を選んで支払う",
    pay_note: "お支払いはStripeの画面で行います。カード番号は当店には届きません。",
    photo_h: "写真のコツ",
    photo1: "顔が大きく、ピントが合っている写真",
    photo2: "明るい場所で撮った写真（暗い写真は色が崩れます）",
    photo3: "ご自身で撮った写真、または使ってよい写真",
    privacy: "写真はアートを作るためだけに使い、お届けから30日後に削除します。AIの学習には使われません。",
    legal: "特定商取引法に基づく表記・利用規約・プライバシー",
    t_h: "ご注文ありがとうございます",
    t_1: "最後に、写真をメールで送ってください。件名に下の注文番号を入れてください。",
    t_to: "宛先：", t_subj: "件名：", t_btn: "メールを作る",
    t_2: "写真が届いてから2〜3日で、ダウンロード用のリンクをお送りします。",
    t_3: "メールが届かない場合は迷惑メールフォルダもご確認ください。",
    back: "← トップへ",
    price: "¥3,000（税込）",
  },
  en: {
    h1: "Your pet, as art you'll want on the wall",
    lead: "Send one photo and pick a style: pop art, ukiyo-e or watercolor. You get a high-resolution file, ready to print, in 2-3 days.",
    cta: "Order",
    s_pop: "Pop art", s_ukiyoe: "Ukiyo-e style", s_watercolor: "Watercolor",
    before: "← All three samples above were made from this one photo (a free stock photo of a cat).",
    room: "Not a dark frame: a bright piece for the living room. Print it on an acrylic panel or canvas (mockup image).",
    how_h: "How it works",
    how1: "Pick a style and pay with the button below.",
    how2: "Email us your photo at the address shown after payment.",
    how3: "We make the art from your photo, and a person checks it.",
    how4: "You get a download link by email in 2-3 days.",
    ai: "The art is drawn from your photo with an AI image model (Google Gemini) and checked by a person before delivery.",
    order_h: "Order",
    includes: "One style, one file (2048 x 2048 px). Not happy? One free redo, then a full refund.",
    soon: "Opening soon. Orders are not open yet.",
    pay: "Pick a style and pay",
    pay_note: "Payment is handled by Stripe. We never see your card number.",
    photo_h: "Photo tips",
    photo1: "The face is large and in focus",
    photo2: "Taken in good light (dark photos lose colour)",
    photo3: "A photo you took or have permission to use",
    privacy: "We use your photo only to make your art and delete it 30 days after delivery. It is not used to train AI.",
    legal: "Legal notice / Terms / Privacy",
    t_h: "Thank you for your order",
    t_1: "One last step: email us your photo, with the order code below in the subject.",
    t_to: "To:", t_subj: "Subject:", t_btn: "Write the email",
    t_2: "We send your download link 2-3 days after the photo arrives.",
    t_3: "Can't find our email? Please check your spam folder.",
    back: "← Home",
    price: "US$24",
  },
};
const C = window.POP_CONFIG || {};
let lang = "ja";
try { lang = localStorage.getItem("lang") || ((navigator.language || "").startsWith("ja") ? "ja" : "en"); } catch (e) {}

function apply() {
  const t = T[lang] || T.en;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t[el.dataset.t] || ""; });
  document.querySelectorAll("[data-setlang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.setlang === lang)));
  const price = document.getElementById("price");
  if (price) price.textContent = t.price;
  const pay = document.getElementById("pay");
  if (pay) {
    const link = lang === "ja" ? C.payLinkJPY : C.payLinkUSD;
    const open = C.launched && link;
    pay.href = open ? link : "#";
    pay.setAttribute("aria-disabled", String(!open));
    document.getElementById("soon").hidden = !!open;
  }
  const mail = document.getElementById("mail");
  if (mail) {
    const sid = new URLSearchParams(location.search).get("session_id") || "";
    const code = sid ? "PP-" + sid.slice(-8).toUpperCase() : "PP-";
    mail.textContent = C.orderEmail || "";
    document.getElementById("code").textContent = code;
    document.getElementById("mailbtn").href = "mailto:" + (C.orderEmail || "") + "?subject=" + encodeURIComponent("Pop Portrait " + code);
  }
}
document.querySelectorAll("[data-setlang]").forEach(b => b.addEventListener("click", () => {
  lang = b.dataset.setlang;
  try { localStorage.setItem("lang", lang); } catch (e) {}
  apply();
}));
apply();

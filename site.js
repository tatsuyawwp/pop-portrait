// i18n + order buttons for the static shop page. No tracking, no cookies.
const T = {
  ja: {
    h1: "大切な人も、うちの子も。\n飾れるアートに",
    lead: "大切な家族や愛するペット、お世話になった恩師や友人などの写真を承ります。写真を1枚送って、絵柄を選ぶだけ。ポップ・浮世絵風・水彩風のアートにして、印刷できる高解像度のデータを2〜3日でお届けします。",
    cta: "注文する",
    hero_cap: "運営者の自画像（浮世絵風）。写真1枚から作って、家の壁に飾っています。",
    uses_h: "こんな写真を承ります",
    u1_h: "大切な家族",
    u1: "亡くなった家族を偲ぶ1枚に。お気に入りの写真を、その人らしいアートに。",
    u4_h: "恩師や友人",
    u4: "お世話になった人を、いつでも思い出せる場所に。",
    u2_h: "自分で選ぶ生前遺影",
    u2: "元気なうちに、自分らしい1枚を選んでおく。",
    u3_h: "愛するペット",
    u3: "亡くなった子の供養にも、元気な子の記念にも。",
    story_h: "遺影が、昔から少し怖かった",
    story1: "日本の家には、亡くなった人の顔写真を飾る文化があります。黒い額縁に入った、あの写真です。私は昔から、それが少し怖くて苦手でした。",
    story2: "今はおしゃれな家も増えて、そういう部屋に黒い額縁の遺影を飾る人はあまりいません。大切な人なのに、飾る場所がない。それがずっと引っかかっていました。",
    story3: "飼っていたトカゲが亡くなったとき、外を眺めるのが好きだった姿を自分で描いて、アクリル板に印刷しました。ポップな絵にしたら怖さはまったくなく、今も棚の上で外を見ています。",
    story4: "家の壁には、自分の顔を浮世絵風にしたアートも飾っています。おかしな顔をしていて、見るたびに笑ってしまう1枚です。",
    story5: "写真のままでは飾れなくても、アートにすれば飾れる。毎日目に入る場所で、その人やその子を思い出せる。そう思って、このサービスを始めました。",
    sign: "SNAPE & Co.　渡邉達也",
    story_cap: "亡くなったトカゲの絵（運営者の手描き）。このサービスのアートは、手描きではなくAIで作ります。",
    styles_h: "絵柄は3つ",
    s_pop: "ポップ", s_ukiyoe: "浮世絵風", s_watercolor: "水彩風",
    before: "← この写真1枚から、上の3枚を作りました（見本はフリー素材の猫の写真です）。",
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
    photo0: "その人・その子らしい表情の写真（笑った顔、おどけた顔も歓迎です）",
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
    h1: "The people and pets you love,\nas art for your wall",
    lead: "Your family, a pet you love, a teacher or friend who meant a lot: we make art from their photo. Send one photo and pick a style: pop art, ukiyo-e or watercolor. You get a high-resolution file, ready to print, in 2-3 days.",
    cta: "Order",
    hero_cap: "The founder's own portrait, ukiyo-e style, made from one photo. It hangs on the wall at home.",
    uses_h: "Whose photo?",
    u1_h: "Family",
    u1: "Remember someone you miss with a favourite photo, as art that feels like them.",
    u4_h: "A teacher or friend",
    u4: "Keep someone who mattered where you'll see them.",
    u2_h: "Your own portrait, chosen now",
    u2: "Pick the picture you'd like to be remembered by, while you're here to choose.",
    u3_h: "A pet you love",
    u3: "For the ones who are gone and the ones still with you.",
    story_h: "Memorial photos always scared me a little",
    story1: "In Japan, many homes keep a photo of someone who has died: their face, in a black frame. I've always found those photos a little scary.",
    story2: "Homes have changed. In a bright, modern room, few people hang a black-framed memorial photo. Someone you love, and nowhere to put them. That stayed with me.",
    story3: "When my bearded dragon died, I drew it the way it loved to sit, looking outside, and had it printed on acrylic. As pop art there was nothing scary about it. It still sits on the shelf, looking out.",
    story4: "On my wall there's also my own face, done ukiyo-e style. It's a silly face, and it makes me laugh every time I see it.",
    story5: "A photo you can't bring yourself to hang can become art you want to see every day. That's why I started this.",
    sign: "Tatsuya Watanabe, SNAPE & Co.",
    story_cap: "My bearded dragon, hand-drawn by me. Our service makes the art with AI, not by hand.",
    styles_h: "Three styles",
    s_pop: "Pop art", s_ukiyoe: "Ukiyo-e style", s_watercolor: "Watercolor",
    before: "← All three samples above were made from this one photo (a free stock photo of a cat).",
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
    photo0: "A face that looks like them: smiling or silly is welcome",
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
  document.querySelectorAll("#price, [data-price]").forEach(el => { el.textContent = t.price; });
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

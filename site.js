// i18n + order buttons for the static shop page. No tracking, no cookies.
const T = {
  ja: {
    h1: "遺影を、\nアートに。",
    lead: "人のいない仏間ではなく、家族が集まるリビングに、堂々と飾れる1枚を。亡くなった家族やペット、お世話になった恩師や友人、そして終活で選ぶ自分の1枚。写真1枚から、ポップ・浮世絵風・水彩風のアートを作ります。",
    cta: "注文する",
    f1: "写真1枚から作れます",
    f2: "写真が届いてから2〜3日でメール納品",
    f3: "2048×2048ピクセルの画像データ",
    f4: "1回作り直し。それでもだめなら全額返金",
    display_h: "データで届くから、飾り方は自由",
    display: "お届けするのは、2048×2048ピクセルの正方形の画像データです。アクリル板、キャンバス、写真用紙など、お近くの印刷店やネットの印刷サービスでお好きな形にできます。20cm角くらいまでなら、近くで見てもくっきり印刷できます。スマホの待ち受けやSNSのアイコンにも使えます。",
    faq_h: "よくある質問",
    q1: "本人やうちの子に似ますか？",
    a1: "写真をもとに描くので、顔立ちや毛の模様は写真に近い仕上がりになります。ただ、絵にするために形を省いたり強調したりします。また、AIで描くため、細かい模様が写真と完全には一致しないことがあります。",
    q2: "仕上がりが気に入らなかったら？",
    a2: "絵柄を変える、色や雰囲気を変えるなど、1回作り直します。それでもご満足いただけなければ、納品から7日以内のご連絡で全額返金します。写真をお送りいただく前なら、キャンセルで全額返金します。",
    q3: "亡くなった人の写真でも大丈夫ですか？",
    a3: "大丈夫です。顔がはっきり写っている写真をお選びください。ご存命の方の写真は、ご本人の同意を得てからお送りください。",
    q4: "1枚に何人まで入れられますか？",
    a4: "1枚につき、1人または1匹です。複数の人やペットを1枚に入れたい場合は、ご注文の前にご相談ください。",
    q5: "届いたアートはどう使えますか？",
    a5: "印刷して飾る、贈る、SNSに載せるなど、個人的な用途に自由にお使いいただけます。転売や商品化はご遠慮ください。",
    q6: "手描きですか？",
    a6: "いいえ。写真をもとにAIで描き、顔や形の崩れがないかを人が確認してからお渡しします。",
    q7: "印刷して届けてもらえますか？",
    a7: "はい。アクリル板（30cm角）に印刷して、ご自宅へお届けできます。下の「印刷してお届けします」をご覧ください。写真用紙に印刷して額に入れた小さいサイズや、小さいアクリル板など、ほかの形もご相談ください。",
    story7: "写真のままでは飾りにくくても、アートにすれば堂々と飾れる。残す1枚を、自分で選んでおくこともできる。そう思って、このサービスを始めました。",
    story6: "このサービスを思いついたきっかけは、自分の顔を浮世絵風にしたこのアートです。たまたま家にあった黒い額縁に入れてみたら、遺影みたいだなと思いました。でも飾ってみると、少しも怖くない。こんな遺影があってもいいんじゃないか。昔から気になっていた遺影の怖さを、変えられるかもしれないと思いました。",
    q8: "お葬式で使えますか？",
    a8: "データでお渡しするので、葬儀社や印刷店に渡して印刷してもらえます。葬儀でどう飾るかは、ご家族と葬儀社でご相談ください。",
    q9: "背景は選べますか？",
    a9: "はい。好きな景色、花、思い出の場所、好きな色など、写真と一緒にお知らせください。特になければ、絵柄に合わせてお任せで描きます。",
    hero_cap: "運営者の自画像（浮世絵風）。この1枚が、このサービスを始めるきっかけになりました。",
    uses_h: "こんな遺影を作ります",
    u1_h: "亡くなった家族",
    u1: "家族が集まる場所で、毎日顔を見られる1枚に。笑っている写真からも作れます。",
    u4_h: "恩師や友人",
    u4: "お世話になったあの人を、いつも目に入る場所に。",
    u2_h: "終活の生前遺影",
    u2: "元気なうちに、残したい自分の1枚を自分で選んでおく。終活のひとつとして。",
    u3_h: "ペットの遺影",
    u3: "亡くなった子を、いつもそばに感じられる1枚に。元気な今の記念にも。",
    story_h: "遺影が、昔から少し怖かった",
    story1: "昔ながらの家には仏間があって、亡くなった人の顔写真がいくつも並んでいます。人のいない部屋で、こちらを見ている写真。私は昔から、それが少し怖くて苦手でした。",
    story2: "でも、家族なんだから。今の住まいには、そもそも仏間がない家も多くあります。それなら、人が集まるリビングに堂々と飾って、毎日顔を見られる方がいい。リビングに似合う遺影があっていいと思うんです。",
    story3: "私はときどき絵を描きます。父と母の顔も、ポップな絵にして贈りました。遺影のつもりはなく、ただのアートとして。",
    story4: "父が亡くなったとき、母はその絵を葬儀に飾りました。来てくださった方々は「似てるねぇ」と笑って、ほっこりした空気になりました。母は自分の絵を見て「これを遺影にしてほしい」と言っています。",
    story5: "飼っていたトカゲが亡くなったときも、外を眺めるのが好きだった姿を描いて、アクリル板に印刷しました。今も棚の上で、外を見ています。",
    sign: "SNAPE & Co.　渡邉達也",
    story_cap: "亡くなったペットの絵。外を眺めるのが好きでした。",
    styles_h: "同じ写真から、3つの絵柄",
    pf_h: "写真から、こんな1枚に",
    pf_lead: "左下の小さな写真が元の写真です。笑った顔も、すました顔も、その人・その子らしさを残してアートにします。",
    pf_note: "見本の人物はAIで作った架空の人物です。動物の写真はパブリックドメインの素材を使っています。",
    pf01: "70代の女性・水彩風",
    pf02: "80代の男性（ハンチング帽）・浮世絵風",
    pf03: "60代の男性（おどけ顔）・ポップ",
    pf04: "50代の女性・ポップ",
    pf05: "70代の男性（メガネ）・浮世絵風",
    pf06: "60代後半の女性（海外）・水彩風",
    pf07: "柴犬・浮世絵風",
    pf08: "三毛猫（オッドアイ）・ポップ",
    pf09: "チワワ・水彩風",
    pf10: "セキセイインコ・浮世絵風",
    s_pop: "ポップ", s_ukiyoe: "浮世絵風", s_watercolor: "水彩風",
    before: "← この写真1枚から、上の3枚を作りました（見本はフリー素材の猫の写真です）。",
    how_h: "流れ",
    how1: "下のボタンから絵柄を選んでお支払いください。",
    how2: "お支払いの後に表示される宛先へ、写真をメールで送ってください。背景のご希望（好きな景色・花・色など）があれば一緒にお知らせください。なければお任せで描きます。",
    how3: "写真をもとにアートを作り、顔や形の崩れ、画像の乱れがないかを人が確認します。",
    how4: "2〜3日でダウンロード用のリンクをメールでお届けします。",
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
    price: "¥3,300（税込）",
    price_note: "オープン記念価格（日本のお客様、先着100組）。101組目からは¥5,500（税込）です。",
    pr_h: "印刷してお届けします（アクリル板）",
    pr_lead: "絵をアクリル板に印刷して、そのまま飾れる形でご自宅へお届けします。送料と、絵の画像データも含みます。",
    pr_1: "アクリル板 30cm角・厚さ5mm：オープン記念価格 ¥11,800（税込）（101組目から ¥14,800）",
    pr_note: "オープン記念価格は、画像データのご注文とあわせて、日本のお客様の先着100組です。",
    pr_small: "大きいものはいらない、という方へ。写真用紙に印刷して額に入れた、写真立てくらいの小さいサイズも作れます。小さいアクリル板もできます。サイズとお値段は、ご注文の前にご相談ください。",
    pr_proof_h: "印刷の前にご確認いただきます",
    pr_proof: "印刷の前に、完成した絵をメールでお送りします。ご承認いただくまでは、画像データと同じく、1回の作り直しと全額返金のお約束が使えます。ご承認の後に印刷します。それ以降は、お好みや、画面と実物の色の違いを理由とした作り直し・返金はできません。",
    pr_damage: "届いた商品に破損・印刷の不良・ご注文との違いがあった場合は、お届けから7日以内に写真を添えてご連絡ください。無料で作り直してお送りします。",
    pr_time: "ご承認から、通常1週間以内にお届けします。",
    pr_soon: "印刷のご注文は、まもなく受付を始めます。",
    pr_btn_jp: "アクリル板を注文する（¥11,800）",
  },
  en: {
    h1: "Memorial portraits,\nas art",
    lead: "Not a solemn photo in a room no one uses, but a portrait your family can proudly hang in the living room. For family or a pet who has passed, a teacher or friend who mattered, or a portrait you choose for yourself while you can. From one photo, we make a pop art, ukiyo-e or watercolor portrait.",
    cta: "Order",
    f1: "One photo is enough",
    f2: "Emailed 2-3 days after your photo arrives",
    f3: "A 2048 x 2048 px image file",
    f4: "One free redo, then a full refund",
    display_h: "It arrives as a file, so you choose how to hang it",
    display: "You get a square 2048 x 2048 px image. Have it printed on acrylic, canvas or photo paper at any print shop or online service. It prints sharp up to about 20 cm (8 in) square. It also works as a phone wallpaper or profile picture.",
    faq_h: "Questions",
    q1: "Will it look like them?",
    a1: "We draw from your photo, so faces and markings stay close to it. Some shapes are simplified or exaggerated to make it art, and because it is made with AI, fine details may not match exactly.",
    q2: "What if I don't like it?",
    a2: "We redo it once: a different style, colours or mood. Still not happy? Tell us within 7 days of delivery for a full refund. Cancel before sending your photo for a full refund.",
    q3: "Can I send a photo of someone who has died?",
    a3: "Yes. Choose a photo where the face is clear. For a living person, please ask for their consent first.",
    q4: "How many people or pets can be in one piece?",
    a4: "One person or one pet per piece. Want several in one piece? Please ask us before ordering.",
    q5: "How can I use the art?",
    a5: "Freely for personal use: print it, give it, post it online. Please don't resell it or put it on products.",
    q6: "Is it hand-drawn?",
    a6: "No. It is drawn from your photo with AI, and a person checks it before delivery.",
    q7: "Can you print it and ship it?",
    a7: "In the US, yes: see \"Printed and shipped to you\" below. Outside the US, please ask us first. We can't promise shipping to every country yet.",
    story7: "A photo that's hard to hang can become art you're proud to show. And you can choose the one you'll leave behind. That's why I started this.",
    story6: "The idea came from this piece: my own face, done ukiyo-e style. I put it in a black frame I happened to have, and it looked like a memorial photo. But once it was on the wall, it wasn't scary at all. Why not a memorial portrait like this? Memorial photos had always unsettled me, and I thought this could change that.",
    q8: "Can it be used at a funeral?",
    a8: "You get the file, so a funeral home or print shop can print it. How to display it at the service is up to your family and the funeral home.",
    q9: "Can I choose the background?",
    a9: "Yes. Tell us a place, flowers, a favourite colour or somewhere that meant something, along with your photo. Otherwise we'll pick one that suits the style.",
    hero_cap: "The founder's own portrait, ukiyo-e style. This piece is how the service began.",
    uses_h: "Portraits we make",
    u1_h: "Family who have passed",
    u1: "Somewhere the family gathers, so you see their face every day. A smiling photo works well.",
    u4_h: "A teacher or friend",
    u4: "Keep someone who mattered where you'll see them.",
    u2_h: "Your own, chosen now",
    u2: "Choose the picture you'd like to be remembered by, while you're here to choose. Part of planning ahead.",
    u3_h: "A pet who has passed",
    u3: "Keep them close every day. Or celebrate one who's still here.",
    story_h: "Memorial photos always scared me a little",
    story1: "Traditional Japanese homes have a Buddhist altar room, with photos of the dead lined up on the wall. A quiet room no one uses, with faces looking down. I've always found it a little scary.",
    story2: "But they're family. Many homes today don't even have an altar room. So why not hang them in the living room where people gather, and see their faces every day? A living room deserves a memorial portrait that fits it.",
    story3: "I draw from time to time. I gave my father and mother pop-style portraits of themselves, not as memorial portraits, just as art.",
    story4: "When my father died, my mother put his portrait up at the funeral. People smiled and said how much it looked like him, and it warmed the room. She has told me she wants hers to be her memorial portrait.",
    story5: "When my bearded dragon died, I drew it the way it loved to sit, looking outside, and had it printed on acrylic. It still sits on the shelf, looking out.",
    sign: "Tatsuya Watanabe, SNAPE & Co.",
    story_cap: "A portrait of my late pet, who loved looking outside.",
    styles_h: "One photo, three styles",
    pf_h: "From a photo to a portrait like these",
    pf_lead: "The small photo in the corner is the original. Smiling or serious, we keep what makes them who they are.",
    pf_note: "The people in these samples are fictional, made with AI. The animal photos are public-domain images.",
    pf01: "Woman in her 70s, watercolor style",
    pf02: "Man in his 80s with a flat cap, ukiyo-e style",
    pf03: "Man in his 60s pulling a funny face, pop style",
    pf04: "Woman in her 50s, pop style",
    pf05: "Man in his 70s with glasses, ukiyo-e style",
    pf06: "Woman in her late 60s, watercolor style",
    pf07: "Shiba Inu, ukiyo-e style",
    pf08: "Calico cat with odd eyes, pop style",
    pf09: "Chihuahua, watercolor style",
    pf10: "Budgerigar, ukiyo-e style",
    s_pop: "Pop art", s_ukiyoe: "Ukiyo-e style", s_watercolor: "Watercolor",
    before: "← All three samples above were made from this one photo (a free stock photo of a cat).",
    how_h: "How it works",
    how1: "Pick a style and pay with the button below.",
    how2: "Email us your photo at the address shown after payment. If you'd like a particular background (a place, flowers, a colour), tell us; otherwise we'll choose one.",
    how3: "We make the art from your photo, and a person checks it for distorted faces or shapes and image glitches.",
    how4: "You get a download link by email in 2-3 days.",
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
    price_note: "Launch price for our first 100 overseas orders. US$39 from order 101.",
    pr_h: "Printed and shipped to you (US only)",
    pr_lead: "We can print your portrait and ship it to a US address, ready to hang. US shipping is included, and you get the image file too. It's printed and shipped from within the US, so there are no import duties.",
    pr_1: "Acrylic panel, 12 x 12 in (30 cm), with a hidden floating mount: US$119 launch price (US$149 from order 101)",
    pr_2: "Framed art print, 12 x 12 in (30 cm), black frame, fine art paper: US$95 launch price (US$119 from order 101)",
    pr_note: "Launch prices count toward the same first 100 overseas orders as the image file.",
    pr_proof_h: "Approve before we print",
    pr_proof: "Before printing, we email you the finished portrait. Until you approve it, the usual promise applies: one free redo, then a full refund. Once you approve it, we print it. After that we can't redo or refund it because of taste, or because colours on paper look a little different from your screen.",
    pr_damage: "If it arrives damaged, misprinted or not what you ordered, email us photos within 7 days of delivery and we'll reprint and ship it again for free.",
    pr_time: "Usually delivered 1-2 weeks after you approve the portrait.",
    pr_soon: "Print orders open soon.",
    pr_btn_acrylic: "Order the acrylic panel (US$119)",
    pr_btn_frame: "Order the framed print (US$95)",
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
  document.querySelectorAll("img[data-src-en]").forEach(im => {
    if (!im.dataset.srcJa) im.dataset.srcJa = im.getAttribute("src");
    const src = lang === "en" ? im.dataset.srcEn : im.dataset.srcJa;
    if (im.getAttribute("src") !== src) im.setAttribute("src", src);
  });
  document.querySelectorAll("[data-only]").forEach(el => { el.hidden = el.dataset.only !== lang; });
  document.querySelectorAll("#price, [data-price]").forEach(el => { el.textContent = t.price; });
  const pay = document.getElementById("pay");
  if (pay) {
    const link = lang === "ja" ? C.payLinkJPY : C.payLinkUSD;
    const open = C.launched && link;
    pay.href = open ? link : "#";
    pay.setAttribute("aria-disabled", String(!open));
    document.getElementById("soon").hidden = !!open;
  }
  [["pay-print-jp", C.payLinkPrintJPY], ["pay-print-acrylic", C.payLinkPrintAcrylic], ["pay-print-frame", C.payLinkPrintFrame]].forEach(([id, url]) => {
    const el = document.getElementById(id);
    if (!el) return;
    const on = !!(C.launched && url);
    el.href = on ? url : "#";
    el.setAttribute("aria-disabled", String(!on));
  });
  const prSoon = document.getElementById("pr-soon");
  if (prSoon) prSoon.hidden = !!C.launched;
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

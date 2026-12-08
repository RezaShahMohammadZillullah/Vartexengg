# Vartex SEO Progress Report  (শেষ আপডেট: 2026-12-03, দ্বিতীয় দফা)

## নিয়ম (সব কাজে মানতে হবে)
- বিদ্যমান UI/ডিজাইন/ফাংশনালিটি অপরিবর্তিত থাকবে
- সব সাবডোমেইন অক্ষত থাকবে
- শুধু SEO-সংক্রান্ত কাজ

## সাইটের তথ্য (ফেচ করে পাওয়া)
- ক্যানোনিক্যাল: https://www.vartexengg.com/  (ফাইল: index.html, about.html, services.html, solar-energy-consultancy.html, approach.html, team.html, projects.html, apps.html, blog.html, contact.html)
- নেভ মেনু: Home, About, Services, Solar, Approach, Team, Projects, Apps, Blog, Contact
- ফুটার: Explore + Contact (ঠিকানা: Mirpur, Dhaka-1216; ফোন +880 1932 780370)

## কাজের তালিকা
| # | কাজ | অবস্থা |
|---|-----|--------|
| 1 | .htaccess রিডাইরেক্ট কোড তৈরি (htaccess-seo-redirects.txt) | ✅ তৈরি, সার্ভারে বসানো বাকি |
| 2 | সার্ভারে বসিয়ে টেস্ট (http/non-www/Blog) | ⏳ ইউজার |
| 3 | প্রতিটি পেজে canonical → https://www... যাচাই | ⏳ সাইটের HTML ফাইল দরকার |
| 4 | ইন্টারনাল লিংক একই ফরম্যাটে (/blog/ ছোট হাতের) | ⏳ HTML ফাইল দরকার |
| 5 | সার্ভিস পেজ: medical-gas-system-design.html | ⏳ টেমপ্লেট দরকার |
| 6 | সার্ভিস পেজ: modular-operation-theatre.html | ⏳ |
| 7 | সার্ভিস পেজ: cssd-design-consultancy.html | ⏳ |
| 8 | সার্ভিস পেজ: hospital-hvac-design.html | ⏳ |
| 9 | sitemap.xml-এ নতুন পেজ + services.html থেকে লিংক | ⏳ |
| 10 | Schema (ProfessionalService, FAQPage) | ⏳ |

## টেস্ট চেকলিস্ট (#2)
- http://vartexengg.com/ → https://www.vartexengg.com/ (301)
- https://vartexengg.com/projects.html → https://www.vartexengg.com/projects.html
- https://www.vartexengg.com/Blog/modular-ot-vs-conventional.html → /blog/... (301)
- কোনো সাবডোমেইন (যেমন app.vartexengg.com) আগের মতোই চলছে
- redirect loop নেই; সাইটের সব পেজ ও ফর্ম কাজ করছে


## আপডেট (ফাইল ও সার্ভার পর্যালোচনার পর)
- public_html-এ কোনো .htaccess নেই -> নতুন ফাইল বানাতে হবে: htaccess-FINAL-public_html.txt (সাবডোমেইন ফোল্ডার public_html-এর বাইরে, প্রভাবিত হবে না)
- ব্লগ ফোল্ডার আসলে ছোট হাতের `blog`; `Projects` ফোল্ডার বড় হাতের আছে (পরে যাচাই)
- সমস্যা: solar-energy-consultancy.html-এ লিংক `Blog/...` (বড় হাতের) -> `blog/...` করতে হবে (সোলার পেজ সংশোধন বাকি)
- styles.css, services.html, solar-energy-consultancy.html (টেমপ্লেট), sitemap.xml পাওয়া গেছে
- ঝুঁকি: public_html-এ অনেক পুরোনো .zip পড়ে আছে (পাবলিকলি ডাউনলোডযোগ্য) -> ডাউনলোড করে সরাতে হবে
- ধাপ 1 অবস্থা: কোড চূড়ান্ত, ইউজার সার্ভারে বসাবে
- পরের ধাপ: সার্ভিস পেজ 4টি (solar পেজের হুবহু কাঠামো ও styles.css ব্যবহার করে)

## আপডেট: ঠিকানা সংশোধন (House-262, 1st Floor -> House-263)
- ✅ ফাইল তৈরি (address-fixed/): about, approach, apps, blog, index, projects, services, solar-energy-consultancy, team (শুধু ঠিকানার লেখা বদলেছে; contact.html আগেই ঠিক ছিল)
- ⏳ ইউজার: public_html-এ আপলোড (আগে পুরোনো কপির ব্যাকআপ)
- ⏳ বাকি: blog/ ও Projects/ ফোল্ডারের ভেতরের পেজ, web-app/test ফোল্ডার, Google Business Profile ও সোশ্যাল প্রোফাইলের ঠিকানা
- নোট: প্রদত্ত index.html-এর SVG-র x="262" বদলানো হয়নি (ঠিকানা নয়)
- পরবর্তী কাজ: ৪টি সার্ভিস পেজ (ঠিকানা House-263, West Shewrapara, Mannan Shoroni, Mirpur, Dhaka-1216)

## আপডেট: সার্ভিস পেজ তৈরি (service-pages/)
- ✅ medical-gas-system-design.html, modular-operation-theatre.html, cssd-design-consultancy.html, hospital-hvac-design.html
  (solar পেজের হুবহু হেডার/ফুটার/CSS ক্লাস; ঠিকানা House-263; canonical, OG, JSON-LD: Service + FAQPage + BreadcrumbList; লেখা ~550-650 শব্দ)
- ✅ sitemap-additions.xml (sitemap.xml-এর </urlset>-এর আগে বসাতে হবে)
- ✅ services-links-snippet.html (ঐচ্ছিক, services.html থেকে নতুন পেজে লিংক)
- ⏳ ইউজার: নতুন ৪টি ফাইল public_html-এ আপলোড (বিদ্যমান ফাইল ওভাররাইট হয় না)
- ⏳ sitemap.xml আপডেট (আগে ব্যাকআপ), Search Console-এ sitemap জমা ও Request Indexing
- ⏳ বাকি: solar পেজের Blog/ লিংক -> blog/ ছোট হাতের, blog/ ও Projects/ ফোল্ডারের ঠিকানা, ছবি যোগ (ঐচ্ছিক)

## আপডেট: ৩টি নতুন সার্ভিস পেজ + services.html পুনর্বিন্যাস
- ✅ নতুন পেজ: medical-equipment-planning.html, nurse-call-system.html, pneumatic-tube-system.html (service-pages/)
- ✅ services-update/services.html: CSSD, Medical Gas, Modular OT, Medical Equipment Planning, Nurse Call, Pneumatic Tube কার্ড ওপরের তালিকা থেকে সরিয়ে নতুন "Specialist healthcare engineering services" সেকশনে (প্রতিটিতে নিজস্ব পেজের লিংক) + Hospital HVAC কার্ড
  - সেক্টর ফিল্টার অক্ষত; স্পেশাল সেকশন শুধু healthcare ভিউতে দেখায় (স্ক্রিপ্টে ১ লাইন যোগ)
  - healthcare ভিউর কার্ড সংখ্যা এখনও ১৫ (Hospital HVAC কার্ড গণনার বাইরে)
- ❌ services-links-snippet.html বাতিল (ডাবল হয়ে যেত), ব্যবহার করবেন না
- ⏳ ইউজার: ৭টি নতুন পেজ + services.html আপলোড, sitemap.xml আপডেট (sitemap-additions.xml-এ এখন ৪টি; নতুন ৩টি যোগ বাকি)

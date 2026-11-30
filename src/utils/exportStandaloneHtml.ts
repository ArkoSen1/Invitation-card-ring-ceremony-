import { InviteData } from '../types/invite';

/**
 * Generates a single-file standalone interactive HTML invitation file (index.html)
 * ready to drag-and-drop onto Netlify Drop (matching Part 3 of the PDF guide).
 */
export function downloadStandaloneInviteHtml(data: InviteData) {
  const safeJson = JSON.stringify(data).replace(/</g, '\\u003c');

  const htmlContent = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${data.groomName} & ${data.brideName} · Ring Ceremony Invitation</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Montserrat:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400;1,600&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body {
      font-family: 'Montserrat', 'Hind Siliguri', sans-serif;
      background: #fdf6f0;
      color: #2c1810;
      margin: 0;
      overflow-x: hidden;
    }
    .font-serif-display { font-family: 'Playfair Display', 'Hind Siliguri', serif; }
    .font-bengali { font-family: 'Hind Siliguri', sans-serif; }
    .wine-velvet-bg {
      background: radial-gradient(circle at 35% 25%, #8a283c 0%, #6e1f2f 55%, #46101b 100%);
    }
    .parchment-bg {
      background: linear-gradient(180deg, #fdf8f4 0%, #f8e9e4 35%, #fdf6f0 70%, #f6e3dd 100%);
    }
  </style>
</head>
<body class="parchment-bg min-h-screen flex flex-col items-center">
  <div id="invite-app" class="w-full max-w-[430px] mx-auto pb-20"></div>
  <script>
    const DATA = ${safeJson};
    const root = document.getElementById('invite-app');
    root.innerHTML = \`
      <div class="px-5 py-10 text-center space-y-10">
        <div class="rounded-t-[180px] rounded-b-3xl border-2 border-[#d4af37] bg-[#fdf6f0] p-8 shadow-lg">
          <p class="font-bengali text-sm font-semibold text-[#6e1f2f]">\${DATA.inviteHeadingBengali}</p>
          <p class="text-[10px] tracking-[0.22em] uppercase text-[#7a4b3a] mt-1">\${DATA.inviteHeadingEnglish}</p>
          <h1 class="font-serif-display text-4xl text-[#6e1f2f] font-bold mt-5">\${DATA.groomName}</h1>
          <p class="text-xs text-[#5c3327] mt-1">Son of \${DATA.groomFather} & \${DATA.groomMother}</p>
          <div class="font-serif-display italic text-2xl text-[#b8860b] my-3">&amp;</div>
          <h1 class="font-serif-display text-4xl text-[#6e1f2f] font-bold">\${DATA.brideName}</h1>
          <p class="text-xs text-[#5c3327] mt-1">Daughter of \${DATA.brideFather} & \${DATA.brideMother}</p>
          <p class="font-bengali text-xs text-[#6e1f2f] mt-5">\${DATA.inviteLineBengali}</p>
          <p class="font-serif-display italic text-xs text-[#5c3327] mt-1">\${DATA.inviteLineEnglish}</p>
        </div>

        <div class="rounded-3xl border-2 border-[#d4af37] bg-[#fdf8f2] p-7 shadow-md">
          <p class="text-[10px] tracking-[0.24em] uppercase text-[#8c584c] font-semibold">\${DATA.eventDayOfWeek}</p>
          <div class="font-serif-display text-5xl font-bold text-[#6e1f2f] mt-2">\${DATA.eventDayNumber}</div>
          <div class="font-serif-display italic text-xl text-[#6e1f2f] mt-1">\${DATA.eventMonthYear}</div>
          <p class="text-xs text-[#5c3327] mt-3">\${DATA.muhuratTimeLine}</p>
          <p class="text-xs font-semibold text-[#6e1f2f] mt-1">\${DATA.venueName}</p>
        </div>

        <div class="rounded-3xl wine-velvet-bg border border-[#d4af37] p-8 text-[#f3e5ab] shadow-xl">
          <p class="text-[10px] tracking-[0.25em] uppercase">WE INVITE YOU ON OUR</p>
          <h2 class="font-serif-display text-3xl font-semibold mt-2">\${DATA.highlightTitleEnglish}</h2>
          <p class="font-bengali text-sm text-[#d4af37] mt-1">\${DATA.highlightTitleBengali}</p>
          <p class="text-xs text-white/90 mt-4">\${DATA.highlightSubtitle}</p>
        </div>

        <div class="rounded-3xl border border-[#d4af37] bg-white p-6 shadow-md">
          <h3 class="font-serif-display text-2xl text-[#6e1f2f] font-semibold">\${DATA.venueName}</h3>
          <p class="text-xs text-[#5c3327] mt-1">\${DATA.venueAddress}</p>
          <a href="\${DATA.googleMapsUrl}" target="_blank" rel="noopener noreferrer" class="mt-4 inline-block px-6 py-2.5 rounded-full bg-[#6e1f2f] text-white text-xs font-semibold uppercase tracking-wider">Get Directions</a>
        </div>

        <div class="pt-4">
          <p class="font-serif-display italic text-xl text-[#6e1f2f]">We can't wait to celebrate with you</p>
          <p class="text-xs text-[#7a4b3a] mt-1">\${DATA.closingFamilyLine}</p>
        </div>
      </div>
    \`;
  </script>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'index.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// The trending list. Change this file to refresh the songs; nothing else needs to change.
// fits: dogs | places. until: hide after this date. bpm: measured from the Apple preview (null = the app measures it).
// ig: number in the Instagram audio link. apple: Apple Music track id. Every song needs one, so every song can be heard.
// preview, store: optional shortcuts. Without them the app looks them up from the apple id.
window.SONGS = {
  updated: "2026-12-27",
  list: [
    {title:"SHINE YOUR LIGHT", artist:"JVKE & Forrest Frank", fits:["dogs"], mood:"Uplifting", reels:"185K", seen:"December 2026", bpm:77, ig:"826298710270286", apple:1858333406,
     preview:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/25/a4/5d/25a45da0-e667-e290-9d28-6d1858aecf19/mzaf_6450581710528305621.plus.aac.p.m4a", store:"https://music.apple.com/us/album/shine-your-light/1858332952?i=1858333406"},
    {title:"Human Nature", artist:"Michael Jackson", fits:["places"], mood:"Dreamy, warm", reels:"234K", seen:"December 2026", rising:true, bpm:93, ig:"1066931830157201", apple:273048790,
     preview:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5b/f8/a1/5bf8a1ce-68a9-896b-b9de-abbba22bc65a/mzaf_2514540964270694755.plus.aac.p.m4a", store:"https://music.apple.com/us/album/human-nature/273048762?i=273048790"},
    {title:"Snowman (Slowed Down)", artist:"Sia", fits:["places"], mood:"Tender, wintry", reels:"62K", seen:"December 2026", rising:true, until:"2027-02-10", bpm:70.5, ig:"175978974691037", apple:1591208001,
     preview:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c7/54/05/c754054c-ad67-4d42-4893-67a26392eb01/mzaf_18321546864583326531.plus.aac.p.m4a", store:"https://music.apple.com/us/album/snowman-slowed-down-snowed-in-remix/1591207831?i=1591208001"},
    {title:"Summer Love", artist:"Justin Timberlake", fits:["dogs"], mood:"Smooth, playful", reels:"74K", seen:"December 2026", rising:true, bpm:96, ig:"1059529844238859", apple:187666991,
     preview:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a4/40/13/a4401346-5bbc-cc8f-04e7-e099a7ed57a7/mzaf_10532290561161905461.plus.aac.p.m4a", store:"https://music.apple.com/us/album/summer-love/187665948?i=187666991"},
    {title:"Angel Of My Dreams", artist:"JADE", fits:["places"], mood:"Dramatic, cinematic", reels:"328K", seen:"November 2026", bpm:128.5, ig:"496336559627131", apple:1754238414,
     preview:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cd/ca/0d/cdca0d06-87cf-accc-9c92-6a5b319a3e0f/mzaf_10227241597042689372.plus.aac.p.m4a", store:"https://music.apple.com/us/album/angel-of-my-dreams/1754238138?i=1754238414"},
    {title:"Time", artist:"Pink Floyd", fits:["places"], mood:"Nostalgic", reels:"470K", seen:"November 2026", bpm:119, ig:"486665065097971", apple:1065973706,
     preview:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a2/73/36/a27336b7-07c8-207a-74fd-9926910f9903/mzaf_10065953245083721782.plus.aac.p.m4a", store:"https://music.apple.com/us/album/time/1065973699?i=1065973706"},
    {title:"Less Than a Lover", artist:"JENNIE", fits:["places"], mood:"Soft, cinematic", reels:"306K", seen:"September 2026", bpm:122.5, ig:"1041427958369976", apple:6793277028,
     preview:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e9/53/b8/e953b8de-e72a-d2f9-b416-c4c4d1281134/mzaf_14344586424514115122.plus.aac.p.m4a", store:"https://music.apple.com/us/album/less-than-a-lover/6793277024?i=6793277028"},
    {title:"Valleys", artist:"WOAH", fits:["places"], mood:"Wide, atmospheric", reels:"75K", seen:"August 2026", bpm:127.5, ig:"288417090554438", apple:1705629064,
     preview:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/df/cf/ca/dfcfca4d-9795-cca1-c885-2ab88ed731f3/mzaf_5973905165987826356.plus.aac.p.m4a", store:"https://music.apple.com/us/album/valleys/1705629061?i=1705629064"},
    {title:"The Time of My Life", artist:"Benson Boone", fits:["dogs"], mood:"Warm, big-hearted", reels:"39K", seen:"July 2026", bpm:89.5, ig:"2491346247952711", apple:6779410287,
     preview:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7f/90/54/7f9054e2-36a6-b9f9-8495-59f2497c0797/mzaf_13731922086999732978.plus.aac.p.m4a", store:"https://music.apple.com/us/album/the-time-of-my-life/6779410286?i=6779410287"},
    {title:"Young Hearts Run Free", artist:"Candi Staton", fits:["dogs"], mood:"Cheerful, bouncy", reels:"158K", seen:"June 2026", bpm:114.5, ig:"220983215198366", apple:40457861,
     preview:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ee/5a/68/ee5a6884-b00d-1a46-1b52-b3b2fa896c13/mzaf_16727447025641597390.plus.aac.p.m4a", store:"https://music.apple.com/us/album/young-hearts-run-free/40457851?i=40457861"}
  ],
  // Trending sounds and formats. These may have no preview: the app then links to the sound in Instagram.
  // idea: how to use it with photos. look (beat, drift, reveal, colour, stack, strips, wall, gallery) and line: what the app suggests with it.
  sounds: [
    {title:"Not right now, honey", artist:"Original audio", fits:["dogs","places"], idea:"Starts close up, then reveals the whole picture. Good for a goofy dog.", seen:"December 2026", look:"reveal", line:"I'm not sure this is my best side", ig:"41358634973727574"},
    {title:"Year in review", artist:"Superfriend by SOFY", fits:["dogs","places"], idea:"Your year as a scrapbook. Try one picture for each month.", seen:"December 2026", until:"2027-01-31", look:"stack", line:"My 2026 in pictures", bpm:null, ig:"935144056061159", apple:6767378713,
     preview:"https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6a/5a/29/6a5a29e8-8a67-70a2-a9ef-9ec9731a783d/mzaf_1584178754896716963.plus.aac.p.m4a", store:"https://music.apple.com/us/album/superfriend/6767378499?i=6767378713"},
    {title:"December Magic", artist:"Peaceful Reveries", fits:["places","dogs"], idea:"Soft instrumental for snowy walks and winter views.", seen:"December 2026", until:"2027-01-06", look:"drift", ig:"1459635375595985"},
    {title:"The 5 stages of...", artist:"Original audio", fits:["dogs"], idea:"Five pictures, from calm to chaos. Bath day is perfect.", seen:"November 2026", look:"beat", line:"The 5 stages of bath day", ig:"28492404660419811"},
    {title:"Hot Cocoa Swing", artist:"Peaceful Reveries", fits:["dogs"], idea:"Cosy, playful instrumental for dogs at home.", seen:"December 2026", until:"2027-01-06", look:"beat", ig:"1144022311822051"},
    {title:"golden hour (piano)", artist:"Chilled Pig", fits:["places","dogs"], idea:"Calm piano for sunsets and golden light.", seen:"May 2026", look:"drift", ig:"1321265735291678"}
  ]
};

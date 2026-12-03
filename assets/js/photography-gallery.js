const tiles = [
  { photos: ["/images/photography/ParisFilm1.jpg", "/images/photography/ParisFilm2.jpg", "/images/photography/ParisFilm3.jpg", "/images/photography/ParisFilm4.jpg"], caption: "Paris on film", categories: ["travel", "film"] },
  { photos: ["/images/photography/HawaiiFilmNov1.jpg", "/images/photography/HawaiiFilmNov2.jpg", "/images/photography/HawaiiFilmNov3.jpg", "/images/photography/HawaiiFilmNov4.jpg", "/images/photography/HawaiiFilmNov5.jpg", "/images/photography/HawaiiFilmNov6.jpg"], caption: "The second half of 2026 living in Hawai'i on film!", categories: ["film"] },
  { photos: ["/images/photography/Rodin1.jpg", "/images/photography/Rodin2.jpg", "/images/photography/Rodin3.jpg", "/images/photography/Rodin4.jpg", "/images/photography/Rodin5.jpg", "/images/photography/Rodin6.jpg", "/images/photography/Rodin7.jpg", "/images/photography/Rodin8.jpg", "/images/photography/Rodin9.jpg", "/images/photography/Rodin10.jpg"], caption: "Visiting grandma", categories: ["travel"] },
  { photos: ["/images/photography/Paris1.jpg", "/images/photography/Paris2.jpg", "/images/photography/Paris3.jpg", "/images/photography/Paris4.jpg", "/images/photography/Paris5.jpg", "/images/photography/Paris6.jpg", "/images/photography/Paris7.jpg", "/images/photography/Paris8.jpg", "/images/photography/Paris9.jpg", "/images/photography/Paris10.jpg"], caption: "November in Paris with my family celebrating the completion of my master's degree!", categories: ["travel"] },
  { photos: ["/images/photography/Thesis1.JPG", "/images/photography/Thesis2.jpg", "/images/photography/Thesis3.jpg", "/images/photography/Thesis4.jpg", "/images/photography/Thesis5.jpg"], caption: "I have officially completed my master's degree in Marine Biology from the Universidade do Algarve!! And I did it wearing pink, glitter eyeshadow, and big press-on nails in true Maya Mégret style.", categories: ["travel", "science"] },  
  { photos: ["/images/photography/Koko1.jpg", "/images/photography/Koko2.jpg", "/images/photography/Koko3.jpg"], caption: "Hiking Koko Head at sunrise!" },
  { photos: ["/images/photography/FilmVsiPhone1.JPG", "/images/photography/FilmVsiPhone2.JPG", "/images/photography/FilmVsiPhone3.JPG", "/images/photography/FilmVsiPhone4.JPG", "/images/photography/FilmVsiPhone5.JPG"], caption: "A fun series I like to call Film (Kodak on Fuji Discovery 1000) vs. iPhone", categories: ["film"] },
  { photos: ["/images/photography/August26.1.jpg", "/images/photography/August26.2.jpg", "/images/photography/August26.3.jpg", "/images/photography/August26.4.jpg"], caption: "August in O'ahu" },
  { photos: ["/images/photography/HawaiiFilmAug1.jpg", "/images/photography/HawaiiFilmAug2.jpg", "/images/photography/HawaiiFilmAug3.jpg", "/images/photography/HawaiiFilmAug4.jpg", "/images/photography/HawaiiFilmAug5.jpg", "/images/photography/HawaiiFilmAug6.jpg", "/images/photography/HawaiiFilmAug7.jpg", "/images/photography/HawaiiFilmAug8.jpg", "/images/photography/HawaiiFilmAug9.jpg"], caption: "More film shots from around O'ahu!", categories: ["film"] },
  { photos: ["/images/photography/NightOctopus1.JPG", "/images/photography/NightOctopus2.JPG", "/images/photography/NightOctopus3.JPG"], caption: "I really enjoy night dives and on this dive I spotted two ornate night octopuses! I had a spectacular time hanging out with them for a few minutes before swimming around and finding the biggest Spanish dancer nudibranch I have ever seen! It was a spectacular night with a beautiful sunset view from the boat between dives.", categories: ["wildlife", "underwater"] },
  { photos: ["/images/photography/SlugScoutingScubaSaga.png"], caption: "On July 28th, 2026, I officially submitted my master's thesis dissertation!!", categories: ["science", "wildlife", "underwater", "travel"] },
  { photos: ["/images/photography/HawaiiFilm1.jpg", "/images/photography/HawaiiFilm2.jpg", "/images/photography/HawaiiFilm3.jpg", "/images/photography/HawaiiFilm4.jpg", "/images/photography/HawaiiFilm5.jpg", "/images/photography/HawaiiFilm6.jpg", "/images/photography/HawaiiFilm7.jpg", "/images/photography/HawaiiFilm8.jpg", "/images/photography/HawaiiFilm9.jpg", "/images/photography/HawaiiFilm10.jpg"], caption: "Scenery from my first two months living in Hawai'i caught on film.", id: "hawaii-film", mapLink: "/map/#hawaii-film", categories: ["film"] },
  { photos: ["/images/photography/HawaiiFriends1.jpg", "/images/photography/HawaiiFriends2.jpg", "/images/photography/HawaiiFriends3.jpg", "/images/photography/HawaiiFriends4.jpg", "/images/photography/HawaiiFriends5.jpg", "/images/photography/HawaiiFriends6.jpg", "/images/photography/HawaiiFriends7.jpg"], caption: "My first two months on the island and my friends and I have done lots of diving, hiking, dancing, beaching, and everything in between! Here's a few film snapshots of all that, from beach days with Rylie to diving in North Shore with Callum and Josiah to long work days on the boat with Captain D to hiking to waterfalls with Maycey and Rylie (and Poko of course) to seeing Royce Fisherman play live! And getting a signed T-shirt from him! Can't wait for what the next two months and beyond have in store!", id: "hawaii-friends", mapLink: "/map/#hawaii-friends", categories: ["film"] },
  { photos: ["/images/photography/NorthShore1.JPG", "/images/photography/NorthShore2.JPG", "/images/photography/NorthShore3.JPG", "/images/photography/NorthShore4.JPG", "/images/photography/NorthShore5.JPG", "/images/photography/NorthShore6.JPG", "/images/photography/NorthShore7.JPG"], caption: "I went diving in North Shore with some coworkers and it was a great day! Our first dive was at Three Tables, where we saw so many nudibranchs! After our 67 minute dive, we surfaced and grabbed some delicious poke before heading to Haleiwa Trench for our second dive. The visibility on the second dive was very low but the vibes were great, we saw many more nudis including 3 Spanish Dancers (the largest nudi genus, they get huge!). I had a great time taking photographs and spotting my favorite critters underwater!", id: "north-shore", mapLink: "/map/#north-shore", categories: ["underwater", "wildlife", "travel"] },
  { photos: ["/images/photography/Oahu1.JPG", "/images/photography/Oahu2.JPG", "/images/photography/Oahu3.jpg", "/images/photography/Oahu4.JPG", "/images/photography/Oahu5.jpg", "/images/photography/Oahu6.jpg"], caption: "I have been falling in love with Hawai'i ever since moving here! I live with a roommate who has two cats who I adore, I am scuba diving daily, and exploring the island one shaved ice at a time!", id: "oahu", mapLink: "/map/#oahu", categories: ["travel"] },
  { photos: ["/images/photography/Divemaster1.jpg", "/images/photography/Divemaster2.JPG"], caption: "I moved to Honolulu in May to begin my career as a professional diver. After completing my React Right and Stress & Rescue certs, I spent 5 weeks working on my divemaster certification. I completed 50+ dives working on guiding, navigation, and becoming a professional diver! I am super excited to now be an SSI Divemaster!", id: "divemaster", mapLink: "/map/#divemaster", categories: ["underwater", "wildlife"] },
  { photos: ["/images/photography/MagazineCollage.png", "/images/photography/Magazine2.JPG", "/images/photography/Magazine3.jpg", "/images/photography/Magazine4.JPG", "/images/photography/Magazine5.JPG", "/images/photography/Magazine6.JPG", "/images/photography/Magazine7.JPG", "/images/photography/Magazine8.JPG", "/images/photography/Magazine9.JPG"], caption: "A week on the big island!", categories: ["travel", "underwater", "wildlife"], id: "honolulu", mapLink: "/map/#kona" },  
  { photos: ["/images/photography/IMG_0593.jpg", "/images/photography/IMG_0599.jpg", "/images/photography/IMG_1093.jpg"], caption: "Beach scenes from Kona, Hawai'i", id: "kona", mapLink: "/map/#kona", categories: ["travel", "underwater"] },
  { photos: ["/images/photography/IMG_0406.jpg"], categories: ["underwater", "travel"] },
  { photos: ["/images/photography/IMG_0455.jpg", "/images/photography/IMG_0475.jpg"], caption: "Pencil urchins!", categories: ["underwater", "wildlife", "travel"] },
  { photos: ["/images/photography/IMG_0609.jpg"], categories: ["underwater", "wildlife"] },
  { photos: ["/images/photography/IMG_0931.jpg", "/images/photography/IMG_1593.jpg"], caption: "as above, so below", categories: ["underwater", "wildlife", "travel"] },
  { photos: ["/images/photography/IMG_2277.jpg"], categories: ["underwater"] },
  { photos: ["/images/photography/IMG_2347.jpg"],  caption: "Close up of a starfish", categories: ["underwater", "wildlife"] },
  { photos: ["/images/photography/IMG_9902.jpg", "/images/photography/Josephines.jpg", "/images/photography/IMG_9884.jpg", "/images/photography/Maya24Bday.jpg"], caption: "Springtime back home on film", categories: ["film"] },
  { photos: ["/images/photography/ElSalvador2.JPG", "/images/photography/ElSalvador1.jpg"], caption: "Celebrating my best friend in El Salvador", id: "el-salvador", mapLink: "/map/#el-salvador", categories: ["travel"] },
  { photos: ["/images/photography/IMG_6375.jpg", "/images/photography/P1230432.jpg", "/images/photography/P2171886.jpg"], caption: "<em>Tritoniopsis elegans</em>, <em>Hypselodoris sp. undescribed</em>, <em>Glaucilla marginata</em>", categories: ["underwater", "wildlife", "science"] },
  { photos: ["/images/photography/Vilankulos1.jpg", "/images/photography/Vilankulos2.JPG", "/images/photography/Vilankulos3.JPG", "/images/photography/Vilankulos4.JPG", "/images/photography/Vilankulos5.JPG"], caption: "I spent my last few days of my time in Mozambique in Vilankulos, where I woke up for the sunrise every morning, snorkeled with seahorses, toured the Bazaruto Archipelago, and relaxed by the beach reading and eating matapa and fried bananas.", id: "vilankulos", mapLink: "/map/#vilankulos", categories: ["travel", "underwater", "wildlife"] },
  { photos: ["/images/photography/IMG_7117.jpg"], caption: "Daily sunrise view from my room in Vilankulos!", categories: ["travel"] },
  { photos: ["/images/photography/IMG_4483.jpg"], caption: "<em>Sakuraeolis arcana</em>", categories: ["underwater", "wildlife", "science"] },
  { photos: ["/images/photography/NudiCollage1.png"], caption: "Some of my fav nudis from Mozambique: <em>Goniobranchus albopunctatus</em>, <em>Chromodoris africana</em>, <em>Goniobranchus cavae</em>, <em>Tritoniopsis elegans</em>, <em>Sakuraeolis arcana</em>, <em>Goniobranchus</em> sp.", categories: ["underwater", "wildlife", "science"] },  
  { photos: ["/images/photography/Zavora1.JPG", "/images/photography/Zavora2.JPG", "/images/photography/Zavora3.jpg", "/images/photography/Zavora4.JPG", "/images/photography/Zavora5.JPG", "/images/photography/Zavora6.jpg", "/images/photography/Zavora7.JPG"], caption: "January-February 2026 thesis research trip in Závora, Mozambique", id: "zavora-2026", mapLink: "/map/#zavora-2026", categories: ["travel", "underwater", "science", "wildlife"] },
  { photos: ["/images/photography/UnderwaterMacro.png", "/images/photography/IMG_6257.jpg", "/images/photography/IMG_4927.jpg", "/images/photography/IMG_6176.jpg", "/images/photography/IMG_5736.jpg", "/images/photography/IMG_7224.jpg", "/images/photography/P1250779.jpg"], caption: "Underwater macro (ok, except for that one bee)", categories: ["travel", "underwater", "wildlife"] },
  { photos: ["/images/photography/IMG_4905.jpg", "/images/photography/IMG_5132.jpg", "/images/photography/P1250823.jpg"], caption: "Scenes from Závora, Mozambique", id: "zavora", mapLink: "/map/#zavora", categories: ["travel", "underwater"] },
  { photos: ["/images/blog/Fuji1.JPG", "/images/blog/Fuji2.JPG", "/images/blog/Fuji3.JPG", "/images/blog/Fuji4.JPG"], caption: "Some shots from my Fuji Discovery point-and-shoot film camera!", id: "fuji-photos", categories: ["film", "travel"] },
  { photos: ["/images/map/Copenhagen1.jpg", "/images/map/Copenhagen2.JPG", "/images/map/Copenhagen3.jpg", "/images/map/Copenhagen4.JPG", "/images/map/Copenhagen5.jpeg", "/images/map/Copenhagen6.jpg", "/images/map/Copenhagen7.jpg"], caption: "Copenhagen, Denmark", id: "copenhagen", mapLink: "/map/#copenhagen", categories: ["travel"] },
  { photos: ["/images/map/Bergen1.JPG", "/images/map/Bergen2.JPG", "/images/map/Bergen3.jpg", "/images/map/Bergen4.JPG"], caption: "Bergen, Norway", id: "bergen", mapLink: "/map/#bergen", categories: ["travel"] },
  { photos: ["/images/map/Tromso1.jpg", "/images/map/Tromso2.jpg", "/images/map/Tromso3.JPG", "/images/map/Tromso4.JPG"], caption: "Tromsø, Norway", id: "tromso", mapLink: "/map/#tromso", categories: ["travel"] },
  { photos: ["/images/map/Oslo1.JPG", "/images/map/Oslo2.jpg", "/images/map/Oslo3.JPG", "/images/map/Oslo4.JPG", "/images/map/Oslo5.jpg"], caption: "Oslo, Norway", id: "oslo", mapLink: "/map/#oslo", categories: ["travel"] },
  { photos: ["/images/photography/reindeer1.jpg", "/images/photography/Bergen.jpg", "/images/photography/CoqAuVin.jpg", "/images/photography/MayaReindeer.jpg", "/images/photography/Fjords.jpg"], caption: "Christmas 2025 in Norway on film!", categories: ["travel", "film"] },
  { photos: ["/images/map/Bonaire1.JPG", "/images/map/Bonaire2.JPG", "/images/map/Bonaire3.JPG", "/images/map/Bonaire4.JPG", "/images/map/Bonaire5.JPG", "/images/map/Bonaire6.JPG", "/images/map/Bonaire7.JPG", "/images/map/Bonaire8.JPG", "/images/map/Bonaire9.JPG"], caption: "Bonaire, Netherlands Antilles for momma's birthday", id: "bonaire", mapLink: "/map/#bonaire", categories: ["travel", "underwater"] },
  { photos: ["/images/photography/CHD1.jpg", "/images/photography/CHD2.jpg", "/images/photography/CHD3.jpg", "/images/photography/CHD4.jpg", "/images/photography/CHD5.jpg", "/images/photography/CHD6.jpg", "/images/photography/CHD7.jpg", "/images/photography/CHD8.jpg", "/images/photography/CHD9.jpg"], caption: "My dad is an artist! Copper Head Designs is my dad's art business. He hand makes copper sculptures and here are just a few of his pieces! Check out more on his Facebook and Instagram pages @Copper_Head_Designs", categories: ["wildlife"] },
  { photos: ["/images/photography/MercysFlowers1.jpg", "/images/photography/MercysFlowers2.jpg", "/images/photography/MercysFlowers3.png"], caption: "When I am visiting my parents back home I help out my favorite local florist, Mercy's Flowers!" },
  { photos: ["/images/photography/TessCats1.jpg", "/images/photography/TessCats2.jpg"], caption: "My sister rescued two adorable cats in 2025 and I love them so so much!" },
  { photos: ["/images/photography/TeaParty1.JPG", "/images/photography/TeaParty2.JPG", "/images/photography/TeaParty3.JPG", "/images/photography/TeaParty4.jpg", "/images/photography/TeaParty5.JPG", "/images/photography/TeaParty6.jpg"], caption: "As a way to celebrate some of the lovely women in my life, I hosted a tea party in late August 2025! We ate cake, had passionfruit martinis, and celebrated womanhood together!", categories: ["film"] },
  { photos: ["/images/blog/Olympus1.JPG", "/images/blog/Olympus2.JPG", "/images/blog/Olympus3.JPG", "/images/blog/Olympus4.JPG"], caption: "Some of my favorite underwater shots from my Olympus TG-7!", id: "olympus-photos", categories: ["underwater", "wildlife", "science"] },
  { photos: ["/images/photography/SafariFashion1.jpg", "/images/photography/SafariFashion2.png", "/images/photography/SafariFashion3.png"], caption: "Some fun shots from safari", categories: ["travel"] },
  { photos: ["/images/map/Safari1.JPG", "/images/map/Safari2.JPG", "/images/map/Safari3.jpg", "/images/map/Safari4.jpg", "/images/map/Safari5.JPG", "/images/map/Safari6.jpg", "/images/map/Safari7.JPG", "/images/map/Safari8.jpg", "/images/map/Safari9.JPG", "/images/map/Safari10.JPG", "/images/map/Safari11.jpg", "/images/map/Safari12.jpg", "/images/map/Safari13.JPG"], caption: "Safari with mom in the Timbavati Reserve, South Africa", id: "timbavati", mapLink: "/map/#timbavati", categories: ["travel", "wildlife"] },
  { photos: ["/images/photography/SASun1.JPG", "/images/photography/SASun2.JPG", "/images/photography/SASun3.JPG", "/images/photography/SASun4.JPG"], caption: "Sunrises and sunsets in South Africa", mapLink: "/map/#timbavati", categories: ["travel"] },
  { photos: ["/images/blog/FilmInFaro1.JPG", "/images/blog/FilmInFaro3.JPG", "/images/blog/FilmInFaro4.JPG", "/images/blog/FilmInFaro5.JPG", "/images/blog/FilmInFaro6.JPG", "/images/blog/FilmInFaro7.JPG", "/images/blog/FilmInFaro8.JPG"], caption: "Film shots from Faro taken on my Konica FT-Motor!", id: "konica-faro", categories: ["film", "travel"] },
  { photos: ["/images/map/Aix2.jpg", "/images/map/Aix3.jpg", "/images/map/Aix4.jpg", "/images/map/Aix5.jpg", "/images/map/Aix6.jpg", "/images/map/Aix7.jpg", "/images/map/Aix8.jpg", "/images/map/Aix1.jpg", "/images/photography/Aix9.jpg", "/images/photography/Aix10.jpg", "/images/photography/Aix11.jpg"], caption: "In April 2024, my dad and I went to visit family in Aix for a few days and it was so so lovely!! We ate amazing food, explored the markets every morning, and spent the rest of our time with loved ones we hadn't seen in too long.", id: "aix", mapLink: "/map/#aix", categories: ["travel", "film"] },
  { photos: ["/images/map/Sagres1.JPG", "/images/map/Sagres2.JPG"], caption: "During my master's studies I took a course to become a scientific diver in Sagres, Portugal", id: "sagres", mapLink: "/map/#sagres", categories: ["travel", "underwater", "science"] },
  { photos: ["/images/map/Faro1.JPG", "/images/map/Faro2.JPG", "/images/map/Faro3.jpg", "/images/photography/Faro7.jpg"], caption: "Faro, Portugal", id: "faro", mapLink: "/map/#faro", categories: ["travel", "film"] },
  { photos: ["/images/blog/Canon1.JPG", "/images/blog/Canon2.jpg", "/images/blog/Canon3.JPG", "/images/blog/Canon4.JPG", "/images/blog/Canon5.JPG"], caption: "Shots from my Canon Powershot SX150!", id: "canon-photos", categories: ["travel", "wildlife"] },  
  { photos: ["/images/photography/Nazare1.JPG"], caption: "Nazaré, Portugal", id: "nazare", mapLink: "/map/#nazare", categories: ["travel"] },
  { photos: ["/images/photography/Blitzingen1.JPG", "/images/photography/Blitzingen2.JPG", "/images/photography/Blitzingen3.JPG", "/images/photography/Blitzingen4.jpg", "/images/photography/Blitzingen5.JPG", "/images/photography/Blitzingen6.jpg", "/images/photography/Blitzingen7.jpg", "/images/photography/Blitzingen8.JPG"], caption: "A wonderful Swissmas Christmas! The four of us spent a week in a little chalet in the countryside of Switzerland, it was so magical!", id: "blitzingen", mapLink: "/map/#blitzingen", categories: ["travel", "film"] },
  { photos: ["/images/photography/SwissAlps2.jpg", "/images/photography/SwissAlps1.JPG", "/images/photography/SwissAlps3.JPG", "/images/photography/SwissAlps4.JPG"], caption: "The Swiss Alps at Christmastime", mapLink: "/map/#blitzingen", categories: ["travel"] },
  { photos: ["/images/photography/Lisbon1.jpg", "/images/photography/Lisbon2.jpg"], caption: "Exploring Lisbon!", id: "lisbon", mapLink: "/map/#lisbon", categories: ["travel"] },
  { photos: ["/images/photography/FaroFilm2.png", "/images/photography/FaroFilm1.png"], caption: "Film from Portugal", categories: ["travel", "film"] },
  { photos: ["/images/map/Cartagena1.JPG", "/images/map/Cartagena2.jpg", "/images/map/Cartagena3.JPG"], caption: "My mom and I finished our trip to Colombia with a few days in Cartagena, where we went to jazz clubs, explored the emerald museum and shops, and ate plenty of delicious food.", id: "cartagena", mapLink: "/map/#cartagena", categories: ["travel"] },
  { photos: ["/images/map/Bogota1.jpg", "/images/map/Bogota2.JPG", "/images/map/Bogota3.JPG", "/images/map/Bogota4.JPG"], caption: "After graduation, I joined my mom on one of her work trips to Colombia, where we spent the first several days in Bogota. After tagging along for her meetings, we explored the city including touring the Botero Museum, eating amazing food, and photographing the beautiful murals!", id: "bogota", mapLink: "/map/#bogota", categories: ["travel"] },
  { photos: ["/images/photography/Grad1.JPG", "/images/photography/Grad2.JPG", "/images/photography/Grad3.JPG", "/images/photography/Grad4.JPG", "/images/photography/Grad5.JPG", "/images/photography/Grad6.JPG"], caption: "For my BS graduation from UCSD, I had so many loved ones come to celebrate me! It was such a special time, I got to show everyone my favorite beaches and restaurants and I truly felt so loved and supported!", id: "graduation", mapLink: "/map/#graduation", categories: ["travel"] },
  { photos: ["/images/photography/Bday2024.1.JPG", "/images/photography/Bday2024.2.JPG", "/images/photography/Bday2024.3.JPG"], caption: "Dad's 60th birthday and my 22nd!", categories: ["travel"] },
  { photos: ["/images/photography/IB1.JPG", "/images/photography/IB2.jpg", "/images/photography/IB3.JPG", "/images/photography/IB4.jpg", "/images/photography/IB5.JPG", "/images/photography/IB6.JPG"], caption: "We spent the rest of our time in Panama in Isla Bastimentos, sleeping in bungalows over the water, watching eagle rays swim by at dinner, snorkeling and reading all day, and we even went diving! We also saw sloths and really cool frogs.", id: "isla-bastimentos", mapLink: "/map/#isla-bastimentos", categories: ["travel", "underwater"] },
  { photos: ["/images/photography/PanamaCity1.JPG", "/images/photography/PanamaCity2.JPG"], caption: "First stop on our spring break in Panama was Panama City!", id: "panama-city", mapLink: "/map/#panama-city", categories: ["travel"] },
  { photos: ["/images/photography/StPete1.jpg", "/images/photography/StPete2.jpg", "/images/photography/StPete3.jpg", "/images/photography/StPete4.jpg", "/images/photography/StPete5.jpg", "/images/photography/StPete6.jpg", "/images/photography/StPete7.jpg"], caption: "Visiting grandpa in St Petersburg", mapLink: "/map/#st-pete", categories: ["travel"] },
  { photos: ["/images/photography/Napa1.JPG", "/images/photography/Napa2.JPG", "/images/photography/Napa3.JPG", "/images/photography/Napa4.JPG", "/images/photography/Napa5.jpg", "/images/photography/Napa6.jpg", "/images/photography/Napa7.jpg"], caption: "Girls trip! I took my mom and sister on a girls trip to Napa Valley, where we had lovely tours of the wine country and did a 4am hot air balloon ride! This was such a special trip because as soon as we got off the hot air balloon, I received the email that I had been accepted to the graduate program at UAlg! It was a weekend of laughter and celebration!!", id: "napa", mapLink: "/map/#napa", categories: ["travel"] },
  { photos: ["/images/photography/SDSunset1.jpg", "/images/photography/SDSunset2.jpg", "/images/photography/SDSunset3.jpg", "/images/photography/SDSunset4.jpg", "/images/photography/SDSunset5.jpg"], caption: "Sunsets in San Diego", categories: ["travel"] },
  { photos: ["/images/photography/FarmersMarket3.jpg", "/images/photography/FarmersMarket2.jpg", "/images/photography/FarmersMarket1.jpg", "/images/photography/FarmersMarket4.jpg", "/images/photography/FarmersMarket5.jpg", "/images/photography/Farmersmarket6.jpg"], caption: "I love a good farmers market!" },
  { photos: ["/images/photography/SeniorYear1.jpg", "/images/photography/SeniorYear2.jpg", "/images/photography/SeniorYear3.jpg", "/images/photography/SeniorYear4.JPG", "/images/photography/SeniorYear5.jpeg", "/images/photography/SeniorYear6.jpg", "/images/photography/SeniorYear7.jpg", "/images/photography/SeniorYear8.jpg", "/images/photography/SeniorYear9.jpg", "/images/photography/SeniorYear10.jpg", "/images/photography/SeniorYear11.JPG", "/images/photography/SeniorYear12.jpg"], caption: "Senior year at UCSD included a spring break trip to Panama with my family and Brynn, going home for a weekend to celebrate my dad's 60th and my 22nd birthdays, lots of shifts working at the Birch Aquarium, plenty of hours at the tide pools and beaches of La Jolla, a girls trip with my mom and sister to Napa Valley, a trip to see my grandpa in St. Petersburg, Florida, and lots of visits from my parents in SD. I enjoyed all my favorite restaurants from Creme de la Crepe to Dirty Birds, the Little Italy Farmers Market most Saturdays, Kobey's Swap Meet most Sundays, lots of lab work, baseball games (go Padres!), jazz nights, sailboat rides and lots of time with friends!", id: "senior-year", mapLink: "/map/#senior-year", categories: ["travel"] },
  { photos: ["/images/photography/LJ1.jpg", "/images/photography/LJ2.jpg", "/images/photography/LJ3.jpg", "/images/photography/LJ4.jpg", "/images/photography/LJ5.jpg", "/images/photography/LJ6.jpg", "/images/photography/LJ7.jpg"], caption: "Between classes at Scripps, I loved to visit the tide pools of La Jolla!", id: "la-jolla", mapLink: "/map/#la-jolla", categories: ["travel", "underwater", "wildlife"] },
  { photos: ["/images/photography/Choco1.jpg", "/images/photography/Choco2.jpg", "/images/photography/Choco3.jpg", "/images/photography/Choco4.jpg"], caption: "Chocolate, the light of my life, who passed away in November 2023 after 15 amazing years spent together.", categories: ["film"] },
  { photos: ["/images/photography/SantaFey1.jpg", "/images/photography/SantaFey2.jpg", "/images/photography/SantaFey3.jpg"], caption: "Dad and I stopped in Santa Fe for a few nights on our cross country roadtrip", id: "santa-fe", mapLink: "/map/#santa-fe", categories: ["travel"] },
  { photos: ["/images/photography/Sedona1.JPG", "/images/photography/Sedona2.JPG", "/images/photography/Sedona3.JPG", "/images/photography/Sedona4.JPG", "/images/photography/Sedona5.JPG"], caption: "Next stop on our roadtrip, my dad and I spent a few nights in Sedona to enjoy beautiful scenery and fun hikes.", id: "sedona", mapLink: "/map/#sedona", categories: ["travel"] },
  { photos: ["/images/photography/GC1.JPG", "/images/photography/GC2.JPG", "/images/photography/GC3.JPG", "/images/photography/GC4.JPG", "/images/photography/GC5.jpg", "/images/photography/GC6.jpg"], caption: "My dad and I really enjoyed the trip once we got a bit more west, where we stopped at the Grand Canyon for a few days and had a great time dressing up in fun hats and enjoying the view.", id: "grand-canyon", mapLink: "/map/#grand-canyon", categories: ["travel"] },
  { photos: ["/images/photography/Tennessee1.jpg", "/images/photography/Tennessee2.jpg"], caption: "To kick off senior year, my dad and I drove my car from Washington to San Diego! It was the best road trip ever. Our first stop was one night in the Smoky Mountains", id: "smoky-mountains", mapLink: "/map/#smoky-mountains", categories: ["travel"] },
  { photos: ["/images/photography/Huntley1.JPG", "/images/photography/Huntley2.JPG", "/images/photography/Huntley3.JPG", "/images/photography/Huntley4.JPG"], caption: "Some cute critters from the park back home", categories: ["wildlife"] },
  { photos: ["/images/photography/Dubrovnik1.jpg", "/images/photography/Dubrovnik2.jpg", "/images/photography/Dubrovnik3.jpg", "/images/photography/Dubrovnik4.jpg", "/images/photography/Dubrovnik5.jpg", "/images/photography/Dubrovnik6.jpg", "/images/photography/Dubrovnik7.jpg", "/images/photography/Dubrovnik8.JPG", "/images/photography/Dubrovnik9.jpg", "/images/photography/Dubrovnik10.jpg"], caption: "Tess and I closed out our sister trip with a few days in Dubrovnik, exploring the old town and the beaches.", id: "dubrovnik", mapLink: "/map/#dubrovnik", categories: ["travel"] },
  { photos: ["/images/photography/Vis1.jpg", "/images/photography/Vis2.JPG", "/images/photography/Vis3.JPG", "/images/photography/Vis4.jpg", "/images/photography/Vis5.JPG"], caption: "While in Hvar, Tess and I did a daytrip to Vis and explored the adorable little island!", id: "vis", mapLink: "/map/#vis", categories: ["travel"] },
  { photos: ["/images/photography/Hvar1.JPG", "/images/photography/Hvar2.JPG", "/images/photography/Hvar3.jpg", "/images/photography/Hvar4.JPG", "/images/photography/Hvar5.JPG", "/images/photography/Hvar6.jpg", "/images/photography/Hvar7.jpg"], caption: "My sister and I enjoyed a lovely week in Croatia together beginning in Hvar!", id: "hvar", mapLink: "/map/#hvar", categories: ["travel"] },
  { photos: ["/images/map/Cephalonia1.jpg"], caption: "Scuba diving in Cephalonia, Greece!", id: "cephalonia", mapLink: "/map/#cephalonia", categories: ["travel", "underwater"] },
  { photos: ["/images/photography/STConservation1.jpg", "/images/photography/STConservation2.jpg", "/images/photography/STConservation3.jpg", "/images/photography/STConservation4.JPG", "/images/photography/STConservation5.jpg", "/images/photography/STConservation6.jpg"], caption: "In July 2023, I spent a month volunteering with Wildlife Sense, working on their sea turtle conservation program! It was an incredible learning experience, helping locate and protect turtle nests, relocate endangered nests, help hatchlings to sea, and help with beach cleanups and beach mapping!", id: "argostoli", mapLink: "/map/#argostoli", categories: ["travel", "wildlife"] },
  { photos: ["/images/photography/Greece1.jpg", "/images/photography/Greece2.jpg", "/images/photography/Greece3.jpg", "/images/photography/Greece4.JPG", "/images/photography/Greece5.jpg", "/images/photography/Greece6.JPG", "/images/photography/Greece7.jpg"], caption: "Scenes around Cephalonia island", mapLink: "/map/#cephalonia", categories: ["travel"] },
  { photos: ["/images/photography/GreeceFriends1.JPG", "/images/photography/GreeceFriends2.jpg", "/images/photography/GreeceFriends3.JPG", "/images/photography/GreeceFriends4.JPG", "/images/photography/GreeceFriends5.jpg"], caption: "Friends in Greece", mapLink: "/map/#cephalonia", categories: ["travel"] },
  { photos: ["/images/photography/SF2.jpg", "/images/photography/SF3.JPG", "/images/photography/SF4.jpg"], caption: "San Francisco with mom, Spring 2023", id: "san-francisco", mapLink: "/map/#san-francisco", categories: ["travel"] },
  { photos: ["/images/photography/JuniorYear1.jpg", "/images/photography/JuniorYear2.JPG", "/images/photography/JuniorYear3.jpg", "/images/photography/JuniorYear4.jpg"], caption: "Junior year at UCSD started off with my semester abroad at UQ, and then in January I went back to regular classes in San Diego, living with my best friend and falling in love with the city all over again! Brynn, my family and I all visited Mexico for spring break, and my sister and best friend from home visited me for my birthday! It was a great year.", id: "junior-year", mapLink: "/map/#junior-year", },
  { photos: ["/images/photography/Mexico1.jpg", "/images/photography/Mexico2.JPG", "/images/photography/Mexico3.jpg"], caption: "For spring break my junior year at UCSD, my family, Brynn and I all went to Cabo San Lucas and did a whale watching tour where we had the most incredible interaction with Humpback whales!", id: "cabo", mapLink: "/map/#cabo", categories: ["travel", "wildlife"] },
  { photos: ["/images/map/JoeyMayaFiji.jpg", "/images/map/Fiji2.jpg"], caption: "Joey and I had a lovely trip to Fiji, where we went diving with sharks, did a lovely tour of the nearby village, and spent so much quality time together!", id: "fiji", mapLink: "/map/#fiji", categories: ["travel", "underwater"] },
  { photos: ["/images/photography/Sydney1.jpg", "/images/photography/Sydney2.jpg", "/images/photography/Sydney3.jpg", "/images/photography/Sydney4.jpg"], caption: "Sydney, Australia", id: "sydney", mapLink: "/map/#sydney", categories: ["travel"] },
  { photos: ["/images/map/PortLincoln1.JPG", "/images/map/PortLincoln2.JPG", "/images/map/PortLincoln3.JPG", "/images/map/PortLincoln4.JPG", "/images/photography/PortLincoln5.JPG"], caption: "Came for the great white sharks, stayed for the koalas. Port Lincoln, Australia", id: "port-lincoln", mapLink: "/map/#port-lincoln", categories: ["travel", "wildlife"] },
  { photos: ["/images/photography/PortDouglas1.JPG", "/images/photography/PortDouglas2.jpg", "/images/photography/PortDouglas3.jpg", "/images/photography/PortDouglas4.JPG", "/images/photography/PortDouglas5.JPG"], caption: "Port Douglas, Australia", id: "port-douglas", mapLink: "/map/#port-douglas", categories: ["travel"] },
  { photos: ["/images/photography/HeronFriends.jpg", "/images/photography/HeronFriends2.jpg", "/images/photography/HeronFriends3.jpg", "/images/photography/HeronFriends4.jpg", "/images/photography/HeronFriends5.jpg"], caption: "The real treasures of treasure (Heron) Island", id: "heron-friends", mapLink: "/map/#heron-friends", categories: ["travel"] },
  { photos: ["/images/photography/Heron4.jpg", "/images/photography/Heron3.jpg", "/images/photography/Heron1.jpg", "/images/photography/Heron2.JPG", "/images/photography/Heron5.jpg", "/images/photography/Heron6.jpg", "/images/photography/Heron8.jpg"], caption: "We closed out our study abroad program with a bang on our last Marine Biology field trip to Heron Island (800m x 300m), where we spent over a week living at the research station. Between lectures and lab work, we snorkeled at least 3 times a day at sunrise, mid afternoon, and sunset. We swam with so many sharks, rays, nudibranchs, octopus, squid, guitarfish, eels, and so much more! My group studied the strength of crabs, comparing their body size and weight to the size and weight of coral rubble they were capable of lifting. It was one of the best weeks of my life.", id: "heron-island", mapLink: "/map/#heron-island", categories: ["travel", "underwater", "wildlife"] },
  { photos: ["/images/photography/CG1.jpg", "/images/photography/CG2.JPG", "/images/photography/CG3.jpg", "/images/photography/CG4.jpg", "/images/photography/CG5.jpg", "/images/photography/CG6.jpg", "/images/photography/CG7.jpg"], caption: "Our third and last Terrestrial Ecology field trip! This camping trip was stunning, again with lots of hiking and lectures on the riverbanks. Many more kangaroos and wallabies, stunning scenery, and amazing wildlife. A highlight was the thousands (honestly probably closer to a million) bats that flew over us every evening at dusk. The bats would leave the trees where they were sleeping all day to dip their bellies in the river, hang upside down again in the trees to drink, and eat all of the mosquitoes as they flew around. It was an incredible thing to witness!", id: "carnarvon-gorge", mapLink: "/map/#carnarvon-gorge", categories: ["travel", "wildlife"] },
  { photos: ["/images/photography/Melbourne1.jpg", "/images/photography/Melbourne2.jpg", "/images/photography/Melbourne3.jpg", "/images/photography/Melbourne4.jpg", "/images/photography/Melbourne5.JPG", "/images/photography/Melbourne6.jpg"], caption: "During a long weekend in Australia, the girls and I went to Melbourne for a quick getaway! We explored the museums, flea markets, the university campus, and lots of good food and shopping!", id: "melbourne", mapLink: "/map/#melbourne", categories: ["travel"] },
  { photos: ["/images/photography/NSI1.jpg", "/images/photography/NSI2.jpg", "/images/photography/NSI3.png", "/images/photography/NSI4.png", "/images/photography/NSI5.jpg"], caption: "Our first Marine Biology field trip during my study abroad in Australia was to Minjerribah (North Stradbroke Island)! We stayed at a lab and got to enjoy the beaches and tide pools between classes and research work. My group studied the ephemeral tide pools left by stingrays as they forage; specifically, we examined the prawn species that colonize the ephemeral tide pools. I also learned to do a cartwheel on the beach with Joey and Sophia, and that was a very special afternoon.", id: "north-stradbroke", mapLink: "/map/#north-stradbroke", categories: ["travel", "underwater", "wildlife"] },
  { photos: ["/images/photography/Lamington2.png", "/images/photography/Lamington7.jpg"], caption: "5am sunrise bird watching at Lamington National Park, Australia", categories: ["travel"] },
  { photos: ["/images/photography/Lamington1.jpg", "/images/photography/Lamington3.png", "/images/photography/Lamington4.png", "/images/photography/Lamington5.jpeg", "/images/photography/Lamington6.png", "/images/photography/Lamington8.jpg"], caption: "Another amazing Terrestrial Ecology field trip during my study abroad with lots of hiking, including stops at waterfalls in between our lectures.", id: "lamington", mapLink: "/map/#lamington", categories: ["travel", "wildlife"] },
  { photos: ["/images/photography/Giraween2.JPG", "/images/photography/Girraween1.JPG", "/images/photography/Giraween3.JPG", "/images/photography/Giraween4.jpg", "/images/photography/Giraween5.JPG"], caption: "My study abroad program in Australia began in Girraween National Park for a three day field trip! It was an amazing start to my stay, Joey and I camped in a tent together, we saw the milky way, we hiked over 10km a day looking for plants and animals and learning about field sampling techniques! It was the first time I saw a wild kangaroo!", id: "giraween", mapLink: "/map/#giraween", categories: ["travel", "wildlife"] },
  { photos: ["/images/photography/Brisbane1.jpg", "/images/photography/Brisbane2.jpg", "/images/photography/Brisbane3.jpg"], caption: "I studied abroad for a semester at UQ in Brisbane, Australia", id: "brisbane", mapLink: "/map/#brisbane", categories: ["travel"] },
  { photos: ["/images/photography/Pond1.jpg", "/images/photography/Pond2.jpg", "/images/photography/Pond3.jpg", "/images/photography/Pond4.jpg"], caption: "In the summer of 2022, my dad and I built a pond in our backyard! We got to watch our tadpoles grow into little frogs!" },
  { photos: ["/images/photography/Florida1.jpg", "/images/photography/Florida2.jpg", "/images/photography/Florida3.jpg", "/images/photography/Florida4.jpg", "/images/photography/Florida5.jpg", "/images/photography/Florida6.jpg", "/images/photography/Florida7.jpg", "/images/photography/Florida8.jpg", "/images/photography/Florida9.jpg"], caption: "I grew up visiting my grandpa in Florida often, spending birthdays and spring breaks and summers at his condo in St. Petersburg. We always went to the pink palace (the Don CeSar) for ice cream sundaes, went kayaking in the mangroves of Fort De Soto with manatees, spent long afternoons on the beach looking for shells and horseshoe crabs, watched dolphins swim by from his backyard, chased lizards around at sunset, spent days at the pool, went on airplane rides with my grandpa, and more and more. I really cherish this time with my family and St. Petersburg will always have a special place in my heart.", id: "st-pete", mapLink: "/map/#st-pete", categories: ["travel", "film"] },
];
 
let currentTile = 0;
let currentPhoto = 0;
let activeFilter = 'all';
let searchQuery = '';
 
function getFilteredTiles() {
  return tiles.filter(tile => {
    const matchesFilter = activeFilter === 'all' || (tile.categories && tile.categories.includes(activeFilter));
    const caption = typeof tile.caption === 'string' ? tile.caption.toLowerCase() : '';
    const matchesSearch = !searchQuery || caption.includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });
}
 
function renderGrid(animate) {
  const grid = document.getElementById('photo-grid');
  grid.innerHTML = '';
  const filtered = getFilteredTiles();
  const noResults = document.getElementById('gallery-no-results');
  if (filtered.length === 0) {
    if (noResults) noResults.style.display = 'block';
    return;
  }
  if (noResults) noResults.style.display = 'none';
  filtered.forEach((tile, filteredIndex) => {
    const tileIndex = tiles.indexOf(tile);
    const div = document.createElement('div');
    div.className = 'photo-tile' + (tile.photos.length > 1 ? ' is-stack' : '') + (tile.size ? ' size-' + tile.size : '');
    if (tile.id) div.id = tile.id;
    const img = document.createElement('img');
    img.src = tile.photos[0];
    img.alt = '';
    div.appendChild(img);
    if (tile.photos.length > 1) {
      const badge = document.createElement('span');
      badge.className = 'stack-badge';
      badge.textContent = '+' + (tile.photos.length - 1);
      div.appendChild(badge);
    }
    div.addEventListener('click', () => openModal(tileIndex));
    grid.appendChild(div);
  });
}
 
window.setGalleryFilter = function(filter) {
  activeFilter = filter;
  document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  renderGrid(true);
};
 
window.searchGallery = function(query) {
  searchQuery = query;
  renderGrid(false);
};
 
function openModal(tileIndex) {
  currentTile = tileIndex;
  currentPhoto = 0;
  updateModal();
  document.getElementById('photo-modal').classList.add('open');
}
 
function closeModal() {
  document.getElementById('photo-modal').classList.remove('open');
}
 
function navModal(direction) {
  const photos = tiles[currentTile].photos;
  currentPhoto = (currentPhoto + direction + photos.length) % photos.length;
  updateModal();
}
 
function updateModal() {
  const tile = tiles[currentTile];
  const captionEl = document.getElementById('modal-caption');
  if (captionEl) captionEl.innerHTML = typeof tile.caption === 'string' ? tile.caption : '';  
  document.getElementById('modal-img').style.backgroundImage = "url('" + tile.photos[currentPhoto] + "')";
  const multi = tile.photos.length > 1;
  document.getElementById('modal-counter').textContent = multi ? (currentPhoto + 1) + ' / ' + tile.photos.length : '';
  document.querySelector('.modal-prev').style.display = multi ? 'block' : 'none';
  document.querySelector('.modal-next').style.display = multi ? 'block' : 'none';
  const mapLinkEl = document.getElementById('modal-map-link');
  if (mapLinkEl) {
    if (tile.mapLink) { mapLinkEl.href = tile.mapLink; mapLinkEl.style.display = 'block'; }
    else { mapLinkEl.style.display = 'none'; }
  }
}
 
document.addEventListener('keydown', (e) => {
  if (!document.getElementById('photo-modal').classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') navModal(-1);
  if (e.key === 'ArrowRight') navModal(1);
});
 
(function() {
  let touchStartX = 0;
  let touchStartY = 0;
  const modalEl = document.getElementById('photo-modal');
  if (!modalEl) return;
  modalEl.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });
  modalEl.addEventListener('touchend', e => {
    if (!document.getElementById('photo-modal').classList.contains('open')) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      navModal(dx < 0 ? 1 : -1);
    }
  }, { passive: true });
})();
 
renderGrid(true);
 
if (window.location.hash) {
  const id = window.location.hash.slice(1);
  const tileIndex = tiles.findIndex(t => t.id === id);
  if (tileIndex !== -1) openModal(tileIndex);
}

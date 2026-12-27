/* Tulum week planner: content. One object per place or plan, then the seven days.
   Place fields: n name, sn short name for the option chips, k kind, t one line, c cost, w where,
   h hours, ih / vz what each of you orders or should know, go getting there, b booking, u link,
   ul link text, m Google Maps search, img photo file in img/ (free-licence, credited in CREDITS),
   alt photo description, x extra rows, s timed steps, tag small label,
   open earliest time it can start, at fixed start time, covers slot ids this plan takes over. */
window.TULUM=(function(){
var P={
/* ---- VZ's dives ---- */
dive_sun:{n:"Zapote and Kin Ha",k:"dive",t:"Two cenotes on the Ruta de los Cenotes, inland from Puerto Morelos. Zapote is the one with the bell-shaped formations divers call Hells Bells.",c:"US$155 for the two tanks, from her booking",w:"Near Puerto Morelos",h:"Starts 9:00",x:[["After","She rides from Playa del Carmen to Tulum once the dives are done."]]},
dive_mon:{n:"Dreamgate and Angelita",k:"dive",t:"Dreamgate is a shallow cavern packed with formations. Angelita is the deep one, with a cloud of hydrogen sulphide at about 30 metres.",c:"US$155 for the two tanks, from her booking",w:"Dreamgate north of town · Angelita 17 km south",h:"Starts 8:00. Back between 14:00 and 15:00."},
dive_tue:{n:"Kukulkan and Little Brother",sn:"Kukulkan + Little Brother",k:"dive",tag:"From her email",t:"Two cavern lines in the Chac Mool system near Puerto Aventuras, known for light beams and a halocline.",c:"US$155 for the two tanks, from her booking",w:"Near Puerto Aventuras · about 40 min north",h:"Starts 8:00. Back between 14:00 and 15:00."},
dive_tue_b:{n:"Taak Bi Ha and Taak Be Luum",sn:"Taak Bi Ha + Taak Be Luum",k:"dive",tag:"From her booking",t:"Taak Bi Ha is a cavern on the Dos Ojos park road. Her booking cart showed this pair for Tuesday; her emailed plan says Kukulkan and Little Brother.",c:"US$155 for the two tanks, from her booking",w:"Dos Ojos park road · about 25 min north",h:"Starts 8:00. Back between 14:00 and 15:00."},
dive_thu:{n:"Dos Ojos Barbie Line and Carwash",k:"dive",t:"The Barbie Line is the bright cavern circuit at Dos Ojos. Carwash, also called Aktun Ha, is on the Cobá road 8 km from town.",c:"US$155 for the two tanks, from her booking",w:"Dos Ojos, then the Cobá road",h:"Morning. Back around 14:00.",img:"carwash",alt:"Cenote Carwash"},
/* ---- dinner, in town ---- */
negro:{n:"Negro Huitlacoxe",k:"dinner",t:"Wood-fired Mexican cooking with handmade tortillas and heirloom corn.",c:"300–900 MXN each",w:"Centro · 12 min walk",h:"Daily 10:00–01:00",ih:"Corn ribs without the sauce and cheese, and the huitlacoche taco without cheese. A vegan diner ordered exactly that in December.",vz:"Short-rib quesadilla, octopus empanada, birria taco, the fish.",b:"+52 984 321 1409, or the Reserve button on its Google listing.",m:"Negro Huitlacoxe Tulum"},
coqueta:{n:"La Coqueta",k:"dinner",t:"A regular Mexican restaurant on Av. Cobá with good prices and a proper vegetarian section.",c:"200–300 MXN each",w:"Av. Cobá · 20 min walk or a short ride",h:"Daily 8:00–22:00",ih:"The vegetarian burrito and the vegetable tacos, both named by diners. A vegetarian reviewer in early December was glad to find tasty options here. Say sin queso, sin crema.",vz:"Shrimp tacos, ceviche, tampiqueña, churros.",m:"La Coqueta Tulum"},
chiapaneca:{n:"Taquería La Chiapaneca",sn:"La Chiapaneca",k:"dinner",t:"The busiest cheap taco counter in town, with a courtyard at the back.",c:"About 100–200 MXN each",w:"Av. Tulum · 14 min walk",h:"10:00–23:00. Closed Monday.",ih:"Every taco, panucho and salbute has a vegetarian version built on mushrooms and beans, about 20 MXN each. Cheese is optional, so say sin queso. One diner in November found the vegetarian ones bland.",vz:"Tacos al pastor at about 15 MXN each. This is what the queue is for.",m:"Taqueria La Chiapaneca Tulum"},
mestixa:{n:"Mestixa",k:"dinner",t:"Asian street food crossed with Mexican, plus cocktails, a few blocks from the hotel.",c:"About 800–900 MXN each, by one diner's bill",w:"Centro · 12 min walk",h:"Daily 15:00–23:00",ih:"Diners report plenty of vegetarian and vegan dishes, and one names the tempura plantain tacos. Tell the server you are vegetarian: an older review says some vegetable dishes were cooked in bone broth.",vz:"The birria ramen, which a diner singled out, and the cocktails.",m:"Mestixa Tulum"},
cham:{n:"Golden Cham Thai",sn:"Golden Cham",k:"dinner",t:"Thai curries, noodles and hot soup on the main street.",c:"100–600 MXN each",w:"Centro · 7 min walk",h:"Daily 14:30–22:00",ih:"Any noodle dish or curry with tofu. Say sin salsa de pescado (no fish sauce). A diner got pad kee mao made that way.",vz:"The whole Thai menu.",m:"Golden Cham Thai Tulum"},
wang:{n:"Wang",k:"dinner",t:"No-frills Chinese at outdoor tables. The cheapest good dinner near the hotel.",c:"100–200 MXN each",w:"Centro · 4 min walk",h:"13:00–22:00. Closed Tuesday.",ih:"Biang biang noodles with tofu, which a diner ordered in November. The dumplings can be made vegetarian. Cucumber salad.",vz:"Pork dumplings, biang biang beef noodles, wonton soup.",m:"WANG TULUM"},
liefs_pm:{n:"Liefs",k:"dinner",t:"A plant-based kitchen that meat-eaters walk into without noticing: burgers, a BLT, pastor bowls.",c:"100–400 MXN each",w:"Av. Cobá Sur · 5 min ride",h:"Daily 8:30–21:30, and it posts the same hours for 1 January.",ih:"Everything on the menu. Diners name the Tulum Bowl, the pastor tacos and the jackfruit burger.",vz:"No meat here. The BLT and the burger are the ones non-vegans praise.",m:"Liefs Tulum"},
hoja:{n:"La Hoja Verde",k:"dinner",t:"Vegetarian and vegan Mexican with a menu a meat-eater still recognises.",c:"200–300 MXN each · cash only",w:"Centro · 7 min walk",h:"9:30–21:30. Closed Tuesday.",ih:"Most of the menu. Egg, dairy and honey are marked. Mexican bowl 200, sikil pak 135, chickpea omelette 160.",vz:"No meat here. Pizzas at 180, chilaquiles, the bowls.",m:"La Hoja Verde Tulum"},
tu:{n:"TU Mexican Cuisine",sn:"TU",k:"dinner",t:"The dressed-up Mexican option in town, open late.",c:"400–1,000 MXN each",w:"Centro · 8 min walk",h:"Daily 18:00–01:00",ih:"The mushroom tamal, which the menu labels vegan.",m:"TU Mexican Cuisine Tulum"},
burrito:{n:"Burrito Amor",k:"dinner",t:"The burrito place everybody names. Cheap and quick. It moved from Centro to La Veleta.",c:"110–200 MXN a burrito",w:"La Veleta · 8 min ride",h:"Daily 8:00–22:00",ih:"Vegan burrito with nopal and chaya, 179. Coconut tortilla for 40 more.",vz:"Smoked pork and pineapple, fish or shrimp burritos.",m:"Burrito Amor La Veleta Tulum"},
/* ---- dinner, beach road ---- */
ukami:{n:"Ukami",k:"dinner",tag:"From your texts",t:"Mexican-Japanese food and sushi on the beach road.",c:"310–500 MXN each, plus 400–500 in rides",w:"Beach road km 7 · 25–40 min ride this week",h:"Daily 16:00–23:00",ih:"Yuca gyoza, avocado skewer, the Arigato roll and the vegetable teppanyaki bowl, all named as vegetarian by a diner. Say no cream cheese, mayo or butter.",go:"Uber or taxi there. For the ride back, bid 300–400 MXN cash on InDrive from the restaurant's Wi-Fi.",b:"OpenTable.",u:"https://www.opentable.com/r/ukami-tulum",ul:"Reserve on OpenTable",m:"Ukami Tulum"},
mezzanine:{n:"Mezzanine",k:"dinner",t:"Thai on a terrace above the sea. The shortest ride of the beach dinners.",c:"600–700 MXN each before drinks",w:"Beach road km 3.5 · 10–15 min ride",h:"Dinner 18:00–22:00",ih:"Red, green, yellow, massaman or panang curry with tofu, about 350. Say no fish sauce. The pad thai has egg.",vz:"Cashew shrimp 480, fish fillet 570, Crying Tiger ribeye 790.",go:"Uber both ways. This end of the beach road is where Uber still picks up.",b:"+52 984 131 1596",u:"https://mezzaninetulum.com/restaurant",m:"Mezzanine Tulum"},
arca:{n:"Arca",k:"dinner",t:"The splurge: wood-fire cooking in the jungle.",c:"About US$100 each",w:"Beach road km 7.6 · 15–25 min ride",h:"Daily 17:30–23:00. Tables are held about 90 minutes.",ih:"The Whole Squash, pulque sourdough with coconut butter, grilled broccolini without the parmesan.",vz:"Prawns, ceviche, sea bass in green mole.",go:"Uber or taxi there. InDrive or a taxi back, 300–400 MXN cash.",b:"arcatulum.com or +52 984 177 2231",u:"https://arcatulum.com",m:"Arca Tulum"},
hartwood:{n:"Hartwood",k:"dinner",t:"The best-known table on the beach road. Mostly fish and meat off a wood grill.",c:"About US$100 each",w:"Beach road km 7.6 · 15–25 min ride",h:"Tue–Sun 17:30–22:00, closed Monday. Its posted holiday hours: 31 Dec 17:00–24:00, 1 Jan 17:00–23:00.",ih:"Smoked beetroot, cauliflower salad or vegan tacos: the vegetarian dishes a diner listed in mid-December.",vz:"Whatever came off the boat and the grill that day.",go:"Uber or taxi there. InDrive or a taxi back, 300–400 MXN cash.",b:"Request form on its site. Book now for this week.",u:"https://hartwoodtulum.com/reservation",ul:"Reservation form",m:"Hartwood Tulum"},
ziggys:{n:"Ziggy's",k:"dinner",t:"Dinner on the sand with live music. The menu marks its plant dishes.",c:"730–1,000 MXN each",w:"Beach road km 7.5 · 15–25 min ride",h:"Daily 7:00–22:30",ih:"Jackfruit al pastor tetela 310, roasted broccoli with sikil pak, oven-roasted vegetables 420.",vz:"Catch of the day 590, octopus 650, short rib 760.",go:"Uber or taxi there. InDrive or a taxi back, 300–400 MXN cash.",b:"+52 984 871 1145",u:"https://ziggybeachtulum.com",m:"Ziggy's Tulum"},
/* ---- breakfast and coffee ---- */
kibok:{n:"Ki'bok Coffee",sn:"Ki'bok",k:"cafe",open:"07:00",t:"The earliest good coffee on the main street.",c:"200–300 MXN each",w:"Centro · 9 min walk",h:"Daily 7:00–23:00",ih:"Coffee with almond, soy or coconut milk. The kitchen is mostly eggs; guacamole is on the menu.",vz:"Huevos rancheros, enchiladas, French toast.",m:"Ki'bok Coffee Tulum"},
delcielo:{n:"DelCielo",k:"cafe",open:"08:00",t:"Breakfast with clearly marked vegan and vegetarian dishes.",c:"200–300 MXN each",w:"Centro · 13 min walk",h:"Daily 8:00–14:00",ih:"The marked vegan plates and the bowls. Coffee with house-made coconut milk or almond milk.",vz:"Eggs every way and a full breakfast menu.",m:"DelCielo Tulum"},
botanica:{n:"Botánica Garden Café",sn:"Botánica",k:"cafe",open:"08:00",t:"Breakfast in a garden.",c:"200–300 MXN each · cash only",w:"Centro · 16 min walk",h:"Daily 8:00–15:00",ih:"Oat-milk latte, avocado toast, hummus, pita pizza: the vegan orders reviewers name.",m:"BOTÁNICA Garden Café Tulum"},
liefs:{n:"Breakfast at Liefs",sn:"Liefs",k:"cafe",open:"08:30",t:"A plant-based café with a swing out front. The one breakfast place that posts its hours for New Year's Day.",c:"100–400 MXN each",w:"Av. Cobá Sur · 5 min ride",h:"Daily 8:30–21:30, and it posts the same hours for 1 January.",ih:"Everything. Coffee is made with coconut milk, a regular wrote this year. Waffles, bowls, the BLT.",vz:"No meat here. Waffles, the BLT, the iced coconut coffee.",m:"Liefs Tulum"},
hoja_am:{n:"Breakfast at La Hoja Verde",ph:"hoja",sn:"La Hoja Verde",k:"cafe",open:"09:30",t:"Mexican breakfasts at a vegetarian and vegan café in the middle of town. It opens late.",c:"200–300 MXN each · cash only",w:"Centro · 7 min walk",h:"9:30–21:30. Closed Tuesday.",ih:"Chickpea omelette 160, chilaquiles, the bowls. Order juice over coffee: reviews that mention almond milk are four or more years old, and no recent one does.",vz:"No meat here. Eggs, chilaquiles, pizzas at 180.",m:"La Hoja Verde Tulum"},
/* ---- lunch ---- */
rincon:{n:"El Rincón Chiapaneco",sn:"Rincón Chiapaneco",k:"lunch",t:"A local kitchen where lunch costs very little.",c:"100–200 MXN each · pesos only",w:"Centro · 9 min walk",h:"8:30–22:00. Closed Sunday.",ih:"It has a vegetarian taco, by a review from last year. Say sin queso, sin crema.",vz:"Tacos and the set lunch.",m:"El Rincón Chiapaneco Tulum"},
bajon:{n:"El Bajón Vegan Tacos",sn:"El Bajón",k:"lunch",t:"A street-corner taquería where every taco is vegan.",c:"100–200 MXN each",w:"Centro · 9 min walk",h:"13:00–21:40, to 01:00 on Saturday. Closed Sunday.",ih:"Everything. It is the one taco stand where nothing needs checking.",vz:"No meat here. Every taco is plant-based.",m:"El Bajon Vegan Tacos Tulum"},
aguachiles:{n:"Los Aguachiles",k:"lunch",t:"A seafood palapa in town, for a lunch where VZ gets the better half of the menu.",c:"300–400 MXN each",w:"Centro · 13 min walk",h:"Daily 12:00–20:00",ih:"One dish: the tempura cauliflower tacos, the vegetarian order diners name, most recently in January. Ask for them without the mayo.",vz:"Aguachile and the rest of the seafood menu.",m:"Los Aguachiles Tulum"},
eufemia:{n:"La Eufemia",k:"lunch",t:"Tacos and beers with your feet in the sand. No cover and no minimum.",c:"200–300 MXN each · cash only",w:"Beach road km 5 · 15 min ride",h:"Daily 11:00–19:00",ih:"The mushroom taco and the veggie taco, both vegan by a diner's review from May.",vz:"Fish and shrimp tacos, ceviche.",go:"Uber there. Coming back, walk ten minutes north toward the park gate and call Uber from there, or bid on InDrive.",img:"beachroad",alt:"Beach on the Tulum hotel strip",m:"Taquería la Eufemia Tulum"},
rawlove:{n:"Raw Love Café",sn:"Raw Love",k:"lunch",t:"A vegan café on the beach road: smoothie bowls, raw plates, coffee.",c:"Up to 400 MXN each · cash only",w:"Beach road km 5.5 · 15 min ride",h:"Daily 9:00–17:00",ih:"Everything. Diners name the smoothie bowls, pad thai and avocado toast.",vz:"No meat here. Bowls, zucchini alfredo, chocolate cake.",go:"Uber there. Coming back, bid on InDrive or walk north toward the park gate.",m:"Raw Love Café Tulum"},
mezz_lunch:{n:"Lunch at Mezzanine",sn:"Mezzanine",k:"lunch",open:"12:00",t:"The lunch on the public-beach side with vegan dishes on the menu, on a cliff over the water.",c:"240–360 MXN a dish",w:"Beach road km 3.5 · 10–15 min ride",h:"Lunch menu from 12:00",ih:"Vegan avocado tacos 240, vegan coconut ceviche 250, guacamole 250, tofu curry about 350.",u:"https://mezzaninetulum.com/restaurant",m:"Mezzanine Tulum"},
/* ---- bars ---- */
guarida:{n:"La Guarida",k:"bar",t:"Rooftop cocktails and live music a short walk from the hotel.",c:"Drinks 180–300 MXN",w:"Centro · 6 min walk",h:"Daily 11:00–01:30. Closed 1 January.",m:"La Guarida Tulum"},
batey:{n:"Batey",k:"bar",t:"A mojito bar in Centro with freshly pressed cane juice and live music most nights.",c:"Drinks 80–150 MXN, no cover",w:"Centro · 7 min walk",h:"Mon–Sat 7:00–01:00. Closed Sunday.",m:"Batey Mojito Guarapo Bar Tulum"},
santino:{n:"Santino Bar",sn:"Santino",k:"bar",t:"A live-music bar on the main street that stays open the latest.",w:"Av. Tulum · 7 min walk",h:"Daily 18:00–03:00",m:"Santino Bar Tulum"},
palma:{n:"Salsa night at Palma Central",sn:"Salsa night",k:"bar",t:"A food-truck yard with a stage. Tuesday has a salsa lesson, a live band and a fire show.",c:"200–300 MXN each with food. Bring 100 for the Tuesday cover.",w:"Av. Kukulkán · 15 min walk or a short ride",h:"17:00–23:00. Closed Wednesday.",ih:"Food trucks: walk the row and ask.",m:"Palma Central Tulum"},
/* ---- beach ---- */
jaguar_beach:{n:"Jaguar Park beach",sn:"Beach",k:"beach",t:"The widest public sand in Tulum: Playa Paraíso, Pescadores and Santa Fe.",c:"Free on foot or by bike. Carry 100 MXN in case the gate charges.",w:"25–30 min by bike · 10 min by car",go:"Bike down Av. Cobá to the park gate, then ten more minutes to Playa Paraíso. Or Uber for 50–90 MXN each way; it picks up on this side.",x:[["Bring","Towel, hat and water. There is no free shade and no public changing room."],["Leave by","17:00 if you cycled. Rental bikes have no lights."]],img:"beach",alt:"Beach and palms at Tulum",m:"Playa Paraíso Tulum"},
pool:{n:"The hotel pool",sn:"Pool",k:"beach",t:"An afternoon swim and a break back at the hotel.",c:"Free",w:"At the hotel"},
/* ---- ruins and town ---- */
ruins_am:{n:"Tulum ruins at opening",sn:"Tulum ruins",k:"see",at:"08:00",t:"Be at the gate for 8:00 and the clifftop is nearly empty. Tour buses arrive late morning.",c:"265 MXN, plus 20 for the cart",w:"Jaguar Park · 10 min ride",h:"8:00–17:00, last entry 15:30",go:"Uber to the main entrance, 60–90 MXN. The electric cart from there takes 5–8 minutes.",x:[["Tickets","Three fees at the official window: 100 park, 65 national park, 100 ruins. Carry pesos."],["Not allowed in","Single-use plastic bottles, food, tripods, drones."],["Allow","1 to 1.5 hours"],["Coffee first","Ki'bok opens at 7:00. Everywhere else opens at 8:00 or later, so plan on brunch after."]],img:"ruins",alt:"El Castillo at the Tulum ruins, above the sea",m:"Zona Arqueológica de Tulum"},
loop:{n:"A walk through Centro",sn:"Centro walk",k:"see",t:"From the hotel to the town square, then down Centauro Sur to Parque Dos Aguas.",c:"Free",w:"Centro · 30–45 min walk",x:[["After dark","Stay on the lit main streets, within two or three blocks of Av. Tulum."],["Snack carts","Marquesitas come filled with Edam cheese unless you ask for one without."]],img:"town",alt:"Av. Tulum, the main street, from above"},
palma_yard:{n:"A walk to Palma Central",ph:"palma",sn:"Palma Central",k:"see",t:"A food-truck yard with a stage, fifteen minutes on foot. Somewhere to aim an evening walk at.",c:"Free to walk in",w:"Av. Kukulkán · 15 min walk",h:"9:00–13:00 and 17:00–23:00. Closed Wednesday.",ih:"Food trucks: walk the row and ask.",m:"Palma Central Tulum"},
/* ---- cenotes and snorkelling ---- */
casa_cenote:{n:"Casa Cenote",k:"swim",t:"An open channel through mangroves that runs to the sea. Wide, shallow and easy to snorkel side by side.",c:"150–250 MXN each to snorkel, by this year's guides. Cash only.",w:"Tankah · 15 min ride north",h:"9:00–17:00",go:"Uber or taxi to the door.",x:[["Mask","VZ has a snorkel for IH but no spare mask. Hire one here for about 50 MXN."],["Cameras","One guide reports 100 MXN extra for a GoPro."],["For VZ","Divers pay 500 MXN here. It is not one of her dive sites this week."]],img:"casa",alt:"A snorkeller in the mangrove channel at Casa Cenote",m:"Casa Cenote Tulum"},
gran:{n:"Gran Cenote",k:"swim",t:"Caverns, a boardwalk and small turtles, five kilometres from town. Mask and snorkel come with the ticket.",c:"500 MXN each, cash only",w:"Cobá road · 10 min ride",h:"Opens 8:00. Last entry about 16:15.",go:"Uber or taxi there, 5 km out the Cobá road. Ask the driver to come back, or have the gate call a taxi.",x:[["Included","Life jacket, mask and snorkel, by a visitor in mid-December. A locker is 30 MXN."],["When","Right at 8:00. A visitor found it crowded by 8:30."]],img:"gran",alt:"Gran Cenote, clear water under a limestone overhang",m:"Gran Cenote Tulum"},
taakbiha:{n:"Cenote Taak Bi Ha",sn:"Taak Bi Ha",k:"swim",t:"A quiet cavern full of stalactites on the Dos Ojos park road. No tour needed and few people.",c:"350 MXN each in cash. Cards cost 15% more.",w:"Parque Dos Ojos · 25 min ride north",h:"Daily 9:30–17:00",go:"Taxi or Uber. Turn in at the Dos Ojos gate and keep going past the main cenote.",x:[["Included","A life jacket. There are no masks to hire, so IH needs one before going."],["For VZ","It is on her booking cart as a possible Tuesday dive."]],m:"Cenote Taak Bi Ha"},
zacil:{n:"Cenote Zacil-Ha",sn:"Zacil-Ha",k:"swim",t:"The easy one: an open pool cenote with jumping platforms, places to sit and a restaurant.",c:"400 MXN each, by a visitor in early December",w:"Cobá road km 8 · 12 min ride",h:"Daily 10:00–18:00",x:[["Good for","A swim and a sit. There is less to see underwater than at Gran Cenote or Casa Cenote."]],m:"Cenote Zacil-Ha Tulum"},
snorkel_day:{n:"Dos Ojos, then Casa Cenote",sn:"Dos Ojos + Casa Cenote",k:"swim",at:"08:30",t:"Two cenote snorkels in one day: a cavern while it is empty, then the open mangrove channel.",c:"About 700–1,300 MXN each",w:"Highway 307 north",x:[["Gear","VZ has a snorkel for IH but no spare mask. Dos Ojos hires them for 100–200 MXN."],["For VZ","Dos Ojos is one of her Thursday dive sites, so this repeats it from the surface."]],s:[["07:45","Taxi or Uber to the Dos Ojos gate. The colectivo leaves you a 1–2 km walk from it."],["08:30","Dos Ojos, before groups arrive around 10:30. 400 MXN to swim with a life jacket, or about 800 guided with the Bat Cave. Cash."],["11:00","Ride back toward Tulum to Casa Cenote."],["13:00","Lunch, then a ride to town."]],m:"Cenote Dos Ojos"},
bike_cenotes:{n:"Gran Cenote and Calavera by bike",sn:"Cenotes by bike",k:"swim",at:"07:30",t:"Gran Cenote before the vans arrive, then Calavera's jump holes on the way home.",c:"About 1,000 MXN all in",w:"Cobá road · 10 km of riding in total",x:[["Gran Cenote","500 MXN, cash only. Life jacket, mask and snorkel are included; a locker is 30. A visitor paid this in mid-December."],["Calavera","9:30–17:30. 250–300 MXN."],["Bike","100–250 MXN a day with a lock."]],s:[["Eve","Rent a bike with a lock."],["07:30","Ride 5 km out the Cobá road."],["08:00","Gran Cenote at opening."],["10:00","Back 2 km to Cenote Calavera."],["11:30","Home for lunch."]],img:"gran",alt:"Gran Cenote, clear water under a limestone overhang",m:"Gran Cenote Tulum"},
akumal:{n:"Snorkel with turtles at Akumal",sn:"Akumal turtles",k:"swim",at:"07:30",t:"Green turtles graze the bay all year. Be in the water between 8:00 and 10:00.",c:"About 1,000 MXN all in",w:"25 km north · 20–30 min by colectivo",go:"Playa-bound colectivo from the terminal, about 50 MXN. Get off at Akumal and walk down from the highway.",x:[["Guide","Required inside the turtle zone: 700 MXN at Akumal Dive Center or 750 at Akumal Dive Shop, gear included."],["Avoid","The touts in the car park. Pay only at a dive shop or the posted booth."]],img:"akumal",alt:"A green sea turtle at Akumal",m:"Akumal Dive Center"},
/* ---- day trips ---- */
muyil:{n:"Muyil ruins and the Sian Ka'an canal float",sn:"Muyil float",k:"trip",tag:"VZ's plan",at:"09:00",covers:["brunch","after"],t:"Small ruins in the jungle, a boardwalk to the lagoon, then drifting down a canal the Maya dug.",c:"About 1,500 MXN each, in cash",w:"25 km south · about 4 hours door to door",h:"Ruins daily 8:00–17:00",x:[["Costs","Ruins 145. Reserve and boardwalk about 225–275. Boat and float 1,000–1,200 each; the lower price needs a full boat of six."],["Bring","Small notes, water shoes, rash guard, hat, dry bag, towel. No sunscreen in the canal."],["Breakfast","DelCielo and Botánica open at 8:00, Ki'bok at 7:00."]],s:[["09:00","Southbound colectivo toward Felipe Carrillo Puerto, about 50 MXN. Ask at the ADO desk for the stand and say Muyil, zona arqueológica."],["09:30","The ruins, about an hour."],["10:30","Boardwalk through the forest to the lagoon, with the lookout tower."],["11:00","Boat across the lagoons, then the float. Boats leave when full."],["14:00","Flag a northbound colectivo on the highway."]],img:"muyil",alt:"El Castillo pyramid at Muyil",m:"Zona Arqueológica de Muyil"},
coba_loop:{n:"Cobá, then Valladolid, home by bus",sn:"Cobá + Valladolid",k:"trip",tag:"VZ's plan",at:"07:00",covers:["brunch","after"],t:"Climb the pyramid at Cobá, lunch and a cenote swim in Valladolid, and the evening bus back.",c:"About 1,500–1,800 MXN each, half of it one taxi",w:"West into Yucatán · a full day",x:[["The gap","No bus or colectivo runs from Cobá to Valladolid. It is a 60 km taxi; agree the fare before you get in."],["Cobá","Opens 8:00. 330 MXN in cash. Bike hire 80–100. You can climb Nohoch Mul again, by a wooden staircase."],["Time zone","Valladolid is one hour behind Tulum."],["For IH in Valladolid","Le Kaat on Calzada de los Frailes and Elela by the convent are near-vegan cafés."]],s:[["07:00","Cobá colectivo from Av. Tulum by the ADO terminal, 60–80 MXN, 45 minutes. It leaves when full."],["08:30","Cobá ruins by rented bike, Nohoch Mul first."],["11:30","Taxi to Valladolid, or turn back to Tulum and call it a day."],["12:30","Valladolid: lunch, a swim in Cenote Zací (150 MXN, cash), the square, the convent."],["16:00","ADO bus to Tulum, 180 MXN, arriving 18:30 Tulum time. Later buses at 17:22 and 19:22."]],img:"valladolid",alt:"San Servacio church in Valladolid",m:"Zona arqueológica de Cobá"},
coba_only:{n:"Cobá and back",sn:"Cobá",k:"trip",at:"07:30",covers:["brunch"],t:"Bigger ruins in the forest, without the taxi leg. Pyramid, lunch by the lagoon, home for a nap.",c:"About 600–800 MXN each",w:"45 min inland",x:[["Cobá","Opens 8:00. 330 MXN in cash. Bike hire 80–100."],["Getting back","Return times are posted at the restaurant opposite the entrance. A taxi to Tulum is 400–600 MXN."]],s:[["07:30","Cobá colectivo from Av. Tulum by the ADO terminal, 60–80 MXN."],["08:30","Ruins by bike. Climb Nohoch Mul."],["11:30","Lunch by the lagoon."],["13:30","Colectivo or taxi back to Tulum."]],img:"coba",alt:"A round temple in the forest at Cobá",m:"Zona arqueológica de Cobá"},
/* ---- classes ---- */
holistika:{n:"Yoga at Holistika",sn:"Yoga",k:"class",at:"09:00",t:"Open-air yoga halls in the jungle, with a vegetarian and vegan restaurant for lunch after.",c:"350 MXN a class",w:"La Veleta · 10 min ride",ih:"Tierra, the restaurant on site, is fully vegetarian and vegan.",b:"Walk in, or book the same day on its class page.",u:"https://web.bewe.co/holistika-tulum/classes",ul:"Class schedule",x:[["Mon 28","08:00 Ashtanga Vinyasa · 09:00 Vinyasa · 10:30 Power Yoga"],["Tue 29","08:00 Pilates · 09:00 Vinyasa or Kundalini · 10:30 Power Yoga"],["Thu 31","09:00 Power into 2027 · 10:30 closing yoga with live music (300)"]],m:"Holistika Tulum"},
temazcal:{n:"Temazcal at Holistika",sn:"Temazcal",k:"class",at:"17:30",t:"Two hours in a stone sweat lodge with hot rocks, steam and chanting.",c:"1,350 MXN each",w:"La Veleta · 10 min ride",h:"Fri 1 Jan at 17:30",vz:"The right day for a diver: a full day after her last dive and nothing the next morning.",b:"Its class page. There were plenty of places on 26 Dec.",u:"https://web.bewe.co/holistika-tulum/classes",ul:"Book",x:[["Bring","Swimwear, towel, water. Eat lightly first."]],m:"Holistika Tulum"},
rivera:{n:"Cooking class at Rivera Kitchen",sn:"Cooking class",k:"class",at:"16:00",covers:["dinner"],t:"Three hours making tortillas, salsas, guacamole and tacos in a home kitchen, then eating them. It is dinner too.",c:"1,700 MXN each, everything included",w:"Pickup in town",h:"Tue 29, 16:00–19:30",ih:"Vegetarian and vegan on request. Say no dairy when you book.",b:"WhatsApp +52 985 808 2055, or Airbnb. Free to cancel until 24 hours before.",u:"https://riverakitchentulum.com"},
/* ---- New Year's Eve ---- */
nye_town:{n:"New Year’s Eve in Centro",sn:"Centro",k:"nye",t:"After dinner in town: live music and a midnight toast at Batey, a mojito bar in Centro.",c:"About US$15–25 each",w:"Centro · all on foot",x:[["Fireworks","Tulum has no public display."],["If Batey is full","La Guarida's rooftop is two blocks away and open to 01:30."]],s:[["22:00","Walk the loop and buy twelve grapes each for midnight."],["23:00","Batey for the band and the toast."],["00:30","Walk home."]],m:"Batey Mojito Guarapo Bar Tulum"},
nye_pandora:{n:"Pandora at Blue Venado",sn:"Pandora",k:"nye",tag:"From your texts",t:"The US$28 beach party. It is in Tulum, at the near end of the beach road, and it ends at 01:00.",c:"575 MXN each, entry only",w:"Beach road km 3.5 · 10–15 min ride",h:"18:00–01:00",go:"Uber there. Leave by 00:15 to beat the closing rush; this end of the road is where Uber still comes.",b:"Buy by Wed 30. 18 and over, bring ID.",u:"https://www.logintkt.com/eventos/pandora-new-year-s-eve-exodus-sessions-tulum-blue-venado-beach-club-2026-12-31/3s55kkhvz",ul:"Ticket page"},
nye_holistika:{n:"New Year at Holistika",sn:"Holistika",k:"nye",covers:["dinner"],t:"A buffet dinner and celebration from 22:00 at its vegetarian restaurant. The gentlest way to see midnight.",c:"1,100 MXN each",w:"La Veleta · 10 min ride",ih:"The whole buffet is vegetarian or vegan. Check each dish for dairy.",vz:"No meat on the buffet.",u:"https://web.bewe.co/holistika-tulum/classes",ul:"Book",m:"Holistika Tulum"},
nye_dinner:{n:"New Year's Eve dinner on the beach road",sn:"Beach-road dinner",k:"nye",covers:["dinner"],t:"If the night should be a meal and not a party.",c:"3,800–4,400 MXN each",w:"Beach road km 7.5–10",go:"Book a driver both ways, or leave before 23:00.",x:[["Wild, km 10","4,120 MXN with tax and service, prepaid. It states a vegetarian option."],["Hartwood, km 7.6","Open 17:00–24:00 tonight. Vegetarian dishes: smoked beetroot, cauliflower salad, vegan tacos."],["Ziggy's, km 7.5","3,800 MXN plus 15%. Four courses and a live band. No vegetarian main listed."]],u:"https://wildtulum.com/new-years-eve-2026",ul:"Wild's New Year menu"},
nye_zamna:{n:"Zamna on the Beach",sn:"Zamna",k:"nye",tag:"From your texts",t:"A 900-person beach party at the far south end, 18:00 to about 06:00. The most expensive ticket of the lot.",c:"US$70 each, entry only",w:"Beach road km 9.5 · 20–25 min ride, far more on the night",go:"Uber does not pick up this far south. Book a driver both ways.",u:"https://zamnafestival.com/events/december-31st-new-years-eve",ul:"Ticket page"}
};

var KINDS=[["dive","VZ's dives"],["dinner","Dinner"],["cafe","Breakfast and coffee"],["lunch","Lunch"],["bar","Bars and music"],["beach","Beach and pool"],["see","Ruins and town"],["swim","Cenotes and snorkelling"],["trip","Day trips"],["class","Classes"],["nye","New Year's Eve"]];

/* Slot fields: id, label, time (HH:MM), who ("IH", "VZ" or "both"), opts (first is the suggestion),
   optional (starts unpicked), times (start time for one option on this day). */
var DAYS=[
{id:"sun27",dow:"Sun",date:"27",long:"Sunday 27 December",ymd:[2026,12,27],title:"Arrival in Tulum",dive:true,
 lines:[["VZ","Dives Zapote and Kin Ha from 9:00, then rides from Playa del Carmen to Tulum."],["IH","Lands in the evening. Dinner, then a walk or a drink only if you both feel like it."]],
 note:"Keep the evening short: VZ dives at 8:00 on Monday. Closed on Sundays: Batey, El Rincón Chiapaneco and El Bajón.",
 slots:[
 {id:"dive",label:"VZ's dive",time:"09:00",who:"VZ",opts:["dive_sun"]},
 {id:"dinner",label:"Dinner",time:"19:30",who:"both",opts:["negro","chiapaneca","cham","wang","mestixa","coqueta","hoja","liefs_pm"]},
 {id:"walk",label:"Evening walk",time:"21:00",who:"both",optional:true,opts:["loop","palma_yard"]},
 {id:"drink",label:"Drinks",time:"21:30",who:"both",optional:true,opts:["guarida","santino"]}]},
{id:"mon28",dow:"Mon",date:"28",long:"Monday 28 December",ymd:[2026,12,28],title:"A beach day for one",dive:true,
 lines:[["VZ","Dives Dreamgate and Angelita from 8:00. Back between 14:00 and 15:00."],["IH","Solo until mid-afternoon: a late breakfast, the beach, lunch above the water."]],
 note:"Closed on Mondays: Taquería La Chiapaneca and Hartwood. VZ dives again at 8:00 on Tuesday.",
 slots:[
 {id:"dive",label:"VZ's dive",time:"08:00",who:"VZ",opts:["dive_mon"]},
 {id:"breakfast",label:"Breakfast",time:"07:00",who:"IH",opts:["hoja_am","delcielo","botanica","liefs","kibok"]},
 {id:"morning",label:"Morning",time:"10:30",who:"IH",opts:["jaguar_beach","akumal","holistika","bike_cenotes"]},
 {id:"midday",label:"Lunch",time:"13:00",who:"IH",opts:["mezz_lunch","rawlove","eufemia","bajon","rincon","aguachiles"]},
 {id:"after",label:"Afternoon",time:"15:30",who:"both",opts:["pool","loop"]},
 {id:"dinner",label:"Dinner",time:"19:30",who:"both",opts:["cham","wang","mestixa","coqueta","negro","hoja","liefs_pm","mezzanine"]},
 {id:"drink",label:"Drinks",time:"21:30",who:"both",optional:true,opts:["batey","guarida","santino"]}]},
{id:"tue29",dow:"Tue",date:"29",long:"Tuesday 29 December",ymd:[2026,12,29],title:"Turtles, then salsa if you like",dive:true,
 lines:[["VZ","Dives Kukulkan and Little Brother from 8:00. Back between 14:00 and 15:00. No dive tomorrow."],["IH","Solo until mid-afternoon: turtles at Akumal, then lunch in town."]],
 note:"Closed on Tuesdays: La Hoja Verde and Wang. Only Ki'bok is open before the 7:30 colectivo, which is why it is today's breakfast.",
 slots:[
 {id:"dive",label:"VZ's dive",time:"08:00",who:"VZ",opts:["dive_tue","dive_tue_b"]},
 {id:"breakfast",label:"Breakfast",time:"07:00",who:"IH",opts:["kibok","delcielo","botanica","liefs"]},
 {id:"morning",label:"Morning",time:"07:30",who:"IH",opts:["akumal","jaguar_beach","holistika","bike_cenotes"]},
 {id:"midday",label:"Lunch",time:"12:30",who:"IH",opts:["rincon","chiapaneca","bajon","aguachiles","eufemia","rawlove"]},
 {id:"after",label:"Afternoon",time:"15:00",who:"both",opts:["pool","rivera","loop"]},
 {id:"dinner",label:"Dinner",time:"19:30",who:"both",opts:["coqueta","negro","cham","mestixa","tu","liefs_pm","burrito"]},
 {id:"evening",label:"After dinner",time:"21:00",who:"both",optional:true,opts:["palma","batey","guarida","santino"]}]},
{id:"wed30",dow:"Wed",date:"30",long:"Wednesday 30 December",ymd:[2026,12,30],title:"The land day: ruins together",
 lines:[["both","Together all day, no diving. Tulum ruins at opening, brunch in a garden, then the beach."]],
 note:"Nothing confirms that the ruins or the Muyil boats keep their usual hours on New Year's Day, which is why the land day is today. Palma Central is closed on Wednesdays.",
 slots:[
 {id:"day",label:"Ruins",time:"08:00",who:"both",opts:["ruins_am","muyil","coba_only","coba_loop"]},
 {id:"brunch",label:"Brunch",time:"10:30",who:"both",opts:["botanica","delcielo","liefs","hoja_am","kibok"]},
 {id:"after",label:"Afternoon",time:"13:30",who:"both",opts:["jaguar_beach","pool","gran","zacil"]},
 {id:"dinner",label:"Dinner",time:"19:30",who:"both",opts:["wang","chiapaneca","mestixa","cham","coqueta","hoja","burrito","negro"]},
 {id:"drink",label:"Drinks",time:"21:30",who:"both",optional:true,opts:["batey","guarida","santino"]}]},
{id:"thu31",dow:"Thu",date:"31",long:"Thursday 31 December",ymd:[2026,12,31],title:"New Year’s Eve",dive:true,
 lines:[["VZ","Dives the Barbie Line at Dos Ojos, then Carwash. Back around 14:00."],["IH","Not on the dive trip. Breakfast, the year's last yoga class, vegan tacos, then a rest before the night."]],
 note:"In town tonight, ask the price per person before you sit down: some places run a set menu. Hartwood posts 17:00–24:00.",
 slots:[
 {id:"dive",label:"VZ's dive",time:"08:00",timeLabel:"Morning",who:"VZ",opts:["dive_thu"]},
 {id:"breakfast",label:"Breakfast",time:"07:00",who:"IH",opts:["delcielo","botanica","liefs","hoja_am","kibok"]},
 {id:"morning",label:"Morning",time:"10:30",who:"IH",times:{holistika:"10:30"},opts:["holistika","jaguar_beach","akumal","bike_cenotes"]},
 {id:"midday",label:"Lunch",time:"13:00",who:"IH",opts:["bajon","chiapaneca","rincon","aguachiles","eufemia"]},
 {id:"after",label:"Afternoon",time:"15:00",who:"both",opts:["pool","loop"]},
 {id:"dinner",label:"Dinner",time:"19:30",who:"both",opts:["mestixa","negro","tu","cham","coqueta","hoja","liefs_pm"]},
 {id:"nye",label:"New Year's Eve",time:"21:30",who:"both",opts:["nye_town","nye_pandora","nye_holistika","nye_dinner","nye_zamna"]}]},
{id:"fri1",dow:"Fri",date:"1",long:"Friday 1 January",ymd:[2027,1,1],title:"New Year’s Day: the cenote snorkel",
 lines:[["both","Together all day, no diving. A late breakfast, then snorkelling a cenote side by side."]],
 note:"New Year's Day. Liefs and Hartwood post holiday hours and La Guarida posts that it is closed. Every other place shows its usual hours with Google's warning that they may differ, so message the cenote and Ukami before you ride out.",
 slots:[
 {id:"breakfast",label:"Late breakfast",time:"09:30",who:"both",opts:["liefs","delcielo","botanica","hoja_am","kibok"]},
 {id:"day",label:"Cenote snorkel",time:"11:00",who:"both",opts:["casa_cenote","gran","taakbiha","snorkel_day","zacil","muyil","akumal"]},
 {id:"late",label:"Late afternoon",time:"17:00",who:"both",opts:["pool","temazcal","loop"]},
 {id:"dinner",label:"Last dinner",time:"20:00",who:"both",opts:["ukami","mezzanine","arca","hartwood","ziggys","liefs_pm","negro","mestixa"]},
 {id:"drink",label:"Drinks",time:"22:00",who:"both",optional:true,opts:["santino","batey"]}]},
{id:"sat2",dow:"Sat",date:"2",long:"Saturday 2 January",ymd:[2027,1,2],title:"Departure day",
 lines:[["both","Pack up and check out. Nothing is planned."]],note:"",slots:[]}
];

var TODO=[
{id:"nye",b:"Choose New Year's Eve by Wed 30",p:"Nothing is bought. The 575 MXN Pandora ticket is the only cheap one that could sell out."},
{id:"tue",b:"Check Tuesday's dive sites with VZ",p:"Her emailed plan says Kukulkan and Little Brother. Her booking cart showed Taak Bi Ha and Taak Be Luum. Both are on Tuesday's card."},
{id:"mask",b:"A mask for IH",p:"VZ is bringing a snorkel but has no spare mask. Gran Cenote includes one and Casa Cenote hires them for about 50 MXN. Taak Bi Ha has none."},
{id:"driver",b:"Save one taxi driver's WhatsApp on day one",p:"VZ's idea. Apps stop answering on the beach road at night."},
{id:"cash",b:"Pesos in small notes",p:"Cenotes, colectivos, Cobá, the Muyil boats, La Hoja Verde, Botánica, Rincón Chiapaneco and La Eufemia take cash only."},
{id:"splurge",b:"Reserve the last dinner",p:"Ukami on OpenTable for Fri 1 Jan, or Hartwood, which posts 17:00–23:00 that night."},
{id:"class",b:"Book the cooking class, if you want it",p:"Rivera Kitchen, Tue 29 at 16:00. Say vegetarian and no dairy."},
{id:"sun",b:"Small sport sunscreen for VZ",p:"She asked IH to pick one up. None is allowed in cenotes or the canal, so pack a rash guard and a hat too."},
{id:"jan1",b:"On the 31st, message Friday's places",p:"Casa Cenote and Ukami show their usual hours for 1 Jan with Google's warning that they may differ."}
];

var KNOW=[
{h:"Getting around",rows:[
["Uber and InDrive work in town","Centro, Aldea Zama, La Veleta and the Jaguar Park beaches are covered. A ten-minute ride is about 70 MXN."],
["The beach road is one-way for apps","Uber drops you on the hotel strip but rarely collects there. Bid 300–400 MXN cash on InDrive, or have the restaurant call a taxi. Request the car on the venue's Wi-Fi."],
["Taxis have no meters","Agree the price before getting in and pay cash. Centro to the ruins is about 90 MXN, Centro to the middle of the beach road about 300."],
["Bikes","100–250 MXN a day. Rentals rarely have lights, so be back by dark, and always lock to a rack."],
["Colectivos","Shared vans along Highway 307 and out to Cobá, 40–80 MXN, leaving when full. Ask at the ADO desk, two minutes from the hotel, which stand you need."],
["Valladolid is an hour behind","Bus tickets print local time at each end."]]},
{h:"Ordering without meat or dairy",rows:[
["Cheese and cream arrive by default","On tacos, enchiladas, corn, soups and beans. Say sin queso, sin crema when you order."],
["Beans","Refried beans are often made with lard. Whole pot beans, frijoles de la olla, are the safer ask."],
["Rice and soup","Red rice and many vegetable soups are cooked in chicken stock. Ask."],
["Usually safe","Guacamole, pico de gallo, table salsas, grilled cactus, mushrooms, squash blossom, huitlacoche, fried plantain, corn tortillas."]]},
{h:"Say it",cls:"say",rows:[
["Soy vegetariano y no como lácteos.","I'm vegetarian and I don't eat dairy."],
["Sin queso, sin crema, sin mantequilla, por favor.","No cheese, cream or butter, please."],
["¿Tiene leche de almendra o de avena?","Do you have almond or oat milk?"],
["¿Los frijoles llevan manteca?","Are the beans made with lard?"],
["¿Lleva carne, pollo, pescado o caldo?","Does it have meat, chicken, fish or stock in it?"],
["¿Me puede preparar arroz, frijoles y guacamole?","Could you make me rice, beans and guacamole?"],
["Sin hielo, por favor.","No ice, please."],
["¿Cuánto es por persona esta noche?","How much is it per person tonight?"],
["¿Cuánto me cobra al centro, cerca de la terminal ADO?","How much to the centre, near the ADO terminal?"]]},
{h:"Money",rows:[
["ATMs","Use machines inside banks or supermarkets. Scotiabank waives the withdrawal fee for Bank of America cards."],
["Bills","Read them before paying. Service of 15–20% is often already added, and paying in pesos beats the house dollar rate."]]},
{h:"Sea, sun and water",rows:[
["Seaweed","Low this week."],
["Mornings","20–23°C since the cold front on 24–25 Dec. Bring a layer for early starts and boat rides."],
["Daylight","Sunrise about 7:25, sunset about 18:20."],
["No sunscreen in fresh water","Not in cenotes or the Sian Ka'an canal, even the biodegradable kind. Wear a rash guard and a hat."],
["Drinking water","Bottled only, and no ice: IH's rule for the week."]]},
{h:"For VZ, diving",rows:[
["Diving with a cold","DAN, the divers' medical network, says not to dive congested and to wait until you can equalise easily on land. Decongestants can wear off at depth. Tell the guide, and call a descent off if equalising gets hard."],
["Heat after a dive","DAN advises putting off hot tubs and hot showers after diving. The temazcal belongs on 1 Jan."],
["Massage","Gentle is fine. For deep-tissue work wait 12–24 hours after the last dive."],
["Snorkelling on dive days","Floating on the surface is fine. Ask the guide before duck-diving deep after the day's scuba."]]},
{h:"Closed or moved",rows:[
["Moved","Burrito Amor is now only in La Veleta. Old maps still show Av. Tulum."],
["Closed","La Vegan Taquería, El Vegetariano Mar y Tierra, Cinco beach club, Mystika, Caribe Swing and the Naná rooftop. Encanto Cantina shows as temporarily closed."],
["Papaya Playa Project","A fire on 12–13 Dec burned six palapas."]]}
];

var CREDITS=[
["Tulum ruins","Carlos Delgado","CC BY-SA 3.0","Tulum - 01.jpg"],
["Tulum beach","Matthias Bethke","CC BY-SA 4.0","2006-07-28 Playa de Tulum.jpg"],
["Hotel-strip beach","eugene_o","CC BY 2.0","20230320 - Tulum - 5.jpg"],
["Gran Cenote","dronepicr","CC BY 2.0","Gran cenote Tulum (20767214144).jpg"],
["Casa Cenote","dronepicr","CC BY 2.0","Snorkeling in the Casa Cenote in Mexico (29725069898).jpg"],
["Cenote Carwash","Offthebeatonpath","CC BY-SA 4.0","Cenote Car Wash.jpg"],
["Cobá","eugene_o","CC BY 2.0","20230322 - Coba - 11.jpg"],
["Muyil","Pierre Selim Huard","CC BY 3.0","Muyil Castel (116304427).jpeg"],
["Valladolid","Adam Jones","CC BY-SA 2.0","Iglesia de San Gervasio - Valladolid - Yucatan - Mexico - 01.jpg"],
["Akumal turtle","Eden, Janine and Jim","CC BY 2.0","Green Sea Turtle, Akumal 2024.jpg"],
["Av. Tulum","Dennis Sylvester Hurd","CC BY 2.0","Tulum Big Street, Quintana Roo Mexico January 2021.jpg"]
];

return {P:P,KINDS:KINDS,DAYS:DAYS,TODO:TODO,KNOW:KNOW,CREDITS:CREDITS,
 CHECKED:"Hours are the ones each place posts on Google Maps, read on 26 December 2026. Food notes come from menus and from diners' reviews. Prices are in Mexican pesos unless marked US$."};
})();

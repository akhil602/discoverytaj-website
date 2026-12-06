import type { ItineraryStop } from "./types";

/**
 * General day plans for tours whose source listing gave only a line or two. They describe the sights and the shape of
 * the day, never fixed clock times, prices or vendors, so they stay true when the operator adjusts timings.
 * Applied in tours.ts by slug; a tour not listed here keeps its own itinerary.
 */
const s = (label: string, title: string, summary: string, stops: string[] = [], extra: Partial<ItineraryStop> = {}): ItineraryStop => ({ label, title, summary, stops, ...extra });
const FRIDAY = "The Taj Mahal is closed on Fridays, so on that day the plan is re-ordered around Agra's other monuments.";

export const itineraryFills: Record<string, ItineraryStop[]> = {
  "delhi-night-view-tour": [
    s("Early evening", "Pick-up and the ride in", "Your guide meets you at your hotel at dusk and sets the plan for the next four hours. As the traffic thins and the street lights come on, you glide into the broad, tree-lined avenues of Lutyens' Delhi, with stories of how the British built a new capital here a century ago.", ["Hotel pick-up", "Lutyens' Delhi"]),
    s("Evening", "Rashtrapati Bhavan and Rajpath", "Stop at the best vantage points for the floodlit presidential residence and the sandstone North and South Blocks. Your guide explains the architecture, from the great dome to the Mughal-inspired gardens, and why this stretch of road is the ceremonial heart of the country.", ["Rashtrapati Bhavan", "Rajpath", "North and South Blocks"]),
    s("Night", "India Gate", "Walk the lawns around the 42-metre war memorial, glowing against the night sky. The names of thousands of soldiers are carved into its walls. Allow time for photographs, a cup of chai and the street snacks sold by the carts nearby, when the crowds and heat of the day have faded.", ["India Gate", "Amar Jawan Jyoti area"]),
    s("Late night", "Gurudwara Bangla Sahib", "Step inside the Sikh temple and sit by the sarovar, its golden dome reflected in the still water. Listen to the evening hymns and see the community kitchen that serves free meals to thousands of visitors every day. Cover your head and remove your shoes at the entrance; scarves are available at the gate.", ["Gurudwara Bangla Sahib", "Sarovar"]),
    s("Close", "Return to your hotel", "A relaxed drive back, with your guide pointing out the lit monuments you pass and answering any questions about what to see in Delhi the next day.", ["Hotel drop-off"]),
  ],
  "jaipur-night-view-tour": [
    s("Early evening", "Pick-up and the Pink City at dusk", "Your guide collects you from your hotel and drives into the old walled city as the sandstone turns from rose to amber. On the way you hear why Jaipur was painted pink in 1876 to welcome a royal guest, and how the city was planned on a grid long before most of India's cities.", ["Hotel pick-up", "Old walled city"]),
    s("Evening", "Hawa Mahal", "See the honeycombed, five-storey facade lit up from the street. Your guide explains how its 953 small screened windows let the women of the royal household watch the processions below without being seen, and how the cool air flowing through them gave the palace its name, the Palace of Winds.", ["Hawa Mahal", "Siredeori Bazaar"]),
    s("Evening", "Albert Hall Museum", "Photograph the Indo-Saracenic building, floodlit in the evening, from the gardens in front. Its domes, arches and pavilions blend Rajput, Mughal and Victorian styles, and the lit facade is one of the best-known night views in the city.", ["Albert Hall Museum", "Ram Niwas Garden"]),
    s("Night", "Night overlook and evening bazaars", "Pause at a viewpoint over the lit city, then walk the lively lanes for block-printed textiles, silver bangles, mojari shoes and spices. Stop for a hot chai or a sweet from a family-run shop, and let your guide steer you toward the stalls that are worth your time.", ["Night overlook", "Johari Bazaar", "Bapu Bazaar"]),
    s("Close", "Return to your hotel", "A relaxed drive back through the lit city, with suggestions for where to eat dinner and how to spend your next day in Jaipur.", ["Hotel drop-off"]),
  ],
  "agra-heritage-walking-tour": [
    s("Start", "Meet your guide in Old Agra", "Begin at the edge of the old city and learn how Agra grew around the Mughal court on the Yamuna. Your guide sets the scene with the story of the families, traders and craftsmen who followed the emperors here and stayed for generations.", ["Old Agra"]),
    s("Morning", "Historic mosques and havelis", "Walk narrow lanes past Mughal-era mosques, old havelis with carved doorways and family-run workshops that have stayed in the same hands for generations. Your guide shows you the details most visitors walk past, from latticework to painted ceilings.", ["Historic mosques", "Havelis", "Family workshops"]),
    s("Late morning", "Spice and local markets", "Move through the spice markets and bazaars, with time to look, smell and taste. Ask your guide about what you see: which spices go into which dish, which sweets Agra is known for and where locals shop.", ["Spice markets", "Local bazaars"]),
    s("Close", "Chai and goodbye", "Finish over a glass of chai with your guide, who can suggest where to eat, what to buy and what to see next in Agra, then walk you back to a point where your transport is waiting.", ["Chai stop"]),
  ],
  "agra-street-food-tuk-tuk-safari": [
    s("Start", "Meet your guide and board the tuk-tuk", "Your guide explains the plan and the food you will try, then you set off through Agra's busy streets in an open tuk-tuk. It is a lively way to see the city, with the breeze, the sounds and the smells of the lanes all part of the experience.", ["Tuk-tuk ride"]),
    s("Midday", "First tastes", "Sample the local favourites Agra is known for, such as chaat, bedai with spicy potato curry, jalebi and petha, at stalls your guide trusts. Your guide explains each dish and its history, and helps you choose how spicy you want it.", ["Street-food lanes", "Chaat stall", "Sweet shop"]),
    s("Afternoon", "Through the old city", "Ride between stops past bazaars, temples and mosques, and see everyday life up close, from bangle sellers and tailors to children playing cricket in the lanes. Your guide stops wherever there is something worth tasting or photographing.", ["Old city bazaars", "Temples and mosques"]),
    s("Close", "Sweet finish", "End with something sweet, perhaps a glass of lassi or a plate of fresh jalebi, and a drop-off at your hotel or a place of your choice.", ["Hotel drop-off"]),
  ],
  "village-tours-in-rajasthan": [
    s("Morning", "Drive to the countryside", "Leave the town behind and travel through mustard fields and acacia scrub to a village where your host family welcomes you with chai. Your guide explains how village life is organised, from the seasons of the farm to the roles of each family.", ["Rajasthan village"]),
    s("Late morning", "Village walk", "Walk the lanes with your guide, meeting farming families and seeing traditional homesteads, courtyards and wells. Women in bright dress carry water and grind grain, and children are curious to say hello.", ["Traditional homesteads", "Village lanes"]),
    s("Midday", "Meet the artisans", "Watch local artisans at work, such as potters, weavers or block printers, and try a craft yourself where they are happy to show you. Ask about how skills pass from one generation to the next.", ["Artisan visits", "Pottery or weaving"]),
    s("Afternoon", "Rustic meal under open skies", "Sit down to a freshly prepared village meal cooked by your hosts, with rotis baked over a wood fire and vegetables from the fields. It is simple food, served warmly, and often the highlight of the day.", ["Rustic meal"]),
    s("Close", "Return journey", "Drive back as the light turns golden, with time for photographs along the way and a last wave to your hosts.", ["Return drive"]),
  ],
  "sunrise-taj-mahal-tour-from-delhi": [
    s("Early morning", "Delhi to Agra", "A very early private pick-up from your Delhi hotel and a comfortable drive down the expressway to Agra, while the city is still asleep. Your guide gives you an overview of what to expect and how the visit will unfold.", ["Delhi", "Agra"]),
    s("Sunrise", "The Taj Mahal at first light", "Enter as the gates open, when the marble shifts from pearl-grey to gold and the crowds are thinnest. Your guide shares the story of Shah Jahan and Mumtaz Mahal and points out details such as the inlaid flowers, the calligraphy and the perfect symmetry of the gardens. " + FRIDAY, ["Taj Mahal"]),
    s("Morning", "Breakfast and Agra Fort", "Take breakfast, then visit Agra Fort, the red sandstone fortress of the Mughal emperors, with its audience halls, palaces and views back toward the Taj, where Shah Jahan spent his last years.", ["Agra Fort"]),
    s("Midday", "Return to Delhi", "Drive back to Delhi, arriving in the afternoon, with a comfort stop on the way if you wish.", ["Return to Delhi"]),
  ],
  "same-day-taj-mahal-sunrise-tour-ex-agra": [
    s("Before dawn", "Meet your historian", "Your guide collects you from your Agra hotel before dawn and explains the plan on the way to the gate, so you know where to look and what to ask once inside.", ["Hotel pick-up"]),
    s("Sunrise", "The Taj Mahal", "Walk the gardens as the light changes on the marble, then step inside the mausoleum and see the cenotaphs of Shah Jahan and Mumtaz Mahal. Your guide tells the love story and explains how more than twenty thousand craftsmen built it. " + FRIDAY, ["Taj Mahal", "Gardens", "Mausoleum"]),
    s("Morning", "Agra's Mughal masterpieces", "Continue to Agra Fort and, if time allows, the delicate inlay work of Itimad-ud-Daulah, often called the baby Taj, which stands quietly beside the river and is far less crowded.", ["Agra Fort", "Itimad-ud-Daulah"]),
    s("Close", "Back to your hotel", "Return for breakfast and a rest, with the rest of the day free to explore the bazaars or relax.", ["Hotel drop-off"]),
  ],
  "taj-mahal-full-day-tour-by-express-train": [
    s("Early morning", "Hotel pick-up and express train", "You are met in Delhi, taken to the station and settle in for the fast train to Agra, with a light breakfast served on board and a view of the countryside waking up outside the window.", ["Delhi", "Express train"]),
    s("Morning", "Taj Mahal", "Your guide meets you at Agra and takes you straight to the Taj Mahal and its gardens. Walk the reflecting pool, see the inlay work up close and hear the story of why it was built. " + FRIDAY, ["Taj Mahal"]),
    s("Midday", "Agra Fort and lunch", "Visit Agra Fort, the red sandstone fortress with its courtyards, halls and views of the Taj, then break for lunch at a restaurant your guide recommends.", ["Agra Fort", "Lunch"]),
    s("Afternoon", "Marble inlay studios", "See how craftsmen cut and set semi-precious stones in marble, the technique used in the Taj itself, and watch descendants of the original artisans at work.", ["Marble-inlay studios"]),
    s("Evening", "Return train to Delhi", "Transfer to the station for the return train and your drop-off in Delhi, with the day's photographs to look through on the way.", ["Return train"]),
  ],
  "private-taj-mahal-tour-from-delhi": [
    s("Morning", "Private pick-up from Delhi", "A chauffeur and guide collect you from your hotel in a private air-conditioned vehicle and drive the expressway to Agra, with the freedom to stop wherever you need.", ["Delhi", "Expressway drive"]),
    s("Late morning", "The Taj Mahal", "Explore the gardens, the mausoleum and the reflecting pool at your own pace, with your guide on hand for the story and the best photograph spots. " + FRIDAY, ["Taj Mahal"]),
    s("Midday", "Lunch and Agra Fort", "Stop for lunch, then visit Agra Fort with your guide to see the audience halls, the marble palaces and the view across the river to the Taj.", ["Lunch", "Agra Fort"]),
    s("Late afternoon", "Sunset viewpoint", "Pause at a viewpoint for the evening light over the Yamuna before the drive back, a quiet moment to take in the day.", ["Sunset viewpoints"]),
    s("Evening", "Return to Delhi", "A comfortable private drive back to your hotel, arriving in the evening.", ["Return to Delhi"]),
  ],
  "taj-mahal-day-tour-by-car-from-delhi": [
    s("Early morning", "Delhi to Agra by road", "Your driver and guide pick you up and take the expressway to Agra, with a comfort stop on the way. Your guide shares the story of the road and the places you pass.", ["Delhi", "Expressway"]),
    s("Morning", "The Taj Mahal", "Walk through the great gate and the gardens to the white marble mausoleum. Your guide explains the symmetry, the inlay and the calligraphy that frames the arches. " + FRIDAY, ["Taj Mahal"]),
    s("Midday", "Agra Fort", "Visit the red sandstone fort with its palaces, courts and views of the Taj, and hear how the Mughal court lived and ruled here.", ["Agra Fort"]),
    s("Afternoon", "Itimad-ud-Daulah", "See the delicate marble tomb sometimes called the baby Taj, with its inlaid patterns and riverside setting, before the drive back.", ["Itimad-ud-Daulah"]),
    s("Evening", "Return to Delhi", "Drive back to your hotel in the evening, with time to rest after a full day.", ["Return to Delhi"]),
  ],
  "delhi-full-day-city-tour": [
    s("Morning", "Old Delhi: Jama Masjid and Chandni Chowk", "Climb the minarets or sit in the courtyard of India's largest mosque, then ride a cycle rickshaw through the lanes of Chandni Chowk, where spice sellers, sweet shops and jewellers fill the narrow, crowded streets.", ["Jama Masjid", "Chandni Chowk"]),
    s("Late morning", "Humayun's Tomb", "Walk the Mughal garden tomb that inspired the Taj Mahal, a UNESCO World Heritage Site, and learn how its red sandstone and white marble shaped the style of later monuments.", ["Humayun's Tomb"]),
    s("Midday", "Lunch", "Break for lunch in the city, with Delhi's food ranging from North Indian curries to kebabs and breads your guide can recommend.", ["Lunch"]),
    s("Afternoon", "Qutub Minar", "See the 73-metre victory tower and the ruins around it, including the Iron Pillar that has stood for over 1,500 years without rusting.", ["Qutub Minar", "Iron Pillar"]),
    s("Late afternoon", "New Delhi: India Gate and Lotus Temple", "Drive the tree-lined avenues past Parliament and Rashtrapati Bhavan to India Gate, and finish at the Lotus Temple, a modern place of worship shaped like a flower, open to all.", ["India Gate", "Lotus Temple"]),
  ],
  "mathura-vrindavan-tour": [
    s("Morning", "Mathura", "Visit the birthplace of Krishna at the Krishna Janmabhoomi complex and walk to Vishram Ghat on the Yamuna, where pilgrims bathe and boats wait by the steps. Your guide explains the stories and rituals so you can visit with understanding.", ["Krishna Janmabhoomi", "Vishram Ghat"]),
    s("Midday", "Lunch", "A simple vegetarian lunch, as is the custom in the temple towns, with local sweets such as peda to finish.", ["Lunch"]),
    s("Afternoon", "Vrindavan", "Move to Vrindavan, where Krishna is said to have grown up, for the Banke Bihari Temple and the marble Prem Mandir. The lanes are busy with pilgrims, monkeys and flower sellers, and the atmosphere is devotional.", ["Banke Bihari Temple", "Prem Mandir"]),
    s("Evening", "Aarti and return", "Stay for the evening prayers if timing allows before the drive back, when the temples glow with lamps and the sound of bells. Dress modestly for the temples.", ["Evening aarti"]),
  ],
  "agra-day-tour": [
    s("Morning", "Taj Mahal", "Enter the gardens and the white marble mausoleum with your guide, who tells the story of Shah Jahan and Mumtaz Mahal and shows you the inlay and calligraphy up close. " + FRIDAY, ["Taj Mahal"]),
    s("Midday", "Lunch and marble craft", "Break for lunch and visit a workshop where artisans inlay marble by hand, using the same technique that decorated the Taj.", ["Marble inlay studio"]),
    s("Afternoon", "Agra Fort", "Explore the Mughal fortress, its courtyards, audience halls and palaces, and the view across the river to the Taj where Shah Jahan spent his final years.", ["Agra Fort"]),
    s("Evening", "Drop-off", "Return to your hotel, with time left for the bazaar if you like.", ["Hotel drop-off"]),
  ],
  "jaipur-day-tour": [
    s("Morning", "Amber Fort", "Ride or walk up to the hilltop fort and see its mirrored halls, gateways and courtyards, with views over Maota Lake. Your guide explains how the Kachwaha rulers lived here before moving to the city below.", ["Amber Fort", "Sheesh Mahal"]),
    s("Midday", "Lunch", "Break for a Rajasthani lunch, with dishes such as dal baati churma or laal maas if you eat meat.", ["Lunch"]),
    s("Afternoon", "City Palace and Jantar Mantar", "Visit the royal residence that is still home to Jaipur's family, with its courtyards, museums and textile galleries, then the 18th-century open-air observatory next door, whose giant instruments still tell the time.", ["City Palace", "Jantar Mantar"]),
    s("Late afternoon", "Hawa Mahal", "Photograph the Palace of Winds from the street, as its pink facade catches the late sun, and browse the nearby bazaar.", ["Hawa Mahal"]),
  ],
  "delhi-city-tour": [
    s("Morning", "Old Delhi", "See the Red Fort's walls and Jama Masjid, then explore Chandni Chowk by cycle rickshaw, with spice markets, sweet shops and narrow lanes along the way.", ["Red Fort", "Jama Masjid", "Chandni Chowk"]),
    s("Midday", "Lunch", "Break for lunch in the city, at a restaurant your guide recommends.", ["Lunch"]),
    s("Afternoon", "New Delhi", "Drive past Parliament and Rashtrapati Bhavan to India Gate, and see Humayun's Tomb, the garden tomb that came before the Taj Mahal.", ["India Gate", "Humayun's Tomb"]),
    s("Late afternoon", "Qutub Minar", "Finish at the 73-metre victory tower and the ruins that surround it, before the drop-off at your hotel.", ["Qutub Minar"]),
  ],
  "taj-mahal-sunrise-tour": [
    s("Before dawn", "Hotel pick-up", "Your guide collects you early so you are at the gate when it opens, and shares tips on how to make the most of the morning light.", ["Hotel pick-up"]),
    s("Sunrise", "The Taj Mahal at first light", "Watch the marble change colour as the sun rises, with the gardens quiet and the light soft. Your guide tells the story and points out the best photograph spots. " + FRIDAY, ["Taj Mahal"]),
    s("Morning", "Breakfast and Mehtab Bagh", "Return for breakfast, then see the Taj from the garden across the Yamuna where the Mughals once planned a twin, a calm place for a last look at the monument.", ["Mehtab Bagh"]),
  ],
  "agra-city-tour": [
    s("Morning", "Itimad-ud-Daulah", "See the delicate inlaid tomb on the Yamuna, a forerunner of the Taj Mahal's decoration. Its marble screens and painted interiors are among the finest of the Mughal period, and it is far quieter than the Taj.", ["Itimad-ud-Daulah"]),
    s("Late morning", "Old city markets", "Walk the old bazaars for marble, leather, spices and sweets, with your guide helping you find what is worth buying and what to taste, such as Agra's famous petha.", ["Old city markets", "Kinari Bazaar"]),
    s("Afternoon", "Mehtab Bagh", "Finish in the garden across the river, with the best afternoon view of the Taj, as the light softens and the marble warms toward gold.", ["Mehtab Bagh"]),
  ],
  "agra-fort-local-heritage": [
    s("Morning", "Agra Fort", "Walk the red sandstone ramparts, the Diwan-i-Am and the palace rooms where Shah Jahan was held, with views toward the Taj. Your guide tells the story of the Mughal emperors who ruled from here.", ["Agra Fort", "Diwan-i-Am"]),
    s("Midday", "Artisan quarter", "Visit the workshops near the fort where families still make marble inlay and handmade carpets, and watch the craft that built the Taj being practised today.", ["Artisan quarter", "Inlay workshop"]),
    s("Close", "Drop-off", "Return to your hotel, with the afternoon free.", ["Hotel drop-off"]),
  ],
  "fatehpur-sikri-tour": [
    s("Morning", "Drive from Agra", "Travel west across the plains to the red sandstone city Akbar built and left within about fifteen years. Your guide explains why the emperor chose this site and why the court moved away.", ["Agra"]),
    s("Late morning", "The royal complex", "Walk through the palaces, courts and halls of the abandoned Mughal capital with your guide, including the Panch Mahal and the courtyard where the emperor is said to have played life-sized games.", ["Fatehpur Sikri royal complex", "Panch Mahal"]),
    s("Midday", "Jama Masjid and Buland Darwaza", "See the great mosque, the white marble tomb of Salim Chishti and the 54-metre Buland Darwaza gate, one of the largest gateways in the world.", ["Jama Masjid", "Buland Darwaza"]),
    s("Afternoon", "Return to Agra", "Drive back to Agra and your hotel, with time to rest.", ["Return to Agra"]),
  ],
  "jaipur-highlights": [
    s("Morning", "Jantar Mantar", "Explore the 18th-century open-air observatory, whose giant instruments still tell the time. Your guide explains how Maharaja Jai Singh II built it to study the stars, and how to read the sundials.", ["Jantar Mantar"]),
    s("Midday", "Bazaars", "Browse the old city markets for block prints, jewellery and handicrafts, with time for a Rajasthani lunch along the way.", ["Johari Bazaar", "Bapu Bazaar"]),
    s("Evening", "Sunset ridge", "Finish on the ridge above the city for the golden light over the fort walls, as the city lights begin to come on below.", ["Sunset viewpoint", "Nahargarh"]),
  ],
  "delhi-highlights": [
    s("Morning", "Humayun's Tomb", "Walk the Mughal garden tomb, an early model for the Taj Mahal, with its red sandstone, white marble and formal gardens. Your guide explains why it matters in the story of Mughal architecture.", ["Humayun's Tomb"]),
    s("Midday", "Red Fort", "See the walls and main gate of the fort from which the Mughal emperors ruled, and walk its halls and gardens.", ["Red Fort", "Lahori Gate"]),
    s("Afternoon", "Jama Masjid", "Finish at India's largest mosque and the lanes of Old Delhi around it, where the sounds and smells of the old city fill the air.", ["Jama Masjid", "Old Delhi lanes"]),
  ],
  "delhi-agra-overnight": [
    s("Day 1", "Delhi to Agra", "Leave Delhi by private vehicle, visit Agra Fort in the afternoon and watch the sunset over the Taj from a viewpoint. Your guide sets out the story of the Mughals and what to look for tomorrow. Overnight in Agra.", ["Agra Fort", "Sunset viewpoint"], { stay: "Agra" }),
    s("Day 2", "Taj Mahal and return", "Visit the Taj Mahal at sunrise, take breakfast, and drive back to Delhi. " + FRIDAY, ["Taj Mahal", "Return to Delhi"], { meals: "Breakfast" }),
  ],
  "udaipur-jawai-jodhpur-6-days": [
    s("Day 1", "Arrive in Udaipur", "Arrive in the City of Lakes and settle in at your hotel. In the evening, enjoy the first views of the marble palaces and the shimmering waters of Lake Pichola as the light softens, with time to wander by the lake and watch the city glow.", ["Udaipur", "Lake Pichola"], { stay: "Udaipur" }),
    s("Day 2", "Udaipur", "Explore the City Palace complex, the largest of its kind in Rajasthan, with its courtyards, balconies and museum of royal life. Walk through the old city, browse the miniature-painting shops and take a boat on Lake Pichola towards evening for a second romantic night by the water.", ["City Palace", "Lake Pichola", "Old city"], { stay: "Udaipur" }),
    s("Day 3", "To Jawai", "Drive to Jawai, a landscape of dramatic granite hills and boulders in the Aravalli range, about three to four hours from Udaipur. Settle into your camp, then join a first walk or evening drive to see the terrain at sunset.", ["Jawai", "Granite hills"], { stay: "Jawai" }),
    s("Day 4", "Jawai leopard safari", "Set out at first light in an open jeep to track leopards that live among the granite outcrops and caves. Meet the Rabari shepherds, whose herds have grazed these hills for generations, and learn how they live alongside the big cats. Rest in the afternoon, then join an evening safari.", ["Open-jeep leopard tracking", "Rabari shepherds"], { stay: "Jawai" }),
    s("Day 5", "Jodhpur", "Drive to Jodhpur and explore Mehrangarh Fort, towering above the blue-washed old city, with its museum of royal palanquins, weapons and painted halls. Wander the lanes of the old city and the clock tower market, and spend the night in the shadow of the fort.", ["Mehrangarh Fort", "Jodhpur old city", "Clock Tower market"], { stay: "Jodhpur" }),
    s("Day 6", "Departure", "After breakfast, transfer onward from Jodhpur to the airport or station for your next destination, with time for a last look at the fort glowing in the morning light.", ["Transfer"], { meals: "Breakfast" }),
  ],
  "golden-triangle-luxury-7-days": [
    s("Day 1", "Arrive in Delhi", "Private airport meet-and-greet and a transfer to your hotel. Rest after the journey and enjoy a quiet welcome dinner, with your guide on hand to talk through the days ahead.", ["Airport meet-and-greet", "Welcome dinner"], { stay: "Delhi" }),
    s("Day 2", "Delhi at leisure", "Explore Mughal and imperial Delhi with a private guide at an unhurried pace: Humayun's Tomb, the 73-metre Qutub Minar and the drive past India Gate. In the evening, join an Old Delhi food walk through the lanes of Chandni Chowk.", ["Humayun's Tomb", "Qutub Minar", "Old Delhi food walk"], { stay: "Delhi" }),
    s("Day 3", "To Agra", "Drive to Agra in comfort and settle in. In the late afternoon, visit Mehtab Bagh across the Yamuna for the first, quiet view of the Taj Mahal as the sun goes down.", ["Mehtab Bagh"], { stay: "Agra" }),
    s("Day 4", "Agra", "Enter the Taj Mahal at sunrise with your private guide, then return for breakfast. Visit Agra Fort in the late morning and, in the afternoon, join a cooking class in a local family home to learn the dishes of the region. " + FRIDAY, ["Taj Mahal", "Agra Fort", "Home cooking class"], { stay: "Agra" }),
    s("Day 5", "To Jaipur", "Drive to Jaipur by way of Fatehpur Sikri, Akbar's abandoned red sandstone capital, and the ancient stepwell of Chand Baori at Abhaneri, with its thousands of geometric steps. Arrive in the Pink City in the evening.", ["Fatehpur Sikri", "Chand Baori"], { stay: "Jaipur" }),
    s("Day 6", "Jaipur", "Visit Amber Fort in the morning, then take a private tour of the City Palace. In the afternoon, see the Hawa Mahal and join a guided shopping trip through the bazaars for textiles, jewellery and crafts.", ["Amber Fort", "City Palace private tour", "Hawa Mahal"], { stay: "Jaipur" }),
    s("Day 7", "Departure", "Enjoy a leisurely morning, then a private transfer to the airport or onward to Delhi for your departure.", ["Transfer"]),
  ],
};

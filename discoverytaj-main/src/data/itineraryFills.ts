import type { ItineraryStop } from "./types";

/**
 * General day plans for tours whose source listing gave only a line or two. They describe the sights and the shape of
 * the day, never fixed clock times, prices or vendors, so they stay true when the operator adjusts timings.
 * Applied in tours.ts by slug; a tour not listed here keeps its own itinerary.
 */
const s = (label: string, title: string, summary: string, stops: string[] = []): ItineraryStop => ({ label, title, summary, stops });
const FRIDAY = "The Taj Mahal is closed on Fridays, so on that day the plan is re-ordered around Agra's other monuments.";

export const itineraryFills: Record<string, ItineraryStop[]> = {
  "delhi-night-view-tour": [
    s("Early evening", "Pick-up and the ride in", "Your guide meets you at your hotel and drives the broad, quiet avenues of Lutyens' Delhi as the traffic thins and the lights come on.", ["Hotel pick-up"]),
    s("Evening", "Rashtrapati Bhavan", "Stop at the vantage points for the floodlit presidential residence and the sandstone North and South Blocks along Rajpath.", ["Rashtrapati Bhavan", "Rajpath"]),
    s("Night", "India Gate", "Walk the lawns around the 42-metre war memorial, glowing against the night sky, with time for photographs and street snacks.", ["India Gate"]),
    s("Late night", "Gurudwara Bangla Sahib", "Step inside the Sikh temple and sit by the sarovar, its golden dome reflected in the water. Cover your head and remove your shoes at the entrance.", ["Gurudwara Bangla Sahib"]),
    s("Close", "Return to your hotel", "A relaxed drive back, with your guide pointing out the lit monuments you pass.", []),
  ],
  "jaipur-night-view-tour": [
    s("Early evening", "Pick-up and the Pink City at dusk", "Your guide collects you and enters the old walled city as the sandstone turns from rose to amber.", ["Hotel pick-up"]),
    s("Evening", "Hawa Mahal", "See the honeycombed, five-storey facade lit up from the street, and hear why its screened windows let royal women watch the procession below.", ["Hawa Mahal"]),
    s("Evening", "Albert Hall Museum", "Photograph the Indo-Saracenic building, floodlit in the evening, from the gardens in front.", ["Albert Hall Museum"]),
    s("Night", "Evening bazaars", "Walk the lively lanes for block-printed textiles, bangles and spices, and stop for a hot chai.", ["Johari Bazaar", "Bapu Bazaar"]),
    s("Close", "Return to your hotel", "A relaxed drive back through the lit city.", []),
  ],
  "agra-heritage-walking-tour": [
    s("Start", "Meet your guide in Old Agra", "Begin at the edge of the old city and learn how Agra grew around the Mughal court on the Yamuna.", ["Old Agra"]),
    s("Morning", "Historic mosques and havelis", "Walk narrow lanes past Mughal-era mosques, old havelis and family-run workshops that have stayed in the same hands for generations.", ["Historic mosques", "Havelis"]),
    s("Late morning", "Spice and local markets", "Move through the spice markets and bazaars, with time to taste and ask about what you see.", ["Spice markets"]),
    s("Close", "Chai and goodbye", "Finish over a glass of chai with your guide, who can suggest where to eat and what to see next.", []),
  ],
  "agra-street-food-tuk-tuk-safari": [
    s("Start", "Meet your guide and board the tuk-tuk", "Your guide explains the plan and you set off through Agra's busy streets in an open tuk-tuk.", []),
    s("Midday", "First tastes", "Sample the local favourites Agra is known for, such as chaat, bedai with jalebi and petha, at stalls your guide trusts.", ["Street-food lanes"]),
    s("Afternoon", "Through the old city", "Ride between stops past bazaars, temples and mosques, and see everyday life up close.", ["Old city bazaars"]),
    s("Close", "Sweet finish", "End with something sweet and a drop-off at your hotel or a place of your choice.", []),
  ],
  "village-tours-in-rajasthan": [
    s("Morning", "Drive to the countryside", "Leave the town behind and travel through farmland to a village where your host family welcomes you.", ["Rajasthan village"]),
    s("Late morning", "Village walk", "Walk the lanes with your guide, meeting farming families and seeing traditional homesteads and courtyards.", ["Traditional homesteads"]),
    s("Midday", "Meet the artisans", "Watch local artisans at work and try a craft yourself where they are happy to show you.", ["Artisan visits"]),
    s("Afternoon", "Rustic meal under open skies", "Sit down to a freshly prepared village meal cooked by your hosts.", ["Rustic meal"]),
    s("Close", "Return journey", "Drive back with time for photographs along the way.", []),
  ],
  "sunrise-taj-mahal-tour-from-delhi": [
    s("Early morning", "Delhi to Agra", "A very early private pick-up from your Delhi hotel and a comfortable drive down the expressway to Agra.", ["Delhi", "Agra"]),
    s("Sunrise", "The Taj Mahal at first light", "Enter as the gates open, when the marble shifts from pearl-grey to gold and the crowds are thinnest. Your guide shares the story of Shah Jahan and Mumtaz Mahal. " + FRIDAY, ["Taj Mahal"]),
    s("Morning", "Breakfast and Agra Fort", "Take breakfast, then visit Agra Fort, the red sandstone fortress of the Mughal emperors, with its views back toward the Taj.", ["Agra Fort"]),
    s("Midday", "Return to Delhi", "Drive back to Delhi, arriving in the afternoon.", []),
  ],
  "same-day-taj-mahal-sunrise-tour-ex-agra": [
    s("Before dawn", "Meet your historian", "Your guide collects you from your Agra hotel before dawn and explains the plan on the way to the gate.", ["Hotel pick-up"]),
    s("Sunrise", "The Taj Mahal", "Walk the gardens as the light changes on the marble, then step inside the mausoleum. " + FRIDAY, ["Taj Mahal"]),
    s("Morning", "Agra's Mughal masterpieces", "Continue to Agra Fort and, if time allows, the delicate inlay work of Itimad-ud-Daulah.", ["Agra Fort", "Itimad-ud-Daulah"]),
    s("Close", "Back to your hotel", "Return for breakfast and a rest, with the rest of the day free.", []),
  ],
  "taj-mahal-full-day-tour-by-express-train": [
    s("Early morning", "Hotel pick-up and express train", "You are met in Delhi, taken to the station and settle in for the fast train to Agra.", ["Delhi", "Express train"]),
    s("Morning", "Taj Mahal", "Your guide meets you at Agra and takes you straight to the Taj Mahal and its gardens. " + FRIDAY, ["Taj Mahal"]),
    s("Midday", "Agra Fort and lunch", "Visit Agra Fort, then break for lunch.", ["Agra Fort"]),
    s("Afternoon", "Marble inlay studios", "See how craftsmen cut and set semi-precious stones in marble, the technique used in the Taj itself.", ["Marble-inlay studios"]),
    s("Evening", "Return train to Delhi", "Transfer to the station for the return train and your drop-off in Delhi.", []),
  ],
  "private-taj-mahal-tour-from-delhi": [
    s("Morning", "Private pick-up from Delhi", "A chauffeur and guide collect you from your hotel in a private air-conditioned vehicle.", ["Delhi"]),
    s("Late morning", "The Taj Mahal", "Explore the gardens, the mausoleum and the reflecting pool at your own pace. " + FRIDAY, ["Taj Mahal"]),
    s("Midday", "Lunch and Agra Fort", "Stop for lunch, then visit Agra Fort with your guide.", ["Agra Fort"]),
    s("Late afternoon", "Sunset viewpoint", "Pause at a viewpoint for the evening light over the Yamuna before the drive back.", ["Sunset viewpoints"]),
    s("Evening", "Return to Delhi", "A comfortable private drive back to your hotel.", []),
  ],
  "taj-mahal-day-tour-by-car-from-delhi": [
    s("Early morning", "Delhi to Agra by road", "Your driver and guide pick you up and take the expressway to Agra, with a comfort stop on the way.", ["Delhi"]),
    s("Morning", "The Taj Mahal", "Walk through the great gate and the gardens to the white marble mausoleum. " + FRIDAY, ["Taj Mahal"]),
    s("Midday", "Agra Fort", "Visit the red sandstone fort with its palaces, courts and views of the Taj.", ["Agra Fort"]),
    s("Afternoon", "Itimad-ud-Daulah", "See the delicate marble tomb sometimes called the baby Taj, before the drive back.", ["Itimad-ud-Daulah"]),
    s("Evening", "Return to Delhi", "Drive back to your hotel in the evening.", []),
  ],
  "delhi-full-day-city-tour": [
    s("Morning", "Old Delhi: Jama Masjid and Chandni Chowk", "Climb the minarets or sit in the courtyard of India's largest mosque, then ride a cycle rickshaw through the lanes of Chandni Chowk.", ["Jama Masjid", "Chandni Chowk"]),
    s("Late morning", "Humayun's Tomb", "Walk the Mughal garden tomb that inspired the Taj Mahal.", ["Humayun's Tomb"]),
    s("Midday", "Lunch", "Break for lunch in the city.", []),
    s("Afternoon", "Qutub Minar", "See the 73-metre victory tower and the ruins around it.", ["Qutub Minar"]),
    s("Late afternoon", "New Delhi: India Gate and Lotus Temple", "Drive the tree-lined avenues past Parliament and Rashtrapati Bhavan to India Gate, and finish at the Lotus Temple.", ["India Gate", "Lotus Temple"]),
  ],
  "mathura-vrindavan-tour": [
    s("Morning", "Mathura", "Visit the birthplace of Krishna at the Krishna Janmabhoomi complex and walk to Vishram Ghat on the Yamuna.", ["Krishna Janmabhoomi", "Vishram Ghat"]),
    s("Midday", "Lunch", "A simple vegetarian lunch, as is the custom in the temple towns.", []),
    s("Afternoon", "Vrindavan", "Move to Vrindavan, where Krishna is said to have grown up, for the Banke Bihari Temple and the marble Prem Mandir.", ["Banke Bihari Temple", "Prem Mandir"]),
    s("Evening", "Aarti and return", "Stay for the evening prayers if timing allows before the drive back. Dress modestly for the temples.", []),
  ],
  "agra-day-tour": [
    s("Morning", "Taj Mahal", "Enter the gardens and the white marble mausoleum with your guide. " + FRIDAY, ["Taj Mahal"]),
    s("Midday", "Lunch and marble craft", "Break for lunch and visit a workshop where artisans inlay marble by hand.", ["Marble inlay studio"]),
    s("Afternoon", "Agra Fort", "Explore the Mughal fortress, its courtyards and the view across the river to the Taj.", ["Agra Fort"]),
    s("Evening", "Drop-off", "Return to your hotel, with time left for the bazaar if you like.", []),
  ],
  "jaipur-day-tour": [
    s("Morning", "Amber Fort", "Ride or walk up to the hilltop fort and see its mirrored halls and courtyards.", ["Amber Fort"]),
    s("Midday", "Lunch", "Break for a Rajasthani lunch.", []),
    s("Afternoon", "City Palace and Jantar Mantar", "Visit the royal residence that is still home to Jaipur's family, then the 18th-century open-air observatory next door.", ["City Palace", "Jantar Mantar"]),
    s("Late afternoon", "Hawa Mahal", "Photograph the Palace of Winds from the street and browse the nearby bazaar.", ["Hawa Mahal"]),
  ],
  "delhi-city-tour": [
    s("Morning", "Old Delhi", "See the Red Fort's walls and Jama Masjid, then explore Chandni Chowk by cycle rickshaw.", ["Red Fort", "Jama Masjid", "Chandni Chowk"]),
    s("Midday", "Lunch", "Break for lunch in the city.", []),
    s("Afternoon", "New Delhi", "Drive past Parliament and Rashtrapati Bhavan to India Gate, and see Humayun's Tomb.", ["India Gate", "Humayun's Tomb"]),
    s("Late afternoon", "Qutub Minar", "Finish at the 73-metre victory tower before the drop-off at your hotel.", ["Qutub Minar"]),
  ],
  "taj-mahal-sunrise-tour": [
    s("Before dawn", "Hotel pick-up", "Your guide collects you early so you are at the gate when it opens.", []),
    s("Sunrise", "The Taj Mahal at first light", "Watch the marble change colour as the sun rises, with the gardens quiet and the light soft. " + FRIDAY, ["Taj Mahal"]),
    s("Morning", "Breakfast and Mehtab Bagh", "Return for breakfast, then see the Taj from the garden across the Yamuna where the Mughals once planned a twin.", ["Mehtab Bagh"]),
  ],
  "agra-city-tour": [
    s("Morning", "Itimad-ud-Daulah", "See the delicate inlaid tomb on the Yamuna, a forerunner of the Taj Mahal's decoration.", ["Itimad-ud-Daulah"]),
    s("Late morning", "Old city markets", "Walk the old bazaars for marble, leather, spices and sweets.", ["Old city markets"]),
    s("Afternoon", "Mehtab Bagh", "Finish in the garden across the river, with the best afternoon view of the Taj.", ["Mehtab Bagh"]),
  ],
  "agra-fort-local-heritage": [
    s("Morning", "Agra Fort", "Walk the red sandstone ramparts, the Diwan-i-Am and the palace rooms where Shah Jahan was held, with views toward the Taj.", ["Agra Fort"]),
    s("Midday", "Artisan quarter", "Visit the workshops near the fort where families still make marble inlay and handmade carpets.", ["Artisan quarter"]),
    s("Close", "Drop-off", "Return to your hotel.", []),
  ],
  "fatehpur-sikri-tour": [
    s("Morning", "Drive from Agra", "Travel west across the plains to the red sandstone city Akbar built and left within about fifteen years.", ["Agra"]),
    s("Late morning", "The royal complex", "Walk through the palaces, courts and halls of the abandoned Mughal capital with your guide.", ["Fatehpur Sikri royal complex"]),
    s("Midday", "Jama Masjid and Buland Darwaza", "See the great mosque, the white marble tomb of Salim Chishti and the 54-metre Buland Darwaza gate.", ["Jama Masjid", "Buland Darwaza"]),
    s("Afternoon", "Return to Agra", "Drive back to Agra and your hotel.", []),
  ],
  "jaipur-highlights": [
    s("Morning", "Jantar Mantar", "Explore the 18th-century open-air observatory, whose giant instruments still tell the time.", ["Jantar Mantar"]),
    s("Midday", "Bazaars", "Browse the old city markets for block prints, jewellery and handicrafts.", ["Johari Bazaar"]),
    s("Evening", "Sunset ridge", "Finish on the ridge above the city for the golden light over the fort walls.", ["Sunset viewpoint"]),
  ],
  "delhi-highlights": [
    s("Morning", "Humayun's Tomb", "Walk the Mughal garden tomb, an early model for the Taj Mahal.", ["Humayun's Tomb"]),
    s("Midday", "Red Fort", "See the walls and main gate of the fort from which the Mughal emperors ruled.", ["Red Fort"]),
    s("Afternoon", "Jama Masjid", "Finish at India's largest mosque and the lanes of Old Delhi around it.", ["Jama Masjid"]),
  ],
  "delhi-agra-overnight": [
    s("Day 1", "Delhi to Agra", "Leave Delhi by private vehicle, visit Agra Fort in the afternoon and watch the sunset over the Taj from a viewpoint. Overnight in Agra.", ["Agra Fort"]),
    s("Day 2", "Taj Mahal and return", "Visit the Taj Mahal at sunrise, take breakfast, and drive back to Delhi. " + FRIDAY, ["Taj Mahal"]),
  ],
};

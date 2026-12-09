interface NearbyExperience {
  about: string;
  backgroundSource?: { label: string; url: string };
  observation: string;
  route: [string, string, string];
  viewpoints: { name: string; tip: string }[];
  faq: { question: string; answer: string };
}

export const nearbyExperiences: Record<string, NearbyExperience> = {
  "living-gifts-nursery": {
    about: "The Living Gifts team operates the Alno nursery and manages visits to its plant displays. The municipality has featured the collection in its visitor programme. Its rows of cultivated succulents offer a different look at Benguet horticulture from the food crops on the valley floor.",
    observation: "Look at how the nursery uses benches to bring small pots up to eye level. One bench can show plants with sharply different shapes, from flat paddle-like growth to rounded stems lined with ribs. A view down the aisle puts the potted collection in context.",
    route: [
      "Start at the named entrance in Sitio Riverside and ask which greenhouse aisles you can use.",
      "Walk one row of smaller pots first, then compare it with a row of larger cacti.",
      "Return by the same aisle or take a break at Aloe Café if it is serving.",
    ],
    viewpoints: [
      { name: "Nursery sign", tip: "Stand on the entry path to frame the sign with the greenhouse structure." },
      { name: "Ribbed cactus stems", tip: "Use the side of the aisle to catch light on the ribs, keeping the pot in place." },
    ],
    faq: { question: "Is the café a separate destination?", answer: "Aloe Café is part of the nursery stop. If you need refreshments at a particular time, confirm that the café will be serving before leaving Betag." },
  },
  "pugad-ni-art-studio": {
    about: "Artist Arthur “Art” Lozano leads this independently funded studio in Sitio Atol. Pugad began as an artist community in 2016 and opened its multi-storey home in 2022. The gallery programme and workshops are parts of a working studio, with access arranged by its team.",
    backgroundSource: { label: "North Luzon Monitor studio profile", url: "https://northluzonmonitor.com/pugad-ni-art-studio-a-nest-of-creativity/" },
    observation: "From Pinsao Kalkalan Road, the building rises in narrow levels above the entrance. Inside, the vertical layout separates gathering and workshop rooms from exhibition floors. The main rotating gallery is upstairs, so ask which levels are included in the visit.",
    route: [
      "Check in at the street entrance and ask staff where the current show begins.",
      "Visit the open galleries in the order staff recommend. Look at how each exhibition mixes work by different artists.",
      "Pause at a public terrace if it is open, then return to the same road for pickup.",
    ],
    viewpoints: [
      { name: "Street frontage", tip: "From a clear pedestrian position, include the entrance and upper levels in one vertical frame." },
      { name: "Exhibition room", tip: "With permission, photograph a whole display wall from an open part of the room and leave the stair landing clear." },
    ],
    faq: { question: "Are exhibitions and workshops booked together?", answer: "Give the studio the title of the show or workshop you want. A workshop may need its own booking even if a gallery is open that day." },
  },
  "mam-is-artizan-gallery": {
    about: "Harold and Ernica Banario run the café and its upstairs gallery at Dangwa Commercial Square. The municipality selected the venue for the first Sining sa Lambak community exhibition in September 2026, when artists from the valley brought together paintings, photographs and sculpture.",
    observation: "The building’s vertical arrangement matters for a visit. The café is the arrival point, while the display spaces are upstairs. Read exhibition labels closely for place names and materials. They can tell you whether a landscape shows somewhere in La Trinidad that you recognise.",
    route: [
      "Enter Dangwa Commercial Square from Km 6 and ask at the café which show is on upstairs.",
      "Start with the exhibition introduction, then compare a photograph with a painting or sculpture.",
      "Return to the café for refreshments and meet your driver at the commercial square.",
    ],
    viewpoints: [
      { name: "Entrance sign", tip: "Photograph the gallery name from the square to include the location in your frame." },
      { name: "Gallery wall", tip: "Ask permission and stand slightly off the centreline if framed work reflects the lights." },
    ],
    faq: { question: "Can I still see the first Sining sa Lambak exhibition?", answer: "That show ended in October 2026. Ask Mam-is about the display currently installed before making a special visit." },
  },
  "bahong-sunflower-farm": {
    about: "Geraldine Cayat owns the flower farm in Barangay Bahong. The Philippine Information Agency reported that she began welcoming visitors when a sunflower crop gave her a chance to share the blooms. This is a working farm on Bahong Road, with visitor access following the growing cycle.",
    observation: "From the aisle, notice how straight planting lines and taller mature heads frame the smaller plants. Beds can carry flowers at different stages, so the most interesting part of the farm may move from one visit to the next.",
    route: [
      "Ask for the named farm on Bahong Road and check which beds are open at the entrance.",
      "Follow an approved aisle to the most developed blooms and keep the outer planting row clear.",
      "Return along the visitor path and meet your ride at the pickup spot agreed before entering.",
    ],
    viewpoints: [
      { name: "View down a visitor aisle", tip: "Use the planting lines to lead toward the centre of the frame." },
      { name: "Edge of an open bed", tip: "Stand on the designated side path for a low view of one flower head against the taller ones." },
    ],
    faq: { question: "Does an old photograph tell me whether the beds are open today?", answer: "Use it to recognise the setting. Ask the farm for its latest bloom and path update if flowers are the main reason for going." },
  },
  "admirals-farm-park": {
    about: "Cordillera Career Development College established Admirals as an outdoor learning site in Pinalyok and uses it for group programmes. The park also welcomes arranged visits. Ask the park team which areas are available if a learning group or a private event is using the grounds.",
    observation: "The flower planting beside raised timber walkways gives the park two useful perspectives. Look down for a pattern across several beds, then stop at an open path edge where the boards are visible against the flowers.",
    route: [
      "Check in at the Pinalyok entrance off Pico–Lamtang Road.",
      "Start with the wooden walkway and choose an open bed or picnic area on the route suggested by staff.",
      "Set an agreed finish point at the entrance for anyone returning before the rest of the group.",
    ],
    viewpoints: [
      { name: "Timber walkway", tip: "On an open straight stretch, frame how the boards cross the planting beds." },
      { name: "Flower beds from above", tip: "Pause out of the traffic flow and point down for a pattern shot if the walkway is open." },
    ],
    faq: { question: "Can I use the same areas shown in a school programme photo?", answer: "Group programmes may reserve those spaces. Ask the park which paths and picnic areas are available for your day visit." },
  },
  "benguet-state-university-museum": {
    about: "Benguet State University manages the museum through its Center for Culture and the Arts. The university’s map traces the building from the principal’s cottage to school home-economics rooms in the 1970s. It became the University Museum in 2011.",
    observation: "The low white cottage still reads as a small campus residence. The front steps, roofline and modest entrance identify the building before you reach the collections. In the displays, compare an object’s construction with the purpose described on its label.",
    route: [
      "At the campus approach, ask where visitors should enter and pull up the University Museum on the campus map.",
      "Walk to the white cottage and look for the BSU Museum sign above the doorway.",
      "Inside, choose an everyday tool and a woven piece to study, then return to the campus entrance you used.",
    ],
    viewpoints: [
      { name: "Front approach", tip: "Frame the sign, steps and roof together from the campus path." },
      { name: "Cottage exterior at an angle", tip: "A slight side view shows the depth of the steps and how the building sits on campus." },
    ],
    faq: { question: "Who do I contact if I am planning a class visit?", answer: "Contact the university’s Center for Culture and the Arts and ask which entrance and gathering point to use for the group." },
  },
  "san-jose-parish-buyagan": {
    about: "San Jose the Husband of Mary Parish, part of the Roman Catholic Diocese of Baguio, looks after this church and its worship schedule. The diocesan directory places it in the Buyagan vicariate and records March 19 as its feast day. Visit around the rhythms of an active parish.",
    observation: "The façade is organised in three parts. Two towers frame the central gable, while a large blue geometric window draws the eye above the doors. If the church is open and the parish permits entry, the sanctuary offers a different, more intimate scale.",
    route: [
      "Arrive from Buyagan Road and move clear of the drive before stopping.",
      "Look at the whole frontage, then approach the steps if people have finished entering or leaving.",
      "If the doors are open, ask where visitors may sit quietly and use the same entrance to leave.",
    ],
    viewpoints: [
      { name: "Church forecourt", tip: "With the path clear, face the façade straight on to include both towers." },
      { name: "Doorway detail", tip: "From one side of the steps, frame the blue window and central entrance without photographing people at prayer." },
    ],
    faq: { question: "How do I distinguish it from another St Joseph church?", answer: "Use the full parish name and Buyagan Road in La Trinidad. The paired towers and blue geometric window are useful landmarks on arrival." },
  },
  "benguet-provincial-museum": {
    about: "The Provincial Government of Benguet manages the museum in its capitol compound, and its tourism office handles visitor enquiries. The Philippine Information Agency dates the collection to 1970. It grew from a small set of local objects into displays spanning crafts, farming and wartime history.",
    observation: "The galleries are upstairs in a building beside the capitol. Look for differences between a woven item, a hand tool and a historical display. The object notes sometimes use Ibaloi names, which are worth reading for the vocabulary behind everyday work.",
    route: [
      "Enter the capitol compound and ask for the museum building and stairs.",
      "Start with a textile case, then compare it with a display of farming or fishing tools.",
      "On the way out, ask staff about one object that caught your attention or a word you did not recognise.",
    ],
    viewpoints: [
      { name: "Museum approach", tip: "Frame the entrance sign for a location reference and leave the stairs clear." },
      { name: "Display objects", tip: "Plan for photos only if you already have the required permission from the Governor’s Office." },
    ],
    faq: { question: "Can I organise a visit on a public holiday?", answer: "Ask the provincial tourism office ahead of time. The standard weekday schedule does not confirm holiday access." },
  },
  "mount-costa": {
    about: "Mount Costa is a private landscaped garden park operated by 9 Sunshine Movers Corporation in Longlong, Puguis. Its planting beds and installations are joined by a walking circuit, so the visit works as a garden walk as well as a stop for individual displays.",
    observation: "At the large curved beds, compare the broad planted pattern with the foliage that makes up each line. The paths shift your view from rows at eye level to shapes across the slope. Give parts of the garden without flowers a look for leaf texture and colour.",
    route: [
      "Start at the signed Pico–Lamtang Road entrance and ask for a short or full circuit.",
      "Go to the open planted beds first, then take the marked path to the artwork section.",
      "Turn back from the last open area before the garden’s confirmed closing time.",
    ],
    viewpoints: [
      { name: "Curved planting beds", tip: "Use an open path edge to frame several arcs instead of a single plant." },
      { name: "Framed garden view", tip: "Look for two trees or planting groups that border the next section, and shoot from the path." },
    ],
    faq: { question: "Is Mount Costa the same stop as Admirals Farm Park?", answer: "Each park has its own entrance in Puguis. For Mount Costa use its Longlong address and the garden entrance on Pico–Lamtang Road." },
  },
  "avong-nen-romy": {
    about: "The team at Avong nen Romy runs this private outdoor and events venue in Wangal. The site has roots in local tourism alongside its function as a gathering space. On a day visit, entry follows the venue’s schedule and the space reserved for any event.",
    observation: "A thatched shelter and the tree-lined path are useful landmarks inside an otherwise green setting. The shelter looks different from the approach and from its side. Include the path to show how the building sits in the grounds.",
    route: [
      "Meet your driver at the Lower Wangal Road turn agreed with the venue.",
      "Check in and follow the open path to the thatched shelter or a section staff recommend.",
      "Pause for a seated break if space is available, then return the same way rather than crossing a reserved lawn.",
    ],
    viewpoints: [
      { name: "The path toward the thatch", tip: "Include a stretch of the path and use the surrounding trees as a natural frame." },
      { name: "Shelter roofline", tip: "From the edge of an open path, photograph the roof against the trees without interrupting an event." },
    ],
    faq: { question: "Can I use the shelter during a celebration?", answer: "A booking may reserve the shelter and adjacent lawn. Ask the venue which areas you can photograph or walk through that day." },
  },
  "darjanes-garden": {
    about: "Dario and Jane Montes run this flower farm on Shilan Road. A sunflower crop that bloomed after its intended selling date helped turn their growing beds into a visitor stop. The site continues to grow flowers and seed alongside any visits.",
    observation: "Sunflower heads, stems and rows read differently at three scales. A frame down the aisle shows the field as a working planting, while a side view of a flower head highlights how the leafy stems carry it.",
    route: [
      "Start at DarJane’s own entrance in Shilan and check how conditions affect the open rows.",
      "Walk the outside edge of the field before choosing an open aisle for a closer look.",
      "Return to the entrance if you want to ask about cut stems or take the onward road to another farm.",
    ],
    viewpoints: [
      { name: "End of the public aisle", tip: "Use the lines of sunflowers to show depth without stepping into a bed." },
      { name: "Outer planting row", tip: "Find a side-on view of a full flower head with a backdrop of leaves or sky." },
    ],
    faq: { question: "Will the field look like the blossom photographs all year?", answer: "These are planted crops. Ask DarJane’s which beds are at their best before timing a trip around the sunflowers." },
  },
  "garden-nen-ines": {
    about: "Fernando Gonzales and his family run this anthurium garden in Tebteb, Shilan. The Agricultural Training Institute documents it as an ornamental learning site. The guesthouse and the cultivated beds have different purposes, so ask which garden areas you can visit.",
    observation: "The welcome sign gives an anchor before the paths lead into plantings. Compare glossy coloured spathes with the more muted leaves of foliage varieties. The fine veins and leaf margins can be more revealing than the largest bloom.",
    route: [
      "Look for the garden’s welcome sign in Tebteb and check where the visit starts.",
      "Choose one open anthurium path and compare a flower display with the foliage plants.",
      "Return to the entry. If you are also visiting DarJane’s, confirm the walk and each farm’s access separately.",
    ],
    viewpoints: [
      { name: "Welcome sign", tip: "From the approach, include the surrounding leaves to show the entrance in context." },
      { name: "Anthurium path", tip: "Frame a spathe and its leaves in shade from the aisle without lifting or turning the plant." },
    ],
    faq: { question: "Will I see only flowering anthuriums?", answer: "The garden also grows anthuriums for foliage. Ask the host which examples are easiest to compare on your visit." },
  },
  "cosmic-farm": {
    about: "Rogel Marsan and his family manage Cosmic Farm in Caban, Beckel. The Agricultural Training Institute’s monitoring reports describe it as a working school for practical agriculture. The farm combines vegetable production with scheduled visits and agricultural training.",
    observation: "Raised beds explain more than a list of crops. Notice which plants are sharing a bed and which ground has been rested or replanted. Ask the host how the design changes around the growing season rather than assuming one arrangement is permanent.",
    route: [
      "Reach the Caban meeting point the host confirmed and ask which working areas are open.",
      "Start at a raised bed and compare two crops that share the space.",
      "Finish at a place the family sets aside for discussion or produce sales, and return to the arranged pickup.",
    ],
    viewpoints: [
      { name: "Raised-bed edge", tip: "Photograph along a whole bed from the visitor path to show planting intervals." },
      { name: "Learning visit viewpoint", tip: "If the host agrees, frame a demonstration from outside the working space and leave the group room to see." },
    ],
    faq: { question: "Can I book a brief farm visit instead of a training session?", answer: "Ask the Marsan family for a short orientation. Formal instruction and visitor walks are arranged separately." },
  },
  "la-trinidad-vegetable-trading-post": {
    about: "La Trinidad’s municipal government operates the trading post and public markets. The municipality dates its emergence as a highland vegetable trading hub to the early 1980s. In Pico, the complex serves growers, wholesale traders and shoppers using its designated retail areas.",
    observation: "The covered bagsakan and the market booths carry different kinds of traffic. At the dock, carts and sacks move loads between vehicles and buyers. A glance at the smaller displays on the retail side shows how produce is sold in more manageable quantities.",
    route: [
      "At the Km 5 Pico entrance, ask where the retail side starts.",
      "Browse from the edge of the public aisles, giving carts room to pass.",
      "Meet your driver at the agreed public pickup area away from active delivery lanes.",
    ],
    viewpoints: [
      { name: "Market sign", tip: "Stand where staff say it is safe and take an exterior shot that includes the name." },
      { name: "Retail display", tip: "Ask the vendor first and shoot from the shopping side of the stall." },
    ],
    faq: { question: "Which post should I ask for when using a taxi?", answer: "Name the municipal vegetable trading post at Km 5 in Pico. BAPTC is a separate complex in Betag." },
  },
  "st-padre-pio-parish-beckel": {
    about: "St. Padre Pio Parish looks after this church in Beckel as part of the Roman Catholic Diocese of Baguio. It serves local worshippers. Opening for a quiet stop depends on the parish’s services and ceremonies rather than a tourist admission schedule.",
    observation: "The altar is the centre of the interior. If the doors are open, sight along the aisle from the back to see how the seats face the sanctuary. Leave the altar and the space around it to the parish.",
    route: [
      "Identify the parish on Beckel Road and move to a clear place before looking at the building.",
      "Ask by the entrance whether visitors may go inside and where they can sit.",
      "Leave by the same approach if people are gathering for worship and meet your ride away from the door.",
    ],
    viewpoints: [
      { name: "Church entrance", tip: "Take the exterior from a position clear of Beckel Road traffic and the doorway." },
      { name: "View along the aisle", tip: "If the parish permits a photograph, use the back of the room and avoid showing worshippers." },
    ],
    faq: { question: "Is a closed church a sign that Mass has been cancelled?", answer: "Ask the Beckel parish for its current Mass time. Doors may be closed between services." },
  },
  "puguis-communal-forest": {
    about: "La Trinidad coordinates conservation activities in this communal forest with local participants. The municipality documents tree care and clean-up walks beginning at the Puguis Japanese Trail and the Longlong Police Outpost. Warrior’s Nest is a recreation area within the forest.",
    observation: "Watch how the pine canopy changes between a narrow path and a cleared recreation area. The maintained walking surface is a better place to see this transition than the softer forest floor or planted edges.",
    route: [
      "Ask the barangay whether to enter at the Japanese Trail or Longlong Police Outpost approach.",
      "Stay on the path confirmed for that entrance. Ask whether Warrior’s Nest is reachable before walking deeper.",
      "Return to the same road access if you planned a pickup there, unless staff direct you to another exit.",
    ],
    viewpoints: [
      { name: "Pine path on an open approach", tip: "Use repeated trunks and the turn in the path to show the slope." },
      { name: "Warrior’s Nest approach", tip: "From an open trail, look back toward the trees where the recreation area meets the forest." },
    ],
    faq: { question: "Can I plan a through-walk between the two entrances?", answer: "Ask the barangay which connection is open. For a first visit, arrange pickup on your starting side unless a through-route is confirmed." },
  },
  "beacon-hill-eco-park": {
    about: "Juliet Recel Guidangen is identified by Benguet State University as the owner of Beacon Hill Eco-Park in Golon. The privately run property combines themed installations, garden paths and highland viewpoints. Its day visits and overnight stays are separate arrangements.",
    observation: "The red double-decker and phone box make the built areas easy to recognise. At an open overlook, compare the bright installations with the quieter mountain setting. Low cloud can hide the valley even when the themed paths are open.",
    route: [
      "Start at the park’s Golon entrance and ask which viewing areas are open.",
      "See the bus and nearby installations first, then take the path staff recommend toward an overlook.",
      "Return to the entrance with enough time for the ride down to Acop or the highway.",
    ],
    viewpoints: [
      { name: "Red double-decker", tip: "Frame it from the public path, with space around the vehicle to show the setting." },
      { name: "Open overlook", tip: "Use the edge of the permitted viewing area to frame the slopes through gaps in the cloud." },
    ],
    faq: { question: "Is it worth arriving when thick cloud covers the view?", answer: "The bus and garden installations may still be accessible. Check park conditions before travelling if the view is your main reason to go." },
  },
  "poligs-berry-farm": {
    about: "The Polig family runs this working fruit farm in Golon. Local berries helped grow the family business, and Benguet State University has documented learning visits here. The giant kettle belongs to this farm and shares the site’s entrance.",
    observation: "Berry terraces show how planting rows fit a slope. Look at the change in level from one row to the next and ask which crop is growing in the open beds. The kettle is easiest to recognise as part of a wider scene with the terraces.",
    route: [
      "Follow the Polig’s Berry Farm destination off Labey–Lacamen Provincial Road.",
      "Check at the entrance which crop rows are open, then walk a path the farm allows visitors to use.",
      "Stop by the kettle before returning to the same entrance for your ride.",
    ],
    viewpoints: [
      { name: "Farm sign and terraces", tip: "Show the sign with the stepped planting so the photograph identifies the site." },
      { name: "Giant kettle", tip: "From the open visitor area, leave enough room around the kettle to include the hillside beyond it." },
    ],
    faq: { question: "Can our group visit the kettle without joining berry picking?", answer: "Ask what a general farm visit includes on your date. Enter the picking rows only with permission and check where visitors may pause for photos." },
  },
  "benguet-agri-pinoy-trading-center": {
    about: "Benguet State University’s BAPTC operates with government and industry partners. It was established on university land next to the strawberry fields in Betag, adding a complex for handling, packing and storing local vegetables. It has a different entrance and function from the municipal post in Pico.",
    observation: "The wide bays and the spacing around the buildings make sense once produce is being shifted from deliveries into the trading area. Look at the layout from an approved public space and keep clear of any space built for vehicles.",
    route: [
      "Approach from Strawberry Farm Road and identify the BAPTC entrance separately from the picking plots.",
      "Check in with the office or ask security where visitors may see the building or find vendors.",
      "Use the pedestrian route they indicate back to the gate. Do not use a loading bay as a shortcut.",
    ],
    viewpoints: [
      { name: "Front of the complex", tip: "From the approved approach, include the building name and the loading bays from outside the truck route." },
      { name: "Visitor or vendor area", tip: "With permission, show produce arranged for sale from the side used by customers." },
    ],
    faq: { question: "Can I walk in directly from the strawberry plots?", answer: "The two locations are close, but entry to the centre follows its own gate procedure. Ask the gate staff where pedestrians should use the road." },
  },
  "winaca-eco-cultural-village": {
    about: "The private Winaca site management looks after this outdoor collection in Caponga. Traditional house displays set among the pines help visitors compare building traditions from different Cordilleran communities. Confirm with the venue which dwellings can be viewed or entered.",
    observation: "Start with the roof, then look at the way a house stands above ground and the material used for the walls. When two types look similar, compare their labels and think about how their different supports, entrances and eaves change the space below them.",
    route: [
      "Approach the village from Acop and check in at the entrance named by staff.",
      "Follow an open path to the house displays in the pine grounds and look at their labels before moving on.",
      "Return to the entrance or take a further walk only on the route the staff recommend.",
    ],
    viewpoints: [
      { name: "Side view of a raised house", tip: "Include the ground beneath the floor to show how the structure is supported." },
      { name: "Roof among the pines", tip: "Take a wider view from the main path so the roof can be seen in relation to the trees." },
    ],
    faq: { question: "Are the house interiors included?", answer: "Some can be viewed from outside only. Ask the staff which buildings you may enter and whether a guide is available." },
  },
  "bayokbok-falls": {
    about: "The Sayangan Bayokbok Falls Responders Association issues visiting updates for this site in Tuel. Benguet Provincial Tourism describes the local approach. Use the responders’ advice for decisions about access at the pool, especially after rain or renewed closures.",
    observation: "Rock walls narrow the view around the falls. From an approved dry spot, compare the white water with the dark cliff face and look at how the basin sits below the drop. There is no need to enter the water to see the shape of the pool.",
    route: [
      "Reach the meeting point confirmed in Sayangan rather than aiming a car at the pool pin.",
      "Check in with the local team and follow the approved footpath to a dry viewing area.",
      "Retrace the local route when directed, especially if the team changes water access during your visit.",
    ],
    viewpoints: [
      { name: "Dry viewpoint on the approach", tip: "Frame the rock walls with the visible pool from a place responders approve." },
      { name: "View of the cascade", tip: "Use a tighter crop from the same dry ground instead of moving toward the water." },
    ],
    faq: { question: "Can I still see the falls if swimming is suspended?", answer: "If the local team allows access to the dry viewing area, ask where to stand. A complete closure means postponing the visit." },
  },
  "ambongdolan-caves": {
    about: "The local guides in Ambongdolan arrange cave outings through Tublay Municipal Tourism. The province lists Bengaongao as a cave visit and local outings also include Paterno. The guides confirm which cave or section is open and who can join under the day’s conditions.",
    observation: "The contrast between the light at the entrance and the colour of limestone inside is part of the experience. Look for layers and changes in texture where your guide stops the group. Leave the walls and formations untouched.",
    route: [
      "Meet the local cave team in Ambongdolan at the point they confirm, rather than following a pin underground.",
      "Follow the assigned guide on the open path and stop only where the guide makes room for the group.",
      "Exit with the same group and return to the pickup point agreed during registration.",
    ],
    viewpoints: [
      { name: "Outside the authorised entrance", tip: "Include the change from daylight to shadow from where the guide says it is safe to stop." },
      { name: "Limestone detail", tip: "If the guide approves, frame texture from the marked stopping point without moving or touching anything." },
    ],
    faq: { question: "Can I drive directly to Paterno or Bengaongao and meet a guide there?", answer: "Start with Tublay Municipal Tourism or the local team and use the confirmed meeting point. The named caves are the walk destinations." },
  },
  "amandos-lemon-farm": {
    about: "The Amando family manages its orchard in Amcaway. Agricultural Training Institute documentation names Ana Lyn Amando as operator. The family turned the land into a commercial orchard and began welcoming visitors for lemon picking when crops are ready.",
    observation: "From the path, look at how the canopy sits over each row and where fruit is visible among the branches. A close view of a cluster shows more than pulling one branch into the open. The working rows may vary in what visitors can reach.",
    route: [
      "Use the Amcaway turn off the Labey–Lacamen approach and check in at the named orchard entrance.",
      "Ask which orchard rows are open, then follow the workers’ directions about picking or walking.",
      "Finish where the farm sells or weighs produce, if that service is open, and meet your ride at the gate.",
    ],
    viewpoints: [
      { name: "Open orchard aisle", tip: "Use the spacing between the trees to show how the planting follows the hillside." },
      { name: "Fruit against foliage", tip: "Photograph a lemon from the path without pulling its branch toward the lens." },
    ],
    faq: { question: "What if the trees I can see still have fruit but picking is closed?", answer: "The farm may reserve a row for later harvest. Ask whether fruit is available to buy and keep to the visitor path." },
  },
  "mt-camisong-forest-park": {
    about: "Camisong Property Management Inc. operates this day-use forest park in Sitio Peday. The Municipality of Itogon reported its opening in 2025. The grounds pair pine paths with designed viewpoints such as the Alapaap deck.",
    observation: "Notice how a deck projects the view away from the hillside while the forest paths keep your eye among the trunks. Alapaap and Marahuyo offer different viewpoints. Choose an open terrace that suits your group, particularly if some visitors prefer solid flooring.",
    route: [
      "Check in at the Sitio Peday gate and ask about any deck or path closures.",
      "Start on the pine paths. Follow park signage to Alapaap or Marahuyo according to access and your group’s pace.",
      "Return through the main visitor route, leaving time for your ride back from Loacan.",
    ],
    viewpoints: [
      { name: "Marahuyo terrace", tip: "Use the rail or deck edge to lead the eye toward the valley from within the visitor area." },
      { name: "Alapaap approach", tip: "Frame the projection from the approved approach and keep the queue moving." },
    ],
    faq: { question: "Can I see the views without walking onto glass?", answer: "Ask staff for the open viewing areas with solid footing. Marahuyo and other park paths may suit visitors avoiding the glass." },
  },
  "mount-ulap": {
    about: "The Ampucao barangay government and Mount Ulap Eco-Trail team oversee registration and trail access. The ridge route connects the Ampucao side of Itogon to Sta. Fe. These are different road endpoints, so the finish can affect how you arrange transport.",
    observation: "The ridge changes from wooded sections to more open ground. On the exposed trail, look back before moving on to see how the path follows the crest. The named ridge viewpoints and summit are parts of a single trail, and the guide determines which places your group can reach.",
    route: [
      "Register at the Ampucao point the trail team confirms and meet your local guide.",
      "Follow the current ridge route and stop for photos only where the guide directs.",
      "If doing the full traverse, meet your prearranged ride at the Sta. Fe exit named by the guide.",
    ],
    viewpoints: [
      { name: "Trail sign at Ampucao", tip: "Include the route names and check the current version with the guide." },
      { name: "Designated ridge stop", tip: "Photograph the line of the trail from firm ground, well away from the drop and the path of other walkers." },
    ],
    faq: { question: "Should a driver wait at Ampucao while we hike?", answer: "For a traverse, set the pickup at the confirmed Sta. Fe exit. For a route returning to Ampucao, agree on the same start-side location." },
  },
  "riverview-waterpark": {
    about: "Riverview Waterpark Resort runs this private property on Asin Road in Nangalisan. Tuba lists it as a distinct waterpark. The pools and slides set it apart from nearby venues whose names also mention Asin or hot springs.",
    observation: "The slides and pool deck show how the resort is arranged for swimming, with separate spots for people watching from the side. Ask the staff to identify the areas covered by day admission, especially if only part of your group intends to swim.",
    route: [
      "Use the Riverview gate on Asin Road and ask for day-swimmer check-in.",
      "Approach the open pool areas by the path staff indicate and choose a meeting point with those staying dry.",
      "Return to the visitor gate to meet your driver without blocking arrivals.",
    ],
    viewpoints: [
      { name: "Named hotel and restaurant frontage", tip: "Use the visible sign to identify the resort from the public path." },
      { name: "Pool-side view", tip: "When staff allow, frame a slide and the water from a dry side of the deck and avoid photographing other families." },
    ],
    faq: { question: "Can I meet a group without reserving accommodation?", answer: "Ask the park about day access and which sheds or seating areas need a separate booking." },
  },
  "palm-grove-hot-springs": {
    about: "Palm Grove Hot Springs and Mountain Resort manages its own property at Km 16 Asin, Nangalisan. It is a private business with its own entry arrangements. A swimming visit and a warm-water soak can involve different facilities, so describe the visit you want when checking access.",
    observation: "From the visitor deck, look at the layout of the pools, slides and the steep slopes behind them. The size or colour of a pool is not a guide to its temperature. Ask staff which facilities are for warm-water soaking.",
    route: [
      "Ask for Palm Grove’s entrance at Km 16 Asin and check in with resort staff.",
      "Go to the pool or soaking facility that matches your booking. Use marked paths between the water and seating.",
      "Walk back to the Palm Grove gate and meet your arranged ride there.",
    ],
    viewpoints: [
      { name: "Pool deck", tip: "Use the curve of the blue and yellow slides with a hillside behind it, from a dry area." },
      { name: "Named entrance", tip: "Frame the property sign to distinguish the visit from the neighbouring Asin resorts." },
    ],
    faq: { question: "Can I tell which pools are warm from the resort photos?", answer: "Ask Palm Grove to identify the warm-water facilities and check whether the one you want requires its own booking." },
  },
  "lily-of-the-valley-organic-farm": {
    about: "The Laruan family runs Lily of the Valley in Ampasit, Wangal, where the Agricultural Training Institute has documented vegetable growing and learning visits. The farm and any homestay arrangements share the address but serve different visitor purposes.",
    observation: "Ask the host to show two beds at different stages. Short new growth and mature rows make the farm’s planning easier to see. Look from the side of the planting, where the shape of each bed and the path between them are both visible.",
    route: [
      "Meet the family at the point they confirm off Wangal–Motorpool Road.",
      "Follow the host into the open growing areas and pause where the path is wide enough to compare the rows.",
      "Return to the agreed pickup point without crossing working plots on the way back.",
    ],
    viewpoints: [
      { name: "Side of an open vegetable bed", tip: "Use a low angle from the visitor path to compare the length and growth of two rows." },
      { name: "Covered growing area", tip: "With the host’s permission, put a little of the structure around the crops in the frame." },
    ],
    faq: { question: "Is it possible to see the farm without staying overnight?", answer: "Yes, when a day visit has been arranged with the family. Ask where they want day visitors to meet." },
  },
  "benguet-agro-eco-farm": {
    about: "The Provincial Government of Benguet runs its demonstration farm in Bulala through the Provincial Agriculture Office. An Agricultural Training Institute report records fruit, vegetable and propagation plots. This is a public-sector working site with visits arranged through the office.",
    observation: "Fruit plots, vegetable beds and covered growing areas illustrate different stages of production. Ask the farm team how to see a seedling area and a more established plot. A comparison in the field gives more context than a view from the road.",
    route: [
      "Approach Sitio Bulala in Bayabas from the route confirmed by the agriculture office.",
      "Meet the farm team and follow it to the open demonstration plots.",
      "Return to the reception or gate on the route staff designate so the working lanes stay clear.",
    ],
    viewpoints: [
      { name: "Demonstration beds", tip: "Frame several adjacent rows from the edge of the permitted visitor path." },
      { name: "Greenhouse entrance", tip: "With permission, include the structure and planting from outside the working area." },
    ],
    faq: { question: "Is Benguet Agri-Eco Park a separate listing from the demonstration farm?", answer: "It is a map name for the Bulala site. Use the Bayabas address and confirm the same gate with the Provincial Agriculture Office." },
  },
  "kissing-clouds-agricultural-farm": {
    about: "Kissing Clouds in Badiwan is owned by Joseph Leo Sr. and developed from a garden into a farm open to visitors. The Philippine Information Agency describes its produce picking and landscaped grounds. Public visits follow the farm’s schedule and any special programme on the site.",
    observation: "The grounds rise above the highway tunnel, but the view is best appreciated from inside designated visitor areas. In the planted spaces, compare the visitor landscaping with the beds used to grow marketable crops.",
    route: [
      "Use the Aspiras–Palispis Highway entrance above the Badiwan tunnel and confirm the proper drop-off.",
      "Check in for the open garden and picking areas. Start with the landscaping, then visit an open crop bed if permitted.",
      "Return through the grounds to the entry for pickup and ask where you can buy produce if the beds are closed.",
    ],
    viewpoints: [
      { name: "Garden path inside the site", tip: "Frame the planted edge with the slope behind it from a visitor path." },
      { name: "View toward the valley", tip: "Use an approved overlook inside the property and keep away from the highway shoulder." },
    ],
    faq: { question: "Can I enter from the tunnel portal?", answer: "Use the visitor entrance identified by the farm. Arrange the drop-off or parking there instead of along the highway." },
  },
  "sanagi-agri-tourism-farm": {
    about: "The Bitso family runs Sanagi’s oyster mushroom operation at 523 Begis. The Department of Agriculture identifies Shawnie Dhale Bitso as the proprietor and documents its development as a workplace and a learning site. Visits are by arrangement with the family.",
    observation: "Look at the organisation of the growing shelves and how far clusters project from a bag that is ready for harvest. The working area is compact. Let the host position any sample and look without moving the bags or working equipment.",
    route: [
      "Meet the host near the walking approach from Tan-aw sa Alang by the Badiwan Viaduct.",
      "Follow the host into the open growing area and spend time on one demonstration rather than moving from shelf to shelf.",
      "Return with the host to the agreed collection point or take your arranged produce pickup.",
    ],
    viewpoints: [
      { name: "Growing shelf from the doorway", tip: "With permission, frame the rows without stepping into the host’s workspace." },
      { name: "Sample held by the grower", tip: "If the host offers a sample, photograph the oyster-shaped caps in the available light without moving other bags." },
    ],
    faq: { question: "Is the café landmark part of the farm?", answer: "Tan-aw sa Alang is a road landmark for the last walking stretch. Meet the Bitso family at the point they confirm for Sanagi." },
  },
};

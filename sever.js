/* =========================================
   PART 1: DATA OBJECTS
   ========================================= */

const subjectMapping = {
    "6": ["Mathematics", "Science", "Social Science", "English", "Hindi", "Telugu"],
    "7": ["Mathematics", "Science", "Social Science", "English", "Hindi", "Telugu"],
    "8": ["Mathematics", "Science", "Social Science", "English", "Hindi", "Telugu"],
    "9": ["Mathematics", "Physics", "Chemistry", "Biology", "History", "Geography", "Civics", "Economics", "English", "Hindi"],
    "10": ["Mathematics", "Physics", "Chemistry", "Biology", "History", "Geography", "Civics", "Economics", "English", "Hindi"]
};

const syllabusDB = {
    "6": {
        "Mathematics": ["Knowing Our Numbers", "Whole Numbers", "Playing with Numbers", "Basic Geometrical Ideas", "Understanding Elementary Shapes", "Integers", "Fractions", "Decimals", "Data Handling", "Mensuration", "Algebra", "Ratio and Proportion", "Symmetry", "Practical Geometry"],
        "Science": ["Food: Where Does It Come From", "Components of Food", "Fibre to Fabric", "Sorting Materials into Groups", "Separation of Substances", "Changes Around Us", "Getting to Know Plants", "Body Movements", "The Living Organisms and Their Surroundings", "Motion and Measurement of Distances", "Light Shadows and Reflections", "Electricity and Circuits", "Fun with Magnets", "Water", "Air Around Us", "Garbage In Garbage Out"],
        "Social Science": ["History: What Where How and When", "Geography: The Earth in the Solar System", "Geography: Globe Latitudes and Longitudes", "Geography: Motions of the Earth", "Geography: Maps", "Geography: Major Domains of the Earth", "Geography: Major Landforms of the Earth", "Geography: Our Country India", "Geography: India Climate Vegetation and Wildlife", "Civics: Understanding Diversity", "Civics: Diversity and Discrimination", "Civics: What is Government", "Civics: Key Elements of a Democratic Government", "Civics: Panchayati Raj", "Civics: Rural Administration", "Civics: Urban Administration"],
        "English": ["A Tale of Two Birds", "The Friendly Mongoose", "The Shepherd’s Treasure", "The Old-Clock Shop", "Tansen", "The Monkey and the Crocodile", "The Wonder Called Sleep", "A Pact with the Sun", "What Happened to the Reptiles", "A Strange Wrestling Match"]
    },
    "7": {
        "Mathematics": ["Integers", "Fractions and Decimals", "Data Handling", "Simple Equations", "Lines and Angles", "The Triangle and its Properties", "Congruence of Triangles", "Comparing Quantities", "Rational Numbers", "Practical Geometry", "Perimeter and Area", "Algebraic Expressions", "Exponents and Powers", "Symmetry", "Visualising Solid Shapes"],
        "Science": ["Nutrition in Plants", "Nutrition in Animals", "Fibre to Fabric", "Heat", "Acids Bases and Salts", "Physical and Chemical Changes", "Weather Climate and Adaptations", "Winds Storms and Cyclones", "Soil", "Respiration in Organisms", "Transportation in Animals and Plants", "Reproduction in Plants", "Motion and Time", "Electric Current and Its Effects", "Light", "Water: A Precious Resource", "Forests: Our Lifeline", "Wastewater Story"],
        "Social Science": ["Environment", "Inside Our Earth", "Our Changing Earth", "Air", "Water", "Natural Vegetation and Wild Life", "Human Environment Settlement Transport and Communication", "Human Environment Interaction The Tropical and the Subtropical Region", "Life in the Temperate Grasslands", "Life in the Deserts", "Tracing Changes Through A Thousand Years", "New Kings and Kingdoms", "The Delhi Sultans", "The Mughal Empire", "Rulers and Buildings", "Towns Traders and Craftspersons", "Tribals Dikus and the Vision of a Golden Age", "Devotional Paths to the Divine", "The Making of Regional Cultures", "Eighteenth-Century Political Formations", "On Equality", "Role of the Government in Health", "How the State Government Works", "Growing up as Boys and Girls", "Women Change the World", "Understanding Media", "Understanding Advertising", "Markets Around Us", "A Shirt in the Market"],
        "English": ["Three Questions", "A Gift of Chappals", "Gopal and the Hilsa Fish", "The Ashes That Made Trees Bloom", "Chandni", "The Bear Story", "A Tiger in the House", "The Alien Hand"]
    },
    "8": {
        "Mathematics": ["Rational Numbers", "Linear Equations in One Variable", "Understanding Quadrilaterals", "Practical Geometry", "Data Handling", "Squares and Square Roots", "Cubes and Cube Roots", "Comparing Quantities", "Algebraic Expressions and Identities", "Visualising Solid Shapes", "Mensuration", "Exponents and Powers", "Direct and Inverse Proportions", "Factorisation", "Introduction to Graphs", "Playing with Numbers"],
        "Science": ["Crop Production and Management", "Microorganisms: Friend and Foe", "Synthetic Fibres and Plastics", "Materials: Metals and Non-Metals", "Coal and Petroleum", "Combustion and Flame", "Conservation of Plants and Animals", "Cell — Structure and Functions", "Reproduction in Animals", "Reaching the Age of Adolescence", "Force and Pressure", "Friction", "Sound", "Chemical Effects of Electric Current", "Some Natural Phenomena", "Light", "Stars and The Solar System", "Pollution of Air and Water"],
        "Social Science": ["Resources", "Land Soil Water Natural Vegetation and Wildlife Resources", "Mineral and Power Resources", "Agriculture", "Industries", "Human Resources", "How When and Where", "From Trade to Territory", "Ruling the Countryside", "Tribals Dikus and the Vision of a Golden Age", "When People Rebel", "Colonialism and the City", "Weavers Iron Smelters and Factory Owners", "Civilising the Native Educating the Nation", "Women Caste and Reform", "The Changing World of Visual Arts", "The Making of the National Movement 1870s-1947", "India After Independence", "The Indian Constitution", "Understanding Secularism", "Why Do We Need a Parliament", "Understanding Laws", "Judiciary", "Understanding Our Criminal Justice System", "Understanding Marginalisation", "Confronting Marginalisation", "Public Facilities", "Law and Social Justice"],
        "English": ["The Best Christmas Present in the World", "The Ant and the Cricket", "The Tsunami", "Geography Lesson", "Glimpses of the Past", "Bepin Choudhury’s Lapse of Memory", "The Summit Within", "A Visit to Cambridge", "The Great Stone Face I", "The Great Stone Face II"]
    },
    "9": {
        "Mathematics": ["Number Systems", "Polynomials", "Coordinate Geometry", "Linear Equations in Two Variables", "Introduction to Euclid’s Geometry", "Lines and Angles", "Triangles", "Quadrilaterals", "Areas of Parallelograms and Triangles", "Circles", "Constructions", "Heron’s Formula", "Surface Areas and Volumes", "Statistics", "Probability"],
        "Physics": ["Motion", "Force and Laws of Motion", "Gravitation", "Work and Energy", "Sound"],
        "Chemistry": ["Matter in Our Surroundings", "Is Matter Around Us Pure", "Atoms and Molecules", "Structure of the Atom"],
        "Biology": ["The Fundamental Unit of Life", "Tissues", "Diversity in Living Organisms", "Why Do We Fall Ill", "Natural Resources", "Improvement in Food Resources"],
        "History": ["The French Revolution", "Socialism in Europe and the Russian Revolution", "Nazism and the Rise of Hitler", "Forest Society and Colonialism", "Pastoralists in the Modern World", "Peasants and Farmers", "History and Sport: The Story of Cricket", "Clothing: A Social History"],
        "Geography": ["India Size and Location", "Physical Features of India", "Drainage", "Climate", "Natural Vegetation and Wild Life", "Population"],
        "Civics": ["What is Democracy Why Democracy", "Constitutional Design", "Electoral Politics", "Working of Institutions", "Democratic Rights"],
        "Economics": ["The Story of Village Palampur", "People as Resource", "Poverty as a Challenge", "Food Security in India"],
        "English": ["The Fun They Had", "The Sound of Music", "The Little Girl", "A Truly Beautiful Mind", "The Snake and the Mirror", "My Childhood", "Packing", "Reach for the Top", "The Bond of Love", "Kathmandu", "If I Were You"]
    },
    "10": {
        "Mathematics": ["Real Numbers", "Polynomials", "Pair of Linear Equations in Two Variables", "Quadratic Equations", "Arithmetic Progressions", "Triangles", "Coordinate Geometry", "Introduction to Trigonometry", "Some Applications of Trigonometry", "Circles", "Constructions", "Areas Related to Circles", "Surface Areas and Volumes", "Statistics", "Probability"],
        "Physics": ["Light Reflection and Refraction", "Human Eye and Colourful World", "Electricity", "Magnetic Effects of Electric Current", "Sources of Energy"],
        "Chemistry": ["Chemical Reactions and Equations", "Acids Bases and Salts", "Metals and Non-metals", "Carbon and its Compounds", "Periodic Classification of Elements"],
        "Biology": ["Life Processes", "Control and Coordination", "How do Organisms Reproduce", "Heredity and Evolution", "Our Environment", "Management of Natural Resources"],
        "History": ["The Rise of Nationalism in Europe", "Nationalism in India", "The Making of a Global World", "The Age of Industrialisation", "Print Culture and the Modern World"],
        "Geography": ["Resources and Development", "Forest and Wildlife Resources", "Water Resources", "Agriculture", "Minerals and Energy Resources", "Manufacturing Industries", "Lifelines of National Economy"],
        "Civics": ["Power Sharing", "Federalism", "Democracy and Diversity", "Gender Religion and Caste", "Popular Struggles and Movements", "Political Parties", "Outcomes of Democracy", "Challenges to Democracy"],
        "Economics": ["Development", "Sectors of the Indian Economy", "Money and Credit", "Globalisation and the Indian Economy", "Consumer Rights"],
        "English": ["A Letter to God", "Nelson Mandela Long Walk to Freedom", "Two Stories About Flying", "From the Diary of Anne Frank", "The Hundred Dresses I", "The Hundred Dresses II", "Glimpses of India", "Mijbil the Otter", "Madam Rides the Bus", "The Sermon at Benares", "The Proposal"]
    }
};

const quizDatabase = {
    // --- CLASS 6 ---
    "Knowing Our Numbers": { q: "Which is the greatest 7-digit number?", options: ["9999998", "9999999", "1000000", "9999990"], correct: 1, source: "Arihant (Speed & Revision)" },
    "Whole Numbers": { q: "The whole number which has no predecessor is:", options: ["1", "0", "10", "100"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Playing with Numbers": { q: "If a number is divisible by 9, it must be divisible by:", options: ["6", "2", "3", "4"], correct: 2, source: "PW (Affordability)" },
    "Food: Where Does It Come From": { q: "Which of the following is NOT a source of food?", options: ["Plants", "Animals", "Plastic", "Fungi"], correct: 2, source: "Oswaal (Bulk Practice)" },
    "Components of Food": { q: "Deficiency disease caused by lack of Vitamin C is:", options: ["Scurvy", "Rickets", "Night Blindness", "Beri Beri"], correct: 0, source: "Arihant (Speed & Revision)" },
    "Fibre to Fabric": { q: "Which of the following is a plant fibre?", options: ["Wool", "Silk", "Cotton", "Jute"], correct: 2, source: "Educart (Conceptual Mastery)" },
    "Sorting Materials into Groups": { q: "Materials which can be compressed easily are called:", options: ["Hard", "Soft", "Brittle", "Ductile"], correct: 1, source: "PW (Affordability)" },
    "Separation of Substances": { q: "Which method is used to separate cream from milk?", options: ["Filtration", "Distillation", "Churning", "Winnowing"], correct: 2, source: "Oswaal (Bulk Practice)" },
    "Changes Around Us": { q: "Rusting of iron is an example of:", options: ["Reversible change", "Irreversible change", "Physical change", "Periodic change"], correct: 1, source: "Arihant (Speed & Revision)" },
    "Getting to Know Plants": { q: "Which part of the plant absorbs water from the soil?", options: ["Stem", "Roots", "Leaves", "Flowers"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Body Movements": { q: "The joint which allows movement in all directions is:", options: ["Hinge joint", "Pivot joint", "Ball and socket joint", "Gliding joint"], correct: 2, source: "PW (Affordability)" },
    "The Living Organisms and Their Surroundings": { q: "The process by which plants lose water is called:", options: ["Photosynthesis", "Respiration", "Transpiration", "Germination"], correct: 2, source: "Oswaal (Bulk Practice)" },
    "Motion and Measurement of Distances": { q: "One metre is equal to ____ centimetres.", options: ["10", "100", "1000", "10000"], correct: 1, source: "Arihant (Speed & Revision)" },
    "Light Shadows and Reflections": { q: "A shadow is formed when:", options: ["Light passes through", "Light is absorbed completely", "Light is blocked", "Light is refracted"], correct: 2, source: "Educart (Conceptual Mastery)" },
    "Electricity and Circuits": { q: "The direction of electric current is from:", options: ["Negative to positive terminal", "Positive to negative terminal", "Any direction", "Both directions"], correct: 1, source: "PW (Affordability)" },
    "Fun with Magnets": { q: "Which is not a magnetic material?", options: ["Iron", "Nickel", "Cobalt", "Plastic"], correct: 3, source: "Oswaal (Bulk Practice)" },
    "Water": { q: "Which process is used to kill germs in water?", options: ["Filtration", "Sedimentation", "Chlorination", "Condensation"], correct: 2, source: "Arihant (Speed & Revision)" },
    "Air Around Us": { q: "Which gas is present in the air in the largest amount?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Garbage In Garbage Out": { q: "Which method is best for disposing kitchen waste?", options: ["Burning", "Landfill", "Composting", "Throwing in river"], correct: 2, source: "PW (Affordability)" },
    "History: What Where How and When": { q: "Where did people live about 100 years ago?", options: ["Cities", "Villages", "Both A and B", "None"], correct: 2, source: "Oswaal (Bulk Practice)" },
    "Geography: The Earth in the Solar System": { q: "The planet known as the 'Earth's Twin' is:", options: ["Mars", "Venus", "Jupiter", "Saturn"], correct: 1, source: "Arihant (Speed & Revision)" },
    "Geography: Globe Latitudes and Longitudes": { q: "The 0° Meridian is also known as:", options: ["Equator", "Prime Meridian", "Tropic of Cancer", "Tropic of Capricorn"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Geography: Motions of the Earth": { q: "How much time does the earth take to rotate 360° on its axis?", options: ["12 hours", "24 hours", "365 days", "30 days"], correct: 1, source: "PW (Affordability)" },
    "Geography: Maps": { q: "A scale is needed for:", options: ["Calculating distance", "Showing symbols", "Drawing the map", "Reading the map"], correct: 0, source: "Oswaal (Bulk Practice)" },
    "Geography: Major Domains of the Earth": { q: "The deepest point on the earth is:", options: ["Mariana Trench", "Pacific Ocean", "Indian Ocean", "Atlantic Ocean"], correct: 0, source: "Arihant (Speed & Revision)" },
    "Geography: Major Landforms of the Earth": { q: "A plateau is also known as:", options: ["Tableland", "Highland", "Lowland", "Plain"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "Geography: Our Country India": { q: "India is located in which hemisphere?", options: ["Northern and Eastern", "Northern and Southern", "Eastern and Western", "Southern and Western"], correct: 0, source: "PW (Affordability)" },
    "Geography: India Climate Vegetation and Wildlife": { q: "Which type of vegetation is found in regions with heavy rainfall?", options: ["Thorn forests", "Deciduous forests", "Evergreen forests", "Mangrove forests"], correct: 2, source: "Oswaal (Bulk Practice)" },
    "Civics: Understanding Diversity": { q: "Which of the following is a mark of diversity?", options: ["Speaking different languages", "Wearing different clothes", "Practicing different religions", "All of the above"], correct: 3, source: "Arihant (Speed & Revision)" },
    "Civics: Diversity and Discrimination": { q: "What creates prejudice?", options: ["Preconceived opinion", "Facts", "Science", "Knowledge"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "Civics: What is Government": { q: "Who gives power to the government in a democracy?", options: ["President", "Prime Minister", "People", "Judges"], correct: 2, source: "PW (Affordability)" },
    "Civics: Key Elements of a Democratic Government": { q: "What is the term for voting to choose representatives?", options: ["Selection", "Election", "Nomination", "Appointing"], correct: 1, source: "Oswaal (Bulk Practice)" },
    "Civics: Panchayati Raj": { q: "Who is the head of the Gram Panchayat?", options: ["Sarpanch", "Gram Sabha", "Villagers", "BDO"], correct: 0, source: "Arihant (Speed & Revision)" },
    "Civics: Rural Administration": { q: "The officer in charge of a Police Station is called:", options: ["SHO", "BDO", "Patwari", "Tehsildar"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "Civics: Urban Administration": { q: "The head of a Municipal Corporation is called:", options: ["Mayor", "Commissioner", "Sarpanch", "Collector"], correct: 0, source: "PW (Affordability)" },
    "A Tale of Two Birds": { q: "Where did the two birds live?", options: ["In a cage", "In a forest", "In a house", "In a desert"], correct: 1, source: "Oswaal (Bulk Practice)" },
    "The Friendly Mongoose": { q: "Why did the farmer's wife strike the mongoose?", options: ["It bit her", "She thought it killed her baby", "It stole food", "It made noise"], correct: 1, source: "Arihant (Speed & Revision)" },
    "The Shepherd’s Treasure": { q: "How did the shepherd become rich?", options: ["By digging", "The king rewarded him", "He found treasure", "He was a merchant"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "The Old-Clock Shop": { q: "Who was the author of 'The Old-Clock Shop'?", options: ["Leo Tolstoy", "M. L. Vasanthi", "Ruskin Bond", "Charles Dickens"], correct: 1, source: "PW (Affordability)" },
    "Tansen": { q: "Who was Tansen's father?", options: ["Akbar", "Muhammad Ghous", "Swami Haridas", "Baiju Bawra"], correct: 1, source: "Oswaal (Bulk Practice)" },
    "The Monkey and the Crocodile": { q: "What did the monkey offer to the crocodile?", options: ["A mango", "A banana", "His heart", "A fish"], correct: 2, source: "Arihant (Speed & Revision)" },
    "The Wonder Called Sleep": { q: "What happens to our body during sleep?", options: ["It gets tired", "It rests and repairs", "It grows old", "It stops working"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "A Pact with the Sun": { q: "Who is the author of 'A Pact with the Sun'?", options: ["Saeeda", "A. P. J. Abdul Kalam", "Nelson Mandela", "R. K. Laxman"], correct: 1, source: "PW (Affordability)" },
    "What Happened to the Reptiles": { q: "What is the story 'What Happened to the Reptiles' about?", options: ["Pambupatti village", "A forest fire", "A zoo", "A circus"], correct: 0, source: "Oswaal (Bulk Practice)" },
    "A Strange Wrestling Match": { q: "Who was the wrestler in the story?", options: ["Vijay", "Chandu Pehalwan", "Gama Pehalwan", "Dara Singh"], correct: 1, source: "Arihant (Speed & Revision)" },
    // --- CLASS 7 ---
    "Integers": { q: "What is the additive inverse of -7?", options: ["7", "-7", "1/7", "-1/7"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "Fractions and Decimals": { q: "What is 2.5 x 10?", options: ["0.25", "25", "2.5", "250"], correct: 1, source: "PW (Affordability)" },
    "Data Handling": { q: "The mean of 4, 8, 12 is:", options: ["4", "8", "12", "24"], correct: 1, source: "Oswaal (Bulk Practice)" },
    "Simple Equations": { q: "The solution of the equation x + 3 = 5 is:", options: ["2", "-2", "8", "-8"], correct: 0, source: "Arihant (Speed & Revision)" },
    "Lines and Angles": { q: "The sum of two complementary angles is:", options: ["90°", "180°", "360°", "270°"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "The Triangle and its Properties": { q: "The sum of all interior angles of a triangle is:", options: ["90°", "180°", "270°", "360°"], correct: 1, source: "PW (Affordability)" },
    "Congruence of Triangles": { q: "Two triangles are congruent if they have:", options: ["Same shape", "Same size", "Same shape and size", "Same angles"], correct: 2, source: "Oswaal (Bulk Practice)" },
    "Comparing Quantities": { q: "If 20% of a number is 40, the number is:", options: ["80", "100", "200", "400"], correct: 2, source: "Arihant (Speed & Revision)" },
    "Rational Numbers": { q: "The standard form of 18/-42 is:", options: ["-3/7", "9/-21", "3/-7", "-9/21"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "Practical Geometry": { q: "How many measurements are needed to construct a triangle?", options: ["2", "3", "4", "5"], correct: 1, source: "PW (Affordability)" },
    "Perimeter and Area": { q: "The area of a square with side 5 cm is:", options: ["10 cm²", "20 cm²", "25 cm²", "15 cm²"], correct: 2, source: "Oswaal (Bulk Practice)" },
    "Algebraic Expressions": { q: "The coefficient of x in 5x - 3 is:", options: ["5", "-3", "5x", "x"], correct: 0, source: "Arihant (Speed & Revision)" },
    "Exponents and Powers": { q: "10^5 is equal to:", options: ["1000", "10000", "100000", "100"], correct: 2, source: "Educart (Conceptual Mastery)" },
    "Symmetry": { q: "A regular hexagon has ____ lines of symmetry.", options: ["3", "4", "5", "6"], correct: 3, source: "PW (Affordability)" },
    "Visualising Solid Shapes": { q: "How many faces does a cube have?", options: ["4", "6", "8", "12"], correct: 1, source: "Oswaal (Bulk Practice)" },
    "Nutrition in Plants": { q: "Which pigment absorbs sunlight for photosynthesis?", options: ["Hemoglobin", "Chlorophyll", "Melanin", "Xanthophyll"], correct: 1, source: "Arihant (Speed & Revision)" },
    "Nutrition in Animals": { q: "In amoeba, digestion takes place in:", options: ["Nucleus", "Food vacuole", "Pseudopodia", "Cytoplasm"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Fibre to Fabric": { q: "Silk is obtained from:", options: ["Sheep", "Silkworm", "Goat", "Camel"], correct: 1, source: "PW (Affordability)" },
    "Heat": { q: "Heat transfer in solids occurs by:", options: ["Convection", "Conduction", "Radiation", "Evaporation"], correct: 1, source: "Oswaal (Bulk Practice)" },
    "Acids Bases and Salts": { q: "Lemon juice and vinegar taste:", options: ["Bitter", "Sweet", "Sour", "Salty"], correct: 2, source: "Arihant (Speed & Revision)" },
    "Physical and Chemical Changes": { q: "Burning of paper is a:", options: ["Physical change", "Chemical change", "Both", "None"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Weather Climate and Adaptations": { q: "The daily record of weather is called:", options: ["Climate", "Temperature", "Weather report", "Rainfall"], correct: 2, source: "PW (Affordability)" },
    "Winds Storms and Cyclones": { q: "The center of a cyclone is called:", options: ["Ear", "Eye", "Neck", "Mouth"], correct: 1, source: "Oswaal (Bulk Practice)" },
    "Soil": { q: "The top layer of soil is called:", options: ["Subsoil", "Bedrock", "Topsoil", "Humus"], correct: 2, source: "Arihant (Speed & Revision)" },
    "Respiration in Organisms": { q: "Inhalation of air rich in oxygen is called:", options: ["Exhalation", "Respiration", "Inhalation", "Transpiration"], correct: 2, source: "Educart (Conceptual Mastery)" },
    "Transportation in Animals and Plants": { q: "The pumping organ in our body is:", options: ["Stomach", "Heart", "Lungs", "Brain"], correct: 1, source: "PW (Affordability)" },
    "Reproduction in Plants": { q: "The process by which seeds are dispersed by wind is called:", options: ["Hydrochory", "Anemochory", "Zoochory", "Autochory"], correct: 1, source: "Oswaal (Bulk Practice)" },
    "Motion and Time": { q: "The basic unit of speed is:", options: ["m/s", "km/h", "s/m", "min/s"], correct: 0, source: "Arihant (Speed & Revision)" },
    "Electric Current and Its Effects": { q: "A device used to make or break an electric circuit is:", options: ["Cell", "Switch", "Bulb", "Wire"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Light": { q: "Image formed by a plane mirror is:", options: ["Real and inverted", "Virtual and erect", "Real and erect", "Virtual and inverted"], correct: 1, source: "PW (Affordability)" },
    "Water: A Precious Resource": { q: "Which of the following is NOT a method to conserve water?", options: ["Rainwater harvesting", "Drip irrigation", "Leaking taps", "Closing taps while brushing"], correct: 2, source: "Oswaal (Bulk Practice)" },
    "Forests: Our Lifeline": { q: "The roof of the forest formed by tall trees is called:", options: ["Canopy", "Understorey", "Forest floor", "Shrub layer"], correct: 0, source: "Arihant (Speed & Revision)" },
    "Wastewater Story": { q: "Wastewater treatment involves:", options: ["Physical, Chemical, Biological processes", "Only physical", "Only chemical", "Only biological"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "Environment": { q: "What creates an ecosystem?", options: ["Only living things", "Only non-living things", "Interaction between living and non-living things", "Only animals"], correct: 2, source: "PW (Affordability)" },
    "Inside Our Earth": { q: "The innermost layer of the earth is made of:", options: ["Granite", "Basalt", "Nickel and Iron", "Silica"], correct: 2, source: "Oswaal (Bulk Practice)" },
    "Our Changing Earth": { q: "The movement of plates is caused by:", options: ["Heat and convection currents", "Wind", "Water", "Gravity"], correct: 0, source: "Arihant (Speed & Revision)" },
    "Air": { q: "Which gas is essential for respiration?", options: ["Nitrogen", "Oxygen", "Carbon Dioxide", "Helium"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Water": { q: "Ocean water is salty due to:", options: ["Rivers", "Volcanic eruptions", "Dissolved salts", "Evaporation"], correct: 2, source: "PW (Affordability)" },
    "Natural Vegetation and Wild Life": { q: "Tropical Thorn Forests are found in areas with:", options: ["Heavy rainfall", "Moderate rainfall", "Low rainfall", "No rainfall"], correct: 2, source: "Oswaal (Bulk Practice)" },
    "Human Environment Settlement Transport and Communication": { q: "Which is NOT a means of communication?", options: ["Telephone", "Internet", "Road", "Radio"], correct: 2, source: "Arihant (Speed & Revision)" },
    "Human Environment Interaction The Tropical and the Subtropical Region": { q: "Which is the main crop of the Ganga-Brahmaputra basin?", options: ["Wheat", "Rice", "Cotton", "Sugarcane"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Life in the Temperate Grasslands": { q: "The Prairies are located in:", options: ["South America", "Africa", "North America", "Australia"], correct: 2, source: "PW (Affordability)" },
    "Life in the Deserts": { q: "Ladakh is a cold desert located in:", options: ["Jammu and Kashmir", "Rajasthan", "Gujarat", "Himachal Pradesh"], correct: 0, source: "Oswaal (Bulk Practice)" },
    "Tracing Changes Through A Thousand Years": { q: "Which century is known as the medieval period in India?", options: ["1st to 5th", "7th to 18th", "19th to 20th", "20th to 21st"], correct: 1, source: "Arihant (Speed & Revision)" },
    "New Kings and Kingdoms": { q: "Who was the founder of the Rashtrakuta dynasty?", options: ["Dantidurga", "Amoghavarsha", "Indra III", "Krishna I"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "The Delhi Sultans": { q: "Who was the first Sultan of Delhi?", options: ["Iltutmish", "Qutbuddin Aibak", "Razia Sultana", "Balban"], correct: 1, source: "PW (Affordability)" },
    "The Mughal Empire": { q: "Which Mughal ruler fought the Battle of Khanwa?", options: ["Akbar", "Babur", "Humayun", "Jahangir"], correct: 1, source: "Oswaal (Bulk Practice)" },
    "Rulers and Buildings": { q: "The Taj Mahal was built by:", options: ["Akbar", "Shah Jahan", "Jahangir", "Aurangzeb"], correct: 1, source: "Arihant (Speed & Revision)" },
    "Towns Traders and Craftspersons": { q: "Which was the first English factory in India?", options: ["Madras", "Calcutta", "Surat", "Bombay"], correct: 2, source: "Educart (Conceptual Mastery)" },
    "Tribals Dikus and the Vision of a Golden Age": { q: "Which movement was led by Birsa Munda?", options: ["Peasant Movement", "Munda Movement", "Forest Movement", "Revolt of 1857"], correct: 1, source: "PW (Affordability)" },
    "Devotional Paths to the Divine": { q: "Which saint rejected major religious traditions like Vedas and sacrifices?", options: ["Kabir", "Ramanuja", "Shankaradeva", "Basant"], correct: 0, source: "Oswaal (Bulk Practice)" },
    "The Making of Regional Cultures": { q: "Which dance form is associated with Kerala?", options: ["Kathakali", "Bharatanatyam", "Kuchipudi", "Odissi"], correct: 0, source: "Arihant (Speed & Revision)" },
    "Eighteenth-Century Political Formations": { q: "Who founded the independent state of Hyderabad?", options: ["Nizam-ul-Mulk Asaf Jah", "Sa'adat Khan", "Murshid Quli Khan", "Alivardi Khan"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "On Equality": { q: "The Universal Declaration of Human Rights was adopted in:", options: ["1945", "1948", "1950", "1952"], correct: 1, source: "PW (Affordability)" },
    "Role of the Government in Health": { q: "Which is a public health care facility?", options: ["Private clinic", "Nursing home", "Government hospital", "Dispensary"], correct: 2, source: "Oswaal (Bulk Practice)" },
    "How the State Government Works": { q: "The head of the state is called:", options: ["Chief Minister", "Governor", "Chief Secretary", "President"], correct: 1, source: "Arihant (Speed & Revision)" },
    "Growing up as Boys and Girls": { q: "The term 'Devi' is used for:", options: ["Goddess", "Demon", "King", "Saint"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "Women Change the World": { q: "Who was the first woman President of India?", options: ["Indira Gandhi", "Pratibha Patil", "Sarojini Naidu", "Sushma Swaraj"], correct: 1, source: "PW (Affordability)" },
    "Understanding Media": { q: "What is 'mass media'?", options: ["Personal communication", "Means of communication reaching a large audience", "Classroom teaching", "Telegraph"], correct: 1, source: "Oswaal (Bulk Practice)" },
    "Understanding Advertising": { q: "An advertisement aims to:", options: ["Inform only", "Persuade people to buy products", "Educate people", "Critique products"], correct: 1, source: "Arihant (Speed & Revision)" },
    "Markets Around Us": { q: "A market where goods are sold directly to consumers is:", options: ["Wholesale market", "Retail market", "Weekly market", "Mall"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "A Shirt in the Market": { q: "Who puts the label on the shirt?", options: ["Weaver", "Exporter", "Businessman", "Merchant"], correct: 2, source: "PW (Affordability)" },
    "Three Questions": { q: "Who wrote the story 'Three Questions'?", options: ["Leo Tolstoy", "Anton Chekhov", "Rabindranath Tagore", "William Wordsworth"], correct: 0, source: "Oswaal (Bulk Practice)" },
    "A Gift of Chappals": { q: "What did Mr. Rama Rao give to the music master?", options: ["Chappals", "A mango", "Money", "A coconut"], correct: 0, source: "Arihant (Speed & Revision)" },
    "Gopal and the Hilsa Fish": { q: "How did Gopal distract everyone from the fish?", options: ["By singing", "By dancing", "By dressing strangely", "By running"], correct: 2, source: "Educart (Conceptual Mastery)" },
    "The Ashes That Made Trees Bloom": { q: "Who rewarded the old couple?", options: ["The dog", "The farmer", "The king", "A traveller"], correct: 2, source: "PW (Affordability)" },
    "Chandni": { q: "Who was the owner of Chandni?", options: ["Abbu Khan", "The narrator", "A hunter", "A shepherd"], correct: 0, source: "Oswaal (Bulk Practice)" },
    "The Bear Story": { q: "What did the lady think about the bear?", options: ["It was dangerous", "It was her son", "It was wild", "It was hungry"], correct: 1, source: "Arihant (Speed & Revision)" },
    "A Tiger in the House": { q: "What was the name of the tiger?", options: ["Timothy", "Sheru", "Raja", "Tiger"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "The Alien Hand": { q: "Who is the author of 'The Alien Hand'?", options: ["Jayant Narlikar", "Isaac Asimov", "H.G. Wells", "Arthur C. Clarke"], correct: 0, source: "PW (Affordability)" },
    // --- CLASS 8 ---
    "Rational Numbers": { q: "The additive inverse of 3/7 is:", options: ["3/7", "-3/7", "7/3", "-7/3"], correct: 1, source: "Oswaal (Bulk Practice)" },
    "Linear Equations in One Variable": { q: "Solve: 3x - 5 = 10. x = ?", options: ["3", "5", "15", "4"], correct: 1, source: "Arihant (Speed & Revision)" },
    "Understanding Quadrilaterals": { q: "Sum of exterior angles of a polygon is:", options: ["180°", "360°", "540°", "(n-2) x 180°"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Practical Geometry": { q: "To construct a quadrilateral, we need ____ independent measurements.", options: ["3", "4", "5", "6"], correct: 2, source: "PW (Affordability)" },
    "Data Handling": { q: "A circle graph is also called:", options: ["Bar graph", "Pie chart", "Histogram", "Pictograph"], correct: 1, source: "Oswaal (Bulk Practice)" },
    "Squares and Square Roots": { q: "Which of the following is a perfect square?", options: ["23", "25", "27", "29"], correct: 1, source: "Arihant (Speed & Revision)" },
    "Cubes and Cube Roots": { q: "The cube root of 64 is:", options: ["2", "4", "8", "6"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Comparing Quantities": { q: "If SP = 500 and Profit = 100, CP is:", options: ["400", "600", "300", "200"], correct: 0, source: "PW (Affordability)" },
    "Algebraic Expressions and Identities": { q: "(a + b)(a - b) is equal to:", options: ["a^2 + b^2", "a^2 - b^2", "2ab", "a + b"], correct: 1, source: "Oswaal (Bulk Practice)" },
    "Visualising Solid Shapes": { q: "A 2D shape of a 3D object is called:", options: ["Face", "Vertex", "Edge", "Net"], correct: 3, source: "Arihant (Speed & Revision)" },
    "Mensuration": { q: "The area of a trapezium is:", options: ["(a+b) x h", "1/2(a+b) x h", "1/3(a+b) x h", "a x b"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Exponents and Powers": { q: "(-2)^3 is equal to:", options: ["-6", "-8", "6", "8"], correct: 1, source: "PW (Affordability)" },
    "Direct and Inverse Proportions": { q: "If x and y are in direct proportion, x/y = ?", options: ["0", "1", "k", "constant"], correct: 2, source: "Oswaal (Bulk Practice)" },
    "Factorisation": { q: "Factorise: 3x^2 - 9x", options: ["3x(x-3)", "3x(x+3)", "x(3x-9)", "3(x^2-3)"], correct: 0, source: "Arihant (Speed & Revision)" },
    "Introduction to Graphs": { q: "The x-coordinate is called:", options: ["Ordinate", "Abscissa", "Origin", "Quadrant"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Playing with Numbers": { q: "The general form of a 2-digit number is:", options: ["10a + b", "a + 10b", "ab", "10b + a"], correct: 0, source: "PW (Affordability)" },
    "Crop Production and Management": { q: "Which of the following is a Rabi crop?", options: ["Paddy", "Maize", "Wheat", "Bajra"], correct: 2, source: "Oswaal (Bulk Practice)" },
    "Microorganisms: Friend and Foe": { q: "Yeast is used in the production of:", options: ["Sugar", "Alcohol", "Hydrochloric acid", "Oxygen"], correct: 1, source: "Arihant (Speed & Revision)" },
    "Synthetic Fibres and Plastics": { q: "Polyester is a:", options: ["Natural fibre", "Synthetic fibre", "Metal", "Mineral"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Materials: Metals and Non-Metals": { q: "Which of the following is a non-metal?", options: ["Iron", "Copper", "Sulphur", "Aluminum"], correct: 2, source: "PW (Affordability)" },
    "Coal and Petroleum": { q: "Which is NOT a fossil fuel?", options: ["Coal", "Petroleum", "Natural Gas", "Biogas"], correct: 3, source: "Oswaal (Bulk Practice)" },
    "Combustion and Flame": { q: "The lowest temperature at which a substance catches fire is its:", options: ["Ignition temperature", "Melting point", "Boiling point", "Freezing point"], correct: 0, source: "Arihant (Speed & Revision)" },
    "Conservation of Plants and Animals": { q: "The area meant for the protection of wild animals is called:", options: ["Zoo", "Sanctuary", "Park", "Garden"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Cell — Structure and Functions": { q: "The basic unit of life is:", options: ["Tissue", "Organ", "Cell", "Organism"], correct: 2, source: "PW (Affordability)" },
    "Reproduction in Animals": { q: "The fusion of male and female gametes is called:", options: ["Fertilization", "Gestation", "Puberty", "Menstruation"], correct: 0, source: "Oswaal (Bulk Practice)" },
    "Reaching the Age of Adolescence": { q: "Which hormone is responsible for secondary sexual characters in males?", options: ["Estrogen", "Testosterone", "Insulin", "Adrenaline"], correct: 1, source: "Arihant (Speed & Revision)" },
    "Force and Pressure": { q: "The SI unit of force is:", options: ["Newton", "Joule", "Pascal", "Watt"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "Friction": { q: "Friction is:", options: ["Useful always", "Harmful always", "Both useful and harmful", "Neither"], correct: 2, source: "PW (Affordability)" },
    "Sound": { q: "Sound cannot travel through:", options: ["Solids", "Liquids", "Gases", "Vacuum"], correct: 3, source: "Oswaal (Bulk Practice)" },
    "Chemical Effects of Electric Current": { q: "The process of depositing a layer of metal on another metal using electricity is:", options: ["Electroplating", "Electrolysis", "Galvanisation", "Corrosion"], correct: 0, source: "Arihant (Speed & Revision)" },
    "Some Natural Phenomena": { q: "Which device is used to protect buildings from lightning?", options: ["Conductor", "Insulator", "Lightning conductor", "Switch"], correct: 2, source: "Educart (Conceptual Mastery)" },
    "Light": { q: "The splitting of white light into its components is called:", options: ["Reflection", "Refraction", "Dispersion", "Diffraction"], correct: 2, source: "PW (Affordability)" },
    "Stars and The Solar System": { q: "Which planet is known as the 'Red Planet'?", options: ["Venus", "Jupiter", "Mars", "Saturn"], correct: 2, source: "Oswaal (Bulk Practice)" },
    "Pollution of Air and Water": { q: "Which gas is the major component of air pollution?", options: ["Oxygen", "Nitrogen", "Carbon monoxide", "Hydrogen"], correct: 2, source: "Arihant (Speed & Revision)" },
    "Resources": { q: "Resources that are inexhaustible are called:", options: ["Natural", "Renewable", "Non-renewable", "Human"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Land Soil Water Natural Vegetation and Wildlife Resources": { q: "Black soil is also known as:", options: ["Alluvial soil", "Regur soil", "Laterite soil", "Arid soil"], correct: 1, source: "PW (Affordability)" },
    "Mineral and Power Resources": { q: "Which mineral is used to make electric wires?", options: ["Copper", "Aluminum", "Gold", "Both A and B"], correct: 3, source: "Oswaal (Bulk Practice)" },
    "Agriculture": { q: "Which type of farming is practiced in areas of high rainfall?", options: ["Subsistence farming", "Commercial farming", "Intensive subsidence farming", "Shifting cultivation"], correct: 2, source: "Arihant (Speed & Revision)" },
    "Industries": { q: "The 'Silicon Valley' of India is located in:", options: ["Bangalore", "Hyderabad", "Chennai", "Noida"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "Human Resources": { q: "The most abundant resource on earth is:", options: ["Minerals", "Forests", "People", "Water"], correct: 2, source: "PW (Affordability)" },
    "How When and Where": { q: "Who introduced the periodisation of Indian History?", options: ["James Mill", "James Prinsep", "William Jones", "Max Muller"], correct: 0, source: "Oswaal (Bulk Practice)" },
    "From Trade to Territory": { q: "The last powerful Mughal ruler was:", options: ["Akbar", "Aurangzeb", "Shah Jahan", "Babur"], correct: 1, source: "Arihant (Speed & Revision)" },
    "Ruling the Countryside": { q: "The Permanent Settlement was introduced in:", options: ["1793", "1795", "1800", "1810"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "Tribals Dikus and the Vision of a Golden Age": { q: "The Khonds were a tribe from:", options: ["Odisha", "Jharkhand", "Chhattisgarh", "Madhya Pradesh"], correct: 0, source: "PW (Affordability)" },
    "When People Rebel": { q: "Who led the Revolt of 1857 in Kanpur?", options: ["Rani Lakshmibai", "Nana Saheb", "Bahadur Shah Zafar", "Tatya Tope"], correct: 1, source: "Oswaal (Bulk Practice)" },
    "Colonialism and the City": { q: "Which city was developed by the British as a presidency city?", options: ["Madras", "Bombay", "Calcutta", "All of the above"], correct: 3, source: "Arihant (Speed & Revision)" },
    "Weavers Iron Smelters and Factory Owners": { q: "The first cotton mill in India was set up in:", options: ["Bombay", "Calcutta", "Ahmedabad", "Kanpur"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "Civilising the Native Educating the Nation": { q: "The Macaulay Minute was about:", options: ["Social reforms", "Education policy", "Land revenue", "Judicial system"], correct: 1, source: "PW (Affordability)" },
    "Women Caste and Reform": { q: "Who started the Satya Shodhak Samaj?", options: ["Jyotirao Phule", "B.R. Ambedkar", "Raja Ram Mohan Roy", "Ishwar Chandra Vidyasagar"], correct: 0, source: "Oswaal (Bulk Practice)" },
    "The Changing World of Visual Arts": { q: "Raja Ravi Varma was a famous:", options: ["Writer", "Painter", "Musician", "Sculptor"], correct: 1, source: "Arihant (Speed & Revision)" },
    "The Making of the National Movement 1870s-1947": { q: "Who started the Civil Disobedience Movement?", options: ["Subhas Chandra Bose", "Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "India After Independence": { q: "When was the Constitution of India adopted?", options: ["1947", "1950", "1952", "1949"], correct: 3, source: "PW (Affordability)" },
    "The Indian Constitution": { q: "The Constitution of India begins with:", options: ["The Preamble", "Fundamental Rights", "Directive Principles", "Union Territories"], correct: 0, source: "Oswaal (Bulk Practice)" },
    "Understanding Secularism": { q: "In a secular state, the state does not:", options: ["Have a religion", "Protect minorities", "Treat all religions equally", "Allow freedom of religion"], correct: 0, source: "Arihant (Speed & Revision)" },
    "Why Do We Need a Parliament": { q: "Parliament enables citizens to hold the government:", options: ["Responsible", "Irresponsible", "Powerful", "Weak"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "Understanding Laws": { q: "A law against domestic violence was passed in:", options: ["2005", "2000", "1995", "2010"], correct: 0, source: "PW (Affordability)" },
    "Judiciary": { q: "The Supreme Court is located in:", options: ["Mumbai", "Chennai", "Kolkata", "New Delhi"], correct: 3, source: "Oswaal (Bulk Practice)" },
    "Understanding Our Criminal Justice System": { q: "Who files an FIR?", options: ["Police", "Judge", "Victim", "Lawyer"], correct: 0, source: "Arihant (Speed & Revision)" },
    "Understanding Marginalisation": { q: "Adivasis are:", options: ["Rich farmers", "Indigenous people", "Urban poor", "Businessmen"], correct: 1, source: "Educart (Conceptual Mastery)" },
    "Confronting Marginalisation": { q: "Which Article of the Constitution prohibits untouchability?", options: ["14", "15", "16", "17"], correct: 3, source: "PW (Affordability)" },
    "Public Facilities": { q: "Which is a public facility?", options: ["Private car", "Tap water", "Mobile phone", "Laptop"], correct: 1, source: "Oswaal (Bulk Practice)" },
    "Law and Social Justice": { q: "Which act was passed to protect the environment?", options: ["Environment Protection Act, 1986", "Water Act, 1974", "Air Act, 1981", "All of the above"], correct: 3, source: "Arihant (Speed & Revision)" },
    "The Best Christmas Present in the World": { q: "Who wrote the letter to Connie?", options: ["Jim", "Hans Wolf", "The author", "A soldier"], correct: 2, source: "Educart (Conceptual Mastery)" },
    "The Ant and the Cricket": { q: "What did the cricket do in summer?", options: ["Worked hard", "Sang and danced", "Stored food", "Migrated"], correct: 1, source: "PW (Affordability)" },
    "The Tsunami": { q: "Who saved Meghna?", options: ["A boat", "A floating log", "Her mother", "A dolphin"], correct: 1, source: "Oswaal (Bulk Practice)" },
    "Geography Lesson": { q: "Who is the poet of 'Geography Lesson'?", options: ["Zulfikar Ghose", "Ruskin Bond", "Robert Frost", "Walt Whitman"], correct: 0, source: "Arihant (Speed & Revision)" },
    "Glimpses of the Past": { q: "When did the Battle of Plassey take place?", options: ["1757", "1764", "1857", "1947"], correct: 0, source: "Educart (Conceptual Mastery)" },
    "Bepin Choudhury’s Lapse of Memory": { q: "What was Bepin Babu suffering from?", options: ["Amnesia", "Fever", "Depression", "Prank"], correct: 3, source: "PW (Affordability)" },
    "The Summit Within": { q: "Who is the author of 'The Summit Within'?", options: ["H.P.S. Ahluwalia", "Jon Krakauer", "Tenzing Norgay", "Edmund Hillary"], correct: 0, source: "Oswaal (Bulk Practice)" },
    "A Visit to Cambridge": { q: "Where is Cambridge located?", options: ["USA", "UK", "France", "Germany"], correct: 1, source: "Arihant (Speed & Revision)" },
    "The Great Stone Face I": { q: "What did Ernest wish to see?", options: ["The king", "The prophecy", "The Stone Face", "A"], correct: 2, source: "Educart (Conceptual Mastery)" }
};

/* =========================================
   PART 2: SERVER LOGIC
   ========================================= */

const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Enable CORS
app.use(cors()); 
app.use(express.json());

// --- API ENDPOINTS ---

// 1. Get Subjects
app.get('/api/subjects', (req, res) => {
    const classVal = req.query.class;
    if (!subjectMapping[classVal]) return res.status(404).json({ error: "Class not found" });
    res.json(subjectMapping[classVal]);
});

// 2. Get Syllabus
app.get('/api/syllabus', (req, res) => {
    const classVal = req.query.class;
    const subjectVal = req.query.subject;
    if (syllabusDB[classVal] && syllabusDB[classVal][subjectVal]) {
        res.json(syllabusDB[classVal][subjectVal]);
    } else {
        res.status(404).json({ error: "Syllabus not found" });
    }
});

// 3. Get Quiz
app.get('/api/quiz', (req, res) => {
    const topicName = req.query.topic;
    if (quizDatabase[topicName]) {
        res.json(quizDatabase[topicName]);
    } else {
        res.json({
            q: "No quiz available for this topic yet.",
            options: ["Okay", "I'll study more"],
            correct: 0,
            source: "System"
        });
    }
});

// --- START SERVER ---
app.listen(PORT, () => {
    console.log(`------------------------------------------------`);
    console.log(`✅ Server is running successfully!`);
    console.log(`📍 Click this link: http://localhost:${PORT}`);
    console.log(`------------------------------------------------`);
});

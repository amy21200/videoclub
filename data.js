// Catalogue : titre | année | F film, S série | minutes (film ou épisode, environ) | genres (le premier fait la jaquette) | ambiances | auteur | résumé | pays
// Ambiances : d détente, r rire, e émouvant, i intense, t tordu, s sombre, g grand spectacle, f famille, l contemplatif, x barré, w solaire, p pépite
const RAW=`
Inception|2010|F|148|sf ac th|t i g|Christopher Nolan|Un voleur s’infiltre dans les rêves pour y planter une idée.
Interstellar|2014|F|169|sf dr av|e t g|Christopher Nolan|Un père traverse un trou de ver pour trouver un nouveau foyer à l’humanité.
The Dark Knight|2008|F|152|ac cr th|i s g|Christopher Nolan|Batman affronte le Joker, qui veut plonger Gotham dans le chaos.
Matrix|1999|F|136|sf ac|t i g|Les Wachowski|Un pirate informatique découvre que son monde est une simulation.
Blade Runner 2049|2017|F|164|sf dr th|s t g|Denis Villeneuve|Un policier réplicant déterre un secret vieux de trente ans.
Premier Contact|2016|F|116|sf dr|e t|Denis Villeneuve|Une linguiste tente de parler avec des visiteurs venus d’ailleurs.
Dune|2021|F|155|sf av|g i|Denis Villeneuve|L’héritier d’une grande famille arrive sur la planète la plus convoitée.
Prisoners|2013|F|153|th cr dr|s i|Denis Villeneuve|Deux fillettes disparaissent et un père perd patience avec l’enquête.
Alien|1979|F|117|ho sf|i s|Ridley Scott|L’équipage d’un cargo spatial fait monter à bord une créature mortelle.
Gladiator|2000|F|155|hi ac dr|i g e|Ridley Scott|Un général trahi devient gladiateur et cherche à se venger.
Retour vers le futur|1985|F|116|sf co av|d r f|Robert Zemeckis|Un lycéen voyage en 1955 et met en péril sa propre naissance.
Forrest Gump|1994|F|142|dr ro co|e d|Robert Zemeckis|Un homme simple traverse trente ans d’histoire américaine.
Jurassic Park|1993|F|127|av sf|g f i|Steven Spielberg|Un parc de dinosaures échappe au contrôle de ses créateurs.
Les Aventuriers de l’arche perdue|1981|F|115|av ac|g d f|Steven Spielberg|Indiana Jones court après l’Arche d’alliance avant les nazis.
Arrête-moi si tu peux|2002|F|141|cr co dr|d|Steven Spielberg|Un faussaire surdoué file entre les doigts d’un agent du FBI.
Mad Max : Fury Road|2015|F|120|ac sf av|i g|George Miller|Une course-poursuite géante dans un désert sans eau ni loi.
Le Seigneur des anneaux : La Communauté de l’anneau|2001|F|178|fa av|g e|Peter Jackson|Neuf compagnons partent détruire un anneau maléfique.
Harry Potter à l’école des sorciers|2001|F|152|fa av|f d g|Chris Columbus|Un orphelin apprend qu’il est sorcier et entre à Poudlard.
Le Labyrinthe de Pan|2006|F|118|fa dr hi|s e|Guillermo del Toro|Dans l’Espagne de 1944, une fillette découvre un royaume caché.
Le Voyage de Chihiro|2001|F|125|an fa av|e f|Hayao Miyazaki|Une fillette travaille aux bains des esprits pour sauver ses parents.
Princesse Mononoké|1997|F|134|an fa av|g e i|Hayao Miyazaki|Un prince maudit se retrouve entre une forge et les dieux de la forêt.
Mon voisin Totoro|1988|F|86|an fa|d f e|Hayao Miyazaki|Deux sœurs rencontrent l’esprit géant de la forêt voisine.
Your Name.|2016|F|106|an ro fa|e|Makoto Shinkai|Deux adolescents échangent leurs corps sans se connaître.
Là-haut|2009|F|96|an av co|e f d|Pixar|Un vieil homme attache des milliers de ballons à sa maison.
Coco|2017|F|105|an fa co|e f d|Pixar|Un garçon passionné de musique se retrouve au pays des morts.
Spider-Man: New Generation|2018|F|117|an ac sf|g f d|Sony Animation|Miles Morales découvre qu’il n’est pas le seul Spider-Man.
Persepolis|2007|F|95|an dr hi|e|Marjane Satrapi|Une jeune Iranienne grandit entre la révolution et l’exil.
Intouchables|2011|F|112|co dr|r e d|Éric Toledano et Olivier Nakache|Un riche tétraplégique engage un aide à domicile inattendu.
Le Sens de la fête|2017|F|117|co|r d|Éric Toledano et Olivier Nakache|Un traiteur tente de sauver un mariage qui déraille.
Le Dîner de cons|1998|F|80|co|r d|Francis Veber|Un éditeur invite un idiot à dîner et le regrette aussitôt.
La Cité de la peur|1994|F|99|co cr|r d|Alain Berbérian et Les Nuls|Un tueur suit la promotion d’un film d’horreur à Cannes.
OSS 117 : Le Caire, nid d’espions|2006|F|99|co av|r d|Michel Hazanavicius|Un espion français très sûr de lui sème la gêne en Égypte.
Astérix et Obélix : Mission Cléopâtre|2002|F|107|co av|r f d|Alain Chabat|Trois mois pour bâtir un palais, avec un peu de potion magique.
La Grande Vadrouille|1966|F|132|co hi av|r f d|Gérard Oury|Deux Français aident des aviateurs anglais à fuir l’Occupation.
Le Fabuleux Destin d’Amélie Poulain|2001|F|122|ro co|d e|Jean-Pierre Jeunet|Une serveuse de Montmartre décide d’arranger la vie des autres.
La Haine|1995|F|98|dr cr|s i|Mathieu Kassovitz|Vingt-quatre heures avec trois amis au lendemain d’une émeute.
Léon|1994|F|110|ac th cr|i e|Luc Besson|Un tueur solitaire recueille la petite voisine.
Un prophète|2009|F|155|cr dr|i s|Jacques Audiard|Un jeune détenu apprend à survivre, puis à régner.
Anatomie d’une chute|2023|F|151|dr th cr|i|Justine Triet|Une romancière est jugée pour la mort de son mari.
Portrait de la jeune fille en feu|2019|F|122|ro dr hi|e|Céline Sciamma|Une peintre doit faire en secret le portrait d’une future mariée.
Parasite|2019|F|132|th dr co|i t s|Bong Joon-ho|Une famille pauvre s’installe peu à peu chez des riches.
Memories of Murder|2003|F|131|cr th dr|s i|Bong Joon-ho|Des policiers dépassés traquent un tueur en série en Corée.
Old Boy|2003|F|120|th ac|s i t|Park Chan-wook|Enfermé quinze ans sans explication, un homme cherche le coupable.
Seven|1995|F|127|th cr|s i|David Fincher|Deux inspecteurs suivent un tueur inspiré par les péchés capitaux.
Fight Club|1999|F|139|th dr|t s i|David Fincher|Un employé insomniaque fonde un club de combat clandestin.
Gone Girl|2014|F|149|th cr|t s i|David Fincher|Une femme disparaît et tout accuse son mari.
Pulp Fiction|1994|F|154|cr co th|r i|Quentin Tarantino|Gangsters, boxeur et braqueurs se croisent à Los Angeles.
Django Unchained|2012|F|165|ac dr hi|i g|Quentin Tarantino|Un esclave affranchi devient chasseur de primes pour sauver sa femme.
Les Affranchis|1990|F|146|cr dr|i s|Martin Scorsese|L’ascension et la chute d’un jeune homme dans la mafia.
Shutter Island|2010|F|138|th dr|t s i|Martin Scorsese|Un marshal enquête dans un hôpital psychiatrique isolé.
Le Parrain|1972|F|175|cr dr|i s|Francis Ford Coppola|Le fils discret d’un chef mafieux prend la relève.
Usual Suspects|1995|F|106|cr th|t i|Bryan Singer|Un survivant raconte un coup monté par le mystérieux Keyser Söze.
Memento|2000|F|113|th cr|t i|Christopher Nolan|Un homme sans mémoire immédiate cherche l’assassin de sa femme.
À couteaux tirés|2019|F|130|cr co|d r|Rian Johnson|Un détective élégant démonte une famille d’héritiers suspects.
The Grand Budapest Hotel|2014|F|99|co av cr|d r|Wes Anderson|Un concierge et son lobby boy se disputent un tableau et un héritage.
Get Out|2017|F|104|ho th|i s t|Jordan Peele|Un week-end chez les beaux-parents devient très inquiétant.
Shining|1980|F|144|ho|s i t|Stanley Kubrick|Un écrivain perd la raison dans un hôtel coupé du monde.
Sans un bruit|2018|F|90|ho sf|i|John Krasinski|Une famille vit en silence pour échapper à des créatures.
Dernier train pour Busan|2016|F|118|ho ac|i e|Yeon Sang-ho|Des passagers affrontent une invasion de zombies à bord d’un train.
La La Land|2016|F|128|ro dr co|e d|Damien Chazelle|Une actrice et un pianiste s’aiment et courent après leurs rêves.
Whiplash|2014|F|106|dr|i|Damien Chazelle|Un jeune batteur subit un professeur tyrannique.
Eternal Sunshine of the Spotless Mind|2004|F|108|ro sf dr|e t|Michel Gondry|Un couple fait effacer ses souvenirs de l’autre.
Titanic|1997|F|194|ro dr hi|e g|James Cameron|Deux jeunes gens que tout sépare s’aiment à bord du paquebot.
Orgueil et Préjugés|2005|F|129|ro dr hi|e d|Joe Wright|Elizabeth Bennet et M. Darcy se jugent trop vite.
Coup de foudre à Notting Hill|1999|F|124|ro co|d r|Roger Michell|Un libraire londonien tombe amoureux d’une star.
La Liste de Schindler|1993|F|195|hi dr|e s|Steven Spielberg|Un industriel allemand sauve plus de mille Juifs de la Shoah.
Oppenheimer|2023|F|180|hi dr|i g|Christopher Nolan|Le physicien qui a dirigé la mise au point de la bombe atomique.
Breaking Bad|2008|S|47|cr dr th|i s|Vince Gilligan|Un professeur de chimie malade se met à fabriquer de la drogue.
Better Call Saul|2015|S|50|cr dr|i|Vince Gilligan|Comment un petit avocat est devenu Saul Goodman.
Les Soprano|1999|S|55|cr dr|s i|David Chase|Un chef mafieux du New Jersey commence une thérapie.
The Wire|2002|S|58|cr dr|s i|David Simon|Baltimore vue par ses policiers, ses dealers et ses institutions.
True Detective|2014|S|58|cr th dr|s i|Nic Pizzolatto|Deux enquêteurs hantés par un meurtre rituel en Louisiane.
Sherlock|2010|S|90|cr th|t d|Steven Moffat et Mark Gatiss|Sherlock Holmes et Watson enquêtent dans le Londres actuel.
Mindhunter|2017|S|55|cr th dr|s i|David Fincher|Des agents du FBI interrogent des tueurs pour les comprendre.
Peaky Blinders|2013|S|58|cr hi dr|i s|Steven Knight|Un gang familial prend le pouvoir à Birmingham après 1918.
La casa de papel|2017|S|50|th cr ac|i|Álex Pina|Huit braqueurs s’enferment dans la fabrique de la monnaie.
Lupin|2021|S|48|cr av th|d f|George Kay|Un gentleman cambrioleur moderne veut venger son père.
Le Bureau des légendes|2015|S|52|th dr|i|Éric Rochant|Un espion français rentre de Syrie et garde son identité secrète.
Engrenages|2005|S|52|cr dr|s i|Alexandra Clert|Policiers, juge et avocats au cœur de la justice parisienne.
Dix pour cent|2015|S|55|co dr|r d|Fanny Herrero|Des agents de stars gèrent des acteurs qui jouent leur propre rôle.
Kaamelott|2005|S|7|co fa hi|r d f|Alexandre Astier|Le roi Arthur cherche le Graal avec des chevaliers désespérants.
Stranger Things|2016|S|55|sf ho av|i g|Les frères Duffer|Des enfants cherchent leur ami disparu dans une ville bien étrange.
Dark|2017|S|53|sf th dr|t s i|Baran bo Odar et Jantje Friese|Des disparitions relient quatre familles à travers le temps.
Black Mirror|2011|S|60|sf th dr|t s|Charlie Brooker|Des histoires indépendantes où la technologie tourne mal.
Severance|2022|S|50|sf th dr|t i|Dan Erickson|Des employés séparent leurs souvenirs de bureau et de maison.
The Expanse|2015|S|45|sf dr th|g i|Mark Fergus et Hawk Ostby|La Terre, Mars et la Ceinture sont au bord de la guerre.
Chernobyl|2019|S|65|hi dr|s i|Craig Mazin|La catastrophe nucléaire de 1986 et ceux qui l’ont contenue.
The Last of Us|2023|S|55|ho dr av|e i s|Craig Mazin et Neil Druckmann|Un homme escorte une adolescente dans une Amérique ravagée.
The Haunting of Hill House|2018|S|55|ho dr|e s i|Mike Flanagan|Une fratrie reste marquée par la maison de son enfance.
Game of Thrones|2011|S|57|fa dr av|g i s|David Benioff et D. B. Weiss|De grandes familles se disputent le Trône de fer.
The Mandalorian|2019|S|40|sf av ac|g f|Jon Favreau|Un chasseur de primes protège un enfant très recherché.
Arcane|2021|S|41|an ac fa|i e g|Christian Linke et Alex Yee|Deux sœurs se retrouvent dans des camps opposés.
L’Attaque des Titans|2013|S|24|an ac fa|i s g|Hajime Isayama|L’humanité vit derrière des murs, encerclée par des géants.
Death Note|2006|S|23|an th fa|t i s|Tsugumi Ohba et Takeshi Obata|Un lycéen trouve un carnet qui tue ceux dont il écrit le nom.
Fullmetal Alchemist: Brotherhood|2009|S|24|an av fa|e g i|Hiromu Arakawa|Deux frères alchimistes cherchent à retrouver leurs corps.
One Piece|1999|S|24|an av co|d f g|Eiichirō Oda|Un pirate élastique cherche le plus grand des trésors.
Avatar, le dernier maître de l’air|2005|S|23|an av fa|f d e|Michael Dante DiMartino et Bryan Konietzko|Un enfant doit maîtriser quatre éléments pour ramener la paix.
Friends|1994|S|22|co ro|r d|David Crane et Marta Kauffman|Six amis new-yorkais, un café et beaucoup d’histoires de cœur.
The Office|2005|S|22|co|r d|Greg Daniels|Le quotidien absurde d’une entreprise de papier et de son patron.
Brooklyn Nine-Nine|2013|S|22|co cr|r d|Dan Goor et Michael Schur|Un commissariat de Brooklyn où l’on enquête en s’amusant.
The Good Place|2016|S|22|co fa|r d t|Michael Schur|Une femme arrive au paradis par erreur et tente de le cacher.
Ted Lasso|2020|S|35|co dr|r e d|Jason Sudeikis et Bill Lawrence|Un entraîneur américain dirige un club de foot anglais.
Fleabag|2016|S|27|co dr|r e|Phoebe Waller-Bridge|Une Londonienne en deuil se confie à la caméra.
The Crown|2016|S|58|hi dr|d e|Peter Morgan|Le règne d’Elizabeth II, entre devoir et famille.
Downton Abbey|2010|S|50|hi dr ro|d e|Julian Fellowes|Aristocrates et domestiques sous le même toit, à partir de 1912.
Bridgerton|2020|S|60|ro hi dr|d|Chris Van Dusen|Une fratrie cherche l’amour dans la haute société londonienne.
Normal People|2020|S|30|ro dr|e|Sally Rooney|Deux Irlandais s’aiment, se quittent et se retrouvent.
Outlander|2014|S|60|ro fa hi|e g|Ronald D. Moore|Une infirmière de 1945 se réveille dans l’Écosse de 1743.
Squid Game|2021|S|55|th dr ac|i s|Hwang Dong-hyuk|Des endettés risquent leur vie à des jeux d’enfants.
The Bear|2022|S|33|dr co|i e|Christopher Storer|Un grand chef reprend la sandwicherie de son frère.
Succession|2018|S|60|dr co|i r|Jesse Armstrong|Des héritiers se déchirent pour l’empire médiatique de leur père.
House|1977|F|88|ho co fa|x r p|Nobuhiko Ōbayashi|Sept lycéennes passent l’été dans une maison qui mange ses invitées.|Japon
Tampopo|1985|F|114|co|r d w p|Jūzō Itami|Un routier aide une veuve à cuisiner le ramen parfait.|Japon
Perfect Blue|1997|F|81|an th|t s i p|Satoshi Kon|Une chanteuse devenue actrice perd le fil entre elle et son rôle.|Japon
Paprika|2006|F|90|an sf|x t p|Satoshi Kon|Une machine à entrer dans les rêves est volée et les rêves débordent.|Japon
Millennium Actress|2001|F|87|an ro dr|e t p|Satoshi Kon|Une star retirée raconte sa vie à travers tous ses films.|Japon
Mind Game|2004|F|103|an co|x w p|Masaaki Yuasa|Un loser revient d’entre les morts et décide de vivre à fond.|Japon
Night Is Short, Walk on Girl|2017|F|93|an co ro|x w d p|Masaaki Yuasa|Une nuit d’ivresse sans fin dans les rues de Kyoto.|Japon
Tokyo Godfathers|2003|F|92|an dr co|e r p|Satoshi Kon|Trois sans-abri trouvent un bébé le soir de Noël.|Japon
Akira|1988|F|124|an sf ac|i g t|Katsuhiro Ōtomo|À Neo-Tokyo, un jeune motard développe un pouvoir incontrôlable.|Japon
Une affaire de famille|2018|F|121|dr|e l p|Hirokazu Kore-eda|Une famille de petits voleurs recueille une fillette.|Japon
After Life|1998|F|118|dr fa|l e p|Hirokazu Kore-eda|Les morts choisissent un seul souvenir à emporter pour l’éternité.|Japon
Drive My Car|2021|F|179|dr|l e|Ryūsuke Hamaguchi|Un metteur en scène endeuillé se confie à sa conductrice.|Japon
Cure|1997|F|111|ho cr th|s t l p|Kiyoshi Kurosawa|Des meurtres identiques, des coupables différents et un inconnu amnésique.|Japon
Ne coupez pas !|2017|F|96|co ho|r x p|Shin’ichirō Ueda|Un tournage de zombies à petit budget tourne au chaos complet.|Japon
Perfect Days|2023|F|124|dr|l w d|Wim Wenders|Le quotidien paisible d’un homme qui nettoie les toilettes de Tokyo.|Japon
Les Sept Samouraïs|1954|F|207|ac dr hi|g i|Akira Kurosawa|Des paysans engagent sept samouraïs pour défendre leur village.|Japon
Chungking Express|1994|F|102|ro co|w e p|Wong Kar-wai|Deux policiers au cœur brisé croisent deux femmes insaisissables.|Hong Kong
In the Mood for Love|2000|F|98|ro dr|l e|Wong Kar-wai|Deux voisins découvrent que leurs conjoints ont une liaison.|Hong Kong
Infernal Affairs|2002|F|101|cr th|i s p|Andrew Lau et Alan Mak|Une taupe dans la police, une taupe dans la mafia.|Hong Kong
Crazy Kung-Fu|2004|F|99|co ac|r x w|Stephen Chow|Un voyou raté réveille les maîtres cachés d’un quartier pauvre.|Hong Kong
Yi Yi|2000|F|173|dr|l e p|Edward Yang|Trois générations d’une famille de Taipei, entre mariage et deuil.|Taïwan
Burning|2018|F|148|th dr|l t s p|Lee Chang-dong|Un livreur soupçonne le riche ami de celle qu’il aime.|Corée du Sud
The Strangers|2016|F|156|ho th|s i t p|Na Hong-jin|Un village sombre dans la folie après l’arrivée d’un étranger.|Corée du Sud
Mademoiselle|2016|F|145|th ro|t i|Park Chan-wook|Une servante doit piéger une riche héritière, et tout se retourne.|Corée du Sud
The Host|2006|F|119|sf co dr|i r g|Bong Joon-ho|Une famille maladroite traque le monstre qui a pris leur fille.|Corée du Sud
Save the Green Planet!|2003|F|118|sf co th|x t s p|Jang Joon-hwan|Un homme enlève un patron qu’il croit extraterrestre.|Corée du Sud
Oncle Boonmee|2010|F|114|fa dr|l x p|Apichatpong Weerasethakul|Un mourant reçoit la visite de ses fantômes.|Thaïlande
Bad Genius|2017|F|130|th co|i p|Nattawut Poonpiriya|Une élève brillante monte un réseau international de triche.|Thaïlande
The Raid|2011|F|101|ac|i s|Gareth Evans|Une unité de police est coincée dans l’immeuble d’un caïd.|Indonésie
RRR|2022|F|182|ac hi|g w x|S. S. Rajamouli|Deux héros indiens deviennent amis avant d’affronter l’Empire britannique.|Inde
3 Idiots|2009|F|170|co dr|r e w|Rajkumar Hirani|Deux amis cherchent le camarade qui a changé leurs années d’études.|Inde
The Lunchbox|2013|F|104|ro dr|e l d p|Ritesh Batra|Une erreur de livraison fait naître une correspondance à Mumbai.|Inde
Une séparation|2011|F|123|dr|i|Asghar Farhadi|Un divorce à Téhéran entraîne deux familles devant le juge.|Iran
Close-up|1990|F|98|dr|l t p|Abbas Kiarostami|Un homme se fait passer pour un cinéaste célèbre et est jugé.|Iran
A Girl Walks Home Alone at Night|2014|F|101|ho ro|l x p|Ana Lily Amirpour|Une vampire en tchador et skateboard hante une ville iranienne.|États-Unis
Timbuktu|2014|F|97|dr|e l s|Abderrahmane Sissako|Une famille de bergers vit sous la loi de djihadistes.|Mauritanie
Touki Bouki|1973|F|85|dr ro|x w p|Djibril Diop Mambéty|Deux amoureux de Dakar rêvent de filer à Paris.|Sénégal
Atlantique|2019|F|105|ro fa dr|l e p|Mati Diop|À Dakar, les disparus en mer reviennent d’une étrange façon.|Sénégal
Le Bleu du caftan|2022|F|122|dr ro|e l p|Maryam Touzani|Un couple de couturiers de Salé engage un jeune apprenti.|Maroc
Much Loved|2015|F|104|dr|i p|Nabil Ayouch|Le quotidien de quatre prostituées à Marrakech.|Maroc
Papicha|2019|F|108|dr|i e w p|Mounia Meddour|Une étudiante d’Alger organise un défilé en pleine décennie noire.|Algérie
Capharnaüm|2018|F|126|dr|e i|Nadine Labaki|Un garçon de Beyrouth attaque ses parents en justice.|Liban
Caramel|2007|F|95|co ro|w e d p|Nadine Labaki|Cinq femmes se racontent dans un salon de beauté de Beyrouth.|Liban
Incendies|2010|F|131|dr th|s i t|Denis Villeneuve|Des jumeaux remontent le passé caché de leur mère au Proche-Orient.|Canada
Mommy|2014|F|134|dr|i e|Xavier Dolan|Une mère, son fils explosif et une voisine tentent de tenir.|Canada
C.R.A.Z.Y.|2005|F|127|dr co|e w p|Jean-Marc Vallée|Un garçon grandit parmi quatre frères et un père fan de Patsy Cline.|Canada
La Cité de Dieu|2002|F|130|cr dr|i s|Fernando Meirelles et Kátia Lund|Deux enfants d’une favela de Rio prennent des chemins opposés.|Brésil
Bacurau|2019|F|131|th sf|x i p|Kleber Mendonça Filho et Juliano Dornelles|Un village brésilien disparaît des cartes et se défend.|Brésil
Les Nouveaux Sauvages|2014|F|122|co th|r x i|Damián Szifron|Six histoires de gens ordinaires qui pètent un câble.|Argentine
Dans ses yeux|2009|F|129|cr ro dr|e i t|Juan José Campanella|Un ancien enquêteur rouvre une affaire jamais oubliée.|Argentine
Y tu mamá también|2001|F|106|dr ro|w e|Alfonso Cuarón|Deux ados et une femme mariée partent vers une plage imaginaire.|Mexique
La Montagne sacrée|1973|F|114|fa|x t p|Alejandro Jodorowsky|Un voleur et sept puissants cherchent l’immortalité.|Mexique
Whale Rider|2002|F|101|dr|e f w p|Niki Caro|Une jeune Maorie veut prendre la tête de sa communauté.|Nouvelle-Zélande
À la poursuite de Ricky Baker|2016|F|101|co av|r f w p|Taika Waititi|Un ado placé et son oncle bougon fuient dans la forêt.|Nouvelle-Zélande
Vampires en toute intimité|2014|F|86|co ho|r x|Jemaine Clement et Taika Waititi|Des vampires en colocation gèrent la vaisselle et les loups-garous.|Nouvelle-Zélande
Morse|2008|F|115|ho ro dr|l e s|Tomas Alfredson|Un garçon harcelé se lie avec une voisine qui ne sort que la nuit.|Suède
Border|2018|F|110|fa ro cr|x t p|Ali Abbasi|Une douanière qui flaire la peur rencontre quelqu’un comme elle.|Suède
The Guilty|2018|F|85|th cr|i p|Gustav Möller|Un policier au standard tente de sauver une femme par téléphone.|Danemark
Drunk|2020|F|117|co dr|w e|Thomas Vinterberg|Quatre profs testent les effets d’une légère ivresse permanente.|Danemark
La Chasse|2012|F|115|dr|s i|Thomas Vinterberg|Une accusation mensongère détruit la vie d’un éducateur.|Danemark
Julie (en 12 chapitres)|2021|F|128|ro co dr|e w|Joachim Trier|Une trentenaire d’Oslo change d’avis sur tout, surtout l’amour.|Norvège
Troll Hunter|2010|F|103|fa av co|r g p|André Øvredal|Des étudiants filment un chasseur de trolls employé par l’État.|Norvège
Béliers|2015|F|93|dr co|l e p|Grímur Hákonarson|Deux frères fâchés depuis quarante ans tentent de sauver leurs moutons.|Islande
L’Homme sans passé|2002|F|97|co dr|d l p|Aki Kaurismäki|Un amnésique refait sa vie dans un conteneur d’Helsinki.|Finlande
Les Feuilles mortes|2023|F|81|ro co|l d e p|Aki Kaurismäki|Deux solitaires se cherchent dans Helsinki.|Finlande
Good Bye, Lenin!|2003|F|121|co dr|e r|Wolfgang Becker|Un fils cache à sa mère que le Mur de Berlin est tombé.|Allemagne
La Vie des autres|2006|F|137|dr th hi|i e|Florian Henckel von Donnersmarck|Un agent de la Stasi s’attache au couple qu’il espionne.|Allemagne
Cours, Lola, cours|1998|F|81|th ac|i x p|Tom Tykwer|Vingt minutes pour trouver 100 000 marks, trois fois de suite.|Allemagne
Victoria|2015|F|138|th cr|i p|Sebastian Schipper|Une nuit berlinoise dérape, filmée en un seul plan.|Allemagne
Toni Erdmann|2016|F|162|co dr|r x e p|Maren Ade|Un père blagueur débarque déguisé dans la vie de sa fille.|Allemagne
M le maudit|1931|F|111|cr th|s i|Fritz Lang|Police et pègre traquent le même tueur d’enfants.|Allemagne
Suspiria|1977|F|98|ho|x s|Dario Argento|Une danseuse découvre le secret sanglant de son école.|Italie
La Grande Bellezza|2013|F|142|dr co|l w|Paolo Sorrentino|Un mondain vieillissant erre dans la beauté de Rome.|Italie
Heureux comme Lazzaro|2018|F|127|dr fa|l e x p|Alice Rohrwacher|Un paysan trop bon traverse le temps sans vieillir.|Italie
Cinema Paradiso|1988|F|124|dr ro|e w|Giuseppe Tornatore|Un enfant sicilien se lie au projectionniste du village.|Italie
Huit et demi|1963|F|138|dr co|x l|Federico Fellini|Un cinéaste en panne se réfugie dans ses rêves et souvenirs.|Italie
Femmes au bord de la crise de nerfs|1988|F|88|co ro|r w x|Pedro Almodóvar|Un amant disparaît, un gaspacho est piégé, tout Madrid s’énerve.|Espagne
Volver|2006|F|121|dr co|w e|Pedro Almodóvar|Une mère courage cache un cadavre et retrouve la sienne.|Espagne
Les Autres|2001|F|101|ho fa|t s l|Alejandro Amenábar|Une mère protège ses enfants de la lumière dans un manoir hanté.|Espagne
[REC]|2007|F|78|ho|i s|Jaume Balagueró et Paco Plaza|Une journaliste est enfermée dans un immeuble contaminé.|Espagne
Timecrimes|2007|F|92|sf th|t i p|Nacho Vigalondo|Un homme remonte d’une heure et aggrave tout à chaque fois.|Espagne
Dogtooth|2009|F|97|dr|x s t p|Yórgos Lánthimos|Des parents élèvent leurs enfants coupés du monde et du vrai langage.|Grèce
The Lobster|2015|F|119|ro sf co|x s|Yórgos Lánthimos|Les célibataires ont 45 jours pour aimer ou devenir un animal.|Irlande
Underground|1995|F|170|co hi dr|x g|Emir Kusturica|Des Belgradois vivent dans une cave, persuadés que la guerre continue.|Serbie
Chat noir, chat blanc|1998|F|127|co ro|x r w p|Emir Kusturica|Combines, fanfares et mariage forcé au bord du Danube.|Serbie
4 mois, 3 semaines, 2 jours|2007|F|113|dr|i s|Cristian Mungiu|Deux étudiantes organisent un avortement illégal en 1987.|Roumanie
Ida|2013|F|82|dr hi|l p|Paweł Pawlikowski|Avant ses vœux, une novice découvre l’histoire de sa famille.|Pologne
Cold War|2018|F|88|ro dr hi|e l|Paweł Pawlikowski|Un amour impossible des deux côtés du rideau de fer.|Pologne
Requiem pour un massacre|1985|F|142|hi dr|s i p|Elem Klimov|Un adolescent biélorusse rejoint la résistance et voit l’horreur.|URSS
Stalker|1979|F|162|sf dr|l t|Andreï Tarkovski|Un guide mène deux hommes vers une pièce qui exauce les vœux.|URSS
Les Petites Marguerites|1966|F|76|co|x w p|Věra Chytilová|Deux filles décident d’être aussi mauvaises que le monde.|Tchécoslovaquie
La Planète sauvage|1973|F|72|an sf|x l p|René Laloux|Sur Ygam, des géants bleus ont des humains pour animaux.|France
Holy Motors|2012|F|115|fa dr|x t p|Leos Carax|Un homme change de vie à chaque rendez-vous, en limousine.|France
Grave|2016|F|99|ho dr|s i x|Julia Ducournau|Une étudiante végétarienne prend goût à la viande.|France
La Nuit du 12|2022|F|115|cr dr|s l|Dominik Moll|Un enquêteur est hanté par un meurtre jamais résolu.|France
Cléo de 5 à 7|1962|F|90|dr|l e|Agnès Varda|Une chanteuse attend un résultat médical en traversant Paris.|France
Le Samouraï|1967|F|105|cr th|l s|Jean-Pierre Melville|Un tueur à gages méthodique est trahi.|France
Les Yeux sans visage|1960|F|88|ho|s l p|Georges Franju|Un chirurgien vole des visages pour sa fille défigurée.|France
Playtime|1967|F|124|co|l d x p|Jacques Tati|Monsieur Hulot se perd dans un Paris de verre et d’acier.|France
Bande de filles|2014|F|113|dr|w e p|Céline Sciamma|Marieme se réinvente avec une bande de copines en banlieue.|France
120 battements par minute|2017|F|143|dr hi|e i|Robin Campillo|Des militants d’Act Up se battent contre le sida et le silence.|France
J’ai perdu mon corps|2019|F|81|an ro fa|e x p|Jérémy Clapin|Une main coupée traverse Paris pour retrouver son propriétaire.|France
Le Daim|2019|F|77|co th|x s p|Quentin Dupieux|Un homme tombe amoureux de sa veste en daim.|France
Au poste !|2018|F|73|co|x r p|Quentin Dupieux|Une garde à vue absurde n’en finit pas.|France
La Classe américaine|1993|F|70|co|r x p|Michel Hazanavicius et Dominique Mézerette|Des vieux films redoublés racontent la mort de George Abitbol.|France
Portier de nuit chez Bernie|1996|F|87|co|x s p|Albert Dupontel|Un orphelin violent et perdu cherche ses parents.|France
C’est arrivé près de chez vous|1992|F|95|co cr|x s|Rémy Belvaux, André Bonzel et Benoît Poelvoorde|Une équipe de tournage suit un tueur très bavard.|Belgique
Dikkenek|2006|F|84|co|r x|Olivier Van Hoofstadt|Un dragueur insupportable et ses amis sévissent à Bruxelles.|Belgique
Ernest et Célestine|2012|F|80|an co|f d e p|Benjamin Renner, Vincent Patar et Stéphane Aubier|Un ours et une souris deviennent amis contre toutes les règles.|France
Le Chant de la mer|2014|F|93|an fa|e f p|Tomm Moore|Un garçon découvre que sa petite sœur est une fée-phoque.|Irlande
Le Géant de fer|1999|F|86|an sf|e f|Brad Bird|Un enfant cache un robot géant tombé du ciel.|États-Unis
Persona|1966|F|83|dr|t l|Ingmar Bergman|Une infirmière et sa patiente muette se confondent peu à peu.|Suède
Moon|2009|F|97|sf dr|t l s p|Duncan Jones|Un homme seul sur la Lune découvre qu’il ne l’est pas.|Royaume-Uni
Attack the Block|2011|F|88|sf co ac|i r p|Joe Cornish|Des jeunes d’une cité de Londres repoussent des extraterrestres.|Royaume-Uni
Four Lions|2010|F|97|co|r x s p|Chris Morris|Des apprentis terroristes sont surtout très incompétents.|Royaume-Uni
Shaun of the Dead|2004|F|99|co ho|r|Edgar Wright|Un vendeur affronte les zombies avec une batte et son meilleur pote.|Royaume-Uni
Aftersun|2022|F|102|dr|e l p|Charlotte Wells|Une femme repense aux vacances passées avec son jeune père.|Royaume-Uni
Under the Skin|2013|F|108|sf ho|x l s|Jonathan Glazer|Une créature à visage humain chasse les hommes en Écosse.|Royaume-Uni
Sing Street|2016|F|106|ro co|w e d p|John Carney|Un ado monte un groupe pour impressionner une fille, Dublin 1985.|Irlande
Primer|2004|F|77|sf th|t p|Shane Carruth|Deux ingénieurs inventent par erreur une machine à remonter le temps.|États-Unis
Coherence|2013|F|89|sf th|t i p|James Ward Byrkit|Une comète passe et un dîner entre amis se dédouble.|États-Unis
Donnie Darko|2001|F|113|sf dr|t x s|Richard Kelly|Un lapin géant annonce à un ado la fin du monde.|États-Unis
Mulholland Drive|2001|F|147|th dr|t x s|David Lynch|Une amnésique et une actrice se perdent dans Hollywood.|États-Unis
Dans la peau de John Malkovich|1999|F|113|co fa|x r t|Spike Jonze|Un marionnettiste trouve une porte vers la tête d’un acteur.|États-Unis
Her|2013|F|126|ro sf|e l|Spike Jonze|Un homme seul tombe amoureux de son système d’exploitation.|États-Unis
Everything Everywhere All at Once|2022|F|139|sf co ac|x e g|Daniel Kwan et Daniel Scheinert|Une patronne de laverie doit sauver tous les univers.|États-Unis
Moonlight|2016|F|111|dr|e l|Barry Jenkins|Trois âges d’un garçon qui apprend qui il est.|États-Unis
The Florida Project|2017|F|111|dr|w e p|Sean Baker|Une fillette règne sur un motel à l’ombre de Disney World.|États-Unis
Tangerine|2015|F|88|co dr|w i p|Sean Baker|Deux amies traversent Los Angeles la veille de Noël.|États-Unis
Paris, Texas|1984|F|147|dr|l e|Wim Wenders|Un homme sort du désert et cherche les siens.|Allemagne
Harold et Maude|1971|F|91|co ro|x e|Hal Ashby|Un jeune obsédé par la mort rencontre une vieille dame très vivante.|États-Unis
The Big Lebowski|1998|F|117|co cr|r x d|Joel et Ethan Coen|On a uriné sur le tapis du Dude, il veut réparation.|États-Unis
Fargo|1996|F|98|cr co|s r|Joel et Ethan Coen|Une policière enceinte démêle un enlèvement minable.|États-Unis
Palm Springs|2020|F|90|ro co sf|r w d|Max Barbakow|Deux invités revivent le même mariage à l’infini.|États-Unis
Booksmart|2019|F|102|co|r w d|Olivia Wilde|Deux premières de la classe rattrapent quatre ans de fêtes en une nuit.|États-Unis
Ghost World|2001|F|111|co dr|x d p|Terry Zwigoff|Deux copines cyniques finissent le lycée et s’éloignent.|États-Unis
But I’m a Cheerleader|1999|F|85|co ro|w r p|Jamie Babbit|Une pom-pom girl est envoyée en camp de conversion rose bonbon.|États-Unis
Kiss Kiss Bang Bang|2005|F|103|cr co|r i p|Shane Black|Un voleur pris pour un acteur se retrouve dans un vrai polar.|États-Unis
Mandy|2018|F|121|ho ac|x s p|Panos Cosmatos|Un bûcheron se venge d’une secte dans une nuit rouge.|États-Unis
The Fall|2006|F|117|av fa dr|g e x p|Tarsem Singh|Un cascadeur alité invente une épopée pour une fillette.|États-Unis
It Follows|2014|F|100|ho|s l i|David Robert Mitchell|Une chose marche lentement vers toi et ne s’arrête jamais.|États-Unis
Hérédité|2018|F|127|ho dr|s i t|Ari Aster|Après un enterrement, une famille découvre son héritage.|États-Unis
Midsommar|2019|F|147|ho dr|x s|Ari Aster|Une fête suédoise en plein soleil tourne au rituel.|États-Unis
The Thing|1982|F|109|ho sf|i s|John Carpenter|En Antarctique, une créature peut imiter n’importe qui.|États-Unis
Invasion Los Angeles|1988|F|94|sf ac|x r|John Carpenter|Des lunettes révèlent que nos dirigeants sont des extraterrestres.|États-Unis
Phantom of the Paradise|1974|F|91|ho co ro|x w p|Brian De Palma|Un compositeur trahi hante un palais du rock.|États-Unis
Sueurs froides|1958|F|128|th ro|t l|Alfred Hitchcock|Un ex-policier sujet au vertige file une femme obsédante.|États-Unis
Certains l’aiment chaud|1959|F|121|co ro|r w|Billy Wilder|Deux musiciens se cachent dans un orchestre féminin.|États-Unis
Douze Hommes en colère|1957|F|96|dr cr|i|Sidney Lumet|Un juré doute et onze autres doivent l’écouter.|États-Unis
2001, l’Odyssée de l’espace|1968|F|149|sf|l t g|Stanley Kubrick|Un monolithe, une mission vers Jupiter et un ordinateur inquiet.|Royaume-Uni
Le Règne animal|2023|F|128|fa dr av|e g|Thomas Cailley|Des humains se transforment peu à peu en animaux.|France
Twin Peaks|1990|S|47|cr fa dr|x t|David Lynch et Mark Frost|Qui a tué Laura Palmer ? Un agent du FBI enquête et mange de la tarte.|États-Unis
Utopia|2013|S|55|th cr|x s i p|Dennis Kelly|Des fans de BD trouvent un manuscrit pour lequel on tue.|Royaume-Uni
The Leftovers|2014|S|57|dr fa|e t s|Damon Lindelof et Tom Perrotta|Deux pour cent de l’humanité disparaît, les autres restent.|États-Unis
Devs|2020|S|50|sf th|l t p|Alex Garland|Une ingénieure enquête sur le projet secret de son employeur.|États-Unis
Station Eleven|2021|S|50|sf dr|e l p|Patrick Somerville|Vingt ans après une pandémie, une troupe joue Shakespeare.|États-Unis
Mr. Robot|2015|S|49|th dr|t s i|Sam Esmail|Un hacker angoissé rejoint un groupe qui veut effacer les dettes.|États-Unis
Fargo, la série|2014|S|53|cr co|s x r|Noah Hawley|Des gens ordinaires du Midwest font de très mauvais choix.|États-Unis
Barry|2018|S|30|co cr|s r x|Alec Berg et Bill Hader|Un tueur à gages se découvre une passion pour le théâtre.|États-Unis
Atlanta|2016|S|28|co dr|x l|Donald Glover|Un manager débrouillard accompagne son cousin rappeur.|États-Unis
Bojack Horseman|2014|S|25|an co dr|r e s|Raphael Bob-Waksberg|Un cheval acteur has-been rate sa vie avec panache.|États-Unis
Undone|2019|S|23|an dr sf|t e p|Raphael Bob-Waksberg et Kate Purdy|Après un accident, une femme parle à son père mort.|États-Unis
Over the Garden Wall|2014|S|11|an fa av|x f p|Patrick McHale|Deux frères se perdent dans une forêt d’automne étrange.|États-Unis
Cowboy Bebop|1998|S|24|an sf ac|w l|Shin’ichirō Watanabe|Des chasseurs de primes fauchés sillonnent l’espace en jazz.|Japon
Neon Genesis Evangelion|1995|S|24|an sf dr|t s i|Hideaki Anno|Des ados pilotent des robots géants et craquent.|Japon
Monster|2004|S|24|an th cr|s i l p|Naoki Urasawa|Un chirurgien traque le tueur qu’il a sauvé enfant.|Japon
Mushishi|2005|S|24|an fa|l d p|Yuki Urushibara|Un voyageur soigne les gens touchés par des esprits discrets.|Japon
Mob Psycho 100|2016|S|24|an co ac|r x e|ONE|Un collégien surpuissant veut surtout devenir populaire.|Japon
Midnight Diner|2009|S|24|dr co|d l e p|Yarō Abe|Un petit restaurant de Tokyo ouvre de minuit à sept heures.|Japon
Reply 1988|2015|S|95|co dr ro|e d f p|Shin Won-ho|Cinq familles voisines vivent l’année 1988 à Séoul.|Corée du Sud
Kingdom|2019|S|50|ho hi ac|i g|Kim Eun-hee|Un prince coréen affronte un complot et des morts-vivants.|Corée du Sud
Signal|2016|S|70|cr fa th|i e p|Kim Eun-hee|Un talkie-walkie relie un profileur à un policier du passé.|Corée du Sud
Crash Landing on You|2019|S|80|ro co|e d w|Park Ji-eun|Un parapente emporte une héritière en Corée du Nord.|Corée du Sud
Borgen|2010|S|58|dr|i|Adam Price|Une femme devient Première ministre du Danemark.|Danemark
The Bridge|2011|S|58|cr th|s i|Hans Rosenfeldt|Un corps est trouvé pile sur la frontière suédo-danoise.|Suède
Les Revenants|2012|S|55|fa dr|l s|Fabrice Gobert|Dans une ville de montagne, des morts rentrent chez eux.|France
Un village français|2009|S|50|hi dr|i e|Frédéric Krivine|Une petite ville traverse l’Occupation jour après jour.|France
Hippocrate|2018|S|52|dr|i e|Thomas Lilti|Des internes tiennent seuls un service d’hôpital.|France
En thérapie|2021|S|25|dr|e l|Éric Toledano et Olivier Nakache|Un psy reçoit ses patients après les attentats de 2015.|France
Au service de la France|2015|S|26|co hi|r d p|Jean-François Halin|Les services secrets des années 60, tamponnés en trois exemplaires.|France
P’tit Quinquin|2014|S|52|co cr|x r p|Bruno Dumont|Un commandant plein de tics enquête sur une vache bien remplie.|France
Ovni(s)|2021|S|30|co sf|d r p|Clémence Dargent et Martin Douaire|En 1978, un ingénieur rationnel hérite du bureau des ovnis.|France
La Trêve|2016|S|52|cr th|s p|Matthieu Donck|Un jeune footballeur est retrouvé mort dans les Ardennes.|Belgique
Gomorra|2014|S|50|cr dr|s i|Roberto Saviano|La guerre d’un clan de la Camorra à Naples.|Italie
L’Amie prodigieuse|2018|S|55|dr hi|e|Saverio Costanzo|Deux amies grandissent dans un quartier pauvre de Naples.|Italie
Derry Girls|2018|S|23|co|r w|Lisa McGee|Des lycéennes nord-irlandaises vivent les Troubles à leur façon.|Royaume-Uni
Fawlty Towers|1975|S|32|co|r x|John Cleese et Connie Booth|Le pire hôtelier d’Angleterre maltraite ses clients.|Royaume-Uni
This Is England ’86|2010|S|45|dr|e i p|Shane Meadows et Jack Thorne|Une bande de copains grandit dans l’Angleterre de Thatcher.|Royaume-Uni
Years and Years|2019|S|58|dr sf|i s|Russell T Davies|Une famille anglaise encaisse quinze ans de futur.|Royaume-Uni
Pose|2018|S|58|dr|w e|Ryan Murphy, Brad Falchuk et Steven Canals|Les maisons de la scène ballroom new-yorkaise des années 80.|États-Unis
What We Do in the Shadows|2019|S|23|co ho|r x|Jemaine Clement|Des vampires colocataires ratent la conquête de Staten Island.|États-Unis
Six Feet Under|2001|S|55|dr co|e s|Alan Ball|Une famille tient une entreprise de pompes funèbres.|États-Unis
Mad Men|2007|S|47|dr hi|l|Matthew Weiner|Un publicitaire brillant cache qui il est, New York années 60.|États-Unis
`.trim().split('\n');

// Chapter titles in English, Portuguese, Spanish and Filipino. These are our own translations.
// The French titles come from the books. Order: English | Portuguese | Spanish | Filipino.
const TITLES = {}, GROUPS = {};
const readTitles = (into, text) => text.trim().split('\n').forEach(l => { const [id, en, pt, es, fil] = l.split('|'); into[id] = { en, pt, es, fil }; });
readTitles(GROUPS, `
spirits-livre-1|Book 1. First causes|Livro 1. As causas primeiras|Libro 1. Las causas primeras|Aklat 1. Ang mga unang sanhi
spirits-livre-2|Book 2. The world of Spirits|Livro 2. Mundo espírita ou dos Espíritos|Libro 2. Mundo espírita o de los Espíritus|Aklat 2. Ang mundo ng mga Espiritu
spirits-livre-3|Book 3. Moral laws|Livro 3. Leis morais|Libro 3. Leyes morales|Aklat 3. Ang mga batas na moral
spirits-livre-4|Book 4. Hopes and consolations|Livro 4. Esperanças e consolações|Libro 4. Esperanzas y consuelos|Aklat 4. Mga pag-asa at mga kaaliwan
mediums-partie-1|Part 1. First notions|Parte 1. Noções preliminares|Parte 1. Nociones preliminares|Bahagi 1. Mga paunang kaalaman
mediums-partie-2|Part 2. Spirit manifestations|Parte 2. Das manifestações espíritas|Parte 2. De las manifestaciones espíritas|Bahagi 2. Ang mga manipestasyon ng mga Espiritu
heaven-partie-1|Part 1. Doctrine|Parte 1. Doutrina|Parte 1. Doctrina|Bahagi 1. Doktrina
heaven-partie-2|Part 2. Examples|Parte 2. Exemplos|Parte 2. Ejemplos|Bahagi 2. Mga halimbawa
genesis-a|Genesis|A Gênese|La Génesis|Ang Genesis
genesis-b|The miracles|Os milagres|Los milagros|Ang mga himala
genesis-c|The predictions|As predições|Las predicciones|Ang mga hula
`);
readTitles(TITLES, `
spirits-avis|Note on this new edition|Aviso sobre esta nova edição|Aviso sobre esta nueva edición|Paunawa tungkol sa bagong edisyong ito
spirits-introduction|Introduction to the study of the Spiritist doctrine|Introdução ao estudo da doutrina espírita|Introducción al estudio de la doctrina espírita|Pambungad sa pag-aaral ng doktrinang espiritista
spirits-prolegomenes|Prolegomena|Prolegômenos|Prolegómenos|Prolegomena
spirits-conclusion|Conclusion|Conclusão|Conclusión|Pangwakas
spirits-livre-1-chapitre-01|God|Deus|Dios|Ang Diyos
spirits-livre-1-chapitre-02|General elements of the universe|Elementos gerais do universo|Elementos generales del universo|Mga pangkalahatang elemento ng sansinukob
spirits-livre-1-chapitre-03|Creation|Criação|Creación|Ang paglikha
spirits-livre-1-chapitre-04|The vital principle|Princípio vital|Principio vital|Ang prinsipyong vital
spirits-livre-2-chapitre-01|Spirits|Dos Espíritos|De los Espíritus|Ang mga Espiritu
spirits-livre-2-chapitre-02|Incarnation of Spirits|Encarnação dos Espíritos|Encarnación de los Espíritus|Pagkakatawang-tao ng mga Espiritu
spirits-livre-2-chapitre-03|Return from bodily life to spiritual life|Retorno da vida corporal à vida espiritual|Regreso de la vida corporal a la vida espiritual|Pagbabalik mula sa buhay pangkatawan tungo sa buhay espirituwal
spirits-livre-2-chapitre-04|Many existences|Pluralidade das existências|Pluralidad de las existencias|Pagkamarami ng mga pag-iral
spirits-livre-2-chapitre-05|Thoughts on the many existences|Considerações sobre a pluralidade das existências|Consideraciones sobre la pluralidad de las existencias|Mga pagninilay tungkol sa pagkamarami ng mga pag-iral
spirits-livre-2-chapitre-06|Life as a Spirit|Vida espírita|Vida espírita|Buhay ng mga Espiritu
spirits-livre-2-chapitre-07|Return to bodily life|Retorno à vida corporal|Regreso a la vida corporal|Pagbabalik sa buhay pangkatawan
spirits-livre-2-chapitre-08|Emancipation of the soul|Emancipação da alma|Emancipación del alma|Pagpapalaya ng kaluluwa
spirits-livre-2-chapitre-09|How Spirits act in the bodily world|Intervenção dos Espíritos no mundo corporal|Intervención de los Espíritus en el mundo corporal|Pakikialam ng mga Espiritu sa mundong pangkatawan
spirits-livre-2-chapitre-10|Occupations and missions of Spirits|Ocupações e missões dos Espíritos|Ocupaciones y misiones de los Espíritus|Mga gawain at mga misyon ng mga Espiritu
spirits-livre-2-chapitre-11|The three kingdoms|Os três reinos|Los tres reinos|Ang tatlong kaharian
spirits-livre-3-chapitre-01|Divine or natural law|Lei divina ou natural|Ley divina o natural|Ang batas ng Diyos o likas na batas
spirits-livre-3-chapitre-02|Law of worship|Lei de adoração|Ley de adoración|Batas ng pagsamba
spirits-livre-3-chapitre-03|Law of work|Lei do trabalho|Ley del trabajo|Batas ng paggawa
spirits-livre-3-chapitre-04|Law of reproduction|Lei de reprodução|Ley de reproducción|Batas ng pagpaparami
spirits-livre-3-chapitre-05|Law of preservation|Lei de conservação|Ley de conservación|Batas ng pangangalaga sa sarili
spirits-livre-3-chapitre-06|Law of destruction|Lei de destruição|Ley de destrucción|Batas ng pagwasak
spirits-livre-3-chapitre-07|Law of society|Lei de sociedade|Ley de sociedad|Batas ng lipunan
spirits-livre-3-chapitre-08|Law of progress|Lei do progresso|Ley del progreso|Batas ng pagsulong
spirits-livre-3-chapitre-09|Law of equality|Lei de igualdade|Ley de igualdad|Batas ng pagkakapantay-pantay
spirits-livre-3-chapitre-10|Law of freedom|Lei de liberdade|Ley de libertad|Batas ng kalayaan
spirits-livre-3-chapitre-11|Law of justice, love and charity|Lei de justiça, de amor e de caridade|Ley de justicia, de amor y de caridad|Batas ng katarungan, ng pag-ibig at ng kawanggawa
spirits-livre-3-chapitre-12|Moral perfection|Perfeição moral|Perfección moral|Kasakdalang moral
spirits-livre-4-chapitre-01|Earthly sorrows and joys|Penas e gozos terrestres|Penas y goces terrenales|Mga dusa at mga kaluguran sa lupa
spirits-livre-4-chapitre-02|Future sorrows and joys|Penas e gozos futuros|Penas y goces futuros|Mga parusa at mga kaluguran sa hinaharap
mediums-introduction|Introduction|Introdução|Introducción|Pambungad
mediums-partie-1-chapitre-01|Are there Spirits?|Há Espíritos?|¿Hay Espíritus?|May mga Espiritu ba?
mediums-partie-1-chapitre-02|The marvellous and the supernatural|O maravilhoso e o sobrenatural|Lo maravilloso y lo sobrenatural|Ang kagila-gilalas at ang higit sa kalikasan
mediums-partie-1-chapitre-03|Method|Método|Método|Pamamaraan
mediums-partie-1-chapitre-04|Systems|Sistemas|Sistemas|Mga teorya
mediums-partie-2-chapitre-01|Action of Spirits on matter|Ação dos Espíritos sobre a matéria|Acción de los Espíritus sobre la materia|Pagkilos ng mga Espiritu sa materya
mediums-partie-2-chapitre-02|Physical manifestations. Turning tables|Manifestações físicas. Mesas girantes|Manifestaciones físicas. Mesas giratorias|Mga pisikal na manipestasyon. Mga mesang umiikot
mediums-partie-2-chapitre-03|Intelligent manifestations|Manifestações inteligentes|Manifestaciones inteligentes|Mga manipestasyong may katalinuhan
mediums-partie-2-chapitre-04|Theory of physical manifestations|Teoria das manifestações físicas|Teoría de las manifestaciones físicas|Teorya ng mga pisikal na manipestasyon
mediums-partie-2-chapitre-05|Spontaneous physical manifestations|Manifestações físicas espontâneas|Manifestaciones físicas espontáneas|Mga kusang pisikal na manipestasyon
mediums-partie-2-chapitre-06|Visual manifestations|Manifestações visuais|Manifestaciones visuales|Mga nakikitang manipestasyon
mediums-partie-2-chapitre-07|Bi-corporeity and transfiguration|Bicorporeidade e transfiguração|Bicorporeidad y transfiguración|Pagkakaroon ng dalawang katawan at pagbabagong-anyo
mediums-partie-2-chapitre-08|Laboratory of the invisible world|Laboratório do mundo invisível|Laboratorio del mundo invisible|Laboratoryo ng di-nakikitang mundo
mediums-partie-2-chapitre-09|Haunted places|Dos lugares assombrados|De los lugares encantados|Mga pook na pinagmumultuhan
mediums-partie-2-chapitre-10|Nature of the communications|Natureza das comunicações|Naturaleza de las comunicaciones|Kalikasan ng mga komunikasyon
mediums-partie-2-chapitre-11|Sematology and typtology: signs and raps|Sematologia e tiptologia|Sematología y tiptología|Sematolohiya at tiptolohiya
mediums-partie-2-chapitre-12|Direct writing and direct voice|Pneumatografia ou escrita direta. Pneumatofonia|Neumatografía o escritura directa. Neumatofonía|Pneumatograpiya o tuwirang pagsulat. Pneumatoponiya
mediums-partie-2-chapitre-13|Psychography: writing through a medium|Psicografia|Psicografía|Sikograpiya
mediums-partie-2-chapitre-14|Mediums|Dos médiuns|De los médiums|Ang mga medyum
mediums-partie-2-chapitre-15|Writing mediums|Médiuns escreventes ou psicógrafos|Médiums escribientes o psicógrafos|Mga medyum na sumusulat o sikograpo
mediums-partie-2-chapitre-16|Special mediums|Médiuns especiais|Médiums especiales|Mga natatanging medyum
mediums-partie-2-chapitre-17|How mediums develop|Formação dos médiuns|Formación de los médiums|Paghubog sa mga medyum
mediums-partie-2-chapitre-18|Drawbacks and dangers of mediumship|Inconvenientes e perigos da mediunidade|Inconvenientes y peligros de la mediumnidad|Mga kahirapan at mga panganib ng pagkamedyum
mediums-partie-2-chapitre-19|The medium's role in communications|Papel do médium nas comunicações espíritas|Papel del médium en las comunicaciones espíritas|Tungkulin ng medyum sa mga komunikasyon ng mga Espiritu
mediums-partie-2-chapitre-20|Moral influence of the medium|Influência moral do médium|Influencia moral del médium|Impluwensiyang moral ng medyum
mediums-partie-2-chapitre-21|Influence of the surroundings|Influência do meio|Influencia del medio|Impluwensiya ng kapaligiran
mediums-partie-2-chapitre-22|Mediumship in animals|Da mediunidade nos animais|De la mediumnidad en los animales|Ang pagkamedyum sa mga hayop
mediums-partie-2-chapitre-23|Obsession|Da obsessão|De la obsesión|Ang pag-aali
mediums-partie-2-chapitre-24|Identity of Spirits|Identidade dos Espíritos|Identidad de los Espíritus|Pagkakakilanlan ng mga Espiritu
mediums-partie-2-chapitre-25|Evocations|Das evocações|De las evocaciones|Ang mga ebokasyon
mediums-partie-2-chapitre-26|Questions one may ask Spirits|Perguntas que se podem fazer aos Espíritos|Preguntas que se pueden dirigir a los Espíritus|Mga tanong na maaaring ibigay sa mga Espiritu
mediums-partie-2-chapitre-27|Contradictions and deceptions|Das contradições e das mistificações|De las contradicciones y de las mistificaciones|Mga salungatan at mga panlilinlang
mediums-partie-2-chapitre-28|Charlatanism and trickery|Charlatanismo e prestidigitação|Charlatanismo y prestidigitación|Panlilinlang na pangkabuhayan at pandaraya
mediums-partie-2-chapitre-29|Spiritist meetings and societies|Reuniões e sociedades espíritas|Reuniones y sociedades espíritas|Mga pagtitipon at mga samahang espiritista
mediums-partie-2-chapitre-30|Rules of the Paris Society for Spiritist Studies|Regulamento da Sociedade Parisiense de Estudos Espíritas|Reglamento de la Sociedad Parisiense de Estudios Espíritas|Mga alituntunin ng Samahan ng mga Pag-aaral na Espiritista sa Paris
mediums-partie-2-chapitre-31|Spiritist dissertations|Dissertações espíritas|Disertaciones espíritas|Mga disertasyong espiritista
mediums-partie-2-chapitre-32|Spiritist vocabulary|Vocabulário espírita|Vocabulario espírita|Talasalitaang espiritista
gospel-preface|Preface|Prefácio|Prefacio|Paunang salita
gospel-introduction|Introduction|Introdução|Introducción|Pambungad
gospel-chapitre-01|I have not come to destroy the law|Não vim destruir a lei|No he venido a destruir la ley|Hindi ako naparito upang sirain ang batas
gospel-chapitre-02|My kingdom is not of this world|Meu reino não é deste mundo|Mi reino no es de este mundo|Ang aking kaharian ay hindi sa mundong ito
gospel-chapitre-03|There are many mansions in my Father's house|Há muitas moradas na casa de meu Pai|Hay muchas moradas en la casa de mi Padre|Maraming tahanan sa bahay ng aking Ama
gospel-chapitre-04|No one can see the kingdom of God without being born again|Ninguém pode ver o reino de Deus se não nascer de novo|Nadie puede ver el reino de Dios si no nace de nuevo|Walang makakikita ng kaharian ng Diyos kung hindi siya isisilang na muli
gospel-chapitre-05|Blessed are the afflicted|Bem-aventurados os aflitos|Bienaventurados los afligidos|Mapapalad ang mga nagdadalamhati
gospel-chapitre-06|Christ the consoler|O Cristo consolador|El Cristo consolador|Si Cristo na mang-aaliw
gospel-chapitre-07|Blessed are the poor in spirit|Bem-aventurados os pobres de espírito|Bienaventurados los pobres de espíritu|Mapapalad ang mga dukha sa espiritu
gospel-chapitre-08|Blessed are the pure in heart|Bem-aventurados os que têm o coração puro|Bienaventurados los que tienen el corazón puro|Mapapalad ang mga may malinis na puso
gospel-chapitre-09|Blessed are the gentle and the peacemakers|Bem-aventurados os que são mansos e pacíficos|Bienaventurados los que son mansos y pacíficos|Mapapalad ang mga maamo at ang mga mapayapa
gospel-chapitre-10|Blessed are the merciful|Bem-aventurados os que são misericordiosos|Bienaventurados los que son misericordiosos|Mapapalad ang mga mahabagin
gospel-chapitre-11|Love your neighbour as yourself|Amar o próximo como a si mesmo|Amar al prójimo como a sí mismo|Ibigin ang kapwa gaya ng sarili
gospel-chapitre-12|Love your enemies|Amai os vossos inimigos|Amad a vuestros enemigos|Ibigin ninyo ang inyong mga kaaway
gospel-chapitre-13|Let not your left hand know what your right hand gives|Que a vossa mão esquerda não saiba o que dá a vossa mão direita|Que vuestra mano izquierda no sepa lo que da vuestra mano derecha|Huwag malaman ng inyong kaliwang kamay ang ibinibigay ng inyong kanang kamay
gospel-chapitre-14|Honour your father and your mother|Honrai o vosso pai e a vossa mãe|Honrad a vuestro padre y a vuestra madre|Igalang ninyo ang inyong ama at ang inyong ina
gospel-chapitre-15|Without charity there is no salvation|Fora da caridade não há salvação|Fuera de la caridad no hay salvación|Walang kaligtasan sa labas ng kawanggawa
gospel-chapitre-16|You cannot serve God and Mammon|Não se pode servir a Deus e a Mamon|No se puede servir a Dios y a Mammón|Hindi maaaring paglingkuran ang Diyos at si Mammon
gospel-chapitre-17|Be perfect|Sede perfeitos|Sed perfectos|Maging sakdal kayo
gospel-chapitre-18|Many are called, few are chosen|Muitos os chamados, poucos os escolhidos|Muchos los llamados y pocos los escogidos|Marami ang tinawag, kakaunti ang hinirang
gospel-chapitre-19|Faith moves mountains|A fé transporta montanhas|La fe mueve montañas|Ang pananampalataya ay nakapaglilipat ng mga bundok
gospel-chapitre-20|The workers of the last hour|Os trabalhadores da última hora|Los obreros de la última hora|Ang mga manggagawa sa huling oras
gospel-chapitre-21|There will be false christs and false prophets|Haverá falsos cristos e falsos profetas|Habrá falsos cristos y falsos profetas|Magkakaroon ng mga bulaang Cristo at mga bulaang propeta
gospel-chapitre-22|Do not separate what God has joined|Não separeis o que Deus uniu|No separéis lo que Dios ha unido|Huwag ninyong paghiwalayin ang pinagsama ng Diyos
gospel-chapitre-23|Strange morality|Moral estranha|Moral extraña|Kakaibang moralidad
gospel-chapitre-24|Do not put the lamp under the bushel|Não ponhais a lâmpada debaixo do alqueire|No pongáis la lámpara debajo del celemín|Huwag ilagay ang ilawan sa ilalim ng takalan
gospel-chapitre-25|Seek and you will find|Buscai e achareis|Buscad y hallaréis|Humanap kayo at kayo ay makatatagpo
gospel-chapitre-26|Give freely what you have freely received|Dai de graça o que de graça recebestes|Dad gratuitamente lo que gratuitamente habéis recibido|Ibigay nang walang bayad ang tinanggap nang walang bayad
gospel-chapitre-27|Ask and you will receive|Pedi e obtereis|Pedid y obtendréis|Humingi kayo at kayo ay pagkakalooban
gospel-chapitre-28|Collection of Spiritist prayers|Coletânea de preces espíritas|Recopilación de oraciones espíritas|Katipunan ng mga panalanging espiritista
heaven-preface|Preface|Prefácio|Prefacio|Paunang salita
heaven-partie-1-chapitre-01|The future and nothingness|O futuro e o nada|El porvenir y la nada|Ang hinaharap at ang kawalan
heaven-partie-1-chapitre-02|The fear of death|Do temor da morte|Del temor a la muerte|Ang takot sa kamatayan
heaven-partie-1-chapitre-03|Heaven|O céu|El cielo|Ang langit
heaven-partie-1-chapitre-04|Hell|O inferno|El infierno|Ang impiyerno
heaven-partie-1-chapitre-05|The pagan hell and the Christian hell compared|Quadro comparativo do inferno pagão e do inferno cristão|Cuadro comparativo del infierno pagano y del infierno cristiano|Paghahambing ng impiyernong pagano at ng impiyernong Kristiyano
heaven-partie-1-chapitre-06|Purgatory|O purgatório|El purgatorio|Ang purgatoryo
heaven-partie-1-chapitre-07|The doctrine of eternal punishment|Da doutrina das penas eternas|De la doctrina de las penas eternas|Doktrina ng mga parusang walang hanggan
heaven-partie-1-chapitre-08|Future punishment according to Spiritism|As penas futuras segundo o espiritismo|Las penas futuras según el espiritismo|Mga parusa sa hinaharap ayon sa espiritismo
heaven-partie-1-chapitre-09|Angels|Os anjos|Los ángeles|Ang mga anghel
heaven-partie-1-chapitre-10|Demons|Os demônios|Los demonios|Ang mga demonyo
heaven-partie-1-chapitre-11|Demons and modern manifestations|Intervenção dos demônios nas manifestações modernas|Intervención de los demonios en las manifestaciones modernas|Pakikialam ng mga demonyo sa mga makabagong manipestasyon
heaven-partie-1-chapitre-12|The ban on calling up the dead|Da proibição de evocar os mortos|De la prohibición de evocar a los muertos|Ang pagbabawal na tawagin ang mga patay
heaven-partie-2-chapitre-01|The passage|A passagem|El tránsito|Ang pagtawid
heaven-partie-2-chapitre-02|Happy Spirits|Espíritos felizes|Espíritus felices|Mga maligayang Espiritu
heaven-partie-2-chapitre-03|Spirits in a middle condition|Espíritos em condição mediana|Espíritus en una condición media|Mga Espiritung nasa katamtamang kalagayan
heaven-partie-2-chapitre-04|Suffering Spirits|Espíritos sofredores|Espíritus sufrientes|Mga nagdurusang Espiritu
heaven-partie-2-chapitre-05|People who died by suicide|Suicidas|Suicidas|Mga nagpatiwakal
heaven-partie-2-chapitre-06|Repentant criminals|Criminosos arrependidos|Criminales arrepentidos|Mga nagsisising kriminal
heaven-partie-2-chapitre-07|Hardened Spirits|Espíritos endurecidos|Espíritus endurecidos|Mga nagmamatigas na Espiritu
heaven-partie-2-chapitre-08|Earthly atonements|Expiações terrestres|Expiaciones terrestres|Mga pagbabayad-sala sa lupa
genesis-introduction|Introduction|Introdução|Introducción|Pambungad
genesis-chapitre-01|Character of the Spiritist revelation|Caracteres da revelação espírita|Caracteres de la revelación espírita|Katangian ng paghahayag na espiritista
genesis-chapitre-02|God|Deus|Dios|Ang Diyos
genesis-chapitre-03|Good and evil|O bem e o mal|El bien y el mal|Ang mabuti at ang masama
genesis-chapitre-04|The role of science in Genesis|Papel da ciência na Gênese|Papel de la ciencia en la Génesis|Tungkulin ng agham sa Genesis
genesis-chapitre-05|Ancient and modern systems of the world|Sistemas do mundo antigos e modernos|Sistemas del mundo antiguos y modernos|Mga sinauna at makabagong sistema ng mundo
genesis-chapitre-06|General description of the heavens|Uranografia geral|Uranografía general|Pangkalahatang paglalarawan ng kalawakan
genesis-chapitre-07|Geological sketch of the earth|Esboço geológico da Terra|Bosquejo geológico de la Tierra|Balangkas na heolohiko ng Daigdig
genesis-chapitre-08|Theories of the earth|Teorias da Terra|Teorías de la Tierra|Mga teorya ng Daigdig
genesis-chapitre-09|Upheavals of the globe|Revoluções do globo|Revoluciones del globo|Mga malaking pagbabago ng globo
genesis-chapitre-10|Origin of living beings|Gênese orgânica|Génesis orgánica|Organikong genesis
genesis-chapitre-11|Spiritual genesis|Gênese espiritual|Génesis espiritual|Espirituwal na genesis
genesis-chapitre-12|The Genesis of Moses|Gênese mosaica|Génesis mosaica|Ang Genesis ni Moises
genesis-chapitre-13|Character of miracles|Caracteres dos milagres|Caracteres de los milagros|Mga katangian ng mga himala
genesis-chapitre-14|The fluids|Os fluidos|Los fluidos|Ang mga pluwido
genesis-chapitre-15|The miracles of the Gospel|Os milagres do Evangelho|Los milagros del Evangelio|Ang mga himala ng Ebanghelyo
genesis-chapitre-16|Theory of foreknowledge|Teoria da presciência|Teoría de la presciencia|Teorya ng paunang kaalaman
genesis-chapitre-17|Predictions of the Gospel|Predições do Evangelho|Predicciones del Evangelio|Mga hula ng Ebanghelyo
genesis-chapitre-18|The time has come|Os tempos são chegados|Los tiempos han llegado|Dumating na ang panahon
what-is-preambule|Preamble|Preâmbulo|Preámbulo|Paunang pahayag
what-is-chapitre-01-entretien-1|First conversation: the critic|Primeiro diálogo: o crítico|Primera conversación: el crítico|Unang pag-uusap: ang kritiko
what-is-chapitre-01-entretien-2|Second conversation: the sceptic|Segundo diálogo: o cético|Segunda conversación: el escéptico|Ikalawang pag-uusap: ang di-naniniwala
what-is-chapitre-01-entretien-3|Third conversation: the priest|Terceiro diálogo: o padre|Tercera conversación: el sacerdote|Ikatlong pag-uusap: ang pari
what-is-chapitre-02|Basic notions of Spiritism|Noções elementares de espiritismo|Nociones elementales de espiritismo|Mga batayang kaalaman sa espiritismo
what-is-chapitre-03|Some problems solved by the Spiritist doctrine|Solução de alguns problemas pela doutrina espírita|Solución de algunos problemas por la doctrina espírita|Paglutas sa ilang suliranin sa pamamagitan ng doktrinang espiritista
`);

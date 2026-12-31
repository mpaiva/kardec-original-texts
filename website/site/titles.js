// Chapter titles in English, Portuguese and Spanish. These are our own translations.
// The French titles come from the books. Order: English | Portuguese | Spanish.
const TITLES = {}, GROUPS = {};
const readTitles = (into, text) => text.trim().split('\n').forEach(l => { const [id, en, pt, es] = l.split('|'); into[id] = { en, pt, es }; });
readTitles(GROUPS, `
spirits-livre-1|Book 1. First causes|Livro 1. As causas primeiras|Libro 1. Las causas primeras
spirits-livre-2|Book 2. The world of Spirits|Livro 2. Mundo espírita ou dos Espíritos|Libro 2. Mundo espírita o de los Espíritus
spirits-livre-3|Book 3. Moral laws|Livro 3. Leis morais|Libro 3. Leyes morales
spirits-livre-4|Book 4. Hopes and consolations|Livro 4. Esperanças e consolações|Libro 4. Esperanzas y consuelos
mediums-partie-1|Part 1. First notions|Parte 1. Noções preliminares|Parte 1. Nociones preliminares
mediums-partie-2|Part 2. Spirit manifestations|Parte 2. Das manifestações espíritas|Parte 2. De las manifestaciones espíritas
heaven-partie-1|Part 1. Doctrine|Parte 1. Doutrina|Parte 1. Doctrina
heaven-partie-2|Part 2. Examples|Parte 2. Exemplos|Parte 2. Ejemplos
genesis-a|Genesis|A Gênese|La Génesis
genesis-b|The miracles|Os milagres|Los milagros
genesis-c|The predictions|As predições|Las predicciones
`);
readTitles(TITLES, `
spirits-avis|Note on this new edition|Aviso sobre esta nova edição|Aviso sobre esta nueva edición
spirits-introduction|Introduction to the study of the Spiritist doctrine|Introdução ao estudo da doutrina espírita|Introducción al estudio de la doctrina espírita
spirits-prolegomenes|Prolegomena|Prolegômenos|Prolegómenos
spirits-conclusion|Conclusion|Conclusão|Conclusión
spirits-livre-1-chapitre-01|God|Deus|Dios
spirits-livre-1-chapitre-02|General elements of the universe|Elementos gerais do universo|Elementos generales del universo
spirits-livre-1-chapitre-03|Creation|Criação|Creación
spirits-livre-1-chapitre-04|The vital principle|Princípio vital|Principio vital
spirits-livre-2-chapitre-01|Spirits|Dos Espíritos|De los Espíritus
spirits-livre-2-chapitre-02|Incarnation of Spirits|Encarnação dos Espíritos|Encarnación de los Espíritus
spirits-livre-2-chapitre-03|Return from bodily life to spiritual life|Retorno da vida corporal à vida espiritual|Regreso de la vida corporal a la vida espiritual
spirits-livre-2-chapitre-04|Many existences|Pluralidade das existências|Pluralidad de las existencias
spirits-livre-2-chapitre-05|Thoughts on the many existences|Considerações sobre a pluralidade das existências|Consideraciones sobre la pluralidad de las existencias
spirits-livre-2-chapitre-06|Life as a Spirit|Vida espírita|Vida espírita
spirits-livre-2-chapitre-07|Return to bodily life|Retorno à vida corporal|Regreso a la vida corporal
spirits-livre-2-chapitre-08|Emancipation of the soul|Emancipação da alma|Emancipación del alma
spirits-livre-2-chapitre-09|How Spirits act in the bodily world|Intervenção dos Espíritos no mundo corporal|Intervención de los Espíritus en el mundo corporal
spirits-livre-2-chapitre-10|Occupations and missions of Spirits|Ocupações e missões dos Espíritos|Ocupaciones y misiones de los Espíritus
spirits-livre-2-chapitre-11|The three kingdoms|Os três reinos|Los tres reinos
spirits-livre-3-chapitre-01|Divine or natural law|Lei divina ou natural|Ley divina o natural
spirits-livre-3-chapitre-02|Law of worship|Lei de adoração|Ley de adoración
spirits-livre-3-chapitre-03|Law of work|Lei do trabalho|Ley del trabajo
spirits-livre-3-chapitre-04|Law of reproduction|Lei de reprodução|Ley de reproducción
spirits-livre-3-chapitre-05|Law of preservation|Lei de conservação|Ley de conservación
spirits-livre-3-chapitre-06|Law of destruction|Lei de destruição|Ley de destrucción
spirits-livre-3-chapitre-07|Law of society|Lei de sociedade|Ley de sociedad
spirits-livre-3-chapitre-08|Law of progress|Lei do progresso|Ley del progreso
spirits-livre-3-chapitre-09|Law of equality|Lei de igualdade|Ley de igualdad
spirits-livre-3-chapitre-10|Law of freedom|Lei de liberdade|Ley de libertad
spirits-livre-3-chapitre-11|Law of justice, love and charity|Lei de justiça, de amor e de caridade|Ley de justicia, de amor y de caridad
spirits-livre-3-chapitre-12|Moral perfection|Perfeição moral|Perfección moral
spirits-livre-4-chapitre-01|Earthly sorrows and joys|Penas e gozos terrestres|Penas y goces terrenales
spirits-livre-4-chapitre-02|Future sorrows and joys|Penas e gozos futuros|Penas y goces futuros
mediums-introduction|Introduction|Introdução|Introducción
mediums-partie-1-chapitre-01|Are there Spirits?|Há Espíritos?|¿Hay Espíritus?
mediums-partie-1-chapitre-02|The marvellous and the supernatural|O maravilhoso e o sobrenatural|Lo maravilloso y lo sobrenatural
mediums-partie-1-chapitre-03|Method|Método|Método
mediums-partie-1-chapitre-04|Systems|Sistemas|Sistemas
mediums-partie-2-chapitre-01|Action of Spirits on matter|Ação dos Espíritos sobre a matéria|Acción de los Espíritus sobre la materia
mediums-partie-2-chapitre-02|Physical manifestations. Turning tables|Manifestações físicas. Mesas girantes|Manifestaciones físicas. Mesas giratorias
mediums-partie-2-chapitre-03|Intelligent manifestations|Manifestações inteligentes|Manifestaciones inteligentes
mediums-partie-2-chapitre-04|Theory of physical manifestations|Teoria das manifestações físicas|Teoría de las manifestaciones físicas
mediums-partie-2-chapitre-05|Spontaneous physical manifestations|Manifestações físicas espontâneas|Manifestaciones físicas espontáneas
mediums-partie-2-chapitre-06|Visual manifestations|Manifestações visuais|Manifestaciones visuales
mediums-partie-2-chapitre-07|Bi-corporeity and transfiguration|Bicorporeidade e transfiguração|Bicorporeidad y transfiguración
mediums-partie-2-chapitre-08|Laboratory of the invisible world|Laboratório do mundo invisível|Laboratorio del mundo invisible
mediums-partie-2-chapitre-09|Haunted places|Dos lugares assombrados|De los lugares encantados
mediums-partie-2-chapitre-10|Nature of the communications|Natureza das comunicações|Naturaleza de las comunicaciones
mediums-partie-2-chapitre-11|Sematology and typtology: signs and raps|Sematologia e tiptologia|Sematología y tiptología
mediums-partie-2-chapitre-12|Direct writing and direct voice|Pneumatografia ou escrita direta. Pneumatofonia|Neumatografía o escritura directa. Neumatofonía
mediums-partie-2-chapitre-13|Psychography: writing through a medium|Psicografia|Psicografía
mediums-partie-2-chapitre-14|Mediums|Dos médiuns|De los médiums
mediums-partie-2-chapitre-15|Writing mediums|Médiuns escreventes ou psicógrafos|Médiums escribientes o psicógrafos
mediums-partie-2-chapitre-16|Special mediums|Médiuns especiais|Médiums especiales
mediums-partie-2-chapitre-17|How mediums develop|Formação dos médiuns|Formación de los médiums
mediums-partie-2-chapitre-18|Drawbacks and dangers of mediumship|Inconvenientes e perigos da mediunidade|Inconvenientes y peligros de la mediumnidad
mediums-partie-2-chapitre-19|The medium's role in communications|Papel do médium nas comunicações espíritas|Papel del médium en las comunicaciones espíritas
mediums-partie-2-chapitre-20|Moral influence of the medium|Influência moral do médium|Influencia moral del médium
mediums-partie-2-chapitre-21|Influence of the surroundings|Influência do meio|Influencia del medio
mediums-partie-2-chapitre-22|Mediumship in animals|Da mediunidade nos animais|De la mediumnidad en los animales
mediums-partie-2-chapitre-23|Obsession|Da obsessão|De la obsesión
mediums-partie-2-chapitre-24|Identity of Spirits|Identidade dos Espíritos|Identidad de los Espíritus
mediums-partie-2-chapitre-25|Evocations|Das evocações|De las evocaciones
mediums-partie-2-chapitre-26|Questions one may ask Spirits|Perguntas que se podem fazer aos Espíritos|Preguntas que se pueden dirigir a los Espíritus
mediums-partie-2-chapitre-27|Contradictions and deceptions|Das contradições e das mistificações|De las contradicciones y de las mistificaciones
mediums-partie-2-chapitre-28|Charlatanism and trickery|Charlatanismo e prestidigitação|Charlatanismo y prestidigitación
mediums-partie-2-chapitre-29|Spiritist meetings and societies|Reuniões e sociedades espíritas|Reuniones y sociedades espíritas
mediums-partie-2-chapitre-30|Rules of the Paris Society for Spiritist Studies|Regulamento da Sociedade Parisiense de Estudos Espíritas|Reglamento de la Sociedad Parisiense de Estudios Espíritas
mediums-partie-2-chapitre-31|Spiritist dissertations|Dissertações espíritas|Disertaciones espíritas
mediums-partie-2-chapitre-32|Spiritist vocabulary|Vocabulário espírita|Vocabulario espírita
gospel-preface|Preface|Prefácio|Prefacio
gospel-introduction|Introduction|Introdução|Introducción
gospel-chapitre-01|I have not come to destroy the law|Não vim destruir a lei|No he venido a destruir la ley
gospel-chapitre-02|My kingdom is not of this world|Meu reino não é deste mundo|Mi reino no es de este mundo
gospel-chapitre-03|There are many mansions in my Father's house|Há muitas moradas na casa de meu Pai|Hay muchas moradas en la casa de mi Padre
gospel-chapitre-04|No one can see the kingdom of God without being born again|Ninguém pode ver o reino de Deus se não nascer de novo|Nadie puede ver el reino de Dios si no nace de nuevo
gospel-chapitre-05|Blessed are the afflicted|Bem-aventurados os aflitos|Bienaventurados los afligidos
gospel-chapitre-06|Christ the consoler|O Cristo consolador|El Cristo consolador
gospel-chapitre-07|Blessed are the poor in spirit|Bem-aventurados os pobres de espírito|Bienaventurados los pobres de espíritu
gospel-chapitre-08|Blessed are the pure in heart|Bem-aventurados os que têm o coração puro|Bienaventurados los que tienen el corazón puro
gospel-chapitre-09|Blessed are the gentle and the peacemakers|Bem-aventurados os que são mansos e pacíficos|Bienaventurados los que son mansos y pacíficos
gospel-chapitre-10|Blessed are the merciful|Bem-aventurados os que são misericordiosos|Bienaventurados los que son misericordiosos
gospel-chapitre-11|Love your neighbour as yourself|Amar o próximo como a si mesmo|Amar al prójimo como a sí mismo
gospel-chapitre-12|Love your enemies|Amai os vossos inimigos|Amad a vuestros enemigos
gospel-chapitre-13|Let not your left hand know what your right hand gives|Que a vossa mão esquerda não saiba o que dá a vossa mão direita|Que vuestra mano izquierda no sepa lo que da vuestra mano derecha
gospel-chapitre-14|Honour your father and your mother|Honrai o vosso pai e a vossa mãe|Honrad a vuestro padre y a vuestra madre
gospel-chapitre-15|Without charity there is no salvation|Fora da caridade não há salvação|Fuera de la caridad no hay salvación
gospel-chapitre-16|You cannot serve God and Mammon|Não se pode servir a Deus e a Mamon|No se puede servir a Dios y a Mammón
gospel-chapitre-17|Be perfect|Sede perfeitos|Sed perfectos
gospel-chapitre-18|Many are called, few are chosen|Muitos os chamados, poucos os escolhidos|Muchos los llamados y pocos los escogidos
gospel-chapitre-19|Faith moves mountains|A fé transporta montanhas|La fe mueve montañas
gospel-chapitre-20|The workers of the last hour|Os trabalhadores da última hora|Los obreros de la última hora
gospel-chapitre-21|There will be false christs and false prophets|Haverá falsos cristos e falsos profetas|Habrá falsos cristos y falsos profetas
gospel-chapitre-22|Do not separate what God has joined|Não separeis o que Deus uniu|No separéis lo que Dios ha unido
gospel-chapitre-23|Strange morality|Moral estranha|Moral extraña
gospel-chapitre-24|Do not put the lamp under the bushel|Não ponhais a lâmpada debaixo do alqueire|No pongáis la lámpara debajo del celemín
gospel-chapitre-25|Seek and you will find|Buscai e achareis|Buscad y hallaréis
gospel-chapitre-26|Give freely what you have freely received|Dai de graça o que de graça recebestes|Dad gratuitamente lo que gratuitamente habéis recibido
gospel-chapitre-27|Ask and you will receive|Pedi e obtereis|Pedid y obtendréis
gospel-chapitre-28|Collection of Spiritist prayers|Coletânea de preces espíritas|Recopilación de oraciones espíritas
heaven-preface|Preface|Prefácio|Prefacio
heaven-partie-1-chapitre-01|The future and nothingness|O futuro e o nada|El porvenir y la nada
heaven-partie-1-chapitre-02|The fear of death|Do temor da morte|Del temor a la muerte
heaven-partie-1-chapitre-03|Heaven|O céu|El cielo
heaven-partie-1-chapitre-04|Hell|O inferno|El infierno
heaven-partie-1-chapitre-05|The pagan hell and the Christian hell compared|Quadro comparativo do inferno pagão e do inferno cristão|Cuadro comparativo del infierno pagano y del infierno cristiano
heaven-partie-1-chapitre-06|Purgatory|O purgatório|El purgatorio
heaven-partie-1-chapitre-07|The doctrine of eternal punishment|Da doutrina das penas eternas|De la doctrina de las penas eternas
heaven-partie-1-chapitre-08|Future punishment according to Spiritism|As penas futuras segundo o espiritismo|Las penas futuras según el espiritismo
heaven-partie-1-chapitre-09|Angels|Os anjos|Los ángeles
heaven-partie-1-chapitre-10|Demons|Os demônios|Los demonios
heaven-partie-1-chapitre-11|Demons and modern manifestations|Intervenção dos demônios nas manifestações modernas|Intervención de los demonios en las manifestaciones modernas
heaven-partie-1-chapitre-12|The ban on calling up the dead|Da proibição de evocar os mortos|De la prohibición de evocar a los muertos
heaven-partie-2-chapitre-01|The passage|A passagem|El tránsito
heaven-partie-2-chapitre-02|Happy Spirits|Espíritos felizes|Espíritus felices
heaven-partie-2-chapitre-03|Spirits in a middle condition|Espíritos em condição mediana|Espíritus en una condición media
heaven-partie-2-chapitre-04|Suffering Spirits|Espíritos sofredores|Espíritus sufrientes
heaven-partie-2-chapitre-05|People who died by suicide|Suicidas|Suicidas
heaven-partie-2-chapitre-06|Repentant criminals|Criminosos arrependidos|Criminales arrepentidos
heaven-partie-2-chapitre-07|Hardened Spirits|Espíritos endurecidos|Espíritus endurecidos
heaven-partie-2-chapitre-08|Earthly atonements|Expiações terrestres|Expiaciones terrestres
genesis-introduction|Introduction|Introdução|Introducción
genesis-chapitre-01|Character of the Spiritist revelation|Caracteres da revelação espírita|Caracteres de la revelación espírita
genesis-chapitre-02|God|Deus|Dios
genesis-chapitre-03|Good and evil|O bem e o mal|El bien y el mal
genesis-chapitre-04|The role of science in Genesis|Papel da ciência na Gênese|Papel de la ciencia en la Génesis
genesis-chapitre-05|Ancient and modern systems of the world|Sistemas do mundo antigos e modernos|Sistemas del mundo antiguos y modernos
genesis-chapitre-06|General description of the heavens|Uranografia geral|Uranografía general
genesis-chapitre-07|Geological sketch of the earth|Esboço geológico da Terra|Bosquejo geológico de la Tierra
genesis-chapitre-08|Theories of the earth|Teorias da Terra|Teorías de la Tierra
genesis-chapitre-09|Upheavals of the globe|Revoluções do globo|Revoluciones del globo
genesis-chapitre-10|Origin of living beings|Gênese orgânica|Génesis orgánica
genesis-chapitre-11|Spiritual genesis|Gênese espiritual|Génesis espiritual
genesis-chapitre-12|The Genesis of Moses|Gênese mosaica|Génesis mosaica
genesis-chapitre-13|Character of miracles|Caracteres dos milagres|Caracteres de los milagros
genesis-chapitre-14|The fluids|Os fluidos|Los fluidos
genesis-chapitre-15|The miracles of the Gospel|Os milagres do Evangelho|Los milagros del Evangelio
genesis-chapitre-16|Theory of foreknowledge|Teoria da presciência|Teoría de la presciencia
genesis-chapitre-17|Predictions of the Gospel|Predições do Evangelho|Predicciones del Evangelio
genesis-chapitre-18|The time has come|Os tempos são chegados|Los tiempos han llegado
what-is-preambule|Preamble|Preâmbulo|Preámbulo
what-is-chapitre-01-entretien-1|First conversation: the critic|Primeiro diálogo: o crítico|Primera conversación: el crítico
what-is-chapitre-01-entretien-2|Second conversation: the sceptic|Segundo diálogo: o cético|Segunda conversación: el escéptico
what-is-chapitre-01-entretien-3|Third conversation: the priest|Terceiro diálogo: o padre|Tercera conversación: el sacerdote
what-is-chapitre-02|Basic notions of Spiritism|Noções elementares de espiritismo|Nociones elementales de espiritismo
what-is-chapitre-03|Some problems solved by the Spiritist doctrine|Solução de alguns problemas pela doutrina espírita|Solución de algunos problemas por la doctrina espírita
`);

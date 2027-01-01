// Questions suggested on the home page: English | Portuguese | Spanish | French | Filipino | the passages that answer it, best first.
// A plain number is an item of The Spirits' Book. Anything else is the id of a passage.
// scripts/check-questions.mjs stops the build when a passage does not exist or a language is missing.
const QUESTIONS = `
What is God?|O que é Deus?|¿Qué es Dios?|Qu'est-ce que Dieu ?|Ano ang Diyos?|1 4 13
Can we prove that God exists?|É possível provar que Deus existe?|¿Se puede probar que Dios existe?|Peut-on prouver que Dieu existe ?|Mapatutunayan ba na may Diyos?|4 5 6 7
Can we understand God?|Podemos compreender Deus?|¿Podemos comprender a Dios?|Peut-on comprendre Dieu ?|Mauunawaan ba natin ang Diyos?|10 11 12
Is the universe infinite?|O universo é infinito?|¿El universo es infinito?|L'univers est-il infini ?|Walang hanggan ba ang sansinukob?|35 36
How was the universe created?|Como o universo foi criado?|¿Cómo se creó el universo?|Comment l'univers a-t-il été créé ?|Paano nilikha ang sansinukob?|37 38 39
How did life begin on earth?|Como a vida começou na Terra?|¿Cómo empezó la vida en la Tierra?|Comment la vie a-t-elle commencé sur la terre ?|Paano nagsimula ang buhay sa Daigdig?|43 44 45
Was Adam the first man?|Adão foi o primeiro homem?|¿Adán fue el primer hombre?|Adam fut-il le premier homme ?|Si Adan ba ang unang tao?|50 51
Is there life on other worlds?|Há vida em outros mundos?|¿Hay vida en otros mundos?|Y a-t-il de la vie sur d'autres mondes ?|May buhay ba sa ibang mga mundo?|55 56 58
What causes death?|Qual é a causa da morte?|¿Cuál es la causa de la muerte?|Quelle est la cause de la mort ?|Ano ang sanhi ng kamatayan?|68 70
Is instinct a kind of intelligence?|O instinto é uma forma de inteligência?|¿El instinto es una forma de inteligencia?|L'instinct est-il une forme d'intelligence ?|Isang uri ba ng katalinuhan ang instinto?|73 74 75
What is a Spirit?|O que é um Espírito?|¿Qué es un Espíritu?|Qu'est-ce qu'un Esprit ?|Ano ang isang Espiritu?|76 78 82
Where are the Spirits?|Onde estão os Espíritos?|¿Dónde están los Espíritus?|Où sont les Esprits ?|Nasaan ang mga Espiritu?|84 87
What do Spirits look like?|Que aparência têm os Espíritos?|¿Qué aspecto tienen los Espíritus?|À quoi ressemblent les Esprits ?|Ano ang hitsura ng mga Espiritu?|88 95
What is the perispirit?|O que é o perispírito?|¿Qué es el periespíritu?|Qu'est-ce que le périsprit ?|Ano ang perispiritu?|93 94 95
Are all Spirits equal?|Todos os Espíritos são iguais?|¿Todos los Espíritus son iguales?|Tous les Esprits sont-ils égaux ?|Magkakapantay ba ang lahat ng Espiritu?|96 97
Are some Spirits created bad?|Alguns Espíritos são criados maus?|¿Algunos Espíritus son creados malos?|Certains Esprits sont-ils créés mauvais ?|May mga Espiritu bang nilikhang masama?|115 121
Can a Spirit go backward?|Um Espírito pode regredir?|¿Un Espíritu puede retroceder?|Un Esprit peut-il reculer ?|Maaari bang umurong ang isang Espiritu?|118 193
Will every Spirit become good?|Todos os Espíritos se tornarão bons?|¿Todos los Espíritus llegarán a ser buenos?|Tous les Esprits deviendront-ils bons ?|Magiging mabuti ba ang lahat ng Espiritu?|116 117
What are angels?|O que são os anjos?|¿Qué son los ángeles?|Que sont les anges ?|Ano ang mga anghel?|128 129
Do demons exist?|Os demônios existem?|¿Existen los demonios?|Les démons existent-ils ?|Mayroon bang mga demonyo?|131
Why are we born?|Por que nascemos?|¿Por qué nacemos?|Pourquoi naissons-nous ?|Bakit tayo isinisilang?|132 133
What is the soul?|O que é a alma?|¿Qué es el alma?|Qu'est-ce que l'âme ?|Ano ang kaluluwa?|134 135
Where in the body is the soul?|Em que parte do corpo está a alma?|¿En qué parte del cuerpo está el alma?|Où se trouve l'âme dans le corps ?|Nasaan sa katawan ang kaluluwa?|146 141
What happens to the soul after death?|O que acontece com a alma depois da morte?|¿Qué pasa con el alma después de la muerte?|Que devient l'âme après la mort ?|Ano ang nangyayari sa kaluluwa pagkatapos ng kamatayan?|149 150
Do we stay ourselves after death?|Continuamos a ser nós mesmos após a morte?|¿Seguimos siendo nosotros mismos tras la muerte?|Restons-nous nous-mêmes après la mort ?|Nananatili ba tayong tayo pagkatapos ng kamatayan?|150 152
What is eternal life?|O que é a vida eterna?|¿Qué es la vida eterna?|Qu'est-ce que la vie éternelle ?|Ano ang buhay na walang hanggan?|153
Is dying painful?|Morrer dói?|¿Morir duele?|Mourir fait-il souffrir ?|Masakit ba ang mamatay?|154 155
How does the soul leave the body?|Como a alma deixa o corpo?|¿Cómo deja el alma el cuerpo?|Comment l'âme quitte-t-elle le corps ?|Paano iniiwan ng kaluluwa ang katawan?|155 156 157
Do we know at once that we have died?|Percebemos logo que morremos?|¿Sabemos enseguida que hemos muerto?|Sait-on aussitôt que l'on est mort ?|Alam ba natin agad na tayo ay patay na?|163 164 165
Why do we reincarnate?|Por que reencarnamos?|¿Por qué reencarnamos?|Pourquoi se réincarne-t-on ?|Bakit tayo nagkakatawang-taong muli?|167 171
How many lives do we have?|Quantas vidas temos?|¿Cuántas vidas tenemos?|Combien de vies avons-nous ?|Ilang buhay ang mayroon tayo?|168 169
What comes after the last life?|O que vem depois da última vida?|¿Qué hay después de la última vida?|Qu'y a-t-il après la dernière vie ?|Ano ang kasunod ng huling buhay?|170
Are all our lives on earth?|Todas as nossas vidas são na Terra?|¿Todas nuestras vidas son en la Tierra?|Toutes nos vies se passent-elles sur la terre ?|Sa Daigdig ba ang lahat ng ating buhay?|172 173 174
What are other worlds like?|Como são os outros mundos?|¿Cómo son los otros mundos?|Comment sont les autres mondes ?|Ano ang katulad ng ibang mga mundo?|181 182 gospel-chapitre-03-n8
Why do some children die young?|Por que algumas crianças morrem cedo?|¿Por qué algunos niños mueren pequeños?|Pourquoi des enfants meurent-ils jeunes ?|Bakit may mga batang maagang namamatay?|199 197 gospel-chapitre-05-n21
Are Spirits male or female?|Os Espíritos têm sexo?|¿Los Espíritus tienen sexo?|Les Esprits ont-ils un sexe ?|May kasarian ba ang mga Espiritu?|200 201 202
Do families meet again in other lives?|As famílias se reencontram em outras vidas?|¿Las familias se reencuentran en otras vidas?|Les familles se retrouvent-elles dans d'autres vies ?|Nagkikita bang muli ang mga pamilya sa ibang mga buhay?|204 205 gospel-chapitre-04-n18
Do we inherit character from our parents?|Herdamos o caráter dos nossos pais?|¿Heredamos el carácter de nuestros padres?|Hérite-t-on du caractère de ses parents ?|Namamana ba natin ang ugali ng ating mga magulang?|207 208
Do we carry talents from past lives?|Trazemos talentos de vidas passadas?|¿Traemos talentos de vidas pasadas?|Garde-t-on des talents de vies passées ?|Nadadala ba natin ang mga talento mula sa mga nakaraang buhay?|218 219
How long between one life and the next?|Quanto tempo há entre uma vida e outra?|¿Cuánto tiempo hay entre una vida y otra?|Combien de temps entre deux vies ?|Gaano katagal ang pagitan ng isang buhay at ng kasunod?|223 224
What does the soul do between lives?|O que faz a alma entre uma vida e outra?|¿Qué hace el alma entre una vida y otra?|Que fait l'âme entre deux vies ?|Ano ang ginagawa ng kaluluwa sa pagitan ng mga buhay?|224 227 230
Are Spirits happy or unhappy?|Os Espíritos são felizes ou infelizes?|¿Los Espíritus son felices o infelices?|Les Esprits sont-ils heureux ou malheureux ?|Maligaya ba o sawi ang mga Espiritu?|231 967
Do Spirits know the future?|Os Espíritos conhecem o futuro?|¿Los Espíritus conocen el futuro?|Les Esprits connaissent-ils l'avenir ?|Alam ba ng mga Espiritu ang hinaharap?|243 868
Do Spirits see God?|Os Espíritos veem Deus?|¿Los Espíritus ven a Dios?|Les Esprits voient-ils Dieu ?|Nakikita ba ng mga Espiritu ang Diyos?|244
Do Spirits enjoy music?|Os Espíritos gostam de música?|¿A los Espíritus les gusta la música?|Les Esprits aiment-ils la musique ?|Nasisiyahan ba ang mga Espiritu sa musika?|251
Do Spirits love nature?|Os Espíritos apreciam a natureza?|¿Los Espíritus aprecian la naturaleza?|Les Esprits aiment-ils la nature ?|Naiibigan ba ng mga Espiritu ang kalikasan?|252
Do Spirits get tired?|Os Espíritos se cansam?|¿Los Espíritus se cansan?|Les Esprits se fatiguent-ils ?|Napapagod ba ang mga Espiritu?|254
Can Spirits suffer?|Os Espíritos podem sofrer?|¿Los Espíritus pueden sufrir?|Les Esprits peuvent-ils souffrir ?|Maaari bang magdusa ang mga Espiritu?|255 253 970
Do we choose our trials before birth?|Escolhemos nossas provas antes de nascer?|¿Elegimos nuestras pruebas antes de nacer?|Choisit-on ses épreuves avant de naître ?|Pinipili ba natin ang ating mga pagsubok bago isilang?|258 259 264
Why choose a hard life?|Por que escolher uma vida difícil?|¿Por qué elegir una vida difícil?|Pourquoi choisir une vie difficile ?|Bakit pipiliin ang isang mahirap na buhay?|266 264
How do Spirits talk to each other?|Como os Espíritos conversam entre si?|¿Cómo hablan los Espíritus entre sí?|Comment les Esprits se parlent-ils ?|Paano nag-uusap ang mga Espiritu?|282 283
Who meets us when we die?|Quem nos recebe quando morremos?|¿Quién nos recibe cuando morimos?|Qui nous accueille quand nous mourons ?|Sino ang sumasalubong sa atin kapag tayo ay namatay?|289 160 287
Will I see my loved ones again?|Vou rever as pessoas que amo?|¿Volveré a ver a mis seres queridos?|Reverrai-je ceux que j'aime ?|Makikita ko bang muli ang mga mahal ko sa buhay?|290 289 285
Do soulmates exist?|Existem almas gêmeas?|¿Existen las almas gemelas?|Les âmes sœurs existent-elles ?|Mayroon bang magkakabiyak na kaluluwa?|298 299 301
Do Spirits remember their life on earth?|Os Espíritos se lembram da vida na Terra?|¿Los Espíritus recuerdan su vida en la Tierra?|Les Esprits se souviennent-ils de leur vie terrestre ?|Naaalaala ba ng mga Espiritu ang kanilang buhay sa lupa?|304 306
Do the dead know that we think of them?|Os mortos sabem que pensamos neles?|¿Los muertos saben que pensamos en ellos?|Les morts savent-ils que nous pensons à eux ?|Alam ba ng mga patay na iniisip natin sila?|320 321
Should we visit graves?|Devemos visitar os túmulos?|¿Debemos visitar las tumbas?|Faut-il visiter les tombes ?|Dapat ba nating dalawin ang mga libingan?|323 321 322
Do we attend our own funeral?|Assistimos ao nosso próprio enterro?|¿Asistimos a nuestro propio entierro?|Assiste-t-on à son propre enterrement ?|Dumadalo ba tayo sa sarili nating libing?|327 328
When does the soul enter the body?|Quando a alma entra no corpo?|¿Cuándo entra el alma en el cuerpo?|Quand l'âme entre-t-elle dans le corps ?|Kailan pumapasok ang kaluluwa sa katawan?|344 345 351
Where does our character come from?|De onde vem o nosso caráter?|¿De dónde viene nuestro carácter?|D'où vient notre caractère ?|Saan nagmumula ang ating ugali?|361 366
Why do we go through childhood?|Para que serve a infância?|¿Para qué sirve la infancia?|À quoi sert l'enfance ?|Bakit tayo dumaraan sa pagkabata?|383 385
Why do babies cry at birth?|Por que os bebês choram ao nascer?|¿Por qué lloran los bebés al nacer?|Pourquoi les bébés pleurent-ils en naissant ?|Bakit umiiyak ang mga sanggol pagkasilang?|384
Why do we like some people at once?|Por que gostamos logo de certas pessoas?|¿Por qué algunas personas nos agradan enseguida?|Pourquoi certaines personnes nous plaisent-elles aussitôt ?|Bakit may mga taong agad nating nagugustuhan?|386 387
Why do we dislike someone for no reason?|Por que sentimos antipatia sem motivo?|¿Por qué sentimos antipatía sin motivo?|Pourquoi éprouve-t-on de l'antipathie sans raison ?|Bakit may mga taong ayaw natin nang walang dahilan?|389 390
Why don't we remember past lives?|Por que não nos lembramos de vidas passadas?|¿Por qué no recordamos vidas pasadas?|Pourquoi ne se souvient-on pas de ses vies passées ?|Bakit hindi natin naaalaala ang mga nakaraang buhay?|392 393 gospel-chapitre-05-n11
Can we find out who we were before?|Podemos saber quem fomos antes?|¿Podemos saber quiénes fuimos antes?|Peut-on savoir qui l'on était avant ?|Malalaman ba natin kung sino tayo noon?|395 396 399
What does the soul do while we sleep?|O que a alma faz enquanto dormimos?|¿Qué hace el alma mientras dormimos?|Que fait l'âme pendant le sommeil ?|Ano ang ginagawa ng kaluluwa habang tayo ay natutulog?|401 402
Do dreams have a meaning?|Os sonhos têm significado?|¿Los sueños tienen significado?|Les rêves ont-ils un sens ?|May kahulugan ba ang mga panaginip?|404 402 405
Why do we forget our dreams?|Por que esquecemos os sonhos?|¿Por qué olvidamos los sueños?|Pourquoi oublie-t-on ses rêves ?|Bakit natin nakakalimutan ang ating mga panaginip?|403
Can we meet people while we sleep?|Podemos encontrar pessoas durante o sono?|¿Podemos encontrarnos con otros mientras dormimos?|Peut-on rencontrer quelqu'un pendant le sommeil ?|Maaari ba tayong makipagkita sa iba habang natutulog?|414 415 413
What is sleepwalking?|O que é o sonambulismo?|¿Qué es el sonambulismo?|Qu'est-ce que le somnambulisme ?|Ano ang somnambulismo?|425 426
What is second sight?|O que é a segunda vista?|¿Qué es la doble vista?|Qu'est-ce que la seconde vue ?|Ano ang ikalawang paningin?|447 448 450
Do Spirits see everything we do?|Os Espíritos veem tudo o que fazemos?|¿Los Espíritus ven todo lo que hacemos?|Les Esprits voient-ils tout ce que nous faisons ?|Nakikita ba ng mga Espiritu ang lahat ng ginagawa natin?|456 458
Can Spirits read our thoughts?|Os Espíritos leem nossos pensamentos?|¿Los Espíritus leen nuestros pensamientos?|Les Esprits lisent-ils nos pensées ?|Nababasa ba ng mga Espiritu ang ating mga iniisip?|457
Do Spirits influence us?|Os Espíritos nos influenciam?|¿Los Espíritus influyen en nosotros?|Les Esprits nous influencent-ils ?|Naiimpluwensiyahan ba tayo ng mga Espiritu?|459 460 461
Is the first impulse always good?|O primeiro impulso é sempre bom?|¿El primer impulso es siempre bueno?|Le premier mouvement est-il toujours bon ?|Laging mabuti ba ang unang udyok?|463
How can we resist bad influences?|Como resistir às más influências?|¿Cómo resistir las malas influencias?|Comment résister aux mauvaises influences ?|Paano natin mapaglalabanan ang masasamang impluwensiya?|469 467 468
What is obsession?|O que é a obsessão?|¿Qué es la obsesión?|Qu'est-ce que l'obsession ?|Ano ang pag-aali ng mga Espiritu?|474 473 479
Do exorcisms work?|O exorcismo funciona?|¿Los exorcismos funcionan?|Les exorcismes sont-ils efficaces ?|Mabisa ba ang eksorsismo?|477 480
Do I have a guardian angel?|Tenho um anjo da guarda?|¿Tengo un ángel de la guarda?|Ai-je un ange gardien ?|Mayroon ba akong anghel na tagatanod?|489 490 495
What does a guardian angel do?|O que faz um anjo da guarda?|¿Qué hace un ángel de la guarda?|Que fait un ange gardien ?|Ano ang ginagawa ng anghel na tagatanod?|491 492 495
Can a guardian angel leave us?|O anjo da guarda pode nos abandonar?|¿El ángel de la guarda puede abandonarnos?|Un ange gardien peut-il nous quitter ?|Maaari ba tayong iwan ng anghel na tagatanod?|495 494 496
Can I know my guardian angel's name?|Posso saber o nome do meu anjo da guarda?|¿Puedo saber el nombre de mi ángel de la guarda?|Peut-on connaître le nom de son ange gardien ?|Malalaman ko ba ang pangalan ng aking anghel na tagatanod?|504 505
What is a premonition?|O que é um pressentimento?|¿Qué es un presentimiento?|Qu'est-ce qu'un pressentiment ?|Ano ang kutob?|522 523
Can Spirits bring us luck or money?|Os Espíritos podem nos dar sorte ou dinheiro?|¿Los Espíritus pueden darnos suerte o dinero?|Les Esprits peuvent-ils donner la chance ou l'argent ?|Makapagbibigay ba ang mga Espiritu ng suwerte o salapi?|533 534
Do Spirits cause storms?|Os Espíritos causam as tempestades?|¿Los Espíritus causan las tormentas?|Les Esprits causent-ils les tempêtes ?|Ang mga Espiritu ba ang sanhi ng mga bagyo?|536 539
Are pacts with the devil real?|Pactos com o diabo são reais?|¿Son reales los pactos con el diablo?|Les pactes avec le diable sont-ils réels ?|Totoo ba ang mga kasunduan sa diyablo?|549 550
Do charms and talismans work?|Talismãs funcionam?|¿Funcionan los talismanes?|Les talismans ont-ils un pouvoir ?|Mabisa ba ang mga anting-anting?|553 554
Can some people heal by touch?|Algumas pessoas curam pelo toque?|¿Algunas personas curan con las manos?|Certaines personnes guérissent-elles par le toucher ?|May mga tao bang nakapagpapagaling sa paghipo?|556 mediums-partie-2-chapitre-14-n175
Do curses work?|As maldições funcionam?|¿Funcionan las maldiciones?|Les malédictions ont-elles un effet ?|Mabisa ba ang mga sumpa?|557
What do Spirits do all day?|Com que se ocupam os Espíritos?|¿A qué se dedican los Espíritus?|À quoi s'occupent les Esprits ?|Ano ang pinagkakaabalahan ng mga Espiritu?|558 563 560
Is being a parent a mission?|Ser pai ou mãe é uma missão?|¿Ser padre o madre es una misión?|Être parent est-il une mission ?|Isang misyon ba ang pagiging magulang?|582 583
Do plants feel pain?|As plantas sentem dor?|¿Las plantas sienten dolor?|Les plantes souffrent-elles ?|Nasasaktan ba ang mga halaman?|587 586
Do animals have souls?|Os animais têm alma?|¿Los animales tienen alma?|Les animaux ont-ils une âme ?|May kaluluwa ba ang mga hayop?|597 598 599
Do animals think?|Os animais pensam?|¿Los animales piensan?|Les animaux pensent-ils ?|Nag-iisip ba ang mga hayop?|593 595
Do animals have a language?|Os animais têm linguagem?|¿Los animales tienen lenguaje?|Les animaux ont-ils un langage ?|May wika ba ang mga hayop?|594
Can a person come back as an animal?|Alguém pode renascer como animal?|¿Alguien puede renacer como animal?|Peut-on renaître dans un animal ?|Maaari bang isilang muli ang tao bilang hayop?|612 613
Where is the law of God written?|Onde está escrita a lei de Deus?|¿Dónde está escrita la ley de Dios?|Où est écrite la loi de Dieu ?|Saan nakasulat ang batas ng Diyos?|621 619
Who is the best model for us?|Quem é o melhor modelo para nós?|¿Quién es el mejor modelo para nosotros?|Qui est le meilleur modèle pour nous ?|Sino ang pinakamabuting huwaran para sa atin?|625
How can we tell good from evil?|Como distinguir o bem do mal?|¿Cómo distinguir el bien del mal?|Comment distinguer le bien du mal ?|Paano makikilala ang mabuti sa masama?|630 632 629
Is it enough not to do evil?|Basta não fazer o mal?|¿Basta con no hacer el mal?|Suffit-il de ne pas faire le mal ?|Sapat na ba ang hindi paggawa ng masama?|642 643
Is wanting evil as bad as doing it?|Desejar o mal é tão grave quanto fazê-lo?|¿Desear el mal es tan grave como hacerlo?|Désirer le mal est-il aussi grave que le faire ?|Kasinsama ba ng paggawa ang pagnanais ng masama?|641
How should we pray?|Como devemos orar?|¿Cómo debemos orar?|Comment faut-il prier ?|Paano tayo dapat manalangin?|658 gospel-chapitre-27-n22 659
Does prayer change us?|A prece nos transforma?|¿La oración nos cambia?|La prière nous change-t-elle ?|Binabago ba tayo ng panalangin?|660 gospel-chapitre-27-n23
Can we pray for the dead?|Podemos orar pelos mortos?|¿Podemos orar por los muertos?|Peut-on prier pour les morts ?|Maaari ba nating ipanalangin ang mga patay?|664 665 gospel-chapitre-27-n18
Does praying for others help?|Orar pelos outros ajuda?|¿Ayuda orar por los demás?|Prier pour les autres est-il utile ?|Nakatutulong ba ang pananalangin para sa iba?|662
Why do we have to work?|Por que precisamos trabalhar?|¿Por qué tenemos que trabajar?|Pourquoi faut-il travailler ?|Bakit kailangan nating gumawa?|674 676
Do we have a right to rest?|Temos direito ao descanso?|¿Tenemos derecho al descanso?|A-t-on droit au repos ?|May karapatan ba tayong magpahinga?|682 685 683
Is marriage a law of nature?|O casamento é uma lei da natureza?|¿El matrimonio es una ley de la naturaleza?|Le mariage est-il une loi de la nature ?|Batas ba ng kalikasan ang kasal?|695 696
Is divorce wrong?|O divórcio é errado?|¿El divorcio está mal?|Le divorce est-il une faute ?|Mali ba ang diborsiyo?|gospel-chapitre-22-n5 697
Is it wrong to want comfort?|É errado querer conforto?|¿Está mal querer comodidad?|Est-il mal de chercher le bien-être ?|Masama bang maghangad ng kaginhawahan?|719 713
How much is enough?|Quanto é o bastante?|¿Cuánto es suficiente?|Où s'arrête le nécessaire ?|Gaano ang sapat na?|715 716 717
Is it wrong to eat meat?|É errado comer carne?|¿Está mal comer carne?|Est-il mal de manger de la viande ?|Masama bang kumain ng karne?|723 724
Why do disasters happen?|Por que acontecem catástrofes?|¿Por qué ocurren las catástrofes?|Pourquoi y a-t-il des catastrophes ?|Bakit nangyayari ang mga sakuna?|737 738 740
Why is there war?|Por que existe a guerra?|¿Por qué existe la guerra?|Pourquoi y a-t-il des guerres ?|Bakit may digmaan?|742 744
Will war ever end?|A guerra acabará um dia?|¿Acabará la guerra algún día?|La guerre disparaîtra-t-elle un jour ?|Matatapos ba balang araw ang digmaan?|743
Is the death penalty just?|A pena de morte é justa?|¿Es justa la pena de muerte?|La peine de mort est-elle juste ?|Makatarungan ba ang parusang kamatayan?|760 761 762
Is it good to live alone?|É bom viver isolado?|¿Es bueno vivir aislado?|Est-il bon de vivre seul ?|Mabuti bang mamuhay nang mag-isa?|767 769 770
Why does family matter?|Por que a família é importante?|¿Por qué importa la familia?|Pourquoi la famille compte-t-elle ?|Bakit mahalaga ang pamilya?|774 775
Is humanity getting better?|A humanidade está melhorando?|¿La humanidad está mejorando?|L'humanité devient-elle meilleure ?|Bumubuti ba ang sangkatauhan?|779 780 784
What holds back progress?|O que impede o progresso?|¿Qué frena el progreso?|Qu'est-ce qui freine le progrès ?|Ano ang humahadlang sa pagsulong?|785
What makes a society truly civilized?|O que torna uma sociedade civilizada?|¿Qué hace civilizada a una sociedad?|À quoi reconnaît-on une vraie civilisation ?|Ano ang tanda ng isang tunay na sibilisadong lipunan?|793
Are we all equal before God?|Somos todos iguais diante de Deus?|¿Somos todos iguales ante Dios?|Sommes-nous tous égaux devant Dieu ?|Pantay-pantay ba tayong lahat sa harap ng Diyos?|803 804
Are men and women equal?|Homens e mulheres são iguais?|¿Hombres y mujeres son iguales?|L'homme et la femme sont-ils égaux ?|Magkapantay ba ang lalaki at ang babae?|817 822
Why are some rich and others poor?|Por que uns são ricos e outros pobres?|¿Por qué unos son ricos y otros pobres?|Pourquoi y a-t-il des riches et des pauvres ?|Bakit may mayayaman at may mahihirap?|814 815 gospel-chapitre-16-n8
Is slavery ever right?|A escravidão pode ser justa?|¿Puede ser justa la esclavitud?|L'esclavage peut-il être juste ?|Maaari bang maging makatarungan ang pang-aalipin?|829 830
Are we free to think what we want?|Somos livres para pensar?|¿Somos libres de pensar?|Sommes-nous libres de penser ?|Malaya ba tayong mag-isip ng ibig natin?|833 835 836
Do we have free will?|Temos livre-arbítrio?|¿Tenemos libre albedrío?|Avons-nous le libre arbitre ?|Mayroon ba tayong malayang pagpapasiya?|843 844 845
Is our fate already decided?|Nosso destino já está traçado?|¿Nuestro destino ya está decidido?|Notre destin est-il fixé d'avance ?|Nakatakda na ba ang ating tadhana?|851 853 859
Is the hour of death fixed?|A hora da morte é marcada?|¿La hora de la muerte está fijada?|L'heure de la mort est-elle fixée ?|Nakatakda ba ang oras ng kamatayan?|853 854
Why can't we see the future?|Por que não vemos o futuro?|¿Por qué no vemos el futuro?|Pourquoi l'avenir nous est-il caché ?|Bakit hindi natin nakikita ang hinaharap?|869 868
What is justice?|O que é a justiça?|¿Qué es la justicia?|Qu'est-ce que la justice ?|Ano ang katarungan?|875 876
What is charity?|O que é a caridade?|¿Qué es la caridad?|Qu'est-ce que la charité ?|Ano ang kawanggawa?|886 gospel-chapitre-15-n6
Should we love our enemies?|Devemos amar os inimigos?|¿Debemos amar a los enemigos?|Faut-il aimer ses ennemis ?|Dapat ba nating ibigin ang ating mga kaaway?|887 gospel-chapitre-12-n3
Is giving money to the poor enough?|Dar esmola é o bastante?|¿Basta con dar limosna?|L'aumône suffit-elle ?|Sapat na ba ang pagbibigay ng limos?|888
What is the greatest virtue?|Qual é a maior virtude?|¿Cuál es la mayor virtud?|Quelle est la plus grande vertu ?|Ano ang pinakadakilang kabutihan?|893
What is the worst vice?|Qual é o pior vício?|¿Cuál es el peor vicio?|Quel est le pire des vices ?|Ano ang pinakamasamang bisyo?|913 914
Are passions bad?|As paixões são más?|¿Las pasiones son malas?|Les passions sont-elles mauvaises ?|Masama ba ang mga simbuyo ng damdamin?|907 908
How can we stop being selfish?|Como vencer o egoísmo?|¿Cómo vencer el egoísmo?|Comment vaincre l'égoïsme ?|Paano mapagtatagumpayan ang pagkamakasarili?|917
What makes a good person?|O que faz uma pessoa de bem?|¿Qué hace buena a una persona?|À quoi reconnaît-on l'homme de bien ?|Ano ang tanda ng isang mabuting tao?|918 gospel-chapitre-17-n3
How can I know myself?|Como conhecer a mim mesmo?|¿Cómo conocerme a mí mismo?|Comment se connaître soi-même ?|Paano ko makikilala ang aking sarili?|919
Can we be happy on earth?|Podemos ser felizes na Terra?|¿Podemos ser felices en la Tierra?|Peut-on être heureux sur la terre ?|Maaari ba tayong maging maligaya sa lupa?|920 921 922
Why do we suffer?|Por que sofremos?|¿Por qué sufrimos?|Pourquoi souffrons-nous ?|Bakit tayo nagdurusa?|gospel-chapitre-05-n3 gospel-chapitre-05-n4 984
How can we bear the loss of someone we love?|Como suportar a perda de quem amamos?|¿Cómo sobrellevar la pérdida de un ser querido?|Comment supporter la perte d'un être cher ?|Paano titiisin ang pagkawala ng isang mahal sa buhay?|934 935 936
Does our grief affect the dead?|Nossa dor afeta os mortos?|¿Nuestro dolor afecta a los muertos?|Notre chagrin touche-t-il les morts ?|Naaapektuhan ba ng ating dalamhati ang mga patay?|936
How do we get over ingratitude?|Como lidar com a ingratidão?|¿Cómo superar la ingratitud?|Comment supporter l'ingratitude ?|Paano titiisin ang kawalan ng utang-na-loob?|937 938
Why do people fear death?|Por que temos medo da morte?|¿Por qué tememos a la muerte?|Pourquoi craint-on la mort ?|Bakit natatakot ang mga tao sa kamatayan?|941 958
Why do bad people succeed?|Por que os maus têm sucesso?|¿Por qué triunfan los malos?|Pourquoi les méchants réussissent-ils ?|Bakit nagtatagumpay ang masasama?|932
Do hell and heaven exist?|O céu e o inferno existem?|¿Existen el cielo y el infierno?|Le ciel et l'enfer existent-ils ?|Mayroon bang langit at impiyerno?|1012 1016
What is purgatory?|O que é o purgatório?|¿Qué es el purgatorio?|Qu'est-ce que le purgatoire ?|Ano ang purgatoryo?|1013
Is there eternal punishment?|Existe castigo eterno?|¿Existe el castigo eterno?|Y a-t-il des peines éternelles ?|Mayroon bang walang hanggang parusa?|1006 1009 1008
Can we make up for our mistakes?|Podemos reparar nossos erros?|¿Podemos reparar nuestros errores?|Peut-on réparer ses fautes ?|Maaari ba nating ituwid ang ating mga pagkakamali?|1000 999
Is it too late to repent?|É tarde demais para se arrepender?|¿Es tarde para arrepentirse?|Est-il trop tard pour se repentir ?|Huli na ba upang magsisi?|991 992 994
Will good win on earth?|O bem vencerá na Terra?|¿Vencerá el bien en la Tierra?|Le bien régnera-t-il un jour sur la terre ?|Magwawagi ba ang mabuti sa lupa?|1019
Can we talk to the dead?|Podemos falar com os mortos?|¿Podemos hablar con los muertos?|Peut-on parler aux morts ?|Maaari ba tayong makipag-usap sa mga patay?|mediums-partie-2-chapitre-25-n274 mediums-partie-2-chapitre-25-n269 mediums-partie-2-chapitre-25-n281
What is a medium?|O que é um médium?|¿Qué es un médium?|Qu'est-ce qu'un médium ?|Ano ang isang medyum?|mediums-partie-2-chapitre-14-n159 what-is-chapitre-02-n54
Can anyone become a medium?|Qualquer pessoa pode ser médium?|¿Cualquiera puede ser médium?|Tout le monde peut-il devenir médium ?|Maaari bang maging medyum ang sinuman?|mediums-partie-2-chapitre-17-n200 mediums-partie-2-chapitre-14-n159
Should mediums charge money?|Os médiuns podem cobrar?|¿Los médiums pueden cobrar?|Un médium peut-il se faire payer ?|Dapat bang maningil ng bayad ang mga medyum?|gospel-chapitre-26-n7 mediums-partie-2-chapitre-28-n304
How do we tell good Spirits from bad?|Como distinguir bons e maus Espíritos?|¿Cómo distinguir a los Espíritus buenos de los malos?|Comment distinguer les bons Esprits des mauvais ?|Paano makikilala ang mabubuting Espiritu sa masasama?|mediums-partie-2-chapitre-24-n262 mediums-partie-2-chapitre-24-n267
Can we be sure who a Spirit is?|Como saber quem é um Espírito?|¿Cómo saber quién es un Espíritu?|Peut-on être sûr de l'identité d'un Esprit ?|Matitiyak ba natin kung sino ang isang Espiritu?|mediums-partie-2-chapitre-24-n255 what-is-chapitre-02-n93
Can the Spirits predict the future for us?|Os Espíritos podem prever nosso futuro?|¿Los Espíritus pueden predecir nuestro futuro?|Les Esprits peuvent-ils prédire notre avenir ?|Mahuhulaan ba ng mga Espiritu ang ating hinaharap?|mediums-partie-2-chapitre-26-n289
Can Spirits find hidden treasure?|Os Espíritos revelam tesouros escondidos?|¿Los Espíritus revelan tesoros escondidos?|Les Esprits révèlent-ils les trésors cachés ?|Makikita ba ng mga Espiritu ang mga nakatagong kayamanan?|mediums-partie-2-chapitre-26-n295
How does Kardec explain ghosts?|Como Kardec explica as aparições?|¿Cómo explica Kardec las apariciones?|Comment Kardec explique-t-il les apparitions ?|Paano ipinaliliwanag ni Kardec ang mga multo?|mediums-partie-2-chapitre-06-n100 mediums-partie-2-chapitre-06-n101
Did Jesus speak of reincarnation?|Jesus falou de reencarnação?|¿Jesús habló de la reencarnación?|Jésus a-t-il parlé de réincarnation ?|Nagsalita ba si Jesus tungkol sa reinkarnasyon?|gospel-chapitre-04-n4 222
Who are the poor in spirit?|O que são os pobres de espírito?|¿Quiénes son los pobres de espíritu?|Qui sont les pauvres d'esprit ?|Sino ang mga dukha sa espiritu?|gospel-chapitre-07-n1 gospel-chapitre-07-n2
Should we turn the other cheek?|Devemos oferecer a outra face?|¿Debemos poner la otra mejilla?|Faut-il tendre l'autre joue ?|Dapat ba nating iharap ang kabilang pisngi?|gospel-chapitre-12-n7 gospel-chapitre-12-n8
Why should we forgive?|Por que devemos perdoar?|¿Por qué debemos perdonar?|Pourquoi faut-il pardonner ?|Bakit tayo dapat magpatawad?|gospel-chapitre-10-n14 gospel-chapitre-10-n15
Should we judge others?|Devemos julgar os outros?|¿Debemos juzgar a los demás?|Faut-il juger les autres ?|Dapat ba nating hatulan ang iba?|gospel-chapitre-10-n11 gospel-chapitre-10-n13
Can a rich person be saved?|Um rico pode se salvar?|¿Un rico puede salvarse?|Un riche peut-il être sauvé ?|Maaari bang maligtas ang isang mayaman?|gospel-chapitre-16-n1 gospel-chapitre-16-n7
What can faith do?|O que a fé pode fazer?|¿Qué puede hacer la fe?|Que peut la foi ?|Ano ang magagawa ng pananampalataya?|gospel-chapitre-19-n1 gospel-chapitre-19-n2
How can we control anger?|Como controlar a raiva?|¿Cómo dominar la ira?|Comment maîtriser la colère ?|Paano natin mapipigil ang galit?|gospel-chapitre-09-n9 gospel-chapitre-09-n10
Why did Jesus speak in parables?|Por que Jesus falava em parábolas?|¿Por qué Jesús hablaba en parábolas?|Pourquoi Jésus parlait-il en paraboles ?|Bakit nagsalita si Jesus sa mga talinghaga?|gospel-chapitre-24-n1 gospel-chapitre-24-n3
Did Jesus really walk on water?|Jesus andou mesmo sobre as águas?|¿Jesús caminó de verdad sobre el agua?|Jésus a-t-il vraiment marché sur l'eau ?|Talaga bang lumakad si Jesus sa ibabaw ng tubig?|genesis-chapitre-15-n42
Do miracles happen?|Os milagres existem?|¿Existen los milagros?|Les miracles existent-ils ?|Nangyayari ba ang mga himala?|genesis-chapitre-13-n1 genesis-chapitre-13-n2
Where does evil come from?|De onde vem o mal?|¿De dónde viene el mal?|D'où vient le mal ?|Saan nagmumula ang kasamaan?|genesis-chapitre-03-n1 genesis-chapitre-03-n6
Will there be a last judgment?|Haverá um juízo final?|¿Habrá un juicio final?|Y aura-t-il un jugement dernier ?|Magkakaroon ba ng huling paghuhukom?|genesis-chapitre-17-n62 genesis-chapitre-17-n63
Is Spiritism a religion?|O espiritismo é uma religião?|¿El espiritismo es una religión?|Le spiritisme est-il une religion ?|Isang relihiyon ba ang Espiritismo?|what-is-chapitre-01-entretien-3-p12
`.trim().split('\n').map(l => { const [en, pt, es, fr, fil, at] = l.split('|'); return { en, pt, es, fr, fil, at: at.split(' ') }; });

(function () {
  'use strict';
  var P = window.PLAN, SUBJ = {};
  /* ---------- novas disciplinas do banco de questões (ENEM) ---------- */
  var XS = [
    { k: 'MAT', name: 'Matemática',        short: 'Matemática', color: '#E6B17E' },
    { k: 'FIS', name: 'Física',            short: 'Física',     color: '#86B6F0' },
    { k: 'QUI', name: 'Química',           short: 'Química',    color: '#C39BD3' },
    { k: 'BIO', name: 'Biologia',          short: 'Biologia',   color: '#8FD19E' },
    { k: 'GEO', name: 'Geografia',         short: 'Geografia',  color: '#D9B98A' },
    { k: 'HIS', name: 'História (ENEM)',   short: 'História',   color: '#E6A0B0' },
    { k: 'ING', name: 'Língua Inglesa',    short: 'Inglês',     color: '#7ED6D1' }
  ];
  var ALLS = P.SUBJECTS.concat(XS);
  ALLS.forEach(function (s) { SUBJ[s.k] = s; });

  /* Léxicos usados para separar as áreas do ENEM em disciplinas (a API só informa a área).
     Termos sem acento; "$" no fim = palavra inteira; sem "$" = início de palavra. s = forte (3 pts), w = fraco (1 pt). */
  function LX(s, w) {
    function p(x) { return x.split('|').map(function (t) { return t.replace(/-/g, ' ').trim(); }).filter(Boolean); }
    return { s: p(s), w: p(w) };
  }
  var LEX = {
    MAT: LX('funcao|equacao|inequacao|triangulo|probabilidade|porcentagem|media aritmetica|progressao|logaritm|trigonometr|seno$|cosseno$|matriz|determinante|geometri|perimetro|polinomi|combinatoria|permutacao|proporcional|juros|angulo|raiz quadrada|mediana', 'area$|valor|numero|grafico|tabela|quantos|razao|volume|conjunto'),
    FIS: LX('newton|joule|ohm$|resistor|corrente eletrica|campo magnetico|campo eletrico|carga eletrica|comprimento de onda|refrac|reflex|difrac|lente$|lentes$|espelho|capacitor|circuito|aceleracao|energia cinetica|energia potencial|pendulo|empuxo|hidrostat|dilatacao|calor especifico|calorimetr|termodinam|torque|quantidade de movimento|colisao|lancamento|gravitacion|tensao eletrica|potencia eletrica|transformador|kwh|eletromagnet|efeito fotoeletrico|sonora|sonoro|decibel|atrito|ressonancia|fotovoltaic|velocidade media|velocidade escalar|movimento uniform|forca peso|forca resultante|m/s|km/h|ondas$|foton|doppler|conveccao|conducao termica|isolante termico|resistencia eletrica|volts$|ampere|hertz',
      'forca|velocidade|onda$|frequencia|calor|temperatura|pressao|massa|energia|luz$|eletric|radiacao|som$|movimento|potencia|magnetic|lampada|motor|trajetoria|impulso|corrente|tensao'),
    QUI: LX('molecul|atomo|atomic|ion$|ions$|ionic|covalente|ligacao quimica|ligacoes quimicas|solucao|solucoes|concentracao|mol/l|mol$|mols$|reacao quimica|equilibrio quimico|ph$|acido$|acidos$|base$|bases$|oxido|combustao|alcool|etanol|cetona|aldeido|carboxil|ester$|esteres$|polimero|hidrocarbonet|isomer|eletroquimic|pilha|eletrolise|oxidacao|catalis|entalpia|titulacao|solvente|soluto|tabela periodica|elemento quimico|quimica organica|estequiometr|massa molar|numero atomico|radioativ|meia vida|sais$|precipit|destilacao|filtracao|decantacao|reagente|aquoso|dissolucao|saponific|detergente|tensoativ|catodo|anodo|hidroxido|g/l|ppm$',
      'quimic|carbono|hidrogenio|oxigenio|nitrogenio|agua|gas$|gases$|sodio|cloro|enxofre|metal|metais|plastico|combustivel|aquecimento|organic|sintese|composto|substancia|reducao|energia'),
    BIO: LX('celula|celulas|celular|dna$|adn$|rna$|gene$|genes$|genetic|cromossom|proteina|enzima|fotossintese|respiracao celular|mitocondria|cloroplasto|membrana plasmatica|ecossistema|cadeia alimentar|teia alimentar|selecao natural|evolucao|evolutiv|bacteria|virus$|fungo|parasit|vacina|imun|anticorpo|hormonio|neuronio|sistema nervoso|digest|embri|fecundacao|vegetal|vegetais|planta$|plantas$|biodiversidade|bioma|biotecnolog|transgenic|mutacao|alelo|heranca|taxonomia|simbiose|eutrofizacao|mosquito|dengue|malaria|verme|protozoario|organismo|especie|microrganism|microorganism|decompositor|produtor|consumidor|predador|habitat|nicho ecologico|fauna|flora|polinizacao|semente|sangue|coracao|pulmao|figado|intestino|artropode|mamifero|anfibio|reptil|reproducao|gameta|meiose|mitose|antibiotico|patogen|doenca|epidemia',
      'vida|animal|animais|ambiente|ambiental|solo|natureza|poluicao|populacao|saude|agua|alimento'),
    HIS: LX('imperio|colonia$|colonial|colonizacao|colonizador|revolucao francesa|revolucao industrial|guerra mundial|guerra fria|ditadura|republica velha|vargas|escravid|escravo|abolic|monarquia|feudal|idade media|medieval|renascimento|iluminismo|nazism|fascism|independencia|imperialismo|neocolonial|movimento operario|antiguidade|grecia|grego|romano|egito|absolutismo|inconfidencia|bandeirante|quilombo|jesuit|coroa portuguesa|seculo xv|seculo xvi|seculo xvii|seculo xviii|seculo xix|seculo xx|historiador|fonte historica|golpe militar|regime militar|estado novo|coronelismo|cangaco|tenentismo|getulio|juscelino|redemocratizacao|diretas ja|cruzadas|reforma protestante|contrarreforma|mercantilismo|revolta|farroupilha|canudos|apartheid|holocausto|comunism|socialism|urss|stalin|hitler|napoleao|bolchevique|revolucao russa|mesopotamia|asteca|povos originarios|anistia|impeachment',
      'historia|historico|poder|politic|sociedade|governo|social|cultura|trabalho|guerra|estado|rei$|igreja|religiao|povo|elite|nobreza|burguesia|indigena'),
    GEO: LX('geograf|relevo|clima$|climatic|bioma|vegetacao|hidrograf|bacia hidrografica|urbaniz|migrac|demograf|industrializ|agropecuar|agronegocio|cartograf|mapa$|mapas$|escala cartografica|latitude|longitude|fuso horario|globalizacao|geopolit|territorio|regiao|espaco geografico|desmatamento|erosao|solo$|solos$|desertific|mineracao|recursos naturais|matriz energetica|paisagem|metropole|favela|segregacao|fronteira|blocos economicos|cerrado|amazonia|caatinga|pantanal|mata atlantica|placas tectonicas|intemperismo|vulcan|terremoto|sismo|efeito estufa|aquecimento global|camada de ozonio|ilha de calor|massa de ar|frente fria|el nino|corrente maritima|oceano|continente|paises emergentes|desenvolvidos|subdesenvolvid|idh$|pib$|exodo rural|urbano|rural$|reforma agraria|latifundi|agricultura familiar|sertao|nordeste|sudeste|piramide etaria|densidade demografica|refugiad|conurbacao|saneamento|mobilidade urbana|bacia sedimentar|aquifero|rios$|rio$|cidade|cidades$',
      'ambiental|agua|recursos|energia|economia|mundo|populacao|pais|paises|comercio|trabalho|campo$'),
    OTH: LX('filosof|sociolog|aristoteles|platao|socrates|kant$|nietzsche|descartes|hobbes|locke|rousseau|maquiavel|weber|durkheim|foucault|bourdieu|etica$|moral$|ideologia|alienacao|estado de natureza|contrato social|dialetica|existencialism|industria cultural|habitus|anomia|fato social|sociedade de consumo|cultura de massa|marx',
      'cultura|sociedade|social|pensamento|conhecimento|ser humano|identidade')
  };

  /* Assuntos sugeridos por disciplina nova. kw = palavras (início de palavra) que identificam o assunto no enunciado. */
  function TP(t, kw) { return { t: t, kw: kw ? kw.split('|').map(function (w) { return w.replace(/-/g, ' ').trim(); }).filter(Boolean) : [] }; }
  var XT = {
    MAT: [
      TP('Porcentagem e juros', 'porcent|juro|desconto|acrescimo|lucro|prejuizo|taxa|reajuste|inflacao|financiamento|prestacao|montante|capital$'),
      TP('Razão, proporção e regra de três', 'razao|proporcion|regra de tres|escala|grandeza|diretamente proporcional|inversamente proporcional|densidade|velocidade media|rendimento|consumo'),
      TP('Estatística (média, moda e mediana)', 'media aritmetica|media ponderada|mediana|moda$|desvio padrao|variancia|estatistic|histograma|amostra|frequencia relativa|frequencia absoluta|tabela de frequencia'),
      TP('Probabilidade', 'probabilidade|chance|sorteio|sortead|aleatori|evento|espaco amostral|dado$|dados$|moeda'),
      TP('Análise combinatória', 'combinatoria|permutacao|arranjo|combinacao|fatorial|principio multiplicativo|de quantas maneiras|anagrama|maneiras distintas|formas distintas|senha'),
      TP('Funções do 1º e 2º grau', 'funcao afim|funcao quadratica|funcao do primeiro|funcao do segundo|funcao polinomial|parabola|vertice|raizes|zeros da funcao|grafico da funcao|funcao$|coeficiente'),
      TP('Função exponencial e logaritmo', 'exponencial|logaritm|log$|crescimento exponencial|decaimento|meia vida|potencia de base'),
      TP('Progressões (PA e PG)', 'progressao|razao da pa|razao da pg|termo geral|soma dos termos|sequencia|pa$|pg$'),
      TP('Geometria plana', 'triangulo|quadrado|retangulo|losango|trapezio|circulo|circunferencia|perimetro|area$|areas$|poligono|pitagoras|angulo|semelhanca|tales|hexagono|apotema'),
      TP('Geometria espacial', 'cilindro|cone$|esfera|piramide|prisma|cubo|volume|paralelepipedo|capacidade|litros|tronco de|poliedro|area lateral|reservatorio'),
      TP('Geometria analítica', 'reta$|retas$|circunferencia|plano cartesiano|coordenada|ponto medio|distancia entre|coeficiente angular|equacao da reta|equacao da circunferencia|parabola|elipse|hiperbole|eixo x|eixo y|eixo das|abscissa|ordenada|perpendicular|declividade|inclinacao'),
      TP('Trigonometria', 'seno$|cosseno$|tangente|trigonometr|radiano|triangulo retangulo|lei dos senos|lei dos cossenos|sen$|cos$|tg$|elevacao|sombra|funcao periodica'),
      TP('Matrizes, determinantes e sistemas', 'matriz|matrizes|determinante|sistema linear|sistemas lineares|sistema de equacoes|escalonamento|incognita|equacoes simultaneas'),
      TP('Números, conjuntos e unidades de medida', 'conjunto|numero primo|multiplo|divisor|mmc|mdc|notacao cientifica|potencia de 10|unidade de medida|conversao|quilometro|metro|litro|grama|ordem de grandeza|fracao|decimal')
    ],
    FIS: [
      TP('Cinemática (movimentos)', 'velocidade|aceleracao|movimento uniform|queda livre|lancamento|trajetoria|deslocamento|km/h|m/s|velocimetro|espaco percorrido|tempo de percurso|aceleracao da gravidade'),
      TP('Dinâmica e leis de Newton', 'newton|forca|atrito|forca peso|normal$|forca resultante|inercia|plano inclinado|tracao|impulso|quantidade de movimento|colisao'),
      TP('Trabalho, energia e potência', 'trabalho|energia cinetica|energia potencial|energia mecanica|conservacao de energia|potencia|rendimento|joule|watt|hidreletrica|usina|kwh|consumo de energia'),
      TP('Eletricidade e circuitos', 'corrente eletrica|resistor|resistencia|tensao|voltagem|circuito|ohm$|potencia eletrica|chuveiro|lampada|fusivel|disjuntor|kwh|carga eletrica|capacitor|serie$|paralelo$|bateria|pilha|gerador|ddp|volt'),
      TP('Eletromagnetismo', 'campo magnetico|ima$|imas$|inducao|transformador|motor eletrico|eletroima|bobina|fluxo magnetico|faraday|forca magnetica|dinamo|solenoide|induzid'),
      TP('Termologia e calorimetria', 'calor|temperatura|dilatacao|calorimetr|calor especifico|calor latente|mudanca de fase|termica|termico|termodinam|gas ideal|isolante|conducao|conveccao|irradiacao|celsius|kelvin|maquina termica|entropia|ebulicao|vaporizacao|termometro|capacidade termica|equilibrio termico'),
      TP('Ondulatória e acústica', 'onda$|ondas$|frequencia|comprimento de onda|som$|sonor|acustic|eco$|ressonancia|doppler|decibel|intensidade sonora|ultrassom|infrassom|timbre|refracao|difracao|interferencia|polarizacao|amplitude|periodo$|hertz'),
      TP('Óptica e luz', 'luz$|optic|lente$|lentes$|espelho|reflexao|refracao|indice de refracao|miopia|hipermetropia|prisma|dispersao|cor$|cores$|raio de luz|imagem|foco|convergente|divergente|lupa|camera|fibra optica|sombra|penumbra|eclipse|espectro'),
      TP('Hidrostática e pressão', 'pressao|empuxo|densidade|arquimedes|pascal|stevin|vasos comunicantes|hidraulic|fluido|flutuacao|submerso|prensa hidraulica|pressao atmosferica|barometro|manometro'),
      TP('Gravitação e astronomia', 'gravitacao|gravitacional|orbita|satelite|planeta|lua$|mares$|kepler|sistema solar|estacao espacial|gravidade|astro|estacoes do ano|massa da terra'),
      TP('Física moderna e radiações', 'radiacao|efeito fotoeletrico|nuclear|radioativ|fissao|fusao nuclear|foton|quantic|raio x|raios x|laser|relatividade|particula|espectro eletromagnetico|micro ondas|infravermelho|ultravioleta|raios gama|eletron')
    ],
    QUI: [
      TP('Estequiometria e cálculos químicos', 'estequiometr|mol$|mols$|massa molar|massa atomica|avogadro|rendimento da reacao|reagente limitante|balanceament|quantidade de materia|pureza|volume molar|cntp'),
      TP('Soluções e concentração', 'solucao|solucoes|concentracao|mol/l|g/l|soluto|solvente|diluicao|titulacao|dissolu|solubilidade|saturad|miscivel|ppm$|mistura homogenea|mistura heterogenea'),
      TP('Termoquímica', 'termoquimic|entalpia|calor de reacao|exotermic|endotermic|energia de ligacao|lei de hess|calor de combustao|poder calorifico|combustao'),
      TP('Cinética e equilíbrio químico', 'cinetica|velocidade da reacao|catalis|energia de ativacao|equilibrio quimico|constante de equilibrio|le chatelier|deslocamento do equilibrio|reversivel|colisoes'),
      TP('Eletroquímica (pilhas e eletrólise)', 'pilha|eletroquimic|eletrolise|catodo|anodo|oxidacao|reducao|potencial padrao|eletrodo|bateria|corrosao|galvaniz|cuba eletrolitica|ponte salina|semirreacao|nox$|agente oxidante|agente redutor'),
      TP('Ácidos, bases e pH', 'acido$|acidos$|base$|bases$|ph$|poh|neutralizacao|indicador|sal$|sais$|hidrolise|tampao|oxido|basico|acidez|alcalin|chuva acida|hidroxido|ionizacao|dissociacao'),
      TP('Química orgânica (funções)', 'organic|hidrocarbonet|alcool|aldeido|cetona|acido carboxilico|ester$|esteres$|eter$|amina|amida|fenol|alcano|alceno|alcino|aromatic|benzeno|cadeia carbonica|grupo funcional|nomenclatura|etanol|metanol|ligacao dupla|insaturad|saturad|petroleo|polimeriz'),
      TP('Isomeria e reações orgânicas', 'isomer|enantiomer|quiral|esterificacao|saponificacao|hidrogenacao|halogenacao|adicao|substituicao|eliminacao|craqueamento|transesterificacao|biodiesel|polimerizacao|reacao organica'),
      TP('Ligações químicas e propriedades', 'ligacao ionica|ligacao covalente|ligacao metalica|ligacoes quimicas|polaridade|polar$|apolar|geometria molecular|forcas intermoleculares|ponte de hidrogenio|ponto de ebulicao|ponto de fusao|eletronegatividade|molecula|atomo|ion$|ions$|cation|anion|camada de valencia|octeto|distribuicao eletronica|modelo atomico'),
      TP('Tabela periódica e propriedades', 'tabela periodica|periodo$|familia|grupo$|raio atomico|energia de ionizacao|eletroafinidade|metais|ametais|gases nobres|halogenios|metais alcalinos|elemento quimico|numero atomico|numero de massa|isotopo|propriedades periodicas'),
      TP('Radioatividade', 'radioativ|radiacao|meia vida|decaimento|alfa$|beta$|gama$|fissao|fusao nuclear|usina nuclear|isotopo|carbono 14|datacao|lixo atomico|rejeito nuclear|transmutacao'),
      TP('Química ambiental e materiais', 'poluicao|chuva acida|efeito estufa|camada de ozonio|dioxido de carbono|reciclagem|plastico|polimero|biodegrad|tratamento de agua|esgoto|metais pesados|aquecimento global|combustivel|biocombustivel|ciclo do carbono|ciclo do nitrogenio|eutrofiz|detergente|sabao|solo contaminado')
    ],
    BIO: [
      TP('Citologia e bioquímica', 'celula|celular|membrana|citoplasma|nucleo|organela|mitocondria|cloroplasto|ribossomo|proteina|lipidio|carboidrato|enzima|osmose|difusao|transporte ativo|fotossintese|respiracao celular|fermentacao|atp$|divisao celular|mitose|meiose|procarioto|eucarioto'),
      TP('Genética e biologia molecular', 'gene$|genes$|genetic|dna$|adn$|rna$|cromossom|alelo|dominante|recessivo|heredit|heranca|mutacao|cruzamento|genotipo|fenotipo|mendel|hibrido|transcricao|traducao|codigo genetico|grupo sanguineo|fator rh|heredograma'),
      TP('Evolução e origem da vida', 'evolu|selecao natural|darwin|lamarck|adaptacao|especiacao|ancestral|fossil|origem da vida|homologo|analogo|filogen|deriva genetica|isolamento reprodutivo|resistencia a antibiotico|variabilidade'),
      TP('Ecologia e meio ambiente', 'ecologia|ecossistema|cadeia alimentar|teia alimentar|trofic|produtor|consumidor|decompositor|bioma|biodiversidade|populacao|comunidade|habitat|nicho|simbiose|mutualismo|parasitismo|competicao|predacao|ciclo biogeoquimic|poluicao|eutrofizacao|impacto ambiental|sucessao ecologica|desmatamento|bioacumulacao|especie invasora|equilibrio ecologico|sustentavel'),
      TP('Fisiologia humana', 'sistema digest|sistema respirat|sistema circulat|sistema nervoso|sistema endocrin|sistema excretor|sistema imun|neuronio|sinapse|hormonio|insulina|diabetes|coracao|sangue|pulmao|rim$|figado|intestino|musculo|osso$|ossos$|pele$|digestao|respiracao|circulacao|homeostase|termorregulacao|glicose'),
      TP('Botânica', 'planta|vegetal|vegetais|angiosperma|gimnosperma|briofita|pteridofita|raiz|caule|folha|flor$|flores$|fruto|semente|polinizacao|germinacao|fotossintese|estomato|seiva|auxina|fototropismo|clorofila|transpiracao'),
      TP('Zoologia e taxonomia', 'zoolog|animal|animais|mamifero|ave$|aves$|reptil|anfibio|peixe|inseto|artropode|molusco|anelideo|verme|invertebrado|vertebrado|taxonomia|classificacao|filo$|reino|especie|nome cientifico|metamorfose|esponja|cnidario|equinoderma'),
      TP('Microbiologia e doenças', 'bacteria|virus$|fungo|protozoario|parasita|doenca|verminose|dengue|malaria|chagas|leishmaniose|tuberculose|hiv$|aids$|covid|gripe|zika|chikungunya|febre amarela|esquistossomose|toxoplasmose|antibiotico|vetor|mosquito|epidemia|pandemia|saneamento|profilaxia|contagio|patogen'),
      TP('Imunologia e vacinas', 'vacina|vacinacao|imun|anticorpo|antigeno|soro$|linfocito|leucocito|defesa do organismo|memoria imunologica|alergia|autoimune|transplante|rejeicao'),
      TP('Biotecnologia e engenharia genética', 'biotecnolog|transgenic|clone|clonagem|engenharia genetica|dna recombinante|celula tronco|celulas tronco|pcr$|exame de dna|terapia genica|crispr|organismo geneticamente|ogm$|melhoramento genetico|enzima de restricao'),
      TP('Reprodução e embriologia', 'reproducao|gameta|espermatozoide|ovulo|fecundacao|embri|gestacao|placenta|ciclo menstrual|metodo contraceptivo|anticoncepcional|gravidez|assexuada|sexuada|partenogenese|hermafrodita|desenvolvimento embrionario|puberdade')
    ],
    GEO: [
      TP('Cartografia, escalas e fusos', 'mapa$|mapas$|cartograf|escala|latitude|longitude|coordenadas geograficas|fuso horario|projecao|meridiano|paralelo$|hemisferio|rosa dos ventos|curvas de nivel|sensoriamento remoto|gps$|geoprocessamento|legenda|equador|tropico'),
      TP('Relevo, solo e geologia', 'relevo|solo$|solos$|geologi|placas tectonicas|tectonic|terremoto|sismo|vulcan|erosao|intemperismo|rocha|mineral|planalto|planicie|depressao|serra$|montanha|escudo cristalino|bacia sedimentar|pre sal|petroleo|vocoroca|assoreamento'),
      TP('Clima e fenômenos atmosféricos', 'clima$|climatic|massa de ar|frente fria|chuva|precipitacao|el nino|la nina|ciclone|furacao|tornado|monsao|umidade|pressao atmosferica|ilha de calor|inversao termica|efeito estufa|aquecimento global|estacoes do ano|circulacao atmosferica|desertificacao|seca$'),
      TP('Hidrografia e recursos hídricos', 'bacia hidrografica|rio$|rios$|hidrograf|aquifero|agua doce|recursos hidricos|represa|hidreletrica|transposicao|oceano|corrente maritima|mare$|nascente|foz$|delta|escassez de agua|crise hidrica|irrigacao|mananciais'),
      TP('Biomas e vegetação', 'bioma|vegetacao|cerrado|amazonia|floresta amazonica|caatinga|pantanal|mata atlantica|pampa|araucaria|manguezal|restinga|tundra|taiga|savana|floresta tropical|desmatamento|queimada|biodiversidade|dominios morfoclimaticos|ab saber'),
      TP('Questão ambiental e sustentabilidade', 'ambiental|sustentabilidade|sustentavel|poluicao|desmatamento|aquecimento global|efeito estufa|reciclagem|residuos|lixo|protocolo de quioto|acordo de paris|energia renovavel|desenvolvimento sustentavel|unidades de conservacao|mineracao|impacto ambiental|degradacao|camada de ozonio'),
      TP('Urbanização e cidades', 'urbaniz|cidade|metropole|metropoliz|conurbacao|periferia|favela|segregacao|especulacao imobiliaria|mobilidade urbana|transporte publico|saneamento|rede urbana|hierarquia urbana|megacidade|gentrificacao|verticalizacao|moradia|plano diretor|exodo rural'),
      TP('População e migrações', 'populacao|demograf|migrac|migrante|imigra|emigra|refugiad|piramide etaria|crescimento vegetativo|natalidade|mortalidade|fecundidade|transicao demografica|envelhecimento|densidade demografica|idh$|expectativa de vida|fluxo migratorio|exodo|diaspora|xenofobia'),
      TP('Agropecuária e espaço rural', 'agropecuar|agricultura|agronegocio|agrario|latifundio|reforma agraria|mst$|agricultura familiar|monocultura|policultura|commodities|pecuaria|fronteira agricola|revolucao verde|transgenic|agrotoxico|mecanizacao|campo$|zona rural|plantation|soja|cana de acucar|cafe$'),
      TP('Industrialização, energia e economia', 'industrializ|industria|fordismo|toyotismo|divisao internacional do trabalho|matriz energetica|energia|petroleo|hidreletrica|energia solar|energia eolica|biocombustivel|etanol|carvao mineral|pib$|setor terciario|setor secundario|desindustrializacao|polo industrial|tecnopolo|zona franca|multinacional|comercio exterior'),
      TP('Globalização e geopolítica', 'globalizacao|geopolit|guerra fria|nova ordem mundial|blocos economicos|mercosul|uniao europeia|nafta|onu$|otan|brics|conflito|terrorismo|oriente medio|fronteira|territorio|soberania|imperialismo|neoliberalismo|paises emergentes|capitalismo|comercio internacional|fluxo de capitais|multilateral|organizacao mundial'),
      TP('Regionalização do Brasil', 'regiao nordeste|regiao norte|regiao sul|regiao sudeste|centro oeste|nordeste|sertao|agreste|zona da mata|amazonia legal|complexos regionais|geoeconomic|regionalizacao|ibge|sudeste|norte$|sul$|desigualdade regional')
    ],
    HIS: [
      TP('Antiguidade clássica (Grécia e Roma)', 'grecia|grego|gregos|roma$|romano|romanos|imperio romano|republica romana|democracia ateniense|atenas|esparta|polis|cidadania|mitologia|filosofia grega|helenistic|cristianismo primitivo|patricio|plebeu|escravidao antiga|mesopotamia|egito|fenicios'),
      TP('Idade Média e feudalismo', 'idade media|medieval|feudal|feudalismo|senhor feudal|servo|servidao|cruzadas|igreja catolica|burgo|burguesia|peste negra|islamismo|arabes|inquisicao|cavalaria|suserano|vassalo|bizantino'),
      TP('Idade Moderna: Renascimento, Reforma e Absolutismo', 'renascimento|reforma protestante|contrarreforma|absolutismo|mercantilismo|grandes navegacoes|expansao maritima|luis xiv|estado moderno|humanismo|lutero|calvino|monarquia absolutista|revolucao cientifica|colonizacao|capitalismo comercial'),
      TP('Iluminismo e revoluções burguesas', 'iluminismo|iluminista|revolucao francesa|revolucao industrial|independencia dos estados unidos|revolucao inglesa|napoleao|jacobino|direitos do homem|liberalismo|burguesia|despotismo esclarecido|enciclopedia|rousseau|voltaire|montesquieu|locke|maquina a vapor|fabrica|proletariado|luddismo|cartismo'),
      TP('Brasil Colônia', 'colonia$|colonial|colonizacao|capitanias hereditarias|governo geral|pau brasil|cana de acucar|engenho|bandeirante|bandeiras$|jesuita|mineracao|inconfidencia|conjuracao baiana|quilombo|zumbi|invasoes holandesas|tordesilhas|sesmaria|pacto colonial|exclusivo metropolitano|escravidao indigena|trafico negreiro|indigena|indio'),
      TP('Brasil Império', 'imperio$|imperial|dom pedro|independencia do brasil|periodo regencial|segundo reinado|farroupilha|sabinada|cabanagem|balaiada|guerra do paraguai|abolicao|lei aurea|ventre livre|eusebio de queiroz|cafe$|barao do cafe|imigracao|escravidao|constituicao de 1824|poder moderador|confederacao do equador|abolicionismo|joaquim nabuco'),
      TP('República Velha e Era Vargas', 'republica velha|primeira republica|coronelismo|cafe com leite|voto de cabresto|cangaco|canudos|contestado|revolta da vacina|revolta da chibata|tenentismo|semana de arte moderna|getulio|era vargas|estado novo|revolucao de 1930|clt$|trabalhismo|integralismo|populismo|dops$|constituicao de 1934|constituicao de 1937|movimento operario|greve de 1917|anarquismo'),
      TP('Ditadura militar e redemocratização', 'juscelino|jk$|brasilia|plano de metas|joao goulart|jango|golpe de 1964|ditadura militar|regime militar|ai 5|ato institucional|milagre economico|anistia|diretas ja|constituinte|constituicao de 1988|redemocratizacao|tortura|censura|guerrilha|tropicalismo|movimento estudantil|collor|impeachment|plano real'),
      TP('Escravidão, abolição e relações raciais', 'escravidao|escravo|escravizad|abolicao|abolicionismo|quilombo|trafico negreiro|racismo|racial|afrodescendente|africano|negro$|negros$|cultura afro|capoeira|candomble|democracia racial|lei aurea|pos abolicao|apartheid|segregacao racial|movimento negro|consciencia negra|cotas'),
      TP('Imperialismo e Primeira Guerra', 'imperialismo|neocolonialismo|partilha da africa|conferencia de berlim|primeira guerra|1914|triplice alianca|triplice entente|trincheira|versalhes|revolucao russa|bolchevique|lenin|czar|fordismo|crise de 1929|belle epoque|nacionalismo|corrida armamentista|armisticio'),
      TP('Entreguerras, totalitarismos e Segunda Guerra', 'nazismo|fascismo|hitler|mussolini|totalitarismo|holocausto|segunda guerra|stalin|stalinismo|franco$|guerra civil espanhola|crise de 1929|new deal|eixo$|aliados|blitzkrieg|hiroshima|nagasaki|bomba atomica|campo de concentracao|antissemitismo|nuremberg|pearl harbor|propaganda|goebbels'),
      TP('Guerra Fria e mundo contemporâneo', 'guerra fria|bipolar|capitalismo|socialismo|urss|estados unidos|otan|pacto de varsovia|muro de berlim|revolucao cubana|guerra do vietna|guerra da coreia|macarthismo|corrida espacial|corrida armamentista|descolonizacao|nao alinhados|queda do muro|perestroika|glasnost|globalizacao|neoliberalismo|11 de setembro|terrorismo|primavera arabe'),
      TP('América Latina e povos indígenas', 'asteca|inca$|incas$|maia$|maias$|pre colombian|conquista|colonizacao espanhola|cortes|pizarro|simon bolivar|independencia da america|revolucao mexicana|peron|cuba|allende|pinochet|operacao condor|ditaduras latino|indigena|povos originarios|zapata|guerrilha|bolivarian'),
      TP('História da África', 'africa|africano|africanos|reinos africanos|mali$|songai|egito|colonizacao da africa|descolonizacao|apartheid|mandela|congo|etiopia|angola|mocambique|diaspora africana|trafico transatlantico|islamizacao|sahel|panafricanismo'),
      TP('Cidadania, cultura e movimentos sociais', 'cidadania|direitos humanos|direitos civis|feminis|sufragio|movimento operario|sindicato|greve|movimento estudantil|contracultura|hippie|movimento negro|lgbt|ambientalismo|patrimonio|memoria|identidade|democracia|sociedade civil|participacao politica|voto|constituicao')
    ],
    ING: [
      TP('Interpretação de texto (geral)', ''),
      TP('Vocabulário e cognatos', ''),
      TP('Tirinhas, charges e propagandas', ''),
      TP('Tema: tecnologia e internet', 'technology|internet|digital|online|smartphone|social media|computer|robot|artificial intelligence|software|website|cyber|screen|app$|apps$|data$'),
      TP('Tema: meio ambiente e clima', 'environment|climate|global warming|pollution|recycl|forest|species|ocean|plastic|wildlife|carbon|sustainab|energy|nature'),
      TP('Tema: saúde e bem-estar', 'health|disease|doctor|medical|hospital|patient|diet|sleep|exercise|mental|virus|vaccine|cancer|obesity|stress'),
      TP('Tema: arte, música e cultura', 'art$|artist|music|film|movie|novel|poem|museum|culture|theatre|theater|painting|author|writer|song|dance'),
      TP('Tema: educação e trabalho', 'school|student|education|teacher|university|learn|college|job$|jobs$|work$|worker|employ|company|career|salary|unemploy'),
      TP('Tema: sociedade e cidadania', 'society|human rights|women|gender|racism|equality|violence|poverty|immigrant|refugee|community|government|freedom|discrimination|people'),
      TP('Tema: esporte e lazer', 'sport|football|soccer|game$|games$|player|team$|athlete|olympic|fans|travel|holiday|tourism')
    ]
  };
  var COMPACT = !!window.COMPACT;
  var LS = window.StudyProfiles.key('estudos_soldado_pe_v1');
  var STATUS = [['todo', 'A fazer'], ['doing', 'Iniciado'], ['review', 'Revisar'], ['done', 'Finalizado']];
  var MODES = ['Questões', 'Aula', 'Leitura'];
  var IMPL = { alta: 'Incidência alta', media: 'Incidência média', baixa: 'Incidência baixa' };
  var DOW = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
  var DOWS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  var MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  var PAGES = [
    ['home', 'Início', 'home'], ['plan', 'Planejamento', 'kanban'], ['cycles', 'Ciclos de estudo', 'cycle'],
    ['subjects', 'Matérias', 'book'], ['ind', 'Análise', 'pie'], ['timer', 'Foco e tempo', 'stopwatch'], ['qs', 'Questões', 'list'], ['sim', 'Simulados', 'exam'], ['red', 'Redações', 'edit'], ['cards', 'Flashcards', 'cards'], ['mat', 'Materiais', 'layers'], ['plus', 'Metas', 'target']
  ];
  var ICONS = {
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    exam: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3h6v3H9zM8.5 14l2.2 2.2L15.5 11"/>',
    home: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>', kanban: '<rect x="3" y="3" width="6" height="18" rx="1"/><rect x="12" y="3" width="6" height="11" rx="1"/>',
    cycle: '<path d="M17 2l4 4-4 4M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 01-3 3H3"/>', book: '<path d="M4 4h12a3 3 0 013 3v13H7a3 3 0 01-3-3zM4 17a3 3 0 013-3h12"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', stopwatch: '<circle cx="12" cy="14" r="8"/><path d="M12 10v4l2 2M9 2h6M12 2v4"/>',
    pie: '<path d="M21 12A9 9 0 1112 3v9z"/><path d="M15 3.5A9 9 0 0120.5 9H15z"/>', list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', layers: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5"/>', edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>', trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>', cards: '<rect x="3" y="8" width="14" height="12" rx="2"/><path d="M7 8V6a2 2 0 012-2h10a2 2 0 012 2v9a2 2 0 01-2 2h-2"/>'
  };
  function ico(n) { return '<svg viewBox="0 0 24 24">' + ICONS[n] + '</svg>'; }

  /* ---------- temas: o motor (DS) decide tudo; aqui só aplicamos o que está salvo ---------- */
  function applySkin() { applyLook(); if (window.__orb) window.__orb(); }

  var S;
  function $(s) { return document.querySelector(s); }
  function toTop() { window.scrollTo(0, 0); var m = document.querySelector('.main'); if (m) m.scrollTop = 0; }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function fmt(min) { min = Math.max(0, Math.round(min)); return pad(Math.floor(min / 60)) + ':' + pad(min % 60) + 'h'; }
  function ddmm(d) { return d.slice(8, 10) + '/' + d.slice(5, 7); }
  function dmy(d) { return d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function dayDiff(a, b) { return Math.round((P.utc(a) - P.utc(b)) / 86400000); }
  function weekOf(d) { return Math.floor(dayDiff(d, P.START) / 7); }
  function dowOf(d) { return ((dayDiff(d, P.START) % 7) + 7) % 7; }
  function curWeek() { var w = weekOf(today()); return Math.min(Math.max(w, 0), P.WEEKS - 1); }
  function uid(p) { S.seq = (S.seq || 5000) + 1; return p + S.seq + '-' + crypto.randomUUID(); }
  function pctOf(q, e) { return q > 0 ? Math.round((q - e) / q * 100) : null; }
  function pcls(p) { return p < 70 ? 'r' : (p <= 80 ? 'y' : 'g'); }
  function pctHtml(p, big) { return p == null ? '<span class="muted">—</span>' : '<span class="pct pctbg ' + pcls(p) + ' ' + pcls(p) + (big ? ' big' : '') + '">' + p + '%</span>'; }
  function sj(k) { return SUBJ[k] || SUBJ.SIM; }
  function stag(k){return '<span class="tag air-code" title="'+esc(sj(k).name)+'">'+esc(k)+'</span>'}
  function itag(i) { return '<span class="tag imp-' + i + '">' + (IMPL[i] || i) + '</span>'; }
  function stLabel(s) { return STATUS.filter(function (x) { return x[0] === s; })[0][1]; }

  /* ---------- estado ---------- */
  function fresh(keepLogs) {
    var pl = P.buildPlan(), old = S || {};
    S = { v: 1, name: old.name || 'Estudante', exam: P.EXAM, timer: old.timer, ans: old.ans, myqs: old.myqs, rev: old.rev, fc: old.fc, profile: old.profile, subj: old.subj, theme: old.theme || 'dark', skin: old.skin || 'orbita', look: old.look || DS.norm(null), foco: old.foco, sess: old.sess, ach: old.ach, plus: old.plus, workflow: old.workflow, topics: pl.topics, cards: pl.cards, logs: keepLogs ? (old.logs || []) : [], seq: 5000,
      ui: { page: 'home', week: curWeek(), view: 'days', mat: 'LP', per: 'week', off: 0, editLog: null } };
  }
  const originalStart=P.START,originalWeeks=P.WEEKS;
  function calendarBounds(){
    const start=S.plus?.planStart;
    P.START=start||originalStart;
    P.WEEKS=start?Math.min(520,Math.max(1,Math.ceil(dayDiff(S.exam,start)/7),...S.cards.slice(0,5000).map(c=>weekOf(c.date)+1))):originalWeeks;
    S.ui.week=Math.max(0,Math.min(S.ui.week||0,P.WEEKS-1));
  }
  function load() {
    FCS={show:false,id:null};FCUNDO=null;
    var raw = null;
    try { raw = localStorage.getItem(LS); } catch (e) {}
    if (raw) { try { S = JSON.parse(raw); } catch (e) { S = null; } }
    if (!S || !S.cards || !S.topics) { S = null; fresh(false); }
    S.ui = S.ui || {}; S.logs = S.logs || []; S.name = S.name || 'Estudante';
    S.ui.week = S.ui.week == null ? curWeek() : S.ui.week;
    S.ui.view = S.ui.view || 'days'; S.ui.mat = S.ui.mat || 'LP'; S.ui.per = S.ui.per || 'week'; S.ui.off = S.ui.off || 0;
    S.ui.page = S.ui.page || 'home';
    calendarBounds();
    S.rev = S.rev || [];
    FC();
    if (S.ui.page === 'stats') { S.ui.page = 'ind'; (S.ui.tabs = S.ui.tabs || {}).ind = 'stats'; }
    if (S.ui.page === 'time') { S.ui.page = 'timer'; (S.ui.tabs = S.ui.tabs || {}).timer = 'reg'; }
    S.profile = S.profile || {}; applySubjects();
    /* preferências visuais: dados antigos (sem S.look) são traduzidos de S.skin/S.theme; nada é apagado */
    S.look = S.look && typeof S.look === 'object' ? DS.norm(S.look) : DS.fromLegacy(S);
    var rl = DS.apply(S.look); S.theme = rl.mode; S.skin = rl.shell;
    try { syncRev(); } catch (e) {}
  }
  function save() { try { localStorage.setItem(LS, JSON.stringify(S)); SAVEERR = false; } catch (e) { if (!SAVEERR) { SAVEERR = true; try { alert('Não foi possível salvar: o armazenamento do navegador está cheio. Exporte um backup e apague baralhos grandes.'); } catch (x) {} } } }

  /* ---------- cálculos ---------- */
  function realCards() { return S.cards.filter(function (c) { return !c.event; }); }
  function topicCards(t) { return S.cards.filter(function (c) { return c.topicId === t.id; }); }
  function topicDone(t) { var l = topicCards(t); return l.length > 0 && l.every(function (c) { return c.status === 'done'; }); }
  function sumMin(l) { return l.reduce(function (a, c) { return a + (c.min || 0); }, 0); }
  function logsIn(a, b) { return S.logs.filter(function (l) { return l.date >= a && l.date <= b; }); }
  function agg(l) {
    var m = 0, q = 0, e = 0;
    l.forEach(function (x) { m += x.min || 0; q += x.q || 0; e += x.err || 0; });
    return { min: m, q: q, err: e, pct: pctOf(q, e) };
  }
  function cardsOfDate(d) { return S.cards.filter(function (c) { return c.date === d; }).sort(function (a, b) { return (a.order - b.order) || (a.id < b.id ? -1 : 1); }); }

  /* ---------- topo ---------- */
  function updateTop() {
    var n = Math.ceil(dayDiff(S.exam, today()));
    var el = $('#faltam');
    el.innerHTML = n > 0 ? 'Faltam <b>' + n + '</b> <span class="d">' + (n === 1 ? 'dia' : 'dias') + '</span>' : (n === 0 ? '<b>É hoje!</b>' : 'Prova realizada');
    var inp = $('#examdate'); if (inp.value !== S.exam) inp.value = S.exam;
    applySkin();
    avatarUpdate(); setTop();
  }

  /* ---------- páginas ---------- */
  function cardHTML(c, showDate) {
    if (c.event) return '<div class="card ev"><div class="ct">🎯 ' + esc(c.title) + '</div><div class="cm" style="margin:0;opacity:.8">' + dmy(c.date) + '</div></div>';
    var so = STATUS.map(function (s) { return '<option value="' + s[0] + '"' + (c.status === s[0] ? ' selected' : '') + '>' + s[1] + '</option>'; }).join('');
    var mo = MODES.map(function (m) { return '<option' + (c.mode === m ? ' selected' : '') + '>' + m + '</option>'; }).join('');
    var dayOpts = '';
    if (COMPACT) {
      var wb = P.addDays(P.START, weekOf(c.date) * 7);
      for (var di = 0; di < 7; di++) { var dd = P.addDays(wb, di); dayOpts += '<option value="' + dd + '"' + (dd === c.date ? ' selected' : '') + '>' + DOWS[di] + ' ' + ddmm(dd) + '</option>'; }
    }
    return '<div class="card s-' + c.status + (c.status === 'done' ? ' done' : '') + '"' + (COMPACT ? '' : ' draggable="true"') + ' data-id="' + c.id + '">' +
      '<div class="acts"><button class="ib" title="Editar" data-a="editCard" data-id="' + c.id + '">' + ico('edit') + '</button><button class="ib" title="Excluir" data-a="delCard" data-id="' + c.id + '">' + ico('trash') + '</button></div>' +
      '<div class="tags">' + stag(c.subj)+'<span class="air-status">'+(c.status==='done'?'Concluído':c.status==='doing'?'Embarcando':c.date<today()?'Atrasado':'Previsto')+'</span>' + itag(c.imp) + '</div>' +
      '<div class="ct">' + esc(c.title) + '</div>' +
      '<div class="cm">' + (showDate ? DOWS[dowOf(c.date)] + ' ' + ddmm(c.date) + ' · ' : '') + esc(c.session || '') + (c.session ? ' · ' : '') + (c.min || 0) + ' min</div>' +
      '<div class="sel"><select data-c="status" data-id="' + c.id + '" title="Status">' + so + '</select><select data-c="mode" data-id="' + c.id + '" title="Como concluir">' + mo + '</select></div>' +
      (COMPACT ? '<div class="sel" style="margin-top:5px"><select data-c="day" data-id="' + c.id + '" title="Mover para o dia">' + dayOpts + '</select></div>' : '') + '</div>';
  }

  function pendingPlan(kind,date=today()){
    return S.cards.filter(c=>EstudosAdaptive.pendingKind(c,date)===kind);
  }
  function selectPlanDay(date){
    S.ui.page='plan'; S.ui.view='days';
    S.ui.week=weekOf(date); S.ui.day=dowOf(date);
  }
  function revealPlan(id){
    requestAnimationFrame(()=>{
      if(S.ui.page!=='plan')return;
      for(const btn of document.querySelectorAll('#page .tabs .on')){
        const tabs=btn.parentElement;
        tabs.scrollLeft=btn.offsetLeft-tabs.offsetLeft-(tabs.clientWidth-btn.offsetWidth)/2;
      }
      if(id==null)return;
      const target=Array.from(document.querySelectorAll('#page .card[data-id]')).find(el=>el.dataset.id===String(id));
      if(!target)return;
      target.tabIndex=-1;
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'center',inline:'nearest',behavior:calm()?'instant':'smooth'});
      target.classList.add('plan-located');
      setTimeout(()=>target.classList.remove('plan-located'),3200);
    });
  }
  function planButton(label,action,primary=false){
    return '<button type="button" class="btn sm'+(primary?'':' ghost')+'" data-plan-action="'+action+'">'+label+'</button>';
  }
  function planNotifications(kind,scroll=0){
    const date=today(),items=pendingPlan(kind,date),late=kind==='late';
    const row=card=>'<article data-plan-id="'+esc(card.id)+'">'+
      '<button class="plan-jump" data-plan-action="locate" title="Ver no planejamento"><span><small>'+esc(subjName(card.subj))+' · '+dmy(card.date)+'</small><b>'+esc(card.title)+'</b>'+
      '<small>'+esc([card.session,(card.min||60)+' min',IMPL[card.imp]].filter(Boolean).join(' · '))+'</small></span>'+oi('chevron-right')+'</button>'+
      '<div class="plan-options">'+planButton('Estudar agora','study',true)+planButton('Concluir','done')+planButton('Reagendar','move')+'</div></article>';
    let list='';
    if(late){
      const grouped=new Map();
      for(const c of items.sort(EstudosAdaptive.priority)){
        if(!grouped.has(c.subj))grouped.set(c.subj,[]);
        grouped.get(c.subj).push(c);
      }
      for(const [subj,cards] of grouped)list+='<h4>'+esc(subjName(subj))+' · '+cards.length+'</h4>'+cards.map(row).join('');
    }else list=items.sort((a,b)=>a.order-b.order).map(row).join('');
    openModal('<section class="plan-notes" data-kind="'+kind+'" data-date="'+date+'"><div class="plan-options"><h3>'+(late?'Tópicos atrasados':'Tópicos para hoje')+' · '+items.length+'</h3>'+
      '<button class="btn sm ghost" data-a="closeModal">Fechar</button></div>'+
      (late&&items.length?planButton('Redistribuir atrasados','preview',true):'')+
      '<div class="plan-list">'+(list||'<p class="muted">Nenhum tópico pendente nesta lista.</p>')+'</div></section>');
    $('.plan-list').scrollTop=scroll;
  }
  function planFocus(card){
    const timer=T();
    if(timer.active){
      if(timer.subj!==card.subj||timer.topic!==card.title){
        openModal('<h3>Sessão em andamento</h3><p>Encerre a sessão atual no Foco antes de começar outro tópico.</p><div class="mact"><button class="btn ghost" data-a="closeModal">Fechar</button>'+planButton('Retomar sessão','resume',true)+'</div>');
        return;
      }
      timer.open=true; closeModal();renderFocus();return;
    }
    closeModal();
    TABS().timer='cron';S.ui.page='timer';render();toTop();
    const field=$('#z-subjsel');
    if(!field){toast('Conclua a edição atual antes de iniciar o Foco.');return;}
    field.value=card.subj;
    if(field.value!==card.subj){toast('A disciplina não está disponível no Foco.');return;}
    $('#z-topic').value=card.title;
    $('#page [data-t=start]').click();
    if(timer.active&&!timer.open){timer.open=true;renderFocus();}
  }
  document.addEventListener('click',event=>{
    const b=event.target.closest('[data-plan-action]');
    if(!b)return;
    const action=b.dataset.planAction;
    if(action==='today'||action==='late'){planNotifications(action);return;}
    if(action==='resume'){closeModal();if(T().active){T().open=true;renderFocus();}return;}
    if(action==='preview'){previewSchedule();return;}
    const box=b.closest('[data-kind]'),kind=box?.dataset.kind;
    if(!kind)return;
    if(action==='back'){planNotifications(kind);return;}
    const id=b.closest('[data-plan-id]')?.dataset.planId;
    const card=pendingPlan(kind).find(c=>String(c.id)===id);
    if(!card){planNotifications(kind);return;}
    if(action==='locate'){
      closeModal();selectPlanDay(card.date);save();render();revealPlan(id);return;
    }
    if(action==='study'){planFocus(card);return;}
    if(action==='move'){
      openModal('<section data-kind="'+kind+'" data-plan-id="'+esc(id)+'"><h3>Reagendar tópico</h3><p>'+esc(subjName(card.subj))+' · '+esc(card.title)+'</p>'+
        '<label class="f" for="plan-date">Nova data</label><input class="inp" id="plan-date" type="date" required min="'+today()+'" value="'+(kind==='late'?today():P.addDays(today(),1))+'">'+
        '<div class="mact">'+planButton('Voltar','back')+planButton('Salvar data','save',true)+'</div></section>');
      return;
    }
    const previous={status:card.status,date:card.date,order:card.order};
    const position=$('.plan-list')?.scrollTop||0;
    if(action==='done')card.status='done';
    else if(action==='save'){
      const input=$('#plan-date');
      if(!input.reportValidity())return;
      if(input.value!==card.date){
        card.order=nextPlanOrder(input.value);card.date=input.value;
      }
    }else return;
    save();
    if(SAVEERR){Object.assign(card,previous);return;}
    render();planNotifications(kind,position);
  });
  function nextPlanOrder(date){
    return cardsOfDate(date).reduce((order,c)=>Math.max(order,(Number(c.order)||0)+1),0);
  }

  function pagePlan() {
    const lastWeek=S.cards.reduce((end,c)=>c.date?Math.max(end,weekOf(c.date)||0):end,Math.max(P.WEEKS-1,weekOf(today())));
    var w = S.ui.week, ws = P.addDays(P.START, w * 7), cw = curWeek();
    var wc = S.cards.filter(function (c) { return weekOf(c.date) === w; });
    var real = wc.filter(function (c) { return !c.event; }), done = real.filter(function (c) { return c.status === 'done'; }).length;
    var tabs = '';
    for (var i = Math.max(w-520,Math.min(0,w)); i <= Math.min(w+520,Math.max(w,lastWeek)); i++) {
      var a = P.addDays(P.START, i * 7);
      tabs += '<button class="' + (i === w ? 'on' : '') + '" data-a="week" data-w="' + i + '">' + (i === cw && weekOf(today()) >= 0 && weekOf(today()) < P.WEEKS ? '● ' : '') + 'Sem ' + (i + 1) + '<small>' + ddmm(a) + (i === P.WEEKS - 1 ? ' · Revisão' : '') + '</small></button>';
    }
    var body = '', cd = 0, kcol = S.ui.kcol || 'todo';
    if (COMPACT) {
      cd = S.ui.day == null ? (weekOf(today()) === w ? dowOf(today()) : 0) : S.ui.day;
      if (S.ui.view === 'days') {
        body += '<div class="tabs" data-keep="1">' + DOWS.map(function (n, i) {
          var dt = P.addDays(ws, i), r = S.cards.filter(function (c) { return c.date === dt && !c.event; }), dn = r.filter(function (c) { return c.status === 'done'; }).length;
          return '<button class="' + (i === cd ? 'on' : '') + '" data-a="day" data-d="' + i + '">' + n + '<small>' + ddmm(dt) + (r.length ? ' · ' + dn + '/' + r.length : '') + '</small></button>';
        }).join('') + '</div>';
      } else {
        body += '<div class="tabs" data-keep="1">' + STATUS.map(function (s) {
          var n = wc.filter(function (c) { return !c.event && c.status === s[0]; }).length;
          return '<button class="' + (kcol === s[0] ? 'on' : '') + '" data-a="kcol" data-k="' + s[0] + '">' + s[1] + '<small>' + n + '</small></button>';
        }).join('') + '</div>';
      }
    }
    if (S.ui.view === 'days') {
      body += '<div class="board days" data-keep="1">';
      for (var d = 0; d < 7; d++) {
        if (COMPACT && d !== cd) continue;
        var date = P.addDays(ws, d), cs = cardsOfDate(date), r = cs.filter(function (c) { return !c.event; });
        body += '<div class="col' + (date === today() ? ' today' : '') + '" data-date="' + date + '"><div class="colh"><div><b>' + DOW[d] + '</b><span>' + ddmm(date) + ' · ' + r.length + ' sessões · ' + fmt(sumMin(r)) + '</span></div>' +
          '<span>' + r.filter(function (c) { return c.status === 'done'; }).length + '/' + r.length + '</span></div>' +
          cs.map(function (c) { return cardHTML(c, false); }).join('') +
          '<button class="addbtn" data-a="addCard" data-date="' + date + '">+ Adicionar tópico</button></div>';
      }
      body += '</div>';
    } else {
      body += '<div class="board kb" data-keep="1">' + STATUS.filter(function (s) { return !COMPACT || s[0] === kcol; }).map(function (s) {
        var l = wc.filter(function (c) { return !c.event && c.status === s[0]; }).sort(function (a, b) { return (a.date < b.date ? -1 : a.date > b.date ? 1 : a.order - b.order); });
        return '<div class="col" data-status="' + s[0] + '"><div class="colh"><div><b>' + s[1] + '</b><span>' + l.length + ' tópicos</span></div></div>' +
          l.map(function (c) { return cardHTML(c, true); }).join('') + (l.length ? '' : '<div class="empty">Arraste cartões para cá</div>') + '</div>';
      }).join('') + '</div>';
    }
    return '<h1>Planejamento</h1><div class="row" style="margin-bottom:10px"><div class="seg"><button class="' + (S.ui.view === 'days' ? 'on' : '') + '" data-a="view" data-v="days">Dias da semana</button><button class="' + (S.ui.view === 'kb' ? 'on' : '') + '" data-a="view" data-v="kb">Kanban</button></div>' +
      '<button class="btn sm" data-a="addCard" data-date="' + (weekOf(today()) === w ? today() : ws) + '">+ Adicionar tópico</button><span class="spacer"></span>' +
      '<span class="muted">Semana ' + (w + 1) + ': ' + ddmm(ws) + ' a ' + ddmm(P.addDays(ws, 6)) + ' · meta: ' + real.length + ' sessões, ' + fmt(sumMin(real)) + ' · <b>' + done + '/' + real.length + '</b> finalizadas</span></div>' +
      '<div class="tabs" data-keep="1">' + tabs + '</div><div class="bar" style="margin-bottom:14px"><i style="width:' + (real.length ? Math.round(done / real.length * 100) : 0) + '%"></i></div>' + body;
  }

  function pageCycles() {
    var keys = P.SUBJECTS.map(function (s) { return s.k; });
    var W = P.WEEKS - 1, rows = keys.map(function (k) {
      var cs = realCards().filter(function (c) { return c.subj === k; }), per = [];
      for (var i = 0; i < P.WEEKS; i++) per.push(cs.filter(function (c) { return weekOf(c.date) === i; }));
      var tp = S.topics.filter(function (t) { return t.subj === k; });
      return { k: k, cs: cs, per: per, tp: tp, min: sumMin(cs) };
    });
    var totalMin = rows.reduce(function (a, r) { return a + r.min; }, 0) || 1;
    var rel = rows.filter(function (r) { return r.tp.length; }).map(function (r) {
      var a = r.tp.filter(function (t) { return t.imp === 'alta'; }).length, m = r.tp.filter(function (t) { return t.imp === 'media'; }).length, b = r.tp.filter(function (t) { return t.imp === 'baixa'; }).length;
      return '<div class="lrow" style="grid-template-columns:minmax(150px,1.5fr) 1fr 1fr 1.6fr 1fr"><div>' + stag(r.k) + '</div><div>' + r.tp.length + ' assuntos</div><div>' + a + ' alta · ' + m + ' média · ' + b + ' baixa</div>' +
        '<div><div class="bar"><i style="width:' + Math.round(r.min / totalMin * 100 * 2.2) + '%;background:' + sj(r.k).color + '"></i></div></div><div><b>' + fmt(r.min / W) + '</b> /sem</div></div>';
    }).join('');
    var heat = '<table class="hm"><tr><th></th>' + Array.apply(null, Array(P.WEEKS)).map(function (_, i) { return '<th>S' + (i + 1) + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r) {
        return '<tr><td>' + stag(r.k) + '</td>' + r.per.map(function (l) {
          var n = l.length; return '<td style="' + (n ? 'background:' + sj(r.k).color + ';color:#161616;opacity:' + (0.45 + Math.min(n, 3) * 0.18) : '') + '">' + (n || '') + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</table>';
    var wd = '<table class="hm"><tr><th></th>' + DOWS.map(function (d) { return '<th>' + d + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r) {
        return '<tr><td>' + stag(r.k) + '</td>' + DOWS.map(function (_, d) {
          var n = r.cs.filter(function (c) { return dowOf(c.date) === d; }).length;
          return '<td style="' + (n ? 'background:' + sj(r.k).color + ';color:#161616' : '') + '">' + (n || '') + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</table>';
    return '<h1>Ciclos de estudo</h1>' +
      '<div class="panel w" style="margin-bottom:14px"><h3 style="margin:0 0 8px">Modelo de dia (≈ 4h, sem horário fixo)</h3><div class="tiles" style="margin:0">' +
      '<div class="tile t-pink"><div class="l">Bloco 1 · ~80 min</div><div class="v" style="font-size:20px">Disciplina de maior incidência do dia</div><span class="s">Aula / teoria</span></div>' +
      '<div class="tile t-blue"><div class="l">Bloco 2 · ~80 min</div><div class="v" style="font-size:20px">Segunda disciplina do dia</div><span class="s">Aula, leitura ou questões</span></div>' +
      '<div class="tile t-yellow"><div class="l">Bloco 3 · ~80 min</div><div class="v" style="font-size:20px">Questões e revisão ativa</div><span class="s">Registre acertos e erros</span></div></div>' +
      '<p class="muted" style="margin:10px 0 0">Dias com 2 sessões têm blocos de ~120 min. Máximo de 3 disciplinas por dia; Língua Portuguesa e Informática nunca caem no mesmo dia. Assuntos de incidência alta têm 3 sessões (teoria, questões, revisão ativa), média 2 e baixa 1. Sábado inclui redação; domingo é simulado e revisão; a semana 17 é só revisão.</p></div>' +
      '<h2>Relevância e carga semanal por disciplina</h2>' + rel +
      '<h2>Matriz do ciclo: sessões por semana</h2><div class="panel w" style="overflow:auto">' + heat + '</div>' +
      '<h2>Distribuição por dia da semana (todo o plano)</h2><div class="panel w" style="overflow:auto">' + wd + '</div>';
  }

  function pageSubjects() {
    var ks = P.SUBJECTS.filter(function (s) { return s.k !== 'SIM'; }), k = S.ui.mat;
    if (!SUBJ[k] || k === 'SIM') k = S.ui.mat = 'LP';
    var tabs = ks.map(function (s) { return '<button class="' + (s.k === k ? 'on' : '') + '" data-a="mat" data-k="' + s.k + '"><span class="dot" style="background:' + s.color + '"></span>' + esc(s.short) + '</button>'; }).join('');
    var tp = S.topics.filter(function (t) { return t.subj === k; });
    var nd = tp.filter(topicDone).length;
    var rows = tp.map(function (t, i) {
      var cs = topicCards(t).slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      var dn = cs.filter(function (c) { return c.status === 'done'; }).length;
      var when = cs.map(function (c) { return (c.status === 'done' ? '<span class="ok">✓</span> ' : '') + 'Sem ' + (weekOf(c.date) + 1) + ' (' + ddmm(c.date) + ')'; }).join(' · ') || 'Sem sessões agendadas';
      return '<div class="trow"><div class="n">' + (i + 1) + '</div><div><div class="tt">' + esc(t.title) + '</div><small>' + when + '</small></div>' + itag(t.imp) +
        '<span class="' + (cs.length && dn === cs.length ? 'ok' : 'muted') + '">' + dn + '/' + cs.length + '</span>' +
        '<span><button class="ib" title="Editar assunto" data-a="editTopic" data-id="' + t.id + '">' + ico('edit') + '</button> <button class="ib" title="Excluir assunto" data-a="delTopic" data-id="' + t.id + '">' + ico('trash') + '</button></span></div>';
    }).join('') || '<div class="empty">Nenhum assunto.</div>';
    var tm = agg(S.logs.filter(function (l) { return l.subj === k; }));
    return '<h1>Matérias</h1><div class="tabs" data-keep="1">' + tabs + '</div>' +
      '<div class="row" style="margin-bottom:12px"><h2 style="margin:0">' + esc(SUBJ[k].name) + '</h2><span class="spacer"></span><span class="muted">' + nd + ' de ' + tp.length + ' assuntos concluídos · ' + fmt(tm.min) + ' estudadas</span>' +
      '<button class="btn sm ghost" data-sj="edit" data-k="' + k + '">Editar matéria</button><button class="btn sm ghost" data-sj="new">+ Matéria</button><button class="btn sm" data-a="addCard" data-subj="' + k + '" data-date="' + (weekOf(today()) >= 0 && weekOf(today()) < P.WEEKS ? today() : P.START) + '">+ Adicionar assunto</button></div>' + rows;
  }

  function range() {
    var t = today(), per = S.ui.per, off = S.ui.off;
    if (per === 'week') {
      var wd = dowOf(t); var mon = P.addDays(t, -wd + off * 7);
      return { a: mon, b: P.addDays(mon, 6), label: ddmm(mon) + ' a ' + ddmm(P.addDays(mon, 6)) };
    }
    if (per === 'month') {
      var y = +t.slice(0, 4), m = +t.slice(5, 7) - 1 + off; y += Math.floor(m / 12); m = ((m % 12) + 12) % 12;
      var a = y + '-' + pad(m + 1) + '-01', last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
      return { a: a, b: y + '-' + pad(m + 1) + '-' + pad(last), label: MONTHS[m] + ' de ' + y };
    }
    return { a: '0000-01-01', b: '9999-12-31', label: 'Todo o período' };
  }

  function pageStats() {
    var all = realCards(), done = all.filter(function (c) { return c.status === 'done'; }).length, tot = agg(S.logs);
    var tps = S.topics.filter(function (t) { return topicCards(t).length; }), tdone = tps.filter(topicDone).length;
    // progresso semanal
    var wk = '';
    for (var i = 0; i < P.WEEKS; i++) {
      var l = all.filter(function (c) { return weekOf(c.date) === i; }), d = l.filter(function (c) { return c.status === 'done'; }).length, p = l.length ? Math.round(d / l.length * 100) : 0;
      wk += '<div class="' + (i === curWeek() ? 'now' : '') + '" title="Semana ' + (i + 1) + ': ' + d + '/' + l.length + '"><span>' + p + '%</span><span class="bg"><i style="height:' + Math.max(p, 2) + '%"></i></span>S' + (i + 1) + '</div>';
    }
    // colunas por matéria
    var lanes = P.SUBJECTS.filter(function (s) { return s.k !== 'SIM'; }).map(function (s) {
      var cs = all.filter(function (c) { return c.subj === s.k; }), dn = cs.filter(function (c) { return c.status === 'done'; }).length, p = cs.length ? Math.round(dn / cs.length * 100) : 0;
      var inc = ['alta', 'media', 'baixa'].map(function (i) {
        var l = cs.filter(function (c) { return c.imp === i; }), d = l.filter(function (c) { return c.status === 'done'; }).length, pp = l.length ? Math.round(d / l.length * 100) : 0;
        return '<div class="lcard"><div class="t"><span>' + itag(i) + '</span><span>' + d + '/' + l.length + '</span></div><div class="bar"><i style="width:' + pp + '%"></i></div></div>';
      }).join('');
      var st = STATUS.map(function (x) { return x[1] + ' ' + cs.filter(function (c) { return c.status === x[0]; }).length; }).join(' · ');
      var tm = agg(S.logs.filter(function (l) { return l.subj === s.k; }));
      return '<div class="lane"><h3><span class="tag" style="background:' + s.color + ';font-size:12px">' + esc(s.short) + '</span><span>' + p + '%</span></h3>' +
        '<div class="lcard"><div class="t"><span>Progresso total</span><span>' + dn + '/' + cs.length + '</span></div><div class="bar"><i style="width:' + p + '%;background:' + s.color + '"></i></div><div class="muted" style="margin-top:6px;font-size:11px">' + st + '</div></div>' + inc +
        '<div class="lcard"><div class="t"><span>Tempo estudado</span><span>' + fmt(tm.min) + '</span></div><div class="t" style="margin:0"><span>Acertos</span><span>' + pctHtml(tm.pct) + '</span></div></div></div>';
    }).join('');
    // quadro de incidência
    var board = ['alta', 'media', 'baixa'].map(function (i) {
      var l = tps.filter(function (t) { return t.imp === i; }), d = l.filter(topicDone).length;
      return '<div class="lane"><h3>' + itag(i) + '<span>' + d + '/' + l.length + ' concluídos</span></h3><div class="bar" style="margin-bottom:8px"><i style="width:' + (l.length ? Math.round(d / l.length * 100) : 0) + '%"></i></div><div class="chips">' +
        l.map(function (t) {
          var cs = topicCards(t), dn = cs.filter(function (c) { return c.status === 'done'; }).length;
          return '<div class="chip"><span class="sd" style="background:' + sj(t.subj).color + '"></span><span>' + esc(t.title) + '</span><span class="st">' + (dn === cs.length ? '✓' : dn + '/' + cs.length) + '</span></div>';
        }).join('') + '</div></div>';
    }).join('');
    // relatório de tempo
    var rg = range(), ls = logsIn(rg.a, rg.b), ag = agg(ls), by = {};
    ls.forEach(function (x) { (by[x.subj] = by[x.subj] || []).push(x); });
    var segs = [], acc = 0, rowsT = '';
    Object.keys(by).sort(function (a, b) { return agg(by[b]).min - agg(by[a]).min; }).forEach(function (k) {
      var g = agg(by[k]), frac = ag.min ? g.min / ag.min * 100 : 0;
      segs.push(sj(k).color + ' ' + acc + '% ' + (acc + frac) + '%'); acc += frac;
      rowsT += '<div class="lrow"><div>' + stag(k) + '</div><div>' + fmt(g.min) + '</div><div>' + g.q + ' questões</div><div>' + pctHtml(g.pct) + '</div></div>';
    });
    var per = ['week', 'Semana', 'month', 'Mês', 'all', 'Total'];
    return '<h1>Estatísticas</h1><div class="tiles">' +
      '<div class="tile t-pink"><div class="l">Tópicos finalizados</div><div class="v">' + done + ' de ' + all.length + '</div><span class="s">' + (all.length ? Math.round(done / all.length * 100) : 0) + '%</span></div>' +
      '<div class="tile t-blue"><div class="l">Tempo estudado</div><div class="v">' + fmt(tot.min) + '</div><span class="s">' + S.logs.length + ' registros</span></div>' +
      '<div class="tile t-yellow"><div class="l">Acertos em questões</div><div class="v">' + (tot.pct == null ? '—' : tot.pct + '%') + '</div><span class="s">' + tot.q + ' questões</span></div>' +
      '<div class="tile t-mint"><div class="l">Assuntos do edital concluídos</div><div class="v">' + tdone + ' de ' + tps.length + '</div><span class="s">' + (tps.length ? Math.round(tdone / tps.length * 100) : 0) + '%</span></div></div>' +
      '<h2>Progresso semanal</h2><div class="panel w"><div class="wk">' + wk + '</div></div>' +
      '<h2>Progresso por matéria e incidência</h2><div class="lanes" data-keep="1">' + lanes + '</div>' +
      '<h2>Quadro de incidência dos assuntos</h2><div class="lanes" data-keep="1">' + board + '</div>' +
      '<h2>Relatório de tempo estudado</h2><div class="row"><select class="inp pill" style="width:auto" data-c="per">' + [0, 2, 4].map(function (i) { return '<option value="' + per[i] + '"' + (S.ui.per === per[i] ? ' selected' : '') + '>' + per[i + 1] + '</option>'; }).join('') + '</select>' +
      (S.ui.per !== 'all' ? '<button class="ib" data-a="off" data-d="-1">‹</button><b>' + esc(rg.label) + '</b><button class="ib" data-a="off" data-d="1">›</button>' : '<b>' + rg.label + '</b>') + '</div>' +
      '<p>Total no período: <b>' + fmt(ag.min) + '</b>. ' + ag.q + ' questões, acertos ' + pctHtml(ag.pct) + '</p>' +
      '<div class="donutwrap"><div class="donut" style="background:' + (segs.length ? 'conic-gradient(' + segs.join(',') + ')' : 'var(--panel)') + '"><div>' + fmt(ag.min) + '</div></div><div class="legend">' + (rowsT || '<div class="empty">Sem registros no período.</div>') + '</div></div>';
  }

  function topicOptions(k) {
    var l = S.topics.filter(function (t) { return t.subj === k; }).map(function (t) { return t.title; });
    if (!l.length && XT[k]) l = XT[k].map(function (e) { return e.t; });
    return l.map(function (t) { return '<option value="' + esc(t) + '"></option>'; }).join('');
  }
  function pageTime() {
    var t = today(), el = S.ui.editLog && S.logs.filter(function (l) { return l.id === S.ui.editLog; })[0];
    var v = el || { date: t, subj: 'LP', topic: '', min: 0, q: '', err: '' };
    var so = ALLS.map(function (s) { return '<option value="' + s.k + '"' + (v.subj === s.k ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('');
    var rg = range(); // reaproveita o mesmo seletor
    var wd = dowOf(t), mon = P.addDays(t, -wd);
    var hoje = agg(logsIn(t, t)), sem = agg(logsIn(mon, P.addDays(mon, 6))), tot = agg(S.logs);
    var byDay = {};
    S.logs.forEach(function (l) { (byDay[l.date] = byDay[l.date] || []).push(l); });
    var rows = S.logs.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : (a.id < b.id ? 1 : -1); }).map(function (l) {
      return '<tr><td>' + dmy(l.date) + '</td><td>' + stag(l.subj) + '</td><td>' + (l.auto ? '⏱ ' : '') + esc(l.topic || '—') + '</td><td><b>' + fmt(l.min) + '</b></td><td>' + (l.q || 0) + '</td><td>' + (l.err || 0) + '</td><td>' + pctHtml(pctOf(l.q, l.err)) + '</td>' +
        '<td><button class="ib" data-a="editLog" data-id="' + l.id + '">' + ico('edit') + '</button> <button class="ib" data-a="delLog" data-id="' + l.id + '">' + ico('trash') + '</button></td></tr>';
    }).join('');
    var dsum = (byDay[v.date] || []).length ? '<p class="muted" style="margin:10px 0 0">Registrado em ' + dmy(v.date) + ': ' + Object.keys((byDay[v.date] || []).reduce(function (m, l) { m[l.subj] = (m[l.subj] || 0) + l.min; return m; }, {})).map(function (k) { return sj(k).short + ' ' + fmt(byDay[v.date].filter(function (l) { return l.subj === k; }).reduce(function (a, l) { return a + l.min; }, 0)); }).join(' · ') + '</p>' : '';
    return '<h1>Tempo de estudos</h1><div class="tiles" style="margin-top:0"><div class="tile t-blue"><div class="l">Hoje</div><div class="v">' + fmt(hoje.min) + '</div></div><div class="tile t-pink"><div class="l">Esta semana</div><div class="v">' + fmt(sem.min) + '</div></div>' +
      '<div class="tile t-mint"><div class="l">Total</div><div class="v">' + fmt(tot.min) + '</div></div><div class="tile t-yellow"><div class="l">Acertos geral</div><div class="v">' + (tot.pct == null ? '—' : tot.pct + '%') + '</div><span class="s">' + tot.q + ' questões</span></div></div>' +
      '<div class="panel w"><h3 style="margin:0 0 12px">' + (el ? 'Editar registro' : 'Novo registro') + '</h3><div class="fgrid">' +
      '<div><label class="f">Data</label><input class="inp" type="date" id="l-date" value="' + v.date + '"></div>' +
      '<div style="grid-column:span 2"><label class="f">Disciplina</label><select class="inp" id="l-subj" data-c="lsubj">' + so + '</select></div>' +
      '<div style="grid-column:span 2"><label class="f">Conteúdo (opcional)</label><input class="inp" id="l-topic" list="tl" value="' + esc(v.topic) + '" placeholder="Ex.: Pontuação"><datalist id="tl">' + topicOptions(v.subj) + '</datalist></div>' +
      '<div><label class="f">Tempo (00:00h)</label><input class="inp" id="l-time" data-m="time" inputmode="numeric" placeholder="00:00h" value="' + (el ? fmt(el.min) : '') + '"></div>' +
      '<div><label class="f">Questões</label><input class="inp" id="l-q" data-m="pct" type="number" min="0" value="' + (v.q === '' ? '' : v.q) + '"></div>' +
      '<div><label class="f">Erros</label><input class="inp" id="l-e" data-m="pct" type="number" min="0" value="' + (v.err === '' ? '' : v.err) + '"></div>' +
      '<div><label class="f">Acertos</label><div id="l-pct" style="padding:4px 0">' + pctHtml(el ? pctOf(el.q, el.err) : null, true) + '</div></div></div>' +
      '<div class="row" style="margin-top:12px"><button class="btn" data-a="saveLog">' + (el ? 'Salvar alterações' : 'Adicionar registro') + '</button>' + (el ? '<button class="btn ghost" data-a="cancelLog">Cancelar</button>' : '') + '<span class="err" id="l-err"></span></div>' + dsum +
      '<p class="muted" style="margin:10px 0 0;font-size:12px">Acertos: abaixo de 70% em <span class="pct r">vermelho</span>, de 70% a 80% em <span class="pct y">amarelo</span>, de 81% a 100% em <span class="pct g">verde</span>.</p></div>' +
      '<h2>Registros</h2>' + (rows ? '<div style="overflow:auto"><table><tr><th>Data</th><th>Disciplina</th><th>Conteúdo</th><th>Tempo</th><th>Questões</th><th>Erros</th><th>Acertos</th><th></th></tr>' + rows + '</table></div>' : '<div class="empty">Nenhum registro ainda.</div>');
  }

  /* ---------- "Por dia": estudo offline e correção do tempo de cada dia ---------- */
  function parseDur(v) {
    var s = String(v == null ? '' : v).toLowerCase().replace(/\s+/g, '').replace(',', '.'), m;
    if (!s) return null;
    if ((m = s.match(/^(\d+):(\d{1,2})h?$/))) return +m[2] > 59 ? null : +m[1] * 60 + +m[2];
    if ((m = s.match(/^(\d+)h(\d{1,2})(?:min|m)?$/))) return +m[2] > 59 ? null : +m[1] * 60 + +m[2];
    if ((m = s.match(/^(\d+(?:\.\d+)?)h(?:oras?)?$/))) return Math.round(parseFloat(m[1]) * 60);
    if ((m = s.match(/^(\d+)(?:min|m|minutos?)$/))) return +m[1];
    if (/^\d+$/.test(s)) return +s;
    return null;
  }
  function dayMin(date, skipId) { return S.logs.reduce(function (a, l) { return a + (l.date === date && l.id !== skipId ? (l.min || 0) : 0); }, 0); }
  function pageDia() {
    var U = S.ui, t = today(), n = U.dlN || 10, d0 = U.dlDate || t, m = T(), msg = U.dlMsg || ''; U.dlMsg = '';
    var mon = P.addDays(t, -dowOf(t)), hoje = agg(logsIn(t, t)), sem = agg(logsIn(mon, P.addDays(mon, 6))), w7 = agg(logsIn(P.addDays(t, -6), t));
    var sbj = U.dlSubj && sj(U.dlSubj) ? U.dlSubj : 'LP';
    var so = ALLS.map(function (s) { return '<option value="' + s.k + '"' + (sbj === s.k ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('');
    var by = {}; S.logs.forEach(function (l) { (by[l.date] = by[l.date] || []).push(l); });
    var days = []; for (var i = 0; i < n; i++) days.push(P.addDays(t, -i));
    var tot = function (d) { return (by[d] || []).reduce(function (a, l) { return a + (l.min || 0); }, 0); };
    var mx = Math.max.apply(0, days.map(tot).concat([60]));
    var cards = days.map(function (d) {
      var items = (by[d] || []).slice().sort(function (a, b) { return a.id < b.id ? -1 : 1; }).map(function (l) {
        return '<div class="dlrow"><div>' + stag(l.subj) + (l.topic ? ' <span class="muted" style="font-size:12px">' + esc(l.topic) + '</span>' : '') + (l.auto ? ' <span title="Registrado pelo cronômetro">⏱</span>' : '') + '</div>' +
          '<input class="inp dlt" data-dl="time" data-id="' + l.id + '" value="' + fmt(l.min) + '" aria-label="Tempo estudado" autocomplete="off">' +
          '<button class="ib" data-a="editLog" data-id="' + l.id + '" title="Editar disciplina, conteúdo e questões">' + ico('edit') + '</button><button class="ib" data-a="delLog" data-id="' + l.id + '" title="Excluir">' + ico('trash') + '</button></div>';
      }).join('');
      var mins = tot(d);
      return '<div class="panel w dlday' + (d === t ? ' today' : '') + '"><div class="row" style="justify-content:space-between"><b class="disp">' + DOWS[dowOf(d)] + ', ' + dmy(d).slice(0, 5) + (d === t ? ' · hoje' : '') + '</b><b>' + fmt(mins) + '</b></div>' +
        '<div class="bar" style="margin:6px 0 8px"><i style="width:' + Math.round(mins / mx * 100) + '%"></i></div>' + (items || '<div class="muted" style="font-size:12px;margin-bottom:6px">Sem registro neste dia.</div>') +
        (d === t && m.running ? '<div class="muted" style="font-size:12px;margin-bottom:6px">O cronômetro está rodando: a sessão atual entra aqui quando você pausar ou encerrar.</div>' : '') +
        '<div class="row" style="margin-top:4px"><button class="btn sm ghost" data-dl="addday" data-d="' + d + '">+ Adicionar tempo</button></div></div>';
    }).join('');
    return '<h1>Por dia</h1><div class="tiles" style="margin-top:0"><div class="tile t-blue"><div class="l">Hoje</div><div class="v">' + fmt(hoje.min) + '</div></div><div class="tile t-pink"><div class="l">Esta semana</div><div class="v">' + fmt(sem.min) + '</div></div>' +
      '<div class="tile t-mint"><div class="l">Média (7 dias)</div><div class="v">' + fmt(w7.min / 7) + '</div><span class="s">por dia</span></div></div>' +
      '<div class="panel w" id="dl-form"><h3 style="margin:0 0 6px">Registrar estudo offline</h3><p class="muted" style="font-size:12.5px;margin:0 0 12px">Estudou sem o cronômetro ou esqueceu de ligar? Lance aqui o tempo de qualquer dia.</p><div class="fgrid">' +
      '<div><label class="f">Data</label><input class="inp" type="date" id="dl-date" max="' + t + '" value="' + d0 + '"><div class="row" style="gap:6px;margin-top:6px"><button class="btn sm ghost" data-dl="setday" data-d="' + t + '">Hoje</button><button class="btn sm ghost" data-dl="setday" data-d="' + P.addDays(t, -1) + '">Ontem</button></div></div>' +
      '<div style="grid-column:span 2"><label class="f">Disciplina</label><select class="inp" id="dl-subj" data-c="lsubj">' + so + '</select></div>' +
      '<div><label class="f">Tempo estudado</label><input class="inp" id="dl-time" placeholder="2h30, 1:15 ou 45min" autocomplete="off"><div class="muted" id="dl-prev" style="font-size:11.5px;margin-top:4px;min-height:14px"></div></div>' +
      '<div style="grid-column:span 2"><label class="f">Conteúdo (opcional)</label><input class="inp" id="dl-topic" list="tl" placeholder="Ex.: Pontuação"><datalist id="tl">' + topicOptions(sbj) + '</datalist></div></div>' +
      '<div class="row" style="margin-top:12px"><button class="btn" data-dl="add">Adicionar</button><span class="err" id="dl-err" style="margin:0">' + (msg ? '' : '') + '</span>' + (msg ? '<span class="ok" style="font-size:13px">' + esc(msg) + '</span>' : '') + '</div></div>' +
      '<h2>Dias</h2><p class="muted" style="font-size:12px;margin:-4px 0 10px">Toque no tempo de um registro para corrigir (ex.: se o cronômetro ficou ligado). Formatos aceitos: 2h30, 1:15, 1,5h, 45min. Um número sozinho vale como minutos.</p>' + cards +
      '<div class="row" style="justify-content:center"><button class="btn ghost" data-dl="more">Mostrar mais 10 dias</button></div>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-dl]'); if (!b || b.tagName === 'INPUT') return;
    var a = b.dataset.dl, U = S.ui;
    if (a === 'setday') { var di = $('#dl-date'); if (di) di.value = b.dataset.d; return; }
    if (a === 'addday') { U.dlDate = b.dataset.d; render(); var f = $('#dl-form'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(function () { var ti = $('#dl-time'); if (ti) ti.focus(); }, 250); return; }
    if (a === 'more') { U.dlN = (U.dlN || 10) + 10; save(); render(); return; }
    if (a === 'add') {
      var err = $('#dl-err'), date = $('#dl-date').value, min = parseDur($('#dl-time').value), t0 = today();
      if (!date) { err.textContent = 'Escolha a data.'; return; }
      if (date > t0) { err.textContent = 'Não dá para registrar estudo em data futura.'; return; }
      if (min == null || min <= 0) { err.textContent = 'Informe o tempo, por exemplo 2h30, 1:15 ou 45min.'; return; }
      if (min > 1440 || dayMin(date) + min > 1440) { err.textContent = 'Esse dia passaria de 24 horas.'; return; }
      var sb = $('#dl-subj').value;
      S.logs.push({ id: uid('l'), date: date, subj: sb, topic: $('#dl-topic').value.trim(), min: min, q: 0, err: 0 });
      U.dlSubj = sb; U.dlDate = date; U.dlMsg = 'Adicionado ' + fmt(min) + ' em ' + dmy(date).slice(0, 5) + '.';
      save(); render();
    }
  });
  document.addEventListener('change', function (e) {
    var t = e.target; if (!t.dataset || t.dataset.dl !== 'time') return;
    var l = S.logs.filter(function (x) { return x.id === t.dataset.id; })[0]; if (!l) return;
    var min = parseDur(t.value), bad = function (h, p) { openModal('<h3>' + h + '</h3><p>' + p + '</p><div class="mact"><button class="btn" data-a="closeModal">Ok</button></div>'); render(); };
    if (min == null || min <= 0) { bad('Tempo inválido', 'Use um formato como 2h30, 1:15 ou 45min. Para apagar o registro, use a lixeira.'); return; }
    if (min > 1440 || dayMin(l.date, l.id) + min > 1440) { bad('Passou de 24 horas', 'A soma dos registros desse dia não pode passar de 24 horas.'); return; }
    l.min = min; save(); render();
  });
  document.addEventListener('input', function (e) {
    var t = e.target; if (t.id !== 'dl-time') return;
    var m = parseDur(t.value), pv = $('#dl-prev'); if (pv) pv.textContent = !t.value.trim() ? '' : (m == null ? 'Formato não reconhecido' : '= ' + fmt(m));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.id === 'dl-time') { var bt = document.querySelector('[data-dl="add"]'); if (bt) bt.click(); }
  });

  /* ---------- render ---------- */
  var FN = { home: null, plan: pagePlan, cycles: pageCycles, subjects: pageSubjects, stats: pageStats, time: pageTime, timer: pageFocus, qs: pageQs, sim: pageSim, red: pageRed, ind: pagePerf, mat: pageMat, cards: pageCards, plus: pagePlus };
  const routes={home:'inicio',plan:'plano',cycles:'ciclos',subjects:'materias',ind:'analise',timer:'foco',qs:'questoes',sim:'simulados',red:'redacao',cards:'cards',mat:'materiais',plus:'metas'};
  function routePage(){return Object.keys(routes).find(k=>'#/'+routes[k]===location.hash);}
  function routeChanged(){
    const target=routePage()||'home';
    if(S.ui.page!==target){ S.ui.page=target; closeModal(); save(); render(); toTop(); }
    else if(!routePage()) history.replaceState(null,'','#/inicio');
  }
  window.addEventListener('hashchange',routeChanged);
  function render() {
    if(!Object.hasOwn(routes,S.ui.page)) S.ui.page='home';
    const url='#/'+routes[S.ui.page];
    if(location.hash!==url) history.pushState(null,'',url);
    document.title=PAGES.find(p=>p[0]===S.ui.page)[1]+' · ASTRA';
    document.documentElement.classList.toggle('fc-immersive',S.ui.page==='cards'&&fcUI().view==='study');
    var keep = [].map.call(document.querySelectorAll('#page [data-keep]'), function (e) { return e.scrollLeft; });
    var short = { home: 'Início', plan: 'Plano', cycles: 'Ciclos', subjects: 'Matérias', stats: 'Números', time: 'Tempo', timer: 'Foco', qs: 'Questões', cards: 'Cards', ind: 'Análise', mat: 'Materiais', sim: 'Simulados', red: 'Redação', plus: 'Metas' };
    $('#nav').innerHTML = PAGES.map(function (p) { return '<a href="#/' + routes[p[0]] + '" ' + (S.ui.page===p[0]?'aria-current="page" ':'') + 'class="' + (S.ui.page === p[0] ? 'on' : '') + '" data-a="nav" data-p="' + p[0] + '">' + ico(p[2]) + (COMPACT ? short[p[0]] : p[1]) + '</a>'; }).join('');
    var hs = document.querySelector('#page .hmscroll'), hsl = hs ? hs.scrollLeft : null;
    if(document.documentElement.dataset.screen!==S.ui.page)document.documentElement.dataset.screen=S.ui.page;
    document.documentElement.classList.toggle('hn-home',S.ui.page==='home');
    if (S.ui.page === 'home') {
      plusSync();
      FN.home();
    } else {
      $('#page').innerHTML = FN[S.ui.page]();
    }
    fcMediaObserver?.disconnect();
    if(S.ui.page==='cards'&&fcUI().view==='study')fcArrange();
    updateBadge(); fcPost(hsl); animPage();
    [].forEach.call(document.querySelectorAll('#page [data-keep]'), function (e, i) { if (keep[i]) e.scrollLeft = keep[i]; });
    updateTop(); if (window.__tui) window.__tui(); if (window.__lazy) window.__lazy();
  }

  /* ---------- modais ---------- */
  function openModal(html) { clearTimeout(MCT); var m = $('#modal'); m.classList.toggle('swap', m.classList.contains('open') && !m.classList.contains('closing')); m.classList.remove('closing'); m.innerHTML = '<div class="mbox">' + html + '</div>'; m.classList.add('open'); }
  function closeModal() { var m = $('#modal'); if (!m.classList.contains('open')) return; m.classList.add('closing'); clearTimeout(MCT); MCT = setTimeout(function () { m.classList.remove('open', 'closing', 'swap'); m.innerHTML = ''; }, 210); }
  function opts(list, sel) { return list.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === sel ? ' selected' : '') + '>' + x[1] + '</option>'; }).join(''); }

  function cardForm(id, pre) {
    var c = id ? S.cards.filter(function (x) { return x.id === id; })[0] : null;
    var v = c || { title: '', subj: (pre && pre.subj) || 'LP', imp: 'media', date: (pre && pre.date) || today(), status: 'todo', mode: 'Aula', min: 80, session: '' };
    openModal('<h3>' + (c ? 'Editar tópico' : 'Adicionar tópico') + '</h3><div class="mgrid">' +
      '<div class="full"><label class="f">Tópico</label><input class="inp" id="f-title" value="' + esc(v.title) + '" placeholder="Ex.: Crase: casos facultativos"></div>' +
      '<div><label class="f">Matéria</label><select class="inp" id="f-subj">' + opts(P.SUBJECTS.map(function (s) { return [s.k, esc(s.name)]; }), v.subj) + '</select></div>' +
      '<div><label class="f">Incidência</label><select class="inp" id="f-imp">' + opts([['alta', 'Alta'], ['media', 'Média'], ['baixa', 'Baixa']], v.imp) + '</select></div>' +
      '<div><label class="f">Dia</label><input class="inp" type="date" id="f-date" value="' + v.date + '"></div>' +
      '<div><label class="f">Duração (min)</label><input class="inp" type="number" min="0" max="600" id="f-min" value="' + (v.min || 0) + '"></div>' +
      '<div><label class="f">Status</label><select class="inp" id="f-status">' + opts(STATUS, v.status) + '</select></div>' +
      '<div><label class="f">Como concluir</label><select class="inp" id="f-mode">' + opts(MODES.map(function (m) { return [m, m]; }), v.mode) + '</select></div>' +
      '</div><div class="err" id="f-err"></div><div class="mact"><button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn" data-a="saveCard" data-id="' + (c ? c.id : '') + '">' + (c ? 'Salvar' : 'Adicionar') + '</button></div>');
    setTimeout(function () { var i = $('#f-title'); if (i) i.focus(); }, 30);
  }
  function confirmBox(title, text, action, id) {
    openModal('<h3>' + esc(title) + '</h3><p>' + text + '</p><div class="mact"><button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn danger" data-a="' + action + '" data-id="' + esc(id || '') + '">Excluir</button></div>');
  }
  function topicForm(id) {
    var t = S.topics.filter(function (x) { return x.id === id; })[0];
    openModal('<h3>Editar assunto</h3><div class="mgrid"><div class="full"><label class="f">Assunto</label><input class="inp" id="t-title" value="' + esc(t.title) + '"></div>' +
      '<div class="full"><label class="f">Incidência</label><select class="inp" id="t-imp">' + opts([['alta', 'Alta'], ['media', 'Média'], ['baixa', 'Baixa']], t.imp) + '</select></div></div>' +
      '<p class="muted" style="font-size:12px">As alterações valem para todas as sessões deste assunto.</p><div class="err" id="f-err"></div>' +
      '<div class="mact"><button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn" data-a="saveTopic" data-id="' + t.id + '">Salvar</button></div>');
  }

  /* ---------- ações ---------- */
  function ensureTopic(subj, title, imp) {
    if (subj === 'SIM') return null;
    var low = title.trim().toLowerCase();
    var t = S.topics.filter(function (x) { return x.subj === subj && x.title.trim().toLowerCase() === low; })[0];
    if (!t) { t = { id: uid('t'), subj: subj, title: title.trim(), imp: imp }; S.topics.push(t); }
    return t.id;
  }
  function saveCard(id) {
    var title = $('#f-title').value.trim(), subj = $('#f-subj').value, imp = $('#f-imp').value, date = $('#f-date').value, min = parseInt($('#f-min').value, 10) || 0, status = $('#f-status').value, mode = $('#f-mode').value, err = $('#f-err');
    if (!title) { err.textContent = 'Informe o nome do tópico.'; return; }
    if (!date) { err.textContent = 'Escolha o dia.'; return; }
    var w = weekOf(date);
    if (w < 0 || w >= P.WEEKS) { err.textContent = 'Escolha um dia entre '+dmy(P.START)+' e '+dmy(P.addDays(P.START,P.WEEKS*7-1))+'.'; return; }
    if (id) {
      var c = S.cards.filter(function (x) { return x.id === id; })[0];
      var t0 = c.topicId; c.title = title; c.imp = imp; c.min = min; c.status = status; c.mode = mode;
      if (c.subj !== subj) { c.subj = subj; c.topicId = null; }
      if (c.date !== date) { c.date = date; c.order = 99; }
      void t0;
    } else {
      var same = cardsOfDate(date), ord = same.length ? same[same.length - 1].order + 1 : 0;
      S.cards.push({ id: uid('c'), topicId: ensureTopic(subj, title, imp), subj: subj, title: title, imp: imp, date: date, order: ord, status: status, mode: mode, session: 'Adicionado por mim', min: min });
      S.ui.week = w;
    }
    closeModal(); save(); render();
  }
  function parseTime(v) {
    var d = String(v || '').replace(/\D/g, '');
    if (!d) return null;
    while (d.length < 3) d = '0' + d;
    var h = parseInt(d.slice(0, -2), 10), m = parseInt(d.slice(-2), 10);
    if (m > 59) return null;
    return h * 60 + m;
  }
  function saveLog() {
    var err = $('#l-err'), min = parseTime($('#l-time').value), q = parseInt($('#l-q').value, 10) || 0, e = parseInt($('#l-e').value, 10) || 0, date = $('#l-date').value;
    if (!date) { err.textContent = 'Escolha a data.'; return; }
    if (min == null || min <= 0) { err.textContent = 'Informe o tempo no formato 00:00h (minutos de 00 a 59).'; return; }
    if (e > q) { err.textContent = 'Erros não podem ser maiores que o total de questões.'; return; }
    var rec = { date: date, subj: $('#l-subj').value, topic: $('#l-topic').value.trim(), min: min, q: q, err: e };
    if (S.ui.editLog) { var l = S.logs.filter(function (x) { return x.id === S.ui.editLog; })[0]; if (l) Object.assign(l, rec); S.ui.editLog = null; }
    else { rec.id = uid('l'); S.logs.push(rec); }
    save(); render();
  }
  function liveLog() {
    var q = parseInt($('#l-q').value, 10) || 0, e = parseInt($('#l-e').value, 10) || 0, el = $('#l-pct');
    if (el) el.innerHTML = pctHtml(e > q ? null : pctOf(q, e), true);
  }
  function exportData() {
    var blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'estudos-backup-' + today() + '.json'; document.body.appendChild(a); a.click(); a.remove(); PL().bk.last = Date.now(); save();
  }

  document.addEventListener('click', function (e) {
    if (e.target.id === 'modal') { closeModal(); return; }
    var t = e.target.closest('[data-a]'); if (!t) return;
    var a = t.dataset.a, id = t.dataset.id;
    if (a === 'nav') {
      if(t.hasAttribute('href') && (e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)) return;
      e.preventDefault();
      if(t.dataset.p==='plan')selectPlanDay(today());
      else S.ui.page = t.dataset.p;
      save(); render(); toTop();
      if(S.ui.page==='plan')revealPlan();
      if(e.detail===0) $('#page').focus({preventScroll:true});
    }
    else if (a === 'day') { S.ui.day = +t.dataset.d; save(); render(); }
    else if (a === 'kcol') { S.ui.kcol = t.dataset.k; save(); render(); }
    else if (a === 'week') { S.ui.week = +t.dataset.w; S.ui.day = weekOf(today()) === S.ui.week ? dowOf(today()) : 0; save(); render(); var on = document.querySelector('.tabs .on'); if (on && on.scrollIntoView) on.scrollIntoView({ inline: 'center', block: 'nearest' }); }
    else if (a === 'view') { S.ui.view = t.dataset.v; save(); render(); }
    else if (a === 'mat') { S.ui.mat = t.dataset.k; save(); render(); }
    else if (a === 'off') { S.ui.off += +t.dataset.d; save(); render(); }
    else if (a === 'addCard') cardForm(null, { date: t.dataset.date, subj: t.dataset.subj });
    else if (a === 'editCard') cardForm(id);
    else if (a === 'delCard') { var c = S.cards.filter(function (x) { return x.id === id; })[0]; confirmBox('Excluir tópico?', 'Remover <b>' + esc(c.title) + '</b> do planejamento de ' + dmy(c.date) + '?', 'doDelCard', id); }
    else if (a === 'doDelCard') { S.cards = S.cards.filter(function (x) { return x.id !== id; }); closeModal(); save(); render(); }
    else if (a === 'saveCard') saveCard(id);
    else if (a === 'closeModal') closeModal();
    else if (a === 'editTopic') topicForm(id);
    else if (a === 'saveTopic') {
      var tt = S.topics.filter(function (x) { return x.id === id; })[0], nt = $('#t-title').value.trim();
      if (!nt) { $('#f-err').textContent = 'Informe o nome do assunto.'; return; }
      tt.title = nt; tt.imp = $('#t-imp').value;
      S.cards.forEach(function (c) { if (c.topicId === id) { c.title = tt.title; c.imp = tt.imp; } });
      closeModal(); save(); render();
    }
    else if (a === 'delTopic') { var tp = S.topics.filter(function (x) { return x.id === id; })[0]; confirmBox('Excluir assunto?', 'Remover <b>' + esc(tp.title) + '</b> e todas as suas sessões (' + topicCards(tp).length + ') do planejamento?', 'doDelTopic', id); }
    else if (a === 'doDelTopic') { S.topics = S.topics.filter(function (x) { return x.id !== id; }); S.cards = S.cards.filter(function (x) { return x.topicId !== id; }); closeModal(); save(); render(); }
    else if (a === 'saveLog') saveLog();
    else if (a === 'editLog') { S.ui.editLog = id; render(); toTop(); }
    else if (a === 'cancelLog') { S.ui.editLog = null; render(); }
    else if (a === 'delLog') confirmBox('Excluir registro?', 'Este registro de estudo será removido.', 'doDelLog', id);
    else if (a === 'doDelLog') { S.logs = S.logs.filter(function (x) { return x.id !== id; }); closeModal(); save(); render(); }
    else if (a === 'dn') { S.ui.dn = S.ui.dn === id ? null : id; save(); render(); }
    else if (a === 'export' || a === 'import') backupMenu(a);
    else if (a === 'json-out') { closeModal(); exportData(); }
    else if (a === 'zip-out') downloadZip(t);
    else if (a === 'file-in') $('#importfile').click();
    else if (a === 'recover') readRecovery(t.dataset.key);
    else if (a === 'reset') openModal('<h3>Restaurar modelo PM-PE / CBM-PE?</h3><p>Os tópicos voltam ao planejamento inicial (status e edições do plano serão perdidos). Seus registros de tempo e questões são mantidos.</p><div class="mact"><button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn danger" data-a="doReset">Restaurar</button></div>');
    else if (a === 'doResched') { resched(); }
    else if (a === 'doReset') { delete PL().planStart; P.START=originalStart; P.WEEKS=originalWeeks; fresh(true); S.ui.page = 'plan'; closeModal(); save(); render(); }
  });
  document.addEventListener('change', function (e) {
    var t = e.target, c = t.dataset && t.dataset.c; if (!c) return;
    if (c === 'status' || c === 'mode') {
      var card = S.cards.filter(function (x) { return x.id === t.dataset.id; })[0];
      if (card) {
        const previous = card.status;
        const completed = t.matches('.vn-stub input[type=checkbox][data-c=status]:checked') && previous !== 'done';
        card[c] = t.value; save(); render();
        if (completed) offerUndo(card, previous);
      }
    } else if (c === 'day') {
      var mc = S.cards.filter(function (x) { return x.id === t.dataset.id; })[0];
      if (mc && mc.date !== t.value) { mc.date = t.value; var ol = cardsOfDate(t.value).filter(function (x) { return x.id !== mc.id; }); mc.order = ol.length ? ol[ol.length - 1].order + 1 : 0; save(); render(); }
    } else if (c === 'per') { S.ui.per = t.value; S.ui.off = 0; save(); render(); }
    else if (c === 'lsubj') { var dl = $('#tl'); if (dl) dl.innerHTML = topicOptions(t.value); }
  });
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.dataset && t.dataset.m === 'time') {
      var d = t.value.replace(/\D/g, '').slice(0, 4); t.value = d.length > 2 ? d.slice(0, -2) + ':' + d.slice(-2) : d;
    } else if (t.dataset && t.dataset.m === 'pct') liveLog();
  });
  document.addEventListener('focusout', function (e) {
    var t = e.target;
    if (t.dataset && t.dataset.m === 'time' && t.value) { var m = parseTime(t.value); if (m != null) t.value = fmt(m); }
  });
  $('#examdate').addEventListener('change', function (e) { if (e.target.value) { S.exam = e.target.value; calendarBounds(); save(); render(); } });
  function validateBackup(data) {
    const object = x => x && typeof x === 'object' && !Array.isArray(x);
    const text = x => typeof x === 'string' && x.trim().length > 0;
    const date = x => text(x) && /^\d{4}-\d{2}-\d{2}$/.test(x) &&
      Number.isFinite(Date.parse(x)) && new Date(x).toISOString().slice(0,10) === x;
    const check = ok => { if (!ok) throw Error('Backup incompleto ou incompatível.'); };
    check(object(data) && data.v === 1 && date(data.exam));
    for (const key of ['cards','topics','logs']) check(Array.isArray(data[key]));
    for (const key of ['ui','profile','fc']) check(data[key] == null || object(data[key]));
    if (data.fc) check(Array.isArray(data.fc.cards) && data.fc.cards.every(object));
    for(const key of ['ans','myqs','sess']) if(data[key]!=null) check(Array.isArray(data[key]) && data[key].every(object));
    if(data.timer!=null) check(object(data.timer));
    if(data.timer?.active) check(Number.isFinite(data.timer.sess) && data.timer.sess>=0 && text(data.timer.subj));
    if(data.name!=null) check(text(data.name));
    if(data.seq!=null) check(Number.isSafeInteger(data.seq));
    for(const key of ['red','sim','workflow','knowledge','foco']) if(data[key]!=null) check(object(data[key]));
    if(data.plus!=null) check(object(data.plus));
    if(data.plus?.planStart!=null)check(date(data.plus.planStart));
    if(data.plus?.daysOff!=null) check(object(data.plus.daysOff)&&Object.entries(data.plus.daysOff).every(([day,v])=>date(day)&&v===true));
    if(data.ui?.page) check(Object.hasOwn(FN,data.ui.page));
    const topics = new Set(), cards = new Set();
    for (const t of data.topics) {
      check(object(t) && text(t.id) && !topics.has(t.id) && text(t.subj) && text(t.title));
      topics.add(t.id);
    }
    for (const c of data.cards) {
      check(object(c) && text(c.id) && !cards.has(c.id) && text(c.subj) && text(c.title)
        && date(c.date) && Number.isFinite(c.min) && c.min >= 0
        && (c.topicId == null || topics.has(c.topicId)));
      cards.add(c.id);
    }
    for (const l of data.logs) check(object(l) && date(l.date) && Number.isFinite(l.min) && l.min >= 0);
    if (data.rev != null) check(Array.isArray(data.rev) && data.rev.every(r => object(r) && Array.isArray(r.errIds)));
  }

  function backupMenu(action) {
    const exporting = action === 'export';
    const button = (id,label,key='') => '<button class="btn" data-a="'+id+'" data-key="'+key+'">'+label+'</button>';
    openModal('<h3>'+(exporting?'Exportar dados':'Importar dados')+'</h3><p>O ZIP inclui o progresso, as mídias do Anki e os PDFs locais. O JSON contém apenas os dados de estudo e o perfil.</p>'+
      (exporting ? '<div class="mact">'+button('zip-out','Baixar ZIP completo')+button('json-out','Baixar JSON')+'</div>' :
      '<p>Use somente arquivos de confiança. Anexos locais são mantidos. Se houver sincronização, os dados restaurados poderão chegar a outros aparelhos.</p><div class="mact">'+button('file-in','Escolher JSON ou ZIP')+'</div><div id="restore-list"></div>')+
      '<p class="muted" role="status" id="backup-status"></p><div class="mact"><button class="btn ghost" data-a="closeModal">Fechar</button></div>');
    if(!exporting){
      const list=$('#restore-list');
      for(const key of ['before','daily']) idb('readonly',s=>s.get(key)).then(copy=>{
        if(copy) list.insertAdjacentHTML('beforeend','<div class="mact">'+button('recover',(key==='before'?'Antes da importação':'Cópia diária')+' · '+new Date(copy.at).toLocaleString('pt-BR'),key)+'</div>');
      }).catch(()=>{list.textContent='Cópias locais indisponíveis.';});
    }
  }
  async function downloadZip(button) {
    button.disabled=true; button.textContent='Preparando…';
    try {
      await fcLoad('assets/jszip.min.js');
      const blob=await EstudosBackup.pack(S), link=document.createElement('a');
      link.href=URL.createObjectURL(blob); link.download='estudos-'+today()+'.zip'; link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),60000);
      PL().bk.last=Date.now(); save(); closeModal();
    } catch(e){alert('Não foi possível criar o ZIP. Confira o espaço disponível e tente exportar em JSON.');}
    finally {button.disabled=false;button.textContent='Baixar ZIP completo';}
  }
  async function dailyCopy(){
    try {
      const prior=await idb('readonly',s=>s.get('daily'));
      if(prior && prior.day===today()) return;
      validateBackup(S);
      await idb('readwrite',s=>s.put({day:today(),at:Date.now(),data:S},'daily'));
    }catch(e){toast('Cópia diária indisponível. Exporte seus dados.');}
  }
  async function readRecovery(key){
    try {
      const copy=await idb('readonly',s=>s.get(key));
      await restoreBackup(copy.data);
    }catch(error){backupError(error);}
  }
  let restoring=false;
  async function restoreBackup(data, additions=[]) {
    if(restoring) return;
    if(window.EstudosCloud.isStale()) return alert('Outra aba alterou os dados. Reabra esta página antes de importar.');
    validateBackup(data);
    if(S.timer?.active || window.EstudosCloud.isBusy()) return alert('Encerre a sessão de foco e aguarde a sincronização antes de restaurar.');
    const summary = x => x.topics.length + ' tópicos, ' + x.cards.length + ' atividades e ' + x.logs.length + ' registros';
    if (!confirm('Dados atuais: ' + summary(S) + '\nArquivo: ' + summary(data) +
        '\nNovos anexos: '+additions.length+'\nSubstituir os dados atuais? A cópia anterior será renovada.')) return;
    const previous=JSON.stringify(S), baseline=localStorage.getItem(LS);
    restoring=true;
    let undo, written=false;
    try {
      await idb('readwrite',s=>s.put({at:Date.now(),data:JSON.parse(previous)},'before'));
      undo=await EstudosBackup.add(additions);
      if(localStorage.getItem(LS)!==baseline) throw Error('Dados alterados');
      if(data.timer?.running){data.timer.running=false;data.timer.open=false;data.timer.pomo=null;data.timer.mode='free';}
      data.plus=data.plus||{}; data.plus.bk=PL().bk;
      const next=JSON.stringify(data);
      localStorage.setItem(LS,next); written=true;
      if(localStorage.getItem(LS)!==next) throw Error('Falha na gravação');
      load(); render(); renderFocus(); closeModal();
      alert('Restauração concluída. A cópia anterior está em Importar dados.');
    } catch(error) {
      if(written) localStorage.setItem(LS,previous);
      if(undo) await undo();
      if(written){load();render();renderFocus();}
      throw error;
    } finally {restoring=false;}
  }
  $('#importfile').addEventListener('change', async function (e) {
    const file=e.target.files[0];
    e.target.value='';
    if(!file) return;
    try {
      if(/\.zip$/i.test(file.name)){
        await fcLoad('assets/jszip.min.js');
        const {data,additions}=await EstudosBackup.unpack(file);
        await restoreBackup(data,additions);
      }else await restoreBackup(JSON.parse(await file.text()));
    }catch(error){backupError(error);}
  });
  function backupError(error) {
    alert(error.name==='QuotaExceededError'?'Espaço insuficiente para restaurar os dados.':
      error.message==='Conflito de anexos'?'Há anexos diferentes com o mesmo identificador. A importação foi cancelada.':
      'Importação interrompida. Verifique o arquivo, a versão e o armazenamento do navegador.');
  }

  /* ---------- arrastar e soltar ---------- */
  var dragId = null;
  document.addEventListener('dragstart', function (e) {
    var c = e.target.closest && e.target.closest('.card[data-id]'); if (!c) return;
    dragId = c.dataset.id; c.classList.add('drag');
    try { e.dataTransfer.setData('text/plain', dragId); e.dataTransfer.effectAllowed = 'move'; } catch (x) {}
  });
  document.addEventListener('dragend', function (e) {
    dragId = null; [].forEach.call(document.querySelectorAll('.drag,.over'), function (x) { x.classList.remove('drag', 'over'); });
  });
  document.addEventListener('dragover', function (e) {
    var col = e.target.closest && e.target.closest('.col'); if (!col || !dragId) return;
    e.preventDefault(); [].forEach.call(document.querySelectorAll('.over'), function (x) { if (x !== col) x.classList.remove('over'); }); col.classList.add('over');
  });
  document.addEventListener('drop', function (e) {
    var col = e.target.closest && e.target.closest('.col'); if (!col || !dragId) return;
    e.preventDefault();
    var c = S.cards.filter(function (x) { return x.id === dragId; })[0]; if (!c) return;
    if (col.dataset.date) {
      if (c.date !== col.dataset.date) { c.date = col.dataset.date; var l = cardsOfDate(c.date).filter(function (x) { return x.id !== c.id; }); c.order = l.length ? l[l.length - 1].order + 1 : 0; }
    } else if (col.dataset.status) c.status = col.dataset.status;
    dragId = null; save(); render();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });


  /* ---------- cronômetro de estudos (grava automaticamente em S.logs, por dia e disciplina) ---------- */
  var wl = null, beat = 0;
  function T() { return S.timer || (S.timer = { active: false, running: false, open: false, subj: 'LP', topic: '', start: 0, sess: 0, seen: 0 }); }
  function dayStr(ms) { var d = new Date(ms); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function dayStart(ms) { var d = new Date(ms); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }
  function hms(s) { s = Math.max(0, Math.floor(s)); return pad(Math.floor(s / 3600)) + ':' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60); }
  function addLog(a, b, subj, topic) {
    while (a < b) {
      var e = Math.min(b, new Date(a).setHours(24,0,0,0)), date = dayStr(a);
      var l = S.logs.filter(function (x) { return x.auto && x.date === date && x.subj === subj && (x.topic || '') === topic; })[0];
      if (!l) { l = { id: uid('l'), date: date, subj: subj, topic: topic, min: 0, q: 0, err: 0, auto: true }; S.logs.push(l); }
      l.min += (e - a) / 60000; a = e;
    }
  }
  function todaySec(k) {
    var t = today(), s = 0, m = T();
    S.logs.forEach(function (l) { if (l.date === t && (!k || l.subj === k)) s += (l.min || 0) * 60; });
    if (m.running && (!k || m.subj === k)) s += Math.max(0, Date.now() - Math.max(m.start, dayStart(Date.now()))) / 1000;
    return s;
  }
  function sessSec() { var m = T(); return (m.sess + (m.running ? Math.max(0,Date.now() - m.start) : 0)) / 1000; }
  function lock() { try { if (navigator.wakeLock && !wl) navigator.wakeLock.request('screen').then(function (r) { wl = r; r.addEventListener('release', function () { wl = null; }); }).catch(function () {}); } catch (e) {} }
  function unlock() { try { if (wl) wl.release(); } catch (e) {} wl = null; }

  /* =====================================================================
     FOCO 2.0 — evolui o cronômetro existente (não substitui).
     Dados antigos intactos: S.logs continua sendo o registro de tempo.
     Novos campos, todos opcionais:
       S.foco  preferências (personagem, ambiente, pomodoro)
       S.sess  histórico de sessões (concluídas/interrompidas)
       S.timer.mode / .pomo / .t0 / .goal  estado da sessão em curso
     ===================================================================== */
  var FOCO_DEF = { v: 1, char: 'pip', variant: 'original', env: 'tema', mode: 'free', goal: 0, autoOpen: true, sound: true, pomo: { focus: 25, short: 5, long: 15, every: 4, auto: false } };
  function FO() {
    var f = S.foco && typeof S.foco === 'object' ? S.foco : (S.foco = {});
    for (var k in FOCO_DEF) if (f[k] == null) f[k] = JSON.parse(JSON.stringify(FOCO_DEF[k]));
    ['focus', 'short', 'long', 'every'].forEach(function (k) { if (typeof f.pomo[k] !== 'number' || !isFinite(f.pomo[k])) f.pomo[k] = FOCO_DEF.pomo[k]; });
    return f;
  }
  function SESS() { return Array.isArray(S.sess) ? S.sess : (S.sess = []); }
  function clampN(v, a, b, d) { v = Math.round(+v); return isFinite(v) ? Math.max(a, Math.min(b, v)) : d; }

  /* ---------- progressão: horas de evolução = tempo estudado, no máx. 6 h por dia contam ---------- */
  var EVO_CAP = 360; /* minutos/dia que contam para evoluir: estudar além disso não acelera nada */
  var STAGES = [
    { h: 0, n: 'Recruta', d: 'Tudo começa com o primeiro estudo.' },
    { h: 3, n: 'Cadete', d: 'Primeiros voos de treinamento.' },
    { h: 12, n: 'Aprendiz', d: 'Ganhou o primeiro caderno.' },
    { h: 30, n: 'Estudante', d: 'De óculos e com a rotina em dia.' },
    { h: 60, n: 'Dedicado', d: 'A constância virou hábito.' },
    { h: 110, n: 'Veterano', d: 'Já conduz voos de longa distância.' },
    { h: 200, n: 'Mestre', d: 'Medalha no peito e brilho próprio.' },
    { h: 350, n: 'Lendário', d: 'Uma trajetória que inspira.' }
  ];
  var VARIANTS = {
    original: { n: 'Original', h: 0, c1: '#46AC76' },
    brasa: { n: 'Brasa', h: 0, c1: '#F28C4A', c2: '#D96A2B', c3: '#FFE0B8', acc: '#E5484D', g: '#FFB36B' },
    musgo: { n: 'Musgo', h: 10, c1: '#5FBF7A', c2: '#3E9A5A', c3: '#E3F6DD', acc: '#F2C14E', g: '#8FE3A8' },
    nevoa: { n: 'Névoa', h: 40, c1: '#6C8CF2', c2: '#4A68D0', c3: '#E3E9FF', acc: '#F2A65A', g: '#A9BFFF' },
    lilas: { n: 'Lilás', h: 80, c1: '#A381F0', c2: '#7F5BD0', c3: '#EFE5FF', acc: '#F46FA0', g: '#CDB6FF' },
    dourado: { n: 'Dourado', h: 200, c1: '#F2C14E', c2: '#D49B24', c3: '#FFF2CC', acc: '#7A4FE0', g: '#FFE08A' }
  };
  function evoHours() {
    var by = {}; S.logs.forEach(function (l) { by[l.date] = (by[l.date] || 0) + (l.min || 0); });
    var m = T(); if (m.running) { var t = today(); by[t] = (by[t] || 0) + Math.max(0, Date.now() - Math.max(m.start, dayStart(Date.now()))) / 60000; }
    var tot = 0; for (var d in by) tot += Math.min(by[d], EVO_CAP);
    return tot / 60;
  }
  function stageOf(h) { var i = 0; STAGES.forEach(function (s, k) { if (h >= s.h) i = k; }); return i; }
  function variantOk(id, h) { return VARIANTS[id] && h >= VARIANTS[id].h; }

  function portraitHTML(key,alt){
    return '<img src="assets/crew/'+key+'.png" decoding="async" alt="'+alt+'">';
  }
  function charHTML(){companionMotion();var k=companionCurrent();return '<span class="crew-code">'+portraitHTML(k,COMP[k].n)+'</span>';}
/* ---------- ambientes do modo imersivo (CSS/SVG próprios) ---------- */
  var ENVS = [
    { k: 'tema', n: 'Tema atual', h: 0 }, { k: 'noite', n: 'Noite com luz suave', h: 0 }, { k: 'mesa', n: 'Mesa minimalista', h: 0 },
    { k: 'natureza', n: 'Ambiente natural', h: 8 }, { k: 'biblioteca', n: 'Biblioteca aconchegante', h: 20 }, { k: 'chuva', n: 'Chuva na janela', h: 35 },
    { k: 'pixel', n: 'Quarto em pixel art', h: 50 }, { k: 'montanha', n: 'Montanhas ao amanhecer', h: 80 }, { k: 'pordosol', n: 'Pôr do sol no mar', h: 120 },
    { k: 'zen', n: 'Jardim zen', h: 180 }, { k: 'espaco', n: 'Espaço profundo', h: 260 },
    { k: 'cafe', n: 'Cafeteria à noite', h: 300 }, { k: 'aurora', n: 'Aurora boreal', h: 350 }, { k: 'farol', n: 'Farol na tempestade', h: 420 }
  ];
  function envInfo(k) { for (var i = 0; i < ENVS.length; i++) if (ENVS[i].k === k) return ENVS[i]; return ENVS[0]; }
  function envOk(k) { return evoHours() >= envInfo(k).h; }
  function envCur() { var k = FO().env; return envInfo(k).k === k && envOk(k) ? k : 'tema'; }
  function sceneHTML(env) {
    if (env === 'noite') return '<div class="sc sc-noite"><i class="moon"></i><i class="st st1"></i><i class="st st2"></i><svg viewBox="0 0 400 200" preserveAspectRatio="none"><path d="M0 200V140Q70 90 150 130T300 120T400 100V200Z" fill="#0A1230"/><path d="M0 200V165Q90 130 190 160T400 140V200Z" fill="#070C22"/></svg><i class="lamp"></i></div>';
    if (env === 'mesa') return '<div class="sc sc-mesa"><i class="cone"></i><i class="desk"></i><svg class="plant" viewBox="0 0 60 90"><path d="M30 90V44" stroke="#4B7A5A" stroke-width="3"/><path d="M30 60C10 56 6 38 8 28C24 30 32 44 30 60Z" fill="#5E9470"/><path d="M30 52C48 48 54 32 52 20C36 22 28 38 30 52Z" fill="#6FA682"/><rect x="16" y="76" width="28" height="14" rx="3" fill="#C9A97C"/></svg></div>';
    if (env === 'natureza') return '<div class="sc sc-nat"><i class="sun"></i><svg viewBox="0 0 400 200" preserveAspectRatio="none"><path d="M0 200V120Q80 70 170 112T330 96T400 112V200Z" fill="#2F6B52"/><path d="M0 200V150Q100 108 200 146T400 130V200Z" fill="#1F513F"/><path d="M0 200V178Q120 150 230 176T400 166V200Z" fill="#143A2E"/></svg><i class="ff f1"></i><i class="ff f2"></i><i class="ff f3"></i><i class="ff f4"></i></div>';
    if (env === 'pixel') {
      var R = function (x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>'; };
      return '<div class="sc sc-pixel"><svg viewBox="0 0 64 36" preserveAspectRatio="xMidYMax slice" shape-rendering="crispEdges">' + R(0, 0, 64, 36, '#2B2A4C') + R(0, 28, 64, 8, '#3A2E48') + R(0, 27, 64, 1, '#4B3B58') +
        R(40, 5, 16, 14, '#C9B27A') + R(41, 6, 14, 12, '#16204A') + R(47, 6, 2, 12, '#C9B27A') + R(41, 11, 14, 2, '#C9B27A') + R(43, 8, 2, 2, '#FFF3B0') + R(51, 14, 1, 1, '#FFF3B0') + R(45, 15, 1, 1, '#9FB4FF') +
        R(6, 6, 18, 2, '#7A5A3A') + R(6, 6, 2, 22, '#7A5A3A') + R(22, 6, 2, 22, '#7A5A3A') + R(8, 8, 14, 2, '#C95F5F') + R(8, 10, 6, 3, '#5F8FC9') + R(14, 10, 8, 3, '#C9A55F') + R(8, 13, 14, 2, '#7A5A3A') + R(8, 15, 8, 3, '#7FB28A') + R(16, 15, 6, 3, '#9A7FC9') + R(8, 18, 14, 2, '#7A5A3A') +
        R(30, 22, 30, 2, '#8A6642') + R(31, 24, 2, 5, '#6C4E31') + R(57, 24, 2, 5, '#6C4E31') + R(36, 19, 10, 3, '#E8E2D0') + R(38, 17, 4, 2, '#2D3B5E') + R(52, 17, 2, 5, '#4A4A66') + R(50, 14, 6, 3, '#FFD66B') + R(49, 13, 8, 1, '#FFE9A8') +
        R(12, 30, 18, 3, '#7A3E55') + R(14, 31, 14, 1, '#9C5470') + '</svg><i class="lampgl"></i></div>';
    }
    if (env === 'biblioteca') {
      var cols = ['#8C4A3A', '#3F5F7A', '#B08A4A', '#4C6A4F', '#6B4A7A', '#A9674A'], sh = '';
      for (var r_ = 0; r_ < 3; r_++) { var x_ = 6; for (var i_ = 0; x_ < 394; i_++) { var w_ = 9 + ((i_ * 7 + r_ * 5) % 9), h_ = 30 + ((i_ * 11 + r_ * 3) % 14); sh += '<rect x="' + x_ + '" y="' + (r_ * 52 + 52 - h_) + '" width="' + w_ + '" height="' + h_ + '" rx="1.5" fill="' + cols[(i_ + r_) % 6] + '"/>'; x_ += w_ + 2; } sh += '<rect x="0" y="' + (r_ * 52 + 52) + '" width="400" height="5" fill="#2A1B12"/>'; }
      return '<div class="sc sc-lib"><svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMin slice" style="top:0;height:62%">' + sh + '</svg><i class="lamp"></i></div>';
    }
    if (env === 'chuva') return '<div class="sc sc-rain"><i class="win"></i><i class="r1"></i><i class="r2"></i><i class="glow"></i></div>';
    if (env === 'montanha') return '<div class="sc sc-mont"><i class="sun"></i><svg viewBox="0 0 400 200" preserveAspectRatio="none"><path d="M0 200V110L70 50L120 100L190 30L260 105L320 60L400 115V200Z" fill="#46567A"/><path d="M190 30L172 56L186 52L196 62L204 50L214 58Z" fill="#EEF3FF"/><path d="M70 50L58 68L68 64L76 72L84 62Z" fill="#EEF3FF"/><path d="M0 200V150L90 105L170 150L250 110L340 155L400 130V200Z" fill="#2E3A5C"/><path d="M0 200V178L120 150L240 182L400 160V200Z" fill="#1D2742"/></svg></div>';
    if (env === 'pordosol') return '<div class="sc sc-sun"><i class="sun"></i><svg viewBox="0 0 400 200" preserveAspectRatio="none"><path d="M0 200V110H400V200Z" fill="#3A2B5C"/><path d="M0 110H400" stroke="#FFC48A" stroke-width="1.5" opacity=".6"/><path d="M0 140Q50 132 100 140T200 140T300 140T400 140V200H0Z" fill="#2C2150" opacity=".7"/></svg><i class="shine"></i></div>';
    if (env === 'zen') return '<div class="sc sc-zen"><i class="rp r1"></i><i class="rp r2"></i><i class="rp r3"></i><svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice"><ellipse cx="90" cy="176" rx="34" ry="14" fill="#5B6B6A"/><ellipse cx="84" cy="168" rx="22" ry="10" fill="#7C8C8A"/><ellipse cx="330" cy="182" rx="26" ry="10" fill="#4F5F5E"/><path d="M356 120V190M366 100V190M346 140V190" stroke="#6E9A72" stroke-width="5" stroke-linecap="round"/></svg></div>';
    if (env === 'cafe') return '<div class="sc sc-cafe"><i class="bk b1"></i><i class="bk b2"></i><i class="bk b3"></i><i class="bk b4"></i><i class="steam s1"></i><i class="steam s2"></i></div>';
    if (env === 'aurora') return '<div class="sc sc-aur"><i class="rb r1"></i><i class="rb r2"></i><i class="st st1" style="position:absolute;inset:0;background-image:radial-gradient(1.5px 1.5px at 40px 30px,#fff,transparent),radial-gradient(1px 1px at 120px 70px,#fff,transparent);background-size:200px 140px;opacity:.7"></i><svg viewBox="0 0 400 100" preserveAspectRatio="none" style="bottom:0;height:30%"><path d="M0 100V60L60 30L110 62L170 20L240 66L300 36L400 70V100Z" fill="#0b1626"/></svg></div>';
    if (env === 'farol') return '<div class="sc sc-far"><i class="beam"></i><i class="r1"></i><svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" style="bottom:0;height:70%"><path d="M0 200V170Q60 160 120 172T240 170T400 168V200Z" fill="#0f2238"/><path d="M286 190L296 70H316L326 190Z" fill="#d8dde6"/><path d="M290 130H322M292 100H320" stroke="#b33a3a" stroke-width="9"/><rect x="292" y="52" width="28" height="18" fill="#ffe9a8"/><path d="M288 52H324L306 36Z" fill="#46505f"/></svg></div>';
    if (env === 'espaco') return '<div class="sc sc-space"><i class="neb"></i><i class="st st1"></i><i class="st st2"></i><i class="planet"></i><i class="ring"></i></div>';
    return '';
  }

  /* ---------- tempo, fases e pomodoro (sempre por carimbo de tempo, nunca por contagem de ticks) ---------- */
  var GAP = false, TOASTT = 0, ACTX = null;
  function dispSec() {
    var m = T(), n = Date.now(), p = m.pomo;
    if (m.mode === 'pomo' && p) {
      if (p.phase === 'focus') return Math.max(0, p.cfg.focus * 60 - (m.sess - p.pbase + (m.running ? n - m.start : 0)) / 1000);
      if (p.phase === 'break') return Math.max(0, p.bLen / 1000 - (n - p.bAt) / 1000);
      return p.cfg.focus * 60;
    }
    return sessSec();
  }
  function progFrac() {
    var m = T(), n = Date.now(), p = m.pomo;
    if (m.mode === 'pomo' && p) {
      if (p.phase === 'focus') return Math.min(1, (m.sess - p.pbase + (m.running ? n - m.start : 0)) / (p.cfg.focus * 60000));
      if (p.phase === 'break') return Math.min(1, (n - p.bAt) / p.bLen);
      return 0;
    }
    var s = sessSec(); return m.goal > 0 ? Math.min(1, s / (m.goal * 60)) : (s % 3600) / 3600;
  }
  function phaseLabel() {
    var m = T(), p = m.pomo;
    if (m.mode === 'pomo' && p) {
      if (p.phase === 'break') return (p.kind === 'long' ? 'Pausa longa' : 'Pausa curta');
      if (p.phase === 'ready') return 'Pronto para o próximo foco';
      return (m.running ? 'Foco' : 'Foco em pausa') + ' · bloco ' + (p.n + 1);
    }
    return m.running ? 'Focando' : 'Pausado';
  }
  function mmss(s) { s = Math.ceil(Math.max(0, s)); return pad(Math.floor(s / 60)) + ':' + pad(s % 60); }
  function recSess(o) {
    if (!Number.isFinite(o.sec) || o.sec < 0.5) return;
    SESS().push({ id: uid('s'), t0: o.t0, t1: o.t1, date: dayStr(o.t0), subj: o.subj, topic: o.topic || '', kind: o.kind, plan: o.plan || 0, sec: Math.round(o.sec), done: !!o.done });
    if (S.sess.length > 3000) S.sess.splice(0, S.sess.length - 3000);
  }
  function offerUndo(card, previous) {
    const notice = document.createElement('div');
    notice.className = 'topic-undo';
    notice.setAttribute('role','status');
    const undo = document.createElement('button');
    undo.type = 'button';
    undo.textContent = 'Desfazer';
    undo.setAttribute('aria-label','Desfazer conclusão de ' + card.title);
    notice.append('Tópico concluído.', undo);
    let stack = $('#topic-notices');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'topic-notices';
      document.body.appendChild(stack);
    }
    stack.appendChild(notice);
    const expiry = setTimeout(() => notice.remove(), 5000);
    undo.onclick = () => {
      clearTimeout(expiry);
      notice.remove();
      if (!S.cards.includes(card) || card.status !== 'done') return;
      card.status = previous;
      save(); render();
    };
  }
  function toast(msg) {
    var e = $('#fo-toast'); if (!e) { e = document.createElement('div'); e.id = 'fo-toast'; e.setAttribute('role', 'status'); e.setAttribute('aria-live', 'polite'); document.body.appendChild(e); }
    e.textContent = msg; e.className = 'on'; clearTimeout(TOASTT); TOASTT = setTimeout(function () { e.className = ''; }, 6000);
  }
  function beep() {
    try {
      if (!FO().sound) return; var C = window.AudioContext || window.webkitAudioContext; if (!C) return; ACTX = ACTX || new C(); if (ACTX.state === 'suspended') ACTX.resume();
      [660, 880].forEach(function (fr, i) { var o = ACTX.createOscillator(), g = ACTX.createGain(), t = ACTX.currentTime + i * .22; o.frequency.value = fr; o.type = 'sine'; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .03); g.gain.exponentialRampToValueAtTime(.0001, t + .5); o.connect(g); g.connect(ACTX.destination); o.start(t); o.stop(t + .55); });
    } catch (e) {}
  }
  function pauseAt(at) { var m = T(); if (m.running) { at=Math.max(m.start,at); addLog(m.start, at, m.subj, m.topic); m.sess += at - m.start; m.running = false; } }
  function startFocusBlock(at) { var m = T(), p = m.pomo; m.start = at; m.seen = at; m.running = true; p.phase = 'focus'; p.pbase = m.sess; p.bstart = at; }
  function pomoStep(now) {
    var m = T(), p = m.pomo, ch = false, g = 0; if (!m.active || m.mode !== 'pomo' || !p) return false;
    while (g++ < 16) {
      if (p.phase === 'focus') {
        if (!m.running) break;
        var len = p.cfg.focus * 60000, done = m.sess - p.pbase + (now - m.start);
        if (done < len) break;
        var endAt = m.start + (len - (m.sess - p.pbase));
        pauseAt(endAt); recSess({ t0: p.bstart, t1: endAt, subj: m.subj, topic: m.topic, kind: 'pomo', plan: p.cfg.focus * 60, sec: len / 1000, done: true });
        p.n++; var lg = p.n % p.cfg.every === 0; p.phase = 'break'; p.kind = lg ? 'long' : 'short'; p.bAt = endAt; p.bLen = (lg ? p.cfg.long : p.cfg.short) * 60000; ch = true;
        if (now - endAt < 15000) { beep(); toast('Bloco concluído. Hora da ' + (lg ? 'pausa longa' : 'pausa') + '.'); }
      } else if (p.phase === 'break') {
        if (now - p.bAt < p.bLen) break;
        var bEnd = p.bAt + p.bLen; ch = true;
        if (p.cfg.auto) startFocusBlock(bEnd); else { p.phase = 'ready'; if (now - bEnd < 15000) { beep(); toast('A pausa acabou. Quando quiser, inicie o próximo foco.'); } }
      } else break;
    }
    return ch;
  }
  function finishSession(endAt) {
    var m = T(), p = m.pomo, n = Date.now(), at = endAt || n;
    if (m.mode === 'pomo' && p && p.phase === 'focus' && m.running) {
      var blk = (m.sess - p.pbase + (at - m.start)) / 1000;
      recSess({ t0: p.bstart, t1: at, subj: m.subj, topic: m.topic, kind: 'pomo', plan: p.cfg.focus * 60, sec: blk, done: false });
    } else if (m.mode !== 'pomo') {
      /* sessão livre: ao encerrar, conta como concluída */
    }
    var wasRun = m.running; pauseAt(at);
    if (m.mode !== 'pomo') recSess({ t0: m.t0 || (at - m.sess), t1: at, subj: m.subj, topic: m.topic, kind: 'free', plan: (m.goal || 0) * 60, sec: m.sess / 1000, done: true });
    else if (!wasRun && p && p.phase === 'focus' && m.sess - p.pbase >= 500) recSess({ t0: p.bstart, t1: m.seen || at, subj: m.subj, topic: m.topic, kind: 'pomo', plan: p.cfg.focus * 60, sec: (m.sess - p.pbase) / 1000, done: false });
  }

  /* ---------- páginas ---------- */
  function heroHTML() {
    var f = FO(), h = evoHours(), si = stageOf(h), st = STAGES[si], nx = STAGES[si + 1], m = T();
    if(companionCurrent()!=='pip'){si=companionLevel();st={h:EstudosCompanions.levels[si],n:EstudosCompanions.names[si],d:'Evolução compartilhada da coleção.'};nx=si<3?{h:EstudosCompanions.levels[si+1],n:EstudosCompanions.names[si+1]}:null;}
    var pct = nx ? Math.round((h - st.h) / (nx.h - st.h) * 100) : 100, mood = m.active ? (m.running ? 'run' : 'rest') : 'idle';
    var capNote = todaySec() >= EVO_CAP * 60 ? '<p class="muted fo-note">Hoje você já passou de 6 h: o que vier depois não acelera a evolução. Descanse, o progresso fica guardado.</p>' : '';
    return '<div class="panel w fo-hero"><div class="fo-hchar" id="fo-hchar" data-mood="' + mood + '" data-st="' + si + '" data-v="' + f.variant + '" data-c="' + f.char + '">' + charHTML(mood) + '</div><div class="fo-hinfo"><div class="fo-stage"><span class="tag imp-baixa">Estágio ' + (si + 1) + ' de ' + (companionCurrent()==='pip'?STAGES.length:4) + '</span> <b>' + st.n + '</b></div>' +
      '<p class="muted" style="margin:4px 0 10px;font-size:13px">' + st.d + '</p>' +
      '<div class="bar fo-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></div>' +
      '<div class="muted" style="font-size:12px;margin-top:6px">' + (nx ? Math.max(0, nx.h - h).toFixed(1).replace('.', ',') + ' h de estudo para virar ' + nx.n : 'Estágio máximo. Continue no seu ritmo.') + ' · ' + h.toFixed(1).replace('.', ',') + ' h de evolução</div>' + capNote + '</div></div>';
  }
  function pomoSummary(c) { return c.focus + ' min de foco · ' + c.short + ' de pausa · pausa longa de ' + c.long + ' a cada ' + c.every + ' blocos' + (c.auto ? ' · próximo foco automático' : ''); }
  function settingsHTML() {
    var f = FO(), h = evoHours(), c = f.pomo;
    var presets = [[25, 5, 15], [50, 10, 20], [90, 15, 30]].map(function (x) { return '<button type="button" class="btn sm ghost' + (c.focus === x[0] && c.short === x[1] ? ' on' : '') + '" data-t="preset" data-a1="' + x[0] + '" data-a2="' + x[1] + '" data-a3="' + x[2] + '">' + x[0] + '/' + x[1] + '</button>'; }).join('');
    return '<details class="panel w fo-set"' + (S.ui.foSet ? ' open' : '') + '><summary><h3 style="display:inline;margin:0">Ajustes do foco</h3></summary>' +
      '<button class="btn ghost" data-as-collection>Companheiro e ambiente · ' + esc(COMP[companionCurrent()].n) + '</button>' +
      '<h4 class="fo-h4">Pomodoro</h4><div class="row" style="gap:6px;margin-bottom:8px">' + presets + '</div>' +
      '<div class="fgrid fo-pg"><div><label class="f">Foco (min)</label><input class="inp" type="number" min="1" max="180" id="po-focus" value="' + c.focus + '"></div><div><label class="f">Pausa curta</label><input class="inp" type="number" min="1" max="60" id="po-short" value="' + c.short + '"></div>' +
      '<div><label class="f">Pausa longa</label><input class="inp" type="number" min="1" max="90" id="po-long" value="' + c.long + '"></div><div><label class="f">Pausa longa a cada</label><input class="inp" type="number" min="2" max="8" id="po-every" value="' + c.every + '"></div></div>' +
      '<label class="fo-chk"><input type="checkbox" id="po-auto"' + (c.auto ? ' checked' : '') + '> Iniciar o próximo foco automaticamente depois da pausa</label>' +
      '<label class="fo-chk"><input type="checkbox" id="fo-sound"' + (f.sound ? ' checked' : '') + '> Aviso sonoro suave ao fim de cada bloco</label>' +
      '<label class="fo-chk"><input type="checkbox" id="fo-auto"' + (f.autoOpen ? ' checked' : '') + '> Abrir o modo imersivo ao iniciar uma sessão</label></details>';
  }
  function pageTimer() {
    var m = T(), f = FO(), t = today(), mon = P.addDays(t, -dowOf(t)), sem = agg(logsIn(mon, P.addDays(mon, 6))), tot = agg(S.logs);
    var so = ALLS.map(function (s) { return '<option value="' + s.k + '"' + (m.subj === s.k ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('');
    var rows = ALLS.filter(function (s) { return todaySec(s.k) >= 1; }).map(function (s) {
      return '<div class="lrow" style="grid-template-columns:1fr auto"><div>' + stag(s.k) + '</div><b>' + hms(todaySec(s.k)) + '</b></div>';
    }).join('') || '<div class="empty">Nenhum estudo registrado hoje.</div>';
    var ctl = '';
    if (m.active) {
      var p = m.pomo, isPomo = m.mode === 'pomo' && p, ph = isPomo ? p.phase : 'focus';
      var main = ph === 'break' || ph === 'ready' ? '<button class="btn" data-t="nextfocus">' + (ph === 'break' ? 'Pular pausa e focar' : 'Iniciar próximo foco') + '</button>' : '<button class="btn ghost" data-t="' + (m.running ? 'pause' : 'resume') + '">' + (m.running ? 'Pausar' : 'Retomar') + '</button>';
      if(m.radar?.ground)main='<span>Em escala</span>';
      ctl = '<div class="panel w zcard"><div class="cdl" id="z-phase">' + esc(phaseLabel()) + ' · ' + esc(sj(m.subj).short) + '</div><div class="zbig" id="z-psess">00:00:00</div>' +
        '<div class="bar fo-bar" style="max-width:360px;margin:6px auto 8px"><i id="z-pbar" style="width:0%"></i></div>' +
        (m.topic ? '<div class="muted" style="margin-bottom:10px">' + esc(m.topic) + '</div>' : '') +
        '<div class="row" style="justify-content:center"><button class="btn" data-t="open">' + oi('maximize-2') + ' Modo imersivo</button>' + main + '<button class="btn ghost" data-t="stop">Encerrar</button>' + (m.running ? '<button class="btn ghost" data-t="stopat">Encerrar em outro horário</button>' : '') + '</div></div>';
    } else {
      ctl = '<div class="panel w"><h3 style="margin:0 0 12px">Iniciar sessão de estudo</h3><div class="fgrid"><div style="grid-column:span 2"><label class="f">Disciplina</label><select class="inp" id="z-subjsel" data-c="lsubj">' + so + '</select></div>' +
        '<div style="grid-column:span 2"><label class="f">Conteúdo (opcional)</label><input class="inp" id="z-topic" list="tl" value="' + esc(m.topic) + '" placeholder="Ex.: Pontuação"><datalist id="tl">' + topicOptions(m.subj) + '</datalist></div></div>' +
        '<div class="ap-seg fo-modeseg" role="radiogroup" aria-label="Tipo de sessão" style="margin-top:12px"><button type="button" role="radio" aria-checked="' + (f.mode === 'free') + '" class="' + (f.mode === 'free' ? 'on' : '') + '" data-t="mode" data-v="free">Livre</button><button type="button" role="radio" aria-checked="' + (f.mode === 'pomo') + '" class="' + (f.mode === 'pomo' ? 'on' : '') + '" data-t="mode" data-v="pomo">Pomodoro</button></div>' +
        (f.mode === 'pomo' ? '<p class="muted" style="font-size:12.5px;margin:8px 0 0">' + pomoSummary(f.pomo) + '. Ajuste em “Ajustes do foco”.</p>'
          : '<div style="margin-top:10px;max-width:220px"><label class="f">Meta da sessão em minutos (opcional)</label><input class="inp" type="number" min="0" max="600" id="z-goal" value="' + (f.goal || '') + '" placeholder="Sem meta"></div><label id="a-config" class="f" '+(f.goal>60?'':'hidden')+'>Escalas · minuto de foco e duração<input id="a-breaks" class="inp" value="'+(f.goal>60?Math.floor(f.goal/2)+':10':'')+'">Exemplo 40:10, 80:5. Deixe vazio para voar sem escalas.</label>') +
        '<div class="row" style="margin-top:12px"><button class="btn" data-t="start">' + oi('play') + ' Iniciar estudo</button></div></div>';
    }
    return '<h1>Cronômetro</h1>' + heroHTML() + '<div class="tiles" style="margin-top:0"><div class="tile t-blue"><div class="l">Hoje</div><div class="v" id="z-ptoday">' + hms(todaySec()) + '</div></div>' +
      '<div class="tile t-pink"><div class="l">Esta semana</div><div class="v">' + fmt(sem.min) + '</div></div><div class="tile t-mint"><div class="l">Total</div><div class="v">' + fmt(tot.min) + '</div></div></div>' +
      ctl + '<h2>Hoje por disciplina</h2><div class="panel w">' + rows + '</div>' + settingsHTML() +
      '<p class="muted" style="font-size:12px;margin-top:10px">Ao pausar ou encerrar, o tempo é salvo sozinho, separado por dia e disciplina. Se passar da meia-noite, é dividido entre os dois dias. Para lançar horas offline ou corrigir um dia, use a aba “Por dia”.</p>';
  }
  function pageSessions() {
    var U = S.ui, off = U.sessOff || 0, t = today(), mon = P.addDays(P.addDays(t, -dowOf(t)), off * 7), days = []; for (var i = 0; i < 7; i++) days.push(P.addDays(mon, i));
    var by = {}; S.logs.forEach(function (l) { by[l.date] = (by[l.date] || 0) + (l.min || 0); });
    var ss = SESS().filter(function (x) { return days.indexOf(x.date) >= 0; }), okN = ss.filter(function (x) { return x.done; }).length, bad = ss.length - okN;
    var tot = days.reduce(function (a, d) { return a + (by[d] || 0); }, 0), mx = Math.max.apply(null, days.map(function (d) { return by[d] || 0; }).concat([60]));
    var L = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
    var bars = days.map(function (d, i) { var v = by[d] || 0; return '<div class="fo-col' + (d === t ? ' today' : '') + '" title="' + dmy(d) + ': ' + fmt(v) + '"><i style="height:' + Math.round(v / mx * 100) + '%"></i><span>' + L[i] + '</span><b>' + (v ? fmt(v) : '') + '</b></div>'; }).join('');
    var list = days.slice().reverse().map(function (d) {
      var xs = ss.filter(function (x) { return x.date === d; }).sort(function (a, b) { return b.t0 - a.t0; });
      if (!xs.length && !by[d]) return '';
      return '<div class="fo-day"><div class="row" style="justify-content:space-between"><b>' + dmy(d) + (d === t ? ' · hoje' : '') + '</b><span class="muted">' + fmt(by[d] || 0) + ' estudados</span></div>' +
        (xs.map(function (x) { var a = new Date(x.t0), z = new Date(x.t1); return '<div class="fo-sess"><span class="fo-time">' + pad(a.getHours()) + ':' + pad(a.getMinutes()) + '–' + pad(z.getHours()) + ':' + pad(z.getMinutes()) + '</span>' + stag(x.subj) + '<span class="muted">' + (x.kind === 'pomo' ? 'Pomodoro ' + Math.round(x.plan / 60) + ' min' : 'Livre' + (x.plan ? ' · meta ' + Math.round(x.plan / 60) + ' min' : '')) + (x.topic ? ' · ' + esc(x.topic) : '') + '</span><b>' + fmt(x.sec / 60) + '</b><span class="tag ' + (x.done ? 'imp-baixa' : 'imp-media') + '">' + (x.done ? 'Concluída' : 'Interrompida') + '</span></div>'; }).join('') || '<div class="muted" style="font-size:12.5px;padding:4px 0">Tempo registrado sem detalhe de sessão (cronômetro antigo ou lançamento manual).</div>') + '</div>';
    }).join('') || '<div class="empty">Nenhum estudo nesta semana.</div>';
    return '<h1>Sessões</h1><div class="row" style="justify-content:space-between;margin:0 0 10px"><button class="btn sm ghost" data-t="sw" data-v="-1" aria-label="Semana anterior">' + oi('chevron-down') + '</button><b>' + dmy(days[0]) + ' a ' + dmy(days[6]) + (off === 0 ? ' · esta semana' : '') + '</b><button class="btn sm ghost" data-t="sw" data-v="1"' + (off >= 0 ? ' disabled' : '') + ' aria-label="Próxima semana">' + oi('chevron-down') + '</button></div>' +
      '<div class="tiles" style="margin-top:0"><div class="tile t-blue"><div class="l">Foco na semana</div><div class="v">' + fmt(tot) + '</div></div><div class="tile t-mint"><div class="l">Concluídas</div><div class="v">' + okN + '</div></div><div class="tile t-pink"><div class="l">Interrompidas</div><div class="v">' + bad + '</div></div><div class="tile"><div class="l">Média por dia</div><div class="v">' + fmt(tot / 7) + '</div></div></div>' +
      '<div class="panel w"><h3 style="margin:0 0 10px">Foco por dia</h3><div class="fo-cols">' + bars + '</div></div><h2>Detalhe por dia</h2><div class="panel w">' + list + '</div>' +
      '<p class="muted" style="font-size:12px;margin-top:10px">Sessões são registradas a partir desta versão. O tempo estudado antes continua nos “Registros” e nos totais.</p>';
  }

  /* ---------- modo imersivo ---------- */
  document.addEventListener('click',async function(e){
    if(!e.target.closest('#focus-screen'))return;
    try{
      if(document.fullscreenElement) await document.exitFullscreen();
      else await $('#focus').requestFullscreen();
    }catch(error){toast('Tela cheia indisponível neste navegador.');}
  });

  function renderFocus() {
    var m = T(), el = $('#focus'), on = m.active && m.open, f = FO();
    var was = el.classList.contains('on');
    el.className = on ? 'focus fo on env-' + envCur() + (m.running ? '' : ' pz') + (f.minimal?' ws-minimal':'') + (companionCurrent() !== 'pip' ? ' ws-portrait-focus' : '') : 'focus';
    if (!on) { if(document.fullscreenElement===el) document.exitFullscreen().catch(()=>{}); el.innerHTML = ''; el.removeAttribute('role'); el.removeAttribute('aria-label'); if (was) { try { var b = document.querySelector('[data-t="open"]'); if (b) b.focus(); } catch (e) {} } return; }
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Modo imersivo de foco');
    var mood = m.running ? 'run' : 'rest', p = m.pomo, brk = m.mode === 'pomo' && p && p.phase !== 'focus';
    if(brk) mood='rest';
    var ph = brk ? (p.phase === 'ready' ? '<button class="btn" data-t="nextfocus">Iniciar próximo foco</button>' : '<button class="btn" data-t="nextfocus">Pular pausa</button>') : '<button class="btn" data-t="' + (m.running ? 'pause' : 'resume') + '">' + oi(m.running ? 'pause' : 'play') + (m.running ? ' Pausar' : ' Retomar') + '</button>';
    if(m.radar?.ground)ph='<span>Retomada automática</span>';
    el.innerHTML = sceneHTML(envCur()) + '<div class="fo-top"><button class="fo-btn" data-t="min">' + oi('minimize-2') + ' Sair do imersivo</button><div class="fo-top-r">' + (document.fullscreenEnabled&&!systemFullscreen()?'<button class="fo-btn" id="focus-screen">'+(document.fullscreenElement?'Sair da tela cheia':'Tela cheia')+'</button>':'') + '<button class="fo-btn" id="ws-focus-toggle" aria-pressed="'+!!f.minimal+'">'+(f.minimal?'Ilustrado':'Minimalista')+'</button><button class="fo-btn" data-t="envnext" title="Mudar o ambiente">' + oi('trees') + ' ' + esc(envInfo(envCur()).n) + '</button></div></div>' +
      '<div class="fo-main"><div class="fo-ringw"><div class="air-window" aria-hidden="true"><i></i><i></i></div><div class="fo-char" id="fo-char" data-mood="' + mood + '" data-st="' + stageOf(evoHours()) + '" data-v="' + f.variant + '" data-c="' + f.char + '">' + charHTML(mood) + '</div></div>' +
      '<div class="fo-phase" id="fo-phase">' + esc(phaseLabel()) + '</div><div class="fo-clock" id="fo-time" aria-live="off">00:00</div><div class="fo-progress" id="fo-progress" aria-hidden="true"><span id="fo-progress-fill"></span></div><div class="fo-sub" id="fo-sub"></div>' + (m.topic ? '<div class="fo-topic">' + esc(sj(m.subj).short) + ' · ' + esc(m.topic) + '</div>' : '<div class="fo-topic">' + esc(sj(m.subj).name) + '</div>') +
      '<div class="fo-ctl">' + ph + '<button class="btn ghost" data-t="stop">Encerrar</button>' + (m.running ? '<button class="btn ghost" data-t="stopat">Parei antes</button>' : '') + '</div>' +
      '</div>';
    if(m.radar)AstraRadar.mount(el,m);
    timerUI(true);
    setTimeout(function () { var b = el.querySelector('[data-t="min"]'); if (b && !el.contains(document.activeElement)) b.focus(); }, 30);
  }
  function timerUI(force) {
    var m = T(), n = Date.now(), nl = document.querySelector('#nav a[data-p="timer"]');
    if (nl) nl.classList.toggle('live', !!m.active);
    function set(id, v) { var e = document.getElementById(id); if (e && e.textContent !== v) e.textContent = v; }
    var isPomo = m.mode === 'pomo' && m.pomo, ds = dispSec(), txt = isPomo ? mmss(ds) : hms(ds);
    set('z-psess', isPomo ? mmss(ds) : hms(sessSec())); set('z-ptoday', hms(todaySec())); set('z-phase', phaseLabel() + ' · ' + sj(m.subj).short);
    set('fo-time', isPomo ? mmss(ds) : (ds >= 3600 ? hms(ds) : mmss(ds))); set('fo-phase', phaseLabel());
    var pb = document.getElementById('z-pbar'); if (pb) pb.style.width = Math.round(progFrac() * 100) + '%';
    var fp = document.getElementById('fo-progress'), ff = document.getElementById('fo-progress-fill'); if (fp && ff) { fp.hidden = !isPomo && !(m.goal > 0); ff.style.width = Math.max(0, Math.min(100, progFrac() * 100)) + '%'; } if(fp){fp.hidden=false;fp.style.setProperty('--flight',Math.min(100,Math.max(0,(isPomo||m.goal>0?progFrac():sessSec()/3600%1)*100))+'%');fp.title=isPomo||m.goal>0?'Progresso da sessão':'Progresso da hora atual'}
    var sub = 'Hoje ' + hms(todaySec());
    if (isPomo) sub += ' · ' + (m.pomo.n) + ' bloco' + (m.pomo.n === 1 ? '' : 's') + ' concluído' + (m.pomo.n === 1 ? '' : 's');
    else if (m.goal > 0) sub += ' · meta ' + m.goal + ' min' + (sessSec() >= m.goal * 60 ? ' atingida' : '');
    else if (m.running && sessSec() >= 5400) sub += ' · que tal uma pausa?';
    set('fo-sub', m.active ? sub : '');
    ['fo-char', 'fo-hchar'].forEach(function (id) { var e = document.getElementById(id); if (!e) return; var mood = m.active ? (m.running && !(isPomo && m.pomo.phase !== 'focus') ? 'run' : 'rest') : 'idle'; if(e.dataset.mood!==mood){e.dataset.mood=mood;window.dispatchEvent(new Event('study-stage'));} });
    if(m.active&&m.radar)AstraRadar.draw(m,n,sessSec()*1000,set,hms);
    if (m.active) { var tt = (isPomo ? mmss(ds) : hms(sessSec())) + ' · ASTRA'; if (document.title !== tt) document.title = tt; } else { var title=PAGES.find(p=>p[0]===S.ui.page)[1]+' · ASTRA'; if(document.title!==title) document.title=title; }
  }
  window.__tui = timerUI;
  function advanceRadar(now){
    const m=T(),r=m.radar;if(!m.active||!r)return false;
    const before=r.ground;
    const end=AstraRadar.advance(m,now,pauseAt);
    if(end){
      const route=$('#a-solid');
      if(route){
        const dest=route.getPointAtLength(route.getTotalLength());
        route.setAttribute('stroke-dasharray','1 0');
        $('#a-air').setAttribute('transform','translate('+dest.x+' '+dest.y+')');
      }
      const landed=route?route.parentElement.outerHTML:'';
      finishSession(end);
      const duration=hms(m.sess/1000),count=r.index;
      m.active=m.open=false;m.sess=0;m.radar=null;unlock();save();render();renderFocus();
      openModal('<div class="a-ticket">ASTRA · CARTÃO DE EMBARQUE'+(landed?'<div class="a-route">'+landed+'</div>':'<i>✈</i>')+'<b>Pouso concluído</b>'+esc(sj(m.subj).name)+' · '+duration+' de foco<br>'+count+' escala(s) · Chegada '+new Date(end).toLocaleTimeString('pt-BR')+'</div><div class="mact"><button class="btn" data-a="closeModal">Concluir</button></div>');
      return true;
    }
    if(before!==r.ground){save();render();renderFocus();}
    return false;
  }
  function timerTick() {
    if(advanceRadar(Date.now()))return;
    var m = T(), n = Date.now();
    if (m.running) { m.seen = n; if (++beat % 10 === 0) save(); }
    if (!GAP && pomoStep(n)) { save(); render(); renderFocus(); return; }
    if(!document.hidden)timerUI(false);
  }
  function askGap() {
    var m = T(), d = new Date(m.seen); GAP = true;
    openModal('<h3>O cronômetro continuou rodando</h3><p>O app ficou fechado ou em segundo plano por <b>' + hms((Date.now() - m.seen) / 1000) + '</b>. Contar esse tempo como estudo?</p>' +
      '<div class="mact"><button class="btn ghost" data-t="gapcut">Só até ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + '</button><button class="btn" data-t="gapall">Contar tudo</button></div>');
  }
  function timerInit() {
    var m = T();
    if(m.radar){if(advanceRadar(Date.now()))return;}
    else if (m.running && Date.now() - (m.seen || m.start) > 600000) askGap(); else pomoStep(Date.now());
    renderFocus(); if (m.running && m.open) lock();
  }
  document.addEventListener('visibilitychange', function () {
    var m = T();
    if (document.hidden) { if (m.running) { m.seen = Date.now(); save(); } }
    else { if(advanceRadar(Date.now()))return; if (!GAP && pomoStep(Date.now())) { save(); render(); renderFocus(); } else timerUI(true); if (m.running && m.open) lock(); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var m = T(); if (m.active && m.open && !APOPEN && !$('#modal.open')) { m.open = false; save(); renderFocus(); } } });
  document.addEventListener('input', function (e) {
    var t = e.target, id = t && t.id, f;
    if (id === 'z-topic') { T().topic = t.value; return; }
    if (id === 'z-goal') { FO().goal = clampN(t.value, 0, 600, 0);
      $('#a-config').hidden=FO().goal<=60;$('#a-breaks').value=FO().goal>60?Math.floor(FO().goal/2)+':10':'';return; }
    if (/^po-(focus|short|long|every)$/.test(id)) { f = FO(); var k = id.slice(3), lim = { focus: [1, 180], short: [1, 60], long: [1, 90], every: [2, 8] }[k]; f.pomo[k] = clampN(t.value, lim[0], lim[1], FOCO_DEF.pomo[k]); save(); return; }
  });
  document.addEventListener('change', function (e) {
    var t = e.target, id = t && t.id, f = S.foco && FO();
    if (id === 'po-auto') { f.pomo.auto = t.checked; save(); }
    else if (id === 'fo-sound') { f.sound = t.checked; save(); }
    else if (id === 'fo-auto') { f.autoOpen = t.checked; save(); }
    else if (id === 'z-subjsel') { T().subj = t.value; }
  });
  document.addEventListener('toggle', function (e) { if (e.target && e.target.classList && e.target.classList.contains('fo-set')) S.ui.foSet = e.target.open; }, true);
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-t]'); if (!b) return;
    var k = b.dataset.t, m = T(), n = Date.now(), f = FO();
    if(m.radar&&advanceRadar(n))return;
    if(m.radar?.ground&&['pause','resume'].includes(k))return;
    function pause(at) { pauseAt(at || n); }
    if (k === 'start') {
      var sel = $('#z-subjsel'); if (!sel || m.active) return;
      const goal=f.mode==='pomo'?0:clampN($('#z-goal')?.value??f.goal,0,600,0);
      let stops;
      try{stops=AstraRadar.stops(goal,$('#a-breaks')?.value??(Math.floor(goal/2)+':10'))}catch(err){toast(err.message);return;}
      m.radar=goal?{index:0,ground:0,stops}:null;
      m.subj = sel.value; m.topic = ($('#z-topic') || { value: '' }).value.trim(); m.sess = 0; m.start = n; m.seen = n; m.running = true; m.active = true; m.open = f.autoOpen !== false; m.t0 = n;
      m.mode = f.mode === 'pomo' ? 'pomo' : 'free'; m.goal = m.mode === 'free' ? clampN(($('#z-goal') || { value: f.goal }).value, 0, 600, 0) : 0; f.goal = m.goal;
      if (m.mode === 'pomo') { m.pomo = { phase: 'focus', pbase: 0, n: 0, bstart: n, kind: 'short', bAt: 0, bLen: 0, cfg: JSON.parse(JSON.stringify(f.pomo)) }; } else m.pomo = null;
      try { var C = window.AudioContext || window.webkitAudioContext; if (C && !ACTX) ACTX = new C(); } catch (x) {}
      lock();
    } else if (k === 'pause') { pause(); unlock(); }
    else if (k === 'resume') { m.start = n; m.seen = n; m.running = true; if (m.pomo && m.pomo.phase === 'focus') { /* continua o mesmo bloco */ } lock(); }
    else if (k === 'nextfocus') { if (m.pomo) { startFocusBlock(n); lock(); } }
    else if (k === 'open') { m.open = true; if (m.running) lock(); }
    else if (k === 'min') m.open = false;
    else if (k === 'envnext') { var av = ENVS.filter(function (e) { return envOk(e.k); }).map(function (e) { return e.k; }); f.env = av[(av.indexOf(envCur()) + 1) % av.length]; save(); renderFocus(); return; }
    else if (k === 'gapall') { GAP = false; closeModal(); pomoStep(n); }
    else if (k === 'gapcut') { pause(m.seen); GAP = false; unlock(); closeModal(); }
    else if (k === 'mode') { f.mode = b.dataset.v === 'pomo' ? 'pomo' : 'free'; }
    else if (k === 'variant') { if (!variantOk(b.dataset.v, evoHours())) return; f.variant = b.dataset.v; }
    else if (k === 'env') { f.env = envOk(b.dataset.v) ? b.dataset.v : 'tema'; }
    else if (k === 'preset') { f.pomo.focus = +b.dataset.a1; f.pomo.short = +b.dataset.a2; f.pomo.long = +b.dataset.a3; S.ui.foSet = true; }
    else if (k === 'sw') { S.ui.sessOff = Math.min(0, (S.ui.sessOff || 0) + (+b.dataset.v)); }
    else if (k === 'stopat') {
      if (!m.running) return;
      var ldt = function (ms) { return dayStr(ms) + 'T' + pad(new Date(ms).getHours()) + ':' + pad(new Date(ms).getMinutes()); };
      openModal('<h3>Encerrar em outro horário</h3><p>Esqueceu o cronômetro ligado? Informe quando você realmente parou de estudar. O tempo depois disso não será contado.</p>' +
        '<p class="muted" style="font-size:12.5px">Este trecho começou em <b>' + dmy(dayStr(m.start)) + ' às ' + pad(new Date(m.start).getHours()) + ':' + pad(new Date(m.start).getMinutes()) + '</b>.</p>' +
        '<input class="inp" type="datetime-local" id="z-endat" min="' + ldt(m.start) + '" max="' + ldt(n) + '" value="' + ldt(n) + '"><div class="err" id="f-err"></div>' +
        '<div class="mact"><button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn" data-t="stopatok">Encerrar e salvar</button></div>');
      return;
    }
    else if (k === 'stop' || k === 'stopatok') {
      var endAt = null;
      if (k === 'stopatok') {
        if (!m.running) { closeModal(); return; }
        var ev = ($('#z-endat') || {}).value, ts = ev ? new Date(ev).getTime() : NaN;
        if (isNaN(ts)) { $('#f-err').textContent = 'Informe a data e o horário.'; return; }
        if (ts < m.start - 60000) { $('#f-err').textContent = 'Esse horário é anterior ao início deste trecho.'; return; }
        endAt = Math.min(Math.max(ts, m.start), n);
      }
      finishSession(endAt); var s = m.sess / 1000, nm = sj(m.subj).name; m.active = false; m.open = false; m.sess = 0; m.pomo = null; m.radar=null; unlock();
      save(); render(); renderFocus();
      var followUp = sessionLink(m);
      openModal('<h3>Sessão salva ✓</h3>'+ '<div class="ec-celebrate">'+charHTML()+'</div>' +'<p><b>' + hms(s) + '</b> de ' + esc(nm) + ' foram registrados. Para anotar questões e erros, edite o registro na aba “Registros”.</p><div class="mact">' + followUp + '<button class="btn ghost" data-a="closeModal">Ok</button></div>');
      return;
    } else return;
    save(); render(); renderFocus();
  });

  /* =====================================================================
     CONQUISTAS — calculadas a partir dos dados que já existem (logs, planejamento,
     sessões, simulados, redações). S.ach só guarda QUANDO cada uma foi ganha,
     para avisar uma vez. Nada aqui altera ou apaga dados de estudo.
     ===================================================================== */
  function achStats() {
    var logs = S.logs, byDay = {}, q = 0, min = 0;
    logs.forEach(function (l) { if ((l.min || 0) > 0) byDay[l.date] = (byDay[l.date] || 0) + l.min; q += l.q || 0; min += l.min || 0; });
    var {cur,best}=EstudosAdaptive.streak(Object.keys(byDay),S.plus?.daysOff,today(),P.addDays);
    var subs = {}; realCards().forEach(function (c) { var s = subs[c.subj] || (subs[c.subj] = { n: 0, d: 0 }); s.n++; if (c.status === 'done') s.d++; });
    var sd = Object.keys(subs).filter(function (k) { return subs[k].n > 0 && subs[k].d === subs[k].n; }).length;
    var ss = SESS(), pomo = ss.filter(function (x) { return x.kind === 'pomo' && x.done; }).length;
    var long2 = ss.some(function (x) { return x.sec >= 7200; }), early = ss.some(function (x) { return new Date(x.t0).getHours() < 6; }), late = ss.some(function (x) { var h = new Date(x.t0).getHours(); return h >= 22; });
    var streakOk = 0, mx = 0; ss.slice().sort(function (a, b) { return a.t0 - b.t0; }).forEach(function (x) { streakOk = x.done ? streakOk + 1 : 0; if (streakOk > mx) mx = streakOk; });
    var simDone = ((S.sim || {}).list || []).filter(function (r) { return r.status === 'done'; }).length, reds = ((S.red || {}).list || []).length;
    var h = evoHours(), px = {}; try { px = plusStats(); } catch (e) {}
    return { px: px, hours: min / 60, streak: cur, best: best, subj: sd, subjAll: Object.keys(subs).length, q: q, pomo: pomo, sess: ss.length, long2: long2, early: early, late: late, cleanRun: mx, sim: simDone, red: reds, stage: stageOf(h), look: (S.ach && S.ach.look!=null)||S.appearanceSet, vars: Object.keys(VARIANTS).filter(function (k) { return h >= VARIANTS[k].h; }).length, envs: ENVS.filter(function (e) { return h >= e.h; }).length };
  }
  function achList(st) {
    var L = [], n = function (v) { return String(v).replace('.', ','); };
    function tier(g, key, ic, goals, name, desc) { goals.forEach(function (x) { L.push({ g: g, id: key + x, ic: ic, name: name(x), desc: desc(x), cur: st[key === 'h' ? 'hours' : key === 'str' ? 'best' : key === 'sub' ? 'subj' : 'q'], goal: x }); }); }
    tier('Horas estudadas', 'h', 'clock', [1, 5, 10, 25, 50, 100, 200, 350, 500, 1000], function (x) { return x + ' h de estudo'; }, function (x) { return 'Acumule ' + x + ' horas de estudo registradas.'; });
    tier('Sequência de dias', 'str', 'flame', [3, 7, 14, 30, 60, 100], function (x) { return x + ' dias seguidos'; }, function (x) { return 'Estude ' + x + ' dias em sequência (a melhor sequência conta).'; });
    [1, 3, 5, 8].forEach(function (x) { L.push({ g: 'Disciplinas concluídas', id: 'sub' + x, ic: 'book-open-check', name: x === 1 ? 'Primeira disciplina concluída' : x + ' disciplinas concluídas', desc: 'Conclua todos os tópicos de ' + (x === 1 ? 'uma disciplina' : x + ' disciplinas') + ' do planejamento.', cur: st.subj, goal: x }); });
    if (st.subjAll > 8) L.push({ g: 'Disciplinas concluídas', id: 'suball', ic: 'graduation-cap', name: 'Todas as disciplinas', desc: 'Conclua todas as disciplinas do planejamento.', cur: st.subj, goal: st.subjAll });
    tier('Questões resolvidas', 'q', 'target', [10, 50, 100, 250, 500, 1000, 2500, 5000], function (x) { return x + ' questões'; }, function (x) { return 'Resolva ' + x + ' questões registradas.'; });
    var sp = function (id, ic, name, desc, cur, goal) { L.push({ g: 'Conquistas especiais', id: id, ic: ic, name: name, desc: desc, cur: cur, goal: goal || 1 }); };
    sp('first', 'sparkles', 'Primeiro passo', 'Registre sua primeira sessão de estudo.', st.sess || (st.hours > 0 ? 1 : 0));
    sp('pomo1', 'timer', 'Primeiro Pomodoro', 'Conclua um bloco de Pomodoro.', st.pomo);
    sp('pomo25', 'timer', 'Ritmo de foco', 'Conclua 25 blocos de Pomodoro.', st.pomo, 25);
    sp('long2', 'zap', 'Maratona saudável', 'Faça uma sessão de 2 horas ou mais.', st.long2 ? 1 : 0);
    sp('early', 'sunrise', 'Madrugador', 'Comece uma sessão antes das 6h.', st.early ? 1 : 0);
    sp('late', 'moon', 'Coruja noturna', 'Comece uma sessão depois das 22h.', st.late ? 1 : 0);
    sp('clean5', 'medal', 'Sem interrupções', 'Conclua 5 sessões seguidas sem interromper.', st.cleanRun, 5);
    sp('sim1', 'award', 'Primeiro simulado', 'Conclua um simulado.', st.sim);
    sp('red1', 'file-text', 'Primeira redação', 'Registre uma redação.', st.red);
    sp('look', 'air-sun', 'Do seu jeito', 'Personalize a aparência do app.', st.look ? 1 : 0);
    sp('pip4', 'star', 'Pip dedicado', 'Faça o Pip chegar ao estágio Dedicado.', st.stage, 4);
    sp('pip7', 'crown', 'Lenda do estudo', 'Faça o Pip chegar ao estágio Lendário.', st.stage, 7);
    sp('vars', 'trophy', 'Colecionador', 'Desbloqueie todas as variações do Pip.', st.vars, Object.keys(VARIANTS).length);
    sp('envs', 'trees', 'Explorador de ambientes', 'Desbloqueie todos os ambientes do modo imersivo.', st.envs, ENVS.length);
    var X = st.px || {}, g2 = 'Revisão e provas';
    function t2(key, ic, goals, nm, ds) { goals.forEach(function (x) { L.push({ g: g2, id: 'x' + key + x, ic: ic, name: nm(x), desc: ds(x), cur: X[key] || 0, goal: x }); }); }
    t2('rv', 'timer', [10, 50, 200], function (x) { return x + ' revisões feitas'; }, function (x) { return 'Conclua ' + x + ' revisões espaçadas.'; });
    t2('prova', 'award', [1, 5, 10], function (x) { return x === 1 ? 'Primeira prova cronometrada' : x + ' provas cronometradas'; }, function (x) { return 'Faça ' + x + ' simulado' + (x > 1 ? 's' : '') + ' no modo prova.'; });
    t2('wk', 'target', [1, 4, 12], function (x) { return x + (x === 1 ? ' semana' : ' semanas') + ' na meta'; }, function (x) { return 'Bata a meta de horas em ' + x + (x === 1 ? ' semana.' : ' semanas.'); });
    t2('dom', 'star', [10, 40, 100], function (x) { return x + ' tópicos dominados'; }, function (x) { return 'Deixe ' + x + ' tópicos do edital como dominados.'; });
    t2('notes', 'file-text', [1, 10], function (x) { return x === 1 ? 'Primeiro resumo' : x + ' resumos escritos'; }, function (x) { return 'Escreva ' + x + (x === 1 ? ' resumo de tópico.' : ' resumos de tópicos.'); });
    t2('fis', 'zap', [1, 20], function (x) { return x === 1 ? 'Primeira marca física' : x + ' marcas físicas'; }, function (x) { return 'Registre ' + x + ' resultado' + (x > 1 ? 's' : '') + ' de preparo físico.'; });
    L.forEach(function (a) { a.done = a.cur >= a.goal; a.pct = Math.min(100, Math.round(Math.min(a.cur, a.goal) / a.goal * 100)); });
    return L;
  }
  function achCheck() {
    if (!S || !S.logs) return;
    var L = achList(achStats()), first = !S.ach || typeof S.ach !== 'object', A = S.ach || (S.ach = {}), fresh_ = [];
    L.forEach(function (a) { if (a.done && A[a.id] == null) { A[a.id] = first ? 0 : Date.now(); if (!first) fresh_.push(a); } });
    if (first || fresh_.length) save();
    if (fresh_.length) {
 var seal=document.createElement('div');seal.className='air-stamp air-badge';seal.setAttribute('role','status');
 seal.innerHTML=oi('air-wings')+' Brevê desbloqueado · '+esc(fresh_[0].name)+(fresh_.length>1?' (+'+(fresh_.length-1)+')':'');
 document.body.append(seal);setTimeout(function(){seal.remove()},3200);
}
  }
  window.__ach = achCheck;
  function pageAch() {
    var st = achStats(), L = achList(st), A = S.ach || {}, got = L.filter(function (a) { return a.done; }).length, groups = [], seen = {};
    L.forEach(function (a) { if (!seen[a.g]) { seen[a.g] = []; groups.push(a.g); } seen[a.g].push(a); });
    var h = evoHours();
    var body = groups.map(function (g) {
      var xs = seen[g], nx = xs.filter(function (a) { return !a.done; })[0];
      return '<h2>' + g + ' <span class="muted" style="font-size:13px;font-weight:600">· ' + xs.filter(function (a) { return a.done; }).length + '/' + xs.length + '</span></h2><div class="ac-grid">' + xs.map(function (a) {
        var when = a.done && A[a.id] ? '<span class="muted">' + dmy(dayStr(A[a.id])) + '</span>' : '';
        return '<div class="ac' + (a.done ? ' on' : '') + (a === nx ? ' next' : '') + '"><div class="ac-ic">' + oi(a.done?'air-wings':a.ic) + '</div><div class="ac-t"><b>' + esc(a.name) + '</b><span>' + esc(a.desc) + '</span><div class="bar fo-bar"><i style="width:' + a.pct + '%"></i></div><small>' + (a.done ? 'Conquistada ' + when : (a.goal > 1 ? String(Math.floor(a.cur * 10) / 10).replace('.', ',') + ' de ' + a.goal : 'Ainda não')) + '</small></div></div>';
      }).join('') + '</div>';
    }).join('');
    return '<h1>Conquistas · Brevês</h1><div class="tiles" style="margin-top:0"><div class="tile t-blue"><div class="l">Conquistas</div><div class="v">' + got + ' de ' + L.length + '</div></div><div class="tile t-pink"><div class="l">Sequência atual</div><div class="v">' + st.streak + (st.streak === 1 ? ' dia' : ' dias') + '</div><span class="s">melhor: ' + st.best + '</span></div><div class="tile t-mint"><div class="l">Horas totais</div><div class="v">' + Math.floor(st.hours) + ' h</div></div><div class="tile"><div class="l">Questões</div><div class="v">' + st.q + '</div></div></div>' +
      '<p class="muted" style="font-size:12.5px">Ambientes e variações do Pip desbloqueiam com as horas de evolução (' + h.toFixed(1).replace('.', ',') + ' h). Elas ficam em “Ajustes do foco”.</p>' + body;
  }
  /* =====================================================================
     METAS E REVISÃO — revisão espaçada, "o que estudar hoje", caderno de erros,
     metas semanais, projeção até a prova e backup automático.
     Tudo em S.plus (campo novo, opcional). Nenhum dado existente é alterado,
     exceto "Redistribuir atrasados", que pede confirmação e pode ser desfeito.
     ===================================================================== */
  var WHY = [['atencao', 'Falta de atenção'], ['nao_sabia', 'Não sabia o conteúdo'], ['confundiu', 'Confundi conceitos'], ['interp', 'Erro de interpretação'], ['tempo', 'Falta de tempo'], ['chute', 'Chute']];
  function whyName(k) { for (var i = 0; i < WHY.length; i++) if (WHY[i][0] === k) return WHY[i][1]; return 'Sem motivo'; }
  function PL() { var p = S.plus || (S.plus = {}); p.goal = p.goal || { h: 10, q: 100 }; p.seen = p.seen || {}; p.rv = p.rv || []; p.errs = p.errs || []; p.why = p.why || {}; p.bk = p.bk || { last: 0, auto: false, lastAuto: 0 }; return p; }
  var RV_STEPS = [1, 7, 30];
  function scheduleRv(kind, ref, subj, title, base, keepPast) {
    var p = PL(), t = today();
    RV_STEPS.forEach(function (n) {
      var due = P.addDays(base, n); if (due < t && !keepPast) return;
      if (p.rv.some(function (r) { return r.kind === kind && r.ref === ref && r.n === n; })) return;
      p.rv.push({ id: uid('v'), kind: kind, ref: ref, subj: subj, title: title, due: due < t ? t : due, n: n, done: 0 });
    });
  }
  function plusSync() {
    if (!S || !S.cards) return false;
    var p = PL(), ch = false, t = today(), first = !p.init, cs = realCards(), ids = {};
    cs.forEach(function (c) {
      ids[c.id] = 1;
      if (c.status === 'done') {
        if (!p.seen[c.id]) { p.seen[c.id] = Date.now(); ch = true; var b = first ? c.date : t; if (b <= t && P.addDays(b, 30) >= t) scheduleRv('card', c.id, c.subj, c.title, b); }
      } else if (p.seen[c.id]) {
        delete p.seen[c.id]; ch = true;
        p.rv = p.rv.filter(function (r) { return !(r.kind === 'card' && r.ref === c.id && !r.done); });
      }
    });
    if (first) { p.init = 1; ch = true; }
    var n0 = p.rv.length; p.rv = p.rv.filter(function (r) { return (r.kind !== 'card' || ids[r.ref]) && (r.kind !== 'knowledge' || S.topics.some(function(t){return String(t.id)===r.ref;})); }); if (p.rv.length !== n0) ch = true;
    if (ch) save();
    return ch;
  }
  /* ----- helpers de cálculo ----- */
  function weekStart() { return P.addDays(today(), -((new Date().getDay() + 6) % 7)); }
  function overdue() { return pendingPlan('late'); }
  function paceMin() { var t = today(), a = agg(logsIn(P.addDays(t, -13), t)); return a.min / 14; }
  function subjName(k) { return (SUBJ[k] || {}).name || k; }
  function subjOpts(sel) { return ALLS.map(function (s) { return '<option value="' + s.k + '"' + (sel === s.k ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join(''); }
  function bkInfo() {
    var p = PL(), days = p.bk.last ? Math.floor((Date.now() - p.bk.last) / 864e5) : null;
    return { days: days, stale: S.logs.length + realCards().filter(function (c) { return c.status === 'done'; }).length > 0 && (days == null || days >= 7) };
  }
  function bkBanner() {
    var b = bkInfo(); if (!b.stale) return '';
    return '<div class="panel w pl-warn"><div class="row" style="justify-content:space-between;gap:10px"><span>' + oi('shield') + (b.days == null ? ' Você ainda não fez nenhum backup.' : ' Faz ' + b.days + ' dias desde o último backup.') + '</span><span class="row" style="gap:6px"><button class="btn sm" data-a="export">Exportar agora</button><button class="btn sm ghost" data-pt="plus" data-v="bkp">Automático</button></span></div></div>';
  }
  /* ----- revisões ----- */
  function rvDue() { var t = today(); return PL().rv.filter(function (r) { return !r.done && r.due <= t; }).sort(function (a, b) { return a.due < b.due ? -1 : 1; }); }
  function rvNote(r) { if (r.kind !== 'card') return ''; var c = S.cards.filter(function (x) { return x.id === r.ref; })[0]; var n = c && c.topicId ? noteOf(c.topicId) : ''; return n.length > 160 ? n.slice(0, 160) + '…' : n; }
  function rvRow(r) {
    var late = r.due < today();
    return '<div class="lcard pl-rv"><label class="row" style="gap:10px;align-items:flex-start"><input type="checkbox" data-x="rvdone" data-id="' + r.id + '"><span><b>' + esc(r.title) + '</b>' + (rvNote(r) ? '<br><span style="font-size:12px">' + esc(rvNote(r)) + '</span>' : '') + '<br><span class="muted" style="font-size:12px">' + (r.kind === 'err' ? 'Erro · ' : '') + esc(subjName(r.subj)) + ' · revisão de ' + r.n + ' dia' + (r.n > 1 ? 's' : '') + (late ? ' · atrasada desde ' + dmy(r.due) : '') + '</span></span></label></div>';
  }
  function rvBlock() {
    var d = rvDue(), up = PL().rv.filter(function (r) { return !r.done && r.due > today() && r.due <= P.addDays(today(), 7); }).length;
    return '<div class="panel w"><h3 style="margin:0 0 4px">Revisões de hoje <span class="muted" style="font-weight:500;font-size:13px">· ' + d.length + '</span></h3><p class="muted" style="font-size:12.5px;margin:0 0 10px">Ao concluir um tópico, ele volta em 1, 7 e 30 dias para fixar.' + (up ? ' Nos próximos 7 dias: ' + up + '.' : '') + '</p>' +
      (d.slice(0, 12).map(rvRow).join('') || '<div class="empty">Nenhuma revisão pendente. Conclua tópicos no planejamento para gerar revisões.</div>') + (d.length > 12 ? '<p class="muted" style="font-size:12px">+ ' + (d.length - 12) + ' revisões</p>' : '') + '</div>';
  }
  /* ----- metas ----- */
  function goalHTML() {
    var p = PL(), g = p.goal, ws = weekStart(), t = today(), k = (new Date().getDay() + 6) % 7, a = agg(logsIn(ws, t)), h = a.min / 60;
    const available=Array.from({length:7},(_,i)=>P.addDays(ws,i)).filter(d=>!isRest(d));
    const fraction=available.filter(d=>d<=t).length/Math.max(1,available.length);
    var ph = Math.min(100, Math.round(h / g.h * 100)), pq = Math.min(100, g.q ? Math.round(a.q / g.q * 100) : 100), expH = g.h * fraction, expQ = g.q * fraction;
    var missed = 0; for (var i = 0; i < k; i++) { if (!isRest(P.addDays(ws,i)) && !agg(logsIn(P.addDays(ws, i), P.addDays(ws, i))).min) missed++; }
    var rest = available.filter(d=>d>t).length, needH = Math.max(0, g.h - h), msg;
    if(isRest(t)) msg='Hoje é dia de descanso. A meta semanal continua a mesma.';
    else if (h >= g.h && a.q >= g.q) msg = 'Meta da semana batida. Parabéns!';
    else if (h + 0.01 >= expH) msg = 'Você está no ritmo' + (needH > 0 ? '. Faltam ' + (needH).toFixed(1).replace('.', ',') + ' h' + (rest > 0 ? ', ou ' + (needH / rest).toFixed(1).replace('.', ',') + ' h por dia até domingo' : '') + '.' : '.');
    else msg = 'Abaixo do ritmo em ' + (expH - h).toFixed(1).replace('.', ',') + ' h. ' + (rest > 0 ? 'Para fechar a semana: ' + (needH / rest).toFixed(1).replace('.', ',') + ' h por dia até domingo.' : 'Hoje é o último dia de estudo previsto na semana.');
    var od = overdue().length, un = PL().undo;
    return '<div id="pl-goal"><div class="panel w"><div class="fgrid"><div><label class="f">Meta de horas por semana</label><input class="inp" id="pl-gh" type="number" min="1" max="100" step="0.5" value="' + g.h + '" data-xc="goal"></div><div><label class="f">Meta de questões por semana</label><input class="inp" id="pl-gq" type="number" min="0" max="2000" step="10" value="' + g.q + '" data-xc="goal"></div></div></div>' +
      '<div class="panel w"><h3 style="margin:0 0 10px">Esta semana</h3>' +
      '<div class="row" style="justify-content:space-between"><span>Horas: <b>' + h.toFixed(1).replace('.', ',') + ' de ' + g.h + '</b></span><span class="muted">esperado até hoje: ' + expH.toFixed(1).replace('.', ',') + ' h</span></div><div class="bar fo-bar"><i style="width:' + ph + '%"></i></div>' +
      '<div class="row" style="justify-content:space-between;margin-top:10px"><span>Questões: <b>' + a.q + ' de ' + g.q + '</b></span><span class="muted">esperado: ' + Math.round(expQ) + '</span></div><div class="bar fo-bar"><i style="width:' + pq + '%"></i></div>' +
      '<p style="margin:12px 0 0">' + esc(msg) + (missed ? ' Você ficou ' + missed + ' dia' + (missed > 1 ? 's' : '') + ' sem estudar nesta semana.' : '') + '</p></div>' +
      '<div class="panel w"><h3>Ajustar o plano</h3><div class="row"><label for="adaptive-limit">Limite diário em minutos</label><input class="inp" type="number" required min="15" max="720" value="'+guidance().limit+'" id="adaptive-limit"><button class="btn sm ghost" id="apply-limit">Salvar limite</button></div><p class="muted" style="font-size:12.5px;margin:0 0 10px">' + (od ? 'Há ' + od + ' tópicos atrasados. Você pode redistribuí-los nos próximos 90 dias, até a véspera da prova, respeitando o limite diário. É possível desfazer.' : 'Nenhum tópico atrasado.') + '</p><div class="row" style="gap:8px">' +
      (od ? '<button class="btn sm" data-x="resched">Redistribuir atrasados</button>' : '') + (un && Object.keys(un).length ? '<button class="btn sm ghost" data-x="unresched">Desfazer última redistribuição</button>' : '') + '</div></div></div>';
  }
  function guidance(){
    PL();
    return EstudosAdaptive.analyze(S,today(),weekStart(),dayDiff(S.exam,today()));
  }
  function adaptiveToday(){
    const m=guidance(), days=dayDiff(S.exam,today());
    if(m.resting)return '<section class="panel w advice"><h3>Hoje é dia de descanso</h3><p>Sem meta diária. Sua sequência fica pausada e os registros são mantidos.</p></section>';
    if(days<=0)return '<section class="panel w advice"><h3>'+(days===0?'Hoje é a prova':'Prova encerrada')+'</h3>Atualize a data da prova para calcular as próximas metas.</section>';
    const metric=(n,t)=>'<div><strong>'+n+'</strong><small>'+t+'</small></div>';
    let available=m.budget-m.review, rows='';
    for(const c of m.next){
      if(available<=0)break;
      const n=Math.min(available,c.min||60);
      rows+='<div class="rank"><span><b>'+esc(subjName(c.subj))+'</b><br>'+esc(c.title)+'</span><b>'+n+' min</b></div>';
      available-=n;
    }
    return '<section class="panel w advice"><h3>'+(m.final?'Reta final · '+days+(days===1?' dia':' dias')+' para a prova':'Plano de hoje')+'</h3>'+
      '<p>Meta restante com base na semana, nos registros e no limite de '+m.limit+' min por dia.</p>'+
      '<div class="brief">'+metric(m.budget+' min','Tempo sugerido')+metric(m.review+' min','Desse tempo para revisão')+metric(m.questions,'Questões sugeridas')+'</div>'+
      (m.review?'<p>Comece pelas revisões pendentes ('+m.due+') e pelos erros recorrentes.</p>':'')+
      (m.required>m.budget?'<p>O ritmo necessário supera o limite de hoje. Ajuste a meta semanal se precisar.</p>':'')+
      (m.budget===0&&m.required===0?'<p>Meta de tempo da semana concluída.</p>':'')+
      rows+(rows?'<p><small>Prioridade por incidência, atraso e taxa de erros. Os blocos sugeridos não alteram o calendário.</small></p>':'')+
      '<div class="row"><button class="btn sm" data-pt="plus" data-v="meta">Ajustar plano</button><button class="btn sm ghost" data-pt="plus" data-v="erros">Revisar erros</button></div></section>';
  }
  function diagnostics(){
    const rows=guidance().ranking;
    const best=rows.find(r=>r.total>=3&&r.rate<70);
    const intro=best?'Priorize '+esc(best.title)+' em '+esc(subjName(best.subj))+'. Refaça os erros antes da próxima série.':
      rows.length?'Nenhum assunto com pelo menos 3 respostas ficou abaixo de 70% de acertos.':'Responda questões para ver seu desempenho por assunto.';
    return '<section class="panel w advice"><h3>Diagnóstico por assunto</h3><p>'+intro+'</p>'+
      rows.map((r,i)=>(i===4?'<details><summary>Ver demais assuntos</summary>':'')+
        '<div class="rank"><span>'+esc(subjName(r.subj))+' · '+esc(r.title)+'<br><small>'+r.correct+' de '+r.total+' acertos · '+(r.total<3?'Amostra pequena':r.rate>=85?'Bom desempenho':r.rate>=70?'Em consolidação':'Revisar')+'</small></span><b>'+r.rate+'%</b><progress aria-label="Acertos" value="'+r.correct+'" max="'+r.total+'"></progress></div>').join('')+
      (rows.length>4?'</details>':'')+'</section>';
  }
  function practiceBlock(){
    const rows=guidance().ranking.filter(r=>r.errors);
    const byId=new Map();
    for(const a of ANS())if(!a.ok && a.qs?.k && Array.isArray(a.qs.alts) && a.qs.alts.every(x=>x && x.t && !x.f) && a.qs.alts.some(x=>x.l===a.qs.k))byId.set(a.qid||a.id,a);
    const pool=[...byId.values()].sort((a,b)=>(PL().drills?.[a.id]?.at||0)-(PL().drills?.[b.id]?.at||0));
    const q=pool[0];
    return '<section class="panel w advice"><h3>Treino de erros</h3>'+
      (rows.length?'<p>Mais erros em questões: '+rows.slice(0,3).map(r=>esc(subjName(r.subj))+' · '+esc(r.title)+' ('+r.errors+')').join(', ')+'.</p>':'')+
      (q?'<p><small>'+pool.length+' questões disponíveis · primeiro as menos recentes no treino. O resultado original é preservado.</small></p><b>'+esc(q.topic||subjName(q.subj))+'</b><p>'+esc(q.qs.txt)+'</p><p>'+esc(q.qs.intro)+'</p>'+
        q.qs.alts.map((x,i)=>'<button class="btn ghost practice" data-drill="'+esc(q.id)+'" data-choice="'+i+'">'+esc(x.l)+' · '+esc(x.t||'Alternativa visual')+'</button>').join('')+
        '<p role="status" id="drill-result"></p><button class="btn sm" data-pt="plus" data-v="erros" id="next-drill" hidden>Continuar treino</button>':
        '<p>Questões erradas com alternativas em texto e gabarito salvos aparecerão aqui.</p>')+'</section>';
  }
  document.addEventListener('click',function(e){
    const b=e.target.closest('[data-drill]');
    if(b){
      const a=ANS().find(x=>x.id===b.dataset.drill);
      if(!a)return;
      const correct=a.qs.alts[+b.dataset.choice].l===a.qs.k;
      const p=PL();p.drills=p.drills||{};
      p.drills[a.id]={at:Date.now(),correct};save();
      document.querySelectorAll('[data-drill]').forEach(el=>el.disabled=true);
      $('#drill-result').textContent=correct?'Acertou!':'Confira o gabarito: '+a.qs.k+'.';
      $('#next-drill').hidden=false;
    }
    if(e.target.closest('#apply-limit')){
      const input=$('#adaptive-limit');
      if(!input.reportValidity())return;
      PL().dailyLimit=input.valueAsNumber;save();render();toast('Limite atualizado.');
    }
  });
  let proposed=null;
  function planPreview(limit){
    const date=today(),model=guidance();
    model.limit=limit;
    const {moves,left}=EstudosAdaptive.schedule(model,date,S.exam,P.addDays);
    const snapshot=JSON.stringify([date,S.exam,limit,moves.map(({card,day})=>[card.id,card.date,card.title,card.subj,card.min,day]),left.map(c=>c.id)]);
    return {moves,left,limit,snapshot};
  }
  function previewSchedule(limit=guidance().limit){
    proposed=planPreview(limit);
    const {moves,left}=proposed;
    const label=c=>esc(subjName(c.subj))+' · '+esc(c.title)+' ('+(Number(c.min)||60)+' min)';
    const grouped=new Map();
    for(const {card,day} of moves){
      if(!grouped.has(day))grouped.set(day,[]);
      grouped.get(day).push(card);
    }
    const rows=[...grouped.keys()].sort().map(day=>{
      const cards=grouped.get(day);
      const minutes=[...cardsOfDate(day).filter(c=>!c.event&&c.status!=='done'),...cards].reduce((n,c)=>n+(Number(c.min)||60),0);
      return '<h4>'+dmy(day)+' · '+minutes+' de '+limit+' min</h4>'+cards.map(c=>'<p>'+label(c)+' · antes '+ddmm(c.date)+'</p>').join('');
    }).join('');
    openModal('<section class="plan-notes"><h3>Prévia da redistribuição</h3><div class="plan-options">'+
      '<label for="plan-limit">Limite diário (min)</label><input class="inp" id="plan-limit" type="number" required min="15" max="720" value="'+limit+'">'+
      '<button class="btn sm ghost" id="plan-recalculate">Recalcular</button></div>'+
      '<p>De amanhã até a véspera da prova ('+dmy(S.exam)+'), respeitando a agenda e os dias de descanso.</p>'+
      '<div id="plan-summary"><b>'+moves.length+' para reagendar · '+left.length+' sem vaga</b></div>'+
      '<div class="plan-list">'+rows+(left.length?'<details><summary>Permanecem nas datas originais ('+left.length+')</summary>'+left.map(c=>'<p>'+dmy(c.date)+' · '+label(c)+'</p>').join('')+'</details>':'')+'</div>'+
      '<div class="mact"><button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn" data-a="doResched" '+(moves.length?'':'disabled')+'>Aplicar datas</button></div></section>');
    const input=$('#plan-limit');
    input.oninput=()=>{
      $('#modal [data-a=doResched]').disabled=true;
      $('#plan-summary').textContent='Recalcule a prévia para usar o novo limite.';
      $('.plan-list').hidden=true;
    };
    $('#plan-recalculate').onclick=()=>{if(input.reportValidity())previewSchedule(input.valueAsNumber);};
  }
  function resched(){
    if(!proposed?.moves.length||!$('#plan-limit')?.reportValidity())return;
    const current=planPreview($('#plan-limit').valueAsNumber);
    if(current.snapshot!==proposed.snapshot){previewSchedule(current.limit);return;}
    const previous=PL().undo, undo=Object.create(null),next=new Map();
    for(const {card,day} of current.moves){
      const order=next.get(day)??nextPlanOrder(day);
      next.set(day,order+1);
      undo[card.id]={date:card.date,order:card.order,movedTo:day};
      card.date=day;card.order=order;
    }
    PL().undo=undo;save();
    if(SAVEERR){
      for(const {card} of current.moves){card.date=undo[card.id].date;card.order=undo[card.id].order;}
      PL().undo=previous;return;
    }
    proposed=null;closeModal();render();toast('Datas atualizadas. Você pode desfazer em Metas.');
  }
  function unresched(){
    const undo=PL().undo||{},rollback=[];
    for(const card of S.cards){
      const old=undo[card.id];
      if(!old||card.status==='done'||(old.movedTo&&old.movedTo!==card.date))continue;
      rollback.push({card,date:card.date,order:card.order});
      card.date=old.date;card.order=old.order;
    }
    PL().undo=null;save();
    if(SAVEERR){
      for(const {card,date,order} of rollback){card.date=date;card.order=order;}
      PL().undo=undo;
    }
  }
  /* ----- projeção ----- */
  function projBlock() {
    var t = today(), cs = realCards(), rest = cs.filter(function (c) { return c.status !== 'done'; }), rm = rest.reduce(function (a, c) { return a + (c.min || 0); }, 0), tm = cs.reduce(function (a, c) { return a + (c.min || 0); }, 0);
    var dl = Math.max(1, dayDiff(S.exam, t)), pace = paceMin(), need = rm / dl, cap = pace * dl, cov = rm ? Math.min(100, Math.round(cap / rm * 100)) : 100;
    var fin = pace > 0 && rm ? P.addDays(t, Math.ceil(rm / pace)) : null, ok = rm === 0 || (pace > 0 && cap >= rm), hm = function (m) { return Math.floor(m / 60) + 'h' + pad(Math.round(m % 60)); };
    var msg = !rm ? 'Você concluiu todo o conteúdo planejado.' : (pace <= 0 ? 'Sem estudo nos últimos 14 dias, então não há ritmo para projetar. Para terminar até a prova, você precisaria de ' + hm(need) + ' por dia.' :
      (ok ? 'No ritmo atual (' + hm(pace) + ' por dia), você termina o conteúdo por volta de ' + dmy(fin) + ', antes da prova.' : 'No ritmo atual (' + hm(pace) + ' por dia), você cobriria cerca de ' + cov + '% do que falta. Para terminar até a prova, precisaria de ' + hm(need) + ' por dia (' + (need / Math.max(pace, 1)).toFixed(1).replace('.', ',') + '× o ritmo atual).'));
    var subs = P.SUBJECTS.map(function (s) {
      var l = cs.filter(function (c) { return c.subj === s.k; }), r = l.filter(function (c) { return c.status !== 'done'; }), rmin = r.reduce(function (a, c) { return a + (c.min || 0); }, 0), pct = l.length ? Math.round((l.length - r.length) / l.length * 100) : 0;
      return { s: s, pct: pct, rmin: rmin, n: l.length };
    }).filter(function (x) { return x.n; }).sort(function (a, b) { return a.pct - b.pct; });
    return '<div class="tiles" style="margin-top:0"><div class="tile t-blue"><div class="l">Falta estudar</div><div class="v">' + hm(rm) + '</div><span class="s">de ' + hm(tm) + ' no plano</span></div><div class="tile ' + (ok ? 't-mint' : 't-pink') + '"><div class="l">Ritmo atual</div><div class="v">' + hm(pace) + '/dia</div><span class="s">média dos últimos 14 dias</span></div><div class="tile t-yellow"><div class="l">Necessário</div><div class="v">' + hm(need) + '/dia</div><span class="s">' + dl + ' dias até a prova</span></div><div class="tile"><div class="l">Cobertura prevista</div><div class="v">' + (rm ? cov + '%' : '100%') + '</div></div></div>' +
      '<div class="panel w"><p style="margin:0">' + esc(msg) + '</p></div><div class="panel w"><h3 style="margin:0 0 10px">Por disciplina</h3>' + subs.map(function (x) {
        return '<div style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><span>' + esc(x.s.name) + '</span><span class="muted">' + x.pct + '% · faltam ' + hm(x.rmin) + '</span></div><div class="bar fo-bar"><i style="width:' + x.pct + '%"></i></div></div>';
      }).join('') + '</div>';
  }
  /* ----- caderno de erros ----- */
  function errItems() {
    var p = PL(), L = [];
    ANS().forEach(function (a) { if (!a.ok) L.push({ key: a.id, src: 'q', date: a.date, subj: a.subj, topic: a.topic, why: p.why[a.id] || '', note: a.qs && a.qs.txt ? String(a.qs.txt).slice(0, 140) : '' }); });
    p.errs.forEach(function (e) { L.push({ key: e.id, src: 'm', date: e.date, subj: e.subj, topic: e.topic, why: e.why, note: e.note }); });
    return L.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  }
  function countBy(L, f) { var m = {}; L.forEach(function (x) { var k = f(x); m[k] = (m[k] || 0) + 1; }); return Object.keys(m).map(function (k) { return [k, m[k]]; }).sort(function (a, b) { return b[1] - a[1]; }); }
  function barList(rows, total) { return rows.map(function (r) { return '<div style="margin-bottom:8px"><div class="row" style="justify-content:space-between"><span>' + esc(r[0]) + '</span><span class="muted">' + r[1] + '</span></div><div class="bar fo-bar"><i style="width:' + Math.round(r[1] / total * 100) + '%"></i></div></div>'; }).join(''); }
  function errBlock() {
    var L = errItems(), p = PL(), wo = function (sel) { return '<option value="">Motivo…</option>' + WHY.map(function (w) { return '<option value="' + w[0] + '"' + (sel === w[0] ? ' selected' : '') + '>' + w[1] + '</option>'; }).join(''); };
    var form = '<div class="panel w"><h3 style="margin:0 0 10px">Registrar um erro</h3><div class="fgrid"><div><label class="f">Disciplina</label><select class="inp" id="pe-s">' + subjOpts('LP') + '</select></div><div><label class="f">Assunto</label><input class="inp" id="pe-t" placeholder="Ex.: Crase"></div><div><label class="f">Motivo</label><select class="inp" id="pe-w">' + wo('') + '</select></div><div><label class="f">Anotação (opcional)</label><input class="inp" id="pe-n" placeholder="O que eu deveria lembrar?"></div></div><div class="row" style="margin-top:10px"><button class="btn" data-x="erradd">Salvar e agendar revisões</button></div><p class="muted" style="font-size:12px;margin:8px 0 0">Os erros das questões que você responde na aba Questões entram aqui sozinhos. Você só escolhe o motivo.</p></div>';
    var withWhy = L.filter(function (x) { return x.why; });
    var pat = L.length ? '<div class="panel w"><h3 style="margin:0 0 10px">Padrões</h3><div class="ac-grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))"><div><b>Por motivo</b><div style="margin-top:8px">' + (withWhy.length ? barList(countBy(withWhy, function (x) { return whyName(x.why); }), withWhy.length) : '<span class="muted">Escolha o motivo dos erros para ver o padrão.</span>') + '</div></div><div><b>Por disciplina</b><div style="margin-top:8px">' + barList(countBy(L, function (x) { return subjName(x.subj); }).slice(0, 5), L.length) + '</div></div><div><b>Assuntos que mais erro</b><div style="margin-top:8px">' + barList(countBy(L.filter(function (x) { return x.topic; }), function (x) { return x.topic; }).slice(0, 5), L.length) + '</div></div></div></div>' : '';
    var sch = {}; p.rv.forEach(function (r) { if (r.kind === 'err') sch[r.ref] = 1; });
    var list = '<div class="panel w"><h3 style="margin:0 0 10px">Meus erros <span class="muted" style="font-weight:500;font-size:13px">· ' + L.length + '</span></h3>' + (L.slice(0, 40).map(function (x) {
      return '<div class="lcard"><div class="t"><span>' + esc(subjName(x.subj)) + (x.topic ? ' · ' + esc(x.topic) : '') + '</span><span class="muted">' + dmy(x.date) + '</span></div>' + (x.note ? '<div class="muted" style="font-size:12px;margin:2px 0 6px">' + esc(x.note) + '</div>' : '') + '<div class="row" style="gap:8px"><select class="inp" style="max-width:220px" data-xc="errwhy" data-id="' + x.key + '" data-src="' + x.src + '">' + wo(x.why) + '</select>' +
        '<button class="btn sm ghost" data-f="error-card" data-src="'+x.src+'" data-id="'+esc(x.key)+'">Criar card</button>'+(sch[x.key] ? '<span class="muted" style="font-size:12px">Revisão agendada</span>' : '<button class="btn sm ghost" data-x="errrev" data-id="' + x.key + '">Agendar revisão</button>') + (x.src === 'm' ? '<button class="btn sm ghost" data-x="errdel" data-id="' + x.key + '">Excluir</button>' : '') + '</div></div>';
    }).join('') || '<div class="empty">Nenhum erro registrado ainda.</div>') + '</div>';
    return form + pat + list;
  }
  /* ----- backup ----- */
  var BKSUP = typeof window.showSaveFilePicker === 'function';
  function idb(mode, fn) { return new Promise(function (res, rej) { var o = indexedDB.open(window.StudyProfiles.key('estudos_bk'), 1); o.onupgradeneeded = function () { o.result.createObjectStore('h'); }; o.onerror = function () { rej(o.error); }; o.onsuccess = function () { var tx = o.result.transaction('h', mode), r = fn(tx.objectStore('h')); tx.oncomplete = function () { res(r && r.result); }; tx.onerror = function () { rej(tx.error); }; }; }); }
  var BKNEED = false;
  function bkWrite(h) {
    return h.createWritable().then(function (w) { return w.write(JSON.stringify(S, null, 1)).then(function () { return w.close(); }); }).then(function () { var b = PL().bk; b.last = b.lastAuto = Date.now(); save(); BKNEED = false; });
  }
  function bkAuto(force) {
    var b = PL().bk; if (!BKSUP || !b.auto || (!force && Date.now() - b.lastAuto < 864e5)) return;
    idb('readonly', function (s) { return s.get('file'); }).then(function (h) {
      if (!h) return; return h.queryPermission({ mode: 'readwrite' }).then(function (p) { if (p === 'granted') return bkWrite(h); BKNEED = true; });
    }).catch(function () {});
  }
  function bkBlock() {
    var p = PL(), b = bkInfo(), when = p.bk.last ? new Date(p.bk.last).toLocaleString('pt-BR') : 'nunca';
    return window.EstudosCloud.panel() + '<div class="panel w"><h3 style="margin:0 0 6px">Backup dos dados</h3><p class="muted" style="font-size:12.5px;margin:0 0 10px">Seu progresso também é salvo neste navegador. Se o cache for limpo ou o navegador reinstalado, eles somem. Último backup: <b>' + when + '</b>.</p><div class="row" style="gap:8px"><button class="btn sm" data-a="export">Exportar agora</button><button class="btn sm ghost" data-a="import">Importar backup</button></div></div>' +
      '<div class="panel w"><h3 style="margin:0 0 6px">Backup automático em arquivo</h3>' + (BKSUP ? '<p class="muted" style="font-size:12.5px;margin:0 0 10px">Escolha um arquivo, de preferência dentro de uma pasta sincronizada (Google Drive, OneDrive, Dropbox). O app o atualiza sozinho uma vez por dia, quando você o abre. Isso também serve para levar o progresso entre computadores: importe o arquivo no outro.</p><div class="row" style="gap:8px">' +
        '<button class="btn sm" data-x="bkchoose">' + (p.bk.auto ? 'Trocar arquivo' : 'Escolher arquivo') + '</button>' + (p.bk.auto ? '<button class="btn sm ghost" data-x="bkrun">Salvar agora</button><button class="btn sm ghost" data-x="bkoff">Desativar</button>' : '') + '</div>' + (p.bk.auto ? '<p class="muted" style="font-size:12px;margin:8px 0 0">Ativo. Última gravação automática: ' + (p.bk.lastAuto ? new Date(p.bk.lastAuto).toLocaleString('pt-BR') : 'ainda não') + (BKNEED ? '. O navegador pede uma autorização: toque em “Salvar agora”.' : '.') + '</p>' : '') :
        '<p class="muted" style="font-size:12.5px;margin:0">Este navegador não permite gravar arquivos automaticamente (isso funciona no Chrome e no Edge para computador). Aqui, faça a exportação manual uma vez por semana; o app avisa quando passar disso.</p>') + '</div>' + (b.stale ? bkBanner() : '');
  }
  /* ----- página e home ----- */
  function pagePlus() {
    var T = TABS(); if (['hoje', 'meta', 'proj', 'edital', 'sim', 'erros', 'fis', 'hor', 'bkp', 'fluxo', 'knowledge'].indexOf(T.plus) < 0) T.plus = 'hoje'; plusSync();
    var body = T.plus === 'knowledge' ? knowledgePage() : T.plus === 'fluxo' ? workflowPage() : T.plus === 'hoje' ? adaptiveToday() + bkBanner() + (isRest(today())?'':finalBlock()+fcBlock()+rvBlock()) : T.plus === 'meta' ? goalHTML() : T.plus === 'proj' ? projBlock() : T.plus === 'edital' ? edital() : T.plus === 'sim' ? provaPage() : T.plus === 'erros' ? practiceBlock() + errBlock() : T.plus === 'fis' ? fisPage() : T.plus === 'hor' ? horPage() : bkBlock() + ntBlock();
    return '<h1>Metas e revisão</h1>' + segHTML('plus', [['hoje', 'Hoje'], ['fluxo', 'Fluxo de estudo'], ['knowledge', 'Conhecimento'], ['meta', 'Metas'], ['proj', 'Projeção'], ['edital', 'Edital'], ['sim', 'Prova'], ['erros', 'Erros'], ['fis', 'Físico'], ['hor', 'Horários'], ['bkp', 'Backup']]) + body;
  }
  window.__plus = plusSync;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-x]'); if (!b) return;
    var x = b.dataset.x, p = PL(), id = b.dataset.id;
    if (x === 'rvdone') { p.rv.forEach(function (r) { if (r.id === id) r.done = Date.now(); }); save(); setTimeout(render, 220); }
    else if (x === 'resched') previewSchedule();
    else if (x === 'unresched') { unresched(); render(); if(!SAVEERR)toast('Datas restauradas.'); }
    else if (x === 'erradd') {
      var s = $('#pe-s').value, t = $('#pe-t').value.trim(), w = $('#pe-w').value, n = $('#pe-n').value.trim(); if (!t && !n) { toast('Escreva o assunto ou uma anotação.'); return; }
      var er = { id: uid('e'), date: today(), subj: s, topic: t, why: w, note: n }; p.errs.push(er); scheduleRv('err', er.id, s, (t || 'Erro') + (n ? ' — ' + n : ''), today(), true); save(); render(); toast('Erro salvo. Revisões em 1, 7 e 30 dias.');
    }
    else if (x === 'errrev') {
      var it = errItems().filter(function (y) { return y.key === id; })[0]; if (!it) return;
      scheduleRv('err', id, it.subj, (it.topic || 'Questão errada') + (it.note ? ' — ' + it.note.slice(0, 80) : ''), today(), true); save(); render(); toast('Revisões agendadas.');
    }
    else if (x === 'errdel') { p.errs = p.errs.filter(function (y) { return y.id !== id; }); p.rv = p.rv.filter(function (r) { return r.ref !== id; }); save(); render(); }
    else if (x === 'bkchoose') {
      window.showSaveFilePicker({ suggestedName: 'estudos-backup.json', types: [{ description: 'Backup ASTRA', accept: { 'application/json': ['.json'] } }] }).then(function (h) {
        return idb('readwrite', function (s) { return s.put(h, 'file'); }).then(function () { p.bk.auto = true; return bkWrite(h); });
      }).then(function () { render(); toast('Backup automático ativado.'); }).catch(function () {});
    }
    else if (x === 'bkrun') { bkAuto(true); setTimeout(render, 400); }
    else if (x === 'bkoff') { p.bk.auto = false; save(); render(); }
  });
  document.addEventListener('change', function (e) {
    var b = e.target.closest && e.target.closest('[data-xc]'); if (!b) return; var p = PL();
    if (b.dataset.xc === 'goal') {
      p.goal.h = Math.min(100, Math.max(1, +$('#pl-gh').value || 10)); p.goal.q = Math.min(2000, Math.max(0, +$('#pl-gq').value || 0)); save();
      var box = $('#pl-goal'); if (box) { var tmp = document.createElement('div'); tmp.innerHTML = goalHTML(); box.replaceWith(tmp.firstChild); }
    } else if (b.dataset.xc === 'errwhy') {
      if (b.dataset.src === 'q') p.why[b.dataset.id] = b.value; else p.errs.forEach(function (y) { if (y.id === b.dataset.id) y.why = b.value; }); save();
    }
  });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') bkAuto(false); });
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
  setTimeout(function () { bkAuto(false); dailyCopy(); }, 3000);
  setInterval(dailyCopy,3600000);
  /* =====================================================================
     METAS E REVISÃO 2 — mapa do edital, simulado cronometrado, reta final,
     preparo físico, horários, avisos e anotações por tópico.
     ===================================================================== */
  function noteOf(tid) { return (PL().notes || {})[tid] || ''; }
  function topicState(t) {
    var cs = topicCards(t), dn = cs.filter(function (c) { return c.status === 'done'; }).length, A = ANS().filter(function (a) { return a.subj === t.subj && a.topic === t.title; }), ok = A.filter(function (a) { return a.ok; }).length, acc = A.length ? Math.round(ok / A.length * 100) : null;
    var rv30 = PL().rv.some(function (r) { return r.kind === 'card' && r.n === 30 && r.done && cs.some(function (c) { return c.id === r.ref; }); });
    var all = cs.length > 0 && dn === cs.length, s;
    if (A.length >= 3 && acc < 60) s = 1; else if (all && ((A.length >= 5 && acc >= 75) || rv30)) s = 4; else if (all) s = 3; else if (dn > 0) s = 2; else s = 0;
    return { s: s, acc: acc, n: A.length, dn: dn, tot: cs.length };
  }
  var HM = ['Não visto', 'Ponto fraco', 'Em estudo', 'Visto', 'Dominado'];
  function edital() {
    var ks = P.SUBJECTS.filter(function (s) { return s.k !== 'SIM'; }), tot = [0, 0, 0, 0, 0];
    var body = ks.map(function (s) {
      var tp = S.topics.filter(function (t) { return t.subj === s.k; }); if (!tp.length) return '';
      var st = tp.map(function (t) { return [t, topicState(t)]; }), d = st.filter(function (x) { return x[1].s === 4; }).length;
      st.forEach(function (x) { tot[x[1].s]++; });
      return '<div class="panel w"><div class="row" style="justify-content:space-between"><b>' + esc(s.name) + '</b><span class="muted">' + d + ' de ' + tp.length + ' dominados</span></div><div class="hm">' + st.map(function (x) {
        return '<button class="hm-c hm-' + x[1].s + '" data-x="hmopen" data-id="' + x[0].id + '" title="' + esc(x[0].title + ' — ' + HM[x[1].s]) + '"' + (noteOf(x[0].id) ? ' data-note="1"' : '') + '></button>';
      }).join('') + '</div></div>';
    }).join('');
    return '<div class="panel w"><div class="hm-leg">' + HM.map(function (n, i) { return '<span><i class="hm-c hm-' + i + '"></i>' + n + ' · ' + tot[i] + '</span>'; }).join('') + '</div><p class="muted" style="font-size:12px;margin:8px 0 0">O estado vem dos tópicos concluídos, das revisões de 30 dias e do seu acerto nas questões. Toque num quadrado para ver detalhes e escrever um resumo. Um ponto marca os tópicos com anotação.</p></div>' + body;
  }
  function hmOpen(id) {
    var t = S.topics.filter(function (x) { return x.id === id; })[0]; if (!t) return; var st = topicState(t);
    openModal('<h2 style="margin:0 0 6px">' + esc(t.title) + '</h2><p class="muted" style="margin:0 0 10px">' + esc(subjName(t.subj)) + ' · ' + HM[st.s] + ' · ' + st.dn + '/' + st.tot + ' sessões · ' + (st.n ? st.n + ' questões, ' + st.acc + '% de acerto' : 'sem questões respondidas') + '</p><label class="f">Resumo / anotações do tópico</label><textarea class="inp" id="hm-note" rows="7" placeholder="Regras, macetes, exceções…">' + esc(noteOf(id)) + '</textarea><div class="row" style="gap:8px;margin-top:12px"><button class="btn" data-x="hmsave" data-id="' + id + '">Salvar</button><button class="btn ghost" data-x="hmclose">Fechar</button></div>');
  }
  /* ----- reta final ----- */
  function finalBlock() {
    var dl = dayDiff(S.exam, today()), h = P.addDays(S.exam, -30);
    if (dl <= 0) return '';
    if (dl > 30) return '<div class="panel w"><div class="row" style="justify-content:space-between"><span><span class="pl-ic">' + oi('target') + '</span> A reta final (últimos 30 dias) começa em ' + dmy(h) + ', daqui a ' + (dl - 30) + ' dias.</span></div></div>';
    var weak = S.topics.map(function (t) { return [t, topicState(t)]; }).filter(function (x) { return x[1].s === 1 || x[1].s === 3 || x[1].s === 2; }).sort(function (a, b) { return a[1].s === 1 ? -1 : (b[1].s === 1 ? 1 : (a[1].acc == null ? 100 : a[1].acc) - (b[1].acc == null ? 100 : b[1].acc)); }).slice(0, 5);
    var pr = (PL().prova || {}).hist || [], lastP = pr.length ? pr[pr.length - 1].date : null, wk = Math.ceil(dl / 7);
    return '<div class="panel w pl-warn"><h3 style="margin:0 0 6px">Prioridades da reta final</h3><p style="margin:0 0 8px">Foco nas últimas ' + wk + ' semana' + (wk > 1 ? 's' : '') + ': cerca de metade do tempo em revisão e erros, pelo menos 1 simulado por semana, e nenhum conteúdo novo que não seja de incidência alta.</p><p class="muted" style="font-size:12.5px;margin:0 0 8px">Último simulado: ' + (lastP ? dmy(lastP) : 'nenhum ainda') + '</p>' +
      (weak.length ? '<b style="font-size:13px">Revise primeiro:</b><ul style="margin:6px 0 10px;padding-left:18px">' + weak.map(function (x) { return '<li>' + esc(x[0].title) + ' <span class="muted">(' + esc(subjName(x[0].subj)) + ' · ' + HM[x[1].s] + ')</span></li>'; }).join('') + '</ul>' : '') +
      '<button class="btn sm" data-pt="plus" data-v="sim">Fazer simulado</button></div>';
  }
  /* ----- simulado cronometrado ----- */
  function PV() { var p = PL(); p.prova = p.prova || { hist: [], run: null, view: null, cfg: null }; return p.prova; }
  function pvLeft(r) { return Math.round(r.limit * 60 - (Date.now() - r.t0) / 1000); }
  function clk(s) { var a = Math.abs(s), h = Math.floor(a / 3600), m = Math.floor(a % 3600 / 60); return (s < 0 ? '-' : '') + (h ? h + ':' : '') + pad(m) + ':' + pad(a % 60); }
  function provaPage() {
    var v = PV(), r = v.run, subs = P.SUBJECTS.filter(function (s) { return s.k !== 'SIM' && s.k !== 'RED'; }), cfg = v.cfg || { min: 180, n: {} };
    if (r && r.stage === 'gab') return '<div class="panel w"><h3 style="margin:0 0 6px">Gabarito</h3><p class="muted" style="font-size:12.5px;margin:0 0 8px">Cole as ' + r.qs.length + ' letras do gabarito oficial, na ordem (ex.: ABCDEABC…). Use X para questão anulada. Espaços e números são ignorados.</p><textarea class="inp" id="pv-gab" rows="4" style="font-family:monospace" placeholder="ABCDE…"></textarea><div class="row" style="gap:8px;margin-top:10px"><button class="btn" data-x="pvcorr">Corrigir</button><button class="btn ghost" data-x="pvback">Voltar à prova</button></div></div>';
    if (r) {
      var done = r.ans.filter(Boolean).length, cur = '';
      var sheet = r.qs.map(function (k, i) {
        var hd = (i === 0 || r.qs[i - 1] !== k) ? '<div class="pv-h">' + esc(subjName(k)) + '</div>' : '';
        return hd + '<div class="pv-q" data-i="' + i + '"><b>' + pad(i + 1) + '</b>' + ['A', 'B', 'C', 'D', 'E'].map(function (l) { return '<button class="pv-b' + (r.ans[i] === l ? ' on' : '') + '" data-x="pvans" data-i="' + i + '" data-l="' + l + '">' + l + '</button>'; }).join('') + '</div>';
      }).join('');
      return '<div class="pv-top panel w"><div><span class="muted">Tempo restante</span><div id="pv-timer" class="pv-clk">' + clk(pvLeft(r)) + '</div></div><div><span class="muted">Respondidas</span><div class="pv-clk" id="pv-cnt">' + done + '/' + r.qs.length + '</div></div><div class="row" style="gap:8px"><button class="btn" data-x="pvfin">Encerrar prova</button><button class="btn ghost" data-x="pvcancel">Cancelar</button></div></div><div class="pv-sheet">' + sheet + '</div>';
    }
    var res = '';
    var sel = v.view && v.hist.filter(function (h) { return h.id === v.view; })[0] || null;
    if (sel) res = '<div class="panel w"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Resultado · ' + dmy(sel.date) + '</h3><button class="btn sm ghost" data-x="pvclose">Fechar</button></div><div class="tiles" style="margin-top:10px"><div class="tile t-mint"><div class="l">Acertos</div><div class="v">' + sel.hits + ' de ' + sel.n + '</div><span class="s">' + Math.round(sel.hits / sel.n * 100) + '%</span></div><div class="tile"><div class="l">Tempo</div><div class="v">' + clk(sel.sec) + '</div></div><div class="tile"><div class="l">Em branco</div><div class="v">' + sel.blank + '</div></div></div>' +
      Object.keys(sel.by).map(function (k) { var b = sel.by[k], pc = Math.round(b[1] / b[0] * 100); return '<div style="margin:8px 0"><div class="row" style="justify-content:space-between"><span>' + esc(subjName(k)) + '</span><span class="muted">' + b[1] + '/' + b[0] + ' · ' + pc + '%</span></div><div class="bar fo-bar"><i style="width:' + pc + '%"></i></div></div>'; }).join('') + '<p class="muted" style="font-size:12px">As questões erradas foram para o Caderno de erros, e as horas e os acertos entraram nos seus registros.</p></div>';
    var hist = v.hist.slice().reverse().slice(0, 8).map(function (h) { return '<div class="lcard"><div class="row" style="justify-content:space-between"><span>' + dmy(h.date) + ' · ' + h.hits + '/' + h.n + ' (' + Math.round(h.hits / h.n * 100) + '%) · ' + clk(h.sec) + '</span><span class="row" style="gap:6px"><button class="btn sm ghost" data-x="pvview" data-id="' + h.id + '">Ver</button></span></div></div>'; }).join('');
    return res + '<div class="panel w"><h3 style="margin:0 0 6px">Novo simulado</h3><p class="muted" style="font-size:12.5px;margin:0 0 10px">Faça a prova no papel ou em outro site e marque aqui no cartão-resposta, com o relógio correndo. No fim, cole o gabarito e o app corrige, registra e manda os erros para o caderno.</p><label class="f">Tempo de prova (minutos)</label><input class="inp" id="pv-min" type="number" min="10" max="480" value="' + cfg.min + '" style="max-width:160px"><label class="f" style="margin-top:10px">Questões por disciplina</label><div class="fgrid">' + subs.map(function (s) { return '<div><label class="f" style="font-weight:500">' + esc(s.name) + '</label><input class="inp" type="number" min="0" max="100" id="pv-n-' + s.k + '" value="' + ((cfg.n || {})[s.k] != null ? cfg.n[s.k] : 5) + '"></div>'; }).join('') + '</div><div class="row" style="margin-top:12px"><button class="btn" data-x="pvstart">Iniciar prova</button></div></div>' + (hist ? '<div class="panel w"><h3 style="margin:0 0 10px">Simulados feitos</h3>' + hist + '</div>' : '');
  }
  function pvTick() {
    var r = (PL().prova || {}).run, el = $('#pv-timer'); if (!r || !el) return;
    var s = pvLeft(r); el.textContent = clk(s); el.classList.toggle('late', s <= 600);
    if (s <= 0 && !r.warned) { r.warned = 1; save(); toast('Tempo esgotado. Encerre a prova quando terminar.'); }
  }
  setInterval(pvTick, 1000);
  function pvCorr() {
    var v = PV(), r = v.run, txt = ($('#pv-gab').value || '').toUpperCase().replace(/[^A-EX*]/g, '').replace('*', 'X'), n = r.qs.length;
    if (txt.length !== n) { toast('O gabarito tem ' + txt.length + ' letras; a prova tem ' + n + '.'); return; }
    var by = {}, hits = 0, blank = 0, items = [], p = PL(), sec = Math.min(Math.round((r.end - r.t0) / 1000), 86400), id = uid('p'), t = today(), tmin = Math.max(1, Math.round(sec / 60));
    r.qs.forEach(function (k, i) {
      var g = txt[i], m = r.ans[i] || '', ok = g === 'X' || m === g, b = by[k] || (by[k] = [0, 0, 0]);
      b[0]++; if (ok) { b[1]++; hits++; } else { b[2]++; }
      if (!m) blank++;
      if (!ok && m) p.errs.push({ id: uid('e'), date: t, subj: k, topic: 'Simulado de ' + dmy(t), why: '', note: 'Questão ' + (i + 1) + ': marquei ' + m + ', gabarito ' + g });
    });
    Object.keys(by).forEach(function (k) { var b = by[k]; S.logs.push({ id: uid('l'), date: t, subj: k, topic: 'Simulado', min: Math.round(tmin * b[0] / n), q: b[0], err: b[0] - b[1], prova: id }); });
    var o = {}; Object.keys(by).forEach(function (k) { o[k] = [by[k][0], by[k][1]]; });
    v.hist.push({ id: id, date: t, n: n, hits: hits, blank: blank, sec: sec, by: o }); v.run = null; v.view = id; save(); render(); toast('Prova corrigida: ' + hits + ' de ' + n + '.');
  }
  /* ----- preparo físico ----- */
  var FIS0 = [{ k: 'corrida', n: 'Corrida de 12 minutos', u: 'm' }, { k: 'barra', n: 'Barra fixa', u: 'rep' }, { k: 'flexao', n: 'Flexão de braços', u: 'rep' }, { k: 'abdominal', n: 'Abdominal em 1 minuto', u: 'rep' }, { k: 'natacao', n: 'Natação 50 m', u: 's', low: 1 }];
  function FIS() { var p = PL(); p.fis = p.fis || { tests: FIS0.map(function (x) { return Object.assign({}, x); }), goals: {}, recs: [] }; return p.fis; }
  function spark(vals, low) {
    if (vals.length < 2) return '';
    var mn = Math.min.apply(0, vals), mx = Math.max.apply(0, vals), w = 120, h = 28, pts = vals.map(function (v, i) { return (i / (vals.length - 1) * w).toFixed(1) + ',' + (h - 3 - (mx === mn ? 0.5 : (v - mn) / (mx - mn)) * (h - 6)).toFixed(1); }).join(' ');
    return '<svg class="spark" viewBox="0 0 ' + w + ' ' + h + '"><polyline points="' + pts + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  function fisPage() {
    var f = FIS(), ws = weekStart(), days = {}; f.recs.forEach(function (r) { if (r.date >= ws) days[r.date] = 1; });
    var opts = f.tests.map(function (x) { return '<option value="' + x.k + '">' + esc(x.n) + ' (' + x.u + ')</option>'; }).join('');
    var cards = f.tests.map(function (x) {
      var rs = f.recs.filter(function (r) { return r.key === x.k; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; }), last = rs.length ? rs[rs.length - 1].val : null, vals = rs.map(function (r) { return r.val; });
      var best = vals.length ? (x.low ? Math.min.apply(0, vals) : Math.max.apply(0, vals)) : null, g = f.goals[x.k], pc = null;
      if (g && last != null) pc = Math.max(0, Math.min(100, Math.round(x.low ? g / last * 100 : last / g * 100)));
      return '<div class="lcard"><div class="row" style="justify-content:space-between"><b>' + esc(x.n) + '</b><span class="muted">' + (last != null ? 'último: ' + last + ' ' + x.u : 'sem registros') + (best != null ? ' · melhor: ' + best : '') + '</span></div><div class="row" style="gap:10px;margin-top:6px"><label class="muted" style="font-size:12px">Meta do edital</label><input class="inp" type="number" step="any" style="max-width:110px" value="' + (g != null ? g : '') + '" data-xc="fisgoal" data-id="' + x.k + '" placeholder="' + x.u + '"><span style="color:var(--accent,#7aa2ff)">' + spark(vals.slice(-10), x.low) + '</span></div>' + (pc != null ? '<div class="bar fo-bar" style="margin-top:6px"><i style="width:' + pc + '%"></i></div><small class="muted">' + pc + '% da meta' + (x.low ? ' (menor é melhor)' : '') + '</small>' : '') + '</div>';
    }).join('');
    return '<div class="panel w"><div class="row" style="justify-content:space-between"><b>Treinos nesta semana</b><span>' + Object.keys(days).length + ' de 3 dias</span></div><div class="bar fo-bar"><i style="width:' + Math.min(100, Object.keys(days).length / 3 * 100) + '%"></i></div><p class="muted" style="font-size:12px;margin:8px 0 0">As metas começam vazias de propósito: preencha com as marcas exigidas no edital do seu concurso.</p></div>' +
      '<div class="panel w"><h3 style="margin:0 0 10px">Registrar marca</h3><div class="fgrid"><div><label class="f">Teste</label><select class="inp" id="pf-k">' + opts + '</select></div><div><label class="f">Resultado</label><input class="inp" id="pf-v" type="number" step="any"></div></div><div class="row" style="margin-top:10px;gap:8px"><button class="btn" data-x="fisadd">Salvar</button></div></div><div class="panel w"><h3 style="margin:0 0 10px">Meus testes</h3>' + cards +
      '<div class="row" style="gap:8px;margin-top:10px"><input class="inp" id="pf-n" placeholder="Novo teste (ex.: Corrida 2,4 km)" style="flex:1"><input class="inp" id="pf-u" placeholder="unidade" style="max-width:100px"><label class="muted" style="font-size:12px"><input type="checkbox" id="pf-l"> menor é melhor</label><button class="btn sm ghost" data-x="fistest">Adicionar</button></div></div>';
  }
  /* ----- horários ----- */
  function horPage() {
    var ss = SESS().filter(function (s) { return s.t1 > s.t0 && (s.sec || 0) >= 60; }), hr = new Array(24).fill(0), dw = new Array(7).fill(0);
    ss.forEach(function (s) { var t = s.t0; while (t < s.t1) { var d = new Date(t), nx = Math.min(s.t1, new Date(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours() + 1).getTime()); hr[d.getHours()] += (nx - t) / 6e4; dw[(d.getDay() + 6) % 7] += (nx - t) / 6e4; t = nx; } });
    if (ss.length < 3) return '<div class="panel w"><div class="empty">Faça pelo menos 3 sessões no Foco para ver em quais horários você rende mais.</div></div>';
    var mx = Math.max.apply(0, hr), best = 0, bs = 0; for (var i = 0; i < 24; i++) { var s3 = hr[i] + hr[(i + 1) % 24] + hr[(i + 2) % 24]; if (s3 > bs) { bs = s3; best = i; } }
    var mw = Math.max.apply(0, dw), bd = dw.indexOf(mw);
    return '<div class="panel w"><p style="margin:0">Você estuda mais entre <b>' + pad(best) + 'h e ' + pad((best + 3) % 24) + 'h</b>, e o dia mais forte é <b>' + DOW[bd] + '</b>. (' + ss.length + ' sessões do Foco.)</p></div><div class="panel w"><h3 style="margin:0 0 10px">Minutos por hora do dia</h3><div class="hr-bars">' + hr.map(function (m, i) { return '<div class="hr-c" title="' + pad(i) + 'h: ' + Math.round(m) + ' min"><i style="height:' + (mx ? Math.max(2, Math.round(m / mx * 100)) : 2) + '%" class="' + (i >= best && i < best + 3 ? 'on' : '') + '"></i><span>' + (i % 3 === 0 ? pad(i) : '') + '</span></div>'; }).join('') + '</div></div><div class="panel w"><h3 style="margin:0 0 10px">Por dia da semana</h3>' + DOW.map(function (n, i) { return '<div style="margin-bottom:8px"><div class="row" style="justify-content:space-between"><span>' + n + '</span><span class="muted">' + fmt(dw[i]) + '</span></div><div class="bar fo-bar"><i style="width:' + (mw ? Math.round(dw[i] / mw * 100) : 0) + '%"></i></div></div>'; }).join('') + '</div>';
  }
  /* ----- avisos ----- */
  function NT() { var p = PL(); p.nt = p.nt || { on: false, time: '19:00', last: '' }; return p.nt; }
  function ntSupported() { return typeof Notification !== 'undefined'; }
  function ntBlock() {
    var n = NT(), perm = ntSupported() ? Notification.permission : 'denied';
    return '<div class="panel w"><h3 style="margin:0 0 6px">Avisos</h3>' + (!ntSupported() ? '<p class="muted" style="font-size:12.5px;margin:0">Este navegador não suporta avisos.</p>' : '<p class="muted" style="font-size:12.5px;margin:0 0 10px">Um aviso por dia, no horário escolhido, com as revisões pendentes e o andamento da meta. Funciona enquanto o app ou o navegador estiver aberto (inclusive instalado como app); não há servidor enviando avisos com tudo fechado.</p><div class="row" style="gap:10px;flex-wrap:wrap"><label class="row" style="gap:6px"><input type="checkbox" id="nt-on" data-xc="nton"' + (n.on && perm === 'granted' ? ' checked' : '') + '> Ativar avisos</label><label class="row" style="gap:6px">às <input class="inp" id="nt-t" type="time" value="' + n.time + '" data-xc="nttime" style="max-width:120px"></label><button class="btn sm ghost" data-x="nttest">Testar</button></div>' + (perm === 'denied' ? '<p class="muted" style="font-size:12px;margin:8px 0 0">A permissão está bloqueada no navegador; libere nas configurações do site.</p>' : '')) + '</div>';
  }
  function ntSend(title, body) {
    try { if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) { navigator.serviceWorker.getRegistration().then(function (r) { if (r && r.showNotification) r.showNotification(title, { body: body, icon: 'icons/icon-192.png', tag: 'estudos' }); else new Notification(title, { body: body }); }).catch(function () { new Notification(title, { body: body }); }); } else new Notification(title, { body: body }); } catch (e) {}
  }
  function ntMsg() {
    var d = rvDue().length, g = PL().goal, a = agg(logsIn(weekStart(), today())), parts = [];
    if (d) parts.push(d + ' revisão' + (d > 1 ? 'ões' : '') + ' pendente' + (d > 1 ? 's' : ''));
    parts.push('meta da semana: ' + (a.min / 60).toFixed(1).replace('.', ',') + ' de ' + g.h + ' h');
    if (!logsIn(today(), today()).some(function (l) { return l.min > 0; })) parts.push('você ainda não estudou hoje');
    return parts.join(' · ');
  }
  function ntCheck() {
    var n = (S && S.plus && S.plus.nt); if (!n || !n.on || !ntSupported() || Notification.permission !== 'granted') return;
    var d = new Date(), hm = pad(d.getHours()) + ':' + pad(d.getMinutes());
    if (hm >= n.time && n.last !== today()) { n.last = today(); save(); ntSend('ASTRA', ntMsg()); }
  }
  setInterval(ntCheck, 60000); setTimeout(ntCheck, 4000);
  /* ----- estatísticas para conquistas ----- */
  function plusStats() {
    var p = PL(), g = p.goal.h, by = {}, wk = 0;
    S.logs.forEach(function (l) { var w = P.addDays(l.date, -((new Date(l.date + 'T12:00:00').getDay() + 6) % 7)); by[w] = (by[w] || 0) + (l.min || 0); });
    var cw = weekStart(); Object.keys(by).forEach(function (w) { if (w < cw && by[w] / 60 >= g) wk++; });
    return { rv: p.rv.filter(function (r) { return r.done; }).length, prova: ((p.prova || {}).hist || []).length, wk: wk, notes: Object.keys(p.notes || {}).filter(function (k) { return (p.notes[k] || '').trim(); }).length, errs: p.errs.length, fis: ((p.fis || {}).recs || []).length, dom: S.topics.filter(function (t) { return topicState(t).s === 4; }).length };
  }
  /* ----- eventos ----- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-x]'); if (!b) return; var x = b.dataset.x, p = PL(), v;
    if (x === 'hmopen') hmOpen(b.dataset.id);
    else if (x === 'hmsave') { p.notes = p.notes || {}; p.notes[b.dataset.id] = $('#hm-note').value.trim(); if (!p.notes[b.dataset.id]) delete p.notes[b.dataset.id]; save(); closeModal(); render(); }
    else if (x === 'hmclose') closeModal();
    else if (x === 'pvstart') {
      var subs = P.SUBJECTS.filter(function (s) { return s.k !== 'SIM' && s.k !== 'RED'; }), qs = [], cfg = { min: Math.max(10, +$('#pv-min').value || 180), n: {} };
      subs.forEach(function (s) { var n = Math.max(0, Math.min(100, +$('#pv-n-' + s.k).value || 0)); cfg.n[s.k] = n; for (var i = 0; i < n; i++) qs.push(s.k); });
      if (!qs.length) { toast('Defina pelo menos uma questão.'); return; }
      v = PV(); v.cfg = cfg; v.run = { t0: Date.now(), limit: cfg.min, qs: qs, ans: new Array(qs.length).fill(''), stage: 'run' }; v.view = null; save(); render();
    }
    else if (x === 'pvans') {
      var r = PV().run; if (!r) return; var i = +b.dataset.i, l = b.dataset.l; r.ans[i] = r.ans[i] === l ? '' : l; save();
      var row = b.parentNode; [].forEach.call(row.querySelectorAll('.pv-b'), function (y) { y.classList.toggle('on', y.dataset.l === r.ans[i]); });
      var c = $('#pv-cnt'); if (c) c.textContent = r.ans.filter(Boolean).length + '/' + r.qs.length;
    }
    else if (x === 'pvfin') { if (confirm('Encerrar a prova e informar o gabarito?')) { var rr = PV().run; rr.end = Date.now(); rr.stage = 'gab'; save(); render(); } }
    else if (x === 'pvback') { var r2 = PV().run; r2.stage = 'run'; r2.end = null; save(); render(); }
    else if (x === 'pvcancel') { if (confirm('Cancelar esta prova? As respostas serão descartadas.')) { PV().run = null; save(); render(); } }
    else if (x === 'pvcorr') pvCorr();
    else if (x === 'pvview') { PV().view = b.dataset.id; render(); }
    else if (x === 'pvclose') { PV().view = null; render(); }
    else if (x === 'fisadd') { var val = parseFloat($('#pf-v').value); if (isNaN(val)) { toast('Informe o resultado.'); return; } FIS().recs.push({ id: uid('f'), date: today(), key: $('#pf-k').value, val: val }); save(); render(); toast('Marca salva.'); }
    else if (x === 'fistest') { var nm = $('#pf-n').value.trim(); if (!nm) return; var f = FIS(); f.tests.push({ k: uid('k'), n: nm, u: $('#pf-u').value.trim() || 'un', low: $('#pf-l').checked ? 1 : 0 }); save(); render(); }
    else if (x === 'nttest') { if (!ntSupported()) return; Notification.requestPermission().then(function (r) { if (r === 'granted') ntSend('ASTRA', ntMsg()); render(); }); }
  });
  document.addEventListener('change', function (e) {
    var b = e.target.closest && e.target.closest('[data-xc]'); if (!b) return; var k = b.dataset.xc, p = PL();
    if (k === 'fisgoal') { var g = parseFloat(b.value); if (isNaN(g)) delete FIS().goals[b.dataset.id]; else FIS().goals[b.dataset.id] = g; save(); }
    else if (k === 'nton') { var n = NT(); if (b.checked) { Notification.requestPermission().then(function (r) { n.on = r === 'granted'; save(); render(); }); } else { n.on = false; save(); } }
    else if (k === 'nttime') { NT().time = b.value || '19:00'; NT().last = ''; save(); }
  });
  /* Flashcards pré-prontos para todos os tópicos do cronograma (adicionados uma única vez). */
  var FCSEED = [["DA","Estado, governo e administração pública; princípios","Quais são os elementos do Estado?","Povo, território e governo soberano. A soberania é a característica do poder estatal: supremo no plano interno e independente no plano externo.","estado elementos soberania"],["DA","Estado, governo e administração pública; princípios","Certo ou errado: administração pública em sentido objetivo (material) designa os órgãos e entidades que exercem a função administrativa.","Errado. Sentido objetivo é a atividade administrativa exercida. Os órgãos, entidades e agentes correspondem ao sentido subjetivo (formal ou orgânico).","conceito sentido objetivo subjetivo"],["DA","Estado, governo e administração pública; princípios","Qual a diferença entre governo e administração?","Governo exerce a função política: comando, direção e decisões estratégicas. Administração executa essas decisões de forma técnica e subordinada, realizando a função administrativa.","governo administração função"],["DA","Estado, governo e administração pública; princípios","Lacuna (art. 2º da CF): são Poderes da União, independentes e harmônicos entre si, o ___, o ___ e o ___.","Legislativo, o Executivo e o Judiciário. A separação dos Poderes é cláusula pétrea (art. 60, §4º, III).","poderes separação art2"],["DA","Estado, governo e administração pública; princípios","Pegadinha: a função administrativa é exercida somente pelo Poder Executivo?","Não. O Executivo a exerce de forma típica; Legislativo e Judiciário também a exercem de forma atípica, como na gestão de servidores, licitações e concursos.","função típica atípica"],["DA","Estado, governo e administração pública; princípios","O que significa a sigla LIMPE?","Princípios expressos no art. 37, caput, da CF: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência.","limpe art37 princípios"],["DA","Estado, governo e administração pública; princípios","Certo ou errado: o princípio da eficiência consta do art. 37 desde o texto original da CF/1988.","Errado. A eficiência foi incluída pela EC 19/1998. Legalidade, impessoalidade, moralidade e publicidade já estavam no texto originário.","eficiência ec19"],["DA","Estado, governo e administração pública; princípios","Legalidade: qual a diferença entre o particular e o administrador?","O particular pode fazer tudo o que a lei não proíbe. O administrador só pode fazer o que a lei autoriza ou determina (art. 37, caput; art. 5º, II).","legalidade particular administrador"],["DA","Estado, governo e administração pública; princípios","Cite princípios do art. 2º da Lei 9.784/99 que não integram o LIMPE.","Finalidade, motivação, razoabilidade, proporcionalidade, ampla defesa, contraditório, segurança jurídica e interesse público.","lei9784 art2 princípios"],["DA","Estado, governo e administração pública; princípios","Lacuna: o dever de indicar os fundamentos de fato e de direito das decisões decorre do princípio da ___.","Motivação (art. 2º da Lei 9.784/99). O art. 50 exige motivação, entre outros casos, nos atos que neguem, limitem ou afetem direitos ou interesses.","motivação lei9784 art50"],["DA","Organização administrativa: administração direta e indireta","Quem compõe a administração direta?","Os entes federativos: União, Estados, Distrito Federal e Municípios, por meio de seus órgãos, que não possuem personalidade jurídica própria.","administração direta entes"],["DA","Organização administrativa: administração direta e indireta","Quais entidades formam a administração indireta?","Autarquias, fundações públicas, empresas públicas e sociedades de economia mista (DL 200/1967, art. 4º). Têm personalidade jurídica própria e são vinculadas, não subordinadas.","administração indireta autarquia"],["DA","Organização administrativa: administração direta e indireta","Como se criam autarquias e empresas públicas (art. 37, XIX, CF)?","Autarquia é criada diretamente por lei específica. Para empresa pública, sociedade de economia mista e fundação, a lei específica apenas autoriza a criação.","autarquia lei específica art37"],["DA","Organização administrativa: administração direta e indireta","Diferencie desconcentração de descentralização.","Desconcentração: distribui competências dentro da mesma pessoa jurídica, com hierarquia. Descentralização: transfere a execução a outra pessoa jurídica, sem hierarquia, apenas com controle.","desconcentração descentralização"],["DA","Organização administrativa: administração direta e indireta","Certo ou errado: a sociedade de economia mista é constituída sob a forma de sociedade anônima.","Certo. Também há maioria do capital votante pertencente ao poder público (Lei 13.303/2016). Já a empresa pública tem capital integralmente público.","economia mista sa lei13303"],["DA","Poderes administrativos","Quais são os poderes administrativos mais cobrados?","Poder hierárquico, disciplinar, regulamentar (normativo) e de polícia. A doutrina os trata como poderes-deveres, usados para atender ao interesse público.","poderes hierárquico disciplinar"],["DA","Poderes administrativos","O que o poder hierárquico permite à autoridade?","Ordenar, coordenar, controlar, corrigir, delegar e avocar. A avocação é excepcional e temporária, exigindo motivo relevante e justificado (Lei 9.784/99, art. 15).","hierárquico avocar delegar"],["DA","Poderes administrativos","Poder de polícia: quais os atributos clássicos e qual a pegadinha?","Discricionariedade, autoexecutoriedade e coercibilidade, em regra. Nem sempre há autoexecutoriedade: a cobrança da multa, por exemplo, exige execução judicial. Conceito no art. 78 do CTN.","polícia atributos autoexecutoriedade"],["DA","Poderes administrativos","Certo ou errado: decreto do chefe do Executivo pode criar obrigação nova não prevista em lei.","Errado. O poder regulamentar existe para a fiel execução da lei (art. 84, IV, CF). Decreto que extrapola a lei incorre em exorbitância do poder regulamentar.","regulamentar decreto art84"],["DA","Poderes administrativos","O que é abuso de poder e quais as suas espécies?","Uso indevido da competência. Espécies: excesso de poder (agente ultrapassa os limites da competência) e desvio de finalidade (usa a competência para fim diverso do legal).","abuso excesso desvio"],["DA","Ato administrativo","Quais são os elementos (requisitos) do ato administrativo?","Competência, finalidade, forma, motivo e objeto. Competência, finalidade e forma são sempre vinculados; motivo e objeto podem ser discricionários.","elementos competência finalidade forma"],["DA","Ato administrativo","Quais são os atributos do ato administrativo?","Presunção de legitimidade, imperatividade, autoexecutoriedade e, para parte da doutrina, tipicidade. A presunção de legitimidade é relativa, pois admite prova em contrário.","atributos presunção imperatividade"],["DA","Ato administrativo","Diferencie anulação de revogação.","Anulação: por ilegalidade, feita pela Administração ou pelo Judiciário, com efeitos retroativos (ex tunc). Revogação: por conveniência e oportunidade, só pela Administração, com efeitos ex nunc.","anulação revogação súmula473"],["DA","Ato administrativo","Lei 9.784/99: em quanto tempo a Administração perde o direito de anular atos favoráveis aos destinatários?","Cinco anos, contados da data em que foram praticados, salvo comprovada má-fé (art. 54).","decadência art54 anulação"],["DA","Ato administrativo","O que diz a teoria dos motivos determinantes?","A validade do ato fica vinculada aos motivos declarados. Se o motivo indicado for falso ou inexistente, o ato é nulo, mesmo que a motivação fosse dispensável.","motivos determinantes motivo"],["DA","Agentes públicos: regime jurídico e disciplina","Quem são os agentes públicos e quais as suas espécies?","Todos que exercem função pública, ainda que transitória ou sem remuneração. Espécies: agentes políticos, servidores públicos e particulares em colaboração com o Poder Público.","agentes espécies servidores"],["DA","Agentes públicos: regime jurídico e disciplina","Certo ou errado: absolvição penal por inexistência do fato ou negativa de autoria repercute na esfera administrativa.","Certo. As instâncias civil, penal e administrativa são, em regra, independentes, mas esses dois fundamentos de absolvição vinculam a Administração. Absolvição por falta de provas não vincula.","instâncias independentes absolvição"],["DA","Agentes públicos: regime jurídico e disciplina","O que veda a Súmula Vinculante 13 do STF?","O nepotismo: nomear cônjuge, companheiro ou parente, até o terceiro grau, da autoridade nomeante ou de servidor com cargo de direção, chefia ou assessoramento, para cargo em comissão, de confiança ou função gratificada.","nepotismo sv13 parentesco"],["DA","Agentes públicos: regime jurídico e disciplina","Súmula Vinculante 5: a falta de defesa técnica por advogado no processo administrativo disciplinar ofende a Constituição?","Não. A ampla defesa deve ser assegurada, mas a presença de advogado no PAD não é obrigatória (Súmula Vinculante 5).","pad advogado sv5 defesa"],["DA","Agentes públicos: regime jurídico e disciplina","Lacuna: a aposentadoria compulsória do servidor ocorre aos ___ anos de idade.","75 anos, nos termos da LC 152/2015 (art. 40, §1º, II, da CF).","aposentadoria compulsória 75"],["DA","Responsabilidade civil do Estado","O que estabelece o art. 37, §6º da CF?","Pessoas jurídicas de direito público e de direito privado prestadoras de serviço público respondem pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.","art37 §6 responsabilidade"],["DA","Responsabilidade civil do Estado","Na teoria do risco administrativo, é preciso provar a culpa do Estado?","Não. A responsabilidade é objetiva: bastam conduta, dano e nexo causal. Admite excludentes: culpa exclusiva da vítima, fato de terceiro, caso fortuito e força maior.","risco administrativo objetiva excludentes"],["DA","Responsabilidade civil do Estado","Certo ou errado: o direito de regresso do Estado contra o agente também independe de culpa.","Errado. O regresso exige comprovação de dolo ou culpa do agente (art. 37, §6º). Só a responsabilidade do Estado perante a vítima é objetiva.","regresso dolo culpa agente"],["DA","Responsabilidade civil do Estado","Responsabilidade do Estado por omissão: objetiva ou subjetiva?","Em regra, subjetiva, pois depende de falha no serviço (omissão genérica). Havendo dever específico de proteção, como em relação a pessoa sob custódia estatal, aplica-se a responsabilidade objetiva (STF).","omissão subjetiva custódia"],["DA","Responsabilidade civil do Estado","Qual o prazo de prescrição da pretensão de indenização contra a Fazenda Pública?","Cinco anos, contados do ato ou fato do qual se originou a pretensão (Decreto 20.910/1932, art. 1º).","prescrição cinco anos decreto20910"],["DA","Improbidade administrativa","Após a Lei 14.230/2021, qual elemento subjetivo é exigido para configurar improbidade?","O dolo. A conduta culposa não configura mais ato de improbidade, inclusive no dano ao erário (art. 1º, §§ 1º a 3º, da Lei 8.429/92).","dolo lei14230 art1"],["DA","Improbidade administrativa","Quais são as três modalidades de ato de improbidade da Lei 8.429/92?","Enriquecimento ilícito (art. 9º), lesão ao erário (art. 10) e violação aos princípios da administração pública (art. 11).","modalidades art9 art10 art11"],["DA","Improbidade administrativa","Pegadinha: o rol de condutas do art. 11 é exemplificativo?","Não. Após a Lei 14.230/2021, o rol do art. 11 é taxativo, e a conduta exige dolo e lesividade relevante ao bem jurídico protegido.","art11 taxativo princípios"],["DA","Improbidade administrativa","Em quanto tempo prescreve a ação de improbidade (art. 23)?","Oito anos, contados da ocorrência do fato ou, nas infrações permanentes, do dia em que cessou a permanência.","prescrição oito anos art23"],["DA","Improbidade administrativa","Qual o limite máximo da suspensão dos direitos políticos no enriquecimento ilícito e na lesão ao erário (art. 12)?","Até 14 anos no enriquecimento ilícito (art. 9º) e até 12 anos na lesão ao erário (art. 10).","sanções suspensão direitos políticos art12"],["DA","Licitações e contratos: noções","Quais são as modalidades de licitação da Lei 14.133/2021 (art. 28)?","Pregão, concorrência, concurso, leilão e diálogo competitivo. Tomada de preços e convite não existem mais.","modalidades art28 lei14133"],["DA","Licitações e contratos: noções","Como é a ordem das fases na Lei 14.133/2021 quanto a julgamento e habilitação?","Em regra, o julgamento das propostas vem antes da habilitação. A habilitação só pode anteceder se houver ato motivado (art. 17, §1º).","fases habilitação julgamento art17"],["DA","Licitações e contratos: noções","Diferencie dispensa de inexigibilidade de licitação.","Inexigibilidade: competição inviável, como fornecedor exclusivo (art. 74). Dispensa: competição possível, mas a lei autoriza contratar diretamente (art. 75).","dispensa inexigibilidade art74 art75"],["DA","Licitações e contratos: noções","Certo ou errado: a Lei 8.666/1993 continua sendo o regime geral de licitações.","Errado. A Lei 8.666/93 foi revogada. O regime geral atual de licitações e contratos é a Lei 14.133/2021.","lei8666 revogada lei14133"],["DA","Licitações e contratos: noções","Para quais objetos se usa o pregão na Lei 14.133/2021?","Bens e serviços comuns, com julgamento pelo critério de menor preço ou de maior desconto (art. 6º, XLI).","pregão bens serviços comuns"],["DA","Controle da administração pública","Diferencie controle interno de controle externo.","Interno: realizado por órgão da própria estrutura do Poder controlado. Externo: realizado por órgão alheio, como o Legislativo com auxílio do Tribunal de Contas (arts. 70 e 71 da CF).","controle interno externo"],["DA","Controle da administração pública","O que afirma a Súmula 473 do STF sobre a autotutela?","A Administração pode anular seus atos ilegais, pois deles não nascem direitos, e revogá-los por conveniência ou oportunidade, respeitados os direitos adquiridos e ressalvada a apreciação judicial.","autotutela súmula473"],["DA","Controle da administração pública","O Judiciário pode rever o mérito do ato administrativo?","Em regra, não. Controla a legalidade, incluindo razoabilidade e proporcionalidade, mas não substitui o juízo de conveniência e oportunidade do administrador.","controle judicial mérito legalidade"],["DA","Controle da administração pública","Lacuna: o Tribunal de Contas da União é composto por ___ ministros.","Nove ministros (art. 73 da CF). O TCU auxilia o Congresso Nacional no controle externo (art. 71).","tcu nove ministros art73"],["DA","Controle da administração pública","Lei 9.784/99: qual o prazo do recurso administrativo?","Dez dias, contados da ciência ou divulgação oficial da decisão recorrida, salvo disposição legal específica (art. 59).","recurso prazo dez dias art59"],["DA","Serviços públicos","O que diz o art. 175 da CF sobre a prestação de serviços públicos?","Incumbe ao Poder Público prestá-los, na forma da lei, diretamente ou sob regime de concessão ou permissão, sempre por meio de licitação.","art175 concessão permissão"],["DA","Serviços públicos","Quais as características do serviço adequado (Lei 8.987/95, art. 6º, §1º)?","Regularidade, continuidade, eficiência, segurança, atualidade, generalidade, cortesia na prestação e modicidade das tarifas.","serviço adequado lei8987"],["DA","Serviços públicos","Certo ou errado: o corte do serviço por inadimplemento do usuário viola o princípio da continuidade.","Errado. Não há descontinuidade quando o corte ocorre após aviso prévio, por inadimplemento do usuário, considerado o interesse da coletividade (Lei 8.987/95, art. 6º, §3º).","continuidade corte inadimplemento"],["DA","Serviços públicos","Diferencie concessão de permissão de serviço público.","Concessão é delegada a pessoa jurídica ou consórcio de empresas. Permissão pode ser delegada a pessoa física ou jurídica (Lei 8.987/95, art. 2º). Ambas exigem licitação.","concessão permissão lei8987"],["DA","Serviços públicos","Serviço uti singuli x uti universi.","Uti singuli: usuários determinados e mensuráveis, remunerado por taxa ou tarifa. Uti universi: indivisível, fruído por toda a coletividade, custeado por impostos, como a iluminação pública em geral.","uti singuli universi"],["DA","Bens públicos","Quais são as categorias de bens públicos do Código Civil (art. 99)?","Bens de uso comum do povo (ruas, praças), de uso especial (sede de repartições) e dominicais (patrimônio disponível, sem destinação pública específica).","bens categorias art99 cc"],["DA","Bens públicos","Quais bens públicos são inalienáveis (CC, arts. 100 e 101)?","Os de uso comum e de uso especial, enquanto conservarem essa qualificação. Os dominicais podem ser alienados, observadas as exigências da lei.","inalienabilidade afetação art100"],["DA","Bens públicos","Certo ou errado: bens públicos podem ser adquiridos por usucapião.","Errado. Bens públicos não estão sujeitos a usucapião (CC, art. 102; CF, arts. 183, §3º, e 191, parágrafo único).","usucapião imprescritibilidade"],["DA","Bens públicos","Por que os bens públicos são impenhoráveis?","Dívidas da Fazenda Pública são pagas por precatórios, na ordem cronológica de apresentação (art. 100 da CF), e não por penhora de bens públicos.","impenhorabilidade precatório art100"],["DA","Bens públicos","O que são afetação e desafetação?","Afetação: bem recebe destinação pública. Desafetação: bem perde essa destinação e passa à categoria de dominical, o que pode ser pré-requisito para sua alienação.","afetação desafetação"],["DC","Princípios fundamentais","Quais são os fundamentos da República (art. 1º da CF)?","Soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa e pluralismo político.","fundamentos art1"],["DC","Princípios fundamentais","Lacuna (art. 1º, parágrafo único): todo o poder emana do ___, que o exerce por meio de representantes eleitos ou diretamente.","Povo. É a soberania popular, exercida por representantes eleitos ou diretamente, nos termos da Constituição.","soberania popular povo"],["DC","Princípios fundamentais","Quais são os objetivos fundamentais da República (art. 3º)?","Construir sociedade livre, justa e solidária; garantir o desenvolvimento nacional; erradicar a pobreza e a marginalização e reduzir desigualdades; promover o bem de todos, sem preconceitos.","objetivos art3"],["DC","Princípios fundamentais","Lacuna: nas relações internacionais, o Brasil rege-se, entre outros, pelo princípio da prevalência dos ___ ___ (art. 4º, II).","Direitos humanos. Também: independência nacional, autodeterminação, não intervenção, igualdade entre Estados, defesa da paz e repúdio ao terrorismo e ao racismo.","art4 relações internacionais"],["DC","Princípios fundamentais","Pegadinha: soberania e desenvolvimento nacional são fundamentos da República?","Soberania é fundamento (art. 1º). Desenvolvimento nacional é objetivo fundamental (art. 3º). A prova costuma trocar as listas.","pegadinha fundamentos objetivos"],["DC","Direitos e deveres individuais e coletivos (art. 5º)","Em que hipóteses se pode entrar na casa sem consentimento do morador (art. 5º, XI)?","Em flagrante delito, desastre ou para prestar socorro, a qualquer hora; por determinação judicial, somente durante o dia.","casa inviolabilidade xi"],["DC","Direitos e deveres individuais e coletivos (art. 5º)","Quando alguém pode ser preso (art. 5º, LXI)?","Em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente, salvo nos casos de transgressão militar ou crime propriamente militar.","prisão lxi flagrante"],["DC","Direitos e deveres individuais e coletivos (art. 5º)","Quais crimes são inafiançáveis e imprescritíveis (art. 5º, XLII e XLIV)?","A prática do racismo e a ação de grupos armados, civis ou militares, contra a ordem constitucional e o Estado democrático.","racismo imprescritível inafiançável"],["DC","Direitos e deveres individuais e coletivos (art. 5º)","Certo ou errado: a reunião pacífica, sem armas, em locais abertos ao público, depende de autorização.","Errado. Independe de autorização, mas exige prévio aviso à autoridade e não pode frustrar outra reunião anteriormente convocada para o mesmo local (art. 5º, XVI).","reunião xvi aviso"],["DC","Direitos e deveres individuais e coletivos (art. 5º)","Quais crimes são inafiançáveis e insuscetíveis de graça ou anistia (art. 5º, XLIII)?","Tortura, tráfico ilícito de entorpecentes e drogas afins, terrorismo e crimes hediondos.","xliii hediondos tortura"],["DC","Direitos sociais, nacionalidade e direitos políticos","Quais são os direitos sociais do art. 6º da CF?","Educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência social, proteção à maternidade e à infância e assistência aos desamparados.","art6 direitos sociais"],["DC","Direitos sociais, nacionalidade e direitos políticos","Quem é brasileiro nato e quais cargos são privativos de nato (art. 12)?","Nascido no Brasil, ainda que de pais estrangeiros, se estes não estiverem a serviço de seu país. Privativos: Presidente, Vice, presidentes da Câmara e do Senado, ministro do STF, carreira diplomática, oficial das Forças Armadas e ministro da Defesa.","nacionalidade nato art12"],["DC","Direitos sociais, nacionalidade e direitos políticos","Para quem o voto é facultativo (art. 14, §1º)?","Analfabetos, maiores de 70 anos e maiores de 16 e menores de 18 anos. O voto é obrigatório para os maiores de 18 anos.","voto facultativo art14"],["DC","Direitos sociais, nacionalidade e direitos políticos","Quais as idades mínimas de elegibilidade?","35 anos: Presidente, Vice e Senador. 30: Governador e Vice. 21: Deputado, Prefeito, Vice-Prefeito e juiz de paz. 18: Vereador (art. 14, §3º, VI).","idade elegibilidade art14"],["DC","Direitos sociais, nacionalidade e direitos políticos","Militar alistável pode ser candidato? (art. 14, §8º)","Sim. Com menos de 10 anos de serviço, deve afastar-se da atividade. Com mais de 10, é agregado e, se eleito, passa para a inatividade no ato da diplomação.","militar elegível art14 §8"],["DC","Organização político-administrativa do Estado","Quais entes compõem a organização político-administrativa (art. 18)?","União, Estados, Distrito Federal e Municípios, todos autônomos, nos termos da Constituição. Brasília é a capital federal.","art18 entes autonomia"],["DC","Organização político-administrativa do Estado","Quem tem competência privativa para legislar sobre normas gerais das polícias militares e dos corpos de bombeiros militares?","A União (art. 22, XXI): organização, efetivos, material bélico, garantias, convocação e mobilização das PMs e dos CBMs.","art22 xxi pm"],["DC","Organização político-administrativa do Estado","Na competência legislativa concorrente (art. 24), qual o papel da União?","Limita-se a estabelecer normas gerais. Os Estados suplementam a legislação federal e, na ausência de norma geral, exercem competência plena.","concorrente art24 normas gerais"],["DC","Organização político-administrativa do Estado","Lei Orgânica Municipal: qual o rito de aprovação (art. 29)?","Votação em dois turnos, com interstício mínimo de dez dias, e aprovação por dois terços dos membros da Câmara Municipal.","lei orgânica art29 dois terços"],["DC","Organização político-administrativa do Estado","A União pode intervir nos Estados para pôr termo a grave comprometimento da ordem pública?","Sim (art. 34, III). A intervenção federal é exceção à autonomia dos entes e depende de decreto do Presidente da República.","intervenção art34"],["DC","Administração pública (arts. 37 a 41)","Qual a validade do concurso público (art. 37, III)?","Até dois anos, prorrogável uma vez, por igual período.","concurso validade art37"],["DC","Administração pública (arts. 37 a 41)","Qual o prazo para a aquisição de estabilidade e como se perde o cargo do servidor estável (arts. 41)?","Estabilidade após três anos de efetivo exercício. Perde-se o cargo por sentença judicial transitada em julgado, processo administrativo com ampla defesa ou avaliação periódica de desempenho insatisfatória.","estabilidade art41 três anos"],["DC","Administração pública (arts. 37 a 41)","Quem pode exercer funções de confiança (art. 37, V)?","Exclusivamente servidores ocupantes de cargo efetivo. Os cargos em comissão destinam-se apenas a direção, chefia e assessoramento.","função confiança cargo comissão art37"],["DC","Administração pública (arts. 37 a 41)","Quais acumulações remuneradas de cargos a CF permite (art. 37, XVI)?","Dois cargos de professor; um de professor com outro técnico ou científico; dois cargos ou empregos privativos de profissionais de saúde com profissões regulamentadas. Exige compatibilidade de horários.","acumulação art37 xvi"],["DC","Administração pública (arts. 37 a 41)","Pode a publicidade oficial conter nome ou imagem de autoridade (art. 37, §1º)?","Não. Deve ter caráter educativo, informativo ou de orientação social, sem nomes, símbolos ou imagens que caracterizem promoção pessoal de autoridades ou servidores.","publicidade promoção pessoal art37"],["DC","Poderes Legislativo, Executivo e Judiciário: noções","Como se compõe a Câmara dos Deputados?","Representantes do povo, eleitos pelo sistema proporcional, com mandato de quatro anos. O número de deputados é fixado por lei complementar (art. 45).","câmara proporcional art45"],["DC","Poderes Legislativo, Executivo e Judiciário: noções","Como se compõe o Senado Federal?","Representantes dos Estados e do DF, eleitos pelo princípio majoritário: três senadores por unidade, com dois suplentes e mandato de oito anos (art. 46).","senado três senadores oito anos"],["DC","Poderes Legislativo, Executivo e Judiciário: noções","Quando começa o mandato do Presidente da República, de quatro anos?","Em 5 de janeiro do ano seguinte ao da eleição (art. 82, EC 111/2021). O mandato dos governadores começa em 6 de janeiro.","presidente mandato 5 janeiro"],["DC","Poderes Legislativo, Executivo e Judiciário: noções","Como são escolhidos os ministros do STF (art. 101)?","São 11 ministros, nomeados pelo Presidente após aprovação por maioria absoluta do Senado, entre cidadãos com mais de 35 e menos de 70 anos, de notável saber jurídico e reputação ilibada.","stf onze ministros art101"],["DC","Poderes Legislativo, Executivo e Judiciário: noções","Qual o quórum para aprovar emenda à Constituição (art. 60, §2º)?","Três quintos dos membros de cada Casa do Congresso, em dois turnos de discussão e votação.","pec três quintos art60"],["DC","Funções essenciais à Justiça","Como a CF define o Ministério Público (art. 127)?","Instituição permanente, essencial à função jurisdicional do Estado, incumbida da defesa da ordem jurídica, do regime democrático e dos interesses sociais e individuais indisponíveis.","mp art127"],["DC","Funções essenciais à Justiça","Quais os princípios institucionais do Ministério Público (art. 127, §1º)?","Unidade, indivisibilidade e independência funcional.","mp princípios unidade indivisibilidade"],["DC","Funções essenciais à Justiça","Qual função do MP é muito cobrada em concursos de polícia (art. 129, VII)?","Exercer o controle externo da atividade policial, na forma da lei complementar. Também promove, privativamente, a ação penal pública (art. 129, I).","mp controle externo polícia art129"],["DC","Funções essenciais à Justiça","Lacuna: o advogado é indispensável à ___ da justiça, sendo inviolável por seus atos e manifestações, nos limites da lei (art. 133).","Administração. O advogado é indispensável à administração da justiça.","advogado art133"],["DC","Funções essenciais à Justiça","Qual a missão da Defensoria Pública (art. 134)?","Instituição permanente, essencial à função jurisdicional, que orienta juridicamente e defende, em todos os graus, os direitos individuais e coletivos dos necessitados.","defensoria art134 necessitados"],["DC","Defesa do Estado e das instituições democráticas","Para que se decreta o estado de defesa (art. 136)?","Para preservar ou restabelecer, em locais restritos e determinados, a ordem pública ou a paz social ameaçadas por grave e iminente instabilidade institucional ou atingidas por calamidades naturais de grandes proporções.","estado defesa art136"],["DC","Defesa do Estado e das instituições democráticas","Qual o prazo do estado de defesa?","Não pode ser superior a 30 dias, prorrogável uma vez por igual período, se persistirem as razões que justificaram sua decretação (art. 136, §2º).","estado defesa prazo trinta dias"],["DC","Defesa do Estado e das instituições democráticas","Pegadinha: o Congresso autoriza antes o estado de defesa e o de sítio?","No estado de defesa, o decreto é editado e depois submetido ao Congresso. No estado de sítio, o Presidente solicita autorização prévia, por maioria absoluta (arts. 136, §4º, e 137).","defesa sítio congresso autorização"],["DC","Defesa do Estado e das instituições democráticas","Quando se decreta o estado de sítio (art. 137)?","Em caso de comoção grave de repercussão nacional ou ineficácia de medida tomada durante o estado de defesa; e em caso de declaração de estado de guerra ou resposta a agressão armada estrangeira.","estado sítio hipóteses art137"],["DC","Defesa do Estado e das instituições democráticas","Na vigência do estado de defesa, qual o prazo máximo da prisão por crime contra o Estado, salvo autorização judicial (art. 136, §3º)?","Dez dias. A prisão será comunicada imediatamente pelo executor ao juiz competente, que a relaxará se ilegal.","prisão dez dias estado defesa"],["DC","Segurança pública (art. 144)","Lacuna (art. 144, caput): a segurança pública, dever do Estado, direito e responsabilidade de todos, destina-se à preservação da ___ ___ e da incolumidade das pessoas e do patrimônio.","Ordem pública. Órgãos: polícia federal, PRF, polícia ferroviária federal, polícias civis, polícias militares e corpos de bombeiros militares e polícias penais.","art144 caput órgãos"],["DC","Segurança pública (art. 144)","Quais as atribuições das polícias militares e dos corpos de bombeiros militares (art. 144, §5º)?","À PM cabem a polícia ostensiva e a preservação da ordem pública. Aos bombeiros militares, além das atribuições legais, a execução de atividades de defesa civil.","pm bombeiros art144 §5"],["DC","Segurança pública (art. 144)","A quem se subordinam as polícias militares e os corpos de bombeiros (art. 144, §6º)?","Aos Governadores dos Estados e do DF. São forças auxiliares e reserva do Exército.","subordinação governador forças auxiliares"],["DC","Segurança pública (art. 144)","Certo ou errado: a polícia civil exerce funções de polícia judiciária e apura infrações penais, inclusive as militares.","Errado. Polícia civil apura infrações penais, exceto as militares, e exerce polícia judiciária, ressalvada a competência da União. É dirigida por delegado de carreira (art. 144, §4º).","polícia civil art144 §4"],["DC","Segurança pública (art. 144)","Qual a função constitucional das guardas municipais (art. 144, §8º)?","Os Municípios podem constituí-las para a proteção de seus bens, serviços e instalações, conforme dispuser a lei.","guarda municipal art144 §8"],["DC","Forças Armadas, polícias militares e corpos de bombeiros militares","Quais as destinações das Forças Armadas (art. 142)?","Defesa da Pátria, garantia dos poderes constitucionais e, por iniciativa de qualquer destes, garantia da lei e da ordem. Estão sob a autoridade suprema do Presidente da República.","forças armadas art142 destinação"],["DC","Forças Armadas, polícias militares e corpos de bombeiros militares","Cabe habeas corpus contra punições disciplinares militares (art. 142, §2º)?","Não. Não cabe habeas corpus em relação a punições disciplinares militares, embora caiba contra ilegalidades como a incompetência da autoridade.","habeas corpus punição disciplinar §2"],["DC","Forças Armadas, polícias militares e corpos de bombeiros militares","O que é vedado aos militares quanto a greve e sindicalização (art. 142, §3º, IV)?","Ao militar são proibidas a sindicalização e a greve. Em atividade, também não pode estar filiado a partido político (art. 142, §3º, V).","militar greve sindicalização partido"],["DC","Forças Armadas, polícias militares e corpos de bombeiros militares","Quem são os militares dos Estados (art. 42)?","Os membros das polícias militares e dos corpos de bombeiros militares, instituições organizadas com base na hierarquia e disciplina, são militares dos Estados, do DF e dos Territórios.","art42 militares estados hierarquia"],["DC","Forças Armadas, polícias militares e corpos de bombeiros militares","Qual a competência da Justiça Militar estadual (art. 125, §4º)?","Processar e julgar os militares dos Estados nos crimes militares definidos em lei e nas ações contra atos disciplinares militares, ressalvada a competência do júri quando a vítima for civil.","justiça militar art125 §4"],["DH","Estatuto da Criança e do Adolescente (Lei 8.069/90)","Pelo ECA, quem é criança e quem é adolescente?","Criança é a pessoa até 12 anos incompletos; adolescente, aquela entre 12 e 18 anos de idade (art. 2º). Excepcionalmente, o ECA se aplica a pessoas entre 18 e 21 anos.","eca idade conceito"],["DH","Estatuto da Criança e do Adolescente (Lei 8.069/90)","Qual o prazo máximo da medida de internação e quando a liberação é compulsória?","A internação não pode exceder 3 anos e a liberação é compulsória aos 21 anos de idade (art. 121). Não tem prazo determinado, mas exige reavaliação a cada 6 meses, no máximo.","internacao prazo socioeducativa"],["DH","Estatuto da Criança e do Adolescente (Lei 8.069/90)","Certo ou errado: criança de 10 anos que pratica ato infracional recebe medida socioeducativa.","Errado. Criança que pratica ato infracional sujeita-se apenas a medidas de proteção (art. 101), aplicadas pelo Conselho Tutelar. Medidas socioeducativas são exclusivas de adolescentes.","ato-infracional crianca protecao"],["DH","Estatuto da Criança e do Adolescente (Lei 8.069/90)","Qual o prazo máximo da internação provisória, antes da sentença?","Quarenta e cinco dias (art. 108). A decisão deve ser fundamentada em indícios suficientes de autoria e materialidade e na necessidade imperiosa da medida.","internacao-provisoria prazo 45dias"],["DH","Estatuto da Criança e do Adolescente (Lei 8.069/90)","Na adoção, qual a idade mínima do adotante e a diferença mínima de idade para o adotando?","O adotante deve ser maior de 18 anos, independentemente do estado civil, e ser pelo menos 16 anos mais velho que o adotando (art. 42).","adocao idade diferenca"],["DH","Lei Maria da Penha (Lei 11.340/06)","Quais são as formas de violência doméstica e familiar previstas no art. 7º da Lei Maria da Penha?","Cinco: física, psicológica, sexual, patrimonial e moral. Pegadinha: a lista é exemplificativa quanto às condutas, mas essas são as formas legais.","formas-violencia art7 maria-da-penha"],["DH","Lei Maria da Penha (Lei 11.340/06)","Em quanto tempo o juiz deve decidir sobre as medidas protetivas de urgência após receber o pedido?","Em até 48 horas (art. 18). O pedido pode ser feito pela ofendida à autoridade policial, que o encaminha ao juiz, ou diretamente pelo Ministério Público.","medidas-protetivas 48horas"],["DH","Lei Maria da Penha (Lei 11.340/06)","Certo ou errado: a Lei 9.099/95 (transação penal e suspensão condicional do processo) pode ser aplicada aos crimes da Lei Maria da Penha.","Errado. O art. 41 afasta a Lei 9.099/95 nos crimes de violência doméstica contra a mulher, independentemente da pena. A Súmula 536 do STJ confirma: não cabem suspensão condicional do processo nem transação penal.","juizado art41 sumula536"],["DH","Lei Maria da Penha (Lei 11.340/06)","Qual a pena do feminicídio após a Lei 14.994/24?","Reclusão de 20 a 40 anos. O feminicídio passou a ser crime autônomo (art. 121-A do CP), e não mais qualificadora do homicídio.","feminicidio 14994 pena"],["DH","Lei Maria da Penha (Lei 11.340/06)","Qual a natureza da ação penal na lesão corporal leve cometida em violência doméstica contra a mulher?","Pública incondicionada (Súmula 542 do STJ). A vítima não precisa representar, e a polícia e o Ministério Público atuam mesmo sem a vontade dela.","acao-penal sumula542 lesao-corporal"],["DH","Organizações criminosas (Lei 12.850/13)","Qual o conceito de organização criminosa na Lei 12.850/13?","Associação de 4 ou mais pessoas, estruturalmente ordenada e com divisão de tarefas, ainda que informal, para obter vantagem mediante infrações com pena máxima superior a 4 anos ou de caráter transnacional.","conceito quatro-pessoas art1"],["DH","Organizações criminosas (Lei 12.850/13)","Qual a pena do crime de promover, constituir, financiar ou integrar organização criminosa?","Reclusão de 3 a 8 anos e multa (art. 2º), sem prejuízo das penas das demais infrações praticadas, como violência.","pena art2 reclusao"],["DH","Organizações criminosas (Lei 12.850/13)","Quais benefícios o colaborador premiado pode receber?","Perdão judicial, redução da pena privativa de liberdade em até 2/3 ou sua substituição por pena restritiva de direitos (art. 4º), desde que a colaboração seja efetiva e voluntária.","colaboracao-premiada beneficios art4"],["DH","Organizações criminosas (Lei 12.850/13)","Certo ou errado: o juiz participa das negociações do acordo de colaboração premiada.","Errado. O juiz não participa das negociações, que ocorrem entre delegado, Ministério Público e colaborador com seu defensor. Ao juiz cabe homologar o acordo, verificando regularidade, legalidade e voluntariedade (art. 4º, §6º).","colaboracao juiz art4"],["DH","Organizações criminosas (Lei 12.850/13)","Qual o prazo da infiltração de agentes de polícia em organização criminosa?","Até 6 meses, sem prejuízo de renovações, mediante autorização judicial fundamentada e comprovada a necessidade (art. 10). A infiltração depende de indícios de infração.","infiltracao prazo 6meses"],["DH","Crimes hediondos (Lei 8.072/90)","Quais crimes são equiparados a hediondos?","Tortura, tráfico ilícito de entorpecentes e terrorismo (art. 5º, XLIII, da CF). Pegadinha: não são hediondos pela lei, mas recebem o mesmo tratamento.","equiparados tortura trafico terrorismo"],["DH","Crimes hediondos (Lei 8.072/90)","O que a Lei 8.072/90 veda para os crimes hediondos e equiparados?","Anistia, graça, indulto e fiança (art. 2º). Pegadinha: não impede liberdade provisória sem fiança nem o recurso em liberdade.","vedacoes anistia fianca indulto"],["DH","Crimes hediondos (Lei 8.072/90)","Qual o prazo da prisão temporária nos crimes hediondos e equiparados?","30 dias, prorrogáveis por mais 30 em caso de extrema e comprovada necessidade (art. 2º, §4º). Nos crimes comuns, o prazo é de 5 dias, prorrogável por mais 5.","prisao-temporaria 30dias prazo"],["DH","Crimes hediondos (Lei 8.072/90)","Certo ou errado: todo homicídio é crime hediondo.","Errado. O homicídio simples só é hediondo se praticado em atividade típica de grupo de extermínio. É hediondo o homicídio qualificado, inclusive o feminicídio e o praticado contra menor de 14 anos (Lei 14.344/22).","homicidio qualificado feminicidio"],["DH","Crimes hediondos (Lei 8.072/90)","Qual o requisito de cumprimento de pena para o livramento condicional em crime hediondo?","Mais de 2/3 da pena cumprida, desde que o condenado não seja reincidente específico em crimes dessa natureza (art. 83, V, do CP).","livramento-condicional 2/3 reincidente"],["DH","Juizados Especiais Criminais (Lei 9.099/95)","O que são infrações penais de menor potencial ofensivo?","Contravenções penais e crimes cuja pena máxima cominada não seja superior a 2 anos, cumulada ou não com multa (art. 61).","menor-potencial 2anos competencia"],["DH","Juizados Especiais Criminais (Lei 9.099/95)","O que ocorre com o autor do fato que, após o termo circunstanciado, é encaminhado ao juizado ou se compromete a comparecer?","Não se impõe prisão em flagrante nem se exige fiança (art. 69, parágrafo único). O termo circunstanciado é lavrado pela autoridade policial e enviado ao juizado.","tco flagrante art69"],["DH","Juizados Especiais Criminais (Lei 9.099/95)","O que é a transação penal e quem a propõe?","É a proposta do Ministério Público de aplicação imediata de pena restritiva de direitos ou multa, sem processo (art. 76). Não cabe a quem foi beneficiado nos últimos 5 anos pelo mesmo instituto.","transacao-penal art76 mp"],["DH","Juizados Especiais Criminais (Lei 9.099/95)","Qual a pena mínima exigida e o prazo da suspensão condicional do processo?","Pena mínima cominada igual ou inferior a 1 ano; prazo de suspensão de 2 a 4 anos (art. 89). Cabe a crimes de qualquer pena máxima, não só aos de menor potencial.","sursis-processual art89 prazo"],["DH","Juizados Especiais Criminais (Lei 9.099/95)","Certo ou errado: a Lei 9.099/95 aplica-se na Justiça Militar.","Errado. O art. 90-A (Lei 9.839/99) afasta a Lei 9.099/95 no âmbito da Justiça Militar. Pegadinha clássica para concursos de PM.","justica-militar art90a pegadinha"],["DH","Crimes de racismo e igualdade racial (Lei 7.716/89)","Qual a natureza constitucional do crime de racismo?","Inafiançável e imprescritível, sujeito à pena de reclusão (art. 5º, XLII, da CF).","racismo imprescritivel inafiancavel"],["DH","Crimes de racismo e igualdade racial (Lei 7.716/89)","Quais discriminações a Lei 7.716/89 pune?","As resultantes de preconceito de raça, cor, etnia, religião ou procedência nacional (art. 1º).","art1 preconceito bens-protegidos"],["DH","Crimes de racismo e igualdade racial (Lei 7.716/89)","Qual a pena do art. 20 da Lei 7.716/89 (praticar, induzir ou incitar discriminação)?","Reclusão de 1 a 3 anos e multa. Se cometido por meio de comunicação social ou publicação de qualquer natureza, a pena sobe para reclusão de 2 a 5 anos e multa.","art20 pena incitar"],["DH","Crimes de racismo e igualdade racial (Lei 7.716/89)","Como a injúria racial é tratada desde a Lei 14.532/23?","Passou a ser crime da Lei 7.716/89 (art. 2º-A), com pena de reclusão de 2 a 5 anos e multa, deixando de ser mera forma de injúria do Código Penal.","injuria-racial 14532 art2a"],["DH","Crimes de racismo e igualdade racial (Lei 7.716/89)","Qual lei instituiu o Estatuto da Igualdade Racial e qual seu objetivo?","Lei 12.288/10. Busca garantir à população negra a igualdade de oportunidades e a defesa dos direitos étnicos, combatendo a discriminação e as demais formas de intolerância étnica.","igualdade-racial 12288 estatuto"],["DH","Estatuto do Idoso e da Pessoa com Deficiência","Quem é idoso para o Estatuto do Idoso e quem tem prioridade especial entre eles?","Pessoa com idade igual ou superior a 60 anos. Entre os idosos, têm prioridade especial os maiores de 80 anos (Lei 13.466/17).","idoso 60anos 80anos prioridade"],["DH","Estatuto do Idoso e da Pessoa com Deficiência","Qual procedimento se aplica aos crimes do Estatuto do Idoso com pena máxima de até 4 anos?","O da Lei 9.099/95 (art. 94). O STF entendeu que se aplica só o procedimento, e não as medidas despenalizadoras como a transação penal.","art94 procedimento 4anos"],["DH","Estatuto do Idoso e da Pessoa com Deficiência","Qual percentual de vagas de estacionamento é reservado a idosos e a pessoas com deficiência?","Idosos, 5% das vagas (Lei 10.741/03, art. 41); pessoas com deficiência, 2%, com mínimo de 1 vaga (Lei 13.146/15, art. 47).","estacionamento 5% 2% vagas"],["DH","Estatuto do Idoso e da Pessoa com Deficiência","Como a Lei 13.146/15 (Lei Brasileira de Inclusão) define pessoa com deficiência?","Quem tem impedimento de longo prazo de natureza física, mental, intelectual ou sensorial que, em interação com uma ou mais barreiras, pode obstruir sua participação plena e efetiva na sociedade (art. 2º).","lbi conceito deficiencia"],["DH","Estatuto do Idoso e da Pessoa com Deficiência","Certo ou errado: a deficiência afeta a capacidade civil da pessoa.","Errado. A deficiência não afeta a plena capacidade civil da pessoa, inclusive para casar, constituir união estável, exercer direitos sexuais e reprodutivos e ter guarda e adotar (art. 6º).","capacidade-civil art6 lbi"],["HP","Pernambuco colonial: capitania de Duarte Coelho e economia açucareira","Quem foi o donatário da capitania de Pernambuco e qual sua sede?","Duarte Coelho Pereira, que recebeu a capitania em 1534 e a chamou de Nova Lusitânia. Fundou a vila de Olinda, sede da capitania.","duarte-coelho olinda capitania"],["HP","Pernambuco colonial: capitania de Duarte Coelho e economia açucareira","Por que a capitania de Pernambuco prosperou no século XVI?","Pelo cultivo da cana-de-açúcar e pelos engenhos, favorecidos pelo solo de massapê fértil e pela proximidade do litoral com a Europa. Foi a capitania mais próspera do período.","acucar massape engenhos"],["HP","Pernambuco colonial: capitania de Duarte Coelho e economia açucareira","Qual foi a mão de obra usada nos engenhos pernambucanos?","Inicialmente indígenas escravizados; depois predominou a mão de obra de africanos escravizados, trazidos pelo tráfico atlântico.","escravidao mao-de-obra engenho"],["HP","Pernambuco colonial: capitania de Duarte Coelho e economia açucareira","Certo ou errado: as capitanias hereditárias foram criadas por D. João III, e Pernambuco foi uma das poucas bem-sucedidas.","Certo. D. João III instituiu o sistema a partir de 1534, e Pernambuco, com Duarte Coelho, e São Vicente destacaram-se como as capitanias de maior sucesso.","capitanias-hereditarias dom-joao-iii"],["HP","Invasão holandesa e governo de Maurício de Nassau","Quem invadiu Pernambuco em 1630 e por quê?","A Companhia das Índias Ocidentais (WIC), da Holanda, interessada no controle da produção açucareira, após os holandeses serem excluídos do comércio do açúcar durante a União Ibérica.","wic 1630 uniao-iberica"],["HP","Invasão holandesa e governo de Maurício de Nassau","Quando Maurício de Nassau governou o Brasil holandês?","De 1637 a 1644, como governador-geral da colônia holandesa, com sede em Recife.","nassau 1637 1644"],["HP","Invasão holandesa e governo de Maurício de Nassau","Cite realizações de Nassau no Recife.","Urbanizou Recife (Mauritsstad), com pontes e palácios, e trouxe artistas e cientistas, como Frans Post e Albert Eckhout. Adotou ainda tolerância religiosa.","mauritsstad recife frans-post"],["HP","Invasão holandesa e governo de Maurício de Nassau","Certo ou errado: o governo de Nassau foi marcado por tolerância religiosa.","Certo. Nassau adotou política de tolerância religiosa, permitindo a presença de católicos e judeus, embora o Estado fosse ligado à igreja calvinista.","tolerancia-religiosa nassau"],["HP","Insurreição Pernambucana e Restauração","Quando começou a Insurreição Pernambucana e quem foi seu principal líder?","Em 1645, sob a liderança de João Fernandes Vieira, contra o domínio holandês, após a saída de Nassau e o aumento da cobrança de dívidas dos senhores de engenho.","1645 fernandes-vieira insurreicao"],["HP","Insurreição Pernambucana e Restauração","Quais líderes simbolizam a união de grupos na luta contra os holandeses?","Fernandes Vieira (colono branco), Henrique Dias (negro) e Felipe Camarão (indígena), com André Vidal de Negreiros. A tradição os associa à união das três etnias.","henrique-dias camarao vidal"],["HP","Insurreição Pernambucana e Restauração","Quando ocorreram as batalhas dos Montes Guararapes?","Em 1648 e 1649. Tradicionalmente, são vistas como o berço do Exército Brasileiro.","guararapes 1648 1649"],["HP","Insurreição Pernambucana e Restauração","Quando e onde os holandeses se renderam definitivamente?","Em 1654, com a capitulação no Recife (Campina do Taborda), encerrando o domínio holandês em Pernambuco.","1654 capitulacao recife"],["HP","Guerra dos Mascates","Quem eram os lados da Guerra dos Mascates?","Os senhores de engenho de Olinda, endividados e ligados à aristocracia rural, contra os comerciantes portugueses (mascates) do Recife, credores dos primeiros.","olinda recife mascates"],["HP","Guerra dos Mascates","Qual foi o estopim da Guerra dos Mascates?","A elevação do Recife à condição de vila autônoma, desligada de Olinda, em 1709, com a instalação do pelourinho em 1710, símbolo da autonomia.","pelourinho 1710 vila"],["HP","Guerra dos Mascates","Em que período ocorreu a Guerra dos Mascates?","Entre 1710 e 1711, no período colonial.","1710 1711 periodo"],["HP","Guerra dos Mascates","Qual foi o resultado da Guerra dos Mascates?","Vitória dos comerciantes do Recife: manteve-se sua autonomia como vila, e o Recife passou a ganhar importância política e econômica, tornando-se depois sede da capitania.","resultado autonomia recife"],["HP","Revolução Pernambucana de 1817","Quando começou a Revolução Pernambucana de 1817 e onde?","Em 6 de março de 1817, em Recife. Os revoltosos proclamaram a República de Pernambuco e instalaram um governo provisório, que durou pouco mais de dois meses.","1817 recife republica"],["HP","Revolução Pernambucana de 1817","Quais as causas da Revolução de 1817?","Crise econômica, impostos altos para sustentar a Corte no Rio, privilégios dos portugueses e influência de ideias iluministas e republicanas.","causas impostos iluminismo"],["HP","Revolução Pernambucana de 1817","Cite líderes da Revolução de 1817.","Domingos José Martins, o padre João Ribeiro, Frei Caneca, Domingos Teotônio Jorge e José de Barros Lima (o Leão Coroado).","lideres domingos-jose-martins"],["HP","Revolução Pernambucana de 1817","Qual a relação entre a bandeira de 1817 e a bandeira atual de Pernambuco?","A bandeira do movimento de 1817 inspirou a bandeira atual do estado, símbolo do ideal republicano e libertário.","bandeira 1817 simbolo"],["HP","Confederação do Equador (1824)","Qual foi a causa imediata da Confederação do Equador?","A dissolução da Assembleia Constituinte e a outorga da Constituição de 1824 por D. Pedro I, com o Poder Moderador, vista como autoritária e centralizadora.","causas pedro-i constituicao-1824"],["HP","Confederação do Equador (1824)","Quem liderou a Confederação do Equador?","Manuel de Carvalho Pais de Andrade, aclamado presidente, com Frei Caneca como principal ideólogo. Proclamada em 2 de julho de 1824, a república buscava reunir províncias do Nordeste.","carvalho frei-caneca 1824"],["HP","Confederação do Equador (1824)","Que outras províncias aderiram ao movimento?","Ceará, Paraíba e Rio Grande do Norte, além de Pernambuco.","provincias ceara paraiba"],["HP","Confederação do Equador (1824)","Qual o destino de Frei Caneca?","Foi condenado à morte e executado em 1825, em Recife, tornando-se mártir da liberdade. Teve seu pensamento difundido pelo jornal Typhis Pernambucano.","frei-caneca 1825 martir"],["HP","Revolta Praieira (1848)","Por que a revolta é chamada de Praieira?","Pelo nome do Partido Liberal praieiro, ligado ao jornal Diário Novo, impresso na Rua da Praia, em Recife. Os adversários conservadores eram os guabirus.","praieira rua-da-praia diario-novo"],["HP","Revolta Praieira (1848)","Quando ocorreu a Praieira e qual sua importância?","Entre 1848 e 1850, foi a última grande revolta provincial pernambucana do Império, ligada à disputa entre liberais e conservadores e a reivindicações sociais.","1848 1850 imperio"],["HP","Revolta Praieira (1848)","O que defendia o Manifesto ao Mundo, de Borges da Fonseca?","Voto livre e universal, liberdade de imprensa, trabalho como garantia de vida para o cidadão e nacionalização do comércio varejista, em oposição ao domínio português.","manifesto borges-da-fonseca voto"],["HP","Revolta Praieira (1848)","Cite líderes da Praieira.","Antônio Borges da Fonseca, Pedro Ivo Veloso da Silveira e Nunes Machado, que morreu em 1849 durante o ataque dos rebeldes ao Recife.","nunes-machado pedro-ivo lideres"],["HP","Abolição da escravidão e movimentos sociais do século XIX","Quem foi Joaquim Nabuco e qual seu papel na abolição?","Pernambucano nascido em Recife, foi político e jornalista, principal líder do movimento abolicionista no Parlamento. Escreveu O Abolicionismo (1883).","nabuco abolicionismo recife"],["HP","Abolição da escravidão e movimentos sociais do século XIX","Ordene as leis do processo de abolição.","Eusébio de Queirós (1850, fim do tráfico), Ventre Livre (1871), Sexagenários (1885) e Lei Áurea (13 de maio de 1888).","leis-abolicionistas lei-aurea"],["HP","Abolição da escravidão e movimentos sociais do século XIX","O que foi o Clube do Cupim?","Sociedade abolicionista do Recife que ajudava escravizados a fugir e a se esconder, ligada à rede de resistência à escravidão no fim do Império.","clube-do-cupim recife abolicionista"],["HP","Abolição da escravidão e movimentos sociais do século XIX","O que foi a Guerra dos Marimbondos (1851-1852) em Pernambuco?","Revolta popular contra o registro civil de nascimentos e óbitos. Os pobres temiam que ele servisse para escravizar libertos ou recrutar para o serviço militar. Teve destaque de mulheres (Marias-da-Fonte).","marimbondos registro-civil 1851"],["HP","República Velha: coronelismo, cangaço e oligarquias","O que foi o coronelismo na República Velha?","Sistema de poder local baseado em troca de favores entre coronéis e governo, com voto de cabresto, mandonismo e fraude eleitoral. Analisado por Victor Nunes Leal.","coronelismo voto-de-cabresto"],["HP","República Velha: coronelismo, cangaço e oligarquias","O que foi o cangaço e quem foi seu líder mais famoso?","Banditismo social do sertão nordestino, em bandos armados. Seu maior líder foi Lampião (Virgulino Ferreira da Silva), pernambucano de Serra Talhada.","cangaco lampiao serra-talhada"],["HP","República Velha: coronelismo, cangaço e oligarquias","Onde e quando Lampião morreu?","Em 28 de julho de 1938, na Grota do Angico, em Sergipe, morto por forças policiais, junto de Maria Bonita e outros cangaceiros.","lampiao 1938 angico"],["HP","República Velha: coronelismo, cangaço e oligarquias","Quem dominou a política pernambucana no início da República e quem o derrubou?","A oligarquia de Rosa e Silva dominou a política local; foi derrubada em 1911 com a eleição de Dantas Barreto ao governo do estado, no contexto das salvações de Hermes da Fonseca.","rosa-e-silva dantas-barreto oligarquia"],["HP","Era Vargas, Interventoria e Ligas Camponesas","Quem foi interventor em Pernambuco durante o Estado Novo?","Agamenon Magalhães, de 1937 a 1945. Interventores eram nomeados por Vargas para governar os estados, no lugar dos governadores.","agamenon interventor estado-novo"],["HP","Era Vargas, Interventoria e Ligas Camponesas","Que evento ocorrido no Recife em 1930 contribuiu para a Revolução de 1930?","O assassinato de João Pessoa, presidente da Paraíba e candidato a vice na chapa de oposição, em 26 de julho de 1930, numa confeitaria do Recife.","joao-pessoa 1930 revolucao"],["HP","Era Vargas, Interventoria e Ligas Camponesas","O que foram as Ligas Camponesas?","Movimento de trabalhadores rurais surgido em 1955 no Engenho Galileia, em Vitória de Santo Antão, liderado por Francisco Julião, que defendia a reforma agrária.","ligas-camponesas galileia juliao"],["HP","Era Vargas, Interventoria e Ligas Camponesas","Qual era a função do interventor na Era Vargas?","Chefiar o estado, nomeado por Vargas após 1930, substituindo os governadores eleitos e centralizando o poder em favor do governo federal.","interventoria centralizacao 1930"],["HP","Regime militar e redemocratização em Pernambuco","O que ocorreu com o governador Miguel Arraes em 1964?","Foi deposto e preso após o golpe militar, e depois partiu para o exílio, na Argélia. Era governador desde 1963 e simpatizante das reformas de base.","arraes 1964 exilio"],["HP","Regime militar e redemocratização em Pernambuco","Quem foi Dom Hélder Câmara?","Arcebispo de Olinda e Recife de 1964 a 1985, defensor dos direitos humanos e crítico da ditadura militar, conhecido como o bispo dos pobres.","dom-helder direitos-humanos igreja"],["HP","Regime militar e redemocratização em Pernambuco","Quem foi o padre Henrique Pereira Neto?","Assessor de Dom Hélder, assassinado em 1969 no Recife, por repressores do regime militar, e tornou-se símbolo da violência da ditadura em Pernambuco.","padre-henrique 1969 repressao"],["HP","Regime militar e redemocratização em Pernambuco","Como Miguel Arraes voltou à vida política?","Retornou ao Brasil em 1979, após a Lei da Anistia, e foi eleito governador de Pernambuco em 1986, no período da redemocratização.","anistia 1979 arraes-1986"],["HP","Aspectos geográficos, regiões e cultura de Pernambuco","Quais são as mesorregiões de Pernambuco segundo o IBGE?","Cinco: Metropolitana do Recife, Mata, Agreste, Sertão e São Francisco Pernambucano.","mesorregioes ibge regioes"],["HP","Aspectos geográficos, regiões e cultura de Pernambuco","Com quais estados Pernambuco faz divisa?","Paraíba, Ceará, Piauí, Bahia e Alagoas. A leste, é banhado pelo Oceano Atlântico.","limites divisas estados"],["HP","Aspectos geográficos, regiões e cultura de Pernambuco","O que é Fernando de Noronha para Pernambuco?","Arquipélago pertencente ao estado, que o administra como distrito estadual. Foi reconhecido como Patrimônio Natural da Humanidade pela Unesco em 2001.","fernando-de-noronha unesco arquipelago"],["HP","Aspectos geográficos, regiões e cultura de Pernambuco","Qual a importância cultural do frevo?","Ritmo e dança do carnaval do Recife. O frevo foi reconhecido como Patrimônio Cultural Imaterial da Humanidade pela Unesco em 2012.","frevo carnaval unesco"],["HP","Economia pernambucana: cana, algodão, polo industrial e Suape","Onde se concentra a cana-de-açúcar em Pernambuco?","Na Zona da Mata, onde ela é cultivada desde a colônia. O algodão teve destaque histórico no Agreste e no Sertão.","cana zona-da-mata algodao"],["HP","Economia pernambucana: cana, algodão, polo industrial e Suape","O que é Suape e onde fica?","Complexo industrial portuário nos municípios de Ipojuca e Cabo de Santo Agostinho, que abriga a Refinaria Abreu e Lima e estaleiros, entre outras indústrias.","suape ipojuca refinaria"],["HP","Economia pernambucana: cana, algodão, polo industrial e Suape","Qual polo econômico se destaca no Agreste pernambucano?","O Polo de Confecções, com cidades como Caruaru, Santa Cruz do Capibaribe e Toritama, grande produtor de roupas.","confeccoes agreste caruaru"],["HP","Economia pernambucana: cana, algodão, polo industrial e Suape","Relacione cada local à atividade econômica: Araripina, Petrolina e Goiana.","Araripina: polo gesseiro do Araripe. Petrolina: fruticultura irrigada (manga, uva) no Vale do São Francisco. Goiana: polo automotivo (Stellantis/Jeep).","gesso fruticultura automotivo"],["DP","Princípios e aplicação da lei penal","O que afirma o princípio da legalidade (art. 1º do CP)?","Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal. Também decorre do art. 5º, XXXIX, da CF.","legalidade anterioridade art1"],["DP","Princípios e aplicação da lei penal","Certo ou errado: lei penal posterior mais benéfica retroage.","Certo. A lei posterior que favorece o agente se aplica ao fato anterior, mesmo já decidido por sentença condenatória transitada em julgado (art. 2º, parágrafo único, CP; art. 5º, XL, CF).","retroatividade lei-benefica"],["DP","Princípios e aplicação da lei penal","Qual teoria define o tempo do crime no CP?","Teoria da atividade (art. 4º): considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado.","tempo-do-crime atividade"],["DP","Princípios e aplicação da lei penal","Qual teoria define o lugar do crime no CP?","Teoria da ubiquidade ou mista (art. 6º): lugar do crime é onde ocorreu a ação ou omissão, no todo ou em parte, bem como onde se produziu ou deveria produzir-se o resultado.","lugar-do-crime ubiquidade"],["DP","Princípios e aplicação da lei penal","Pegadinha: o CP adota territorialidade absoluta?","Não. Adota a territorialidade temperada (art. 5º): aplica-se a lei brasileira ao crime cometido no território nacional, sem prejuízo de convenções, tratados e regras de direito internacional.","territorialidade art5 extraterritorialidade"],["DP","Teoria do crime: fato típico, ilicitude e culpabilidade","Qual o conceito analítico de crime mais aceito no Brasil?","Concepção tripartida: crime é fato típico, ilícito (antijurídico) e culpável. A culpabilidade é pressuposto de aplicação da pena para a maioria da doutrina.","conceito-analitico tripartida"],["DP","Teoria do crime: fato típico, ilicitude e culpabilidade","Quais são os elementos do fato típico?","Conduta, resultado, nexo causal entre ambos e tipicidade. Nos crimes de mera conduta e formais não se exige resultado naturalístico.","fato-tipico elementos"],["DP","Teoria do crime: fato típico, ilicitude e culpabilidade","Qual teoria do nexo causal o CP adotou no art. 13?","Teoria da equivalência dos antecedentes (conditio sine qua non): causa é toda ação ou omissão sem a qual o resultado não teria ocorrido como ocorreu.","nexo-causal art13 equivalencia"],["DP","Teoria do crime: fato típico, ilicitude e culpabilidade","Quando o agente responde por omissão penal relevante (art. 13, §2º)?","Quando podia e devia agir: por ter dever legal de cuidado, proteção ou vigilância; por ter assumido a responsabilidade de impedir o resultado; ou por ter criado o risco com comportamento anterior.","omissao garantidor art13"],["DP","Teoria do crime: fato típico, ilicitude e culpabilidade","Qual a diferença entre dolo e culpa (art. 18, CP)?","Dolo: o agente quis o resultado ou assumiu o risco de produzi-lo (direto ou eventual). Culpa: resultado por imprudência, negligência ou imperícia.","dolo culpa art18"],["DP","Teoria do crime: fato típico, ilicitude e culpabilidade","Quais os elementos da culpabilidade?","Imputabilidade, potencial consciência da ilicitude e exigibilidade de conduta diversa. Faltando um deles, não há culpabilidade e o agente fica isento de pena.","culpabilidade elementos"],["DP","Excludentes de ilicitude e de culpabilidade","Quais são as excludentes de ilicitude do art. 23 do CP?","Estado de necessidade, legítima defesa, estrito cumprimento de dever legal e exercício regular de direito.","excludentes art23 ilicitude"],["DP","Excludentes de ilicitude e de culpabilidade","Quais os requisitos da legítima defesa (art. 25)?","Repelir injusta agressão, atual ou iminente, a direito seu ou de outrem, usando moderadamente os meios necessários.","legitima-defesa art25"],["DP","Excludentes de ilicitude e de culpabilidade","O que o parágrafo único do art. 25 trouxe com a Lei 13.964/19?","Considera-se também em legítima defesa o agente de segurança pública que repele agressão ou risco de agressão a vítima mantida refém durante a prática de crimes.","legitima-defesa refem pacote-anticrime"],["DP","Excludentes de ilicitude e de culpabilidade","Certo ou errado: quem tem o dever legal de enfrentar o perigo pode alegar estado de necessidade.","Errado. O art. 24, §1º, afasta a alegação de quem tinha o dever legal de enfrentar o perigo, como bombeiros e policiais, em regra.","estado-necessidade art24 dever-legal"],["DP","Excludentes de ilicitude e de culpabilidade","Quais as excludentes de culpabilidade ligadas à coação e à ordem (art. 22)?","Coação moral irresistível e obediência hierárquica a ordem não manifestamente ilegal de superior. Só é punível o autor da coação ou da ordem.","art22 coacao obediencia-hierarquica"],["DP","Tentativa, desistência voluntária e arrependimento","Quando o crime é tentado (art. 14, II)?","Quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.","tentativa art14"],["DP","Tentativa, desistência voluntária e arrependimento","Qual a pena da tentativa, em regra?","A do crime consumado diminuída de um a dois terços, salvo disposição em contrário (art. 14, parágrafo único). Quanto mais perto da consumação, menor a redução.","tentativa pena reducao"],["DP","Tentativa, desistência voluntária e arrependimento","Diferencie desistência voluntária de arrependimento eficaz (art. 15).","Na desistência o agente interrompe a execução; no arrependimento eficaz já executou tudo e impede o resultado. Em ambos responde só pelos atos já praticados.","desistencia-voluntaria arrependimento-eficaz art15"],["DP","Tentativa, desistência voluntária e arrependimento","Requisitos do arrependimento posterior (art. 16)?","Crime sem violência ou grave ameaça, reparação do dano ou restituição da coisa por ato voluntário até o recebimento da denúncia ou queixa. A pena é reduzida de um a dois terços.","arrependimento-posterior art16"],["DP","Tentativa, desistência voluntária e arrependimento","O que é crime impossível (art. 17)?","Quando, por ineficácia absoluta do meio ou absoluta impropriedade do objeto, é impossível consumar o crime. Não se pune a tentativa.","crime-impossivel art17"],["DP","Imputabilidade penal e erro","A partir de qual idade há imputabilidade penal?","18 anos. Os menores de 18 são inimputáveis e sujeitos à legislação especial (art. 27 do CP; art. 228 da CF).","imputabilidade menoridade art27"],["DP","Imputabilidade penal e erro","Qual a consequência da semi-imputabilidade (art. 26, parágrafo único)?","Se o agente, por perturbação de saúde mental, não era inteiramente capaz de entender o caráter ilícito ou de se determinar, a pena pode ser reduzida de um a dois terços.","semi-imputavel art26"],["DP","Imputabilidade penal e erro","Certo ou errado: emoção ou paixão excluem a imputabilidade.","Errado. Emoção e paixão não excluem a imputabilidade penal (art. 28, I). Tampouco a embriaguez voluntária ou culposa (art. 28, II).","emocao paixao embriaguez art28"],["DP","Imputabilidade penal e erro","Qual o efeito do erro de tipo (art. 20)?","Exclui o dolo. Se o erro for evitável, o agente responde por culpa, desde que o crime admita a forma culposa.","erro-de-tipo art20"],["DP","Imputabilidade penal e erro","Qual o efeito do erro de proibição (art. 21)?","O desconhecimento da lei é inescusável. O erro sobre a ilicitude do fato, se inevitável, isenta de pena; se evitável, diminui a pena de um sexto a um terço.","erro-de-proibicao art21"],["DP","Crimes contra a pessoa","Qual a pena do homicídio simples (art. 121, caput)?","Reclusão de 6 a 20 anos.","homicidio art121 pena"],["DP","Crimes contra a pessoa","Qual a pena da lesão corporal leve (art. 129, caput)?","Detenção de 3 meses a 1 ano.","lesao-corporal art129 pena"],["DP","Crimes contra a pessoa","Como se configura o infanticídio (art. 123)?","A mãe mata o próprio filho, sob influência do estado puerperal, durante o parto ou logo após. Pena: detenção de 2 a 6 anos.","infanticidio art123 puerperal"],["DP","Crimes contra a pessoa","Qual a pena da omissão de socorro (art. 135)?","Detenção de 1 a 6 meses, ou multa. A pena é aumentada de metade se resulta lesão corporal grave e triplicada se resulta morte.","omissao-de-socorro art135"],["DP","Crimes contra o patrimônio","Qual a pena do furto simples (art. 155, caput)?","Reclusão de 1 a 4 anos e multa. Consiste em subtrair, para si ou para outrem, coisa alheia móvel.","furto art155 pena"],["DP","Crimes contra o patrimônio","Qual a pena do furto qualificado do art. 155, §4º?","Reclusão de 2 a 8 anos e multa. Exemplos: rompimento de obstáculo, abuso de confiança, escalada, destreza e concurso de duas ou mais pessoas.","furto-qualificado art155"],["DP","Crimes contra o patrimônio","Qual a pena do roubo simples (art. 157, caput)?","Reclusão de 4 a 10 anos e multa. Exige subtração com grave ameaça ou violência à pessoa, ou após reduzi-la à impossibilidade de resistência.","roubo art157 pena"],["DP","Crimes contra o patrimônio","Qual a pena do latrocínio (art. 157, §3º, II)?","Reclusão de 20 a 30 anos e multa, quando da violência resulta morte. É crime hediondo. Súmula 610 do STF: há latrocínio consumado se a morte ocorre, ainda que a subtração não se consume.","latrocinio hediondo sumula610"],["DP","Crimes contra o patrimônio","Qual a pena da extorsão (art. 158) e seu núcleo?","Reclusão de 4 a 10 anos e multa. Constranger alguém, com violência ou grave ameaça, para obter vantagem econômica indevida, a fazer, tolerar que se faça ou deixar de fazer algo.","extorsao art158"],["DP","Crimes contra o patrimônio","Qual a pena do estelionato e a natureza da ação (art. 171)?","Reclusão de 1 a 5 anos e multa. Desde a Lei 13.964/19, a ação penal é, em regra, pública condicionada à representação (art. 171, §5º).","estelionato art171 representacao"],["DP","Crimes contra a administração pública","Qual a pena do peculato (art. 312)?","Reclusão de 2 a 12 anos e multa. O funcionário público se apropria de dinheiro, valor ou bem móvel de que tem posse em razão do cargo, ou o desvia.","peculato art312"],["DP","Crimes contra a administração pública","Qual a pena da corrupção passiva (art. 317)?","Reclusão de 2 a 12 anos e multa. Solicitar ou receber, para si ou outrem, vantagem indevida em razão da função, ou aceitar promessa de tal vantagem.","corrupcao-passiva art317"],["DP","Crimes contra a administração pública","Qual a pena da corrupção ativa (art. 333)?","Reclusão de 2 a 12 anos e multa. Oferecer ou prometer vantagem indevida a funcionário público para determiná-lo a praticar, omitir ou retardar ato de ofício.","corrupcao-ativa art333"],["DP","Crimes contra a administração pública","Qual a pena da prevaricação (art. 319) e sua finalidade?","Detenção de 3 meses a 1 ano e multa. O agente retarda ou deixa de praticar ato de ofício, ou o pratica contra a lei, para satisfazer interesse ou sentimento pessoal.","prevaricacao art319"],["DP","Crimes contra a administração pública","Desacato (art. 331) continua sendo crime?","Sim. Pena de detenção de 6 meses a 2 anos, ou multa. O STF, na ADPF 496, entendeu que o tipo foi recepcionado pela Constituição e é compatível com a Convenção Americana.","desacato art331 adpf496"],["DP","Penas, medidas de segurança e extinção da punibilidade","Quais são as espécies de pena do art. 32 do CP?","Privativas de liberdade, restritivas de direitos e multa.","penas art32 especies"],["DP","Penas, medidas de segurança e extinção da punibilidade","Qual a regra de regime para reclusão e detenção (art. 33)?","A reclusão pode ser cumprida em regime fechado, semiaberto ou aberto. A detenção, em semiaberto ou aberto, salvo necessidade de transferência a regime fechado.","regime art33 reclusao detencao"],["DP","Penas, medidas de segurança e extinção da punibilidade","Qual o limite máximo de cumprimento das penas privativas de liberdade?","40 anos (art. 75 do CP, com redação da Lei 13.964/19). Antes era de 30 anos.","limite-40-anos art75"],["DP","Penas, medidas de segurança e extinção da punibilidade","Qual o prazo mínimo da medida de segurança e sua duração?","Prazo mínimo de 1 a 3 anos (art. 97, §1º); duração indeterminada até cessar a periculosidade. Súmula 527 do STJ: não pode exceder o máximo da pena abstrata do crime.","medida-de-seguranca art97 sumula527"],["DP","Penas, medidas de segurança e extinção da punibilidade","Qual o prazo de prescrição se a pena máxima for superior a 12 anos (art. 109)?","20 anos. Se o máximo for inferior a 1 ano, prescreve em 3 anos. A prescrição é causa de extinção da punibilidade (art. 107, IV).","prescricao art109 art107"],["DP","Noções de processo penal: inquérito e prisão em flagrante","Qual a natureza do inquérito policial?","Procedimento administrativo, inquisitorial e informativo, presidido pela autoridade policial (art. 4º do CPP). É dispensável para o oferecimento da denúncia.","inquerito natureza art4"],["DP","Noções de processo penal: inquérito e prisão em flagrante","Qual o prazo para conclusão do inquérito (art. 10 do CPP)?","10 dias se o indiciado estiver preso (flagrante ou preventiva); 30 dias se estiver solto.","inquerito prazo art10"],["DP","Noções de processo penal: inquérito e prisão em flagrante","Quem pode prender em flagrante (art. 301 do CPP)?","Qualquer do povo pode (flagrante facultativo) e as autoridades policiais e seus agentes devem (flagrante obrigatório) prender quem for encontrado em flagrante delito.","flagrante art301 facultativo obrigatorio"],["DP","Noções de processo penal: inquérito e prisão em flagrante","Quais são as hipóteses de flagrante do art. 302?","Está cometendo a infração; acabou de cometê-la; é perseguido logo após, em situação que faça presumir ser autor; é encontrado logo depois com instrumentos, armas ou objetos que façam presumir ser autor.","flagrante art302 hipoteses"],["DP","Noções de processo penal: inquérito e prisão em flagrante","Em quanto tempo se realiza a audiência de custódia após o flagrante?","Em até 24 horas após o recebimento do auto de prisão em flagrante, com presença do preso, de seu defensor e do MP (art. 310 do CPP, redação da Lei 13.964/19).","audiencia-de-custodia art310 24h"],["DP","Código Penal Militar: crime militar e parte geral","O que a Lei 13.491/17 mudou no art. 9º, II, do CPM?","Passou a considerar crime militar também os crimes previstos na legislação penal comum, quando praticados nas hipóteses do inciso II, e não apenas os tipos do próprio CPM.","cpm art9 lei13491"],["DP","Código Penal Militar: crime militar e parte geral","Quem julga militares estaduais por crime militar, e civis?","A Justiça Militar estadual julga os militares dos Estados nos crimes militares (art. 125, §4º, CF) e não julga civis. Crimes dolosos contra a vida de civil vão ao Tribunal do Júri.","justica-militar art125 juri"],["DP","Código Penal Militar: crime militar e parte geral","Súmula 53 do STJ: quem julga civil que comete crime contra instituição militar estadual?","A Justiça Comum estadual. A Justiça Militar estadual não tem competência para processar civil.","sumula53 stj civil"],["DP","Código Penal Militar: crime militar e parte geral","Qual a pena da tentativa no CPM (art. 30, parágrafo único)?","A do crime consumado diminuída de um a dois terços, podendo o juiz, em caso de excepcional gravidade, aplicar a pena do crime consumado.","cpm tentativa art30"],["DP","Código Penal Militar: crime militar e parte geral","No CPM, quando a obediência hierárquica exclui a culpabilidade (art. 38)?","Quando há estrita obediência a ordem direta de superior, em matéria de serviço. Se a ordem for manifestamente criminosa, o subordinado também é punido.","cpm art38 obediencia-hierarquica"],["DP","Código de Processo Penal Militar: noções","Qual a finalidade do inquérito policial militar (IPM)?","Apurar sumariamente o fato que configure crime militar e sua autoria, fornecendo elementos para a propositura da ação penal (art. 9º do CPPM).","ipm finalidade art9"],["DP","Código de Processo Penal Militar: noções","Como se inicia o IPM?","Por portaria, de ofício, da autoridade militar em cujo âmbito de comando ou jurisdição ocorreu a infração, ou por determinação ou requisição de autoridade superior, entre outras hipóteses (art. 10 do CPPM).","ipm portaria art10"],["DP","Código de Processo Penal Militar: noções","Qual o prazo de conclusão do IPM (art. 20)?","40 dias se o indiciado estiver preso, e 80 dias se estiver solto. O prazo de 80 dias pode ser prorrogado por mais 20 dias pela autoridade militar superior.","ipm prazo art20"],["DP","Código de Processo Penal Militar: noções","O IPM é público ou sigiloso?","É sigiloso, mas o encarregado pode permitir que o advogado do indiciado tome conhecimento dele.","ipm sigilo advogado"],["DP","Código de Processo Penal Militar: noções","Quem deve prender em flagrante no CPPM (art. 243)?","Qualquer pessoa pode e os militares devem prender quem seja insubmisso, desertor ou seja encontrado em flagrante delito.","cppm flagrante art243 militares"],["DH","Declaração Universal dos Direitos Humanos","Quando e por quem foi adotada a DUDH?","Pela Assembleia Geral da ONU, em 10 de dezembro de 1948, em Paris. É uma declaração, sem a forma de tratado, mas com enorme força moral e política.","dudh 1948 onu"],["DH","Declaração Universal dos Direitos Humanos","Quantos artigos tem a DUDH e como ela abre?","30 artigos. O art. 1º diz que todos os seres humanos nascem livres e iguais em dignidade e direitos.","dudh art1 dignidade"],["DH","Declaração Universal dos Direitos Humanos","O que proíbe o art. 5º da DUDH?","Ninguém será submetido a tortura nem a tratamento ou castigo cruel, desumano ou degradante.","dudh art5 tortura"],["DH","Declaração Universal dos Direitos Humanos","O que garante o art. 3º da DUDH?","O direito à vida, à liberdade e à segurança pessoal.","dudh art3 vida"],["DH","Declaração Universal dos Direitos Humanos","O que prevê o art. 11 da DUDH?","A presunção de inocência: toda pessoa acusada de ato delituoso é presumida inocente até que sua culpabilidade seja provada em julgamento público, com todas as garantias de defesa.","dudh art11 presuncao-inocencia"],["DH","Convenção Americana de Direitos Humanos (Pacto de São José)","Onde e quando foi assinada a Convenção Americana e como entrou no direito brasileiro?","Em San José, Costa Rica, em 1969. O Brasil a incorporou pelo Decreto 678/1992.","pacto-sao-jose decreto678 1969"],["DH","Convenção Americana de Direitos Humanos (Pacto de São José)","Quais órgãos supervisionam a Convenção?","A Comissão Interamericana de Direitos Humanos e a Corte Interamericana de Direitos Humanos, esta com sede em San José, Costa Rica.","cidh corte-idh"],["DH","Convenção Americana de Direitos Humanos (Pacto de São José)","O que diz o art. 4º sobre o direito à vida?","Toda pessoa tem direito a que se respeite sua vida, que deve ser protegida pela lei, em geral, desde o momento da concepção. Ninguém pode ser privado da vida arbitrariamente.","art4 vida concepcao"],["DH","Convenção Americana de Direitos Humanos (Pacto de São José)","Segundo o art. 7º, quem detido deve ser levado a um juiz quando?","Sem demora. É o fundamento da audiência de custódia. Ninguém pode ser detido por dívidas, salvo inadimplemento de obrigação alimentar.","art7 liberdade audiencia-custodia"],["DH","Convenção Americana de Direitos Humanos (Pacto de São José)","Qual súmula do STF aplica o Pacto sobre prisão civil?","A Súmula Vinculante 25: é ilícita a prisão civil de depositário infiel, qualquer que seja a modalidade de depósito.","sv25 prisao-civil depositario-infiel"],["DH","Direitos humanos e atividade policial: uso da força","Quais princípios orientam o uso de instrumentos de menor potencial ofensivo na Lei 13.060/14?","Legalidade, necessidade, razoabilidade e proporcionalidade.","lei13060 principios menor-potencial"],["DH","Direitos humanos e atividade policial: uso da força","Certo ou errado: é legítimo atirar em pessoa em fuga que esteja desarmada.","Errado. A Lei 13.060/14 veda o uso de arma de fogo contra pessoa em fuga desarmada ou que, mesmo armada, não represente risco imediato de morte ou lesão aos agentes ou a terceiros.","lei13060 fuga arma-de-fogo"],["DH","Direitos humanos e atividade policial: uso da força","Quando é lícito o uso de algemas (Súmula Vinculante 11)?","Em caso de resistência e fundado receio de fuga ou perigo à integridade física própria ou alheia, com justificativa escrita da excepcionalidade, sob pena de responsabilidade do agente e nulidade do ato.","sv11 algemas"],["DH","Direitos humanos e atividade policial: uso da força","O que prevê o Código de Conduta da ONU para encarregados da aplicação da lei (1979)?","Eles só podem usar a força quando estritamente necessária e na medida exigida para o desempenho de seu dever.","codigo-de-conduta onu 1979 forca"],["DH","Direitos humanos e atividade policial: uso da força","Qual a regra dos Princípios Básicos da ONU (Havana, 1990) sobre armas de fogo?","Só devem ser usadas quando outros meios forem ineficazes, em legítima defesa ou defesa de terceiros contra ameaça iminente de morte ou lesão grave, e com advertência prévia quando possível.","principios-basicos havana 1990 arma-de-fogo"],["DH","Lei de Tortura (Lei 9.455/97)","Qual a pena da tortura-prova, tortura-crime e tortura discriminatória (art. 1º, I)?","Reclusão de 2 a 8 anos. Constranger com violência ou grave ameaça, causando sofrimento físico ou mental, para obter confissão ou informação, provocar ação criminosa ou por discriminação racial ou religiosa.","tortura art1 pena"],["DH","Lei de Tortura (Lei 9.455/97)","Qual a pena da omissão diante da tortura (art. 1º, §2º)?","Detenção de 1 a 4 anos para quem se omite em face dessas condutas, quando tinha o dever de evitá-las ou apurá-las.","tortura omissao"],["DH","Lei de Tortura (Lei 9.455/97)","Quais as penas se da tortura resulta lesão grave ou morte (art. 1º, §3º)?","Lesão corporal grave ou gravíssima: reclusão de 4 a 10 anos. Morte: reclusão de 8 a 16 anos.","tortura qualificada lesao morte"],["DH","Lei de Tortura (Lei 9.455/97)","Qual o efeito da condenação de agente público por tortura (art. 1º, §5º)?","Perda do cargo, função ou emprego público e interdição para seu exercício pelo dobro do prazo da pena aplicada.","tortura perda-do-cargo art1-5"],["DH","Lei de Tortura (Lei 9.455/97)","A tortura é afiançável? Admite graça ou anistia?","Não. É crime inafiançável e insuscetível de graça ou anistia (art. 1º, §6º). A Constituição a equipara aos crimes hediondos (art. 5º, XLIII).","tortura inafiancavel hediondo"],["DH","Abuso de autoridade (Lei 13.869/19)","Quem pode ser sujeito ativo do crime de abuso de autoridade (art. 2º)?","Agente público, servidor ou não, de qualquer dos Poderes, incluindo servidores públicos e militares ou pessoas a eles equiparadas.","lei13869 art2 sujeito-ativo"],["DH","Abuso de autoridade (Lei 13.869/19)","Qual o elemento subjetivo exigido (art. 1º, §1º)?","Dolo com finalidade específica: prejudicar outrem, beneficiar a si ou a terceiro, ou agir por mero capricho ou satisfação pessoal. Não há modalidade culposa.","lei13869 art1 dolo-especifico"],["DH","Abuso de autoridade (Lei 13.869/19)","Certo ou errado: divergência de interpretação da lei configura abuso de autoridade.","Errado. O art. 1º, §2º, afirma que a divergência na interpretação de lei ou na avaliação de fatos e provas não configura abuso de autoridade.","lei13869 divergencia-interpretacao"],["DH","Abuso de autoridade (Lei 13.869/19)","Qual a natureza da ação penal nos crimes de abuso de autoridade (art. 3º)?","Pública incondicionada. Admite-se ação privada subsidiária da pública se o MP não agir no prazo legal.","lei13869 art3 acao-penal"],["DH","Abuso de autoridade (Lei 13.869/19)","Quais os efeitos da condenação (art. 4º)?","Obrigação de indenizar, inabilitação para cargo, mandato ou função pública por 1 a 5 anos e perda do cargo. Os dois últimos dependem de reincidência e de declaração motivada na sentença.","lei13869 art4 efeitos-condenacao"],["DH","Lei de Drogas (Lei 11.343/06)","Quais as penas para o porte de droga para consumo pessoal (art. 28)?","Advertência sobre os efeitos das drogas, prestação de serviços à comunidade e medida educativa de comparecimento a programa ou curso. Não há pena de prisão.","lei11343 art28 usuario"],["DH","Lei de Drogas (Lei 11.343/06)","O que o STF decidiu em 2024 sobre o porte de maconha para uso pessoal?","Que não é crime, mas ilícito administrativo. Fixou o parâmetro de até 40 g ou 6 plantas fêmeas para presumir usuário. A decisão é limitada à maconha.","stf maconha 2024 art28"],["DH","Lei de Drogas (Lei 11.343/06)","Qual a pena do tráfico de drogas (art. 33, caput)?","Reclusão de 5 a 15 anos e pagamento de 500 a 1.500 dias-multa.","lei11343 art33 trafico pena"],["DH","Lei de Drogas (Lei 11.343/06)","O que é o tráfico privilegiado (art. 33, §4º)?","Causa de redução de 1/6 a 2/3 para agente primário, de bons antecedentes, que não se dedique a atividades criminosas nem integre organização criminosa. Não é equiparado a hediondo.","trafico-privilegiado art33-4"],["DH","Lei de Drogas (Lei 11.343/06)","Qual a pena da associação para o tráfico (art. 35)?","Reclusão de 3 a 10 anos e 700 a 1.200 dias-multa. Exige associação de duas ou mais pessoas, de forma estável, para praticar os crimes dos arts. 33 e 34.","lei11343 art35 associacao"],["DH","Estatuto do Desarmamento (Lei 10.826/03)","Qual a pena da posse irregular de arma de uso permitido (art. 12)?","Detenção de 1 a 3 anos e multa. A posse ocorre no interior da residência ou do local de trabalho, desde que o agente seja titular ou responsável legal do estabelecimento.","lei10826 art12 posse"],["DH","Estatuto do Desarmamento (Lei 10.826/03)","Qual a pena do porte ilegal de arma de uso permitido (art. 14)?","Reclusão de 2 a 4 anos e multa. Crime de perigo abstrato: a jurisprudência admite a tipicidade mesmo com arma desmuniciada.","lei10826 art14 porte"],["DH","Estatuto do Desarmamento (Lei 10.826/03)","Qual a pena da posse ou porte de arma de uso restrito (art. 16)?","Reclusão de 3 a 6 anos e multa, após a Lei 13.964/19.","lei10826 art16 uso-restrito"],["DH","Estatuto do Desarmamento (Lei 10.826/03)","Qual a pena do disparo de arma de fogo (art. 15)?","Reclusão de 2 a 4 anos e multa, em lugar habitado ou em suas adjacências, em via pública ou em direção a ela, se o fato não tem por finalidade outro crime.","lei10826 art15 disparo"],["DH","Estatuto do Desarmamento (Lei 10.826/03)","Qual a idade mínima para adquirir arma de fogo (art. 28)?","25 anos, ressalvados os integrantes das entidades do art. 6º que a lei indica, como as forças armadas e as polícias.","lei10826 art28 idade-25"],["LP","Compreensão e interpretação de textos","Qual a diferença entre compreensão e interpretação de texto?","Compreensão é captar o que o texto diz de forma explícita. Interpretação é inferir o que está implícito, sempre com base em pistas do próprio texto, sem recorrer a opiniões pessoais.","compreensão interpretação inferência"],["LP","Compreensão e interpretação de textos","Em questões de interpretação, o que é extrapolação?","É afirmar algo que o texto não diz nem permite inferir com segurança. Alternativa que extrapola, indo além do texto, deve ser considerada incorreta.","extrapolação pegadinha alternativas"],["LP","Compreensão e interpretação de textos","Certo ou errado: pressuposto e subentendido são a mesma coisa.","Errado. O pressuposto decorre de marcas linguísticas: em \"Ele parou de fumar\", pressupõe-se que fumava. O subentendido é uma inferência do contexto e fica sob responsabilidade do leitor.","pressuposto subentendido implícito"],["LP","Compreensão e interpretação de textos","Como diferenciar a ideia central das ideias secundárias?","A ideia central é aquela em torno da qual o texto se organiza e que sustenta os demais trechos. As secundárias exemplificam, detalham ou reforçam essa ideia. Busque-a no título, no início e na conclusão.","ideia-central estratégia"],["LP","Compreensão e interpretação de textos","Alternativas com \"sempre\", \"nunca\", \"apenas\" e \"todos\": o que fazer?","São generalizações absolutas e exigem verificação cuidadosa no texto. Com frequência tornam a alternativa incorreta, mas só serão erradas se o texto não sustentar a totalidade afirmada.","absolutos pegadinha generalização"],["LP","Tipologia e gêneros textuais","Quais são os principais tipos textuais?","Narração, descrição, dissertação (argumentação), exposição e injunção. Tipo textual é a estrutura linguística predominante no texto, não o texto em si.","tipos narração descrição dissertação injunção"],["LP","Tipologia e gêneros textuais","Qual a diferença entre tipo textual e gênero textual?","Tipo é a estrutura linguística (narrar, descrever, argumentar). Gênero é a forma concreta que o texto assume em situações sociais: notícia, carta, receita, ofício. Um gênero pode combinar vários tipos.","tipo gênero conceito"],["LP","Tipologia e gêneros textuais","Receita culinária: qual o tipo textual predominante e que marca linguística revela isso?","Injuntivo (instrucional). Costuma usar verbos no imperativo ou no infinitivo: \"misture\", \"adicionar\". O objetivo é orientar o leitor a executar ações.","injunção receita imperativo"],["LP","Tipologia e gêneros textuais","O que é o lide de uma notícia?","É o parágrafo inicial, que resume o fato respondendo, em geral, a: o quê, quem, quando, onde, como e por quê. Na notícia a linguagem tende à objetividade.","notícia lide gênero"],["LP","Tipologia e gêneros textuais","Certo ou errado: o editorial expressa a opinião do veículo de comunicação.","Certo. O editorial é um gênero opinativo que traz o posicionamento do jornal ou da revista e, em geral, não é assinado por um autor individual.","editorial opinião gênero"],["LP","Ortografia oficial e acentuação gráfica","Hífen: quando se usa com prefixo terminado em vogal?","Usa-se quando a palavra seguinte começa pela mesma vogal ou por h: anti-inflamatório, micro-ondas, super-homem. Com vogal diferente, une-se sem hífen: autoescola, antiaéreo.","hífen prefixo acordo"],["LP","Ortografia oficial e acentuação gráfica","Prefixo terminado em vogal + palavra iniciada por r ou s: como se escreve?","Sem hífen, dobrando-se o r ou o s: antirrábico, contrarregra, ultrassom, minissaia.","hífen prefixo dobra-rs"],["LP","Ortografia oficial e acentuação gráfica","O que mudou com o trema no Acordo de 1990?","Foi abolido em palavras portuguesas: linguiça, frequência, cinquenta, tranquilo. Permanece em nomes próprios estrangeiros e derivados, como Müller.","trema acordo"],["LP","Ortografia oficial e acentuação gráfica","Os ditongos abertos éi, ói em paroxítonas continuam acentuados? Dê exemplos.","Não. Perderam o acento: ideia, assembleia, heroico, jiboia. Nas oxítonas e monossílabos tônicos permanece: papéis, herói, anéis, dói.","ditongo-aberto acento acordo"],["LP","Ortografia oficial e acentuação gráfica","Como se escrevem voo, enjoo, leem e veem? E feiura?","Sem acento nos hiatos oo e ee: voo, enjoo, leem, veem, deem. Também sem acento o i ou u tônico em paroxítona depois de ditongo: feiura, baiuca.","hiato acordo acento"],["LP","Emprego das classes de palavras","O \"que\" é pronome relativo ou conjunção integrante em \"O livro que li é bom\"?","Pronome relativo: retoma \"livro\" e equivale a \"o qual\". Em \"Disse que viria\", o \"que\" é conjunção integrante, pois apenas introduz a oração subordinada substantiva.","que relativo conjunção"],["LP","Emprego das classes de palavras","Diferença entre \"mas\" e \"mais\".","\"Mas\" é conjunção adversativa (equivale a porém): \"Estudou, mas não passou\". \"Mais\" é advérbio ou pronome de quantidade, oposto de \"menos\": \"Quero mais tempo\".","mas mais conjunção advérbio"],["LP","Emprego das classes de palavras","Em \"Elas falaram alto\", \"alto\" é adjetivo ou advérbio? Varia?","Advérbio, pois modifica o verbo, e por isso é invariável. Em \"meninas altas\", é adjetivo e concorda com o substantivo.","advérbio adjetivo invariável"],["LP","Emprego das classes de palavras","Qual a função dos pronomes \"o, a, os, as\" e \"lhe\"?","Os pronomes \"o, a, os, as\" substituem objeto direto: \"Vi-o\". O pronome \"lhe\" substitui objeto indireto, com a ideia de \"a ele/a ela\": \"Entreguei-lhe o documento\".","pronome-oblíquo objeto"],["LP","Emprego das classes de palavras","Que categorias flexionam no verbo?","O verbo varia em pessoa, número, tempo, modo e voz. Exemplo: \"cantaríamos\" = 1ª pessoa do plural, futuro do pretérito do indicativo, voz ativa.","verbo flexão"],["LP","Estrutura e formação de palavras","O que é derivação parassintética? Dê exemplo.","Acréscimo simultâneo de prefixo e sufixo ao radical, de modo que, retirando-se só um, a palavra deixa de existir. Exemplos: entardecer, anoitecer, esclarecer.","parassíntese derivação"],["LP","Estrutura e formação de palavras","Diferencie composição por justaposição e por aglutinação.","Na justaposição os elementos mantêm a forma e a pronúncia: guarda-chuva, passatempo. Na aglutinação há perda de som ou de elemento: planalto (plano + alto), aguardente.","composição justaposição aglutinação"],["LP","Estrutura e formação de palavras","O que é derivação regressiva?","Formação de palavra por redução, em geral substantivo a partir de verbo: ataque (de atacar), corte (de cortar), choro (de chorar). Costuma indicar ação.","derivação-regressiva deverbal"],["LP","Estrutura e formação de palavras","Analise a forma \"cantávamos\": radical, vogal temática e desinências.","Cant- é o radical, -á- é a vogal temática, -va- é a desinência modo-temporal (pretérito imperfeito do indicativo) e -mos é a desinência número-pessoal (1ª pessoa do plural).","morfologia desinência radical"],["LP","Estrutura e formação de palavras","O que é hibridismo? Exemplo.","É a formação de palavra com elementos de línguas diferentes. Exemplo: automóvel (auto, do grego, e móvel, do latim) e sociologia (socio, do latim, e logia, do grego).","hibridismo formação"],["LP","Sintaxe: termos da oração, período simples e composto","Em \"Choveu muito ontem\", qual é o sujeito?","Não há sujeito: é oração sem sujeito, pois verbos que indicam fenômeno da natureza são impessoais. O verbo fica na 3ª pessoa do singular.","sujeito oração-sem-sujeito"],["LP","Sintaxe: termos da oração, período simples e composto","Diferença prática entre objeto direto e objeto indireto.","O objeto direto liga-se ao verbo sem preposição obrigatória: \"Comprei livros\". O objeto indireto exige preposição: \"Gosto de música\".","objeto-direto objeto-indireto"],["LP","Sintaxe: termos da oração, período simples e composto","O que é predicativo do sujeito? Exemplo.","É o termo que atribui característica ao sujeito, ligado a ele por verbo de ligação. Em \"A prova estava difícil\", \"difícil\" é o predicativo do sujeito.","predicativo verbo-de-ligação"],["LP","Sintaxe: termos da oração, período simples e composto","Coordenação x subordinação no período composto.","Na coordenação as orações são sintaticamente independentes: \"Estudou, mas não passou\". Na subordinação, uma depende da outra, exercendo função de termo dela: \"Espero que você passe\".","período-composto coordenação subordinação"],["LP","Sintaxe: termos da oração, período simples e composto","Em \"Vendem-se casas\", qual é o sujeito e o que ele determina?","O sujeito é \"casas\" (paciente), na voz passiva sintética. O verbo concorda com ele: \"Vende-se casa\" no singular, \"Vendem-se casas\" no plural.","voz-passiva-sintética sujeito concordância"],["LP","Pontuação","Certo ou errado: \"Os alunos, estudaram para a prova.\"","Errado. Não se separa o sujeito do verbo com vírgula isolada. Correto: \"Os alunos estudaram para a prova.\"","vírgula sujeito-verbo erro"],["LP","Pontuação","Como pontuar o aposto explicativo?","Isola-se por vírgulas: \"Recife, capital de Pernambuco, recebe muitos turistas.\" O mesmo vale para o vocativo e para expressões explicativas intercaladas.","vírgula aposto"],["LP","Pontuação","Qual a diferença entre \"Os policiais que estudam passam\" e \"Os policiais, que estudam, passam\"?","Sem vírgulas, a oração é restritiva: só os policiais que estudam passam. Com vírgulas, é explicativa: todos os policiais estudam e passam. A vírgula muda o sentido.","vírgula oração-adjetiva restritiva explicativa"],["LP","Pontuação","Usa-se vírgula antes de \"mas\"?","Sim. Conjunção adversativa liga orações coordenadas e vem precedida de vírgula: \"Treinou muito, mas não foi aprovado.\"","vírgula mas adversativa"],["LP","Pontuação","Quando usar dois-pontos e ponto e vírgula?","Dois-pontos introduzem enumeração, explicação ou citação. O ponto e vírgula separa itens longos de uma enumeração ou orações com vírgulas internas.","dois-pontos ponto-e-vírgula"],["LP","Concordância verbal e nominal","\"Haviam muitas pessoas\" ou \"Havia muitas pessoas\"?","\"Havia muitas pessoas.\" O verbo haver no sentido de existir é impessoal e fica na 3ª pessoa do singular. Em \"Houve problemas\", também.","haver impessoal concordância"],["LP","Concordância verbal e nominal","\"Fazem dois anos\" ou \"Faz dois anos\"?","\"Faz dois anos.\" Fazer indicando tempo decorrido é impessoal e fica no singular.","fazer tempo impessoal"],["LP","Concordância verbal e nominal","\"Mais de um aluno faltaram\" está correto?","Não. Com a expressão \"mais de um\", o verbo normalmente fica no singular: \"Mais de um aluno faltou.\"","mais-de-um concordância"],["LP","Concordância verbal e nominal","Qual a forma correta: \"É proibido entrada\" ou \"É proibida a entrada\"?","Com artigo ou outro determinante, o adjetivo concorda: \"É proibida a entrada.\" Sem determinante, fica invariável: \"É proibido entrada de animais\" é aceito apenas assim, sem artigo.","concordância-nominal proibido"],["LP","Concordância verbal e nominal","\"Ela está meio cansada\" ou \"meia cansada\"?","\"Meio cansada.\" Aqui \"meio\" é advérbio (= um pouco) e fica invariável. Como numeral, concorda: \"meia hora\".","meio advérbio invariável"],["LP","Regência verbal e nominal; crase","Assistir no sentido de ver: com ou sem preposição?","Com preposição \"a\" na norma culta: \"Assisti ao jogo\"; \"Assisti à cerimônia\" (com crase).","assistir regência crase"],["LP","Regência verbal e nominal; crase","Qual a regência correta de preferir?","\"Prefiro cinema a teatro.\" Evita-se \"mais\" e \"do que\" com preferir: \"Prefiro mais cinema do que teatro\" é inadequado.","preferir regência"],["LP","Regência verbal e nominal; crase","O substantivo \"acesso\" pede qual preposição?","A preposição \"a\": \"Ele tem acesso ao sistema.\" Em regência nominal, o nome (substantivo, adjetivo ou advérbio) é que exige o complemento.","regência-nominal acesso"],["LP","Regência verbal e nominal; crase","Como saber se há crase antes de nome de lugar?","Use o truque da volta: se \"volto da\", há crase. \"Vou à Bahia\" (volto da Bahia). \"Vou a Recife\" (volto de Recife), sem crase.","crase lugar truque"],["LP","Regência verbal e nominal; crase","Crase com horas: \"Saí às 8h\" ou \"Saí as 8h\"?","\"Saí às 8h.\" Há crase antes de horas determinadas, pois fundem-se preposição \"a\" e artigo \"as\". Também: \"Chegou à uma hora\".","crase horas"],["LP","Colocação pronominal","Em \"Não me disse a verdade\", por que o pronome vem antes do verbo?","É próclise provocada pela palavra negativa \"não\", que atrai o pronome oblíquo. Também atraem: advérbios sem pausa, pronomes relativos e conjunções subordinativas.","próclise negativa atrativo"],["LP","Colocação pronominal","Certo ou errado: \"Me dê o documento.\"","Na norma culta é errado iniciar a frase com pronome oblíquo átono. Correto: \"Dê-me o documento.\"","ênclise início-de-frase"],["LP","Colocação pronominal","Quando se usa a mesóclise?","Com verbo no futuro do presente ou do pretérito, sem fator de próclise: \"Dar-lhe-ei o aviso\". Com palavra atrativa, usa-se próclise: \"Não lhe darei\".","mesóclise futuro"],["LP","Colocação pronominal","Qual a colocação correta: \"Disse que ajudaria-me\" ou \"Disse que me ajudaria\"?","\"Disse que me ajudaria.\" A conjunção subordinativa \"que\" atrai o pronome, gerando próclise.","próclise conjunção que"],["LP","Colocação pronominal","Pode-se usar pronome enclítico ao particípio, como em \"Tenho visto-o\"?","Não. Ele fica junto do auxiliar: \"Tenho-o visto\" (ou \"Tinham-no visto\").","particípio ênclise auxiliar"],["LP","Significação das palavras: sinonímia, antonímia, polissemia, denotação e conotação","Qual é um sinônimo de \"efêmero\"?","Passageiro, de curta duração. Sinônimos perfeitos são raros, e o sentido depende do contexto.","sinonímia efêmero"],["LP","Significação das palavras: sinonímia, antonímia, polissemia, denotação e conotação","Qual o antônimo de \"prolixo\"?","Conciso. Prolixo é o que usa palavras em excesso, é longo demais.","antonímia prolixo conciso"],["LP","Significação das palavras: sinonímia, antonímia, polissemia, denotação e conotação","Polissemia e homonímia: qual a diferença?","Na polissemia, uma só palavra tem sentidos relacionados (\"pé\" do corpo e \"pé\" da mesa). Na homonímia, são palavras diferentes de mesma forma e sentidos sem relação, como manga (fruta) e manga (da camisa).","polissemia homonímia"],["LP","Significação das palavras: sinonímia, antonímia, polissemia, denotação e conotação","Denotação ou conotação: \"Ele tem um coração de pedra\".","Conotação, sentido figurado: o falante quer dizer que a pessoa é insensível. Denotação é o sentido literal, como em \"O coração bombeia sangue\".","denotação conotação"],["LP","Significação das palavras: sinonímia, antonímia, polissemia, denotação e conotação","Infringir ou infligir: qual usar em \"__ a lei\" e \"__ uma pena\"?","Infringir é violar: \"infringir a lei\". Infligir é aplicar: \"infligir uma pena\". São parônimos, e a troca é pegadinha frequente.","parônimos infringir infligir"],["LP","Coesão, coerência e reescrita de frases","Qual a diferença entre coesão e coerência?","Coesão são os mecanismos linguísticos que ligam as partes do texto (conectivos, pronomes). Coerência é a lógica de sentido do texto: sua unidade e a ausência de contradições.","coesão coerência"],["LP","Coesão, coerência e reescrita de frases","O que é retomada anafórica?","É o uso de pronomes, sinônimos ou expressões para retomar um termo já citado. Exemplo: \"O policial chegou cedo. O militar assumiu o posto.\" Evita repetição.","anáfora referenciação"],["LP","Coesão, coerência e reescrita de frases","\"Embora estudasse, não passou.\" Que relação a conjunção estabelece?","Concessão: indica uma oposição que não impediu o fato principal. Equivale a \"apesar de que\" e não é causa. Diferente de \"porque\", que indica causa.","concessão conectivo embora"],["LP","Coesão, coerência e reescrita de frases","Na reescrita, \"mas\" pode ser trocado por \"portanto\"?","Não. \"Mas\" é adversativo (oposição), e \"portanto\" é conclusivo. A troca altera o sentido. Sem alterar, poderiam servir \"porém\", \"contudo\" e \"todavia\".","reescrita conectivos"],["LP","Coesão, coerência e reescrita de frases","Passar uma frase da voz ativa para a passiva altera o sentido?","Em regra, não. \"O PM prendeu o suspeito\" equivale a \"O suspeito foi preso pelo PM\". Muda o foco, mas não a informação.","reescrita voz-passiva"],["LP","Figuras de linguagem","Metáfora ou comparação: \"Seu olhar é um oceano\" e \"Seu olhar é como um oceano\"?","A primeira é metáfora (identificação direta, sem conectivo). A segunda é comparação, pois traz o conectivo \"como\".","metáfora comparação"],["LP","Figuras de linguagem","O que é metonímia? Exemplo.","Troca de um termo por outro com relação de proximidade. Exemplo: \"Li Machado de Assis\" (autor pela obra); \"Tomei um copo\" (continente pelo conteúdo).","metonímia"],["LP","Figuras de linguagem","Eufemismo ou hipérbole: \"Ele partiu\" (morreu) e \"Chorei rios de lágrimas\"?","\"Ele partiu\" é eufemismo, pois suaviza uma ideia desagradável. \"Chorei rios\" é hipérbole, exagero expressivo.","eufemismo hipérbole"],["LP","Figuras de linguagem","\"Silêncio ensurdecedor\": qual figura?","Oxímoro (ou paradoxo), pois une termos de sentidos contraditórios. A antítese, por sua vez, apenas opõe ideias: \"amor e ódio\".","oxímoro paradoxo antítese"],["LP","Figuras de linguagem","\"O vento sussurrou segredos\": qual figura?","Prosopopeia (ou personificação): atribui ação ou característica humana a um ser inanimado.","prosopopeia personificação"],["LP","Variação linguística e níveis de linguagem","Quais os principais tipos de variação linguística?","Diatópica (regional), diastrática (social), diafásica (situação de uso) e diacrônica (ao longo do tempo).","variação diatópica diastrática diafásica diacrônica"],["LP","Variação linguística e níveis de linguagem","\"Macaxeira\" e \"mandioca\" ilustram qual variação?","Diatópica (regional): o mesmo referente tem nomes diferentes conforme a região.","diatópica regionalismo"],["LP","Variação linguística e níveis de linguagem","Certo ou errado: na linguística, existe \"falar errado\".","Errado. O que existe é adequação ou inadequação ao contexto. Gíria em um ofício é inadequada, mas não é \"erro\" em conversa informal. Julgar variantes como erro configura preconceito linguístico.","preconceito-linguístico adequação"],["LP","Variação linguística e níveis de linguagem","Norma-padrão e norma culta são sinônimas?","Não. A norma-padrão é o modelo ideal fixado pela gramática normativa. A norma culta é o uso real dos falantes escolarizados em situações formais.","norma-padrão norma-culta"],["LP","Variação linguística e níveis de linguagem","\"Tá\" no lugar de \"está\" ilustra qual registro?","Registro informal (coloquial), próprio da fala espontânea. Em textos formais, como a redação do concurso, usa-se o registro formal.","registro informal formal"],["RED","Estrutura do texto dissertativo-argumentativo","Qual a estrutura básica do texto dissertativo-argumentativo?","Introdução (apresenta tema e tese), desenvolvimento (argumentos que sustentam a tese) e conclusão (retoma a tese e fecha o texto).","estrutura introdução desenvolvimento conclusão"],["RED","Estrutura do texto dissertativo-argumentativo","O que caracteriza o texto dissertativo-argumentativo?","Defende um ponto de vista (tese) sobre um tema por meio de argumentos, em prosa, com linguagem formal e predominância da 3ª pessoa.","dissertativo argumentação"],["RED","Estrutura do texto dissertativo-argumentativo","Posso escrever \"Eu acho que...\" na redação?","Evite. Prefira construções impessoais e formais, como \"Percebe-se que\" ou \"É evidente que\". A opinião deve vir sustentada por argumentos.","impessoalidade registro-formal"],["RED","Tema, tese e seleção de argumentos","Qual a diferença entre tema e tese?","Tema é o assunto proposto. Tese é o posicionamento do autor sobre ele, que deve ser defendido ao longo do texto.","tema tese"],["RED","Tema, tese e seleção de argumentos","Que tipos de argumento podem sustentar a tese?","Causa e consequência, exemplificação, comparação, argumento de autoridade e argumento baseado em leis ou princípios. O importante é que se relacionem diretamente com a tese.","argumentos tipos"],["RED","Tema, tese e seleção de argumentos","O que é tangenciar o tema? Por que é grave?","É abordar o assunto de modo parcial, sem tratar o recorte proposto. Isso prejudica a avaliação, pois o texto deve responder ao que foi pedido.","tangenciamento fuga-ao-tema"],["RED","Coesão: conectivos e referenciação","Cite conectivos de adição e de oposição para a redação.","Adição: além disso, ademais, também. Oposição: contudo, todavia, entretanto, porém. Escolha pelo sentido, não pela variedade.","conectivos adição oposição"],["RED","Coesão: conectivos e referenciação","O que é referenciação e por que usá-la?","É retomar elementos já citados por pronomes (esse, tal), sinônimos ou expressões resumidoras. Evita repetição e dá continuidade ao texto.","referenciação retomada"],["RED","Coesão: conectivos e referenciação","Que conectivos servem para iniciar a conclusão?","Portanto, assim, dessa forma, em suma. Use um deles e evite repetir o mesmo conectivo no início de todos os parágrafos.","conectivos conclusão"],["RED","Coerência, progressão textual e paragrafação","Quantas ideias centrais deve ter cada parágrafo?","Uma. Cada parágrafo desenvolve um único ponto, com ligação ao anterior e ao seguinte, o que facilita a leitura e a progressão do texto.","parágrafo ideia-central"],["RED","Coerência, progressão textual e paragrafação","O que é progressão textual?","É o avanço das ideias: cada parágrafo acrescenta informação nova, sem apenas repetir o que já foi dito.","progressão repetição"],["RED","Coerência, progressão textual e paragrafação","Que problemas quebram a coerência?","Contradição entre trechos, ideias soltas sem relação com a tese e circularidade (repetir a mesma ideia com outras palavras). O texto precisa manter unidade lógica.","coerência contradição"],["RED","Norma culta aplicada: erros mais comuns na redação","\"Há dez anos\" ou \"a dez anos\" em \"Isso ocorreu __ dez anos\"?","\"Há dez anos.\" Para tempo passado usa-se \"há\" (verbo haver). Para o futuro ou distância, \"a\": \"daqui a dez anos\".","há-a tempo erros"],["RED","Norma culta aplicada: erros mais comuns na redação","\"Mal\" ou \"mau\": \"Foi um __ exemplo\" e \"Ele dormiu __\"?","\"Foi um mau exemplo\" (oposto de bom, adjetivo) e \"dormiu mal\" (oposto de bem, advérbio).","mal mau erros"],["RED","Norma culta aplicada: erros mais comuns na redação","\"Por que\", \"porque\", \"por quê\" e \"porquê\": quando cada um?","\"Por que\" em perguntas e com sentido de \"pelo qual\". \"Porque\" para explicar ou causar. \"Por quê\" no final da frase. \"Porquê\" é substantivo (\"o porquê\").","porque erros"],["RED","Introdução e conclusão: modelos de parágrafo","Qual a estrutura de uma introdução eficiente?","Contextualização do tema (histórica, legal ou social), apresentação da tese e, se desejar, os argumentos que serão desenvolvidos.","introdução tese contextualização"],["RED","Introdução e conclusão: modelos de parágrafo","O que a conclusão deve conter?","Retomada da tese e proposta de intervenção, quando o tema pedir, com fechamento claro. Não deve introduzir um assunto novo.","conclusão retomada"],["RED","Introdução e conclusão: modelos de parágrafo","Posso trazer argumento novo na conclusão?","Não. A conclusão retoma e fecha o que foi desenvolvido. Argumento novo, sem desenvolvimento, enfraquece o texto.","conclusão erro"],["RED","Proposta de intervenção e fechamento do texto","Que elementos uma boa proposta de intervenção costuma ter?","Quem age (agente), o que fará (ação), como (meio ou modo) e para quê (finalidade). É um roteiro usual em provas de redação, não exigência específica da banca.","proposta agente ação finalidade"],["RED","Proposta de intervenção e fechamento do texto","Por que evitar propostas como \"é preciso conscientizar a população\"?","Porque são vagas: faltam agente, meio e finalidade. Prefira indicar quem fará, como e para quê, por exemplo: \"O Estado deve ampliar a formação de profissionais por meio de cursos, a fim de...\".","proposta vaga"],["RED","Proposta de intervenção e fechamento do texto","A proposta deve ser coerente com o quê?","Com a tese e com os argumentos do texto, resolvendo o problema discutido. Ela deve ser viável, respeitar os direitos humanos e estar ligada ao tema.","proposta coerência"],["RED","Repertório sociocultural: dados, leis e exemplos","Que princípio constitucional fundamenta a dignidade da pessoa humana?","O art. 1º, III, da Constituição Federal de 1988 coloca a dignidade da pessoa humana como fundamento da República. Serve em temas de direitos, saúde e violência.","constituição art-1 dignidade"],["RED","Repertório sociocultural: dados, leis e exemplos","Que artigo da Constituição trata da segurança pública?","O art. 144: segurança pública é dever do Estado, direito e responsabilidade de todos, exercida para preservar a ordem pública e a incolumidade das pessoas e do patrimônio.","constituição art-144 segurança-pública"],["RED","Repertório sociocultural: dados, leis e exemplos","Que artigo constitucional trata do meio ambiente?","O art. 225: todos têm direito ao meio ambiente ecologicamente equilibrado, e o Poder Público e a coletividade têm o dever de defendê-lo e preservá-lo.","constituição art-225 meio-ambiente"],["RED","Critérios de avaliação da banca AOCP","Qual o formato geral da redação da AOCP para o concurso?","Prova discursiva de 15 a 20 linhas, valendo 40 pontos, em texto dissertativo em prosa. Confirme sempre no edital os detalhes da avaliação.","aocp formato edital"],["RED","Critérios de avaliação da banca AOCP","Pode-se escrever a redação em verso ou em tópicos?","Não. A prova pede texto dissertativo em prosa. Verso, lista ou outro gênero fogem do que foi solicitado.","aocp prosa gênero"],["RED","Critérios de avaliação da banca AOCP","Por que respeitar o limite de 15 a 20 linhas?","Porque é a extensão exigida. Planeje-se para ficar dentro do intervalo e consulte o edital para saber as regras de avaliação do texto fora do limite.","aocp linhas planejamento"],["RL","Proposições, conectivos e estruturas lógicas","O que é uma proposição lógica?","Sentença declarativa que pode ser julgada verdadeira ou falsa, mas não as duas. Perguntas, ordens e exclamações não são proposições.","proposição valor-lógico"],["RL","Proposições, conectivos e estruturas lógicas","Quando “p e q” (conjunção) é verdadeira?","Somente quando p e q são ambas verdadeiras. Basta uma ser falsa para a conjunção ser falsa.","conjunção conectivo"],["RL","Proposições, conectivos e estruturas lógicas","Quando “p ou q” (disjunção inclusiva) é falsa?","Somente quando p e q são ambas falsas. Se ao menos uma for verdadeira, a disjunção é verdadeira.","disjunção conectivo"],["RL","Proposições, conectivos e estruturas lógicas","Quando “se p, então q” é falsa?","Somente quando p é verdadeira e q é falsa (V → F). Nos demais casos, a condicional é verdadeira.","condicional conectivo"],["RL","Proposições, conectivos e estruturas lógicas","Quando “p se e somente se q” é verdadeira?","Quando p e q têm o mesmo valor lógico: ambas verdadeiras ou ambas falsas.","bicondicional conectivo"],["RL","Tabelas-verdade, equivalências e negações","Quantas linhas tem a tabela-verdade com n proposições simples?","2 elevado a n. Exemplo: com 3 proposições, são 2³ = 8 linhas.","tabela-verdade linhas"],["RL","Tabelas-verdade, equivalências e negações","Qual a negação de “p e q”?","“não p ou não q” (lei de De Morgan). Troca-se o e por ou e nega-se cada parte.","negação demorgan"],["RL","Tabelas-verdade, equivalências e negações","Qual a negação de “p ou q”?","“não p e não q” (lei de De Morgan). Troca-se o ou por e e nega-se cada parte.","negação demorgan"],["RL","Tabelas-verdade, equivalências e negações","Qual a negação de “se p, então q”?","“p e não q”. Exemplo: a negação de “Se chove, a rua molha” é “Chove e a rua não molha”.","negação condicional"],["RL","Tabelas-verdade, equivalências e negações","Quais são as equivalências da condicional p → q?","A contrapositiva “se não q, então não p” e a forma “não p ou q”.","equivalência contrapositiva"],["RL","Argumentação e diagramas lógicos","Quando um argumento é válido?","Quando, sendo todas as premissas verdadeiras, a conclusão é obrigatoriamente verdadeira. Validade não depende de a conclusão ser verdadeira no mundo real.","argumento validade"],["RL","Argumentação e diagramas lógicos","Qual a negação de “Todo A é B”?","“Algum A não é B”. Basta um elemento de A fora de B para negar a afirmação.","negação quantificador"],["RL","Argumentação e diagramas lógicos","Qual a negação de “Nenhum A é B”?","“Algum A é B”. Basta existir um elemento comum aos dois conjuntos.","negação quantificador"],["RL","Argumentação e diagramas lógicos","Premissas: todo A é B e todo B é C. Qual a conclusão válida?","Todo A é C. No diagrama, A está dentro de B, que está dentro de C.","silogismo diagrama"],["RL","Argumentação e diagramas lógicos","O que diz o modus tollens?","Se p → q é verdadeira e q é falsa, então p é falsa. Exemplo: “Se estudo, passo; não passei”, logo não estudei.","modus-tollens dedução"],["RL","Sequências e padrões","Qual o termo geral de uma PA?","an = a1 + (n − 1)·r. Exemplo: 3, 7, 11… (r = 4): a10 = 3 + 9·4 = 39.","PA termo-geral"],["RL","Sequências e padrões","Qual a soma dos n primeiros termos de uma PA?","Sn = (a1 + an)·n / 2. Exemplo: soma de 1 a 10 = (1 + 10)·10 / 2 = 55.","PA soma"],["RL","Sequências e padrões","Qual o termo geral de uma PG?","an = a1·q^(n − 1). Exemplo: 2, 6, 18… (q = 3): a5 = 2·3⁴ = 162.","PG termo-geral"],["RL","Sequências e padrões","Na sequência 1, 1, 2, 3, 5, 8, qual o próximo termo?","13. Cada termo é a soma dos dois anteriores (5 + 8 = 13), padrão de Fibonacci.","fibonacci padrão"],["RL","Sequências e padrões","Qual o próximo termo de 2, 5, 10, 17, 26?","37. As diferenças são 3, 5, 7, 9 e a próxima é 11: 26 + 11 = 37.","diferenças padrão"],["RL","Teoria dos conjuntos","Qual a fórmula de n(A ∪ B)?","n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Exemplo: 20 + 15 − 5 = 30.","união interseção"],["RL","Teoria dos conjuntos","Quantos subconjuntos tem um conjunto com n elementos?","2 elevado a n. Exemplo: 4 elementos geram 2⁴ = 16 subconjuntos.","subconjuntos"],["RL","Teoria dos conjuntos","O que é a diferença A − B?","O conjunto dos elementos que pertencem a A e não pertencem a B.","diferença operações"],["RL","Teoria dos conjuntos","Numa turma de 40, 25 estudam inglês e 22 espanhol; todos estudam ao menos um. Quantos estudam os dois?","25 + 22 − 40 = 7 alunos estudam os dois idiomas.","problema união"],["RL","Teoria dos conjuntos","Qual a diferença entre ∈ e ⊂?","∈ liga elemento a conjunto (2 ∈ A). ⊂ liga conjunto a conjunto (B ⊂ A). O conjunto vazio é subconjunto de qualquer conjunto.","pertinência inclusão"],["RL","Análise combinatória e probabilidade","Quantas permutações simples tem n elementos distintos? Exemplo.","n! (n fatorial). Exemplo: anagramas de ROMA = 4! = 24.","permutação fatorial"],["RL","Análise combinatória e probabilidade","Qual a fórmula do arranjo A(n, p)? Exemplo.","A(n, p) = n! / (n − p)!, quando a ordem importa. Exemplo: A(5, 2) = 5·4 = 20.","arranjo"],["RL","Análise combinatória e probabilidade","Qual a fórmula da combinação C(n, p)? Exemplo.","C(n, p) = n! / [p!·(n − p)!], quando a ordem não importa. Exemplo: C(5, 2) = 10.","combinação"],["RL","Análise combinatória e probabilidade","Como se calcula a probabilidade de um evento?","P = casos favoráveis / casos possíveis. Exemplo: número par num dado = 3/6 = 1/2.","probabilidade"],["RL","Análise combinatória e probabilidade","Qual a probabilidade de eventos independentes ocorrerem juntos?","P(A e B) = P(A)·P(B). Exemplo: duas caras em duas moedas = 1/2·1/2 = 1/4.","probabilidade independentes"],["RL","Razão, proporção, regra de três e porcentagem","3 cadernos custam R$ 12. Quanto custam 5 (regra de três direta)?","12·5 / 3 = R$ 20. Grandezas diretamente proporcionais: multiplica-se em cruz.","regra-de-três direta"],["RL","Razão, proporção, regra de três e porcentagem","4 operários fazem uma obra em 12 dias. Em quantos dias 6 operários a fazem?","Grandezas inversas: 4·12 / 6 = 8 dias.","regra-de-três inversa"],["RL","Razão, proporção, regra de três e porcentagem","Como calcular um aumento de 20% sobre 150?","Multiplica-se por 1,20: 150·1,2 = 180. Para desconto de 20%, usa-se o fator 0,80.","porcentagem aumento"],["RL","Razão, proporção, regra de três e porcentagem","Dois descontos sucessivos de 10% equivalem a quanto de desconto total?","0,9·0,9 = 0,81, ou seja, 19% de desconto, e não 20%.","porcentagem desconto"],["RL","Razão, proporção, regra de três e porcentagem","Qual a propriedade fundamental da proporção?","Se a/b = c/d, então a·d = b·c. Exemplo: 3/4 = x/20 leva a 4x = 60, logo x = 15.","proporção"],["RL","Resolução de problemas e contagem","Com 3 camisas e 4 calças, quantas combinações de roupa existem?","Princípio multiplicativo: 3·4 = 12 combinações.","princípio-multiplicativo"],["RL","Resolução de problemas e contagem","Quantos números de 2 algarismos distintos existem?","Primeiro algarismo: 9 opções (1 a 9). Segundo: 9 opções (qualquer um, menos o primeiro). Total 9·9 = 81.","contagem algarismos"],["RL","Resolução de problemas e contagem","Quantos inteiros há de 10 a 50, inclusive?","50 − 10 + 1 = 41 números. Em contagem de intervalos, soma-se 1.","contagem intervalo"],["RL","Resolução de problemas e contagem","Qual a média aritmética de 6, 8 e 10?","(6 + 8 + 10) / 3 = 24 / 3 = 8.","média"],["RL","Resolução de problemas e contagem","Como se calcula a velocidade média?","Distância dividida pelo tempo. Exemplo: 150 km em 2 h dá 75 km/h.","velocidade média"],["RL","Operações numéricas, MMC e MDC","Quanto é o MMC de 12 e 18? Como se obtém?","36. Fatorando: 12 = 2²·3 e 18 = 2·3². No MMC, usam-se todos os fatores com o maior expoente: 2²·3² = 36.","mmc fatoração"],["RL","Operações numéricas, MMC e MDC","Quanto é o MDC de 12 e 18? Como se obtém?","6. No MDC, usam-se só os fatores comuns com o menor expoente: 2·3 = 6.","mdc fatoração"],["RL","Operações numéricas, MMC e MDC","Qual a relação entre MMC, MDC e o produto de dois números?","MMC·MDC = produto dos dois números. Exemplo: 36·6 = 216 = 12·18.","mmc mdc relação"],["RL","Operações numéricas, MMC e MDC","Qual o critério de divisibilidade por 3?","O número é divisível por 3 quando a soma de seus algarismos é divisível por 3. Exemplo: 123 → 1+2+3 = 6, e 123 = 3·41.","divisibilidade"],["RL","Operações numéricas, MMC e MDC","Dois sinais disparam a cada 6 e a cada 8 dias. De quantos em quantos dias coincidem?","MMC(6, 8) = 24. Coincidem a cada 24 dias.","mmc problema"],["RL","Geometria básica e unidades de medida","Qual a área do retângulo? Exemplo.","Base × altura. Exemplo: 8 m por 5 m = 40 m².","área retângulo"],["RL","Geometria básica e unidades de medida","Qual a área do triângulo? Exemplo.","Base × altura / 2. Exemplo: base 10 e altura 6 = 30.","área triângulo"],["RL","Geometria básica e unidades de medida","Quais as fórmulas da área e do comprimento do círculo?","Área = π·r². Comprimento da circunferência = 2·π·r.","círculo área comprimento"],["RL","Geometria básica e unidades de medida","O que diz o teorema de Pitágoras?","No triângulo retângulo, a² = b² + c² (a é a hipotenusa). Catetos 3 e 4 dão hipotenusa 5.","pitágoras triângulo-retângulo"],["RL","Geometria básica e unidades de medida","1 m³ equivale a quantos litros?","1.000 litros. Também 1 dm³ = 1 litro.","volume unidades"],["INF","Hardware, software e sistemas operacionais (Windows)","Qual a diferença entre hardware e software?","Hardware é a parte física (processador, memória, teclado). Software é o conjunto de programas e instruções que o hardware executa.","hardware software"],["INF","Hardware, software e sistemas operacionais (Windows)","O que caracteriza a memória RAM?","É memória de acesso rápido e volátil: guarda dados em uso e os perde ao desligar o computador. HD e SSD armazenam de forma permanente.","ram memória"],["INF","Hardware, software e sistemas operacionais (Windows)","Qual o atalho que abre diretamente o Gerenciador de Tarefas do Windows?","Ctrl + Shift + Esc.","windows atalho gerenciador-de-tarefas"],["INF","Hardware, software e sistemas operacionais (Windows)","Qual o atalho que abre o Explorador de Arquivos no Windows?","Tecla Windows + E.","windows atalho explorador"],["INF","Hardware, software e sistemas operacionais (Windows)","O que faz Shift + Delete sobre um arquivo?","Exclui o arquivo permanentemente, sem enviá-lo à Lixeira (com pedido de confirmação).","windows exclusão lixeira"],["INF","Editor de textos (Word / Writer)","No Word em português, quais atalhos aplicam negrito e salvam o arquivo?","Ctrl + N aplica negrito e Ctrl + B salva o arquivo.","word atalho negrito salvar"],["INF","Editor de textos (Word / Writer)","Quais atalhos desfazem e refazem uma ação no Word?","Ctrl + Z desfaz e Ctrl + Y refaz.","word atalho desfazer"],["INF","Editor de textos (Word / Writer)","Para que serve a tecla F7 no Word?","Inicia a verificação de ortografia e gramática.","word atalho ortografia"],["INF","Editor de textos (Word / Writer)","Quais as extensões padrão dos arquivos do Word e do Writer?","Word: .docx. Writer (LibreOffice): .odt.","word writer extensão"],["INF","Editor de textos (Word / Writer)","Qual atalho insere uma quebra de página no Word?","Ctrl + Enter.","word atalho quebra-de-página"],["INF","Planilhas eletrônicas (Excel / Calc)","Como toda fórmula começa no Excel e no Calc?","Com o sinal de igual (=). Exemplo: =A1+B1.","excel fórmula"],["INF","Planilhas eletrônicas (Excel / Calc)","Quais funções somam um intervalo e calculam sua média?","=SOMA(A1:A5) soma os valores. =MÉDIA(A1:A5) calcula a média aritmética.","excel soma média"],["INF","Planilhas eletrônicas (Excel / Calc)","Como funciona =SE(A1>=6;“Aprovado”;“Reprovado”)?","Testa a condição: se A1 for maior ou igual a 6, retorna Aprovado; caso contrário, Reprovado. No Excel em português, os argumentos se separam por ponto e vírgula.","excel se condicional"],["INF","Planilhas eletrônicas (Excel / Calc)","O que é referência absoluta e qual tecla a alterna?","É a que não muda ao copiar a fórmula, como $A$1. A tecla F4 alterna entre os tipos de referência ao editar a fórmula.","excel referência-absoluta f4"],["INF","Planilhas eletrônicas (Excel / Calc)","O que faz =CONT.SE(A1:A10;“>5”)?","Conta quantas células do intervalo A1:A10 têm valor maior que 5.","excel cont.se"],["INF","Apresentações (PowerPoint / Impress)","Qual a diferença entre F5 e Shift + F5 no PowerPoint?","F5 inicia a apresentação desde o primeiro slide. Shift + F5 inicia a partir do slide atual.","powerpoint atalho f5"],["INF","Apresentações (PowerPoint / Impress)","Quais as extensões padrão do PowerPoint e do Impress?","PowerPoint: .pptx. Impress (LibreOffice): .odp. A extensão .ppsx abre direto em modo de apresentação.","powerpoint impress extensão"],["INF","Apresentações (PowerPoint / Impress)","Para que serve o slide mestre?","Define o layout e a formatação padrão (fontes, cores, fundo) aplicados a todos os slides da apresentação.","slide-mestre"],["INF","Apresentações (PowerPoint / Impress)","Qual a diferença entre transição e animação?","Transição é o efeito na passagem de um slide para outro. Animação é o efeito aplicado a objetos (texto, imagem) dentro do slide.","transição animação"],["INF","Apresentações (PowerPoint / Impress)","Qual atalho insere um novo slide no PowerPoint?","Ctrl + M.","powerpoint atalho novo-slide"],["INF","Internet, navegadores e correio eletrônico","Quais atalhos abrem uma nova guia e reabrem a última guia fechada?","Ctrl + T abre nova guia. Ctrl + Shift + T reabre a última guia fechada.","navegador atalho guia"],["INF","Internet, navegadores e correio eletrônico","Qual o atalho da janela anônima no Chrome e o que ela garante?","Ctrl + Shift + N. Não guarda histórico nem cookies no computador ao fechar, mas não oculta a navegação de sites, provedor ou rede.","chrome anônima privacidade"],["INF","Internet, navegadores e correio eletrônico","Qual a diferença entre F5 e Ctrl + F5 no navegador?","F5 recarrega a página. Ctrl + F5 recarrega ignorando o cache, buscando tudo novamente do servidor.","navegador atalho atualizar"],["INF","Internet, navegadores e correio eletrônico","Qual a diferença entre Cc e Cco no e-mail?","Cc envia cópia visível a todos os destinatários. Cco envia cópia oculta: os demais não veem os endereços colocados em Cco.","email cc cco"],["INF","Internet, navegadores e correio eletrônico","Qual a função dos protocolos SMTP, POP3 e IMAP?","SMTP envia e-mails. POP3 baixa as mensagens para o computador. IMAP acessa e sincroniza as mensagens mantendo-as no servidor.","email smtp pop3 imap"],["INF","Redes de computadores, intranet e extranet","Qual a diferença entre intranet e extranet?","Intranet é a rede privada de uma organização, com tecnologias da internet e acesso restrito aos membros. Extranet estende o acesso a parceiros ou clientes autorizados.","intranet extranet"],["INF","Redes de computadores, intranet e extranet","Qual a diferença entre LAN, MAN e WAN?","LAN: rede local (sala, prédio). MAN: rede metropolitana (cidade). WAN: rede de longa distância; a internet é o maior exemplo.","lan man wan"],["INF","Redes de computadores, intranet e extranet","Quais as portas padrão de HTTP e HTTPS?","HTTP usa a porta 80. HTTPS usa a 443 e protege a comunicação com criptografia (TLS/SSL).","http https portas"],["INF","Redes de computadores, intranet e extranet","Para que servem o DNS e o DHCP?","DNS traduz nomes de domínio em endereços IP. DHCP atribui endereços IP automaticamente aos dispositivos da rede.","dns dhcp"],["INF","Redes de computadores, intranet e extranet","O que é o conjunto de protocolos TCP/IP?","É a base da internet. O IP endereça e roteia os pacotes; o TCP garante entrega confiável e ordenada dos dados.","tcp ip protocolos"],["INF","Segurança da informação: vírus, malwares e backup","O que é phishing?","Golpe que usa mensagens ou sites falsos, imitando instituições, para induzir a vítima a revelar dados pessoais, senhas ou dados bancários.","phishing golpe"],["INF","Segurança da informação: vírus, malwares e backup","O que é ransomware?","Malware que bloqueia o acesso ou criptografa os dados da vítima e exige pagamento de resgate para liberá-los.","ransomware malware"],["INF","Segurança da informação: vírus, malwares e backup","Qual a diferença entre vírus e worm?","Vírus precisa de um arquivo hospedeiro e de execução para se propagar. Worm se replica sozinho pela rede, sem hospedeiro.","vírus worm malware"],["INF","Segurança da informação: vírus, malwares e backup","Qual a função de um firewall?","Filtra o tráfego de rede entre redes ou entre o computador e a rede, conforme regras definidas. Não substitui o antivírus.","firewall"],["INF","Segurança da informação: vírus, malwares e backup","Qual a diferença entre backup incremental e diferencial?","Incremental copia o que mudou desde o último backup de qualquer tipo. Diferencial copia o que mudou desde o último backup completo.","backup incremental diferencial"],["INF","Computação em nuvem e ferramentas de colaboração","O que é computação em nuvem?","Oferta de recursos de TI (armazenamento, processamento, softwares) sob demanda pela internet, sem depender de infraestrutura local própria.","nuvem conceito"],["INF","Computação em nuvem e ferramentas de colaboração","O que significam IaaS, PaaS e SaaS?","IaaS: infraestrutura como serviço. PaaS: plataforma como serviço. SaaS: software como serviço; o Google Docs é exemplo de SaaS.","iaas paas saas"],["INF","Computação em nuvem e ferramentas de colaboração","Qual a diferença entre nuvem pública, privada e híbrida?","Pública: oferecida por um provedor a vários clientes. Privada: exclusiva de uma organização. Híbrida: combinação das duas.","nuvem modelos"],["INF","Computação em nuvem e ferramentas de colaboração","Cite serviços de armazenamento em nuvem.","Google Drive, OneDrive (Microsoft) e Dropbox.","armazenamento drive onedrive"],["INF","Computação em nuvem e ferramentas de colaboração","Que recursos tipicamente oferecem as ferramentas de colaboração online?","Edição simultânea de documentos por vários usuários, comentários e histórico de versões. Para reuniões, há Google Meet e Microsoft Teams.","colaboração meet teams"],["INF","Noções de Linux","O que faz o comando pwd?","Mostra o caminho completo do diretório em que o usuário está.","linux pwd"],["INF","Noções de Linux","O que fazem ls, ls -l e ls -a?","ls lista o conteúdo do diretório. ls -l lista de forma detalhada (permissões, dono, tamanho). ls -a inclui arquivos ocultos.","linux ls"],["INF","Noções de Linux","O que faz o comando cd? Dê exemplos.","Muda de diretório. cd .. sobe um nível; cd ~ (ou só cd) vai para a pasta pessoal; cd /etc entra no diretório /etc.","linux cd"],["INF","Noções de Linux","O que faz o chmod? Interprete chmod 755.","Altera permissões de arquivos. Em 755, o dono tem rwx (7) e grupo e outros têm r-x (5).","linux chmod permissões"],["INF","Noções de Linux","Para que servem cp, mv, rm e mkdir?","cp copia, mv move ou renomeia, rm remove arquivos e mkdir cria diretórios.","linux comandos"],["RED","Treino 1: texto completo (15 a 20 linhas) e autocorreção","Como fazer a autocorreção de uma redação em 4 passos?","1) Tema e tese: respondi ao tema? 2) Estrutura: introdução, desenvolvimento e conclusão com proposta. 3) Coesão e coerência: conectivos, repetições e saltos de ideia. 4) Norma culta: ortografia, concordância, pontuação e crase.","redacao"],["RED","Treino 2: tema de segurança pública","Que eixos explorar em um tema de segurança pública?","Prevenção (educação e oportunidades), investigação e policiamento eficientes, sistema prisional e ressocialização, controle do uso da força e respeito aos direitos humanos. A CF (art. 144) diz que a segurança é dever do Estado, direito e responsabilidade de todos.","redacao"],["RED","Treino 3: tema de atualidade social","Como montar uma proposta de intervenção completa?","Responda: quem age (agente), o que faz (ação), como (meio ou modo) e para quê (finalidade). Se possível, acrescente um detalhamento, como um exemplo ou um prazo.","redacao"],["RED","Treino 4: tema de direitos humanos e cidadania","Que fundamentos legais fortalecem argumentos sobre direitos humanos?","A dignidade da pessoa humana (art. 1º, III, da CF), os direitos e garantias do art. 5º da CF e a Declaração Universal dos Direitos Humanos (1948).","redacao"],["RED","Treino 5: simulado de redação cronometrado","Como usar o tempo em um simulado de redação de 15 a 20 linhas?","Reserve alguns minutos para planejar (tema, tese, dois argumentos e proposta), escreva o texto com calma e deixe tempo para revisar. Treinar com cronômetro cria o ritmo da prova.","redacao"],["RED","Reescrita e revisão de textos próprios","O que conferir ao revisar o próprio texto?","Cortar repetições, variar os conectivos, checar concordância e pontuação, ver se cada parágrafo tem uma ideia central e se a conclusão retoma a tese.","redacao"],["RED","Treino 6: redação completa com correção detalhada","Como registrar os erros de redação para evoluir?","Anote cada erro com sua categoria (gramática, coesão, argumentação) e a regra correta. Releia essa lista antes do próximo treino para não repetir os mesmos erros.","redacao"]];
  function fcSeedRun() {
    if (!S || !S.cards) return; var f = FC(); if (f.seeded) return;
    var nm = {}; P.SUBJECTS.forEach(function (s) { nm[s.k] = s.name; });
    FCSEED.forEach(function (x) { f.cards.push(fcNewCard((nm[x[0]] || x[0]) + '::' + x[1], x[2], x[3], x[4] || '', null, true)); });
    f.seeded = 1; save();
  }

  function fcBlock() {
    var q = fcQueues('', Date.now()), n = q.N.length + q.L.length + q.R.length;
    return '<div class="panel w"><div class="row" style="justify-content:space-between;gap:10px"><span><b>Flashcards de hoje</b><br><span class="muted" style="font-size:12.5px">' + (n ? q.N.length + ' novos · ' + (q.L.length + q.R.length) + ' para revisar' : 'Tudo revisado por hoje.') + '</span></span>' + (n ? '<button class="btn sm" data-f="today">Estudar agora</button>' : '') + '</div></div>';
  }

  /* ---------- questões (ENEM via api.enem.dev + meu banco AOCP) e indicadores ---------- */
  var ENEMD = { LP: 'linguagens', HP: 'ciencias-humanas', DH: 'ciencias-humanas', RL: 'matematica' };
  var QDB = null, QRES = { items: [], lim: 10, msg: '' }, PAL = ['var(--bad)', 'var(--warn)', 'var(--s1)', 'var(--s5)', 'var(--ok)', 'var(--s2)', 'var(--s3)', 'var(--s4)'];
  function ANS() { return S.ans || (S.ans = []); }
  function MY() { return S.myqs || (S.myqs = []); }
  function norm(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  function qhtml(s) { return esc(s).replace(/!\[[^\]]*\]\((https:\/\/[^)\s]+)\)/g, '<img loading="lazy" src="$1" alt="">'); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function kv(op, key, val) {
    return new Promise(function (ok) {
      try {
        var r = indexedDB.open(window.StudyProfiles.key('estudos_q'), 1); r.onblocked = function () { ok(null); }; setTimeout(function () { ok(null); }, 5000); r.onupgradeneeded = function () { r.result.createObjectStore('k'); }; r.onerror = function () { ok(null); };
        r.onsuccess = function () { var s = r.result.transaction('k', op === 'set' ? 'readwrite' : 'readonly').objectStore('k'), q = op === 'set' ? s.put(val, key) : s.get(key); q.onsuccess = function () { ok(q.result); }; q.onerror = function () { ok(null); }; };
      } catch (e) { ok(null); }
    });
  }
  async function getJ(u) {
    for (var i = 0; i < 5; i++) { var ctl = new AbortController(), timer = setTimeout(function () { ctl.abort(); }, 20000); try { var r = await fetch(u, { signal: ctl.signal }); if (r.status === 429) { await wait(2500); continue; } if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json(); } catch (e) { if (e.name === 'AbortError') throw new Error('tempo limite de resposta excedido'); throw e; } finally { clearTimeout(timer); } }
    throw new Error('limite de acessos da API');
  }
  async function loadEnem(st) {
    if (QDB) return QDB;
    var c = (await kv('get', 'enem')) || { done: [], qs: [] };
    var ex = await getJ('https://api.enem.dev/v1/exams'); ex = Array.isArray(ex) ? ex : (ex.exams || []);
    var years = ex.map(function (e) { return e.year; }).filter(Boolean).sort();
    for (var yi = 0; yi < years.length; yi++) {
      var y = years[yi], ys = []; if (c.done.indexOf(y) >= 0) continue;
      for (var off = 0; ; off += 50) {
        st('Baixando o banco do ENEM: ' + y + ' (' + (yi + 1) + '/' + years.length + '). Só na primeira vez…');
        var j = await getJ('https://api.enem.dev/v1/exams/' + y + '/questions?limit=50&offset=' + off), l = Array.isArray(j) ? j : (j.questions || []);
        l.forEach(function (q) {
          var al = q.alternatives || [];
          ys.push({ id: 'E' + y + '-' + q.index + (q.language ? '-' + q.language : ''), src: 'ENEM ' + y, num: q.index, disc: q.discipline, title: q.title || '', txt: q.context || '', intro: q.alternativesIntroduction || '',
            alts: al.map(function (a) { return { l: a.letter, t: a.text || '', f: a.file || '' }; }), k: q.correctAlternative || ((al.filter(function (a) { return a.isCorrect; })[0] || {}).letter) });
        });
        if (l.length < 50 || (j.metadata && j.metadata.hasMore === false)) break;
        await wait(350);
      }
      c.qs = c.qs.concat(ys); c.done.push(y); await kv('set', 'enem', c); await wait(350);
    }
    return (QDB = c.qs);
  }

  /* ---- outros bancos: OAB (concurso) e BLUEX (vestibulares USP/Unicamp) via Hugging Face datasets-server ---- */
  var OTH = [['eduagarcia/oab_exams', 'OAB', 'oab'], ['eduagarcia-temp/BLUEX_without_images', 'USP/Unicamp', 'bluex']], ODB = null;
  var QUESTION_SUBJECTS = { oab: ['DC', 'DA', 'DP', 'DH'], bluex: ['LP', 'HP', 'RL', 'MAT', 'FIS', 'QUI', 'BIO', 'GEO', 'HIS', 'ING'] };
  var OSRE = { LP: /portugu|lingua|linguagem|literat|reda/, HP: /hist|geogr|socio|filos/, RL: /mat|fisic|logic/,
    MAT: /matem|mathem/, FIS: /fisic|physic/, QUI: /quimic|chemis/, BIO: /biolog/, GEO: /geogr/, HIS: /hist/, ING: /ingl|english|estrangeir/ };
  function mapRow(r, ds, i) {
    var g = function (ks) { for (var k = 0; k < ks.length; k++) if (r[ks[k]] != null && r[ks[k]] !== '') return r[ks[k]]; };
    var txt = g(['question', 'prompt', 'statement', 'text', 'enunciado']), al = g(['alternatives', 'choices', 'options']), key = g(['answerKey', 'answer', 'label', 'correct', 'gabarito']);
    if (r.nullified) return null;
    if (al && !Array.isArray(al) && al.text) al = al.text;
    if (!Array.isArray(al)) al = ['A', 'B', 'C', 'D', 'E'].map(function (L) { return r[L] || r[L.toLowerCase()]; }).filter(Boolean);
    if (!txt || al.length < 2 || key == null) return null;
    var k = typeof key === 'number' ? 'ABCDE'[key] : (/^\d$/.test(String(key).trim()) ? 'ABCDE'[+key] : String(key).trim().toUpperCase().charAt(0));
    if (!k || 'ABCDE'.indexOf(k) < 0 || 'ABCDE'.indexOf(k) >= al.length) return null;
    var sub = g(['subject', 'subjects', 'area', 'discipline']), yr = g(['exam_year', 'year', 'ano']), ex = g(['exam']);
    return { id: 'O' + ds[2] + i, ds: ds[2], src: ds[1] + (yr ? ' ' + yr : '') + (typeof ex === 'string' ? ' · ' + ex : ''), num: '', title: '', intro: '', topic: '', txt: String(txt), k: k, disc: norm(Array.isArray(sub) ? sub.join(' ') : sub),
      alts: al.map(function (t, n) { return { l: 'ABCDE'[n], t: String(t).replace(/^\s*\(?[A-Ea-e][\).]\s+/, ''), f: '' }; }) };
  }
  async function loadOther(st) {
    if (ODB) return { qs: ODB, err: '' };
    var c = (await kv('get', 'outros')) || { done: [], qs: [] }, errs = [], H = 'https://datasets-server.huggingface.co/';
    for (var di = 0; di < OTH.length; di++) {
      var ds = OTH[di]; if (c.done.indexOf(ds[0]) >= 0) continue;
      try {
        var sp = (await getJ(H + 'splits?dataset=' + ds[0])).splits || [], s0 = sp.filter(function (x) { return x.split === 'train'; })[0] || sp[0], ys = [], tot = 1;
        if (!s0) throw new Error('sem dados');
        for (var off = 0; off < tot; off += 100) {
          st('Baixando ' + ds[1] + ': ' + Math.min(off, tot) + (tot > 1 ? '/' + tot : '') + '. Só na primeira vez…');
          var j = await getJ(H + 'rows?dataset=' + ds[0] + '&config=' + encodeURIComponent(s0.config) + '&split=' + s0.split + '&offset=' + off + '&length=100');
          tot = j.num_rows_total || 0;
          (j.rows || []).forEach(function (r) { var x = mapRow(r.row, ds, r.row_idx); if (x) ys.push(x); });
          await wait(300);
        }
        c.qs = c.qs.concat(ys); c.done.push(ds[0]); await kv('set', 'outros', c);
      } catch (e) { errs.push(ds[1] + ' (' + e.message + ')'); }
    }
    if (!errs.length) ODB = c.qs;
    return { qs: c.qs, err: errs.length ? 'Não consegui baixar: ' + errs.join(', ') + '. Confira a internet e tente de novo.' : '' };
  }
  function bump(date, subj, topic, dq, de) {
    var l = S.logs.filter(function (x) { return x.qauto && x.date === date && x.subj === subj && (x.topic || '') === topic; })[0];
    if (!l) { l = { id: uid('l'), date: date, subj: subj, topic: topic, min: 0, q: 0, err: 0, qauto: true }; S.logs.push(l); }
    l.q = Math.max(0, l.q + dq); l.err = Math.max(0, l.err + de);
  }
  function ansStats() {
    var by = {}, ok = 0;
    ANS().forEach(function (a) { var b = by[a.topic] = by[a.topic] || { k: a.topic, subj: a.subj, n: 0, err: 0 }; b.n++; if (a.ok) ok++; else b.err++; });
    return { tot: ANS().length, ok: ok, err: ANS().length - ok, list: Object.keys(by).map(function (k) { return by[k]; }) };
  }
  function donut(id, title, segs, center, more) {
    var tot = segs.reduce(function (a, s) { return a + s.v; }, 0), acc = 0, g = [], open = S.ui.dn === id;
    segs.forEach(function (s) { var f = tot ? s.v / tot * 100 : 0; g.push(s.c + ' ' + acc + '% ' + (acc + f) + '%'); acc += f; });
    var rows = segs.slice(0, open ? 99 : 4).map(function (s) { return '<div class="lrow"><i style="background:' + s.c + '"></i><span>' + esc(s.l) + '</span><b>' + (s.r || s.v) + '</b></div>'; }).join('') || '<div class="empty">Sem dados ainda.</div>';
    return '<div class="panel w" data-a="dn" data-id="' + id + '"><h3 style="margin:0 0 10px">' + title + '</h3><div class="donutwrap" style="gap:14px;margin:0"><div class="donut" style="background:' + (tot ? 'conic-gradient(' + g.join(',') + ')' : 'var(--line)') + '"><div>' + center + '</div></div><div class="legend">' + rows + '</div></div>' +
      (open && more ? '<div style="margin-top:10px">' + more + '</div>' : '') + '<div class="muted" style="font-size:11px;margin-top:8px">' + (open ? 'Toque para recolher' : 'Toque para ver os detalhes') + '</div></div>';
  }
  function accDonut() {
    var st = ansStats(), more = st.list.slice().sort(function (a, b) { return pctOf(a.n, a.err) - pctOf(b.n, b.err); }).map(function (b) {
      return '<div class="lrow" style="grid-template-columns:1fr auto"><span>' + stag(b.subj) + ' ' + esc(b.k) + '</span><b>' + (b.n - b.err) + '/' + b.n + ' · ' + pctOf(b.n, b.err) + '%</b></div>';
    }).join('');
    return donut('qacc', 'Acertos', [{ l: 'Acertos', v: st.ok, c: 'var(--green)', r: st.ok + (st.tot ? ' · ' + Math.round(st.ok / st.tot * 100) + '%' : '') }, { l: 'Erros', v: st.err, c: 'var(--red)', r: st.err + (st.tot ? ' · ' + Math.round(st.err / st.tot * 100) + '%' : '') }], st.tot ? Math.round(st.ok / st.tot * 100) + '%' : '—', more);
  }
  function fragDonut() {
    var st = ansStats(), w = st.list.filter(function (b) { return b.err > 0; }).sort(function (a, b) { return b.err - a.err; });
    var fr = st.list.filter(function (b) { return b.err > 0 && pctOf(b.n, b.err) < 70; }).length;
    var segs = w.map(function (b, i) { return { l: b.k, v: b.err, c: PAL[i % PAL.length], r: b.err + ' de ' + b.n }; });
    return donut('qweak', 'Unidades frágeis', segs, st.list.length ? Math.round(fr / st.list.length * 100) + '%' : '—',
      '<p class="muted" style="font-size:12px;margin:0">Frágil = assunto com menos de 70% de acerto. ' + fr + ' de ' + st.list.length + ' assuntos.</p>');
  }

  function pageQs() {
    var q = S.ui.qs || (S.ui.qs = { subj: 'LP', topic: '' });
    var so = QSUBS().map(function (s) { return '<option value="' + s.k + '"' + (q.subj === s.k ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('');
    var answersById = new Map();
    ANS().forEach(a=>{if(!answersById.has(a.qid)) answersById.set(a.qid,a);});
    var items = QRES.items.slice(0, QRES.lim).map(function (it) {
      var a = answersById.get(it.id);
      var alts = it.alts.map(function (al) {
        var cls = a ? (al.l === it.k ? ' ok' : (al.l === a.l ? ' no' : '')) : '';
        return '<button class="qalt' + cls + '" data-q="ans" data-id="' + esc(it.id) + '" data-l="' + esc(al.l) + '"' + (a || !it.k ? ' disabled' : '') + '><b>' + esc(al.l) + '</b>' + qhtml(al.t) + (/^https:/.test(al.f) ? '<img src="' + esc(al.f) + '" alt="" loading="lazy">' : '') + '</button>';
      }).join('');
      return '<div class="panel w" style="margin-bottom:12px"><div class="row"><span class="tag imp-media">' + esc(it.src) + (it.num ? ' · Q' + esc(it.num) : '') + '</span>' +
        (a ? '<span class="tag ' + (a.ok ? 'imp-baixa' : 'imp-alta') + '">' + (a.ok ? 'Acertou' : 'Errou · gabarito ' + esc(it.k)) + '</span><button class="btn sm ghost" data-q="undo" data-id="' + esc(it.id) + '">Refazer</button>' : '') + '</div>' +
        '<div class="qtx">' + qhtml(it.txt) + '</div>' + (it.intro ? '<div class="qtx"><b>' + qhtml(it.intro) + '</b></div>' : '') + alts + '</div>';
    }).join('');
    var info = QRES.msg ? '<div class="err">' + esc(QRES.msg) + '</div>' : '';
    var res = QRES.done ? (items || '<div class="empty">Nenhuma questão compatível encontrada nos bancos selecionados. Tente outro assunto ou deixe o campo vazio' + (ENEMD[q.subj] || XT[q.subj] || QUESTION_SUBJECTS.oab.indexOf(q.subj) >= 0 || QUESTION_SUBJECTS.bluex.indexOf(q.subj) >= 0 ? '' : '. Esta disciplina ainda não tem equivalente nos bancos disponíveis') + '.</div>') +
      (QRES.items.length > QRES.lim ? '<div class="row" style="justify-content:center"><button class="btn ghost" data-q="more">Mostrar mais (' + (QRES.items.length - QRES.lim) + ')</button></div>' : '') : '';
    return '<h1>Questões</h1>' + (window.IBGE ? window.IBGE.panel(workflow(),save) : '') + '<div class="panel w"><div class="fgrid"><div style="grid-column:span 2"><label class="f">Disciplina</label><select class="inp" id="q-subj" data-c="lsubj">' + so + '</select></div>' +
      '<div style="grid-column:span 2"><label class="f">Assunto</label><input class="inp" id="q-topic" list="tl" value="' + esc(q.topic) + '" placeholder="Ex.: Pontuação"><datalist id="tl">' + topicOptions(q.subj) + '</datalist></div></div>' +
      '<div class="row" style="margin-top:12px;gap:16px"><label class="row" style="gap:6px"><input type="checkbox" id="q-e"' + (q.e !== false ? ' checked' : '') + '> ENEM (todos os anos)</label><label class="row" style="gap:6px"><input type="checkbox" id="q-o"' + (q.o !== false ? ' checked' : '') + '> Concursos e vestibulares</label></div><div class="row" style="margin-top:10px"><button class="btn" data-q="search">Buscar questões</button></div>' +
      '<div class="muted" id="q-status" style="font-size:12px;margin-top:8px"></div>' + info +
      '<p class="muted" style="font-size:12px;margin:8px 0 0">Fontes: ENEM de todos os anos (Português, História de Pernambuco, Direitos Humanos e Raciocínio Lógico, com filtragem conservadora), provas da OAB (Direito Constitucional, Administrativo, Penal e Direitos Humanos) e vestibulares da USP e da Unicamp (Português, História de Pernambuco e Raciocínio Lógico, quando identificáveis). Matemática, Física, Química, Biologia, Geografia, História (ENEM) e Língua Inglesa: ENEM de todos os anos (as áreas de Ciências da Natureza e de Humanas são separadas por disciplina a partir do conteúdo do enunciado) e vestibulares da USP e da Unicamp. Cada resposta entra em Tempo de estudos e nos indicadores.</p></div>' +
      '<div class="dgrid">' + accDonut() + fragDonut() + '</div>' + res;
  }

  function pageInd() {
    var tot = agg(S.logs), all = realCards(), done = all.filter(function (c) { return c.status === 'done'; }).length;
    var subs = ALLS.filter(function (s) { return S.logs.some(function (l) { return l.subj === s.k; }); });
    var seg = function (f, r) { return subs.map(function (s) { var v = f(agg(S.logs.filter(function (l) { return l.subj === s.k; }))); return { l: s.short, v: v, c: s.color, r: r ? r(v) : v }; }).filter(function (x) { return x.v > 0; }).sort(function (a, b) { return b.v - a.v; }); };
    var qmore = subs.map(function (s) { return [s, agg(S.logs.filter(function (l) { return l.subj === s.k; }))]; }).filter(function (x) { return x[1].q > 0; }).map(function (x) {
      return '<div class="lrow" style="grid-template-columns:1fr auto"><span>' + stag(x[0].k) + '</span><b>' + x[1].q + ' questões · ' + (x[1].pct == null ? '—' : x[1].pct + '%') + ' de acerto</b></div>';
    }).join('');
    var stc = ['var(--muted)', 'var(--s1)', 'var(--warn)', 'var(--green)'];
    var days = [], mx = 1, i;
    for (i = 6; i >= 0; i--) { var ms = Date.now() - i * 864e5, dd = dayStr(ms), m = agg(logsIn(dd, dd)).min; mx = Math.max(mx, m); days.push({ m: m, lb: DOWS[(new Date(ms).getDay() + 6) % 7], now: i === 0 }); }
    var wk = '';
    for (i = 0; i < P.WEEKS; i++) { var l = all.filter(function (c) { return weekOf(c.date) === this.i; }, { i: i }), d = l.filter(function (c) { return c.status === 'done'; }).length, p = l.length ? Math.round(d / l.length * 100) : 0; wk += '<div class="' + (i === curWeek() ? 'now' : '') + '"><span>' + p + '%</span><span class="bg"><i style="height:' + Math.max(p, 2) + '%"></i></span>S' + (i + 1) + '</div>'; }
    return '<h1>Indicadores</h1><div class="tiles" style="margin-top:0"><div class="tile t-blue"><div class="l">Horas estudadas</div><div class="v">' + fmt(tot.min) + '</div></div><div class="tile t-yellow"><div class="l">Questões feitas</div><div class="v">' + tot.q + '</div></div>' +
      '<div class="tile t-mint"><div class="l">Acertos</div><div class="v">' + (tot.pct == null ? '—' : tot.pct + '%') + '</div><span class="s">' + (tot.q - tot.err) + ' certas · ' + tot.err + ' erradas</span></div><div class="tile t-pink"><div class="l">Tópicos finalizados</div><div class="v">' + done + ' de ' + all.length + '</div></div></div>' +
      heatHTML() + '<div class="dgrid">' + donut('ih', 'Horas por disciplina', seg(function (a) { return a.min; }, fmt), fmt(tot.min)) +
      donut('iqa', 'Questões: acertos e erros', [{ l: 'Acertos', v: tot.q - tot.err, c: 'var(--green)', r: (tot.q - tot.err) + (tot.q ? ' · ' + Math.round((tot.q - tot.err) / tot.q * 100) + '%' : '') }, { l: 'Erros', v: tot.err, c: 'var(--red)', r: tot.err + (tot.q ? ' · ' + Math.round(tot.err / tot.q * 100) + '%' : '') }], tot.pct == null ? '—' : tot.pct + '%', '<p class="muted" style="font-size:12px;margin:0 0 6px">' + tot.q + ' questões no total. Por disciplina:</p>' + (qmore || '<div class="empty">Sem questões ainda.</div>')) +
      fragDonut() +
      donut('is', 'Status dos tópicos', STATUS.map(function (s, k) { return { l: s[1], v: all.filter(function (c) { return c.status === s[0]; }).length, c: stc[k] }; }), all.length ? Math.round(done / all.length * 100) + '%' : '—') + '</div>' +
      '<h2>Horas nos últimos 7 dias</h2><div class="panel w"><div class="wk">' + days.map(function (x) { return '<div class="' + (x.now ? 'now' : '') + '"><span>' + (x.m / 60).toFixed(1) + 'h</span><span class="bg"><i style="height:' + Math.max(Math.round(x.m / mx * 100), 2) + '%"></i></span>' + x.lb + '</div>'; }).join('') + '</div></div>' +
      '<h2>Progresso semanal do plano</h2><div class="panel w"><div class="wk">' + wk + '</div></div>';
  }

  function addForm() {
    var so = QSUBS().map(function (s) { return '<option value="' + s.k + '"' + (S.ui.qs && S.ui.qs.subj === s.k ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('');
    openModal('<h3>Questão para o meu banco</h3><div class="mgrid"><div class="full"><label class="f">Disciplina</label><select class="inp" id="m-s">' + so + '</select></div>' +
      '<div><label class="f">Assunto</label><input class="inp" id="m-t" placeholder="Ex.: Crase"></div><div><label class="f">Banca / ano</label><input class="inp" id="m-b" value="AOCP"></div>' +
      '<div class="full"><label class="f">Enunciado</label><textarea class="inp" id="m-x" rows="4"></textarea></div>' +
      'ABCDE'.split('').map(function (L, i) { return '<div class="full"><label class="f">Alternativa ' + L + '</label><input class="inp" id="m-a' + i + '"></div>'; }).join('') +
      '<div class="full"><label class="f">Gabarito</label><select class="inp" id="m-k">' + 'ABCDE'.split('').map(function (L) { return '<option>' + L + '</option>'; }).join('') + '</select></div></div><div class="err" id="f-err"></div>' +
      '<div class="mact"><button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn" data-q="saveq">Salvar</button></div>');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-q]'); if (!b) return;
    var k = b.dataset.q, id = b.dataset.id;
    if (k === 'search') {
      if (questionSearchBusy) return;
      S.ui.qs = { subj: $('#q-subj').value, topic: $('#q-topic').value.trim(), e: $('#q-e').checked, o: $('#q-o').checked }; save();
      var st = $('#q-status'); if (st) st.textContent = 'Buscando…'; doSearch(); return;
    } else if (k === 'ans') {
      var it = QRES.items.filter(function (x) { return x.id === id; })[0], q = S.ui.qs;
      if (!it || !it.k || ANS().some(function (a) { return a.qid === id; })) return;
      var ok = b.dataset.l === it.k, tp = q.topic || sj(q.subj).short, t = today();
      var rec = { id: uid('a'), qid: id, date: t, ts: Date.now(), subj: q.subj, topic: tp, l: b.dataset.l, ok: ok, src: it.src }; if (!ok) rec.qs = snap(it); ANS().push(rec); bump(t, q.subj, tp, 1, ok ? 0 : 1); syncRev();
    } else if (k === 'undo') {
      var a = ANS().filter(function (x) { return x.qid === id; })[0]; if (!a) return;
      bump(a.date, a.subj, a.topic, -1, a.ok ? 0 : -1); S.ans = S.ans.filter(function (x) { return x !== a; }); syncRev();
    } else if (k === 'more') QRES.lim += 10;
    else if (k === 'addq') { addForm(); return; }
    else if (k === 'saveq') {
      var al = [0, 1, 2, 3, 4].map(function (i) { return $('#m-a' + i).value.trim(); }).filter(Boolean), kk = 'ABCDE'.indexOf($('#m-k').value), tx = $('#m-x').value.trim();
      if (!tx || al.length < 2 || kk >= al.length) { $('#f-err').textContent = 'Preencha o enunciado, ao menos 2 alternativas e um gabarito válido.'; return; }
      MY().push({ id: uid('m'), subj: $('#m-s').value, topic: $('#m-t').value.trim(), src: $('#m-b').value.trim() || 'AOCP', txt: tx, alts: al, k: 'ABCDE'[kk] }); closeModal();
    } else if (k === 'impq') {
      var f = document.createElement('input'); f.type = 'file'; f.accept = 'application/json';
      f.onchange = function () {
        var r = new FileReader();
        r.onload = function () {
          try {
            var j = JSON.parse(r.result), n = 0; (Array.isArray(j) ? j : []).forEach(function (x) { if (x && x.txt && Array.isArray(x.alts) && x.alts.length > 1 && 'ABCDE'.indexOf(x.k) >= 0 && SUBJ[x.subj]) { MY().push({ id: uid('m'), subj: x.subj, topic: x.topic || '', src: x.src || 'AOCP', txt: x.txt, alts: x.alts.map(String), k: x.k }); n++; } });
            save(); render(); openModal('<h3>Importação concluída</h3><p>' + n + ' questões adicionadas ao seu banco.</p><div class="mact"><button class="btn" data-a="closeModal">Ok</button></div>');
          } catch (x) { openModal('<h3>Arquivo inválido</h3><p>Use um JSON com uma lista de questões: subj, topic, src, txt, alts[], k.</p><div class="mact"><button class="btn" data-a="closeModal">Ok</button></div>'); }
        };
        r.readAsText(f.files[0]);
      };
      f.click(); return;
    } else return;
    save(); render();
  });

  /* ---------- novas disciplinas: separação das áreas do ENEM por conteúdo ---------- */
  function QSUBS() { return P.SUBJECTS.filter(function (s) { return s.k !== 'SIM'; }).concat(XS); }
  function has(tw, w) { return w.charAt(w.length - 1) === '$' ? tw.indexOf(' ' + w.slice(0, -1) + ' ') >= 0 : tw.indexOf(' ' + w) >= 0; }
  function wtext(x) {
    var al = (x.alts || []).map(function (a) { return a.t; }).join(' ');
    return ' ' + norm((x.title || '') + ' ' + (x.txt || '') + ' ' + (x.intro || '') + ' ' + (x.topic || '') + ' ' + al).replace(/[^a-z0-9\/]+/g, ' ') + ' ';
  }
  function bestOf(tw, keys) {
    var r = keys.map(function (k) {
      var Lx = LEX[k], s = 0;
      Lx.s.forEach(function (w) { if (has(tw, w)) s += 3; });
      Lx.w.forEach(function (w) { if (has(tw, w)) s += 1; });
      return [k, s];
    }).sort(function (a, b) { return b[1] - a[1]; });
    return r[0][1] >= 3 && r[0][1] > r[1][1] ? r[0][0] : '';
  }
  function englishLike(tw) {
    return [' the ', ' of ', ' and ', ' is ', ' to ', ' in ', ' that ', ' with ', ' for ', ' are ', ' was ', ' this '].filter(function (w) { return tw.indexOf(w) >= 0; }).length >= 5;
  }
  function enemFits(x, k) {
    var d = norm(x.disc);
    if (k === 'MAT') return d.indexOf('matemat') >= 0;
    if (k === 'ING') {
      if (d.indexOf('linguag') < 0) return false;
      var m = /-(ingles|english|en|espanhol|spanish|es)$/i.exec(String(x.id));
      return m ? /^(ingles|english|en)$/i.test(m[1]) : englishLike(wtext(x));
    }
    if (x._a === undefined) {
      var tw = wtext(x);
      x._a = d.indexOf('natureza') >= 0 ? bestOf(tw, ['FIS', 'QUI', 'BIO']) : (d.indexOf('human') >= 0 ? bestOf(tw, ['HIS', 'GEO', 'OTH']) : '');
    }
    return x._a === k;
  }
  function questionStem(x) {
    return norm([x.title, x.txt, x.intro, x.topic].join(' ')).replace(/[^a-z0-9]+/g, ' ').trim();
  }
  var REGIONAL = /\b(pernambuc\w*|recife|olinda|duarte coelho|mauricio de nassau|guararapes|guerra dos mascates|confederacao do equador|revolta praieira|revolucao de 1817|suape)\b/;
  var LAW_DISC = {DC:/constitucional/, DA:/administrativ/, DP:/penal/, DH:/direitos? humanos/};
  function strictFits(x,k,source) {
    var d=norm(x.disc), t=questionStem(x), tw=' '+t+' ';
    if (source==='oab') return !!LAW_DISC[k] && LAW_DISC[k].test(d) && !(k==='DP' && /processual|processo penal/.test(d));
    if (source==='enem') {
      if (k==='HP') return /human/.test(d) && REGIONAL.test(t) && bestOf(tw,['HIS','GEO','OTH'])==='HIS';
      if (k==='DH') return /human/.test(d) && /\b(direitos humanos|declaracao universal|dignidade humana|direitos fundamentais)\b/.test(t);
      if (k==='LP') return /linguag/.test(d) && !/-(ingles|english|en|espanhol|spanish|es)$/i.test(x.id) && !englishLike(tw) && /\b(lingua portuguesa|linguagem|texto|genero textual|literatura|gramatica|coesao|coerencia|figura de linguagem)\b/.test(t);
      if (k==='RL') return /matemat/.test(d) && /\b(logica|raciocinio logico|proposicao|sequencia logica|probabilidade|combinatoria)\b/.test(t);
      return enemFits(x,k);
    }
    if (k==='HP') return !/ingl|english|espanhol|portugu|literat/.test(d) && REGIONAL.test(t) && (/hist/.test(d) || (!d && bestOf(tw,['HIS','GEO','OTH'])==='HIS'));
    if (k==='RL') return /logic|matem/.test(d) && /\b(logica|raciocinio logico|proposicao|sequencia logica|probabilidade|combinatoria)\b/.test(t);
    if (k==='LP') return /portugu|literat/.test(d) && !/ingl|english|espanhol/.test(d);
    if (d) return !!OSRE[k] && OSRE[k].test(d);
    return k==='ING' ? englishLike(tw) : bestOf(tw,['MAT','FIS','QUI','BIO','HIS','GEO'])===k;
  }
  function knownTopic(k, topic) {
    var n = norm(topic).trim(); if (!n || !XT[k]) return null;
    return XT[k].filter(function (e) { return norm(e.t) === n; })[0] || null;
  }
  function mine() {
    return MY().map(function (x) {
      return { id: x.id, src: x.src, num: '', title: '', txt: x.txt, intro: '', topic: x.topic, subj: x.subj, k: x.k, alts: x.alts.map(function (t, i) { return { l: 'ABCDE'[i], t: t, f: '' }; }) };
    });
  }
  function snap(it) {
    return { src: it.src, num: it.num || '', txt: it.txt || '', intro: it.intro || '', title: it.title || '', k: it.k || '',
      alts: (it.alts || []).map(function (a) { return { l: a.l, t: a.t, f: a.f || '' }; }) };
  }

  var questionSearchBusy = false;
  async function doSearch() {
    if (questionSearchBusy) return;
    questionSearchBusy = true;
    try {
    var q = S.ui.qs, st = function (t) { var e = $('#q-status'); if (e) e.textContent = t; }, pool = [], msg = '', d = ENEMD[q.subj], xs = !!XT[q.subj];
    var terms = Array.from(new Set(norm(q.topic).split(/[^a-z0-9]+/).filter(function(w){return w.length>2 && !/^(dos|das|para|com|sobre|entre|uma|nos|nas|pelo|pela|aspectos|nocoes)$/.test(w);})));
    var kn = knownTopic(q.subj, q.topic);
    if ((d || xs) && q.e !== false) {
      try {
        var all = await loadEnem(st);
        pool = all.filter(function(x){return strictFits(x,q.subj,'enem');});
      } catch (e) { msg = 'Não consegui acessar o banco do ENEM (' + e.message + '). Confira a internet e tente de novo.'; }
    }
    if (q.o !== false && (QUESTION_SUBJECTS.oab.indexOf(q.subj) >= 0 || QUESTION_SUBJECTS.bluex.indexOf(q.subj) >= 0)) {
      var o = await loadOther(st); if (o.err) msg += (msg ? ' ' : '') + o.err;
      pool = pool.concat(o.qs.filter(function (x) {
        return (QUESTION_SUBJECTS[x.ds] || []).indexOf(q.subj) >= 0 && strictFits(x,q.subj,x.ds);
      }));
    }
    pool = pool.concat(mine().filter(function (x) { return x.subj === q.subj; }));
    var nt = norm(q.topic).trim();
    var res = pool.map(function(x){
      var t=questionStem(x), tw=' '+t+' ', exact=nt && norm(x.topic).trim()===nt;
      var hits=terms.filter(function(w){return has(tw,w+'$') || (w.length>=6 && has(tw,w.slice(0,-2)));}).length;
      var kw=kn ? kn.kw.filter(function(w){return has(tw,w);}).length : 0;
      var phrase=nt && t.indexOf(nt.replace(/[^a-z0-9]+/g,' ').trim())>=0;
      var pass=!nt || exact || phrase || (terms.length>0 && hits>=Math.ceil(terms.length*0.6)) || (kn && kw>=Math.min(2,kn.kw.length) && kw>0);
      return {x:x,s:pass ? (exact?20:0)+(phrase?10:0)+hits*3+kw*2 : -1};
    }).filter(function(r){return r.s>=0;});
    res.sort(function (a, b) { return b.s - a.s || (a.x.src < b.x.src ? 1 : -1); });
    QRES = { items: res.map(function (r) { return r.x; }), lim: 10, msg: msg, done: true };
    } catch (e) {
      console.error('Busca de questões:', e);
      QRES = { items: [], lim: 10, msg: 'Erro na busca de questões: ' + e.message + '. Tente novamente.', done: false };
    } finally {
      questionSearchBusy = false;
      var status = $('#q-status'); if (status) status.textContent = '';
      render();
    }
  }

  /* ---------- materiais de estudo ---------- */
  var REVMS = 48 * 36e5, MDB = {}, MTRY = {}, MQ = [], MBUSY = 0, MRES = null, HYD = false, RT = 0;
  var PIPED = ['https://pipedapi.kavin.rocks', 'https://pipedapi.adminforge.de', 'https://api.piped.private.coffee', 'https://pipedapi.leptons.xyz'];
  var INVID = ['https://inv.nadeko.net', 'https://invidious.nerdvpn.de', 'https://yewtu.be'];
  var PREF = ['ferretto', 'descomplica', 'brasil escola', 'me salva', 'equaciona', 'noslen', 'stoodi', 'khan academy', 'biologia total', 'hexag', 'curso enem gratuito', 'quer que desenhe', 'manual do enem', 'kuadro', 'geekie', 'bernoulli', 'etapa', 'professor boaro', 'gis com giz', 'matematica rio', 'professor ferretto'];

  function REV() { return S.rev || (S.rev = []); }
  function units() {
    var by = {};
    ANS().forEach(function (a) { var k = a.subj + '|' + a.topic, b = by[k] = by[k] || { subj: a.subj, topic: a.topic, n: 0, err: 0 }; b.n++; if (!a.ok) b.err++; });
    return Object.keys(by).map(function (k) { return by[k]; });
  }
  function weakUnits() { return units().filter(function (b) { return b.err > 0 && pctOf(b.n, b.err) < 70; }); }
  /* Cria/atualiza os pacotes de revisão a partir das unidades frágeis e expira os que passaram de 48 h. Devolve true se mudou algo. */
  function syncRev() {
    var now = Date.now(), ch = false, A = ANS(), R = REV(), ids = {};
    R.forEach(function (r) { if (r.status === 'open' && now - r.since >= REVMS) { r.status = 'expired'; r.expAt = r.since + REVMS; ch = true; } });
    A.forEach(function (a) { ids[a.id] = a; });
    R.forEach(function (r) { var n = r.errIds.length; r.errIds = r.errIds.filter(function (i) { return ids[i] && !ids[i].ok; }); if (r.errIds.length !== n) ch = true; });
    var before = R.length; R = S.rev = R.filter(function (r) { return r.errIds.length > 0 || r.status === 'done'; }); if (R.length !== before) ch = true;
    var assigned = {}; R.forEach(function (r) { r.errIds.forEach(function (i) { assigned[i] = 1; }); });
    weakUnits().forEach(function (w) {
      var errs = A.filter(function (a) { return a.subj === w.subj && a.topic === w.topic && !a.ok && !assigned[a.id]; });
      if (!errs.length) return;
      var open = R.filter(function (r) { return r.subj === w.subj && r.topic === w.topic && r.status === 'open'; })[0];
      if (open) errs.forEach(function (a) { open.errIds.push(a.id); });
      else R.push({ id: uid('r'), subj: w.subj, topic: w.topic, since: now, status: 'open', errIds: errs.map(function (a) { return a.id; }) });
      errs.forEach(function (a) { assigned[a.id] = 1; });
      ch = true;
    });
    return ch;
  }
  function leftStr(ms) { var m = Math.max(0, Math.floor(ms / 6e4)), h = Math.floor(m / 60); return h + 'h ' + pad(m % 60) + 'min'; }
  function tmrCls(ms) { return ms > 864e5 ? '' : (ms > 216e5 ? ' y' : ' r'); }
  function tmrBg(ms) { return ms > 864e5 ? 'var(--green)' : (ms > 216e5 ? 'var(--yellow)' : 'var(--red)'); }
  function dtStr(ms) { var d = new Date(ms); return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + ' às ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function updateBadge() {
    var a = document.querySelector('#nav a[data-p="mat"]'); if (!a) return;
    var old = a.querySelector('.nb'); if (old) old.remove();
    var n = REV().filter(function (r) { return r.status === 'open'; }).length;
    if (n) { var b = document.createElement('span'); b.className = 'nb'; b.textContent = n; a.appendChild(b); }
  }
  function revTick() {
    if (!S) return;
    if (syncRev()) { save(); if (S.ui.page === 'mat' && !document.querySelector('#page input:focus, #page select:focus')) render(); else updateBadge(); }
    var n = Date.now();
    [].forEach.call(document.querySelectorAll('#page [data-exp]'), function (el) { var l = +el.dataset.exp - n; el.textContent = '⏳ ' + leftStr(l); el.className = 'tmr' + tmrCls(l); });
    [].forEach.call(document.querySelectorAll('#page [data-pb]'), function (el) { var l = +el.dataset.pb - n; el.style.width = Math.max(2, Math.min(100, l / REVMS * 100)) + '%'; el.style.background = tmrBg(l); });
  }

  function ytUrl(q) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q); }
  function mq(subj, topic) {
    var s = sj(subj), t = String(topic || '').replace(/^tema:\s*/i, '').trim() || s.short, same = norm(t) === norm(s.short), xs = !!XT[subj], base = t + (same ? '' : ' ' + s.short);
    return { t: t, v: base + (xs ? ' aula ENEM' : ' aula concurso'), b: base, a: (xs ? 'ensino ' : '') + base };
  }
  function mkey(subj, topic) { return norm(subj + '|' + topic).trim(); }
  function tfetch(url, ms) {
    var c = new AbortController(), id = setTimeout(function () { c.abort(); }, ms || 8000);
    return fetch(url, { signal: c.signal }).then(function (r) { clearTimeout(id); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }, function (e) { clearTimeout(id); throw e; });
  }
  function firstOk(list) {
    return new Promise(function (ok, no) {
      var n = list.length; if (!n) return no(new Error('sem fontes'));
      list.forEach(function (p) { p.then(ok, function () { if (--n === 0) no(new Error('fontes indisponíveis')); }); });
    });
  }
  async function fetchVideos(q) {
    var enc = encodeURIComponent(q), tries = [];
    PIPED.forEach(function (h) {
      tries.push(tfetch(h + '/search?q=' + enc + '&filter=videos').then(function (j) {
        var it = (j && j.items) || []; if (!it.length) throw new Error('vazio');
        return it.map(function (x) {
          var m = /[?&]v=([\w-]{11})/.exec(x.url || ''); if (!m) return null;
          return { id: m[1], title: x.title || '', ch: x.uploaderName || '', ver: !!x.uploaderVerified, dur: +x.duration || 0, views: +x.views || 0 };
        }).filter(Boolean);
      }));
    });
    INVID.forEach(function (h) {
      tries.push(tfetch(h + '/api/v1/search?q=' + enc + '&type=video&region=BR').then(function (j) {
        if (!Array.isArray(j) || !j.length) throw new Error('vazio');
        return j.filter(function (x) { return x.type === 'video' && /^[\w-]{11}$/.test(x.videoId || ''); }).map(function (x) {
          return { id: x.videoId, title: x.title || '', ch: x.author || '', ver: !!x.authorVerified, dur: +x.lengthSeconds || 0, views: +x.viewCount || 0 };
        });
      }));
    });
    return firstOk(tries);
  }
  function tokens(t) { return norm(t).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 3; }).map(function (w) { return w.slice(0, Math.max(4, w.length - 2)); }); }
  function rankVideos(list, topic) {
    var tk = tokens(topic), seen = {}, good = list.filter(function (v) { return !(v.dur && (v.dur < 180 || v.dur > 10800)) && !/shorts/i.test(v.title); });
    if (good.length) list = good;
    var N = list.length || 1;
    return list.map(function (v, i) {
      var tt = norm(v.title), ch = norm(v.ch), s = 0;
      tk.forEach(function (w) { if (tt.indexOf(w) >= 0) s += 3; });
      if (/enem|vestibular|concurso|aula|revisao|resumo|completo/.test(tt)) s += 1;
      if (PREF.some(function (p) { return ch.indexOf(p) >= 0; })) s += 2.5;
      if (v.ver) s += 1;
      if (v.dur && (v.dur < 180 || v.dur > 10800)) s -= 6; else if (v.dur >= 420 && v.dur <= 3600) s += 1.5;
      if (/#shorts|shorts/.test(tt)) s -= 6;
      s += Math.min(3, Math.log10(v.views + 1) / 2.5) + (N - i) / N * 2;
      return { v: v, s: s };
    }).sort(function (a, b) { return b.s - a.s; }).map(function (r) { return r.v; }).filter(function (v) { if (seen[v.id]) return false; seen[v.id] = 1; return true; }).slice(0, 4);
  }
  function rankBy(list, topic) {
    var tk = tokens(topic), N = list.length || 1;
    return list.map(function (x, i) { var tt = norm(x.title), s = 0; tk.forEach(function (w) { if (tt.indexOf(w) >= 0) s += 3; }); return { x: x, s: s + (N - i) / N }; })
      .sort(function (a, b) { return b.s - a.s; }).map(function (r) { return r.x; });
  }
  async function fetchBooks(q, topic) {
    try {
      var j = await tfetch('https://www.googleapis.com/books/v1/volumes?q=' + encodeURIComponent(q) + '&langRestrict=pt&printType=books&maxResults=15', 9000);
      var l = (j.items || []).map(function (x) {
        var v = x.volumeInfo || {}, a = x.accessInfo || {};
        return { title: (v.title || '') + (v.subtitle ? ': ' + v.subtitle : ''), au: (v.authors || []).slice(0, 2).join(', '), pub: [v.publisher, String(v.publishedDate || '').slice(0, 4)].filter(Boolean).join(' · '),
          url: String(v.infoLink || v.previewLink || '').replace(/^http:/, 'https:'), prev: !!a.viewability && a.viewability !== 'NO_PAGES' };
      }).filter(function (b) { return b.title && /^https:/.test(b.url); });
      if (l.length) return rankBy(l, topic).slice(0, 3);
    } catch (e) { /* tenta a Open Library */ }
    var j2 = await tfetch('https://openlibrary.org/search.json?q=' + encodeURIComponent(q) + '&language=por&limit=15&fields=key,title,author_name,first_publish_year,publisher', 9000);
    return rankBy((j2.docs || []).map(function (d) {
      return { title: d.title || '', au: (d.author_name || []).slice(0, 2).join(', '), pub: [(d.publisher || [])[0], d.first_publish_year].filter(Boolean).join(' · '), url: 'https://openlibrary.org' + (d.key || ''), prev: false };
    }).filter(function (b) { return b.title && b.url.length > 25; }), topic).slice(0, 3);
  }
  async function fetchArts(q, topic) {
    var j = await tfetch('https://api.openalex.org/works?search=' + encodeURIComponent(q) + '&filter=language:pt,type:article&per-page=15&select=id,title,publication_year,authorships,primary_location,open_access,doi', 9000);
    return rankBy((j.results || []).map(function (w) {
      var pl = w.primary_location || {}, oa = w.open_access || {}, url = String(oa.oa_url || pl.landing_page_url || w.doi || '').replace(/^http:/, 'https:');
      return { title: w.title || '', au: (w.authorships || []).slice(0, 2).map(function (a) { return a.author && a.author.display_name; }).filter(Boolean).join(', '),
        pub: [(pl.source || {}).display_name, w.publication_year].filter(Boolean).join(' · '), url: url, prev: !!oa.is_oa };
    }).filter(function (x) { return x.title && /^https:/.test(x.url); }), topic).slice(0, 3);
  }
  function wantMat(subj, topic) {
    var k = mkey(subj, topic);
    if (!MDB[k] && !MTRY[k]) { MTRY[k] = Date.now(); MQ.push({ k: k, subj: subj, topic: topic }); pumpMat(); }
    return k;
  }
  function pumpMat() {
    while (MBUSY < 2 && MQ.length) { MBUSY++; loadMat(MQ.shift()).then(function () { MBUSY--; pumpMat(); }, function () { MBUSY--; pumpMat(); }); }
  }
  function renderSoon() {
    clearTimeout(RT);
    RT = setTimeout(function () {
      if (S.ui.page !== 'mat') return;
      if (document.querySelector('#page input:focus, #page select:focus')) { renderSoon(); return; }
      render();
    }, 150);
  }
  async function loadMat(j) {
    var qy = mq(j.subj, j.topic), disk = (await kv('get', 'mat')) || {}, e = disk[j.k];
    if (e && Date.now() - e.t < ((e.vf || e.bf || e.af) ? 18e5 : 7 * 864e5)) { MDB[j.k] = e; renderSoon(); return; }
    var v = await fetchVideos(qy.v).then(function (l) { return rankVideos(l, qy.t); }).catch(function () { return null; });
    var b = await fetchBooks(qy.b, qy.t).catch(function () { return null; });
    var a = await fetchArts(qy.a, qy.t).catch(function () { return null; });
    var m = { t: Date.now(), v: v || [], b: b || [], a: a || [], vf: !v, bf: !b, af: !a };
    MDB[j.k] = m;
    if (v || b || a) {
      disk = (await kv('get', 'mat')) || {}; disk[j.k] = m;
      var ks = Object.keys(disk); if (ks.length > 60) ks.sort(function (x, y) { return disk[x].t - disk[y].t; }).slice(0, ks.length - 60).forEach(function (k) { delete disk[k]; });
      await kv('set', 'mat', disk);
    }
    renderSoon();
  }
  /* recupera o enunciado das questões erradas antes desta versão (que só guardavam a marcação) */
  async function hydrateSnaps() {
    if (HYD) return; HYD = true;
    var miss = ANS().filter(function (a) { return !a.ok && !a.qs; }); if (!miss.length) return;
    var want = {}; miss.forEach(function (a) { want[a.qid] = 1; });
    var e = await kv('get', 'enem'), o = await kv('get', 'outros'), n = 0;
    [mine(), QRES.items || [], (e && e.qs) || [], (o && o.qs) || []].forEach(function (p) {
      p.forEach(function (it) { if (want[it.id]) miss.forEach(function (a) { if (a.qid === it.id && !a.qs) { a.qs = snap(it); n++; } }); });
    });
    if (n) { save(); if (S.ui.page === 'mat') renderSoon(); }
  }

  function safe(u) { return /^https:\/\//.test(u) ? esc(u) : '#'; }
  function lk(u, t, cls) { return '<a class="btn sm ' + (cls || 'ghost') + '" target="_blank" rel="noopener noreferrer" href="' + safe(u) + '">' + t + '</a>'; }
  function vidHtml(v) {
    var dur = v.dur ? Math.floor(v.dur / 60) + ' min' : '', vw = v.views ? (v.views >= 1e6 ? (v.views / 1e6).toFixed(1) + ' mi' : (v.views >= 1e3 ? Math.round(v.views / 1e3) + ' mil' : v.views)) + ' visualizações' : '';
    return '<a class="vid" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=' + esc(v.id) + '"><img loading="lazy" src="https://i.ytimg.com/vi/' + esc(v.id) + '/mqdefault.jpg" alt=""><span><b>' + esc(v.title) + '</b><small>' + esc([v.ch, dur, vw].filter(Boolean).join(' · ')) + '</small></span></a>';
  }
  function linkHtml(b, flag) {
    return '<a class="mlk" target="_blank" rel="noopener noreferrer" href="' + safe(b.url) + '"><b>' + esc(b.title) + '</b><small>' + esc([b.au, b.pub].filter(Boolean).join(' · ')) + (b.prev ? (b.au || b.pub ? ' · ' : '') + flag : '') + '</small></a>';
  }
  function matBlocks(key, subj, topic) {
    var m = MDB[key]; if (!m) return '<div class="msec"><div class="empty">Buscando videoaulas e materiais de estudo…</div></div>';
    var qy = mq(subj, topic), xsci = ['MAT', 'FIS', 'QUI', 'BIO'].indexOf(subj) >= 0;
    var v = m.v.map(vidHtml).join('') || '<div class="empty">' + (m.vf ? 'Não consegui buscar vídeos agora (fontes indisponíveis). Use os atalhos abaixo.' : 'Nenhum vídeo encontrado para este assunto.') + '</div>';
    var bk = m.b.map(function (b) { return linkHtml(b, 'prévia disponível'); }).join('') || '<div class="empty">' + (m.bf ? 'Livros indisponíveis agora.' : 'Nenhum livro encontrado.') + '</div>';
    var ar = m.a.map(function (b) { return linkHtml(b, 'acesso aberto'); }).join('') || '<div class="empty">' + (m.af ? 'Artigos indisponíveis agora.' : 'Nenhum artigo encontrado.') + '</div>';
    return '<div class="msec"><h4>Videoaulas mais relevantes</h4>' + v + '<div class="row" style="margin-top:6px">' + lk(ytUrl(qy.v), 'Ver mais no YouTube') + (xsci ? lk('https://pt.khanacademy.org/search?page_search_query=' + encodeURIComponent(qy.t), 'Khan Academy') : '') + '</div></div>' +
      '<div class="msec"><h4>Material de pesquisa</h4><div class="mgrid2"><div><div class="muted" style="font-size:11.5px;margin-bottom:6px">Livros</div>' + bk + '</div><div><div class="muted" style="font-size:11.5px;margin-bottom:6px">Artigos</div>' + ar + '</div></div>' +
      '<div class="row" style="margin-top:6px">' + lk('https://www.google.com/search?tbm=bks&q=' + encodeURIComponent(qy.b), 'Mais livros') + lk('https://scholar.google.com.br/scholar?hl=pt-BR&q=' + encodeURIComponent(qy.b), 'Google Acadêmico') + lk('https://search.scielo.org/?q=' + encodeURIComponent(qy.b), 'SciELO') +
      ((m.vf || m.bf || m.af) ? '<button class="btn sm" data-r="retry" data-k="' + esc(key) + '">Tentar de novo</button>' : '') + '</div></div>';
  }
  function corrHtml(errs) {
    if (!errs.length) return '';
    return '<div class="msec"><h4>Correção das questões erradas (' + errs.length + ')</h4>' + errs.map(function (a, i) {
      var s = a.qs, num = s && s.num ? ' · Q' + s.num : '', res = lk(ytUrl('resolução comentada ' + a.src + (s && s.num ? ' questão ' + s.num : '') + ' ' + a.topic), 'Ver resolução comentada');
      var head = '<summary><span class="tag imp-media">' + esc(a.src || 'Questão') + esc(num) + '</span> <span class="muted">Você marcou <b>' + esc(a.l) + '</b>' + (s && s.k ? ' · gabarito <b>' + esc(s.k) + '</b>' : '') + '</span></summary>';
      if (!s) return '<details class="mdet"' + (i === 0 ? ' open' : '') + '>' + head + '<div class="muted" style="font-size:12px;padding:8px 0">O enunciado desta questão não está mais disponível. Busque o assunto em Questões para recuperá-la.</div></details>';
      var alts = s.alts.map(function (al) {
        var cls = al.l === s.k ? ' ok' : (al.l === a.l ? ' no' : '');
        return '<div class="qalt' + cls + '"><b>' + esc(al.l) + '</b>' + qhtml(al.t) + (/^https:/.test(al.f) ? '<img src="' + esc(al.f) + '" alt="" loading="lazy">' : '') + '</div>';
      }).join('');
      return '<details class="mdet"' + (i === 0 ? ' open' : '') + '>' + head + '<div class="qtx">' + qhtml(s.txt) + '</div>' + (s.intro ? '<div class="qtx"><b>' + qhtml(s.intro) + '</b></div>' : '') + alts +
        '<p class="muted" style="font-size:12px;margin:8px 0 6px">' + (s.k ? 'Em verde, a alternativa correta (gabarito oficial); em vermelho, a que você marcou.' : 'Esta questão não traz gabarito.') + '</p><div class="row">' + res + '</div></details>';
    }).join('') + '</div>';
  }
  function packHtml(r) {
    var u = units().filter(function (b) { return b.subj === r.subj && b.topic === r.topic; })[0], dl = r.since + REVMS, left = dl - Date.now(), key = wantMat(r.subj, r.topic);
    var errs = r.errIds.map(function (id) { return ANS().filter(function (a) { return a.id === id; })[0]; }).filter(Boolean);
    return '<div class="panel w mpk"><div class="row">' + stag(r.subj) + '<b style="font-family:Outfit;font-size:17px">' + esc(r.topic) + '</b>' +
      (u ? '<span class="tag imp-alta">Frágil · ' + pctOf(u.n, u.err) + '% (' + (u.n - u.err) + '/' + u.n + ')</span>' : '') +
      '<span class="spacer"></span><span class="tmr' + tmrCls(left) + '" data-exp="' + dl + '">⏳ ' + leftStr(left) + '</span></div>' +
      '<div class="bar" style="margin:10px 0 4px"><i data-pb="' + dl + '" style="width:' + Math.max(2, Math.min(100, left / REVMS * 100)) + '%;background:' + tmrBg(left) + '"></i></div>' +
      '<div class="muted" style="font-size:12px">Marque “Já estudei e revisei” até ' + dtStr(dl) + '. Passado o prazo de 48 h, este pacote sai da aba para dar lugar a outros.</div>' +
      matBlocks(key, r.subj, r.topic) + corrHtml(errs) +
      '<div class="row" style="margin-top:14px"><button class="btn" data-r="done" data-id="' + esc(r.id) + '">✓ Já estudei e revisei</button></div></div>';
  }
  function pageMat() {
    if (syncRev()) save();
    hydrateSnaps();
    var m = S.ui.mt || (S.ui.mt = { subj: 'MAT', topic: '' });
    if (!SUBJ[m.subj] || m.subj === 'SIM') m.subj = 'MAT';
    var so = QSUBS().map(function (s) { return '<option value="' + s.k + '"' + (m.subj === s.k ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('');
    var R = REV(), open = R.filter(function (r) { return r.status === 'open'; }).sort(function (a, b) { return a.since - b.since; }),
      done = R.filter(function (r) { return r.status === 'done'; }).sort(function (a, b) { return b.doneAt - a.doneAt; }),
      exp = R.filter(function (r) { return r.status === 'expired'; }).sort(function (a, b) { return b.expAt - a.expAt; }), weak = weakUnits();
    var man = '';
    if (MRES) man = '<div class="panel w mpk"><div class="row">' + stag(MRES.subj) + '<b style="font-family:Outfit;font-size:17px">' + esc(MRES.topic || sj(MRES.subj).short) + '</b><span class="muted">resultado da busca</span></div>' + matBlocks(wantMat(MRES.subj, MRES.topic), MRES.subj, MRES.topic) + '</div>';
    var hist = function (id, title, list, extra) {
      return list.length ? '<details class="panel w mdet" style="margin-top:12px"><summary>' + title + ' (' + list.length + ')</summary>' + list.map(function (r) {
        return '<div class="lrow" style="grid-template-columns:auto 1fr auto;margin-top:6px">' + stag(r.subj) + '<span>' + esc(r.topic) + '</span>' + extra(r) + '</div>';
      }).join('') + '</details>' : '';
    };
    var empty = weak.length || R.length ? 'Nenhum pacote ativo. Os pacotes revisados ou expirados ficam logo abaixo; novos erros geram novos pacotes.' :
      'Nenhuma unidade frágil ainda. Responda questões em Questões: quando um assunto ficar abaixo de 70% de acerto, o pacote de revisão aparece aqui sozinho.';
    return '<h1>Materiais</h1><div class="tiles" style="margin-top:0"><div class="tile t-pink"><div class="l">Unidades frágeis</div><div class="v">' + weak.length + '</div></div>' +
      '<div class="tile t-yellow"><div class="l">Para revisar (48 h)</div><div class="v">' + open.length + '</div></div><div class="tile t-mint"><div class="l">Já revisados</div><div class="v">' + done.length + '</div></div></div>' +
      '<div class="panel w"><div class="fgrid"><div style="grid-column:span 2"><label class="f">Disciplina</label><select class="inp" id="m-subj" data-c="lsubj">' + so + '</select></div>' +
      '<div style="grid-column:span 2"><label class="f">Assunto</label><input class="inp" id="m-topic" list="tl" value="' + esc(m.topic) + '" placeholder="Ex.: Geometria analítica"><datalist id="tl">' + topicOptions(m.subj) + '</datalist></div></div>' +
      '<div class="row" style="margin-top:10px"><button class="btn" data-r="msearch">Buscar materiais</button></div>' +
      '<p class="muted" style="font-size:12px;margin:8px 0 0">Quando uma unidade aparece em “Unidades frágeis” (abaixo de 70% de acerto), o pacote dela é montado sozinho com videoaulas, livros e artigos e a correção das questões que você errou. Cada pacote vale por 48 h: marque “Já estudei e revisei” nesse prazo ou ele sai da aba. Vídeos: YouTube · livros: Google Livros e Open Library · artigos: OpenAlex.</p></div>' + man +
      '<h2>Revisão das unidades frágeis</h2>' + (open.length ? open.map(packHtml).join('') : '<div class="empty">' + empty + '</div>') +
      hist('d', 'Revisados', done, function (r) { return '<span class="ok">✓ ' + dtStr(r.doneAt).split(' às ')[0] + '</span>'; }) +
      hist('e', 'Expirados (sem revisão em 48 h)', exp, function (r) { return '<button class="btn sm ghost" data-r="reopen" data-id="' + esc(r.id) + '">Reabrir +48 h</button>'; });
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-r]'); if (!b) return;
    var k = b.dataset.r, id = b.dataset.id, r = REV().filter(function (x) { return x.id === id; })[0];
    if (k === 'msearch') {
      S.ui.mt = { subj: $('#m-subj').value, topic: $('#m-topic').value.trim() }; MRES = { subj: S.ui.mt.subj, topic: S.ui.mt.topic };
      delete MDB[mkey(MRES.subj, MRES.topic)]; delete MTRY[mkey(MRES.subj, MRES.topic)];
    } else if (k === 'done') {
      syncRev(); if (!r || r.status !== 'open') { save(); render(); return; }
      r.status = 'done'; r.doneAt = Date.now();
    } else if (k === 'reopen') { if (!r || r.status !== 'expired') return; r.status = 'open'; r.since = Date.now(); delete r.expAt; }
    else if (k === 'retry') { delete MDB[b.dataset.k]; delete MTRY[b.dataset.k]; }
    else return;
    save(); render();
  });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) revTick(); });

  function LOOK(){return S.look}
  function applyLook() {
    var r = DS.apply(LOOK());
    S.theme = r.mode; S.skin = r.shell;
    return r;
  }
  function calm() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || (LOOK() && LOOK().motion === 'reduced') || document.documentElement.getAttribute('data-motion') === 'reduced'; }
  function setTop() { var b = $('#themebtn'); if (!b) return; var dk = document.documentElement.getAttribute('data-theme') === 'dark'; b.innerHTML = oi(dk ? 'air-sun' : 'air-moon') + (COMPACT ? '' : (dk ? ' Modo claro' : ' Modo noturno')); b.setAttribute('aria-label', dk ? 'Mudar para o modo claro' : 'Mudar para o modo escuro'); }
  // O modo iniciado pelo Android não cria um fullscreenElement.
  const immersiveDisplay = matchMedia('(display-mode: fullscreen)');
  function systemFullscreen(){
    return immersiveDisplay.matches && !document.fullscreenElement;
  }
  function syncScreenControls(){
    const button = $('#astra-screen'), focusButton = $('#focus-screen');
    const active = !!document.fullscreenElement;
    if(focusButton){
      focusButton.hidden = systemFullscreen();
      focusButton.textContent = active ? 'Sair da tela cheia' : 'Tela cheia';
    }
    if(!button)return;
    const system = systemFullscreen();
    button.disabled = system || (!active && !document.fullscreenEnabled);
    button.textContent = system ? 'Tela cheia ativa pelo sistema' : active ? 'Sair da tela cheia' :
      button.disabled ? 'Tela cheia indisponível neste navegador' : 'Entrar em tela cheia';
  }
  async function toggleAstraScreen(){
    if(document.fullscreenElement)await document.exitFullscreen();
    else await document.documentElement.requestFullscreen({navigationUI:'hide'});
  }
  document.addEventListener('keydown',event=>{
    if(event.key!=='F11'||event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
    // Keep the native browser shortcut when the OS owns fullscreen.
    if(systemFullscreen()||(!document.fullscreenEnabled&&!document.fullscreenElement))return;
    event.preventDefault();
    if(!event.repeat)toggleAstraScreen().catch(()=>toast('Tela cheia indisponível neste navegador.'));
  });
  immersiveDisplay.addEventListener?.('change',syncScreenControls);
  document.addEventListener('fullscreenchange',syncScreenControls);
  $('#settings').addEventListener('click',function(){
    openModal('<h3>Configurações</h3><div class="air-config"><label><input id="air-motion" type="checkbox" '+(S.look.motion==='reduced'?'checked':'')+'> Reduzir movimento</label><button type="button" class="btn ghost" id="astra-screen"></button><button class="btn ghost" id="my-account">'+(window.StudyProfiles.owner?'Minha conta':'Minha conta · Visitante')+'</button><button class="btn ghost" id="my-plans">Planos · Gratuito e Pro</button><button class="btn ghost" id="edit-start">Perfil e metas</button><button class="btn ghost" data-pf="open">Editar perfil</button><button class="btn ghost" data-a="export">Exportar dados</button><button class="btn ghost" data-a="import">Importar dados</button><button class="btn ghost" data-a="reset">Restaurar plano</button></div><div class="mact"><button class="btn" data-a="closeModal">Fechar</button></div>');
    syncScreenControls();
    $('#astra-screen').onclick=async function(){
      try{
        await toggleAstraScreen();
        closeModal();
      }catch(error){
        this.textContent='Tela cheia bloqueada · Tentar novamente';
      }
    };
    $('#my-plans').onclick=()=>{closeModal();StudyPlans.open(()=>S,today(),P.addDays);};
    $('#my-account').onclick=()=>{closeModal();window.EstudosCloud.account();};
    $('#edit-start').onclick=()=>{closeModal();startPreferences(false);};
    $('#air-motion').onchange=function(){S.look.motion=this.checked?'reduced':'auto';applyLook();save()};
  });
  $('#themebtn').addEventListener('click', function () {
    var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', nx = cur === 'dark' ? 'light' : 'dark';
    themeFx(function () { S.appearanceSet=true; S.look.mode = nx; applyLook(); save(); updateTop(); });
  });

  /* =====================================================================
     FLASHCARDS (repetição espaçada no estilo do Anki) + MAPA DE CALOR
     ===================================================================== */
  var FC_LEARN = [1, 10], FC_RELEARN = [10], FC_AHEAD = 20;
  var FCS = { show: false, id: null }, FCUNDO = null, HRESET = false, SAVEERR = false, FCL = {}, FCURL = {}, FCDB = null;
  var CDN = 'https://cdn.jsdelivr.net/npm/';

  function FC() {
    var f = S.fc || (S.fc = {});
    f.cards = f.cards || []; f.cfg = f.cfg || {}; f.rev = f.rev || {};
    if (!(f.cfg.nw >= 0)) f.cfg.nw = 20;
    if (!(f.cfg.rv >= 0)) f.cfg.rv = 200;
    return f;
  }
  function fcUI() { return S.ui.fc || (S.ui.fc = { view: 'list', deck: '', q: '', lim: 50 }); }
  function dayStartMs(ms) { var d = new Date(ms); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }
  function dayPlus(ms, n) { var d = new Date(ms); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n).getTime(); }
  function fcDayRec(t) { var f = FC(); return f.rev[t] || (f.rev[t] = { n: 0, ok: 0, nw: 0, rv: 0 }); }
  function inDeck(c, deck) { return !deck || c.deck === deck || c.deck.indexOf(deck + '::') === 0; }
  function fcDecks() {
    var seen = Object.create(null);
    [...FC().cards,...(FC().decks||[]).map(deck=>({deck}))].forEach(function (c) { var p = c.deck.split('::'); for (var i = 1; i <= p.length; i++) seen[p.slice(0, i).join('::')] = 1; });
    return Object.keys(seen).sort(function (a, b) { return a.toLowerCase() < b.toLowerCase() ? -1 : 1; });
  }

  /* ---------- agendamento (SM-2 simplificado, como o Anki) ---------- */
  function fcSched(c, r, now) {
    var n = Object.assign({}, c), st = c.st || 0, step = c.step || 0, steps;
    n.reps = (c.reps || 0) + 1;
    if (st === 2) {
      var ef = c.ef || 2.5, ivl = c.ivl || 1;
      if (r === 1) {
        n.lapses = (c.lapses || 0) + 1; n.ef = Math.max(1.3, ef - 0.2); n.ivl = 1; n.st = 3; n.step = 0; n.due = now + FC_RELEARN[0] * 60000;
      } else {
        if (r === 2) { n.ef = Math.max(1.3, ef - 0.15); n.ivl = Math.max(ivl + 1, Math.round(ivl * 1.2)); }
        else if (r === 3) { n.ef = ef; n.ivl = Math.max(ivl + 1, Math.round(ivl * ef)); }
        else { n.ef = ef + 0.15; n.ivl = Math.max(ivl + 1, Math.round(ivl * n.ef * 1.3)); }
        n.ivl = Math.min(n.ivl, 36500); n.st = 2; n.step = 0; n.due = dayPlus(now, n.ivl);
      }
      return n;
    }
    steps = st === 3 ? FC_RELEARN : FC_LEARN;
    if (st === 0) { n.ef = c.ef || 2.5; n.ivl = 0; step = 0; }
    function grad(i) { n.st = 2; n.ivl = i; n.step = 0; n.due = dayPlus(now, i); }
    function stay(s, mins) { n.st = st === 3 ? 3 : 1; n.step = s; n.due = now + mins * 60000; }
    if (r === 1) stay(0, steps[0]);
    else if (r === 2) stay(step, (step === 0 && steps.length > 1) ? Math.round((steps[0] + steps[1]) / 2) : steps[step]);
    else if (r === 3) { if (step + 1 < steps.length) stay(step + 1, steps[step + 1]); else grad(st === 3 ? Math.max(1, c.ivl || 1) : 1); }
    else grad(st === 3 ? Math.max(1, c.ivl || 1) + 1 : 4);
    return n;
  }
  function fcLabel(c, r, now) {
    var n = fcSched(c, r, now);
    if (n.st === 2) {
      var d = n.ivl;
      if (d < 30) return d + ' d';
      if (d < 365) return (d / 30).toFixed(1).replace('.0', '').replace('.', ',') + ' mês';
      return (d / 365).toFixed(1).replace('.0', '').replace('.', ',') + ' ano';
    }
    return Math.max(1, Math.round((n.due - now) / 60000)) + ' min';
  }

  /* ---------- filas ---------- */
  function fcQueues(deck, now) {
    var f = FC(), r = f.rev[today()] || {}, eod = dayPlus(now, 1), L = [], R = [], N = [];
    f.cards.forEach(function (c) {
      if (!inDeck(c, deck)) return;
      if (c.st === 0) N.push(c);
      else if (c.st === 2) { if (c.due < eod) R.push(c); }
      else if (c.due <= now + FC_AHEAD * 60000) L.push(c);
    });
    var byDue = function (a, b) { return (a.due - b.due) || (a.o - b.o); };
    L.sort(byDue); R.sort(byDue); N.sort(function (a, b) { return a.o - b.o; });
    return { L: L, R: R.slice(0, Math.max(0, f.cfg.rv - (r.rv || 0))), N: N.slice(0, Math.max(0, f.cfg.nw - (r.nw || 0))), totN: N.length };
  }
  function fcNext(deck, now) {
    var q = fcQueues(deck, now), dueL = q.L.filter(function (c) { return c.due <= now; });
    return dueL[0] || q.R[0] || q.N[0] || q.L[0] || null;
  }
  function fcCur(deck, now) {
    if(!FCS.id && fcUI().current)FCS.id=fcUI().current;
    var c = FCS.id && FC().cards.filter(function (x) { return x.id === FCS.id; })[0];
    if (c && inDeck(c, deck)) {
      var q = fcQueues(deck, now);
      if (q.L.indexOf(c) >= 0 || q.R.indexOf(c) >= 0 || q.N.indexOf(c) >= 0) return c;
    }
    c = fcNext(deck, now); FCS.id = c ? c.id : null; FCS.show = false; return c;
  }
  function fcAnswer(r) {
    var u = fcUI(), now = Date.now(), c = fcCur(u.deck, now); if (!c || !FCS.show) return;
    if(!Number.isInteger(r)||r<1||r>4)return;
    var t = today(), rec = fcDayRec(t);
    FCUNDO = { id: c.id, snap: Object.assign({}, c), rec: Object.assign({}, rec), t: t };
    var wasNew = c.st === 0, wasRev = c.st === 2;
    Object.assign(c, fcSched(c, r, now));
    rec.n++; if (r > 1) rec.ok++; if (wasNew) rec.nw++; if (wasRev) rec.rv++;
    const previous=u.current;
    u.answered=(u.answered||0)+1;
    u.current=fcNext(u.deck,now)?.id||null;
    save();
    if(SAVEERR){
      Object.assign(c,FCUNDO.snap);FC().rev[t]=FCUNDO.rec;
      u.answered--;u.current=previous;FCUNDO=null;return;
    }
    FCS.show=false;FCS.id=u.current;render();
  }
  function fcUndo() {
    if (!FCUNDO) return;
    var c = FC().cards.filter(function (x) { return x.id === FCUNDO.id; })[0];
    if(!c)return;
    Object.assign(c, FCUNDO.snap);
    FC().rev[FCUNDO.t] = FCUNDO.rec;
    fcUI().answered=Math.max(0,(fcUI().answered||0)-1);fcUI().current=FCUNDO.id;
    FCS.id = FCUNDO.id; FCS.show = false; FCUNDO = null; save(); render();
  }

  /* ---------- conteúdo dos cards ---------- */
  function fcClean(html) {
    html = String(html || '').replace(/\[sound:([^\]]+)\]/g, function (m, n) { return '<button class="fcsnd" data-f="snd" data-fcm="' + esc(n) + '">▶ áudio</button>'; });
    var body = new DOMParser().parseFromString('<body>' + html, 'text/html').body;
    [].forEach.call(body.querySelectorAll('script,style,iframe,object,embed,link,meta,base,form,frame,frameset,applet,noscript,template'), function (e) { e.remove(); });
    [].forEach.call(body.querySelectorAll('*'), function (e) {
      [].slice.call(e.attributes).forEach(function (a) {
        var n = a.name.toLowerCase(), v = a.value;
        if (n.indexOf('on') === 0 || (n === 'style' && /expression|url\s*\(|javascript:/i.test(v))) { e.removeAttribute(a.name); return; }
        if (/^(href|src|srcset|xlink:href|action|formaction)$/.test(n) && /^\s*(javascript|vbscript|data:text\/html)/i.test(v)) e.removeAttribute(a.name);
      });
      if (e.tagName === 'IMG') {
        var s = e.getAttribute('src') || '';
        if (s && !/^(https?:|data:image\/|blob:)/i.test(s)) { e.setAttribute('data-fcm', s); e.removeAttribute('src'); }
      }
      if (e.tagName === 'A') { e.setAttribute('target', '_blank'); e.setAttribute('rel', 'noopener'); }
    });
    return body.innerHTML;
  }
  function fcBody(c, x) { return c.h ? fcClean(x) : esc(x).replace(/\r?\n/g, '<br>'); }
  var CLZ = /\{\{c(\d+)::([\s\S]*?)(?:::([\s\S]*?))?\}\}/g;
  function fcCloze(c, back) {
    var s = c.h ? String(c.f || '') : esc(c.f).replace(/\r?\n/g, '<br>'), ord = (c.ord || 0) + 1;
    s = s.replace(CLZ, function (m, n, txt, hint) {
      if (+n !== ord) return txt;
      return back ? '<span class="clz">' + txt + '</span>' : '<span class="clz">[' + (hint || '...') + ']</span>';
    });
    return c.h ? fcClean(s) : s;
  }
  function fcFace(c, back) {
    if (c.cz) return fcCloze(c, back) + (back && c.b ? '<hr class="fcsep">' + fcBody(c, c.b) : '');
    return fcBody(c, c.f) + (back ? '<hr class="fcsep">' + fcBody(c, c.b) : '');
  }
  function fcPlain(x) { return String(x || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(); }

  /* ---------- mídia (imagens/áudio dos .apkg) em IndexedDB ---------- */
  function fcIdb() {
    return FCDB || (FCDB = new Promise(function (res, rej) {
      var r = indexedDB.open(window.StudyProfiles.key('estudos_fc_media'), 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('m'); };
      r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); };
    }));
  }
  function fcPut(name, blob) {
    return fcIdb().then(function (db) { return new Promise(function (res, rej) { var t = db.transaction('m', 'readwrite'); t.objectStore('m').put(blob, name); t.oncomplete = res; t.onerror = function () { rej(t.error); }; }); });
  }
  function fcGet(name) {
    return fcIdb().then(function (db) { return new Promise(function (res, rej) { var q = db.transaction('m').objectStore('m').get(name); q.onsuccess = function () { res(q.result || null); }; q.onerror = function () { rej(q.error); }; }); });
  }
  function fcMedia(n) {
    if (FCURL[n]) return Promise.resolve(FCURL[n]);
    return fcGet(n).then(function (b) { if (b) return b; var d; try { d = decodeURIComponent(n); } catch (e) {} return d && d !== n ? fcGet(d) : null; })
      .then(function (b) { return b ? (FCURL[n] = URL.createObjectURL(b)) : null; }).catch(function () { return null; });
  }

  /* ---------- páginas ---------- */
  function pageCards() {
    var u = fcUI(); FC();
    return u.view === 'study' ? fcStudy(u) : (u.view === 'browse' ? fcBrowse(u) : fcList(u));
  }
  function fcStats() {
    var f = FC(), tot = 0, ok = 0, days = 0;
    Object.keys(f.rev).forEach(function (d) { tot += f.rev[d].n || 0; ok += f.rev[d].ok || 0; if (f.rev[d].n) days++; });
    var t = f.rev[today()] || { n: 0, ok: 0 };
    return { tot: tot, ok: ok, days: days, tn: t.n || 0, tok: t.ok || 0 };
  }
  function fcCounts(q) {
    return ['N','L','R'].map((k,i)=>{
      const count=q[k].length??q[k],label=['Novos','Aprendendo','Revisar'][i];
      return '<span class="n'+(i+1)+(count?'':' z')+'" aria-label="'+label+': '+count+'" title="'+label+'">'+count+'</span>';
    }).join('');
  }

  function fcList(u) {
    var f = FC(), st = fcStats(), now = Date.now(), sk;
    var all = fcQueues('', now), decks = fcDecks();
    // Count once per card and ancestor, even for large imported collections.
    const buckets=new Map(decks.map(d=>[d,{n:0,N:0,R:0,L:0,children:0}]));
    const daily=f.rev[today()]||{}, end=dayPlus(now,1);
    const capN=Math.max(0,f.cfg.nw-(daily.nw||0)),capR=Math.max(0,f.cfg.rv-(daily.rv||0));
    for(const card of f.cards){
      let path=card.deck;
      while(path){
        const bucket=buckets.get(path);
        bucket.n++;
        if(card.st===0)bucket.N=Math.min(capN,bucket.N+1);
        else if(card.st===2){if(card.due<end)bucket.R=Math.min(capR,bucket.R+1);}
        else if(card.due<=now+FC_AHEAD*60000)bucket.L++;
        const split=path.lastIndexOf('::');
        if(split<0)break;
        path=path.slice(0,split);
      }
    }
    for(const d of decks){
      let path=d;
      while(path.includes('::')){
        path=path.slice(0,path.lastIndexOf('::'));
        buckets.get(path).children++;
      }
    }
    sk=EstudosAdaptive.streak(Object.keys(f.rev).filter(day=>f.rev[day].n>0),S.plus?.daysOff,today(),P.addDays);
    var tiles = '<div class="tiles" style="margin-top:0"><div class="tile t-pink"><div class="l">Respondidos hoje</div><div class="v">' + st.tn + '</div><span class="s">' + (st.tn ? Math.round(st.tok / st.tn * 100) + '% de acerto' : 'nenhum ainda') + '</span></div>' +
      '<div class="tile t-blue"><div class="l">Total respondidos</div><div class="v">' + st.tot + '</div><span class="s">' + (st.tot ? Math.round(st.ok / st.tot * 100) + '% de acerto' : '—') + '</span></div>' +
      '<div class="tile t-yellow"><div class="l">Cards no total</div><div class="v">' + f.cards.length + '</div><span class="s">' + decks.length + ' baralho' + (decks.length === 1 ? '' : 's') + '</span></div>' +
      '<div class="tile t-mint"><div class="l">Sequência de cards</div><div class="v">' + sk.cur + ' ' + (sk.cur === 1 ? 'dia' : 'dias') + '</div><span class="s">recorde ' + sk.best + '</span></div></div>';
    var bar = '<div class="fcbar"><button class="btn ghost" data-f="deck">+ Baralho</button><button class="btn ghost" data-f="browse" data-d="">Buscar cards</button><button class="btn" data-f="new">+ Novo card</button><button class="btn ghost" data-f="imp">Importar .apkg</button>' +
      (f.cards.length ? '<button class="btn ghost" data-f="exp" data-d="">Exportar p/ Anki</button>' : '') + '</div>' +
      '<div class="fccfg"><label>Novos por dia<input type="number" min="0" max="999" data-f-cfg="nw" value="' + f.cfg.nw + '"></label><label>Revisões por dia<input type="number" min="0" max="9999" data-f-cfg="rv" value="' + f.cfg.rv + '"></label></div>';
    if (!decks.length) {
      return '<h1>Flashcards</h1>' + tiles + bar + '<div class="panel w"><b>Nenhum card ainda.</b><p class="muted" style="margin:6px 0 0">Crie cards com <b>+ Novo card</b> ou importe um baralho do Anki (arquivo <b>.apkg</b>). Os cards entram como novos e seguem a repetição espaçada: Errei, Difícil, Bom e Fácil.</p></div>';
    }
    var op = u.op || (u.op = {}), hasKid = Object.create(null); decks.forEach(function (d) { var p = d.split('::'); if (p.length > 1) hasKid[p.slice(0, -1).join('::')] = 1; });
    bar+='<input type="search" class="inp" placeholder="Buscar disciplina ou assunto" aria-label="Buscar baralhos" id="fc-find" value="'+esc(u.find||'')+'">';
    var expanded = new Set(decks.filter(function (d) { var p = d.split('::'); for (var i = 1; i < p.length; i++) if (!op[p.slice(0, i).join('::')]) return false; return true; }));
    var rows = decks.map(function (d) {
      const collapsed=!expanded.has(d),hide=u.find?!d.toLocaleLowerCase('pt-BR').includes(u.find):collapsed;
      const q=buckets.get(d),p=d.split('::'),n=q.n,tot=q.N+q.L+q.R;
      return '<div class="fcdeck" data-deck-path="'+esc(d)+'" data-collapsed="'+collapsed+'" '+(hide?'hidden':'')+' style="margin-left:' + Math.min(3,p.length - 1) * 12 + 'px"><div class="fcdr">' + (hasKid[d] ? '<button class="fct' + (op[d] ? ' on' : '') + '" data-f="tog" data-d="' + esc(d) + '" aria-expanded="' + !!op[d] + '" aria-label="' + (op[d] ? 'Recolher' : 'Mostrar') + ' subbaralhos"></button>' : '<span class="fct0"></span>') + '<div class="fcdn"><b>' + esc(p[p.length - 1]) + '</b><small>' + n + ' card' + (n === 1 ? '' : 's') + (hasKid[d] && !op[d] ? ' · ' + q.children + ' subbaralhos' : '') + '</small></div></div><div class="fcn">' + fcCounts(q) + '</div>' +
        '<div class="fcbtns"><button class="btn sm' + (tot ? '' : ' ghost') + '" data-f="study" data-d="' + esc(d) + '">' + (tot ? 'Estudar' : 'Em dia ✓') + '</button><button class="ib" data-f="new" data-d="'+esc(d)+'" aria-label="Novo card" title="Novo card">+</button><button class="ib" data-f="deck" data-d="'+esc(d)+'" title="Editar ou mover baralho" aria-label="Editar ou mover baralho">'+ico('edit')+'</button><button class="ib" title="Ver cards" data-f="browse" data-d="' + esc(d) + '">' + ico('list') + '</button></div></div>';
    }).join('');
    return '<h1>Flashcards</h1>' + tiles + bar +
      (Object.keys(hasKid).length ? '<div class="fcctl"><button class="btn sm ghost" data-f="expall">Expandir tudo</button><button class="btn sm ghost" data-f="colall">Recolher tudo</button></div>' : '') +
      '<div class="fchead"><span>Baralhos</span><span class="fcn"><span>Novos</span><span>Aprendendo</span><span>Revisar</span></span></div>' +
      (decks.length > 1 ? '<div class="fcdeck"><div class="fcdn"><b>Todos os baralhos</b></div><div class="fcn">' + fcCounts(all) + '</div><div class="fcbtns"><button class="btn sm' + (all.N.length + all.L.length + all.R.length ? '' : ' ghost') + '" data-f="study" data-d="">Estudar</button></div></div>' : '') + rows;
  }

  function fcStudy(u) {
    const now=Date.now(), q=fcQueues(u.deck,now), c=fcCur(u.deck,now);
    const name=u.deck?u.deck.split('::').join(' › '):'Todos os baralhos';
    const controls='<button class="btn sm ghost" data-f="home" aria-label="Voltar aos baralhos" title="Voltar aos baralhos (Esc)">← <span>Baralhos</span></button>';
    const undo='<button class="btn sm ghost" data-f="undo" title="Desfazer (Z)" '+(FCUNDO?'':'disabled')+'>↶ Desfazer</button>';
    const remaining=q.N.length+q.L.length+q.R.length;
    const done=u.answered||0;
    const top='<header>'+controls+'<b title="'+esc(name)+'">'+esc(name)+'</b><div class="fcn">'+fcCounts(q)+'</div></header>'+
      '<progress aria-label="Respostas na sessão" value="'+done+'" max="'+Math.max(1,remaining+done)+'"></progress>';
    if(!c)return '<section class="fc-flight">'+top+'<div class="fcface"><div class="fc-copy"><b>Fila concluída</b><p class="muted">Você respondeu '+done+' nesta sessão. Não há mais cards disponíveis com os limites atuais.</p></div></div><footer><button class="btn fcshow" data-f="home">Voltar aos baralhos</button>'+undo+'</footer></section>';
    const face='<div class="fcface'+(FCS.show?' fc-revealed':'')+'" tabindex="0" aria-label="'+(FCS.show?'Resposta':'Pergunta')+'"><div class="fc-copy">'+fcFace(c,FCS.show)+'</div></div>';
    const rating='<div class="fcrate">'+['Errei','Difícil','Bom','Fácil'].map((label,i)=>
      '<button class="r'+(i+1)+'" data-f="ans" data-r="'+(i+1)+'" aria-keyshortcuts="'+(i+1)+'">'+label+'<small>'+fcLabel(c,i+1,now)+'</small></button>').join('')+'</div>';
    const primary=FCS.show?rating:'<button class="btn fcshow" data-f="show" aria-keyshortcuts="Space">Mostrar resposta</button>';
    return '<section class="fc-flight">'+top+face+'<footer>'+primary+'<div class="fc-tools">'+undo+
      '<span>Espaço · revelar &nbsp; 1–4 · avaliar &nbsp; Esc · sair</span><button class="btn sm ghost" data-f="edit" data-id="'+esc(c.id)+'" title="Editar (E)">Editar</button></div></footer></section>';
  }

  // Compare the actual area of the contained pictures, not their button boxes.
  let fcMediaObserver;
  function fcFitImages(media){
    if(!media.isConnected)return;
    const images=media.querySelectorAll('img'), count=images.length;
    if(count<2)return;
    const w=media.clientWidth,h=media.clientHeight;
    const gaps=(count-1)*parseFloat(getComputedStyle(media).gap);
    const area=(width,height)=>{
      let total=0;
      for(const img of images){
        const ratio=img.naturalHeight?img.naturalWidth/img.naturalHeight:1;
        const size=Math.max(0,Math.min(width/ratio,height));
        total+=size*size*ratio;
      }
      return total;
    };
    media.classList.toggle('fc-horizontal',area((w-gaps)/count,h)>area(w,(h-gaps)/count));
  }

  function fcArrange(){
    const face=document.querySelector('#page .fc-flight .fcface');
    if(!face)return;
    const copy=face.querySelector('.fc-copy'), images=Array.from(copy.querySelectorAll('img'));
    const text=document.createElement('div');
    text.className='fc-text';
    if(face.hasAttribute('tabindex')){
      text.tabIndex=0;
      text.setAttribute('role','region');
      text.setAttribute('aria-label',face.getAttribute('aria-label'));
      face.removeAttribute('tabindex');
    }
    copy.before(text);text.append(copy);
    if(!images.length)return;
    const media=document.createElement('div');
    media.className='fc-media';
    for(const img of images){
      const button=document.createElement('button');
      button.type='button';button.dataset.f='zoom';
      button.setAttribute('aria-label','Ampliar imagem'+(img.alt?' · '+img.alt:''));
      img.removeAttribute('style');img.removeAttribute('width');img.removeAttribute('height');
      button.append(img);media.append(button);
    }
    if(copy.textContent.trim()||copy.querySelector('audio,video,button'))face.classList.add('fc-split');
    else text.remove();
    face.append(media);
    if(images.length>1){
      fcMediaObserver??=new ResizeObserver(entries=>{
        for(const entry of entries)fcFitImages(entry.target);
      });
      fcMediaObserver.observe(media);
      // Imported images can receive their IndexedDB URL after the first layout.
      for(const img of images)img.addEventListener('load',()=>fcFitImages(media),{once:true});
    }
  }

  function fcZoom(img){
    if(!img?.src)return;
    const dialog=document.createElement('dialog');
    dialog.className='fc-zoom';dialog.setAttribute('aria-label','Imagem ampliada');
    const photo=new Image();photo.src=img.src;photo.alt=img.alt;
    const close=document.createElement('button');close.className='btn';close.textContent='Fechar ×';
    dialog.append(photo,close);document.body.append(dialog);
    dialog.onclick=()=>dialog.close();dialog.onclose=()=>dialog.remove();dialog.showModal();
  }

  function fcInsights(){
    const st=fcStats(), rev=FC().rev;
    const streak=EstudosAdaptive.streak(Object.keys(rev).filter(day=>rev[day].n>0),S.plus?.daysOff,today(),P.addDays);
    const stat=(v,label)=>'<div><strong>'+v+'</strong><small>'+label+'</small></div>';
    return '<section class="panel w fc-insights"><h3>Flashcards</h3><div>'+
      stat(st.tn,'Respostas hoje')+stat(st.tot,'Revisões totais')+stat(st.tot?Math.round(100*st.ok/st.tot)+'%':'—','Acertos')+
      stat(streak.cur,streak.cur===1?'Dia seguido':'Dias seguidos')+'</div></section>';
  }

  function fcOptions(){
    const choices=new Set(fcDecks());
    for(const t of S.topics)if(t.title&&t.subj)choices.add(subjName(t.subj)+'::'+t.title);
    return Array.from(choices).sort((a,b)=>a.localeCompare(b,'pt-BR'));
  }

  function fcDeckForm(from='',cardId=''){
    const card=cardId&&FC().cards.find(c=>c.id===cardId);
    const title=card?'Mover card':from?'Editar ou mover baralho':'Novo baralho';
    openModal('<h3>'+title+'</h3><label class="f" for="deck-path">Disciplina e assunto</label>'+
      '<input class="inp" id="deck-path" list="deck-suggestions" placeholder="Biologia::Digestão" value="'+esc(card?card.deck:from)+'">'+
      '<datalist id="deck-suggestions">'+fcOptions().map(d=>'<option value="'+esc(d)+'">').join('')+'</datalist>'+
      '<p class="muted">Escolha um assunto do cronograma ou use Disciplina::Assunto.'+(from?' Os sub-baralhos acompanham a mudança.':'')+'</p>'+
      '<div class="err" role="alert" id="deck-msg"></div><div class="mact"><button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn" id="deck-apply">Salvar</button></div>');
    const field=$('#deck-path');field.focus();
    $('#deck-apply').onclick=()=>{
      const dest=field.value.trim().replace(/\s*::\s*/g,'::'), f=FC(), msg=$('#deck-msg');
      const names=fcDecks(), within=d=>d===from||d.startsWith(from+'::');
      if(dest.split('::').some(n=>!n||['__proto__','constructor','prototype'].includes(n))){msg.textContent='Confira o nome do baralho e do assunto.';return;}
      if(!card&&dest!==from&&(names.includes(dest)||(from&&within(dest)))){msg.textContent='Escolha outro destino fora do próprio baralho e sem nome repetido.';return;}
      const move=d=>from&&within(d)?dest+d.slice(from.length):d;
      const previous=f.decks||[], moved=[];
      if(card){moved.push([card,card.deck]);card.deck=dest;}
      else{
        f.decks=Array.from(new Set([...previous.map(move),dest]));
        for(const c of f.cards)if(from&&within(c.deck)){moved.push([c,c.deck]);c.deck=move(c.deck);}
      }
      save();
      if(SAVEERR){f.decks=previous;for(const [c,d] of moved)c.deck=d;return;}
      if(!card){
        const u=fcUI();u.find='';u.op=u.op||{};
        const parts=dest.split('::');
        for(let i=1;i<parts.length;i++)u.op[parts.slice(0,i).join('::')]=1;
      }
      closeModal();render();
    };
  }

  function fcBrowse(u) {
    var f = FC(), qs = (u.q || '').toLowerCase(), t0 = dayStartMs(Date.now());
    var list = f.cards.filter(function (c) { return inDeck(c, u.deck) && (!qs || fcPlain(c.f + ' ' + c.b+' '+c.deck+' '+(c.tags||'')).toLowerCase().indexOf(qs) >= 0); }).sort(function (a, b) { return a.o - b.o; });
    var rows = list.slice(0, u.lim).map(function (c) {
      var s = c.st === 0 ? 'Novo' : (c.st === 2 ? (c.due <= t0 + 86399999 ? 'Vence hoje' : 'Revisão em ' + Math.round((c.due - t0) / 864e5) + ' d') : 'Aprendendo');
      return '<div class="fcrow"><span class="tx">' + esc(fcPlain(c.f) || '(vazio)') + '</span><span class="st">' + s + '</span><button class="ib" title="Mover card" aria-label="Mover card" data-f="move" data-id="' + esc(c.id) + '">↗</button><button class="ib" title="Editar" data-f="edit" data-id="' + c.id + '">' + ico('edit') + '</button><button class="ib" title="Excluir" data-f="del" data-id="' + c.id + '">' + ico('trash') + '</button></div>';
    }).join('') || '<div class="empty">Nenhum card encontrado.</div>';
    return '<div class="row" style="justify-content:space-between;margin-bottom:10px"><button class="btn sm ghost" data-f="home">← Baralhos</button><b class="disp">' + esc(u.deck ? u.deck.split('::').join(' › ') : 'Todos') + '</b><span class="muted">' + list.length + ' cards</span></div>' +
      '<div class="fcbar"><input class="inp" id="fc-q" placeholder="Buscar nos cards…" value="' + esc(u.q || '') + '" style="flex:1;min-width:160px"><button class="btn sm" data-f="new" data-d="' + esc(u.deck) + '">+ Card</button><button class="btn sm ghost" data-f="exp" data-d="' + esc(u.deck) + '">Exportar</button>' + (u.deck ? '<button class="btn sm danger" data-f="delDeck" data-d="' + esc(u.deck) + '">Excluir baralho</button>' : '') + '</div>' +
      rows + (list.length > u.lim ? '<div class="row" style="justify-content:center;margin-top:8px"><button class="btn sm ghost" data-f="more">Mostrar mais</button></div>' : '');
  }

  /* ---------- formulário e ações ---------- */
  function fcForm(id, deck) {
    var c = id ? FC().cards.filter(function (x) { return x.id === id; })[0] : null;
    var dl = fcOptions().concat(P.SUBJECTS.filter(function (s) { return s.k !== 'SIM'; }).map(function (s) { return s.name; })).filter(function (x, i, a) { return a.indexOf(x) === i; });
    openModal('<h3>' + (c ? 'Editar card' : 'Novo card') + '</h3><div class="mgrid">' +
      '<div class="full"><label class="f">Baralho</label><input class="inp" id="fc-d" list="fc-dl" value="' + esc(c ? c.deck : (deck || (fcUI().deck) || '')) + '" placeholder="Ex.: Português"><datalist id="fc-dl">' + dl.map(function (x) { return '<option value="' + esc(x) + '">'; }).join('') + '</datalist></div>' +
      '<div class="full"><label class="f">Frente</label><textarea class="inp" id="fc-f" rows="3">' + esc(c ? c.f : '') + '</textarea></div>' +
      '<div class="full"><label class="f">Verso</label><textarea class="inp" id="fc-b" rows="3">' + esc(c ? c.b : '') + '</textarea></div>' +
      '<div class="full"><label class="f">Tags (opcional)</label><input class="inp" id="fc-t" value="' + esc(c ? c.tags || '' : '') + '"></div></div>' +
      '<p class="muted" style="font-size:12px;margin:8px 0 0">Para lacunas (cloze), escreva na frente: <b>{{c1::resposta}}</b>' + (c && c.h ? '<br>Este card veio de um .apkg: o texto aceita HTML.' : '') + '</p><div class="err" id="f-err"></div>' +
      '<div class="mact"><button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn" data-f="save" data-id="' + (c ? c.id : '') + '">' + (c ? 'Salvar' : 'Adicionar') + '</button></div>');
    setTimeout(function () { var i = $('#fc-f'); if (i) i.focus(); }, 30);
  }
  function fcNewCard(deck, fr, bk, tags, extra, seeded) {
    var f = FC(), o = f.seq = (f.seq || 0) + 1;
    return Object.assign({ id: 'f' + o + (seeded === true ? '' : '-' + crypto.randomUUID()), o: o, deck: deck, f: fr, b: bk, tags: tags || '', st: 0, step: 0, ivl: 0, ef: 2.5, due: 0, reps: 0, lapses: 0 }, extra || {});
  }
  function fcSave(id) {
    var d = $('#fc-d').value.trim().replace(/\s*::\s*/g, '::') || 'Geral', fr = $('#fc-f').value.trim(), bk = $('#fc-b').value.trim(), tg = $('#fc-t').value.trim(), err = $('#f-err');
    var cz = /\{\{c\d+::/.test(fr);
    if (!fr) { err.textContent = 'Escreva a frente do card.'; return; }
    if (!cz && !bk) { err.textContent = 'Escreva o verso (ou use {{c1::lacuna}} na frente).'; return; }
    var f = FC();
    if (id) {
      var c = f.cards.filter(function (x) { return x.id === id; })[0];
      if (c) { c.deck = d; c.f = fr; c.b = bk; c.tags = tg; c.cz = cz; if (cz && c.ord == null) c.ord = 0; }
    } else if (cz) {
      var ns = {}; fr.replace(CLZ, function (m, n) { ns[n] = 1; return m; });
      Object.keys(ns).sort(function (a, b) { return a - b; }).forEach(function (n) { f.cards.push(fcNewCard(d, fr, bk, tg, { cz: true, ord: +n - 1 })); });
    } else f.cards.push(fcNewCard(d, fr, bk, tg));
    FCUNDO=null;closeModal(); save(); render();
  }
  function fcExport(deck) {
    var f = FC(), seen = {}, out = ['#separator:tab', '#html:true', '#notetype column:3', '#deck column:4', '#tags column:5'];
    var cell = function (x) { x = String(x == null ? '' : x).replace(/\t/g, ' ').replace(/\r?\n/g, '<br>'); return /"/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; };
    f.cards.filter(function (c) { return inDeck(c, deck); }).sort(function (a, b) { return a.o - b.o; }).forEach(function (c) {
      var k = c.cz ? 'z' + c.deck + '|' + c.f : c.id; if (seen[k]) return; seen[k] = 1;
      var fr = c.h ? c.f : esc(c.f), bk = c.h ? c.b : esc(c.b);
      out.push([cell(fr), cell(bk), c.cz ? 'Cloze' : 'Basic', cell(c.deck), cell((c.tags || '').trim())].join('\t'));
    });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([out.join('\n')], { type: 'text/plain;charset=utf-8' }));
    a.download = 'flashcards-' + (deck ? deck.replace(/[^\w-]+/g, '_') : 'todos') + '-' + today() + '.txt'; document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- importação de .apkg ---------- */
  function fcLoad(url) {
    return FCL[url] || (FCL[url] = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = url; s.onload = res;
      s.onerror = function () { delete FCL[url]; rej(new Error('Não consegui carregar o importador (precisa de internet na primeira vez).')); };
      document.head.appendChild(s);
    }));
  }
  function fcLibs(zst) {
    var p = [fcLoad('assets/jszip.min.js'), fcLoad(CDN + 'sql.js@1.10.3/dist/sql-wasm.js')];
    if (zst) p.push(fcLoad(CDN + 'fzstd@0.1.1/umd/index.js'));
    return Promise.all(p).then(function () {
      return window.initSqlJs({ locateFile: function (n) { return CDN + 'sql.js@1.10.3/dist/' + n; } });
    });
  }
  function fcVar(b, p) { var r = 0, s = 0, x; do { x = b[p.i++]; r += (x & 127) * Math.pow(2, s); s += 7; } while (x & 128 && p.i <= b.length); return r; }
  function fcSkip(b, p, w) { if (w === 0) fcVar(b, p); else if (w === 1) p.i += 8; else if (w === 5) p.i += 4; else if (w === 2) { var l = fcVar(b, p); p.i += l; } else return false; return true; }
  function fcMediaNames(b) {          /* MediaEntries { repeated MediaEntry entries = 1 } ; MediaEntry { string name = 1; ... } */
    var p = { i: 0 }, out = [], dec = new TextDecoder();
    while (p.i < b.length) {
      var tag = fcVar(b, p), fn = Math.floor(tag / 8), wt = tag % 8;
      if (fn === 1 && wt === 2) {
        var len = fcVar(b, p), end = p.i + len, q = { i: p.i }, name = '';
        while (q.i < end) {
          var t2 = fcVar(b, q), f2 = Math.floor(t2 / 8), w2 = t2 % 8;
          if (f2 === 1 && w2 === 2) { var l2 = fcVar(b, q); name = dec.decode(b.subarray(q.i, q.i + l2)); q.i += l2; }
          else if (!fcSkip(b, q, w2)) break;
        }
        out.push(name); p.i = end;
      } else if (!fcSkip(b, p, wt)) break;
    }
    return out;
  }
  function fcRows(db, sql) { try { var r = db.exec(sql); return r.length ? r[0].values : []; } catch (e) { return []; } }
  function fcMime(n) {
    var e = (n.split('.').pop() || '').toLowerCase();
    return { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', bmp: 'image/bmp', mp3: 'audio/mpeg', ogg: 'audio/ogg', wav: 'audio/wav', m4a: 'audio/mp4', aac: 'audio/aac', opus: 'audio/ogg', flac: 'audio/flac', mp4: 'video/mp4', webm: 'video/webm' }[e] || 'application/octet-stream';
  }
  function fcMsg(t) { var e = $('#fc-imp'); if (e) e.textContent = t; }
  async function fcImport(file) {
    openModal('<h3>Importando baralho</h3><p class="muted" id="fc-imp">Preparando…</p>');
    try {
      fcMsg('Carregando importador…');
      var JSZ, SQL, Z = null, zip;
      if(!window.JSZip) await fcLoad('assets/jszip.min.js'); JSZ = window.JSZip;
      zip = await JSZ.loadAsync(file);
      var name = ['collection.anki21b', 'collection.anki21', 'collection.anki2'].filter(function (n) { return zip.file(n); })[0];
      if (!name) throw new Error('Esse arquivo não parece um .apkg do Anki.');
      var zst = name === 'collection.anki21b';
      SQL = await fcLibs(zst); if (zst) Z = window.fzstd;
      var isZ = function (b) { return b.length > 4 && b[0] === 0x28 && b[1] === 0xB5 && b[2] === 0x2F && b[3] === 0xFD; };
      fcMsg('Lendo a coleção…');
      var buf = await zip.file(name).async('uint8array');
      if (isZ(buf)) { if (!Z) { await fcLoad(CDN + 'fzstd@0.1.1/umd/index.js'); Z = window.fzstd; } buf = Z.decompress(buf); }
      var db = new SQL.Database(buf), decks = {};
      fcRows(db, 'select decks from col').forEach(function (r) { try { var j = JSON.parse(r[0] || '{}'); Object.keys(j).forEach(function (k) { decks[k] = j[k].name; }); } catch (e) {} });
      if (!Object.keys(decks).length) fcRows(db, 'select id, name from decks').forEach(function (r) { decks[r[0]] = String(r[1]); });
      var notes = {};
      fcRows(db, 'select id, guid, flds, tags from notes').forEach(function (r) { notes[r[0]] = { guid: r[1], flds: String(r[2]).split('\x1f'), tags: String(r[3] || '').trim() }; });
      var rows = fcRows(db, 'select nid, did, odid, ord from cards order by nid, ord');
      db.close();
      var f = FC(), have = {}, base = (file.name || 'Importado').replace(/\.(apkg|colpkg|zip)$/i, ''), add = 0, dup = 0, seenNote = {}, refs = {}, usedDecks = {};
      f.cards.forEach(function (c) { if (c.guid) have[c.guid] = 1; });
      var grab = function (h) {
        String(h).replace(/<img[^>]+src\s*=\s*["']([^"']+)["']/gi, function (m, n) { refs[n] = 1; return m; }).replace(/\[sound:([^\]]+)\]/g, function (m, n) { refs[n] = 1; return m; });
      };
      rows.forEach(function (r) {
        var n = notes[r[0]]; if (!n) return;
        var cz = /\{\{c\d+::/.test(n.flds[0] || ''), ord = r[3] || 0, key = r[0] + ':' + (cz ? ord : 0);
        if (seenNote[key]) return; seenNote[key] = 1;
        var dn = String(decks[r[2] || r[1]] || '').split('\x1f').join('::').replace(/\s*::\s*/g, '::');
        if (!dn || dn === 'Default' || dn === 'Padrão') dn = base;
        var g = n.guid + ':' + (cz ? ord : 0);
        if (have[g]) { dup++; return; }
        var fr = n.flds[0] || '', bk = n.flds.slice(1).filter(function (x) { return String(x).trim(); }).join('<br><br>');
        if (!String(fr).trim() && !cz) return;
        grab(fr); grab(bk);
        f.cards.push(fcNewCard(dn, fr, bk, n.tags, { h: true, cz: cz, ord: cz ? ord : 0, guid: g }));
        usedDecks[dn] = 1; add++;
      });
      /* mídia */
      var mnames = Object.keys(refs), saved = 0, miss = 0;
      if (mnames.length && zip.file('media')) {
        fcMsg('Lendo imagens e áudios…');
        var mb = await zip.file('media').async('uint8array'), map = {};
        if (isZ(mb)) { if (!Z) { await fcLoad(CDN + 'fzstd@0.1.1/umd/index.js'); Z = window.fzstd; } mb = Z.decompress(mb); }
        if (mb[0] === 0x7B) { var j = JSON.parse(new TextDecoder().decode(mb)); Object.keys(j).forEach(function (k) { map[j[k]] = k; }); }
        else fcMediaNames(mb).forEach(function (nm, i) { if (nm) map[nm] = String(i); });
        for (var i = 0; i < mnames.length; i++) {
          var nm = mnames[i], idx = map[nm];
          if (idx == null) { try { idx = map[decodeURIComponent(nm)]; } catch (e) {} }
          var zf = idx != null && zip.file(idx);
          if (!zf) { miss++; continue; }
          fcMsg('Salvando mídia ' + (i + 1) + ' de ' + mnames.length + '…');
          var bytes = await zf.async('uint8array');
          if (isZ(bytes)) { if (!Z) { await fcLoad(CDN + 'fzstd@0.1.1/umd/index.js'); Z = window.fzstd; } bytes = Z.decompress(bytes); }
          try { await fcPut(nm, new Blob([bytes], { type: fcMime(nm) })); saved++; } catch (e) { miss++; }
        }
      }
      save(); render();
      var big = JSON.stringify(S).length > 4300000;
      openModal('<h3>Importação concluída</h3><p><b>' + add + '</b> card' + (add === 1 ? '' : 's') + ' novo' + (add === 1 ? '' : 's') + ' em <b>' + Object.keys(usedDecks).length + '</b> baralho' + (Object.keys(usedDecks).length === 1 ? '' : 's') + '.' +
        (dup ? '<br>' + dup + ' já existia' + (dup === 1 ? '' : 'm') + ' e ' + (dup === 1 ? 'foi' : 'foram') + ' ignorado' + (dup === 1 ? '' : 's') + '.' : '') +
        (saved ? '<br>' + saved + ' imagem(ns)/áudio(s) guardados neste aparelho.' : '') + (miss ? '<br>' + miss + ' arquivo(s) de mídia não foram encontrados.' : '') + '</p>' +
        '<p class="muted" style="font-size:12px">Os cards entram como novos (o histórico de revisões do Anki não é importado). Mídia fica só neste aparelho e não vai no backup JSON.</p>' +
        (big ? '<p class="err">Atenção: o armazenamento do navegador está quase cheio. Exporte um backup.</p>' : '') + '<div class="mact"><button class="btn" data-a="closeModal">Ok</button></div>');
    } catch (e) {
      openModal('<h3>Não consegui importar</h3><p>' + esc(e && e.message || e) + '</p><div class="mact"><button class="btn" data-a="closeModal">Ok</button></div>');
    }
  }

  /* ---------- eventos dos flashcards ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-f]'); if (!b) return;
    var k = b.dataset.f, id = b.dataset.id, u = fcUI(), f = FC();
    if(b.closest('.fc-copy')){if(k!=='snd')return;}
    if(k==='zoom'){fcZoom(b.querySelector('img'));return;}
    if(k==='deck'){fcDeckForm(b.dataset.d);return;}
    if(k==='move'){fcDeckForm('',id);return;}
    if(k==='error-card'){
      const row=errItems().find(x=>String(x.key)===id&&x.src===b.dataset.src);
      if(!row)return;
      fcForm(null,subjName(row.subj)+'::'+(row.topic||'Caderno de erros'));
      $('#fc-f').value=row.note||row.topic||'';
      $('#fc-t').value='caderno-de-erros';
      return;
    }
    if(k==='today'){S.ui.page='cards'; k='study';}
    if (k === 'home') { u.current=null;u.deck=''; u.view = 'list'; u.q = ''; FCS.id = null; FCS.show = false; }
    else if (k === 'tog') { var o_ = u.op || (u.op = {}); if (o_[b.dataset.d]) delete o_[b.dataset.d]; else o_[b.dataset.d] = 1; }
    else if (k === 'expall') { var ds_ = fcDecks(); u.op = {}; ds_.forEach(function (d) { if (ds_.some(function (x) { return x.indexOf(d + '::') === 0; })) u.op[d] = 1; }); }
    else if (k === 'colall') { u.op = {}; }
    else if (k === 'study') { u.view = 'study'; u.deck = b.dataset.d || ''; u.current=fcNext(u.deck,Date.now())?.id||null; u.answered=0; FCS.id = null; FCS.show = false; FCUNDO = null; }
    else if (k === 'browse') { u.view = 'browse'; u.deck = b.dataset.d || ''; u.q = ''; u.lim = 50; }
    else if (k === 'more') u.lim += 50;
    else if (k === 'show') FCS.show = true;
    else if (k === 'ans') { fcAnswer(+b.dataset.r); return; }
    else if (k === 'undo') { fcUndo(); return; }
    else if (k === 'new') { fcForm(null, b.dataset.d); return; }
    else if (k === 'edit') { fcForm(id); return; }
    else if (k === 'save') { fcSave(id); return; }
    else if (k === 'del') { var c = f.cards.filter(function (x) { return x.id === id; })[0]; if (!c) return; openModal('<h3>Excluir card?</h3><p>' + esc(fcPlain(c.f).slice(0, 120)) + '</p><div class="mact"><button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn danger" data-f="delGo" data-id="' + id + '">Excluir</button></div>'); return; }
    else if (k === 'delGo') { f.cards = f.cards.filter(function (x) { return x.id !== id; }); if (FCS.id === id) FCS.id = null; closeModal(); }
    else if (k === 'delDeck') { var dn = b.dataset.d, n = f.cards.filter(function (x) { return inDeck(x, dn); }).length; openModal('<h3>Excluir baralho?</h3><p>Remover <b>' + esc(dn) + '</b> e seus ' + n + ' cards (inclui subbaralhos)? O histórico de dias estudados é mantido.</p><div class="mact"><button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn danger" data-f="delDeckGo" data-d="' + esc(dn) + '">Excluir</button></div>'); return; }
    else if (k === 'delDeckGo') { var dd = b.dataset.d; if(!dd)return; f.decks=(f.decks||[]).filter(d=>d!==dd&&!d.startsWith(dd+'::')); f.cards = f.cards.filter(function (x) { return !inDeck(x, dd); }); u.view = 'list'; closeModal(); }
    else if (k === 'exp') { fcExport(b.dataset.d || ''); return; }
    else if (k === 'imp') {
      var inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.apkg,.colpkg,.zip';
      inp.onchange = function () { if (inp.files[0]) fcImport(inp.files[0]); };
      inp.click(); return;
    }
    else if (k === 'snd') {
      var n = b.dataset.fcm; fcMedia(n).then(function (url) { if (url) { try { new Audio(url).play(); } catch (x) {} } });
      return;
    }
    else return;
    save(); render(); toTop();
  });
  document.addEventListener('change', function (e) {
    var t = e.target, k = t.dataset && t.dataset.fCfg; if (!k) return;
    if(!['nw','rv'].includes(k))return;
    FC().cfg[k] = Math.min(Number(t.max), Math.max(0, parseInt(t.value, 10) || 0)); save(); render();
  });
  document.addEventListener('input', function (e) {
    if(e.target.id==='fc-find'){
      const needle=e.target.value.toLocaleLowerCase('pt-BR').trim(),u=fcUI();
      u.find=needle;
      for(const row of document.querySelectorAll('[data-deck-path]')){
        row.hidden=needle?!row.dataset.deckPath.toLocaleLowerCase('pt-BR').includes(needle):row.dataset.collapsed==='true';
      }
      return;
    }
    if (e.target.id !== 'fc-q') return;
    var u = fcUI(), pos = e.target.selectionStart; u.q = e.target.value; u.lim = 50; render();
    var i = $('#fc-q'); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (x) {} }
  });
  document.addEventListener('keydown', function (e) {
    if(e.repeat||e.defaultPrevented||document.querySelector('dialog[open]'))return;
    if (!S || S.ui.page !== 'cards' || fcUI().view !== 'study' || $('#modal').classList.contains('open')) return;
    var tg = e.target && e.target.tagName; if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT' || e.ctrlKey || e.metaKey || e.altKey) return;
    if(e.key==='Escape'){e.preventDefault();document.querySelector('.fc-flight [data-f=home]')?.click();return;}
    if(e.key.toLowerCase()==='e'&&FCS.id){e.preventDefault();fcForm(FCS.id);return;}
    if(e.key==='Enter'&&e.target.closest?.('button'))return;
    if ((e.key === ' ' || e.key === 'Enter') && !FCS.show) { e.preventDefault(); FCS.show = true; render(); }
    else if (/^[1-4]$/.test(e.key) && FCS.show) { e.preventDefault(); fcAnswer(+e.key); }
    else if (e.key === ' ' && FCS.show) e.preventDefault();
    else if (e.key === 'z' || e.key === 'Z') fcUndo();
  });

  /* ---------- atividade diária, sequência e mapa de calor ---------- */
  function actMap() {
    var m = {}, R = (S.fc && S.fc.rev) || {};
    S.logs.forEach(function (l) { var o = m[l.date] || (m[l.date] = { min: 0, q: 0, c: 0 }); o.min += l.min || 0; o.q += l.q || 0; });
    Object.keys(R).forEach(function (d) { if (R[d].n) { var o = m[d] || (m[d] = { min: 0, q: 0, c: 0 }); o.c += R[d].n; } });
    return m;
  }
  function lvl(o) {
    if (!o || !(o.min > 0 || o.q > 0 || o.c > 0)) return 0;
    var s = o.min + o.q + o.c * 0.5;
    return s >= 120 ? 4 : (s >= 60 ? 3 : (s >= 30 ? 2 : 1));
  }
  function streaks(act) {
    return EstudosAdaptive.streak(Object.keys(act).filter(d=>lvl(act[d])>0),S.plus?.daysOff,today(),P.addDays);
  }
  function isRest(day){return S.plus?.daysOff?.[day]===true;}
  function toggleRest(day){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(day))return;
    const p=PL(), off=p.daysOff||(p.daysOff={}), before=isRest(day);
    if(before)delete off[day];else off[day]=true;
    save();
    if(SAVEERR){if(before)off[day]=true;else delete off[day];return;}
    toast(before?'Descanso removido.':'Descanso marcado. Sua sequência está preservada.');
  }
  function actText(d, o) {
    var dt = new Date(d + 'T12:00:00'), lb = DOWS[(dt.getDay() + 6) % 7] + ', ' + dmy(d);
    if(isRest(d))return lb+': descanso'+(o?.min?' · '+fmt(o.min):'');
    if (!o || !lvl(o)) return lb + ': sem estudo registrado';
    var p = []; if (o.min) p.push(fmt(o.min)); if (o.q) p.push(o.q + ' questões'); if (o.c) p.push(o.c + ' cards');
    return lb + ': ' + p.join(' · ');
  }
  function heatHTML() {
    var act = actMap(), cy = new Date().getFullYear(), y = S.ui.hy || cy, td = today();
    var first = new Date(y, 0, 1), off = (first.getDay() + 6) % 7, n = Math.round((new Date(y + 1, 0, 1) - first) / 864e5);
    var cells = '', i, studied = 0, mins = 0, qs = 0, cs = 0, mon = '', lastCol = -9;
    for (i = 0; i < off; i++) cells += '<i class="hc out"></i>';
    for (i = 0; i < n; i++) {
      var dt = new Date(y, 0, 1 + i), ds = dayStr(dt.getTime()), o = act[ds], l = lvl(o), col = Math.floor((i + off) / 7);
      if (l) { if(!isRest(ds))studied++; mins += o.min; qs += o.q; cs += o.c; }
      if (dt.getDate() === 1 && col - lastCol >= 3) { mon += '<span style="left:calc(' + col + ' * (var(--hc) + var(--hg)))">' + MONTHS[dt.getMonth()].slice(0, 3) + '</span>'; lastCol = col; }
      cells += '<i class="hc l' + l + (isRest(ds)?' rest-day':'') + (ds === td ? ' today' : '') + (S.ui.hday === ds ? ' sel' : '') + '" data-h="' + ds + '" title="' + esc(actText(ds, o)) + '"></i>';
    }
    var cols = Math.ceil((n + off) / 7), sk = streaks(act), sel = S.ui.hday && S.ui.hday.slice(0, 4) === String(y) ? S.ui.hday : null;
    var leg = '<div class="heatleg">Menos ' + [0, 1, 2, 3, 4].map(function (k) { return '<i class="hc l' + k + '"></i>'; }).join('') + ' Mais</div>';
    return '<div class="panel w heat" style="margin-top:14px"><div class="heathead"><h3>Dias estudados</h3><div class="heatyr"><button class="ib" data-hy="-1" aria-label="Ano anterior">‹</button><span>' + y + '</span><button class="ib" data-hy="1" aria-label="Próximo ano">›</button></div></div>' +
      '<div class="heatstats"><div><b>' + studied + '</b>dias estudados em ' + y + '</div><div><b>' + sk.cur + '</b>sequência atual</div><div><b>' + sk.best + '</b>maior sequência</div><div><b>' + cs + '</b>cards respondidos</div><div><b>' + fmt(mins) + '</b>de estudo</div></div>' +
      '<div class="heatwrap"><div class="heatdow"><span>Seg</span><span></span><span>Qua</span><span></span><span>Sex</span><span></span><span></span></div>' +
      '<div class="hmscroll" data-cols="' + cols + '"><div style="width:calc(' + cols + ' * (var(--hc) + var(--hg)) - var(--hg))"><div class="heatmon">' + mon + '</div><div class="heatgrid">' + cells + '</div></div></div></div>' +
      '<div class="heatinfo muted">' + (sel ? esc(actText(sel, act[sel])) : 'Toque em um dia para ver o detalhe. Dia estudado = tempo, questões ou cards registrados.') + '</div>' + leg + '</div>';
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest && e.target.closest('[data-h]'), y = e.target.closest && e.target.closest('[data-hy]');
    if (c) { S.ui.hday = S.ui.hday === c.dataset.h ? null : c.dataset.h; save(); render(); }
    else if (y) { S.ui.hy = (S.ui.hy || new Date().getFullYear()) + (+y.dataset.hy); S.ui.hday = null; HRESET = true; save(); render(); }
  });
  function fcPost(keepLeft) {
    var sc = document.querySelector('#page .hmscroll');
    if (sc) {
      if (keepLeft != null && !HRESET) sc.scrollLeft = keepLeft;
      else {
        var y = S.ui.hy || new Date().getFullYear(), now = new Date(), step = (sc.firstElementChild.offsetWidth + 3) / (+sc.dataset.cols || 53);
        if (y === now.getFullYear()) {
          var off = (new Date(y, 0, 1).getDay() + 6) % 7, col = Math.floor((Math.round((new Date(y, now.getMonth(), now.getDate()) - new Date(y, 0, 1)) / 864e5) + off) / 7);
          sc.scrollLeft = Math.max(0, col * step - sc.clientWidth + 4 * step);
        } else sc.scrollLeft = 0;
      }
      HRESET = false;
    }
    [].forEach.call(document.querySelectorAll('#page img[data-fcm]'), function (img) {
      fcMedia(img.getAttribute('data-fcm')).then(function (u) { if (u) img.src = u; else if (!img.alt) img.alt = img.getAttribute('data-fcm'); });
    });
    var a = document.querySelector('#nav a[data-p="cards"]');
    if (a) {
      var old = a.querySelector('.nb'); if (old) old.remove();
      var q = fcQueues('', Date.now()), n = q.N.length + q.L.length + q.R.length;
      if (n && S.ui.page !== 'cards') { var bd = document.createElement('span'); bd.className = 'nb'; bd.textContent = n > 99 ? '99+' : n; a.appendChild(bd); }
    }
  }

  /* =====================================================================
     PÁGINAS UNIFICADAS, MATÉRIAS EDITÁVEIS, PERFIL, FRASES E ANIMAÇÕES
     ===================================================================== */
  var SEGPREV = {}, LASTKEY = null, PFPH = null, MCT = 0, PGT = 0;
  function TABS() { return S.ui.tabs || (S.ui.tabs = {}); }
  function stripH1(h) { return String(h).replace(/^<h1>[\s\S]*?<\/h1>/, ''); }

  /* ---------- abas com seletor deslizante ---------- */
  function segHTML(key, items) {
    var cur = TABS()[key], idx = Math.max(0, items.map(function (i) { return i[0]; }).indexOf(cur)), prev = SEGPREV[key];
    if (prev == null) prev = idx; SEGPREV[key] = idx;
    return '<div class="sgm' + (items.length > 3 ? ' many' : '') + '" style="max-width:' + (items.length > 3 ? '100%' : '420px') + '"><i class="thumb" style="width:calc((100% - 6px) / ' + items.length + ');transform:translateX(' + prev * 100 + '%)" data-to="' + idx + '"></i>' +
      items.map(function (it) { return '<button class="' + (it[0] === cur ? 'on' : '') + '" data-pt="' + key + '" data-v="' + it[0] + '">' + it[1] + '</button>'; }).join('') + '</div>';
  }
  function segAnim() {
    document.querySelectorAll('.sgm.many').forEach(function (bar) {
      var active = bar.querySelector('button.on');
      if (active && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2;
    });
    [].forEach.call(document.querySelectorAll('.sgm .thumb[data-to]'), function (t) {
      var to = +t.dataset.to;
      requestAnimationFrame(function () { requestAnimationFrame(function () { t.style.transform = 'translateX(' + to * 100 + '%)'; }); });
    });
  }
  function pagePerf() {
    var T = TABS(); if (T.ind !== 'stats' && T.ind !== 'sim' && T.ind !== 'red') T.ind = 'painel';
    return '<h1>Análise</h1>' + (T.ind==='painel'?fcInsights()+diagnostics():'') + segHTML('ind', [['painel', 'Visão geral'], ['stats', 'Números'], ['sim', 'Simulados'], ['red', 'Redações']]) + (T.ind === 'sim' ? pageSimAnalysis() : (T.ind === 'red' ? pageRedAnalysis() : stripH1(T.ind === 'stats' ? pageStats() : pageInd())));
  }
  function pageFocus() {
    var T = TABS(); if (S.ui.editLog) T.timer = 'reg'; if (['reg','dia','sess','conq','colecao'].indexOf(T.timer) < 0) T.timer = 'cron';
    return '<h1>Foco e tempo</h1>' + segHTML('timer', [['cron', 'Cronômetro'], ['sess', 'Sessões'], ['conq', 'Conquistas'], ['colecao', 'Coleção'], ['dia', 'Por dia'], ['reg', 'Registros']]) + stripH1(T.timer === 'colecao' ? companionCollection() : T.timer === 'reg' ? pageTime() : (T.timer === 'dia' ? pageDia() : (T.timer === 'conq' ? pageAch() : (T.timer === 'sess' ? pageSessions() : pageTimer()))));
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-pt]'); if (!b) return;
    TABS()[b.dataset.pt] = b.dataset.v; save(); render();
  });

  /* ---------- matérias editáveis ---------- */
  function applySubjects() {
    var sb = S.subj = S.subj || {}; sb.ed = sb.ed || {}; sb.add = sb.add || [];
    for (var i = P.SUBJECTS.length - 1; i >= 0; i--) if (P.SUBJECTS[i]._add) P.SUBJECTS.splice(i, 1);
    P.SUBJECTS.forEach(function (s) {
      if (!s._o) s._o = { name: s.name, short: s.short, color: s.color };
      var e = sb.ed[s.k] || {};
      s.name = e.name || s._o.name; s.short = e.short || s._o.short; s.color = e.color || s._o.color;
    });
    var at = P.SUBJECTS.map(function (s) { return s.k; }).indexOf('SIM'); if (at < 0) at = P.SUBJECTS.length;
    sb.add.forEach(function (a) { P.SUBJECTS.splice(at++, 0, { k: a.k, name: a.name, short: a.short, color: a.color, _add: true }); });
    ALLS = P.SUBJECTS.concat(XS);
    Object.keys(SUBJ).forEach(function (k) { delete SUBJ[k]; });
    ALLS.forEach(function (s) { SUBJ[s.k] = s; });
  }
  var SWATCH = ['#F2A7C3', '#A9C4F5', '#F5D44E', '#F7B98B', '#B7A6F0', '#9AD9C0', '#8FD0EA', '#E5A3A3', '#C8D98A', '#D9B98A'];
  function subjForm(k) {
    var s = k && SUBJ[k], isAdd = !!(s && s._add);
    var v = s || { name: '', short: '', color: SWATCH[(S.subj.add.length + 3) % SWATCH.length] };
    openModal('<h3>' + (s ? 'Editar matéria' : 'Nova matéria') + '</h3><div class="mgrid">' +
      '<div class="full"><label class="f">Nome da matéria</label><input class="inp" id="sj-n" maxlength="70" value="' + esc(v.name) + '" placeholder="Ex.: Legislação de Trânsito"></div>' +
      '<div><label class="f">Nome curto (abas e etiquetas)</label><input class="inp" id="sj-s" maxlength="22" value="' + esc(v.short) + '" placeholder="Ex.: Trânsito"></div>' +
      '<div><label class="f">Cor</label><input class="inp" type="color" id="sj-c" value="' + v.color + '" style="padding:3px;height:40px"></div>' +
      '<div class="full"><div class="swr">' + SWATCH.map(function (c) { return '<button class="sw" data-sj="sw" data-c="' + c + '" style="background:' + c + '" aria-label="Cor ' + c + '"></button>'; }).join('') + '</div></div></div>' +
      '<div class="err" id="f-err"></div><div class="mact">' + (isAdd ? '<button class="btn danger" data-sj="del" data-k="' + k + '" style="margin-right:auto">Excluir</button>' : '') +
      '<button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn" data-sj="save" data-k="' + (s ? s.k : '') + '">' + (s ? 'Salvar' : 'Adicionar') + '</button></div>');
    setTimeout(function () { var i = $('#sj-n'); if (i) i.focus(); }, 30);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-sj]'); if (!b) return;
    var a = b.dataset.sj, k = b.dataset.k;
    if (a === 'edit') subjForm(k);
    else if (a === 'new') subjForm(null);
    else if (a === 'sw') { $('#sj-c').value = b.dataset.c; }
    else if (a === 'save') {
      var n = $('#sj-n').value.trim(), sh = $('#sj-s').value.trim() || n.slice(0, 18), c = $('#sj-c').value;
      if (!n) { $('#f-err').textContent = 'Informe o nome da matéria.'; return; }
      var low = n.toLowerCase();
      if (P.SUBJECTS.concat(XS).some(function (s) { return s.k !== k && s.name.toLowerCase() === low; })) { $('#f-err').textContent = 'Já existe uma matéria com esse nome.'; return; }
      if (k) {
        var cur = SUBJ[k];
        if (cur && cur._add) { var ad = S.subj.add.filter(function (x) { return x.k === k; })[0]; if (ad) { ad.name = n; ad.short = sh; ad.color = c; } }
        else S.subj.ed[k] = { name: n, short: sh, color: c };
      } else { k = uid('u'); S.subj.add.push({ k: k, name: n, short: sh, color: c }); }
      applySubjects(); S.ui.mat = k; closeModal(); save(); render();
    } else if (a === 'del') {
      var nt = S.topics.filter(function (t) { return t.subj === k; }).length, nl = S.logs.filter(function (l) { return l.subj === k; }).length;
      openModal('<h3>Excluir matéria?</h3><p>Remover <b>' + esc(SUBJ[k].name) + '</b> e seus ' + nt + ' assuntos do planejamento? Os ' + nl + ' registros de estudo dela passam para “Simulado / Revisão”.</p><div class="mact"><button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn danger" data-sj="delGo" data-k="' + k + '">Excluir</button></div>');
    } else if (a === 'delGo') {
      S.topics = S.topics.filter(function (t) { return t.subj !== k; }); S.cards = S.cards.filter(function (c) { return c.subj !== k; });
      S.logs.forEach(function (l) { if (l.subj === k) l.subj = 'SIM'; }); (S.ans || []).forEach(function (a2) { if (a2.subj === k) a2.subj = 'SIM'; });
      S.subj.add = S.subj.add.filter(function (x) { return x.k !== k; }); applySubjects(); S.ui.mat = 'LP'; closeModal(); save(); render();
    }
  });

  /* ---------- perfil ---------- */
  function PROF() { return S.profile || (S.profile = {}); }
  function avHTML() { var p = PROF(); return p.photo ? '<img alt="" src="' + p.photo + '">' : esc(((S.name || 'G').trim().charAt(0) || 'G').toUpperCase()); }
  function avatarUpdate() {
    var a = document.getElementById('avchip'); if (!a) return;
    var key = (PROF().photo ? PROF().photo.length : 0) + '|' + (S.name || '');
    if (a.dataset.k !== key) { a.innerHTML = avHTML(); a.dataset.k = key; }
  }
  function profileForm() {
    var p = PROF(); PFPH = null;
    openModal('<h3>Meu perfil</h3><div class="pfedit"><div class="pfph" id="pf-prev">' + avHTML() + '</div><div class="row"><label class="btn sm ghost pflab">Escolher foto<input type="file" id="pf-file" accept="image/*" hidden></label><button class="btn sm ghost" data-pf="rm">Remover foto</button></div></div>' +
      '<div class="mgrid"><div class="full"><label class="f">Nome</label><input class="inp" id="pf-name" maxlength="40" value="' + esc(S.name || '') + '"></div>' +
      '<div class="full"><label class="f">Objetivo de uso do app</label><textarea class="inp" id="pf-goal" rows="2" maxlength="200" placeholder="Ex.: Organizar meus estudos para passar no concurso de Soldado">' + esc(p.goal || '') + '</textarea></div>' +
      '<div class="full"><label class="f">Biografia</label><textarea class="inp" id="pf-bio" rows="4" maxlength="600" placeholder="Fale um pouco sobre você">' + esc(p.bio || '') + '</textarea></div></div>' +
      '<div class="err" id="f-err"></div><div class="mact"><button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn" data-pf="save">Salvar</button></div>');
  }
  function photoFrom(file) {
    var done = function (src, w, h) {
      var c = document.createElement('canvas'), s = Math.min(w, h), N = 320; c.width = c.height = N;
      c.getContext('2d').drawImage(src, (w - s) / 2, (h - s) / 2, s, s, 0, 0, N, N);
      PFPH = c.toDataURL('image/jpeg', 0.85); var pv = $('#pf-prev'); if (pv) pv.innerHTML = '<img alt="" src="' + PFPH + '">';
    };
    var fail = function () { var er = $('#f-err'); if (er) er.textContent = 'Não consegui ler essa imagem.'; };
    if (window.createImageBitmap) createImageBitmap(file, { imageOrientation: 'from-image' }).then(function (bm) { done(bm, bm.width, bm.height); }).catch(fail);
    else { var im = new Image(); im.onload = function () { done(im, im.naturalWidth, im.naturalHeight); }; im.onerror = fail; im.src = URL.createObjectURL(file); }
  }
  document.addEventListener('change', function (e) { if (e.target.id === 'pf-file' && e.target.files[0]) photoFrom(e.target.files[0]); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-pf]'); if (!b) return;
    var a = b.dataset.pf;
    if (a === 'open') profileForm();
    else if (a === 'rm') { PFPH = ''; var pv = $('#pf-prev'); if (pv) pv.textContent = ((($('#pf-name').value || S.name || 'G').trim().charAt(0)) || 'G').toUpperCase(); }
    else if (a === 'save') {
      var p = PROF(), nm = $('#pf-name').value.trim();
      if (!nm) { $('#f-err').textContent = 'O nome não pode ficar vazio.'; return; }
      S.name = nm; p.goal = $('#pf-goal').value.trim(); p.bio = $('#pf-bio').value.trim();
      if (PFPH !== null) { if (PFPH) p.photo = PFPH; else delete p.photo; }
      PFPH = null; closeModal(); save(); render();
    }
  });

  /* ---------- animações (estilo macOS) ---------- */
  function animPage() {
    var pg = $('#page'), T = TABS(), p = S.ui.page;
    var key = p + '|' + (p === 'ind' ? T.ind : (p === 'timer' ? T.timer : (p === 'cards' ? fcUI().view : (p === 'sim' ? String(S.ui.simView || '') + '|' + (S.ui.simView && TABS().simA === 'RED' ? 'r' : '') : (p === 'red' ? String(S.ui.redView || '') : '')))));
    if (key !== LASTKEY) {
      var order = PAGES.map(function (x) { return x[0]; }), a = order.indexOf(LASTKEY ? LASTKEY.split('|')[0] : ''), b = order.indexOf(p);
      pg.style.setProperty('--dx', (a < 0 || a === b ? 0 : (b > a ? 28 : -28)) + 'px');
      if (animPage.fade) animPage.fade.cancel();
      if (LASTKEY && !calm() && !document.documentElement.dataset.zip) {
        var motion = getComputedStyle(document.documentElement);
        animPage.fade = pg.animate([{opacity:.86},{opacity:1}], {
          duration:parseFloat(motion.getPropertyValue('--motion-medium')) || 240,
          easing:motion.getPropertyValue('--motion-in').trim() || 'ease-out'
        });
        // Não enfileirar a entrada quando várias telas são montadas no mesmo quadro.
        if (document.timeline.currentTime != null) animPage.fade.startTime = document.timeline.currentTime;
      }
      pg.classList.add('pg-in');
      clearTimeout(PGT); PGT = setTimeout(function () { pg.classList.remove('pg-in'); }, 1100);
      var nv = $('#nav'); nv.classList.add('pgchg'); clearTimeout(animPage.n); animPage.n = setTimeout(function () { nv.classList.remove('pgchg'); }, 500);
      LASTKEY = key; animPage.t0 = performance.now(); pg.style.setProperty('--el', '0ms');
    } else pg.style.setProperty('--el', -Math.round(performance.now() - (animPage.t0 || 0)) + 'ms');
    segAnim();
  }
  function themeFx(apply) {
    if (calm()) { apply(); return; }
    if (window.astraZip) return window.astraZip(apply);
    var h = document.documentElement; h.classList.add('tt'); clearTimeout(themeFx.t); themeFx.t = setTimeout(function () { h.classList.remove('tt'); }, 600);
    apply();
  }

  /* =====================================================================
     SIMULADOS ENEM · TRI (3PL + EAP) · REDAÇÃO · EVOLUÇÃO NA ANÁLISE
     ===================================================================== */
  var SAR = {
    LC: { s: 'Linguagens', n: 'Linguagens, Códigos e suas Tecnologias', v: '--s1' },
    CH: { s: 'Humanas', n: 'Ciências Humanas e suas Tecnologias', v: '--s2' },
    CN: { s: 'Natureza', n: 'Ciências da Natureza e suas Tecnologias', v: '--s3' },
    MT: { s: 'Matemática', n: 'Matemática e suas Tecnologias', v: '--s4' }
  };
  var SIMX = { busy: '', err: '', msg: '', years: null, yl: false }, SQ = {}, SQL = {}, TRID = null, VZD = {}, SMT = 0, TRI_D = 1;
  var YFALL = [2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2011, 2010, 2009];

  function SIM() { return S.sim || (S.sim = { list: [] }); }
  function simRec(id) { return SIM().list.filter(function (x) { return x.id === id; })[0]; }
  function areaOf(d) {
    var n = norm(d);
    if (/lingu|codigo/.test(n)) return 'LC'; if (/human/.test(n)) return 'CH'; if (/natur/.test(n)) return 'CN'; if (/mate/.test(n)) return 'MT';
    return null;
  }
  function simNorm(q) {
    var al = q.alternatives || [], lg = norm(q.language || '');
    lg = /ing|eng/.test(lg) ? 'ingles' : (/esp|span/.test(lg) ? 'espanhol' : '');
    return { id: q.index + (lg ? ':' + lg : ''), i: q.index, a: areaOf(q.discipline), lg: lg, t: q.title || '', x: q.context || '', n: q.alternativesIntroduction || '',
      al: al.map(function (a) { return { l: a.letter, t: a.text || '', f: a.file || '' }; }),
      k: q.correctAlternative || ((al.filter(function (a) { return a.isCorrect; })[0] || {}).letter) || '' };
  }
  function simSt(t) { var s = document.getElementById('sm-status'); if (s) s.textContent = t; }

  /* ---------- provas (api.enem.dev, guardadas no aparelho) ---------- */
  async function simYears() {
    if (SIMX.years) return SIMX.years;
    var c = await kv('get', 'simyears'); if (c && c.length) SIMX.years = c;
    try {
      var ex = await getJ('https://api.enem.dev/v1/exams'); ex = Array.isArray(ex) ? ex : (ex.exams || []);
      var ys = ex.map(function (e) { return e.year; }).filter(Boolean).sort(function (a, b) { return b - a; });
      if (ys.length) { SIMX.years = ys; kv('set', 'simyears', ys); }
    } catch (e) {}
    return SIMX.years || YFALL;
  }
  async function simLoadYear(y) {
    if (SQ[y]) return SQ[y];
    var c = await kv('get', 'simq' + y); if (c && c.length >= 40) return (SQ[y] = c);
    var out = [];
    for (var off = 0; off < 400; off += 50) {
      simSt('Baixando o ENEM ' + y + '… ' + out.length + ' questões');
      var j = await getJ('https://api.enem.dev/v1/exams/' + y + '/questions?limit=50&offset=' + off), l = Array.isArray(j) ? j : (j.questions || []);
      l.forEach(function (q) { out.push(simNorm(q)); });
      if (l.length < 50 || (j.metadata && j.metadata.hasMore === false)) break;
      await wait(300);
    }
    if (out.length < 40) throw new Error('a prova veio incompleta');
    out.sort(function (a, b) { return a.i - b.i; });
    await kv('set', 'simq' + y, out);
    return (SQ[y] = out);
  }
  function simEnsure(y) {
    if (SQ[y] || SQL[y]) return; SQL[y] = 1;
    simLoadYear(y).then(function () { SQL[y] = 0; render(); }).catch(function () { SQL[y] = 0; SIMX.err = 'A prova de ' + y + ' não está no aparelho e não consegui baixar. Conecte-se à internet.'; render(); });
  }
  function simQs(rec) {
    return (SQ[rec.year] || []).filter(function (q) { return q.a && q.k && rec.days.indexOf(q.i <= 90 ? 1 : 2) >= 0 && (!q.lg || q.lg === rec.lang); });
  }
  function simAreas(rec, all) {
    var out = []; (all || simQs(rec)).forEach(function (q) { if (out.indexOf(q.a) < 0) out.push(q.a); }); return out;
  }
  function simHasRed(rec) {
    var lc = (SQ[rec.year] || []).filter(function (q) { return q.a === 'LC'; })[0]; if (!lc) return rec.days.indexOf(1) >= 0;
    return rec.days.indexOf(lc.i <= 90 ? 1 : 2) >= 0;
  }
  function simTitle(rec) { return 'ENEM ' + rec.year + ' · ' + (rec.days.length === 2 ? 'Dois dias' : 'Dia ' + rec.days[0]); }
  function dmy(d) { var p = String(d).split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }

  /* ---------- TRI: parâmetros oficiais do INEP (ITENS_PROVA) ---------- */
  async function triGet() { if (TRID) return TRID; TRID = (await kv('get', 'tri')) || { years: {} }; if (!TRID.years) TRID.years = {}; return TRID; }
  function csvLines(txt) {
    var rows = [], row = [], f = '', q = false, d = null, i, c;
    var head = txt.slice(0, txt.indexOf('\n') > 0 ? txt.indexOf('\n') : 400); d = (head.split(';').length >= head.split(',').length) ? ';' : ',';
    for (i = 0; i < txt.length; i++) {
      c = txt[i];
      if (q) { if (c === '"') { if (txt[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === d) { row.push(f); f = ''; }
      else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
      else if (c !== '\r') f += c;
    }
    if (f !== '' || row.length) { row.push(f); rows.push(row); }
    return rows.filter(function (r) { return r.length > 1; });
  }
  function median(a) { var s = a.slice().sort(function (x, y) { return x - y; }); return s.length ? s[Math.floor(s.length / 2)] : 0; }
  function triParse(txt, name) {
    txt = txt.replace(/^﻿/, '');
    var R = csvLines(txt); if (R.length < 2) throw new Error('arquivo vazio');
    var H = R[0].map(function (h) { return h.trim().toUpperCase(); }), ix = function (n) { return H.indexOf(n); };
    var need = ['SG_AREA', 'CO_POSICAO', 'TX_GABARITO', 'NU_PARAM_A', 'NU_PARAM_B', 'NU_PARAM_C'];
    for (var n = 0; n < need.length; n++) if (ix(need[n]) < 0) throw new Error('falta a coluna ' + need[n] + '. Use o ITENS_PROVA_AAAA.csv dos microdados');
    var yc = H.filter(function (h) { return /^(NU_)?ANO(_APLICACAO)?$/.test(h); })[0], my = /(?:19|20)\d\d/.exec(name || ''), year = my ? +my[0] : (yc ? +R[1][ix(yc)] : 0);
    if (!year) throw new Error('não achei o ano. Mantenha o ano no nome do arquivo');
    var num = function (s) { var v = parseFloat(String(s == null ? '' : s).replace(',', '.')); return isFinite(v) ? v : null; };
    var ip = ix('CO_PROVA'), ic = ix('TX_COR'), il = ix('TP_LINGUA'), ia = ix('IN_ITEM_ABAN'), rows = [];
    R.slice(1).forEach(function (r) {
      var key = String(r[ix('TX_GABARITO')] || '').trim().toUpperCase(), a = num(r[ix('NU_PARAM_A')]), b = num(r[ix('NU_PARAM_B')]), c = num(r[ix('NU_PARAM_C')]), pos = parseInt(r[ix('CO_POSICAO')], 10);
      if (!/^[A-E]$/.test(key) || a == null || b == null || c == null || !pos || (ia >= 0 && String(r[ia]).trim() === '1')) return;
      var lt = il >= 0 ? String(r[il]).trim() : '', lg = lt === '0' ? 'ingles' : (lt === '1' ? 'espanhol' : '');
      rows.push([ip >= 0 ? String(r[ip]).trim() : '0', ic >= 0 ? String(r[ic]).trim().toUpperCase() : '', String(r[ix('SG_AREA')]).trim().toUpperCase(), pos, key, lg, a, b, c]);
    });
    if (rows.length < 40) throw new Error('poucos itens com parâmetros válidos');
    /* escala: o INEP publica b na escala θ (nota = 500 + 100·b). Se vier na escala da nota, converte. */
    var mb = median(rows.map(function (r) { return Math.abs(r[7]); })), ma = median(rows.map(function (r) { return r[6]; })), sc = 'theta';
    if (mb > 20) { sc = 'nota'; rows.forEach(function (r) { r[7] = (r[7] - 500) / 100; if (ma < 0.2) r[6] = r[6] * 100; }); }
    return { year: year, rows: rows, scale: sc, at: Date.now() };
  }
  /* casa as linhas do INEP com as questões da API pelo gabarito, escolhendo o caderno que mais bate */
  function triMap(en, qs) {
    var qi = {}, byP = {}, best = null;
    qs.forEach(function (q) { (qi[q.i] = qi[q.i] || []).push(q); });
    en.rows.forEach(function (r) { (byP[r[0]] = byP[r[0]] || []).push(r); });
    Object.keys(byP).forEach(function (p) {
      var rows = byP[p], cnt = {}, seen = {}, hit = 0, tot = 0, pm = {};
      rows.forEach(function (r) { cnt[r[3]] = (cnt[r[3]] || 0) + 1; });
      rows.forEach(function (r) {
        var lg = r[5];
        if (!lg && cnt[r[3]] > 1) { seen[r[3]] = (seen[r[3]] || 0) + 1; lg = seen[r[3]] === 1 ? 'ingles' : 'espanhol'; }
        var c = qi[r[3]]; if (!c) return;
        var q = c.filter(function (x) { return lg ? x.lg === lg : !x.lg; })[0] || (lg ? null : c[0]); if (!q) return;
        tot++; if (q.k === r[4] && q.a === r[2]) { hit++; pm[q.id] = [r[6], r[7], r[8]]; }
      });
      var ratio = tot ? hit / tot : 0, cor = rows[0][1] === 'AZUL' ? 1 : 0;
      if (!best || ratio > best.ratio + 1e-9 || (Math.abs(ratio - best.ratio) < 1e-9 && cor > best.cor)) best = { p: pm, prova: p, ratio: ratio, tot: tot, hit: hit, cor: cor };
    });
    return best && best.tot >= 40 && best.ratio >= 0.8 ? best : null;
  }
  /* proficiência por EAP, modelo logístico de 3 parâmetros, priori N(0,1); nota = 500 + 100·θ */
  function eap(it) {
    var n = 401, lo = -4, hi = 6, st = (hi - lo) / (n - 1), lw = [], mx = -1e18, g, j, W = 0, M = 0, V = 0;
    for (g = 0; g < n; g++) {
      var th = lo + g * st, l = -0.5 * th * th;
      for (j = 0; j < it.length; j++) {
        var x = it[j], p = x[2] + (1 - x[2]) / (1 + Math.exp(-TRI_D * x[0] * (th - x[1])));
        p = Math.min(1 - 1e-9, Math.max(1e-9, p)); l += Math.log(x[3] ? p : 1 - p);
      }
      lw[g] = l; if (l > mx) mx = l;
    }
    for (g = 0; g < n; g++) { var w = Math.exp(lw[g] - mx), t2 = lo + g * st; W += w; M += w * t2; V += w * t2 * t2; }
    M /= W; V = V / W - M * M;
    return { score: 500 + 100 * M, ep: 100 * Math.sqrt(Math.max(V, 0)) };
  }
  async function simCompute(rec) {
    var qs = await simLoadYear(rec.year), all = simQs(rec), tri = await triGet(), en = tri.years[rec.year], map = en ? triMap(en, qs) : null;
    var res = { at: Date.now(), areas: {}, why: '' };
    if (!en) res.why = 'Sem parâmetros da TRI para ' + rec.year + '. Importe o ITENS_PROVA_' + rec.year + '.csv do INEP.';
    else if (!map) res.why = 'Os parâmetros importados de ' + rec.year + ' não bateram com o gabarito desta prova.';
    else res.prova = map.prova;
    simAreas(rec, all).forEach(function (a) {
      var l = all.filter(function (q) { return q.a === a; }), r = { ok: l.filter(function (q) { return rec.ans[q.id] === q.k; }).length, tot: l.length, blank: l.filter(function (q) { return !rec.ans[q.id]; }).length };
      if (map) {
        var it = []; l.forEach(function (q) { var p = map.p[q.id]; if (p) it.push([p[0], p[1], p[2], rec.ans[q.id] === q.k ? 1 : 0]); });
        if (it.length >= 10) { var e = eap(it); r.score = e.score; r.ep = e.ep; r.np = it.length; }
      }
      res.areas[a] = r;
    });
    rec.res = res; return res;
  }
  function redTotal(rec) { var c = rec.red && rec.red.comp; return c ? c.reduce(function (a, b) { return a + b; }, 0) : null; }
  function simMedia(rec) {
    var v = [], A = (rec.res && rec.res.areas) || {};
    ['LC', 'CH', 'CN', 'MT'].forEach(function (a) { if (A[a] && A[a].score != null) v.push(A[a].score); });
    var rt = redTotal(rec); if (rt != null) v.push(rt);
    return v.length ? { v: v.reduce(function (a, b) { return a + b; }, 0) / v.length, n: v.length } : null;
  }

  /* ---------- redação: pedido, leitura da resposta, API ---------- */
  /* Critérios oficiais: "A Redação do Enem 2026 · Cartilha do Participante" (Inep). Cada competência vale 0, 40, 80, 120, 160 ou 200. */
  var COMPS = [
    'Demonstrar domínio da modalidade escrita formal da língua portuguesa',
    'Compreender a proposta de redação e aplicar conceitos das várias áreas de conhecimento para desenvolver o tema dentro dos limites estruturais do texto dissertativo-argumentativo em prosa',
    'Selecionar, relacionar, organizar e interpretar informações, fatos, opiniões e argumentos em defesa de um ponto de vista',
    'Demonstrar conhecimento dos mecanismos linguísticos necessários para a construção da argumentação',
    'Elaborar proposta de intervenção para o problema abordado, respeitando os direitos humanos'
  ];
  var SHORTC = ['C1 Norma culta', 'C2 Tema e gênero', 'C3 Argumentação', 'C4 Coesão', 'C5 Intervenção'];
  /* descritores de cada nível, na ordem 0, 40, 80, 120, 160, 200 */
  var NIVEIS = [
    ['Demonstra desconhecimento da modalidade escrita formal da língua portuguesa.',
      'Demonstra domínio precário da modalidade escrita formal da língua portuguesa, de forma sistemática, com diversificados e frequentes desvios gramaticais, de escolha de registro e de convenções da escrita.',
      'Demonstra domínio insuficiente da modalidade escrita formal da língua portuguesa, com muitos desvios gramaticais, de escolha de registro e de convenções da escrita.',
      'Demonstra domínio mediano da modalidade escrita formal da língua portuguesa e de escolha de registro, com alguns desvios gramaticais e de convenções da escrita.',
      'Demonstra bom domínio da modalidade escrita formal da língua portuguesa e de escolha de registro, com poucos desvios gramaticais e de convenções da escrita.',
      'Demonstra excelente domínio da modalidade escrita formal da língua portuguesa e de escolha de registro. Desvios gramaticais ou de convenções da escrita serão aceitos somente como excepcionalidade e quando não caracterizarem reincidência.'],
    ['Fuga ao tema ou não atendimento à estrutura dissertativo-argumentativa (a redação é anulada).',
      'Apresenta o assunto, tangenciando o tema, ou demonstra domínio precário do texto dissertativo-argumentativo, com traços constantes de outros tipos textuais.',
      'Desenvolve o tema recorrendo à cópia de trechos dos textos motivadores ou apresenta domínio insuficiente do texto dissertativo-argumentativo, não atendendo à estrutura com proposição, argumentação e conclusão.',
      'Desenvolve o tema por meio de argumentação previsível e apresenta domínio mediano do texto dissertativo-argumentativo, com proposição, argumentação e conclusão.',
      'Desenvolve o tema por meio de argumentação consistente e apresenta bom domínio do texto dissertativo-argumentativo, com proposição, argumentação e conclusão.',
      'Desenvolve o tema por meio de argumentação consistente, a partir de um repertório sociocultural produtivo, e apresenta excelente domínio do texto dissertativo-argumentativo.'],
    ['Apresenta informações, fatos e opiniões não relacionados ao tema e sem defesa de um ponto de vista.',
      'Apresenta informações, fatos e opiniões pouco relacionados ao tema ou incoerentes e sem defesa de um ponto de vista.',
      'Apresenta informações, fatos e opiniões relacionados ao tema, mas desorganizados ou contraditórios e limitados aos argumentos dos textos motivadores, em defesa de um ponto de vista.',
      'Apresenta informações, fatos e opiniões relacionados ao tema, limitados aos argumentos dos textos motivadores e pouco organizados, em defesa de um ponto de vista.',
      'Apresenta informações, fatos e opiniões relacionados ao tema, de forma organizada, com indícios de autoria, em defesa de um ponto de vista.',
      'Apresenta informações, fatos e opiniões relacionados ao tema proposto, de forma consistente e organizada, configurando autoria, em defesa de um ponto de vista.'],
    ['Não articula as informações.',
      'Articula as partes do texto de forma precária.',
      'Articula as partes do texto, de forma insuficiente, com muitas inadequações, e apresenta repertório limitado de recursos coesivos.',
      'Articula as partes do texto, de forma mediana, com inadequações, e apresenta repertório pouco diversificado de recursos coesivos.',
      'Articula as partes do texto, com poucas inadequações, e apresenta repertório diversificado de recursos coesivos.',
      'Articula bem as partes do texto e apresenta repertório diversificado de recursos coesivos.'],
    ['Não apresenta proposta de intervenção ou apresenta proposta não relacionada ao tema ou ao assunto.',
      'Apresenta proposta de intervenção vaga, precária ou relacionada apenas ao assunto.',
      'Elabora, de forma insuficiente, proposta de intervenção relacionada ao tema, ou não articulada com a discussão desenvolvida no texto.',
      'Elabora, de forma mediana, proposta de intervenção relacionada ao tema e articulada à discussão desenvolvida no texto.',
      'Elabora bem proposta de intervenção relacionada ao tema e articulada à discussão desenvolvida no texto.',
      'Elabora muito bem proposta de intervenção, detalhada, relacionada ao tema e articulada à discussão desenvolvida no texto.']
  ];
  /* o que o avaliador observa em cada competência (resumo da cartilha) */
  var FOCO = [
    'Observe a estrutura sintática (períodos truncados, justaposição de orações por vírgula, ausência ou excesso de termos; para o nível 200 espera-se períodos complexos, com orações subordinadas e intercaladas) e os desvios de convenções da escrita (acentuação, ortografia, hífen, maiúsculas e minúsculas, translineação), gramaticais (regência, concordância, tempos e modos verbais, pontuação, paralelismos, pronomes, crase), de escolha de registro (informalidade, marcas de oralidade) e de escolha vocabular. O nível depende da frequência dos desvios e de quanto eles prejudicam a compreensão.',
    'Observe se há ponto de vista claro e texto dissertativo-argumentativo em prosa, com proposição, argumentação e conclusão; se o tema é abordado em todo o seu recorte (abordagem parcial do assunto mais amplo é tangenciamento); se há repertório sociocultural produtivo, isto é, informação, fato, citação ou experiência relacionados ao tema e usados como argumento (não apenas citados); e se há cópia de trechos dos textos motivadores. Muitas características de outro tipo textual (narração, descrição) rebaixam a nota; predominância de outro tipo textual anula a redação.',
    'Observe o projeto de texto (planejamento perceptível), a seleção de argumentos pertinentes ao ponto de vista, a relação de sentido entre as partes, a progressão sem repetições nem saltos temáticos, o desenvolvimento dos argumentos sem lacunas de sentido (por exemplos, definições, comparações, dados) e a autoria, isto é, ir além dos argumentos dos textos motivadores. Informações soltas, contraditórias ou irrelevantes rebaixam a nota.',
    'Observe a articulação entre frases, períodos e parágrafos com operadores argumentativos (adição, oposição, causa, consequência, conclusão), a referenciação (pronomes, advérbios, sinônimos, hiperônimos, expressões resumitivas), a paragrafação e a variedade dos recursos coesivos. Penalize conectivo que não estabelece a relação lógica pretendida, repetição de palavras sem recorrer aos recursos da língua e ausência de paragrafação. Não premie quantidade de conectivos nem uso artificial: vale a relação lógica adequada.',
    'Observe se há proposta de intervenção explícita (propor é diferente de constatar: "faltam investimentos em x" não é proposta, nem "se x for feito, y poderá ocorrer"), relacionada ao tema e articulada à discussão do texto. Uma proposta muito bem elaborada tem ação, agente social competente, meio ou modo de execução, efeito ou finalidade e algum detalhamento. Proposta vaga, genérica ou incompatível com a discussão rebaixa a nota. Proposta que desrespeite os direitos humanos (tortura, mutilação, execução sumária, "justiça com as próprias mãos", incitação à violência, discurso de ódio) recebe 0 na C5.'
  ];
  /* dicas de estudo por competência (a partir das recomendações da cartilha) */
  var DICAS = [
    'Releia procurando períodos truncados (ponto no meio de uma oração) e vírgula no lugar de ponto. Revise acentuação, concordância, regência, crase e pontuação, e troque marcas de oralidade por registro formal.',
    'Defenda um ponto de vista claro já na introdução e feche com conclusão. Aborde todos os elementos da frase temática, para não tangenciar, e use repertório sociocultural pertinente (fato, citação, obra) ligado ao argumento.',
    'Planeje antes de escrever: ponto de vista, argumentos e a ordem deles. Desenvolva cada argumento até não deixar lacunas de sentido e vá além dos textos motivadores.',
    'Ligue parágrafos e períodos com operadores que expressem a relação certa (causa, oposição, conclusão) e retome termos com pronomes, sinônimos e expressões resumitivas, sem repetir palavras nem empilhar conectivos.',
    'Escreva uma proposta explícita (não só constatação) com ação, agente, meio ou modo, finalidade e um detalhamento, ligada ao problema discutido e respeitando os direitos humanos.'
  ];
  function nivName(n) { return { 200: 'Excelente', 160: 'Bom', 120: 'Mediano', 80: 'Insuficiente', 40: 'Precário', 0: 'Nulo' }[n] || ''; }
  var TEMAS = {
    2025: 'Perspectivas acerca do envelhecimento na sociedade brasileira',
    2024: 'Desafios para a valorização da herança africana no Brasil',
    2023: 'Desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil',
    2022: 'Desafios para a valorização de comunidades e povos tradicionais no Brasil',
    2021: 'Invisibilidade e registro civil: garantia de acesso à cidadania no Brasil',
    2020: 'O estigma associado às doenças mentais na sociedade brasileira',
    2019: 'Democratização do acesso ao cinema no Brasil',
    2018: 'Manipulação do comportamento do usuário pelo controle de dados na internet',
    2017: 'Desafios para a formação educacional de surdos no Brasil',
    2016: 'Caminhos para combater a intolerância religiosa no Brasil',
    2015: 'A persistência da violência contra a mulher na sociedade brasileira',
    2014: 'Publicidade infantil em questão no Brasil',
    2013: 'Efeitos da implantação da Lei Seca no Brasil',
    2012: 'O movimento imigratório para o Brasil no século XXI',
    2011: 'Viver em rede no século XXI: os limites entre o público e o privado',
    2010: 'O trabalho na construção da dignidade humana',
    2009: 'O indivíduo frente à ética nacional'
  };
  function redPrompt(rec) {
    var r = rec.red || {}, n = redLines(r.text);
    return 'Você é avaliador(a) da redação do Enem, formado(a) em Letras, e vai corrigir o texto abaixo como a banca do Inep, seguindo a "A Redação do Enem 2026 · Cartilha do Participante". ' +
      'Cada competência recebe 0, 40, 80, 120, 160 ou 200 pontos (nota total de 0 a 1000). Para cada uma, escolha o nível cujo descritor melhor corresponde ao texto, sem inflar a nota nem rebaixá-la sem motivo, e justifique em 2 a 4 frases, citando trechos do texto e dizendo por que o texto está nesse nível e não no vizinho. A nota final real é a média de dois avaliadores; aqui você entrega uma estimativa.\n\n' +
      'ANULAÇÃO (nota 0 em todas as competências, "anulada": true) somente se houver: fuga total ao tema; texto que não é dissertativo-argumentativo (predominância de outro tipo textual, como narração ou poema); texto em branco ou de até 7 linhas (linhas copiadas dos textos motivadores não contam); impropérios, desenhos ou outra forma proposital de anulação; parte deliberadamente desconectada do tema (reflexão sobre a prova ou a própria escrita, bilhete à banca, mensagem política, de protesto ou religiosa e trechos de música, hino ou poema desarticulados da argumentação); identificação do autor no texto (nome, assinatura, rubrica); texto predominantemente em língua estrangeira; texto ilegível. O título é opcional e não é avaliado em nenhuma competência.\n\n' +
      'TANGENCIAMENTO: se o texto aborda só o assunto mais amplo e não o recorte do tema, marque "tangenciamento": true. Nesse caso a C2 fica em no máximo 40 e as competências C3 e C5 também ficam em no máximo 40.\n' +
      'DIREITOS HUMANOS: se a proposta de intervenção os desrespeitar, marque "desrespeito_direitos_humanos": true e dê 0 na C5.\n\n' +
      COMPS.map(function (c, i) {
        return 'COMPETÊNCIA ' + (i + 1) + ': ' + c + '.\nO que observar: ' + FOCO[i] + '\nNíveis:\n' +
          [5, 4, 3, 2, 1, 0].map(function (k) { return (k * 40) + ' pontos: ' + NIVEIS[i][k]; }).join('\n');
      }).join('\n\n') + '\n\n' +
      'Responda SOMENTE com um JSON válido, sem texto antes ou depois, neste formato (em "proposta_intervencao" escreva "ausente" no elemento que faltar; se a redação for anulada, todas as notas são 0 e "motivo_anulacao" explica o motivo):\n' +
      '{"anulada":false,"motivo_anulacao":"","tangenciamento":false,"desrespeito_direitos_humanos":false,' +
      '"competencias":[{"competencia":1,"nota":160,"justificativa":"..."},{"competencia":2,"nota":120,"justificativa":"..."},{"competencia":3,"nota":120,"justificativa":"..."},{"competencia":4,"nota":160,"justificativa":"..."},{"competencia":5,"nota":120,"justificativa":"..."}],' +
      '"nota_total":680,"proposta_intervencao":{"agente":"...","acao":"...","meio":"...","finalidade":"...","detalhamento":"..."},' +
      '"repertorio":["repertório sociocultural identificado e se foi produtivo"],"desvios":["trecho com o desvio → correção (tipo do desvio)"],' +
      '"pontos_fortes":["..."],"melhorias":["ações concretas para subir de nível, por competência"],"comentario_geral":"..."}\n\n' +
      'TEMA: ' + (r.theme || '(não informado)') + '\n\n' +
      (String(r.motiv || '').trim() ? 'PROPOSTA E TEXTOS MOTIVADORES (use para verificar tangenciamento ao tema e cópia de trechos):\n' + r.motiv + '\n\n' : '') +
      'TEXTO DO PARTICIPANTE (cerca de ' + n + ' linhas manuscritas, estimativa pelo número de caracteres):\n' + (r.text || '');
  }
  function redParse(txt) {
    var a = String(txt).indexOf('{'), b = String(txt).lastIndexOf('}'); if (a < 0 || b <= a) throw new Error('não encontrei o JSON na resposta');
    var j = JSON.parse(String(txt).slice(a, b + 1)), cs = j.competencias || j.competencies;
    if (!Array.isArray(cs) || cs.length !== 5) throw new Error('o JSON precisa ter as 5 competências');
    var comp = [], just = [], yes = function (v) { return v === true || /^(true|sim)$/i.test(String(v)); };
    cs.forEach(function (c) { var n = Math.round(Number(c.nota) / 40) * 40; if (!isFinite(n)) throw new Error('nota inválida'); comp.push(Math.min(200, Math.max(0, n))); just.push(String(c.justificativa || '')); });
    var anul = yes(j.anulada), tang = yes(j.tangenciamento), dh = yes(j.desrespeito_direitos_humanos);
    /* regras da cartilha aplicadas aqui, para não depender só da leitura do modelo */
    if (anul) comp = [0, 0, 0, 0, 0];
    else {
      if (tang) [1, 2, 4].forEach(function (i) { comp[i] = Math.min(comp[i], 40); });
      if (dh) comp[4] = 0;
    }
    var pi = j.proposta_intervencao, prop = null;
    if (pi && typeof pi === 'object') { prop = {}; ['agente', 'acao', 'meio', 'finalidade', 'detalhamento'].forEach(function (k) { prop[k] = String(pi[k] == null ? '' : pi[k]); }); }
    var arr = function (v) { return [].concat(v || []).map(String); };
    return { comp: comp, just: just, fortes: arr(j.pontos_fortes), melhorias: arr(j.melhorias), geral: String(j.comentario_geral || ''),
      desvios: arr(j.desvios), repertorio: arr(j.repertorio), proposta: prop, anulada: anul ? String(j.motivo_anulacao || 'Motivo não informado.') : '', tang: tang, dh: dh };
  }
  function redApply(rec, p, src) {
    rec.red = rec.red || {}; rec.red.comp = p.comp;
    rec.red.fb = { just: p.just || [], fortes: p.fortes || [], melhorias: p.melhorias || [], geral: p.geral || '', desvios: p.desvios || [], repertorio: p.repertorio || [], proposta: p.proposta || null, anulada: p.anulada || '', tang: !!p.tang, dh: !!p.dh };
    rec.red.src = src; rec.red.ts = Date.now(); save();
  }
  var temporaryKey = '';
  function apiKey() { return temporaryKey; }
  function clearLegacyKey() { try { localStorage.removeItem('estudos_anthropic_key'); } catch(e) {} }
  window.addEventListener('pagehide',function(){ temporaryKey=''; });
  async function redApi(rec) {
    var k = apiKey(); if (!k) throw new Error('cadastre a chave da API');
    var r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': k, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: 'claude-sonnet-5-5', max_tokens: 5000, messages: [{ role: 'user', content: redPrompt(rec) }] }) });
    if (r.status === 401) throw new Error('chave da API inválida');
    if (!r.ok) throw new Error('a API respondeu ' + r.status);
    var j = await r.json(); return (j.content || []).map(function (c) { return c.text || ''; }).join('');
  }

  /* ---------- páginas ---------- */
  function pageSim() {
    var rec = S.ui.simView ? simRec(S.ui.simView) : null;
    if (!rec) { S.ui.simView = null; return simHome(); }
    if (!SQ[rec.year]) { simEnsure(rec.year); return '<h1>Simulados</h1><div class="panel w"><div class="empty">Carregando a prova de ' + rec.year + '…</div>' + (SIMX.err ? '<div class="err">' + esc(SIMX.err) + '</div><div class="mact"><button class="btn ghost" data-sm="back">Voltar</button></div>' : '') + '</div>'; }
    return rec.status === 'done' ? simResult(rec) : simTake(rec);
  }
  function chips(rec) {
    var A = (rec.res && rec.res.areas) || {};
    return ['LC', 'CH', 'CN', 'MT'].filter(function (a) { return A[a]; }).map(function (a) {
      return '<span class="tag smc" style="--c:var(' + SAR[a].v + ')">' + SAR[a].s + ' ' + A[a].ok + '/' + A[a].tot + (A[a].score != null ? ' · ' + Math.round(A[a].score) : '') + '</span>';
    }).join('');
  }
  function simHome() {
    var pf = S.ui.simPref || { y: 0, d: 'all', l: 'ingles' }, ys = SIMX.years || YFALL, L = SIM().list.slice().reverse();
    if (!SIMX.years && !SIMX.yl) { SIMX.yl = true; simYears().then(function () { SIMX.yl = false; if (S.ui.page === 'sim' && !S.ui.simView && !$('#sm-year:focus')) render(); }); }
    var tri = TRID ? Object.keys(TRID.years).sort() : null; if (!TRID) triGet().then(function () { if (S.ui.page === 'sim') render(); });
    var run = L.filter(function (r) { return r.status === 'run'; }), done = L.filter(function (r) { return r.status === 'done'; });
    var row = function (r) {
      var m = simMedia(r), rs = r.status === 'run';
      return '<div class="panel w smi"><div class="smih"><div><b class="disp">' + esc(simTitle(r)) + '</b><div class="muted" style="font-size:12px">' + dmy(r.date) + (rs ? ' · ' + Object.keys(r.ans).length + ' respondidas' : '') + '</div></div>' +
        (m ? '<div class="smm"><span class="muted">Média</span><b>' + Math.round(m.v) + '</b></div>' : '') + '</div>' + (rs ? '' : '<div class="row" style="gap:6px;margin:8px 0">' + chips(r) + (redTotal(r) != null ? '<span class="tag smc" style="--c:var(--s5)">Redação ' + redTotal(r) + '</span>' : '') + '</div>') +
        '<div class="row"><button class="btn sm" data-sm="open" data-id="' + r.id + '">' + (rs ? 'Continuar' : 'Ver resultado') + '</button><button class="btn sm ghost" data-sm="askdel" data-id="' + r.id + '">Excluir</button></div></div>';
    };
    return '<h1>Simulados</h1><div class="panel w"><h3 style="margin:0 0 10px">Novo simulado do ENEM</h3><div class="fgrid">' +
      '<div><label class="f">Ano da prova</label><select class="inp" id="sm-year">' + ys.map(function (y) { return '<option' + ((pf.y || ys[0]) === y ? ' selected' : '') + '>' + y + '</option>'; }).join('') + '</select></div>' +
      '<div><label class="f">Aplicação</label><select class="inp" id="sm-days">' + opts([['all', 'Os dois dias'], ['1', 'Dia 1'], ['2', 'Dia 2']], pf.d) + '</select></div>' +
      '<div><label class="f">Língua estrangeira</label><select class="inp" id="sm-lang">' + opts([['ingles', 'Inglês'], ['espanhol', 'Espanhol']], pf.l) + '</select></div></div>' +
      '<p class="muted" style="font-size:12px;margin:10px 0 0">Cada dia tem 90 questões objetivas (45 por área). A redação acompanha o dia de Linguagens. As provas vêm de api.enem.dev e ficam salvas no aparelho.</p>' +
      '<div class="row" style="margin-top:12px"><button class="btn" data-sm="start"' + (SIMX.busy ? ' disabled' : '') + '>Iniciar simulado</button></div>' +
      '<div class="muted" id="sm-status" style="font-size:12px;margin-top:8px">' + esc(SIMX.busy ? 'Preparando…' : '') + '</div>' + (SIMX.err ? '<div class="err">' + esc(SIMX.err) + '</div>' : '') + '</div>' +
      '<div class="panel w smtri"><h3 style="margin:0 0 6px">Parâmetros da TRI (INEP)</h3><p class="muted" style="font-size:12px;margin:0 0 10px">A nota por TRI usa os parâmetros a, b e c de cada questão, publicados pelo INEP. Importe uma vez o arquivo <b>ITENS_PROVA_AAAA.csv</b> de cada ano que for usar. Sem ele o simulado mostra os acertos, mas a TRI fica em “—”.</p>' +
      '<div class="row" style="gap:6px">' + (tri && tri.length ? tri.map(function (y) { return '<span class="tag imp-baixa">' + y + ' · ' + TRID.years[y].rows.length + ' itens</span>'; }).join('') : '<span class="muted" style="font-size:12px">Nenhum ano importado.</span>') + '</div>' +
      '<div class="row" style="margin-top:10px"><button class="btn sm" data-sm="triimp">Importar CSV do INEP</button><input type="file" id="sm-tri-file" accept=".csv,.txt,text/csv" multiple hidden></div>' +
      (SIMX.msg ? '<div class="muted" style="font-size:12px;margin-top:8px">' + esc(SIMX.msg) + '</div>' : '') +
      '<details class="mdet" style="margin-top:10px"><summary>Onde encontrar o arquivo</summary><p class="muted" style="font-size:12px;margin:6px 0 0">No portal do INEP, em Microdados do ENEM, baixe o ZIP do ano. Dentro da pasta DADOS fica o ITENS_PROVA_AAAA.csv, que é pequeno: extraia só ele. Pode selecionar vários anos de uma vez. Mantenha o ano no nome do arquivo.</p></details></div>' +
      (run.length ? '<h2>Em andamento</h2>' + run.map(row).join('') : '') +
      '<h2>Concluídos</h2>' + (done.length ? done.map(row).join('') : '<div class="empty">Nenhum simulado concluído. Inicie o primeiro acima.</div>');
  }
  function simTake(rec) {
    var all = simQs(rec), areas = simAreas(rec, all), hasR = simHasRed(rec), T = TABS(), U = S.ui;
    var tabs = areas.map(function (a) { return [a, SAR[a].s]; }).concat(hasR ? [['RED', 'Redação']] : []);
    if (!tabs.some(function (t) { return t[0] === T.simA; })) T.simA = tabs[0][0];
    if (U.simAP !== T.simA) { U.simAP = T.simA; U.simN = 0; }
    var cur = T.simA, nA = Object.keys(rec.ans).length, body;
    if (cur === 'RED') body = simRedEdit(rec);
    else {
      var list = all.filter(function (q) { return q.a === cur; }), n = Math.min(Math.max(0, U.simN || 0), list.length - 1), q = list[n];
      var nav = list.map(function (x, k) { return '<button class="smn' + (rec.ans[x.id] ? ' d' : '') + (k === n ? ' on' : '') + '" data-sm="go" data-n="' + k + '">' + (k + 1) + '</button>'; }).join('');
      body = '<div class="smnav">' + nav + '</div><div class="panel w"><div class="row"><span class="tag" style="background:var(' + SAR[cur].v + ');color:var(--on' + SAR[cur].v.slice(1) + ')">' + SAR[cur].s + ' · questão ' + (n + 1) + ' de ' + list.length + '</span><span class="muted" style="font-size:11px">nº ' + q.i + ' da prova</span></div>' +
        (q.t ? '<div class="qtx"><b>' + qhtml(q.t) + '</b></div>' : '') + '<div class="qtx">' + qhtml(q.x) + '</div>' + (q.n ? '<div class="qtx"><b>' + qhtml(q.n) + '</b></div>' : '') +
        q.al.map(function (al) { return '<button class="qalt' + (rec.ans[q.id] === al.l ? ' sel' : '') + '" data-sm="pick" data-id="' + esc(q.id) + '" data-l="' + esc(al.l) + '"><b>' + esc(al.l) + '</b>' + qhtml(al.t) + (/^https:/.test(al.f) ? '<img loading="lazy" src="' + esc(al.f) + '" alt="">' : '') + '</button>'; }).join('') +
        '<div class="row" style="justify-content:space-between;margin-top:12px"><button class="btn ghost sm" data-sm="prev"' + (n === 0 ? ' disabled' : '') + '>Anterior</button>' +
        (rec.ans[q.id] ? '<button class="btn ghost sm" data-sm="clear" data-id="' + esc(q.id) + '">Limpar resposta</button>' : '') + '<button class="btn sm" data-sm="next"' + (n >= list.length - 1 ? ' disabled' : '') + '>Próxima</button></div></div>';
    }
    return '<h1>' + esc(simTitle(rec)) + '</h1><div class="panel w smbar"><div class="row" style="justify-content:space-between"><div><b class="disp" id="sm-cnt">' + nA + ' de ' + all.length + '</b><span class="muted"> respondidas</span></div>' +
      '<div class="smtm" id="sm-timer">' + hms(rec.sec || 0) + '</div></div><div class="bar" style="margin-top:8px"><i style="width:' + (all.length ? Math.round(nA / all.length * 100) : 0) + '%"></i></div></div>' +
      segHTML('simA', tabs) + body + '<div class="row" style="margin-top:14px"><button class="btn" data-sm="askfinish">Finalizar simulado</button><button class="btn ghost" data-sm="back">Salvar e sair</button></div>';
  }
  function words(t) { t = String(t || '').trim(); return t ? t.split(/\s+/).length : 0; }
  function redLines(t) { return Math.ceil(String(t || '').length / 80); }
  function redWarn(t) {
    var n = redLines(t); if (!String(t || '').trim()) return '';
    return n < 7 ? ' · abaixo do mínimo de 7 linhas (a banca zera a redação)' : (n > 30 ? ' · passou de 30 linhas (a folha oficial tem 30)' : '');
  }
  function redCount(t) { var c = String(t || '').length; return words(t) + ' palavras · ' + c + ' caracteres · cerca de ' + redLines(t) + ' linhas' + redWarn(t); }
  function simRedEdit(rec) {
    var r = rec.red = rec.red || { theme: '', text: '' };
    return '<div class="panel w"><h3 style="margin:0 0 8px">Redação</h3><label class="f">Tema da proposta</label><input class="inp" id="sm-rtheme" maxlength="200" value="' + esc(r.theme) + '" placeholder="Cole aqui o tema do ENEM ' + rec.year + '">' +
      '<label class="f" style="margin-top:10px">Seu texto dissertativo-argumentativo</label><textarea class="inp smrt" id="sm-rt" rows="16" placeholder="Escreva entre 7 e 30 linhas. A correção por competências fica disponível ao finalizar o simulado.">' + esc(r.text) + '</textarea>' +
      '<div class="muted" id="sm-rc" style="font-size:12px;margin-top:6px">' + redCount(r.text) + '</div></div>';
  }
  function redBlock(rec) {
    var r = rec.red || {}, rt = redTotal(rec);
    var head = '<h2>Redação</h2><div class="panel w">';
    if (!String(r.text || '').trim() && rt == null) return head + '<div class="empty">Você não escreveu a redação neste simulado. Ela não entra na média.</div><div class="row" style="justify-content:center"><button class="btn sm" data-sm="rededit">Escrever agora</button></div></div>';
    var txt = '<div class="smrtx">' + esc(r.text || '').replace(/\n/g, '<br>') + '</div><div class="muted" style="font-size:12px;margin:6px 0 10px">' + (r.theme ? 'Tema: ' + esc(r.theme) + ' · ' : '') + redCount(r.text) + '</div>';
    if (rt == null) {
      return head + txt + '<p class="muted" style="font-size:12px;margin:0 0 8px">A banca do ENEM usa duas correções humanas. Aqui a nota é uma estimativa por competência.</p>' +
        '<div class="row" style="gap:8px"><button class="btn sm" data-sm="redcopy">Copiar pedido para o Claude</button><button class="btn sm ghost" data-sm="redpaste">Colar a correção</button>' +
        (apiKey() ? '<button class="btn sm ghost" data-sm="redapi">Corrigir pela API</button>' : '') + '<button class="btn sm ghost" data-sm="redmanual">Lançar notas</button><button class="btn sm ghost" data-sm="rededit">Editar texto</button></div>' + redKeyBox() + '</div>';
    }
    return head + redResultHTML(rec) +
      '<details class="mdet" style="margin-top:8px"><summary>Ver meu texto</summary>' + txt + '</details><div class="row"><button class="btn sm ghost" data-sm="redclear">Refazer a correção</button></div></div>';
  }
  function redKeyBox() {
    return '<details class="mdet" style="margin-top:12px"><summary>Correção automática pela API (opcional)</summary><p class="muted" style="font-size:12px;margin:6px 0">Cole uma chave da API da Anthropic para corrigir sem sair do app. O uso é cobrado na sua conta da Anthropic. A chave vale até recarregar ou sair da página. Ao ativar ou remover, a chave antiga salva no navegador será apagada.</p>' +
      '<div class="row"><input class="inp" type="password" id="sm-key" placeholder="sk-ant-…" autocomplete="off" style="flex:1;min-width:180px"><button class="btn sm" data-sm="keysave">Usar nesta sessão</button>' + '<button class="btn sm ghost" data-sm="keyclear">Remover chave</button>' + '</div></details>';
  }
  /* resultado da correção: usado na tela do simulado e na aba Redações */
  function redResultHTML(rec) {
    var r = rec.red, rt = redTotal(rec), fb = r.fb || {}, h;
    h = '<div class="smrtot"><b>' + rt + '</b><span class="muted"> / 1000' + (r.src ? ' · ' + ({ claude: 'corrigida pelo Claude', api: 'corrigida pela API', manual: 'notas lançadas por você' }[r.src] || '') : '') + '</span></div>';
    if (fb.anulada) h += '<div class="panel smwarn"><b>Redação anulada (nota 0).</b> ' + esc(fb.anulada) + '</div>';
    else {
      if (fb.tang) h += '<div class="panel smwarn"><b>Tangenciamento ao tema.</b> Pela matriz, C2, C3 e C5 ficam limitadas a 40 pontos.</div>';
      if (fb.dh) h += '<div class="panel smwarn"><b>Proposta que desrespeita os direitos humanos.</b> A C5 recebe nota 0.</div>';
    }
    h += r.comp.map(function (c, i) {
      return '<div class="smcomp"><div class="row" style="justify-content:space-between"><span>' + SHORTC[i] + ' <span class="rdnv">' + nivName(c) + '</span></span><b>' + c + '</b></div><div class="bar"><i style="width:' + c / 2 + '%;background:var(--s' + (i + 1) + ')"></i></div>' +
        '<div class="smdesc">' + esc(NIVEIS[i][Math.round(c / 40)]) + '</div>' +
        (fb.just && fb.just[i] ? '<div class="muted" style="font-size:12px;margin-top:4px">' + esc(fb.just[i]) + '</div>' : '') + '</div>';
    }).join('');
    var P = fb.proposta;
    if (P) h += '<b style="font-size:13px">Proposta de intervenção</b><ul class="smul">' + [['agente', 'Agente'], ['acao', 'Ação'], ['meio', 'Meio'], ['finalidade', 'Finalidade'], ['detalhamento', 'Detalhamento']].map(function (k) {
      var v = P[k[0]], no = !v || /^ausente/i.test(v); return '<li><b>' + k[1] + ':</b> ' + (no ? '<span class="muted">não identificado</span>' : esc(v)) + '</li>';
    }).join('') + '</ul>';
    return h + (fb.geral ? '<p style="font-size:13px">' + esc(fb.geral) + '</p>' : '') +
      (fb.fortes && fb.fortes.length ? '<b style="font-size:13px">Pontos fortes</b><ul class="smul">' + fb.fortes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      (fb.melhorias && fb.melhorias.length ? '<b style="font-size:13px">Para melhorar</b><ul class="smul">' + fb.melhorias.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      (fb.repertorio && fb.repertorio.length ? '<details class="mdet"><summary>Repertório identificado</summary><ul class="smul">' + fb.repertorio.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></details>' : '') +
      (fb.desvios && fb.desvios.length ? '<details class="mdet"><summary>Desvios apontados (C1)</summary><ul class="smul">' + fb.desvios.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></details>' : '');
  }
  function redActions(rec) {
    var k = apiKey();
    return '<div class="row" style="gap:8px">' + (k ? '<button class="btn sm" data-sm="redapi">Corrigir pela API</button>' : '') +
      '<button class="btn sm' + (k ? ' ghost' : '') + '" data-sm="redcopy">Copiar pedido para o Claude</button><button class="btn sm ghost" data-sm="redpaste">Colar a correção</button><button class="btn sm ghost" data-sm="redmanual">Lançar notas</button></div>' + redKeyBox();
  }

  /* ---------- aba Redações: redações avulsas, a qualquer momento ---------- */
  function RD() { return S.red || (S.red = { list: [] }); }
  function redRec(id) { return RD().list.filter(function (x) { return x.id === id; })[0]; }
  function pageRed() {
    var rec = S.ui.redView ? redRec(S.ui.redView) : null;
    if (!rec) { S.ui.redView = null; return redHome(); }
    return redOne(rec);
  }
  function redHome() {
    var L = RD().list.slice().sort(function (a, b) { return (b.created || 0) - (a.created || 0); }), G = essays();
    var dr = L.filter(function (r) { return redTotal(r) == null; }), dn = L.filter(function (r) { return redTotal(r) != null; });
    var row = function (r) {
      var rt = redTotal(r), t = r.red || {};
      return '<div class="panel w smi"><div class="smih"><div><b class="disp">' + esc(t.theme || 'Sem tema') + '</b><div class="muted" style="font-size:12px">' + dmy(r.date) + ' · ' + words(t.text) + ' palavras</div></div>' +
        (rt != null ? '<div class="smm"><span class="muted">Nota</span><b>' + rt + '</b></div>' : '') + '</div>' +
        (rt != null ? '<div class="row" style="gap:6px;margin:8px 0">' + t.comp.map(function (c, i) { return '<span class="tag smc" style="--c:var(--s' + (i + 1) + ')">C' + (i + 1) + ' ' + c + '</span>'; }).join('') + '</div>' : '') +
        '<div class="row"><button class="btn sm" data-rd="open" data-id="' + r.id + '">' + (rt != null ? 'Ver correção' : 'Continuar') + '</button><button class="btn sm ghost" data-rd="askdel" data-id="' + r.id + '">Excluir</button></div></div>';
    };
    var tiles = '';
    if (G.length) {
      var tot = G.map(function (x) { return redTotal(x.rec); });
      tiles = '<div class="tiles" style="margin-top:12px"><div class="tile t-blue"><div class="l">Corrigidas</div><div class="v">' + G.length + '</div></div><div class="tile t-pink"><div class="l">Última nota</div><div class="v">' + tot[tot.length - 1] + '</div></div>' +
        '<div class="tile t-yellow"><div class="l">Melhor nota</div><div class="v">' + Math.max.apply(0, tot) + '</div></div></div>';
    }
    return '<h1>Redações</h1><div class="panel w"><h3 style="margin:0 0 6px">Escreva e corrija quando quiser</h3>' +
      '<p class="muted" style="font-size:12.5px;margin:0 0 12px">Aqui as redações ficam fora dos simulados. A correção segue as 5 competências e os níveis da cartilha do Enem 2026, e as notas entram em Análise › Redações, com a evolução ao longo do tempo. As redações feitas dentro de um simulado também aparecem lá.</p>' +
      '<div class="row"><button class="btn" data-rd="new">Nova redação</button></div></div>' + tiles +
      (dr.length ? '<h2>Rascunhos</h2>' + dr.map(row).join('') : '') +
      '<h2>Corrigidas</h2>' + (dn.length ? dn.map(row).join('') : '<div class="empty">Nenhuma redação avulsa corrigida ainda. Comece uma nova acima.</div>');
  }
  function redOne(rec) {
    var r = rec.red = rec.red || { theme: '', text: '' }, done = redTotal(rec) != null;
    var top = '<h1>Redação</h1><div class="row" style="margin:-6px 0 12px"><span class="muted" style="font-size:12px">' + dmy(rec.date) + '</span><span class="spacer"></span><button class="btn sm ghost" data-rd="back">Voltar</button></div>';
    if (done) {
      return top + '<div class="panel w">' + (r.theme ? '<div class="muted" style="font-size:12.5px;margin-bottom:8px">Tema: ' + esc(r.theme) + '</div>' : '') + redResultHTML(rec) +
        '<details class="mdet" style="margin-top:8px"><summary>Ver meu texto</summary><div class="smrtx">' + esc(r.text || '').replace(/\n/g, '<br>') + '</div><div class="muted" style="font-size:12px;margin-top:6px">' + redCount(r.text) + '</div></details>' +
        '<div class="row" style="margin-top:12px;gap:8px"><button class="btn sm" data-rd="rewrite">Reescrever em nova versão</button><button class="btn sm ghost" data-sm="redclear">Editar e corrigir de novo</button><button class="btn sm ghost" data-rd="askdel" data-id="' + rec.id + '">Excluir</button></div>' +
        '<p class="muted" style="font-size:11.5px;margin:8px 0 0">“Reescrever” guarda esta correção e abre uma cópia do texto para você melhorar, assim a evolução aparece na análise. “Editar e corrigir de novo” apaga a correção atual.</p></div>';
    }
    var ys = Object.keys(TEMAS).sort().reverse();
    return top + '<div class="panel w"><label class="f">Tema da proposta</label><input class="inp" id="rd-rtheme" maxlength="200" value="' + esc(r.theme) + '" placeholder="Cole a frase temática da proposta">' +
      '<label class="f" style="margin-top:8px">Ou treine um tema de uma edição anterior</label><select class="inp" id="rd-tpick"><option value="">Escolher tema do Enem…</option>' + ys.map(function (y) { return '<option value="' + y + '">' + y + ' · ' + esc(TEMAS[y]) + '</option>'; }).join('') + '</select>' +
      '<details class="mdet" style="margin-top:10px"' + (String(r.motiv || '').trim() ? ' open' : '') + '><summary>Textos motivadores da proposta (opcional)</summary><p class="muted" style="font-size:12px;margin:6px 0">Cole a proposta e os textos motivadores. Ajuda a correção a perceber tangenciamento ao tema e cópia de trechos.</p><textarea class="inp" id="rd-rm" rows="6">' + esc(r.motiv || '') + '</textarea></details>' +
      '<label class="f" style="margin-top:10px">Seu texto dissertativo-argumentativo</label><textarea class="inp smrt" id="rd-rt" rows="18" placeholder="Escreva de 7 a 30 linhas: introdução com ponto de vista, desenvolvimento com argumentos e repertório, e conclusão com proposta de intervenção (ação, agente, meio, finalidade e detalhamento).">' + esc(r.text) + '</textarea>' +
      '<div class="muted" id="rd-rc" style="font-size:12px;margin:6px 0 12px">' + redCount(r.text) + '</div>' + redActions(rec) +
      '<div class="row" style="margin-top:10px"><button class="btn sm ghost" data-rd="askdel" data-id="' + rec.id + '">Excluir rascunho</button></div></div>';
  }
  function essays() {
    var out = [];
    SIM().list.forEach(function (r) { if (r.red && r.red.comp) out.push({ id: r.id, kind: 'sim', rec: r, date: r.date, ts: r.red.ts || r.created || 0, title: simTitle(r) }); });
    RD().list.forEach(function (r) { if (r.red && r.red.comp) out.push({ id: r.id, kind: 'solo', rec: r, date: r.date, ts: r.red.ts || r.created || 0, title: r.red.theme || 'Redação avulsa' }); });
    return out.sort(function (a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : a.ts - b.ts); });
  }
  function simResult(rec) {
    var res = rec.res || { areas: {} }, A = res.areas, m = simMedia(rec), U = S.ui, rv = U.simRv = U.simRv || { a: 'ALL', w: true, lim: 10 }, all = simQs(rec), rt = redTotal(rec);
    var tiles = '<div class="tiles" style="margin-top:0"><div class="tile t-mint"><div class="l">Média das notas</div><div class="v">' + (m ? Math.round(m.v) : '—') + '</div><span class="s">' + (m ? m.n + ' nota' + (m.n > 1 ? 's' : '') + ' na média' : 'sem TRI nem redação') + '</span></div>' +
      '<div class="tile t-blue"><div class="l">Acertos</div><div class="v">' + Object.keys(A).reduce(function (s, a) { return s + A[a].ok; }, 0) + '/' + Object.keys(A).reduce(function (s, a) { return s + A[a].tot; }, 0) + '</div><span class="s">' + Math.round(((rec.sec || 0) / 60)) + ' min de prova</span></div>' +
      (simHasRed(rec) ? '<div class="tile t-pink"><div class="l">Redação</div><div class="v">' + (rt == null ? '—' : rt) + '</div><span class="s">' + (rt == null ? 'aguardando correção' : 'de 1000') + '</span></div>' : '') + '</div>';
    var tb = Object.keys(A).map(function (a) {
      var r = A[a];
      return '<div class="panel w smarea"><div class="row" style="justify-content:space-between"><b class="disp" style="color:var(' + SAR[a].v + ')">' + SAR[a].n + '</b><span class="smsc">' + (r.score != null ? '<b>' + Math.round(r.score) + '</b><small> ± ' + Math.round(r.ep) + '</small>' : '<b>—</b>') + '</span></div>' +
        '<div class="row" style="justify-content:space-between;margin:6px 0 4px"><span><b style="font-size:18px">' + r.ok + '</b> acertos de ' + r.tot + '</span><span class="muted" style="font-size:12px">' + r.blank + ' em branco' + (r.np != null && r.np < r.tot ? ' · TRI com ' + r.np + ' itens' : '') + '</span></div><div class="bar"><i style="width:' + (r.tot ? Math.round(r.ok / r.tot * 100) : 0) + '%;background:var(' + SAR[a].v + ')"></i></div></div>';
    }).join('');
    var warn = res.why ? '<div class="panel w smwarn"><b>TRI indisponível.</b> ' + esc(res.why) + ' <button class="btn sm ghost" data-sm="back">Ir para importação</button></div>' : '';
    var rl = all.filter(function (q) { return (rv.a === 'ALL' || q.a === rv.a) && (!rv.w || rec.ans[q.id] !== q.k); });
    var rev = rl.slice(0, rv.lim).map(function (q) {
      var u = rec.ans[q.id];
      return '<div class="panel w" style="margin-bottom:10px"><div class="row"><span class="tag" style="background:var(' + SAR[q.a].v + ');color:var(--on' + SAR[q.a].v.slice(1) + ')">' + SAR[q.a].s + ' · nº ' + q.i + '</span><span class="tag ' + (u === q.k ? 'imp-baixa' : 'imp-alta') + '">' + (u === q.k ? 'Acertou' : (u ? 'Errou' : 'Em branco') + ' · gabarito ' + esc(q.k)) + '</span></div>' +
        (q.t ? '<div class="qtx"><b>' + qhtml(q.t) + '</b></div>' : '') + '<div class="qtx">' + qhtml(q.x) + '</div>' + (q.n ? '<div class="qtx"><b>' + qhtml(q.n) + '</b></div>' : '') +
        q.al.map(function (al) { return '<div class="qalt ' + (al.l === q.k ? 'ok' : (al.l === u ? 'no' : '')) + '"><b>' + esc(al.l) + '</b>' + qhtml(al.t) + (/^https:/.test(al.f) ? '<img loading="lazy" src="' + esc(al.f) + '" alt="">' : '') + '</div>'; }).join('') + '</div>';
    }).join('');
    return '<h1>' + esc(simTitle(rec)) + '</h1><div class="row" style="margin:-6px 0 12px"><span class="muted" style="font-size:12px">' + dmy(rec.date) + '</span><span class="spacer"></span><button class="btn sm ghost" data-sm="back">Voltar</button><button class="btn sm ghost" data-sm="recalc">Recalcular</button></div>' +
      tiles + warn + tb + (simHasRed(rec) ? redBlock(rec) : '') +
      '<details class="mdet panel w" style="margin-top:14px"><summary>Como a nota é calculada</summary><p class="muted" style="font-size:12.5px;margin:6px 0 0">Cada área usa o modelo logístico de 3 parâmetros do INEP, com os valores a, b e c de cada questão, e estima a proficiência por EAP. A nota é 500 + 100 × θ. Questões em branco contam como erro e questões anuladas ficam de fora. ' +
      'É uma estimativa: o INEP calibra a escala com a população de cada edição, então a nota oficial pode diferir um pouco. O valor depois do ± é o erro-padrão da estimativa. A média soma as áreas com TRI e a redação, quando existem.</p></details>' +
      '<h2>Revisão das questões</h2><div class="row" style="gap:8px;margin-bottom:10px"><select class="inp" id="sm-rva" style="max-width:200px">' + opts([['ALL', 'Todas as áreas']].concat(Object.keys(A).map(function (a) { return [a, SAR[a].s]; })), rv.a) + '</select>' +
      '<label class="row" style="gap:6px"><input type="checkbox" id="sm-rvw"' + (rv.w ? ' checked' : '') + '> só erradas e em branco</label></div>' +
      (rev || '<div class="empty">Nenhuma questão neste filtro.</div>') + (rl.length > rv.lim ? '<div class="row" style="justify-content:center"><button class="btn ghost" data-sm="rvmore">Mostrar mais (' + (rl.length - rv.lim) + ')</button></div>' : '');
  }

  /* ---------- análise: tabela e gráficos de evolução ---------- */
  function simDone() { return SIM().list.filter(function (r) { return r.status === 'done' && r.res; }).sort(function (a, b) { return (a.finished || 0) - (b.finished || 0); }); }
  function niceTicks(lo, hi, st) { var t = []; for (var v = lo; v <= hi + 1e-9; v += st) t.push(v); return t; }
  function vzLine(id, labels, series, o) {
    var W = 400, H = 250, ml = 34, mr = 30, mt = 12, mb = 28, w = W - ml - mr, h = H - mt - mb, n = labels.length, vals = [];
    series.forEach(function (s) { s.v.forEach(function (x) { if (x != null) vals.push(x); }); });
    if (!vals.length) return '<div class="empty">Sem dados para este gráfico ainda.</div>';
    var lo = o.min != null ? o.min : Math.floor((Math.min.apply(0, vals) - 30) / 100) * 100, hi = o.max != null ? o.max : Math.ceil((Math.max.apply(0, vals) + 30) / 100) * 100, st = o.step || (hi - lo <= 300 ? 50 : 100);
    var X = function (i) { return ml + (n === 1 ? w / 2 : i * w / (n - 1)); }, Y = function (v) { return mt + h - (v - lo) / (hi - lo) * h; }, g = '';
    niceTicks(lo, hi, st).forEach(function (t) { g += '<line class="vzg" x1="' + ml + '" x2="' + (W - mr) + '" y1="' + Y(t) + '" y2="' + Y(t) + '"/><text class="vzt" x="' + (ml - 6) + '" y="' + (Y(t) + 4) + '" text-anchor="end">' + t + '</text>'; });
    var step = Math.ceil(n / 5);
    labels.forEach(function (l, i) { if (i % step === 0 || i === n - 1) g += '<text class="vzt" x="' + X(i) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(l) + '</text>'; });
    var lbl = [];
    series.forEach(function (s) {
      var d = '', pen = false, last = -1;
      s.v.forEach(function (x, i) { if (x == null) { pen = false; return; } d += (pen ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(x).toFixed(1); pen = true; last = i; });
      g += '<path d="' + d + '" fill="none" stroke="' + s.c + '" stroke-width="' + (s.m ? 2.5 : 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (s.d ? ' stroke-dasharray="6 5"' : '') + '/>';
      s.v.forEach(function (x, i) { if (x != null) g += '<circle class="vzp" cx="' + X(i).toFixed(1) + '" cy="' + Y(x).toFixed(1) + '" r="4" fill="' + s.c + '"/>'; });
      if (last >= 0) { var ly = Y(s.v[last]), lx = X(last); if (!lbl.some(function (q) { return Math.abs(q[0] - lx) < 30 && Math.abs(q[1] - ly) < 12; })) { lbl.push([lx, ly]); g += '<text class="vzl2" x="' + (lx + 8) + '" y="' + (ly + 4) + '">' + esc(s.code) + '</text>'; } }
    });
    g += '<line class="vz-cross" x1="0" x2="0" y1="' + mt + '" y2="' + (mt + h) + '" style="display:none"/>';
    var bw = n === 1 ? w : w / (n - 1);
    labels.forEach(function (l, i) { g += '<rect class="vz-hit" data-i="' + i + '" x="' + (X(i) - bw / 2) + '" y="' + mt + '" width="' + bw + '" height="' + h + '" fill="transparent"/>'; });
    VZD[id] = { labels: labels, series: series, W: W, xs: labels.map(function (l, i) { return X(i); }), fmt: o.fmt || function (v) { return Math.round(v); } };
    var leg = series.map(function (s) { return '<span class="vzlg"><i style="background:' + s.c + (s.d ? ';height:0;border-top:2px dashed ' + s.c + ';background:none' : '') + '"></i>' + esc(s.n) + '</span>'; }).join('');
    return '<div class="vz" id="' + id + '"><div class="vzleg">' + leg + '</div><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.title) + '">' + g + '</svg><div class="vz-tip"></div></div>';
  }
  function pageSimAnalysis() {
    var L = simDone();
    if (!L.length) return '<div class="panel w"><div class="empty">Ainda não há simulados concluídos. Termine um simulado para ver as notas e a evolução aqui.</div><div class="row" style="justify-content:center"><button class="btn" data-a="nav" data-p="sim">Fazer um simulado</button></div></div>';
    var last = L[L.length - 1], best = 0, redL = null, mL = simMedia(last);
    L.forEach(function (r) { var m = simMedia(r); if (m && m.v > best) best = m.v; if (redTotal(r) != null) redL = redTotal(r); });
    var lb = L.map(function (r) { return dmy(r.date).slice(0, 5); }), nm = L.map(function (r) { return simTitle(r) + ' · ' + dmy(r.date); });
    var acs = ['LC', 'CH', 'CN', 'MT'].map(function (a, i) { return { n: SAR[a].s, code: a, c: 'var(--s' + (i + 1) + ')', v: L.map(function (r) { var x = r.res.areas[a]; return x ? x.ok : null; }) }; }).filter(function (s) { return s.v.some(function (x) { return x != null; }); });
    var prs = ['LC', 'CH', 'CN', 'MT'].map(function (a, i) { return { n: SAR[a].s, code: a, c: 'var(--s' + (i + 1) + ')', v: L.map(function (r) { var x = r.res.areas[a]; return x && x.score != null ? x.score : null; }) }; }).filter(function (s) { return s.v.some(function (x) { return x != null; }); });
    prs.push({ n: 'Redação', code: 'RED', c: 'var(--s5)', v: L.map(function (r) { return redTotal(r); }) });
    prs.push({ n: 'Média', code: 'MÉD', c: 'var(--vzink)', d: true, m: true, v: L.map(function (r) { var m = simMedia(r); return m ? m.v : null; }) });
    prs = prs.filter(function (s) { return s.v.some(function (x) { return x != null; }); });
    VZN = nm;
    var cell = function (r, a) { var x = r.res.areas[a]; return x ? '<td><b>' + (x.score != null ? Math.round(x.score) : '—') + '</b><small>' + x.ok + '/' + x.tot + '</small></td>' : '<td class="muted">—</td>'; };
    var rows = L.slice().reverse().map(function (r) {
      var m = simMedia(r), rt = redTotal(r);
      return '<tr data-sm="open" data-id="' + r.id + '" class="smrow"><td><b>' + esc(simTitle(r)) + '</b><small>' + dmy(r.date) + '</small></td>' + cell(r, 'LC') + cell(r, 'CH') + cell(r, 'CN') + cell(r, 'MT') + '<td>' + (rt != null ? '<b>' + rt + '</b>' : '<span class="muted">—</span>') + '</td><td>' + (m ? '<b>' + Math.round(m.v) + '</b>' : '<span class="muted">—</span>') + '</td></tr>';
    }).join('');
    return '<div class="tiles" style="margin-top:0"><div class="tile t-blue"><div class="l">Simulados feitos</div><div class="v">' + L.length + '</div></div><div class="tile t-mint"><div class="l">Média do último</div><div class="v">' + (mL ? Math.round(mL.v) : '—') + '</div></div>' +
      '<div class="tile t-yellow"><div class="l">Melhor média</div><div class="v">' + (best ? Math.round(best) : '—') + '</div></div><div class="tile t-pink"><div class="l">Última redação</div><div class="v">' + (redL != null ? redL : '—') + '</div></div></div>' +
      '<h2>Evolução dos acertos</h2><div class="panel w">' + vzLine('vz-ac', lb, acs, { min: 0, max: 45, step: 15, title: 'Acertos por área em cada simulado' }) + '</div>' +
      '<h2>Evolução da proficiência (TRI)</h2><div class="panel w">' + vzLine('vz-pr', lb, prs, { title: 'Nota por área, redação e média em cada simulado' }) +
      '<p class="muted" style="font-size:11.5px;margin:8px 0 0">Notas por TRI aparecem só nos simulados com parâmetros do INEP importados. A linha pontilhada é a média das notas disponíveis.</p></div>' +
      '<div class="panel w" style="margin-top:14px"><div class="row" style="justify-content:space-between"><span class="muted" style="font-size:12.5px">A evolução da redação por competência (simulados e avulsas) fica na aba Redações.</span><button class="btn sm ghost" data-pt="ind" data-v="red">Abrir</button></div></div>' +
      '<h2>Todas as pontuações</h2><div class="panel w"><div class="smscr" data-keep><table class="smtbl"><thead><tr><th>Simulado</th><th>Linguagens</th><th>Humanas</th><th>Natureza</th><th>Matemática</th><th>Redação</th><th>Média</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="muted" style="font-size:11.5px;margin:8px 0 0">Cada célula mostra a nota por TRI e, abaixo, os acertos. Toque numa linha para abrir o simulado.</p></div>';
  }
  var VZN = [];
  var VZNM = {};
  function pageRedAnalysis() {
    var G = essays();
    if (!G.length) return '<div class="panel w"><div class="empty">Nenhuma redação corrigida ainda. Escreva uma na aba Redações e peça a correção para ver aqui a evolução da nota e das 5 competências.</div><div class="row" style="justify-content:center"><button class="btn" data-a="nav" data-p="red">Escrever uma redação</button></div></div>';
    var n = G.length, sum = function (v) { return v.reduce(function (a, b) { return a + b; }, 0); }, tot = G.map(function (x) { return redTotal(x.rec); });
    var lt = tot[n - 1], prev = n > 1 ? tot[n - 2] : null, best = Math.max.apply(0, tot), avg = sum(tot) / n, nSim = G.filter(function (x) { return x.kind === 'sim'; }).length;
    var lb = G.map(function (x) { return dmy(x.date).slice(0, 5); }), nm = G.map(function (x) { return x.title + ' · ' + dmy(x.date); });
    VZNM['vz-rt'] = nm; VZNM['vz-rd'] = nm;
    var dl = function (d) { return d > 0 ? '<span style="color:var(--green)">+' + d + '</span>' : (d < 0 ? '<span style="color:var(--red)">' + d + '</span>' : '<span class="muted">=</span>'); };
    var cum = tot.map(function (_, i) { return sum(tot.slice(0, i + 1)) / (i + 1); });
    var serT = [{ n: 'Nota total', code: 'TOT', c: 'var(--s5)', m: true, v: tot }].concat(n > 1 ? [{ n: 'Média até aqui', code: 'MÉD', c: 'var(--vzink)', d: true, v: cum }] : []);
    var cc = ['var(--s1)', 'var(--s2)', 'var(--s3)', 'var(--s4)', 'var(--s5)'];
    var C = [0, 1, 2, 3, 4].map(function (i) {
      var v = G.map(function (x) { return x.rec.red.comp[i]; }), rc = v.slice(-3);
      return { v: v, last: v[n - 1], prev: n > 1 ? v[n - 2] : null, avg: sum(v) / n, best: Math.max.apply(0, v), rec: sum(rc) / rc.length };
    });
    var bars = C.map(function (c, i) {
      return '<div class="smcomp"><div class="row" style="justify-content:space-between"><span>' + SHORTC[i] + ' <span class="rdnv">' + nivName(c.last) + '</span></span><b>' + c.last + (c.prev == null ? '' : ' ' + dl(c.last - c.prev)) + '</b></div>' +
        '<div class="bar"><i style="width:' + c.last / 2 + '%;background:' + cc[i] + '"></i></div><div class="muted" style="font-size:11.5px;margin-top:3px">média ' + Math.round(c.avg) + ' · melhor ' + c.best + '</div></div>';
    }).join('');
    var ord = C.map(function (c, i) { return [c.rec, i]; }).sort(function (a, b) { return a[0] - b[0]; }), w = ord[0][1], s = ord[4][1], lv = Math.round(C[w].rec / 40) * 40, nx = Math.min(200, lv + 40);
    var focus = '<div class="panel w" style="margin-top:10px"><h3 style="margin:0 0 6px">Onde focar agora</h3><p style="font-size:13px;margin:0 0 6px"><b>' + SHORTC[w] + '</b> é o ponto mais fraco (média ' + Math.round(C[w].rec) + '/200' + (n > 3 ? ' nas últimas 3 redações' : '') + '). O mais forte é <b>' + SHORTC[s] + '</b>.</p>' +
      (lv < 200 ? '<p class="muted" style="font-size:12.5px;margin:0 0 6px">Para chegar a <b>' + nx + '</b> (' + nivName(nx).toLowerCase() + ') na ' + SHORTC[w].split(' ')[0] + ', o texto precisa: <i>' + esc(NIVEIS[w][nx / 40]) + '</i></p>' : '') +
      '<p class="muted" style="font-size:12.5px;margin:0">' + esc(DICAS[w]) + '</p></div>';
    var rows = G.slice().reverse().map(function (x) {
      var c = x.rec.red.comp, t = x.title.length > 48 ? x.title.slice(0, 47) + '…' : x.title;
      return '<tr ' + (x.kind === 'sim' ? 'data-sm' : 'data-rd') + '="open" data-id="' + x.id + '" class="smrow"><td><b>' + esc(t) + '</b><small>' + dmy(x.date) + ' · ' + (x.kind === 'sim' ? 'Simulado' : 'Avulsa') + '</small></td>' +
        c.map(function (v) { return '<td>' + v + '</td>'; }).join('') + '<td><b>' + redTotal(x.rec) + '</b></td></tr>';
    }).join('');
    return '<div class="tiles" style="margin-top:0"><div class="tile t-blue"><div class="l">Redações corrigidas</div><div class="v">' + n + '</div><span class="s">' + (n - nSim) + ' avulsas · ' + nSim + ' em simulados</span></div>' +
      '<div class="tile t-pink"><div class="l">Última nota</div><div class="v">' + lt + '</div><span class="s">' + (prev == null ? 'primeira redação' : dl(lt - prev) + ' em relação à anterior') + '</span></div>' +
      '<div class="tile t-yellow"><div class="l">Melhor nota</div><div class="v">' + best + '</div></div><div class="tile t-mint"><div class="l">Média</div><div class="v">' + Math.round(avg) + '</div>' + (n > 1 ? '<span class="s">' + dl(lt - tot[0]) + ' desde a primeira</span>' : '') + '</div></div>' +
      '<h2>Evolução da nota</h2><div class="panel w">' + vzLine('vz-rt', lb, serT, { min: 0, max: 1000, step: 200, title: 'Nota total de cada redação' }) +
      '<p class="muted" style="font-size:11.5px;margin:8px 0 0">Soma das 5 competências, de 0 a 1000. A banca do Enem usa a média de dois avaliadores; aqui é uma estimativa.</p></div>' +
      '<h2>Competências da última redação</h2><div class="panel w">' + bars + '<p class="muted" style="font-size:11.5px;margin:8px 0 0">Cada competência vale 0, 40, 80, 120, 160 ou 200. A variação compara com a redação anterior.</p></div>' + focus +
      (n > 1 ? '<h2>Evolução por competência</h2><div class="panel w">' + vzLine('vz-rd', lb, C.map(function (c, i) { return { n: SHORTC[i], code: 'C' + (i + 1), c: cc[i], v: c.v }; }), { min: 0, max: 200, step: 40, title: 'Nota de cada competência por redação' }) + '</div>' : '') +
      '<h2>Todas as redações</h2><div class="panel w"><div class="smscr" data-keep><table class="smtbl"><thead><tr><th>Redação</th><th>C1</th><th>C2</th><th>C3</th><th>C4</th><th>C5</th><th>Total</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="muted" style="font-size:11.5px;margin:8px 0 0">Toque numa linha para abrir a redação e ver a correção.</p></div>';
  }

  /* ---------- eventos ---------- */
  function simFile(f) {
    return new Promise(function (ok, no) {
      var r = new FileReader(); r.onerror = function () { no(new Error('não consegui ler')); };
      r.onload = function () { var b = r.result, t = new TextDecoder('utf-8').decode(b); if (t.indexOf('�') >= 0) t = new TextDecoder('windows-1252').decode(b); ok(t); };
      r.readAsArrayBuffer(f);
    });
  }
  async function simTriImport(files) {
    var d = await triGet(), ok = [], bad = [], ys = [];
    for (var i = 0; i < files.length; i++) {
      try { var r = triParse(await simFile(files[i]), files[i].name); d.years[r.year] = r; ys.push(r.year); ok.push(r.year); }
      catch (e) { bad.push(files[i].name + ': ' + e.message); }
    }
    if (ok.length) await kv('set', 'tri', d);
    for (var k = 0; k < SIM().list.length; k++) { var rc = SIM().list[k]; if (rc.status === 'done' && ys.indexOf(rc.year) >= 0) { try { await simCompute(rc); } catch (e) {} } }
    SIMX.msg = (ok.length ? 'Importado: ' + ok.join(', ') + '. ' : '') + (bad.length ? 'Não importou: ' + bad.join(' | ') : '');
    save(); render();
  }
  function modalText(title, text, acts) { openModal('<h3>' + title + '</h3>' + text + '<div class="mact">' + acts + '</div>'); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-sm]'); if (!b) return;
    var a = b.dataset.sm, U = S.ui, rec = U.page === 'red' ? (U.redView ? redRec(U.redView) : null) : (U.simView ? simRec(U.simView) : null), id = b.dataset.id;
    if (a === 'start') { simStart(); return; }
    if (a === 'open') { var r2 = simRec(id); if (!r2) return; if (U.page !== 'sim') U.page = 'sim'; U.simView = id; U.simN = 0; U.simAP = null; TABS().simA = null; U.simRv = null; save(); render(); toTop(); return; }
    if (a === 'back') { U.simView = null; save(); render(); toTop(); return; }
    if (a === 'triimp') { $('#sm-tri-file').click(); return; }
    if (a === 'askdel') { modalText('Excluir simulado?', '<p>Isso apaga as respostas, as notas e a redação deste simulado.</p>', '<button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn danger" data-sm="del" data-id="' + id + '">Excluir</button>'); return; }
    if (a === 'del') { S.sim.list = SIM().list.filter(function (x) { return x.id !== id; }); if (U.simView === id) U.simView = null; closeModal(); save(); render(); return; }
    if (!rec) return;
    var all = rec.year ? simQs(rec) : [], cur = TABS().simA;
    if (a === 'pick') { rec.ans[id] = b.dataset.l; }
    else if (a === 'clear') { delete rec.ans[id]; }
    else if (a === 'go') { U.simN = +b.dataset.n; }
    else if (a === 'prev') { U.simN = Math.max(0, (U.simN || 0) - 1); }
    else if (a === 'next') { U.simN = (U.simN || 0) + 1; }
    else if (a === 'askfinish') {
      var left = all.length - Object.keys(rec.ans).length, nr = simHasRed(rec) && !String((rec.red || {}).text || '').trim();
      modalText('Finalizar o simulado?', '<p>' + (left ? 'Faltam <b>' + left + '</b> questões sem resposta; elas contam como erro.' : 'Todas as questões foram respondidas.') + (nr ? ' Você ainda não escreveu a redação.' : '') + (!nr && simHasRed(rec) && redLines((rec.red || {}).text) < 7 ? ' A redação está com menos de 7 linhas e seria zerada pela banca.' : '') + '</p>', '<button class="btn ghost" data-a="closeModal">Continuar</button><button class="btn" data-sm="finish">Finalizar</button>'); return;
    }
    else if (a === 'finish') {
      closeModal(); rec.status = 'done'; rec.finished = Date.now(); save();
      simCompute(rec).then(function () { save(); render(); toTop(); }).catch(function () { rec.res = { areas: {}, why: 'Não consegui calcular as notas.' }; save(); render(); }); return;
    }
    else if (a === 'recalc') { simCompute(rec).then(function () { save(); render(); }); return; }
    else if (a === 'rvmore') { U.simRv.lim += 10; }
    else if (a === 'rededit') { rec.status = 'run'; TABS().simA = 'RED'; save(); render(); return; }
    else if ((a === 'redcopy' || a === 'redapi') && !String((rec.red || {}).text || '').trim()) { modalText('Escreva a redação primeiro', '<p>Sem texto não há o que corrigir.</p>', '<button class="btn" data-a="closeModal">Ok</button>'); return; }
    else if (a === 'redcopy') {
      modalText('Pedido de correção', '<p class="muted" style="font-size:12.5px">Copie, cole numa conversa com o Claude e traga a resposta de volta em “Colar a correção”.</p><textarea class="inp" id="sm-pr" rows="9" readonly>' + esc(redPrompt(rec)) + '</textarea><div class="err" id="f-err"></div>',
        '<button class="btn ghost" data-a="closeModal">Fechar</button><button class="btn ghost" data-sm="redpaste">Colar a correção</button><button class="btn" data-sm="copyp">Copiar pedido</button>'); return;
    }
    else if (a === 'copyp') {
      var ta = $('#sm-pr'), fin = function (ok) { $('#f-err').textContent = ok ? 'Pedido copiado.' : 'Não consegui copiar sozinho. Selecione o texto e copie.'; $('#f-err').style.color = ok ? 'var(--green)' : ''; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(function () { fin(true); }, function () { ta.select(); fin(false); }); else { ta.select(); fin(false); } return;
    }
    else if (a === 'redpaste') { modalText('Colar a correção', '<p class="muted" style="font-size:12.5px">Cole aqui a resposta do Claude (o JSON com as 5 competências).</p><textarea class="inp" id="sm-pj" rows="9" placeholder="{&quot;competencias&quot;: [ … ]}"></textarea><div class="err" id="f-err"></div>', '<button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn" data-sm="redapply">Aplicar notas</button>'); return; }
    else if (a === 'redapply') { try { redApply(rec, redParse($('#sm-pj').value), 'claude'); closeModal(); } catch (x) { $('#f-err').textContent = 'Não consegui ler: ' + x.message + '.'; return; } }
    else if (a === 'redapi') {
      b.disabled = true; b.textContent = 'Corrigindo…';
      redApi(rec).then(function (t) { redApply(rec, redParse(t), 'api'); render(); }).catch(function (x) { render(); modalText('Não deu para corrigir', '<p>' + esc(x.message) + '. Use “Copiar pedido para o Claude” como alternativa.</p>', '<button class="btn" data-a="closeModal">Ok</button>'); }); return;
    }
    else if (a === 'redmanual') {
      modalText('Lançar notas da redação', '<div class="mgrid">' + COMPS.map(function (c, i) { return '<div class="full"><label class="f">C' + (i + 1) + ' · ' + esc(c.split(' ').slice(0, 6).join(' ')) + '…</label><select class="inp" id="sm-c' + i + '">' + [0, 40, 80, 120, 160, 200].map(function (v) { return '<option>' + v + '</option>'; }).join('') + '</select></div>'; }).join('') + '</div>',
        '<button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn" data-sm="redsave">Salvar notas</button>'); return;
    }
    else if (a === 'redsave') { redApply(rec, { comp: [0, 1, 2, 3, 4].map(function (i) { return +$('#sm-c' + i).value; }) }, 'manual'); closeModal(); }
    else if (a === 'redclear') { delete rec.red.comp; delete rec.red.fb; delete rec.red.src; }
    else if (a === 'keysave') { temporaryKey=$('#sm-key').value.trim(); clearLegacyKey(); toast(temporaryKey?'Chave ativa nesta sessão.':'Nenhuma chave informada.'); }
    else if (a === 'keyclear') { temporaryKey=''; clearLegacyKey(); toast('Chave removida.'); }
    else return;
    save(); render();
  });
  async function simStart() {
    var y = +$('#sm-year').value, d = $('#sm-days').value, l = $('#sm-lang').value;
    S.ui.simPref = { y: y, d: d, l: l }; SIMX.busy = 'x'; SIMX.err = ''; var bt = $('[data-sm="start"]'); if (bt) bt.disabled = true; simSt('Preparando…');
    try {
      await simLoadYear(y);
      var rec = { id: uid('s'), year: y, days: d === '1' ? [1] : (d === '2' ? [2] : [1, 2]), lang: l, created: Date.now(), date: today(), ans: {}, sec: 0, status: 'run', red: { theme: TEMAS[y] || '', text: '' } };
      if (!simQs(rec).length) throw new Error('esta prova não tem questões para o dia escolhido');
      SIM().list.push(rec); S.ui.simView = rec.id; S.ui.simN = 0; S.ui.simAP = null; TABS().simA = null; save();
    } catch (e) { SIMX.err = 'Não foi possível montar o simulado: ' + e.message + '. Confira a internet e tente de novo.'; }
    SIMX.busy = ''; render(); toTop();
  }
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'sm-tri-file' && t.files.length) { simTriImport([].slice.call(t.files)); t.value = ''; }
    else if (t.id === 'sm-rva') { S.ui.simRv = { a: t.value, w: (S.ui.simRv || {}).w !== false, lim: 10 }; save(); render(); }
    else if (t.id === 'sm-rvw') { S.ui.simRv = { a: (S.ui.simRv || {}).a || 'ALL', w: t.checked, lim: 10 }; save(); render(); }
  });
  document.addEventListener('input', function (e) {
    var t = e.target, rec = S.ui.simView ? simRec(S.ui.simView) : null; if (!rec || (t.id !== 'sm-rt' && t.id !== 'sm-rtheme')) return;
    rec.red = rec.red || {}; if (t.id === 'sm-rt') { rec.red.text = t.value; var c = $('#sm-rc'); if (c) c.textContent = redCount(t.value); } else rec.red.theme = t.value;
    clearTimeout(SMT); SMT = setTimeout(save, 400);
  });
  /* aba Redações: ações, escolha de tema e digitação */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-rd]'); if (!b) return;
    var a = b.dataset.rd, U = S.ui, id = b.dataset.id;
    if (a === 'new') { var nr = { id: uid('r'), date: today(), created: Date.now(), red: { theme: '', text: '', motiv: '' } }; RD().list.push(nr); U.page = 'red'; U.redView = nr.id; }
    else if (a === 'open') { if (!redRec(id)) return; U.page = 'red'; U.redView = id; }
    else if (a === 'back') { U.redView = null; }
    else if (a === 'askdel') { modalText('Excluir redação?', '<p>O texto e a correção serão apagados, e a nota sai das estatísticas.</p>', '<button class="btn ghost" data-a="closeModal">Cancelar</button><button class="btn danger" data-rd="del" data-id="' + id + '">Excluir</button>'); return; }
    else if (a === 'del') { S.red.list = RD().list.filter(function (x) { return x.id !== id; }); if (U.redView === id) U.redView = null; closeModal(); }
    else if (a === 'rewrite') { var src = redRec(U.redView); if (!src) return; var cp = { id: uid('r'), date: today(), created: Date.now(), red: { theme: src.red.theme || '', motiv: src.red.motiv || '', text: src.red.text || '' } }; RD().list.push(cp); U.redView = cp.id; }
    else return;
    save(); render(); toTop();
  });
  document.addEventListener('change', function (e) {
    var t = e.target; if (t.id !== 'rd-tpick' || !t.value) return;
    var rec = S.ui.redView ? redRec(S.ui.redView) : null; if (!rec) return;
    rec.red.theme = TEMAS[t.value] || ''; save(); render();
  });
  document.addEventListener('input', function (e) {
    var t = e.target; if (t.id !== 'rd-rt' && t.id !== 'rd-rtheme' && t.id !== 'rd-rm') return;
    var rec = S.ui.redView ? redRec(S.ui.redView) : null; if (!rec) return;
    rec.red = rec.red || {};
    if (t.id === 'rd-rt') { rec.red.text = t.value; var c = $('#rd-rc'); if (c) c.textContent = redCount(t.value); } else if (t.id === 'rd-rm') rec.red.motiv = t.value; else rec.red.theme = t.value;
    clearTimeout(SMT); SMT = setTimeout(save, 400);
  });
  setInterval(function () {
    var rec = S && S.ui && S.ui.page === 'sim' && S.ui.simView ? simRec(S.ui.simView) : null;
    if (!rec || rec.status !== 'run' || document.hidden) return;
    rec.sec = (rec.sec || 0) + 1; var el = $('#sm-timer'); if (el) el.textContent = hms(rec.sec); if (rec.sec % 15 === 0) save();
  }, 1000);
  /* dica ao passar o dedo ou o mouse nos gráficos */
  document.addEventListener('pointermove', function (e) {
    var h = e.target.closest && e.target.closest('.vz-hit');
    [].forEach.call(document.querySelectorAll('.vz'), function (v) { if (!h || !v.contains(h)) { v.querySelector('.vz-tip').style.display = 'none'; v.querySelector('.vz-cross').style.display = 'none'; } });
    if (!h) return;
    var v = h.closest('.vz'), d = VZD[v.id]; if (!d) return; var i = +h.dataset.i, tip = v.querySelector('.vz-tip'), cr = v.querySelector('.vz-cross'), x = d.xs[i];
    cr.setAttribute('x1', x); cr.setAttribute('x2', x); cr.style.display = '';
    tip.innerHTML = '<b>' + esc(((VZNM[v.id] || VZN)[i]) || d.labels[i]) + '</b>' + d.series.map(function (s) { return s.v[i] == null ? '' : '<div><i style="background:' + s.c + '"></i>' + esc(s.n) + ' <b>' + d.fmt(s.v[i]) + '</b></div>'; }).join('');
    tip.style.display = 'block'; var p = x / d.W * 100; tip.style.left = Math.min(Math.max(p, 22), 78) + '%';
  });


  var glyphs={
 "house": "M3 20h18M6 17l6-14 6 14-6-4zM12 17v3",
 "square-kanban": "M3 5h18v14H3zM7 9h1m3 0h6M7 13h1m3 0h4",
 "repeat": "M5 7a9 9 0 0 1 15 2l-4-1m4 1 1-4M19 17a9 9 0 0 1-15-2l4 1m-4-1-1 4M9 12h6",
 "book-open": "M3 5q4-2 9 1 5-3 9-1v14q-4-2-9 1-5-3-9-1zM12 6v14M6 9h3m6 0h3",
 "chart-pie": "M3 18h18M5 15v-3m6 3V9m6 6V6M3 10l6-4 3 1 7-5",
 "timer": "M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 2h4m-2 0v4m5 2 2-2M9 16l6-6-2 5z",
 "list-checks": "M3 12l3 3 5-6M12 13h8m-8 5h6M4 5h16",
 "clipboard-check": "M4 4h16v16H4zM8 4v16M12 8h4m-4 4h4m-4 4h2",
 "pen-line": "M4 16 17 3l4 4L8 20H4zM14 6l4 4M12 21h9",
 "gallery-horizontal-end": "M6 4h15v12H6zM3 8v12h14M10 4v12m4-8h3",
 "layers": "M2 7h8l2-3h8v15H2zM2 10h18m-6 5h3",
 "download": "M3 17v4h18v-4M12 3v13m-5-5 5 5 5-5M9 4h6",
 "upload": "M3 17v4h18v-4M12 17V3m-5 5 5-5 5 5",
 "rotate-ccw": "M3 5v6h6M3 11a9 9 0 1 1 2 7M12 8v5l3 2",
 "bell": "M3 17l2-3V9a7 7 0 1 1 14 0v5l2 3zM10 21h4M8 13V9",
 "clock": "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2",
 "trending-up": "M3 18h18M5 15v-3m6 3V9m6 6V6M3 10l6-4 3 1 7-5",
 "file-text": "M4 3h11l5 5v13H4zM15 3v6h5M8 13h8m-8 4h5",
 "target": "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 3v4m0 10v4M3 12h4m10 0h4M10 12h4",
 "calendar-days": "M3 5h18v16H3zM7 3v5m10-5v5M3 10h18M7 14h2m3 0h2m-7 3h2",
 "chevron-right": "M9 5l7 7-7 7",
 "trophy": "M9 10H2l3 4h4m6-4h7l-3 4h-4M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M6 17h3m6 0h3",
 "medal": "M5 3h14l-4 8H9zM17 16a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 3v5",
 "flame": "M12 2Q7 10 9 12L5 9Q0 21 12 22q14-2 0-20ZM12 15v3",
 "book-open-check": "M3 5q4-2 9 1 5-3 9-1v14q-4-2-9 1-5-3-9-1zM12 6v14M6 9h3m6 0h3M15 14l1 1 3-3",
 "award": "M9 10H2l3 4h4m6-4h7l-3 4h-4M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M6 17h3m6 0h3",
 "star": "M12 2l3 7h7l-6 5 2 7-6-4-6 4 2-7-6-5h7z",
 "sunrise": "M3 16h18M5 20h14M6 16a6 6 0 0 1 12 0M12 3v4M3 7l2 2m16-2-2 2",
 "zap": "M15 2 4 14h7l-2 8 11-13h-7z",
 "crown": "M3 6l5 4 4-7 4 7 5-4-2 11H5zM6 21h12",
 "graduation-cap": "M2 9l10-5 10 5-10 5zM6 12v5q6 4 12 0v-5M22 9v8",
 "headphones": "M3 16V11a9 9 0 1 1 18 0v5M3 12h4v7H3zm14 0h4v7h-4zM19 19l-6 3",
 "check": "M4 12l5 5L20 6",
 "x": "M5 5l14 14M5 19 19 5",
 "chevron-down": "M5 9l7 7 7-7",
 "sun": "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
 "moon": "M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12ZM15 4v6m-3-3h6",
 "play": "M6 3v18l15-9z",
 "pause": "M6 4h3v16H6zm9 0h3v16h-3z",
 "square": "M5 5h14v14H5z",
 "maximize-2": "M4 11V4h7m2 16h7v-7M4 4l6 6m4 4 6 6",
 "minimize-2": "M10 3v7H3m18 4h-7v7M4 4l6 6m4 4 6 6",
 "music": "M9 18V6l11-3v13M9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0m11-2a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
 "coffee": "M3 8h14v6q0 5-5 5H8q-5 0-5-5zM17 9h2q5 3 0 6h-2M7 3v2m5-2v2",
 "sparkles": "M10 4l2 7 6 2-6 2-2 6-2-6-6-2 6-2zM19 2v6m-3-3h6",
 "lock": "M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3M12 14v3",
 "external-link": "M12 4H4v16h16v-8M10 14 21 3m-7 0h7v7",
 "eye": "M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
 "trees": "M2 18 8 4l6 14zM8 18v4M13 8l3-6 6 14h-6v5",
 "moon-star": "M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12ZM15 4v6m-3-3h6",
 "lamp-desk": "M5 21h12m-6 0L4 12l7-7m0 0q8-4 10 5l-8 4z",
 "library": "M3 4h5v16H3zm5 0h5v16H8zm7 1 4-1 3 15-4 1z",
 "settings-2": "M4 6h6m4 0h6M4 12h10m4 0h2M4 18h3m4 0h9M10 4h4v4h-4zM14 10h4v4h-4zM7 16h4v4H7z",
 "shield": "M12 2l9 4q0 12-9 16Q3 18 3 6zM8 12l3 3 5-6",
 "history": "M3 5v6h6M3 11a9 9 0 1 1 2 7M12 8v5l3 2",
 "eye-off": "M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M3 3l18 18"
};
var aviation={"home":"M3 20h18M6 17l6-14 6 14-6-4zM12 17v3","plan":"M3 5h18v14H3zM7 9h1m3 0h6M7 13h1m3 0h4","cycles":"M5 7a9 9 0 0 1 15 2l-4-1m4 1 1-4M19 17a9 9 0 0 1-15-2l4 1m-4-1-1 4M9 12h6","subjects":"M3 5q4-2 9 1 5-3 9-1v14q-4-2-9 1-5-3-9-1zM12 6v14M6 9h3m6 0h3","ind":"M3 18h18M5 15v-3m6 3V9m6 6V6M3 10l6-4 3 1 7-5","timer":"M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 2h4m-2 0v4m5 2 2-2M9 16l6-6-2 5z","qs":"M3 12l3 3 5-6M12 13h8m-8 5h6M4 5h16","sim":"M4 4h16v16H4zM8 4v16M12 8h4m-4 4h4m-4 4h2","red":"M4 16 17 3l4 4L8 20H4zM14 6l4 4M12 21h9","cards":"M6 4h15v12H6zM3 8v12h14M10 4v12m4-8h3","mat":"M2 7h8l2-3h8v15H2zM2 10h18m-6 5h3","plus":"M5 21V3m0 1 15 3-15 5M2 21h8M14 17l2 2 5-6","settings":"M4 6h6m4 0h6M4 12h10m4 0h2M4 18h3m4 0h9M10 4h4v4h-4zM14 10h4v4h-4zM7 16h4v4H7z","sun":"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1","moon":"M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12ZM15 4v6m-3-3h6","plane":"M22 12l-8-2-5-8H7l2 8-5 1-2-3v8l2-3 5 1-2 8h2l5-8z","wings":"M9 10H2l3 4h4m6-4h7l-3 4h-4M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M6 17h3m6 0h3"};Object.keys(aviation).forEach(function(k){glyphs["air-"+k]=aviation[k]});$("#settings").innerHTML=oi("air-settings");
  /* =====================================================================
     TEMA ÓRBITA: barra lateral, cabeçalho, painel direito e movimento.
     Só roda quando o tema está ativo; nos outros, tudo volta ao original.
     ===================================================================== */
  var ORB = { t0: null, html: '', on: false };
  var ORBITA_SUBTITLES = {
    home: 'Seu dia de estudo em um só lugar.', plan: 'Organize os tópicos da semana.', cycles: 'Acompanhe o rodízio de disciplinas.',
    subjects: 'Assuntos, incidência e progresso por matéria.', ind: 'Evolução de horas, acertos e notas.', timer: 'Cronometre e registre suas sessões.',
    qs: 'Busque, responda e descubra os pontos fracos.', sim: 'Provas do ENEM com acertos por área e TRI.', red: 'Escreva e corrija quando quiser.',
    plus: 'Revisões, metas, projeção e backup.', cards: 'Repetição espaçada para não esquecer.', mat: 'Revisão das unidades frágeis.'
  };
  var OCRUMB = { ind: { painel: 'Visão geral', stats: 'Números', sim: 'Simulados', red: 'Redações' }, plus: { hoje: 'Hoje', meta: 'Metas', proj: 'Projeção', edital: 'Edital', sim: 'Prova', erros: 'Erros', fis: 'Físico', hor: 'Horários', bkp: 'Backup' }, timer: { cron: 'Cronômetro', sess: 'Sessões', conq: 'Conquistas', dia: 'Por dia', reg: 'Registros' } };
var ONAV={};PAGES.forEach(function(p){ONAV[p[0]]='air-'+p[0]});
  function oi(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ('<path d="'+(glyphs[n]||glyphs['air-plane'])+'"/>') + '</svg>'; }
  function oCalm() { return calm(); }

  function oBuild() {
    if ($('#orb-sys')) return;
    var sys = document.createElement('div'); sys.id = 'orb-sys';
    sys.innerHTML = [['a', 'export', 'download', 'Exportar dados'], ['a', 'import', 'upload', 'Importar dados'], ['a', 'reset', 'rotate-ccw', 'Restaurar plano']].map(function (x) {
      return '<a tabindex="0" role="button" ' + (x[0] === 'a' ? 'data-a="' : 'data-orb="') + x[1] + '" aria-label="' + x[3] + '">' + oi(x[2]) + x[3] + '</a>';
    }).join('');
    const side = $('.side');
    side.appendChild(sys);
    const tip = document.createElement('div');
    tip.id = 'nav-tip';
    tip.hidden = true;
    tip.setAttribute('aria-hidden', 'true');
    document.body.appendChild(tip);
    function hideTip() { tip.hidden = true; }
    function showTip(e) {
      const link = e.target.closest('a[aria-label]');
      if (!link || e.pointerType === 'touch') return;
      tip.textContent = link.getAttribute('aria-label');
      tip.hidden = false;
      const r = link.getBoundingClientRect();
      const mobile = window.innerWidth <= 760;
      const x = mobile ? r.left : side.getBoundingClientRect().right + 6;
      const y = mobile ? r.top - tip.offsetHeight - 8 : r.top + (r.height - tip.offsetHeight) / 2;
      tip.style.left = Math.max(4, Math.min(x, innerWidth - tip.offsetWidth - 4)) + 'px';
      tip.style.top = Math.max(4, Math.min(y, innerHeight - tip.offsetHeight - 4)) + 'px';
    }
    side.addEventListener('pointerover', showTip);
    side.addEventListener('focusin', showTip);
    for (const event of ['pointerout','focusout','click','scroll']) side.addEventListener(event, hideTip, true);
    window.addEventListener('resize', hideTip);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') hideTip(); });
    var cr = document.createElement('nav'); cr.id = 'orb-crumb'; cr.setAttribute('aria-label', 'Você está em');
    $('.top').appendChild(cr);
    var rail = document.createElement('aside'); rail.id = 'orb-rail'; rail.setAttribute('aria-label', 'Resumo');
    document.body.appendChild(rail);
  }

  function oRailData() {
    var t = today(), now = Date.now(), day = cardsOfDate(t).filter(function (c) { return !c.event; });
    var done = day.filter(function (c) { return c.status === 'done'; }).length, mon = P.addDays(t, -((new Date().getDay() + 6) % 7));
    var week = [], max = 0;
    for (var i = 0; i < 7; i++) { var d = P.addDays(mon, i), m = dayMin(d); week.push({ d: d, m: m, l: DOWS[i].charAt(0) }); max = Math.max(max, m); }
    var notes = [];
    var rv = REV().filter(function (r) { return r.status === 'open'; }).length;
    if (rv) notes.push(['mat', 'layers', rv + (rv === 1 ? ' revisão aberta' : ' revisões abertas'), 'Unidades frágeis']);
    var q = fcQueues('', now), due = q.L.length + q.R.length + q.N.length;
    if (due) notes.push(['cards', 'gallery-horizontal-end', due + (due === 1 ? ' flashcard na fila' : ' flashcards na fila'), 'Revisar hoje']);
    const dueToday=pendingPlan('today',t).length,late=pendingPlan('late',t).length;
    if(dueToday)notes.push(['plan','calendar-days',dueToday+(dueToday===1?' tópico para hoje':' tópicos para hoje'),'Ver pendentes','today']);
    if(late)notes.push(['plan','clock',late+(late===1?' tópico atrasado':' tópicos atrasados'),'Ver por disciplina','late']);
    var rec = S.logs.map(function (l, i) { return { d: l.date, o: i, p: 'timer', ic: 'timer', a: sj(l.subj).short, b: fmt(l.min || 0) + (l.q ? ' · ' + l.q + ' questões' : '') }; });
    ((S.sim || {}).list || []).forEach(function (r) { rec.push({ d: r.date, o: 1e6, p: 'sim', ic: 'clipboard-check', a: simTitle(r), b: r.status === 'done' ? 'Simulado concluído' : 'Simulado em andamento' }); });
    ((S.red || {}).list || []).forEach(function (r) { rec.push({ d: r.date, o: 1e6, p: 'red', ic: 'file-text', a: (r.red && r.red.theme) || 'Redação avulsa', b: r.red && r.red.comp ? 'Redação corrigida' : 'Redação' }); });
    rec.sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : b.o - a.o; });
    var pts = [];
    for (var k = 29; k >= 0; k--) { var a = agg(logsIn(P.addDays(t, -k), P.addDays(t, -k))); if (a.q) pts.push(a.pct); }
    var all = realCards(), dn = all.filter(function (c) { return c.status === 'done'; }).length;
    return { day: day, done: done, today: dayMin(t), week: week, max: max, notes: notes, rec: rec.slice(0, 4), pts: pts, tot: agg(S.logs), all: all.length, dn: dn, t: t };
  }

  function oRailHTML() {
    var x = oRailData(), p = x.day.length ? Math.round(x.done / x.day.length * 100) : 0, wk = x.week.reduce(function (a, b) { return a + b.m; }, 0);
    var tp = x.all ? Math.round(x.dn / x.all * 100) : 0;
    var item = function (page, ic, a, b, kind) { return '<button class="orb-item" '+(kind?'data-plan-action="'+kind+'" aria-haspopup="dialog"':'data-a="nav" data-p="'+page+'"')+'><i>' + oi(ic) + '</i><span><b>' + esc(a) + '</b><small>' + esc(b) + '</small></span></button>'; };
    var spark = '<p class="orb-muted">Responda questões em dois dias ou mais para ver a curva.</p>';
    if (x.pts.length > 1) spark = '<svg class="orb-spark" viewBox="0 0 100 40" preserveAspectRatio="none" role="img" aria-label="Acertos por dia nos últimos 30 dias"><polyline pathLength="1" points="' + x.pts.map(function (v, i) { return (i * 100 / (x.pts.length - 1)).toFixed(1) + ',' + (38 - v * .36).toFixed(1); }).join(' ') + '"/></svg>';
    return '<section class="orb-card"><h4>' + oi('target') + 'Hoje</h4><div class="orb-today"><div class="orb-ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.915" style="stroke:rgba(var(--ac3-rgb),.16)"/>' + (p ? '<circle class="val" cx="18" cy="18" r="15.915" style="stroke:var(--ac2)" stroke-dasharray="' + p + ' 100"/>' : '') + '</svg><span data-count="' + p + '" data-suf="%">' + p + '%</span></div>' +
      '<div class="orb-stat"><b>' + fmt(x.today) + '</b><small>estudadas hoje</small><small>' + x.done + ' de ' + x.day.length + ' tópicos do dia</small></div></div>' +
      '<div class="orb-bars" role="img" aria-label="Minutos por dia nesta semana: ' + x.week.map(function (w) { return Math.round(w.m); }).join(', ') + '">' + x.week.map(function (w) { return '<div class="' + (w.d === x.t ? 'now' : '') + '" title="' + ddmm(w.d) + ' · ' + fmt(w.m) + '"><i class="' + (w.m ? 'v' : '') + '" style="height:' + (x.max ? Math.round(w.m / x.max * 52) : 0) + 'px"></i>' + w.l + '</div>'; }).join('') + '</div><span class="orb-muted" style="margin-top:8px">' + fmt(wk) + ' nesta semana</span></section>' +
      '<section class="orb-card"><h4>' + oi('bell') + 'Notificações' + (x.notes.length ? '<em>' + x.notes.length + '</em>' : '') + '</h4>' + (x.notes.map(function (n) { return item(n[0], n[1], n[2], n[3], n[4]); }).join('') || '<p class="orb-muted">Tudo em dia.</p>') + '</section>' +
      '<section class="orb-card"><h4>' + oi('clock') + 'Atividade recente</h4>' + (x.rec.map(function (r) { return item(r.p, r.ic, r.a, r.b + ' · ' + ddmm(r.d)); }).join('') || '<p class="orb-muted">Suas sessões, simulados e redações aparecem aqui.</p>') + '</section>' +
      '<section class="orb-card"><h4>' + oi('trending-up') + 'Desempenho</h4><div class="orb-stat"><b' + (x.tot.pct == null ? '' : ' data-count="' + x.tot.pct + '" data-suf="%"') + '>' + (x.tot.pct == null ? '—' : x.tot.pct + '%') + '</b><small>de acertos em ' + x.tot.q + ' questões</small></div>' + spark +
      '<span class="orb-muted">Edital: ' + x.dn + ' de ' + x.all + ' tópicos</span><div class="bar"><i style="width:' + tp + '%"></i></div></section>';
  }

  function oHeader() {
    var p = S.ui.page, T = TABS(), name = PAGES.filter(function (x) { return x[0] === p; })[0];
    name = name ? name[1] : '';
    var sub = OCRUMB[p] && OCRUMB[p][T[p]], sep = oi('chevron-right');
    var html = '<button data-a="nav" data-p="home">ASTRA</button>' + (sub && sub!==name ? sep + '<b>' + sub + '</b>' : '');
    var cr = $('#orb-crumb'); if (cr.innerHTML !== html) cr.innerHTML = html;
    var h = document.querySelector('#page h1');
    if (h && ORBITA_SUBTITLES[p] && !(h.nextElementSibling && h.nextElementSibling.className === 'orb-sub')) {
      var s = document.createElement('p'); s.className = 'orb-sub'; s.textContent = ORBITA_SUBTITLES[p];
      h.classList.add('orb-titled'); h.parentNode.insertBefore(s, h.nextSibling);
    }
  }

  function oNav(on) {
    [].forEach.call(document.querySelectorAll('#nav a[data-p]'), function (a) {
      var p = a.dataset.p, want = on ? 'o' : '';
      a.setAttribute('aria-label', (PAGES.filter(function (x) { return x[0] === p; })[0] || [0, ''])[1]);
      if ((a.dataset.ic || '') === want) return;
      var svg = a.querySelector('svg'), def = PAGES.filter(function (x) { return x[0] === p; })[0];
      if (svg && def) svg.outerHTML = on ? oi(ONAV[p]) : ico(def[2]);
      a.dataset.ic = want;
    });
  }

  function oPlaceRail() {
    var rail = $('#orb-rail'); if (!rail) return;
    var wide = window.innerWidth >= 1280, host = wide ? document.body : $('.main');
    if (rail.parentNode !== host) host.appendChild(rail);
    const sys = $('#orb-sys'), footer = innerWidth <= 760 ? $('.main') : $('.side');
    if (sys.parentNode !== footer || footer.lastElementChild !== sys) footer.appendChild(sys);
  }

  function orbit() {
    var on = document.documentElement.getAttribute('data-skin') === 'orbita';
    if (!on) {
      if (ORB.on) { ORB.on = false; document.documentElement.classList.remove('orb-enter'); oNav(false); [].forEach.call(document.querySelectorAll('.orb-sub'), function (e) { e.remove(); }); var r0 = $('#orb-rail'); if (r0) { r0.style.display = ''; } }
      return;
    }
oBuild();
    var first = !ORB.on; ORB.on = true;
    if (first) {
      var h = document.documentElement; h.classList.add('orb-enter'); ORB.html = ''; ORB.t0 = null;
      setTimeout(function () { h.classList.remove('orb-enter'); }, 1900);
    }
    if (!$('#page').firstChild) return;
    oPlaceRail(); oHeader(); oNav(true);
    var entering = ORB.t0 !== animPage.t0; ORB.t0 = animPage.t0;
    var rail = $('#orb-rail'), html = oRailHTML();
    if (html !== ORB.html) { ORB.html = html; if (!entering) rail.classList.remove('in'); rail.innerHTML = html; }
    if (entering) {
      rail.classList.remove('in'); void rail.offsetWidth; rail.classList.add('in');
      clearTimeout(orbit.t); orbit.t = setTimeout(function () { rail.classList.remove('in'); }, 1600);

      [].forEach.call(document.querySelectorAll('#page .vz svg path[fill="none"], #page .vz svg polyline[fill="none"]'), function (e) {
        if (e.getAttribute('stroke-dasharray')) return;
        e.setAttribute('pathLength', '1'); e.classList.add('orb-draw');
        setTimeout(function () { e.classList.remove('orb-draw'); e.removeAttribute('pathLength'); }, 1300);
      });
    }
  }
  window.__orb = orbit;
  function refreshPlanDate(){
    if(document.hidden||!ORB.on)return;
    orbit();
    const list=document.querySelector('#modal.open:not(.closing) .plan-notes[data-date]');
    if(list&&list.dataset.date!==today())planNotifications(list.dataset.kind);
  }
  setInterval(refreshPlanDate,30000);
  document.addEventListener('visibilitychange',refreshPlanDate);
  window.addEventListener('resize', function () { if (ORB.on) { oPlaceRail(); oNav(true); } });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('#orb-sys a')) { e.preventDefault(); e.target.click(); } });
  /* V11: coleção ilustrada e fluxo de aprendizagem; dados incluídos no backup existente. */
  var COMP = {pip:{n:'Pip',h:0,d:'Da escola de aviação ao comando de grandes voos.'},atlas:{n:'Atlas',h:0,d:'O navegador Atlas abre sua carta celeste no mapa de conhecimento.'},lumi:{n:'Lumi',h:0,d:'A comissária Lumi ilumina suas anotações na recuperação de memória.'},nox:{n:'Nox',h:0,d:'O controlador Nox acompanha o foco em silêncio e descansa nas pausas.'},pixel:{n:'Pixel',h:0,d:'O técnico Pixel organiza uma ficha a cada flashcard salvo no conteúdo.'}};
  function companionCurrent(){var k=FO().companion;return Object.prototype.hasOwnProperty.call(COMP,k)?k:'pip';}
  function companionMotion(){document.documentElement.classList.toggle('ec-no-motion',FO().companionMotion===false);}
  function companionLevel(){return EstudosCompanions.level(evoHours());}
  var STUDY_STEPS = [
    {label: 'Abrir PDFs', target: '#as-pdf'},
    {label: 'Abrir materiais de áudio', target: '#as-materials'},
    {label: 'Continuar nas anotações', target: '#kn-note'},
    {label: 'Escrever o que lembro', target: '#kn-recall'},
    {label: 'Criar um flashcard', target: '#kn-front'},
    {label: 'Programar revisão', target: '[data-kn="review"]'}
  ];
  function stepsOf(id) {
    var item = workflow()[id];
    return item && Array.isArray(item.steps) ? item.steps : [];
  }
  function nextStep(id) {
    return WF.findIndex(function (_, i) { return stepsOf(id)[i] !== true; });
  }
  function studyTarget(selector) {
    var el = document.querySelector(selector);
    if (el) {
      el.focus({preventScroll: true});
      el.scrollIntoView({block:'center', behavior:'instant'});
    }
  }
  function openTopicAt(id, selector) {
    if (!S.topics.some(function (t) {return String(t.id) === String(id);})) return;
    S.ui.page = 'plus';
    TABS().plus = 'knowledge';
    S.ui.kTopic = String(id);
    S.ui.wfTopic = String(id);
    wfItem().touched = Date.now();
    save(); render();
    studyTarget(selector);
  }
  function sessionLink(m) {
    var matches = S.topics.filter(function (t) {
      return t.subj === m.subj && t.title.trim().toLocaleLowerCase('pt-BR') === (m.topic || '').trim().toLocaleLowerCase('pt-BR');
    });
    return matches.length === 1 ? '<button class="btn" data-as-notes="' + esc(matches[0].id) + '">Continuar nas anotações</button>' : '';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-as-flow],[data-as-resume],[data-as-notes],[data-as-collection],[data-as-finish]');
    if (!b) return;
    if (b.hasAttribute('data-as-flow')) {
      S.ui.page = 'plus'; TABS().plus = 'fluxo'; save(); render(); toTop();
    } else if (b.hasAttribute('data-as-collection')) {
      S.ui.page = 'timer'; TABS().timer = 'colecao'; save(); render(); toTop();
    } else if (b.hasAttribute('data-as-notes')) {
      closeModal(); openTopicAt(b.dataset.asNotes, '#kn-note');
    } else if (b.hasAttribute('data-as-finish')) {
      var id = String(kCurrent().id), step = nextStep(id);
      if (step < 0 || Number(b.dataset.asFinish) !== step) return;
      S.ui.wfTopic = id;
      var entry = wfItem();
      if (!Array.isArray(entry.steps)) entry.steps = [];
      entry.steps[step] = true; entry.touched = Date.now(); save(); render();
      var next = nextStep(id);
      if (next >= 0) studyTarget(STUDY_STEPS[next].target);
      else { toTop(); toast('Fluxo de estudo concluído.'); }
    } else {
      var n = nextStep(b.dataset.asResume);
      if (n >= 0) openTopicAt(b.dataset.asResume, STUDY_STEPS[n].target);
    }
  });
  function companionCollection() {
    companionMotion();
    var key = companionCurrent(), f = FO(), h = evoHours(), level = companionLevel(), env = envCur();
    var current = COMP[key], art = charHTML('idle');
    var choices = Object.keys(COMP).map(function (k) {
      var portrait = ['Comandante','Navegador','Comissária','Controle','Técnico'][Object.keys(COMP).indexOf(k)];
      return '<button type="button" class="as-choice" data-comp="' + k + '" aria-pressed="' + (k === key) +
        '">' + portraitHTML(k,'') + '<span aria-hidden="true">' + portrait + '</span><b>' + COMP[k].n + '</b></button>';
    }).join('');
    var envs = ENVS.map(function (e) {
      return '<option value="' + e.k + '"' + (env === e.k ? ' selected' : '') + (h < e.h ? ' disabled' : '') + '>' + e.n + (h < e.h ? ' · ' + e.h + ' h' : '') + '</option>';
    }).join('');
    var variants = Object.keys(VARIANTS).map(function (k) {
      var v = VARIANTS[k];
      return '<button class="fo-var" data-t="variant" data-v="' + k + '" aria-pressed="' + (k === f.variant) + '"' +
        (h < v.h ? ' disabled' : '') + '><i style="background:' + v.c1 + '"></i>' + v.n + (h < v.h ? ' · ' + v.h + ' h' : '') + '</button>';
    }).join('');
    var history = key === 'pip' ? '<details class="as-history"><summary>Patentes de Pip</summary><div>' +
      STAGES.slice(0,stageOf(h)+1).map(function (s,i) {return '<figure>' + 'Nº '+(i+1) + '<figcaption>' + s.n + '</figcaption></figure>';}).join('') + '</div></details>' : '';
    return '<section class="panel w as-collection"><h3>Tripulação de Foco · 3D</h3><div class="as-choices" aria-label="Escolher companheiro">' + choices +
      '</div><div class="as-studio"><div class="as-scene env-' + env + '" aria-label="Prévia do ambiente">' + sceneHTML(env) + '<div class="as-art">' + art +
      '</div></div><div class="as-custom"><h3>' + current.n + '</h3><p>' + current.d + '</p><label class="f" for="as-env">Ambiente de foco</label><select class="inp" id="as-env">' +
      envs + '</select>' + (key === 'pip' ? '<h4>Aparência</h4><div class="fo-vars">' + variants + '</div>' : '') +
      '<label class="fo-chk"><input type="checkbox" id="ec-motion" ' + (f.companionMotion !== false ? 'checked' : '') + '> Animar companheiro</label></div></div>' + history + '</section>';
  }
  document.addEventListener('change', function (e) {
    if (e.target.id === 'as-env' && ENVS.some(function (v) {return v.k === e.target.value && envOk(v.k);})) {
      FO().env = e.target.value; save(); render(); renderFocus(); $('#as-env').focus({preventScroll:true});
    }
  });

  var WF=['Ler PDF e anotar','Ouvir resumo em áudio','Registrar notas','Recuperar de memória','Criar flashcards','Programar revisão'];
  function workflow(){return S.workflow&&typeof S.workflow==='object'&&!Array.isArray(S.workflow)?S.workflow:(S.workflow={});}
  function workflowPage(){var w=workflow(), ts=S.topics, selected=ts.find(function(t){return String(t.id)===String(S.ui.wfTopic);})||ts[0];if(!selected)return '<div class="empty">Adicione um tópico ao planejamento.</div>';var id=String(selected.id), item=w[id]||{}, steps=Array.isArray(item.steps)?item.steps:[];return '<div class="panel w"><h3>Fluxo de aprendizagem</h3><p class="muted">Acompanhe seu método por conteúdo, sem duplicar o planejamento. As etapas são independentes da conclusão do edital.</p><label class="f" for="wf-topic">Conteúdo</label><select class="inp" id="wf-topic">'+ts.map(function(t){return '<option value="'+esc(t.id)+'"'+(String(t.id)===id?' selected':'')+'>'+esc(sj(t.subj).short+' · '+t.title)+'</option>';}).join('')+'</select><p><b>'+WF.filter(function(_,i){return steps[i]===true;}).length+' de '+WF.length+' etapas</b></p><div class="bar"><i style="width:'+(WF.filter(function(_,i){return steps[i]===true;}).length/WF.length*100)+'%"></i></div><div class="wf-list">'+WF.map(function(t,i){return '<label><input type="checkbox" data-wf="'+i+'" '+(steps[i]?'checked':'')+'> '+esc(t)+'</label>';}).join('')+'</div><label class="f" for="wf-note">Dúvidas e pontos para recuperar de memória</label><textarea class="inp" id="wf-note" rows="4" maxlength="10000" placeholder="O que ainda preciso compreender?">'+esc(item.note||'')+'</textarea><div class="row" style="margin-top:10px"><button class="btn" id="wf-save">Salvar anotação</button><button class="btn ghost" data-ws-open="'+esc(id)+'">Abrir conhecimento</button>'+(nextStep(id)>=0?'<button class="btn" data-as-resume="'+esc(id)+'">'+STUDY_STEPS[nextStep(id)].label+'</button>':'')+'<button class="btn ghost" data-a="nav" data-p="cards">Abrir flashcards</button></div><p class="muted" id="wf-status" role="status"></p></div>';}
  function wfItem(){var t=S.topics.find(function(t){return String(t.id)===String(S.ui.wfTopic);})||S.topics[0];if(!t)return null;var w=workflow(), k=String(t.id);if(!Object.prototype.hasOwnProperty.call(w,k))Object.defineProperty(w,k,{value:{steps:[],note:''},writable:true,enumerable:true,configurable:true});return w[k];}
  document.addEventListener('click',function(e){var b=e.target.closest('[data-comp]');if(b&&Object.prototype.hasOwnProperty.call(COMP,b.dataset.comp)){FO().companion=b.dataset.comp;save();render();renderFocus();document.querySelector('[data-comp="'+b.dataset.comp+'"]').focus({preventScroll:true});}if(e.target.id==='wf-save'){var x=wfItem();if(x){x.note=$('#wf-note').value;x.touched=Date.now();save();$('#wf-status').textContent=SAVEERR?'Falha ao salvar.':'Anotação salva.';}}});
  document.addEventListener('change',function(e){var t=e.target;if(t.id==='ec-motion'){FO().companionMotion=t.checked;companionMotion();save();return;}if(t.id==='wf-topic'){var old=wfItem(), note=$('#wf-note');if(old&&note)old.note=note.value;S.ui.wfTopic=t.value;save();render();}else if(t.hasAttribute('data-wf')){var x=wfItem(), i=+t.dataset.wf;if(x&&i>=0&&i<WF.length){if(!Array.isArray(x.steps))x.steps=[];x.steps[i]=t.checked;x.touched=Date.now();var n=$('#wf-note');if(n)x.note=n.value;save();render();}}});

  /* V12: integração com os dados existentes; apresentação em módulo separado. */
  document.addEventListener('click',function(e){var b=e.target.closest('[data-ws-open]');if(b){S.ui.page='plus';TABS().plus='knowledge';S.ui.kTopic=b.dataset.wsOpen;save();render();toTop();}if(e.target.id==='ws-focus-toggle'){FO().minimal=!FO().minimal;save();renderFocus();}});
  function knowledgePage(){
    var t=S.topics.find(function(t){return String(t.id)===String(S.ui.kTopic);})||S.topics[0];
    if(!t)return '<div class="panel w">Adicione um assunto ao planejamento.</div>';
    var k=String(t.id), all=S.knowledge||(S.knowledge={}), item=Object.prototype.hasOwnProperty.call(all,k)?all[k]:{}, st=topicState(t), cs=topicCards(t), rv=PL().rv.filter(function(r){return (r.kind==='knowledge'&&r.ref===k)||(r.kind==='card'&&cs.some(function(c){return c.id===r.ref;}));});
    var data={companion:companionCurrent(),level:companionLevel(),nextStep:nextStep(k),topic:t,topics:S.topics.map(function(x){return {id:x.id,title:x.title,subject:subjName(x.subj),state:topicState(x).s};}),edges:Object.keys(all).flatMap(function(a){return Array.isArray(all[a]&&all[a].links)?all[a].links.map(function(b){return [a,String(b)];}):[];}),subject:subjName(t.subj),status:HM[st.s],stats:st,item:item,note:noteOf(k),revisions:rv,errors:PL().errs.filter(function(e){return e.subj===t.subj&&e.topic===t.title;}),cards:FC().cards.filter(function(c){return c.topicId===k;}),steps:(Array.isArray((workflow()[k]||{}).steps)?workflow()[k].steps:[])};
    setTimeout(function(){if(kCurrent()===t&&document.getElementById("ws-svg"))window.EstudosWorkspace.mount(data);},0);
    return window.EstudosKnowledge.page(data)+window.EstudosWorkspace.panel(data);
  }
  function kCurrent(){return S.topics.find(function(t){return String(t.id)===String(S.ui.kTopic);})||S.topics[0];}
  function kItem(t){var a=S.knowledge||(S.knowledge={}),k=String(t.id);if(!Object.prototype.hasOwnProperty.call(a,k))Object.defineProperty(a,k,{value:{},enumerable:true,writable:true,configurable:true});return a[k];}
  document.addEventListener('input', function (e) {
    var field = e.target.id;
    if (field !== 'kn-front' && field !== 'kn-back' && !e.target.hasAttribute('data-kn-field')) return;
    var topic = kCurrent();
    if (!topic) return;
    S.ui.wfTopic = String(topic.id);
    wfItem().touched = Date.now();
    if (field === 'kn-front' || field === 'kn-back') {
      var item = kItem(topic);
      item.draft = {front: $('#kn-front').value, back: $('#kn-back').value};
      save();
    }
  });
  document.addEventListener('change',function(e){if(e.target.id==='kn-topic'){S.ui.kTopic=e.target.value;save();render();}});
  document.addEventListener('input',function(e){var field=e.target.dataset.knField;if(!field||!['recall','reflection','materials','note'].includes(field))return;var t=kCurrent();if(!t)return;if(field==='note'){var p=PL();p.notes=p.notes||{};Object.defineProperty(p.notes,String(t.id),{value:e.target.value,writable:true,enumerable:true,configurable:true});}else kItem(t)[field]=e.target.value;save();var status=$('#kn-status');if(status)status.textContent=SAVEERR?'Falha ao salvar':'Salvo automaticamente';});
  document.addEventListener('click',function(e){var b=e.target.closest('[data-kn]');if(!b)return;var t=kCurrent();if(!t)return;var k=String(t.id), item=kItem(t), a=b.dataset.kn;
    if(a==='material-add'){var title=$('#kn-mtitle').value.trim(),url;try{url=new URL($('#kn-murl').value.trim());if(!['http:','https:'].includes(url.protocol)||!title)throw Error();}catch(e){toast('Informe nome e endereço HTTP ou HTTPS válido.');return;}item.library=Array.isArray(item.library)?item.library:[];item.library.push({title:title,url:url.href});save();render();return;}
    if(a==='material-remove'){var idx=Number(b.dataset.id);if(Array.isArray(item.library)&&Number.isInteger(idx)&&idx>=0&&idx<item.library.length){item.library.splice(idx,1);save();render();}return;}
    if(a==='report'){var end=today(),start=P.addDays(end,-6),logs=S.logs.filter(function(l){return l.date>=start&&l.date<=end;}),sessions=SESS().filter(function(l){return l.date>=start&&l.date<=end;}),minutes=logs.reduce(function(a,l){return a+(Number(l.min)||0);},0),days=new Set(logs.filter(function(l){return l.min>0;}).map(function(l){return l.date;}));var el=$('#kn-report');el.hidden=!el.hidden;el.textContent='Últimos 7 dias (todos os conteúdos): '+Math.round(minutes)+' min registrados · '+days.size+' dias com estudo · '+sessions.filter(function(l){return l.done;}).length+' sessões concluídas. O tempo não mede retenção.';return;}
    if(a==='reveal'){var n=$('#kn-reference');n.innerHTML=window.EstudosKnowledge.markdown(noteOf(k))||'Nenhuma anotação ainda.';n.hidden=!n.hidden;b.setAttribute('aria-expanded',String(!n.hidden));b.textContent=n.hidden?'Comparar com minhas notas':'Ocultar notas';return;}
    if(a==='preview'){var n=$('#kn-preview');n.innerHTML=window.EstudosKnowledge.markdown(noteOf(k));n.hidden=!n.hidden;return;}
    if(a==='review'){scheduleRv('knowledge',k,t.subj,t.title,today(),true);save();render();toast('Revisões agendadas sem duplicação.');}
    if(a==='flow'){S.ui.wfTopic=k;TABS().plus='fluxo';save();render();}
    if(a==='link'){var v=$('#kn-related').value;if(v&&v!==k&&S.topics.some(function(x){return String(x.id)===v;})){item.links=Array.isArray(item.links)?item.links:[];if(!item.links.includes(v)){item.links.push(v);save();render();var node=Array.from(document.querySelectorAll('[data-as-star]')).find(function(el){return el.dataset.id===v;});if(node){
        node.classList.add('as-linked');
        if (companionCurrent() === 'atlas') {
          var line = Array.from(node.ownerSVGElement.querySelectorAll('[data-link-to]')).find(function (edge) { return edge.dataset.linkTo === v; });
          if (line) line.classList.add('as-new-link');
        }
        node.focus({preventScroll:true});
      }}}}
    if(a==='unlink'){item.links=(item.links||[]).filter(function(x){return x!==b.dataset.id;});save();render();}
    if(a==='goto'){S.ui.kTopic=b.dataset.id;save();render();}
    if(a==='flash'){var f=$('#kn-front').value.trim(),back=$('#kn-back').value.trim();if(!f||!back){toast('Preencha frente e verso.');return;}FC().cards.push(fcNewCard(subjName(t.subj)+'::'+t.title,f,back,'conhecimento',{topicId:k}));delete item.draft;save();render();var saved=$('#as-card-status');saved.textContent=SAVEERR?'Falha ao salvar.':'Flashcard criado.';studyTarget('#kn-front');}
  });
  function startPreferences(first){
    const initial=S;
    StudyStart.show({state:S,first,today:today(),colors:SWATCH,save(patch){
      if(initial!==S || window.EstudosCloud.isStale() || window.EstudosCloud.isBusy()) throw Error('Os dados mudaram. Reabra o aplicativo e tente novamente.');
      const next={...S,...patch};
      validateBackup(next);
      try {localStorage.setItem(LS,JSON.stringify(next));}
      catch(e){throw Error('Não foi possível salvar. Confira o espaço do navegador.');}
      load();render();toast('Preferências salvas.');
    }});
  }
  /* ---------- início ---------- */
  let firstAccess=false;
  try{firstAccess=localStorage.getItem(LS)===null;}catch(e){}
  window.__estudos = { isRest,toggleRest, restoring:()=>restoring, validateBackup, foco: { FO: FO, SESS: SESS, T: T, evoHours: evoHours, stageOf: stageOf, STAGES: STAGES, VARIANTS: VARIANTS, pomoStep: pomoStep, dispSec: dispSec, finishSession: finishSession, renderFocus: renderFocus }, state: function () { return S; }, render: render, syncRev: syncRev, revTick: revTick, enemFits: enemFits, fc: FC, sched: fcSched };
  FN.home = window.createAstraHome(window.__estudos);
  load();
  S.ui.page=routePage() || (location.hash?'home':S.ui.page);
  history.replaceState(null,'','#/'+(routes[S.ui.page]||'inicio'));
  fcSeedRun();
  if (COMPACT) document.documentElement.classList.add('compact');
  render();
  timerInit();
  setInterval(function () {
    var now = new Date();
    if (!now.getMinutes() && !now.getSeconds()) updateTop();
  }, 1000);
  setInterval(timerTick, 1000);
  setInterval(revTick, 30000);
  var LZ = 0, LZT = 0;
  window.__lazy = function () { clearTimeout(LZT); LZT = setTimeout(function () { if (document.hidden) return; try { if (window.__ach) window.__ach(); if (window.__plus) window.__plus(); } catch (e) {} }, 400); };
  document.addEventListener('visibilitychange', function () { document.documentElement.setAttribute('data-hidden', document.hidden ? '1' : '0'); });
  if(firstAccess){
    if($('#astra-takeoff'))window.addEventListener('astra-ready',()=>startPreferences(true),{once:true});
    else startPreferences(true);
  }
  if(StudyBilling.enabled&&new URLSearchParams(location.search).has('estudos_planos')){
    const back=new URL(location.href);
    back.searchParams.delete('estudos_planos');
    history.replaceState(null,'',back.href);
    if(window.StudyProfiles.owner)StudyPlans.open(()=>S,today(),P.addDays);
  }
})();

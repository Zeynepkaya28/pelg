// GET /api/plant?latin=Lilium&tr=Zambak
// Gerçek fotoğraflar (iNaturalist + Wikimedia Commons) ve Türkçe Vikipedi özeti.
// Yalnızca ticari kullanıma uygun lisanslar (CC0, CC BY, CC BY-SA, kamu malı) döner; her fotoğrafta sahibi ve lisansı vardır.
import { json, getJSON, stripHtml, httpsOnly } from "./_lib.js";

const TR_TITLE_RE = /^[A-Za-zÇĞİÖŞÜçğıöşüâîû .'()-]{2,60}$/;

const OK_LICENSES = new Set(["cc0", "cc-by", "cc-by-sa"]);
const LATIN_RE = /^[A-Za-z][A-Za-z .×-]{1,59}$/;
const MAX_PHOTOS = 24;
const dedupe = (list) => { const seen = new Set(); return list.filter((p) => !seen.has(p.page) && seen.add(p.page)); };
const CACHE = "public, s-maxage=604800, stale-while-revalidate=86400"; // CDN'de 7 gün

async function inaturalist(latin) {
  const q = await getJSON(`https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(latin)}&is_active=true&per_page=5`);
  const want = latin.toLowerCase();
  const taxon = q?.results?.find((t) => t.name?.toLowerCase() === want) || q?.results?.[0];
  if (!taxon?.id) return { taxon: null, photos: [] };
  const full = await getJSON(`https://api.inaturalist.org/v1/taxa/${Number(taxon.id)}`);
  const tp = full?.results?.[0]?.taxon_photos || [];
  const photos = [];
  for (const { photo } of tp) {
    // lisanssız ya da NC/ND fotoğraflar atılır
    if (!photo || !OK_LICENSES.has(photo.license_code)) continue;
    const base = httpsOnly(photo.url);
    if (!base || !/\/square\.(jpe?g|png)/i.test(base)) continue;
    photos.push({
      src: base.replace(/\/square\.(jpe?g|png)/i, "/large.$1"),
      thumb: base.replace(/\/square\.(jpe?g|png)/i, "/small.$1"),
      author: stripHtml(photo.attribution, 160) || "iNaturalist katılımcısı",
      license: photo.license_code.toUpperCase(),
      page: `https://www.inaturalist.org/photos/${Number(photo.id)}`,
      source: "iNaturalist",
    });
    if (photos.length >= 12) break;
  }
  return { taxon: { id: Number(taxon.id), name: stripHtml(taxon.name, 80), common: stripHtml(taxon.preferred_common_name, 80) }, photos };
}

/** "CC BY-SA 4.0", "CC0", "Public domain" kabul; NC / ND içerenler ret. */
export function commonsLicenseOk(raw) {
  const lic = String(raw || "").toLowerCase().trim();
  if (!lic) return false;
  if (/\bnc\b|-nc|\bnd\b|-nd|noncommercial|noderiv/.test(lic)) return false;
  return lic === "cc0" || lic.startsWith("public domain") || lic === "pd" || /^cc[ -]by(-sa)?[ -]\d(\.\d)?$/.test(lic);
}

// yaprağıyla tanınan bitkilerde "flower" araması nadir çiçeklerini getirir; bunlarda "plant" aranır
const FOLIAGE = new Set(["Peperomia caperata", "Philodendron erubescens", "Philodendron melanochrysum", "Dracaena reflexa", "Ledebouria socialis", "Hemigraphis alternata", "Iresine herbstii", "Pteris cretica", "Cyrtomium falcatum", "Neoregelia carolinae", "Cryptanthus bivittatus", "Caryota mitis", "Phoenix roebelenii", "Schefflera actinophylla", "Tradescantia fluminensis", "Homalomena rubescens", "Anthurium crystallinum", "Begonia maculata", "Dischidia nummularia", "Cleistocactus strausii", "Parodia leninghausii", "Pachypodium lamerei", "Agave attenuata", "Aristaloe aristata", "Euphorbia lactea", "Orostachys japonica", "Crassula pyramidalis", "Kalanchoe luciae", "Adromischus cooperi", "Ricinus communis", "Cornus alba", "Elaeagnus submacrophylla", "Ailanthus altissima", "Araucaria araucana", "Sequoiadendron giganteum", "Larix decidua", "Cedrus deodara", "Quercus ilex", "Quercus suber", "Casuarina equisetifolia", "Liquidambar styraciflua", "Acer saccharum", "Prunus persica var. nucipersica", "Prunus salicina", "Pyrus pyrifolia", "Rubus phoenicolasius", "Ribes nigrum", "Vaccinium myrtillus", "Tamarindus indica", "Anacardium occidentale", "Cucumis metuliferus", "Brassica oleracea var. sabellica", "Brassica rapa subsp. pekinensis", "Cichorium endivia", "Valerianella locusta", "Beta vulgaris var. cicla", "Colocasia esculenta", "Secale cereale", "Avena sativa", "Sorghum bicolor", "Perilla frutescens", "Viscum album", "Acorus calamus", "Pistia stratiotes", "Anthurium clarinervium", "Thaumatophyllum bipinnatifidum", "Peperomia argyreia", "Pilea cadierei", "Dracaena marginata", "Dracaena angolensis", "Ficus pumila", "Tradescantia spathacea", "Goeppertia makoyana", "Goeppertia insignis", "Gynura aurantiaca", "Plectranthus verticillatus", "Cyperus alternifolius", "Pellaea rotundifolia", "Fatsia japonica", "Radermachera sinica", "Clusia rosea", "Oxalis triangularis", "Crassula perforata", "Sedum rubrotinctum", "Kalanchoe thyrsiflora", "Fenestraria rhopalophylla", "Pachyphytum oviferum", "Agave victoriae-reginae", "Opuntia microdasys", "Ferocactus wislizeni", "Euphorbia obesa", "Physalis alkekengi", "Ophiopogon planiscapus", "Miscanthus sinensis", "Nassella tenuissima", "Callicarpa bodinieri", "Celtis australis", "Alnus glutinosa", "Populus tremula", "Pinus sylvestris", "Cryptomeria japonica", "Brachychiton populneus", "Morus nigra", "Prunus spinosa", "Annona cherimola", "Macadamia integrifolia", "Citrus medica", "Vaccinium macrocarpon", "Luffa aegyptiaca", "Momordica charantia", "Brassica oleracea var. gongylodes", "Brassica oleracea var. viridis", "Brassica rapa subsp. chinensis", "Hordeum vulgare", "Oryza sativa", "Equisetum hyemale", "Aucuba japonica", "Cucurbita moschata", "Vigna unguiculata", "Brassica rapa", "Armoracia rusticana", "Chenopodium quinoa", "Glycine max", "Triticum aestivum", "Trigonella foenum-graecum", "Levisticum officinale", "Anthriscus cerefolium", "Piper nigrum", "Vanilla planifolia", "Cinnamomum verum", "Elettaria cardamomum", "Saccharum officinarum", "Cocos nucifera", "Theobroma cacao", "Citrus bergamia", "Citrus aurantiifolia", "Metasequoia glyptostroboides", "Cupressus leylandii", "Araucaria heterophylla", "Cordyline fruticosa", "Cyperus papyrus", "Euphorbia tirucalli", "Cereus repandus", "Cephalocereus senilis", "Gymnocalycium mihanovichii", "Caladium bicolor", "Hypoestes phyllostachya", "Cissus alata", "Ficus microcarpa", "Monstera adansonii", "Scindapsus pictus", "Rhaphidophora tetrasperma", "Plerandra elegantissima", "Polyscias fruticosa", "Ctenanthe burle-marxii", "Goeppertia orbifolia", "Begonia rex", "Platycerium bifurcatum", "Phlebodium aureum", "Davallia fejeensis", "Selaginella kraussiana", "Soleirolia soleirolii", "Rhapis excelsa", "Brassica oleracea var. italica", "Brassica oleracea var. botrytis", "Brassica oleracea var. gemmifera", "Lens culinaris", "Citrus paradisi", "Citrus aurantium", "Photinia fraseri", "Fagus orientalis", "Abies nordmanniana", "Kroenleinia grusonii", "Pennisetum alopecuroides", "Rhipsalis baccifera", "Stromanthe sanguinea", "Ceropegia woodii", "Beaucarnea recurvata", "Asplenium nidus", "Adiantum", "Aeonium arboreum", "Gasteria", "Persea americana", "Musa", "Ananas comosus", "Lactuca sativa", "Spinacia oleracea", "Lepidium sativum", "Zingiber officinale", "Raphanus sativus", "Daucus carota", "Platanus orientalis", "Quercus robur", "Pinus pinea", "Cupressus sempervirens", "Salix babylonica", "Ginkgo biloba", "Cedrus libani", "Phyllostachys aurea", "Juglans regia", "Artemisia dracunculus", "Urtica dioica",
  "Monstera deliciosa", "Epipremnum aureum", "Dracaena trifasciata", "Zamioculcas zamiifolia", "Aloe vera",
  "Cactaceae", "Echeveria", "Ficus elastica", "Ficus benjamina", "Crassula ovata", "Yucca elephantipes", "Dieffenbachia",
  "Ocimum basilicum", "Mentha spicata", "Salvia rosmarinus",
  "Philodendron hederaceum", "Ficus lyrata", "Dracaena fragrans", "Howea forsteriana", "Dypsis lutescens", "Cycas revoluta", "Aglaonema",
  "Syngonium podophyllum", "Peperomia obtusifolia", "Pilea peperomioides", "Fittonia albivenis", "Maranta leuconeura", "Aspidistra elatior", "Schefflera arboricola",
  "Codiaeum variegatum", "Coleus scutellarioides", "Tillandsia", "Tradescantia zebrina", "Alocasia", "Asparagus setaceus", "Chamaedorea elegans",
  "Lithops", "Haworthia", "Sedum morganianum", "Senecio rowleyanus", "Dionaea muscipula", "Agave americana", "Heuchera",
  "Hosta", "Petroselinum crispum", "Anethum graveolens", "Eruca vesicaria", "Melissa officinalis", "Coriandrum sativum", "Cymbopogon citratus",
  "Laurus nobilis", "Stevia rebaudiana", "Ficus carica", "Acer palmatum", "Buxus sempervirens", "Phoenix canariensis", "Eucalyptus globulus",
  "Thuja occidentalis", "Ligustrum vulgare",
  "Allium cepa", "Allium sativum", "Solanum tuberosum", "Pisum sativum", "Vicia faba", "Abelmoschus esculentus", "Brassica oleracea", "Allium porrum", "Apium graveolens", "Beta vulgaris", "Cynara cardunculus", "Zea mays", "Citrullus lanatus", "Cucumis melo", "Portulaca oleracea", "Citrus sinensis", "Citrus reticulata", "Corylus avellana", "Pistacia vera", "Castanea sativa", "Mangifera indica", "Betula pendula", "Pinus nigra", "Picea abies", "Capparis spinosa", "Pachira aquatica"]);

async function commonsQuery(params) {
  const u = new URL("https://commons.wikimedia.org/w/api.php");
  Object.entries({
    action: "query", format: "json", ...params,
    prop: "imageinfo", iiprop: "url|extmetadata", iiurlwidth: "1200",
    iiextmetadatafilter: "LicenseShortName|Artist|LicenseUrl",
  }).forEach(([k, v]) => u.searchParams.set(k, v));
  const r = await getJSON(u.toString());
  // yoğunlukta Commons 200 ile { error: { code: "cirrussearch-too-busy-error" } } döner; bu "sonuç yok" demek değildir
  return r && !r.error ? r : null;
}

/** Arama çalışmıyorsa türün kategorisindeki dosyalar gelir; ok: false ise sonuç eksik olabilir. */
export async function commons(latin, need) {
  if (need <= 0) return { photos: [], ok: true };
  const found = await commonsQuery({
    generator: "search", gsrsearch: `${latin} ${FOLIAGE.has(latin) ? "plant" : "flower"} filetype:bitmap`, gsrnamespace: "6", gsrlimit: "40",
  });
  if (found) return { photos: commonsPhotos(found, need), ok: true };
  const cat = await commonsQuery({ generator: "categorymembers", gcmtitle: `Category:${latin}`, gcmtype: "file", gcmlimit: "50" });
  // kategoride pul, çizim, belge de olur: yalnızca adında tür adı geçen fotoğraflar
  const pages = Object.values(cat?.query?.pages || {}).filter((p) => /\.(jpe?g|png)$/i.test(p.title || "") && p.title.toLowerCase().includes(latin.toLowerCase()));
  return { photos: commonsPhotos({ query: { pages } }, need), ok: false };
}

/** Commons API yanıtındaki dosyalardan lisansı uygun olanlar (arama ya da tek dosya sorgusu için ortak). */
function commonsPhotos(r, need) {
  const pages = Object.values(r?.query?.pages || {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  const out = [];
  for (const p of pages) {
    const ii = p.imageinfo?.[0]; const m = ii?.extmetadata || {};
    if (!commonsLicenseOk(m.LicenseShortName?.value)) continue;
    const src = httpsOnly(ii?.thumburl), page = httpsOnly(ii?.descriptionurl);
    if (!src || !page || !/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(src)) continue;
    out.push({
      // Wikimedia yalnızca standart küçük resim genişliklerini sunar (330 var, 320 yok)
      src, thumb: src.replace(/\/\d+px-/, "/330px-"),
      author: stripHtml(m.Artist?.value, 120) || "Wikimedia Commons",
      license: stripHtml(m.LicenseShortName.value, 30), page, source: "Wikimedia Commons",
    });
    if (out.length >= need) break;
  }
  return out;
}

/* Rehberdeki 16 bitki için elle seçilmiş fotoğraflar: ilki ana fotoğraf (bitkinin ilk rengine uyan, en tanıdık görünüm),
   sonraki dördü yanındaki mozaik. Galeride varsa bu sırayla başa alınır; ana fotoğraf aramadan düşmüşse dosya adıyla getirilir. */
export const HERO = {
  "Lilium": [
    "https://commons.wikimedia.org/wiki/File:Lilium_flower_detail.jpg",
    "https://commons.wikimedia.org/wiki/File:Lilium_LxO_hybrid_%27Triumphator%27.jpg",
    "https://commons.wikimedia.org/wiki/File:Lilium_%27Nochka%27_02.jpg",
    "https://commons.wikimedia.org/wiki/File:Lilium_bulbiferum_var._bulbiferum_01.JPG",
    "https://commons.wikimedia.org/wiki/File:Lilium_regale,_regal_lily_in_Essex,_England_(cropped).jpg",
  ],
  "Rosa": [
    "https://commons.wikimedia.org/wiki/File:Red_rose_with_black_background.jpg",
    "https://commons.wikimedia.org/wiki/File:Rosa_%27Rosengr%C3%A4fin_Marie_Henriette%27_(actm).jpg",
    "https://commons.wikimedia.org/wiki/File:Rosa_%27Nostalgie%27_(d.j.b)_02.jpg",
    "https://commons.wikimedia.org/wiki/File:Rosa_%27Mr._Darcy%27_(actm)_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Rosa_%27Aspirin_Rose%27_(actm)_01.jpg",
  ],
  "Tulipa": [
    "https://commons.wikimedia.org/wiki/File:Tulip_cultivar_%27Banja_Luka%27_Moscow_Oblast,_Russia,_21_May_2022_(IMGP1191a2).jpg",
    "https://commons.wikimedia.org/wiki/File:Red_and_white_tulip_at_Myddelton_House,_Enfield,_London.jpg",
    "https://commons.wikimedia.org/wiki/File:Tulipa_suaveolens_floriade_to_Canberra.jpg",
    "https://commons.wikimedia.org/wiki/File:Tulipa_flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Tulpe_%27Strong_Gold%27_im_botanischen_Garten_in_M%C3%BCnchen_01.jpg",
  ],
  "Phalaenopsis": [
    "https://www.inaturalist.org/photos/368194406",
    "https://commons.wikimedia.org/wiki/File:Phalaenopsis_(aka).jpg",
    "https://commons.wikimedia.org/wiki/File:Phalaenopsis_cultivar_FR_2012.jpg",
    "https://commons.wikimedia.org/wiki/File:Phalaenopsis_Cultivar_Mini_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Phalaenopsis_orchidee_(actm)_04.jpg",
  ],
  "Leucanthemum vulgare": [
    "https://commons.wikimedia.org/wiki/File:Leucanthemum_vulgare,_the_ox-eye_daisy_from_Kanthalloor,_Idukki_district,_Kerala_06.jpg",
    "https://commons.wikimedia.org/wiki/File:Leucanthemum_vulgare_kz05.jpg",
    "https://commons.wikimedia.org/wiki/File:%D0%A0%D0%BE%D0%BC%D0%B0%D1%88%D0%BA%D0%B0_(%D0%BD%D0%B8%D0%B2%D1%8F%D0%BD%D0%B8%D0%BA)_%D0%B2_%D1%81%D0%B0%D0%B4%D1%83_%D0%92%D0%BE%D1%81%D0%BA%D1%80%D0%B5%D1%81%D0%B5%D0%BD%D1%81%D0%BA%D0%B8%D0%B9_%D1%86%D0%B5%D1%80%D0%BA%D0%B2%D0%B8,_%D0%A8%D1%83%D1%88%D0%B0%D1%80%D1%8B_01.jpg",
    "https://commons.wikimedia.org/wiki/File:IMG_6732-Leucanthemum_vulgare.jpg",
    "https://commons.wikimedia.org/wiki/File:%D0%A0%D0%BE%D0%BC%D0%B0%D1%88%D0%BA%D0%B0_(%D0%BD%D0%B8%D0%B2%D1%8F%D0%BD%D0%B8%D0%BA)_%D0%B2_%D1%81%D0%B0%D0%B4%D1%83_%D0%92%D0%BE%D1%81%D0%BA%D1%80%D0%B5%D1%81%D0%B5%D0%BD%D1%81%D0%BA%D0%B8%D0%B9_%D1%86%D0%B5%D1%80%D0%BA%D0%B2%D0%B8,_%D0%A8%D1%83%D1%88%D0%B0%D1%80%D1%8B_02.jpg",
  ],
  "Helianthus annuus": [
    "https://commons.wikimedia.org/wiki/File:Eberndorf_K%C3%B6cking_Sonnenblumenfeld_Biohof_Tomic_18072014_0792.jpg",
    "https://commons.wikimedia.org/wiki/File:Sunflower_head_2026_G1.jpg",
    "https://commons.wikimedia.org/wiki/File:Sunflower_head_2015_G4.jpg",
    "https://commons.wikimedia.org/wiki/File:Helianthus_annuus_00064.jpg",
    "https://commons.wikimedia.org/wiki/File:Sunflower_l.jpg",
  ],
  "Lavandula angustifolia": [
    "https://commons.wikimedia.org/wiki/File:Lavandula_angustifolia_(English_lavender),_flower_spikes_(SaatPilot).jpg",
    "https://commons.wikimedia.org/wiki/File:Lavandula_angustifolia_lavender_Lavendel_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Lavandula_angustifolia_(English_lavender)_(SaatPilot).jpg",
    "https://commons.wikimedia.org/wiki/File:Lavandula_angustifolia_in_Sedovo_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Lamiales_-_Lavandula_angustifolia_-_4.jpg",
  ],
  "Dianthus caryophyllus": [
    "https://commons.wikimedia.org/wiki/File:Dianthus_caryophyllus_cultivar_1DS-II_2506.jpg",
    "https://commons.wikimedia.org/wiki/File:%E5%BA%B7%E4%B9%83%E9%A6%A8_Dianthus_caryophyllus_-%E9%A6%99%E6%B8%AF%E8%8A%B1%E5%B1%95_Hong_Kong_Flower_Show-_(9450626234).jpg",
    "https://commons.wikimedia.org/wiki/File:%E5%BA%B7%E4%B9%83%E9%A6%A8(%E9%A6%99%E7%9F%B3%E7%AB%B9)_Dianthus_caryophyllus_-%E9%A6%99%E6%B8%AF%E8%8A%B1%E5%B1%95_Hong_Kong_Flower_Show-_(20103253689).jpg",
    "https://commons.wikimedia.org/wiki/File:Carnation_(Dianthus_Caryophyllus)_in_Athens_on_May_25,_2023.jpg",
    "https://commons.wikimedia.org/wiki/File:%E5%BA%B7%E4%B9%83%E9%A6%A8_Dianthus_caryophyllus_Marie_Chabaud_-%E9%A6%99%E6%B8%AF%E8%8A%B1%E5%B1%95_Hong_Kong_Flower_Show-_(9216082536).jpg",
  ],
  "Hyacinthus orientalis": [
    "https://commons.wikimedia.org/wiki/File:Asparagales_-_Hyacinthus_orientalis_4.jpg",
    "https://commons.wikimedia.org/wiki/File:Hyacinthus_orientalis_(common_hyacinth)_(Newark,_Ohio,_USA)_2.jpg",
    "https://commons.wikimedia.org/wiki/File:(MHNT)_%27Hyacinthus_orientalis%27_-_Flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Hyacinth_(Hyacinthus).JPG",
    "https://commons.wikimedia.org/wiki/File:%E9%A2%A8%E4%BF%A1%E5%AD%90_Hyacinthus_orientalis_-%E9%A6%99%E6%B8%AF%E8%8A%B1%E5%B1%95_Hong_Kong_Flower_Show-_(9200964464).jpg",
  ],
  "Narcissus": [
    "https://commons.wikimedia.org/wiki/File:Narcissus_pseudonarcissus_flower_%E2%80%93_front.jpg",
    "https://commons.wikimedia.org/wiki/File:Narcissus_poeticus_Spechtensee_01.JPG",
    "https://commons.wikimedia.org/wiki/File:Narcissus_%27Ipi_Tombi%27_Flower_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Narcis_(Narcissus)_d.j.b_02.jpg",
    "https://commons.wikimedia.org/wiki/File:Narcissus-tazetta-2014-Zachi-Evenor.jpg",
  ],
  "Chrysanthemum morifolium": [
    "https://www.inaturalist.org/photos/53487018",
    "https://commons.wikimedia.org/wiki/File:Chrysanthemum_morifolium_(2).JPG",
    "https://commons.wikimedia.org/wiki/File:Chrysanthemum_morifolium_Flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Chrysantheme_rot_tautropfen_-20191024-RM-102058.jpg",
    "https://commons.wikimedia.org/wiki/File:Chrysanthemum_%C3%97_morifolium_Flowers_10.jpg",
  ],
  "Hydrangea macrophylla": [
    "https://commons.wikimedia.org/wiki/File:Hydrangea_macrophylla_-_Hortensia_hydrangea.jpg",
    "https://commons.wikimedia.org/wiki/File:Hydrangea_macrophylla,_L%C3%A9vis.jpg",
    "https://commons.wikimedia.org/wiki/File:Hydrangea_macrophylla_(Hortensia).JPG",
    "https://commons.wikimedia.org/wiki/File:Hydrangea_macrophylla_in_the_park_of_the_Castle_of_Selles-sur-Cher_02.jpg",
    "https://commons.wikimedia.org/wiki/File:Hydrangea_macrophylla_flowers.jpg",
  ],
  "Streptocarpus ionanthus": [
    "https://commons.wikimedia.org/wiki/File:Usambaraveilchen_1826.JPG",
    "https://commons.wikimedia.org/wiki/File:Saintpaulia_(cultivar)_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Saintpaulia_%27Red_Velvet%27_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Saintpaulia_%27Volshebnye_Sny%27_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Planta_para_interiores.jpg",
  ],
  "Gerbera jamesonii": [
    "https://commons.wikimedia.org/wiki/File:Gerbera_Jamesonii_-_flower_view_03.jpg",
    "https://commons.wikimedia.org/wiki/File:Gerbera_jamesonii_in_Kolkata.jpg",
    "https://commons.wikimedia.org/wiki/File:Gerbera_Jamesonii_-_flower_view_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Gerbera_jamesonii-1.JPG",
    "https://commons.wikimedia.org/wiki/File:Gerbera_daisy_orange001.jpg",
  ],
  "Paeonia lactiflora": [
    "https://commons.wikimedia.org/wiki/File:Paeonia_lactiflora_2021_06_20_Kumpula_0565.jpg",
    "https://commons.wikimedia.org/wiki/File:Paeonia_lactiflora_2021_06_20_Kumpula_0387.jpg",
    "https://commons.wikimedia.org/wiki/File:Paeonia_lactiflora_Blaze.jpg",
    "https://commons.wikimedia.org/wiki/File:Paeonia_lactiflora_Barrington_Bride.jpg",
    "https://commons.wikimedia.org/wiki/File:Paeonia_lactiflora_unid_cultivar_3.jpg",
  ],
  "Olea europaea": [
    "https://www.inaturalist.org/photos/95624108",
    "https://commons.wikimedia.org/wiki/File:Olea_europaea_fruit_Navarre_St_7th_Brigade_Park_Chermside_L1050166.jpg",
    "https://commons.wikimedia.org/wiki/File:Olea_europaea_2356_flowers.jpg",
    "https://commons.wikimedia.org/wiki/File:Olea_europaea_Olive_%E1%83%96%E1%83%94%E1%83%97%E1%83%98%E1%83%A1%E1%83%AE%E1%83%98%E1%83%9A%E1%83%98.jpg",
    "https://commons.wikimedia.org/wiki/File:Olea_europaea_003.JPG",
  ],
  "Monstera deliciosa": [
    "https://commons.wikimedia.org/wiki/File:Monstera_deliciosa_Monstera_dziurawa_2024-01-20_Malaga_03.jpg",
    "https://commons.wikimedia.org/wiki/File:Fruit_Salad_Plant_(Monstera_deliciosa).jpg",
    "https://commons.wikimedia.org/wiki/File:Monstera_deliciosa_Swiss_Cheese_Plant_%E1%83%9B%E1%83%9D%E1%83%9C%E1%83%A1%E1%83%A2%E1%83%94%E1%83%A0%E1%83%90.JPG",
    "https://commons.wikimedia.org/wiki/File:Monstera_deliciosa_Monstera_dziurawa_2023-10-31_02.jpg",
    "https://commons.wikimedia.org/wiki/File:Fruit_Salad_Plant_(Monstera_deliciosa_%27Albo-Variegata%27).jpg",
  ],
  "Epipremnum aureum": [
    "https://commons.wikimedia.org/wiki/File:Epipremnum_aureum_31082012.jpg",
    "https://commons.wikimedia.org/wiki/File:Money_plant(Epipremnum_Aureum).jpg",
    "https://commons.wikimedia.org/wiki/File:Epipremnum_aureum_(Marble_Queen)_houseplant.png",
    "https://commons.wikimedia.org/wiki/File:Money_plant_(Epipremnum_aureum)_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Money_Plant_(Epipremnum_aureum_%27N%27_Joy%27)_2.jpg",
  ],
  "Dracaena trifasciata": [
    "https://commons.wikimedia.org/wiki/File:Dracaena_trifasciata_21744978.jpg",
    "https://commons.wikimedia.org/wiki/File:Dracaena_trifasciata_60105757.jpg",
    "https://commons.wikimedia.org/wiki/File:Dracaena_trifasciata_177940020.jpg",
    "https://commons.wikimedia.org/wiki/File:Dracaena_trifasciata_120738827.jpg",
    "https://commons.wikimedia.org/wiki/File:Dracaena_trifasciata_58878359.jpg",
  ],
  "Zamioculcas zamiifolia": [
    "https://commons.wikimedia.org/wiki/File:ZZ_Plant_(Zamioculcas_zamiifolia).jpg",
    "https://commons.wikimedia.org/wiki/File:Zamioculcas_zamiifolia_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Zamioculcas_zamiifolia_8zz.jpg",
    "https://commons.wikimedia.org/wiki/File:Zamioculcas_zamiifolia_10zz.jpg",
    "https://commons.wikimedia.org/wiki/File:ZZ_Plant_(Zamioculcas_zamiifolia)_1.jpg",
  ],
  "Aloe vera": [
    "https://commons.wikimedia.org/wiki/File:Aloe_Vera_Plant_3.jpg",
    "https://commons.wikimedia.org/wiki/File:Aloe_Vera_Plant_4.jpg",
    "https://commons.wikimedia.org/wiki/File:Aloe_vera_(Asphodelaceae).jpg",
    "https://commons.wikimedia.org/wiki/File:A_potted_aloe_vera_plant.jpg",
    "https://commons.wikimedia.org/wiki/File:Aloe_vera_(51653).jpg",
  ],
  "Cactaceae": [
    "https://commons.wikimedia.org/wiki/File:Pachycereus_pringlei_forest.jpg",
    "https://www.inaturalist.org/photos/33108041",
    "https://commons.wikimedia.org/wiki/File:Ferocactus_wislizeni_(Fishhook_Barrel_Cactus)_fruit.jpg",
    "https://commons.wikimedia.org/wiki/File:Cactaceae_in_Suan_Luang_Rama_9_Photographed_by_Trisorn_Triboon_(46).jpg",
    "https://commons.wikimedia.org/wiki/File:Cactaceae_-_Oasis_Park_botanical_garden_-_Fuerteventura_-_04.jpg",
  ],
  "Echeveria": [
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Echeveria_secunda.jpg",
    "https://commons.wikimedia.org/wiki/File:Echeveria_secunda_8840.jpg",
    "https://commons.wikimedia.org/wiki/File:Echeveria_harmsii_in_Botanischer_Garten_Muenster.jpg",
    "https://commons.wikimedia.org/wiki/File:Echeveria_pulvinata,_Jard%C3%ADn_Bot%C3%A1nico,_M%C3%BAnich,_Alemania,_2013-09-08,_DD_01.JPG",
    "https://commons.wikimedia.org/wiki/File:Echeveria_%E2%80%98Rainbow%E2%80%99_(variegata).jpg",
  ],
  "Spathiphyllum": [
    "https://commons.wikimedia.org/wiki/File:Peace_lily_-_1_-_cropped.jpg",
    "https://www.inaturalist.org/photos/439386",
    "https://commons.wikimedia.org/wiki/File:Spathiphyllum-Flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Spathiphyllum_cannaefolium-yercaud-salem-India.JPG",
    "https://commons.wikimedia.org/wiki/File:Spathiphyllum_cannifolium_kz2.jpg",
  ],
  "Euphorbia pulcherrima": [
    "https://commons.wikimedia.org/wiki/File:Euphorbia_pulcherrima_cultivar-B_5Dsr_4013.jpg",
    "https://commons.wikimedia.org/wiki/File:Euphorbia_pulcherrima_cultivar-B_5Dsr_4014.jpg",
    "https://commons.wikimedia.org/wiki/File:Euphorbia_pulcherrima_cultivar-B_5Dsr_4022.jpg",
    "https://commons.wikimedia.org/wiki/File:Euphorbia_pulcherrima_%27Alaska%27,_Longwood_Gardens_2024_02.jpg",
    "https://commons.wikimedia.org/wiki/File:Euphorbia_pulcherrima_%27Ice_Punch%27,_Longwood_Gardens_2024_01.jpg",
  ],
  "Pelargonium": [
    "https://commons.wikimedia.org/wiki/File:Pelargonium_2025_G1.jpg",
    "https://commons.wikimedia.org/wiki/File:Pelargonium_inquinans_flower_in_Bhopal.jpg",
    "https://commons.wikimedia.org/wiki/File:Pelargonium-Sitia-Crete-2.jpg",
    "https://commons.wikimedia.org/wiki/File:Pelargonium-Sitia-Crete-5.jpg",
    "https://commons.wikimedia.org/wiki/File:Pelargonium_flower_macro.jpg",
  ],
  "Begonia": [
    "https://commons.wikimedia.org/wiki/File:Begonia_pink,.jpg",
    "https://commons.wikimedia.org/wiki/File:Begonia_%27Saturn%27,_Tatton_Park.jpg",
    "https://commons.wikimedia.org/wiki/File:White_Begonia_Bloom.jpg",
    "https://commons.wikimedia.org/wiki/File:Begonia_semperflorens_male_flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Begonia_U485_female_flower.jpg",
  ],
  "Ficus elastica": [
    "https://commons.wikimedia.org/wiki/File:Ficus_elastica_81315295.jpg",
    "https://commons.wikimedia.org/wiki/File:Ficus_November_2008-1.jpg",
    "https://commons.wikimedia.org/wiki/File:Ficus_elastica_59867379.jpg",
    "https://commons.wikimedia.org/wiki/File:Ficus_elastica_60622992.jpg",
    "https://commons.wikimedia.org/wiki/File:Backlit_ficus_elastica_leaf_texture_2014_02.jpg",
  ],
  "Ficus benjamina": [
    "https://commons.wikimedia.org/wiki/File:Ficus_benjamina-weeping_fig-benjamin_fig_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Ficus_benjamina_Household_Plant.jpg",
    "https://commons.wikimedia.org/wiki/File:Ficus_benjamina_at_University_of_Kyrenia.jpg",
    "https://www.inaturalist.org/photos/31479359",
    "https://commons.wikimedia.org/wiki/File:Ficus_benjamina-weeping_fig-benjamin_fig_03.jpg",
  ],
  "Crassula ovata": [
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Crassula_ovata_-_Serres_du_Museum_de_Toulouse.jpg",
    "https://commons.wikimedia.org/wiki/File:Jade_Plant_(Crassula_ovata).jpg",
    "https://commons.wikimedia.org/wiki/File:Crassulaceae_Crassula_ovata_2.1.jpg",
    "https://commons.wikimedia.org/wiki/File:Crassula_ovata_fleurs_FR_2013.jpg",
    "https://commons.wikimedia.org/wiki/File:A_40_year_old_jade_plant_(Crassula_ovata).jpg",
  ],
  "Yucca elephantipes": [
    "https://commons.wikimedia.org/wiki/File:Yucca_elephantipes_%27Silver_Star%27_Plant_2000px.jpg",
    "https://commons.wikimedia.org/wiki/File:Yucca_elephantipes-Stammsteckling.jpg",
    "https://commons.wikimedia.org/wiki/File:Yucca_gigantea_(Yucca_elephantipes)_-_Fruit_and_Spice_Park_-_Homestead,_Florida_-_DSC08919.jpg",
    "https://www.inaturalist.org/photos/62056284",
    "https://commons.wikimedia.org/wiki/File:Yucca_gigantea_-_Jard%C3%ADn_Bot%C3%A1nico_Canario_Viera_y_Clavijo_-_Gran_Canaria.jpg",
  ],
  "Dieffenbachia": [
    "https://commons.wikimedia.org/wiki/File:Dieffenbachia_amoena_plant,_April_2023.jpg",
    "https://commons.wikimedia.org/wiki/File:Dumb_Cane_(Dieffenbachia)_plant.jpg",
    "https://commons.wikimedia.org/wiki/File:Dieffenbachia_seguine_kz03.jpg",
    "https://commons.wikimedia.org/wiki/File:Dieffenbachia_Tropic_Marianne_02.jpg",
    "https://commons.wikimedia.org/wiki/File:Dieffenbachia_plant.jpg",
  ],
  "Anthurium andraeanum": [
    "https://commons.wikimedia.org/wiki/File:Anthurium_andraeanum_flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Anthurium_andraeanum_Flamingo_flower_Barbados_0987.jpg",
    "https://commons.wikimedia.org/wiki/File:Anthurium_(Flamingoplant)_12-08-2019_(actm)_03.jpg",
    "https://commons.wikimedia.org/wiki/File:Anthurium_Andraenum_Flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Anthurium_andraeanum_%27Antherzek%27,_Longwood_Gardens_2024_03.jpg",
  ],
  "Kalanchoe blossfeldiana": [
    "https://commons.wikimedia.org/wiki/File:Kalanchoe_blossfeldiana_Plant-_082558.jpg",
    "https://commons.wikimedia.org/wiki/File:Kalanchoe_blossfeldiana_Plant-_082548.jpg",
    "https://commons.wikimedia.org/wiki/File:%E0%B8%81%E0%B8%B8%E0%B8%AB%E0%B8%A5%E0%B8%B2%E0%B8%9A%E0%B8%AB%E0%B8%B4%E0%B8%99_Kalanchoe_blossfeldiana_Poelln._and_hybrids_(3).jpg",
    "https://commons.wikimedia.org/wiki/File:2025_Kalanchoe_blossfeldiana_Poelin._Santiago_de_Compostela._Galiza.jpg",
    "https://commons.wikimedia.org/wiki/File:%E0%B8%81%E0%B8%B8%E0%B8%AB%E0%B8%A5%E0%B8%B2%E0%B8%9A%E0%B8%AB%E0%B8%B4%E0%B8%99_Kalanchoe_blossfeldiana_Poelln._and_hybrids_(4).jpg",
  ],
  "Cyclamen persicum": [
    "https://commons.wikimedia.org/wiki/File:CyclamenPersicumMill20.jpg",
    "https://commons.wikimedia.org/wiki/File:Cyclamen_persicum_(Myrsinaceae)_flower_2.jpg",
    "https://commons.wikimedia.org/wiki/File:Cyclamen_persicum_kz3.jpg",
    "https://commons.wikimedia.org/wiki/File:Cyclamen_persicum_Mill._(Myrsinaceae)_flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Cyclamen_persicum_kz08.jpg",
  ],
  "Ocimum basilicum": [
    "https://commons.wikimedia.org/wiki/File:Ocimum_basilicum_15-p.bot-ocim.basil-01.jpg",
    "https://commons.wikimedia.org/wiki/File:Ocimum_basilicum_CG_NBG_LR.jpg",
    "https://commons.wikimedia.org/wiki/File:-2019-07-20_Purple_basil,_(Ocimum_basilicum),_Trimingham.JPG",
    "https://commons.wikimedia.org/wiki/File:-2020-06-25_Basil_plant_(Ocimum_basilicum),_Trimingham.JPG",
  ],
  "Mentha spicata": [
    "https://commons.wikimedia.org/wiki/File:Mentha_spicata_var._crispa_002.JPG",
    "https://commons.wikimedia.org/wiki/File:Starr_080607-7255_Mentha_x_spicata.jpg",
    "https://commons.wikimedia.org/wiki/File:-2019-10-31_Garden_Mint_(Mentha_spicata),_Trimingham.JPG",
    "https://www.inaturalist.org/photos/85965702",
    "https://www.inaturalist.org/photos/22667704",
  ],
  "Salvia rosmarinus": [
    "https://commons.wikimedia.org/wiki/File:Rosmarinus_officinalis_(1).jpg",
    "https://commons.wikimedia.org/wiki/File:Rosmarinus_officinalis133095382.jpg",
    "https://commons.wikimedia.org/wiki/File:Rosmarinus_officinalis_als_Tischdekoration_Juni_2012.JPG",
    "https://commons.wikimedia.org/wiki/File:Salvia_rosmarinus_5Dsr_0089.jpg",
  ],
  "Jasminum officinale": [
    "https://commons.wikimedia.org/wiki/File:Jasminum_officinale.JPG",
    "https://commons.wikimedia.org/wiki/File:Jasminum_officionale_flowers,_74_Sunbury_St_Geebung_IMGP2384.jpg",
    "https://commons.wikimedia.org/wiki/File:Jasminum_officionale_flowers,_74_Sunbury_St_Geebung_IMGP2383.jpg",
    "https://www.inaturalist.org/photos/496730426",
    "https://commons.wikimedia.org/wiki/File:Jasmine_flower_(20210).jpg",
  ],
  "Bougainvillea": [
    "https://commons.wikimedia.org/wiki/File:Bougainvillea_flower_image.jpg",
    "https://commons.wikimedia.org/wiki/File:Bougainvillea_flower_(94868).jpg",
    "https://commons.wikimedia.org/wiki/File:Bougainvillea_flower_(11215).jpg",
    "https://commons.wikimedia.org/wiki/File:Bougainvillea_flower_at_Pulikurumba.jpg",
    "https://commons.wikimedia.org/wiki/File:Bougainvillea_Flower_(15).jpg",
  ],
  "Strelitzia reginae": [
    "https://commons.wikimedia.org/wiki/File:Strelitzia_reginae_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Strelitzia_reginae_02.jpg",
    "https://commons.wikimedia.org/wiki/File:Strelitzia_April_2015-1.jpg",
    "https://commons.wikimedia.org/wiki/File:Strelitzia_larger.jpg",
    "https://commons.wikimedia.org/wiki/File:Ave_del_para%C3%ADso_(Strelitzia_reginae),_Conservatorio_bot%C3%A1nico,_Fort_Wayne,_Indiana,_Estados_Unidos,_2012-11-12,_DD_01.jpg",
  ],
  "Calendula officinalis": [
    "https://commons.wikimedia.org/wiki/File:Ringelblume_(Calendula_officinalis)_Bl%C3%BCte_focus_stack-20220619-RM-165610.jpg",
    "https://commons.wikimedia.org/wiki/File:Calendula_officinalis_12012015.jpg",
    "https://commons.wikimedia.org/wiki/File:Calendula_officinalis_03012015_(2).jpg",
    "https://commons.wikimedia.org/wiki/File:Calendula-officinalis-Sitia-Crete-Greece.jpg",
    "https://commons.wikimedia.org/wiki/File:Calendula_officinalis_27122014_(4).jpg",
  ],
  "Delphinium elatum": [
    "https://www.inaturalist.org/photos/311273574",
    "https://commons.wikimedia.org/wiki/File:Rittersporn_(Delphinium_elatum)_mit_Wassertropfen-20160612-RM-123819.jpg",
    "https://commons.wikimedia.org/wiki/File:Delphinium_elatum-IMG_0689.jpg",
    "https://commons.wikimedia.org/wiki/File:%E1%83%93%E1%83%94%E1%83%96%E1%83%A3%E1%83%A0%E1%83%90_Delphinium_elatum_hoher_Rittersporn.jpg",
    "https://commons.wikimedia.org/wiki/File:Delphinium_elatum_-_Flickr_-_peganum_(1).jpg",
  ],
  "Eruca vesicaria": [
    "https://commons.wikimedia.org/wiki/File:Eruca_sativa_1_IP0206101.jpg",
    "https://commons.wikimedia.org/wiki/File:Eruca_sativa_1.JPG",
    "https://commons.wikimedia.org/wiki/File:Eruca_sativa_II.jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_070906-8898_Eruca_vesicaria_subsp._sativa.jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_070906-8899_Eruca_vesicaria_subsp._sativa.jpg",
  ],
  "Fritillaria imperialis": [
    "https://commons.wikimedia.org/wiki/File:Crown_Imperial_(Fritillaria_imperialis)_-_geograph.org.uk_-_3433351.jpg",
    "https://commons.wikimedia.org/wiki/File:Corona_imperial_(Fritillaria_imperialis),_Jard%C3%ADn_Bot%C3%A1nico,_M%C3%BAnich,_Alemania_2012-04-21,_DD_01.JPG",
    "https://commons.wikimedia.org/wiki/File:Fritillaria_imperialis_in_Turckheim_(2).jpg",
    "https://commons.wikimedia.org/wiki/File:Fritillaria_Imperialis_Iran.jpg",
    "https://commons.wikimedia.org/wiki/File:Crown_Imperial_Fritillaria_imperialis_Rubra_Maxima_Newark_Park_Ozleworth_Gloucestershire_England_02.jpg",
  ],
  "Ficus carica": [
    "https://commons.wikimedia.org/wiki/File:Ficus_carica_Figowiec_pospolity_2021-06-09_02.jpg",
    "https://commons.wikimedia.org/wiki/File:Ficus_bud.JPG",
    "https://commons.wikimedia.org/wiki/File:Fig_(Ficus_carica)_leaves,_Parque_do_Monteiro-Mor,_Lisboa,_Portugal_julesvernex2.jpg",
    "https://commons.wikimedia.org/wiki/File:Reticulate_veins_in_leaf_of_Ficus_carica_IMG_9202s.jpg",
  ],
  "Verbena": [
    "https://commons.wikimedia.org/wiki/File:Bloeiwijze_van_Verbena_bonariensis._07-09-2024._(d.j.b).jpg",
    "https://commons.wikimedia.org/wiki/File:Verbena_rigida_flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Verbena_hastata_(blue_vervain)_5_(39443761561).jpg",
    "https://commons.wikimedia.org/wiki/File:Verbena_hastata_0003.JPG",
    "https://commons.wikimedia.org/wiki/File:Verbena_hastata_(blue_vervain)_6_(27666573389).jpg",
  ],
  "Ligustrum vulgare": [
    "https://commons.wikimedia.org/wiki/File:Atlas_roslin_pl_Ligustr_pospolity_1234_7305.jpg",
    "https://commons.wikimedia.org/wiki/File:Atlas_roslin_pl_Ligustr_pospolity_1238_7305.jpg",
    "https://commons.wikimedia.org/wiki/File:Atlas_roslin_pl_Ligustr_pospolity_3277_7305.jpg",
    "https://commons.wikimedia.org/wiki/File:Atlas_roslin_pl_Ligustr_pospolity_3278_7305.jpg",
    "https://commons.wikimedia.org/wiki/File:Atlas_roslin_pl_Ligustr_pospolity_1240_7305.jpg",
  ],
  "Polianthes tuberosa": [
    "https://commons.wikimedia.org/wiki/File:Polianthes_tuberosa_flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_070906-9086_Polianthes_tuberosa.jpg",
    "https://commons.wikimedia.org/wiki/File:Polianthes_tuberosa,_Burdwan,_West_Bengal,_India_25_10_2012.jpg",
    "https://commons.wikimedia.org/wiki/File:Polianthes_tuberosa,_Burdwan,_West_Bengal,_India_31_01_2013.jpg",
  ],
  "Hypericum perforatum": [
    "https://www.inaturalist.org/photos/174199401",
    "https://www.inaturalist.org/photos/80103101",
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Hypericum_perforatum_flower_and_buttons.jpg",
    "https://commons.wikimedia.org/wiki/File:Hypericum_perforatum_kz07.jpg",
  ],
  "Osteospermum": [
    "https://commons.wikimedia.org/wiki/File:African_Cape_Daisy_(Osteospermum_barberiae).jpg",
    "https://commons.wikimedia.org/wiki/File:African_daisy_(Osteospermum_sp._%27Pink_Whirls%27).jpg",
    "https://commons.wikimedia.org/wiki/File:Osteospermum_flower_2.jpg",
    "https://commons.wikimedia.org/wiki/File:Osteospermum_flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Osteospermum_hybrid_August_2026-8.jpg",
  ],
  "Bidens ferulifolia": [
    "https://commons.wikimedia.org/wiki/File:Bidens_ferulifolia_2019-07-17_2954.jpg",
    "https://commons.wikimedia.org/wiki/File:Bidens_Ferulifolia_Beaming_Bright_(106297143).jpeg",
    "https://commons.wikimedia.org/wiki/File:Beaming_Bidens_(187858753).jpeg",
    "https://commons.wikimedia.org/wiki/File:Bidens_ferulifolia_2019-08-11_3697.jpg",
    "https://commons.wikimedia.org/wiki/File:Wild_Ferulifolia_(147311123).jpeg",
  ],
  "Valeriana officinalis": [
    "https://commons.wikimedia.org/wiki/File:Spotted_longhorn_(Rutpela_maculata)_female_on_common_valerian_(Valeriana_officinalis)_Ruggeller_Riet.jpg",
    "https://commons.wikimedia.org/wiki/File:Valeriana_officinalis_jfg1.jpg",
    "https://commons.wikimedia.org/wiki/File:Valeriana_officinalis_Bl%C3%BCten.jpg",
    "https://commons.wikimedia.org/wiki/File:Valeriana_officinalis_inflorescence_-_Niitv%C3%A4lja.jpg",
  ],
  "Jasminum nudiflorum": [
    "https://commons.wikimedia.org/wiki/File:%E8%BF%8E%E6%98%A5%E8%8A%B1_Jasminum_nudiflorum_-%E9%A6%99%E6%B8%AF%E8%8A%B1%E5%B1%95_Hong_Kong_Flower_Show-_(9213337429).jpg",
    "https://commons.wikimedia.org/wiki/File:Jasminum_nudiflorum_HD.JPG",
    "https://commons.wikimedia.org/wiki/File:%E8%BF%8E%E6%98%A5%E8%8A%B1-%E9%87%8D%E7%93%A3_Jasminum_nudiflorum_-%E9%A6%99%E6%B8%AF%E5%8B%95%E6%A4%8D%E7%89%A9%E5%85%AC%E5%9C%92_Hong_Kong_Botanical_Garden-_(9216112892).jpg",
    "https://commons.wikimedia.org/wiki/File:Jasminum_nudiflorum_in_Gers_(1).jpg",
  ],
  "Plumbago auriculata": [
    "https://commons.wikimedia.org/wiki/File:Bloem_van_een_Plumbago_auriculata._04-10-2024._(d.j.b).jpg",
    "https://commons.wikimedia.org/wiki/File:Plumbago_auriculata_July_2026-3.jpg",
    "https://commons.wikimedia.org/wiki/File:Blue_plumbago_(Plumbago_auriculata)._Astypalaia,_Greece.jpg",
    "https://commons.wikimedia.org/wiki/File:Plumbago_auriculata_2718.jpg",
    "https://commons.wikimedia.org/wiki/File:Fleur_Plumbago_Auriculata_Zaghouan_NP.jpg",
  ],
  "Catharanthus roseus": [
    "https://commons.wikimedia.org/wiki/File:Catharanthus_roseus_flower_with_rain_droplets.jpg",
    "https://commons.wikimedia.org/wiki/File:Catharanthus_roseus24_08_2012_(2).JPG",
    "https://commons.wikimedia.org/wiki/File:Catharanthus_roseus_08806.JPG",
    "https://commons.wikimedia.org/wiki/File:Catharanthus_roseus_01498.JPG",
    "https://commons.wikimedia.org/wiki/File:Catharanthus_roseus_26_10_2009.jpg",
  ],
  "Nigella damascena": [
    "https://commons.wikimedia.org/wiki/File:Nigella_damascena_BW_2014-06-08_16-38-13.jpg",
    "https://commons.wikimedia.org/wiki/File:Nigella_damascena_BW_2014-06-08_16-37-48.jpg",
    "https://commons.wikimedia.org/wiki/File:Nigella_damascena_in_Stari_Grad,_Hvar,_Croatia_20230529.jpg",
    "https://commons.wikimedia.org/wiki/File:Nigella_damascena_in_Stari_Grad,_Hvar,_Croatia_20230527_03.jpg",
    "https://commons.wikimedia.org/wiki/File:Nigella_damascena_BW_2014-06-08_16-38-00.jpg",
  ],
  "Erica carnea": [
    "https://commons.wikimedia.org/wiki/File:Erica_carnea_IP0803009.jpg",
    "https://commons.wikimedia.org/wiki/File:Erica_carnea_kz02.jpg",
    "https://commons.wikimedia.org/wiki/File:Erica_carnea_kz01.jpg",
    "https://commons.wikimedia.org/wiki/File:Erica_carnea_%27Challenger%27_(Ericaceae)_flower.jpg",
  ],
  "Abutilon": [
    "https://commons.wikimedia.org/wiki/File:Abutilon_pycnodon_1DS-II_3-0594.jpg",
    "https://commons.wikimedia.org/wiki/File:Abutilon_pycnodon_1DS-II_3-0595.jpg",
    "https://commons.wikimedia.org/wiki/File:Abutilon_x_hybridum_%27Moonchimes%27_Flower_2800px.jpg",
    "https://commons.wikimedia.org/wiki/File:Abutilon_fraseri_flower.jpg",
  ],
  "Beaucarnea recurvata": [
    "https://commons.wikimedia.org/wiki/File:Beaucarnea_recurvata_-_Lyman_Plant_House,_Smith_College_-_DSC04345.JPG",
    "https://commons.wikimedia.org/wiki/File:Beaucarnea_recurvata_Bokarnea_odgi%C4%99ta_2023-02-24_02.jpg",
    "https://commons.wikimedia.org/wiki/File:Beaucarnea_recurvata,_Ocampo,_Tamaulipas,_Mexico_1.jpg",
  ],
  "Adiantum": [
    "https://commons.wikimedia.org/wiki/File:Flora_of_Wayanad_0112.jpg",
    "https://commons.wikimedia.org/wiki/File:Adiantum_Sp_5511.jpg",
    "https://commons.wikimedia.org/wiki/File:Adiantum_incisum-2-ghatroad-yercaud-salem-India.JPG",
    "https://www.inaturalist.org/photos/135557325",
  ],
  "Gasteria": [
    "https://commons.wikimedia.org/wiki/File:Gasteria_bicolor_var._liliputana_kz01.jpg",
    "https://commons.wikimedia.org/wiki/File:Asphodelaceae_Gasteria_disticha_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Gasteria_batesiana_kz01.jpg",
    "https://commons.wikimedia.org/wiki/File:Gasteria_gracilis_Baker.JPG",
  ],
  "Vaccinium corymbosum": [
    "https://commons.wikimedia.org/wiki/File:Vaccinium_corymbosum_Bl%C3%BCten.jpg",
    "https://commons.wikimedia.org/wiki/File:Vaccinium_corymbosum_Northland_1zz.jpg",
    "https://commons.wikimedia.org/wiki/File:Vaccinium_corymbosum_Patriot_1zz.jpg",
  ],
  "Malus domestica": [
    "https://commons.wikimedia.org/wiki/File:Flowers_of_Malus_domestica_(26).jpg",
    "https://commons.wikimedia.org/wiki/File:Malus_domestica_a1.jpg",
    "https://commons.wikimedia.org/wiki/File:Flowers_of_Malus_domestica_(25).jpg",
    "https://commons.wikimedia.org/wiki/File:Malus_domestica_(Apple)_flowers.jpg",
  ],
  "Lactuca sativa": [
    "https://commons.wikimedia.org/wiki/File:Lactuca_sativa_var._(2).jpg",
    "https://commons.wikimedia.org/wiki/File:Lactuca_sativa_%27Ashbrook%27.jpg",
    "https://commons.wikimedia.org/wiki/File:Lactuca_sativa_%27Lollo_Bionda%27.jpg",
  ],
  "Spinacia oleracea": [
    "https://commons.wikimedia.org/wiki/File:Spinach_plant_4in.jpg",
    "https://commons.wikimedia.org/wiki/File:Palak_-_spinach_plant_from_lalbagh_2350.JPG",
    "https://commons.wikimedia.org/wiki/File:Newly_planted_Spinach.jpg",
    "https://commons.wikimedia.org/wiki/File:Spinazie_vrouwelijke_plant_(Spinacia_oleracea_female_plant).jpg",
  ],
  "Cucurbita pepo": [
    "https://commons.wikimedia.org/wiki/File:Cucurbita_pepo_Zucchini_flower_and_plant.jpg",
    "https://commons.wikimedia.org/wiki/File:Cucurbita_pepo_flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_080815-9758_Cucurbita_pepo.jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_080815-9761_Cucurbita_pepo.jpg",
  ],
  "Solanum melongena": [
    "https://commons.wikimedia.org/wiki/File:Solanum_melongena_flower_on_white_background.jpg",
    "https://commons.wikimedia.org/wiki/File:Flower_of_brinjal,_solanum_melongena.jpg",
    "https://commons.wikimedia.org/wiki/File:Solanum_melongena_flower_on_black_background.jpg",
    "https://commons.wikimedia.org/wiki/File:Solanum_melongena_flower.JPG",
  ],
  "Ceropegia woodii": [
    "https://commons.wikimedia.org/wiki/File:Ceropegia_linearis_subsp._woodii_(22656199466).jpg",
    "https://commons.wikimedia.org/wiki/File:Ceropegia_woodii_2017-09-27_5141.jpg",
    "https://commons.wikimedia.org/wiki/File:Ceropegia_woodii_2017-09-27_5145.jpg",
  ],
  "Daucus carota": [
    "https://commons.wikimedia.org/wiki/File:Wilde_peen_(Daucus_carota)._06-09-2023._(actm.)_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Wilde_peen_(Daucus_carota)._06-09-2023._(actm.)_03.jpg",
    "https://commons.wikimedia.org/wiki/File:Wild_carrot_(74901).jpg",
  ],
  "Lepidium sativum": [
    "https://commons.wikimedia.org/wiki/File:Lepidium_sativum_sl23.jpg",
    "https://commons.wikimedia.org/wiki/File:Lepidium_sativum_sl28.jpg",
    "https://commons.wikimedia.org/wiki/File:Lepidium_sativum_sl13.jpg",
  ],
  "Zingiber officinale": [
    "https://commons.wikimedia.org/wiki/File:Ginger_Plant_vs.jpg",
    "https://commons.wikimedia.org/wiki/File:Ingwer_(Zingiber_officinale)_Freiland_Anbau_Pflanze-3-Josef_Schlaghecken.jpg",
    "https://commons.wikimedia.org/wiki/File:A_lush_clump_of_green_Zingiber_officinale_stalks,_locally_known_as_Ada_in_Assam,_growing_in_a_backyard_herb_garden.jpg",
    "https://commons.wikimedia.org/wiki/File:Ingwer_(Zingiber_officinale)_Freiland_Anbau_Pflanze-1-Josef_Schlaghecken.jpg",
  ],
  "Pimpinella anisum": [
    "https://commons.wikimedia.org/wiki/File:Pimpinella_anisum_(anise),_close-up_of_delicate_white_flower_umbels_(SaatPilot).jpg",
    "https://commons.wikimedia.org/wiki/File:Pimpinella_anisum_(anise),_anise_with_white_umbels_and_finely_divided_leaves_in_a_garden_(SaatPilot).jpg",
    "https://commons.wikimedia.org/wiki/File:Pimpinella_anisum-2-hrs-yercaud-salem-India.jpg",
  ],
  "Sambucus nigra": [
    "https://commons.wikimedia.org/wiki/File:00_3775_Schwarzer_Hollunder_(Sambucus_nigra).jpg",
    "https://commons.wikimedia.org/wiki/File:Elder_flower_(Sambucus_nigra),_Bishopstone_-_geograph.org.uk_-_1360308.jpg",
    "https://commons.wikimedia.org/wiki/File:Sambucus_nigra_kz19.jpg",
    "https://commons.wikimedia.org/wiki/File:Sambucus_nigra_139168420.jpg",
  ],
  "Pinus pinea": [
    "https://commons.wikimedia.org/wiki/File:Pinus_pinea_Sosna_pinia_2024-01-20_Malaga_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Pinus_pinea_Sosna_pinia_2024-01-20_Malaga_11.jpg",
    "https://commons.wikimedia.org/wiki/File:Pinus_pinea_Sosna_pinia_2024-01-20_Malaga_05.jpg",
    "https://commons.wikimedia.org/wiki/File:Pinus_pinea_MHNT.2022.4.1.jpg",
  ],
  "Cupressus sempervirens": [
    "https://commons.wikimedia.org/wiki/File:Starr_040828-0001_Cupressus_sempervirens.jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_020630-0048_Cupressus_sempervirens.jpg",
  ],
  "Ginkgo biloba": [
    "https://commons.wikimedia.org/wiki/File:Ginkgo_biloba_PAN.JPG",
    "https://commons.wikimedia.org/wiki/File:Ginkgo_biloba.004_-_Ponferrada.jpg",
    "https://commons.wikimedia.org/wiki/File:Ginkgo_biloba_PAN_6.JPG",
    "https://commons.wikimedia.org/wiki/File:Ginkgo_biloba_PAN_5.JPG",
  ],
  "Allium cepa": [
    "https://www.inaturalist.org/photos/136608710",
    "https://www.inaturalist.org/photos/136608711",
    "https://commons.wikimedia.org/wiki/File:ARS_red_onion.jpg",
    "https://commons.wikimedia.org/wiki/File:Mixed_onions.jpg",
  ],
  "Allium sativum": [
    "https://commons.wikimedia.org/wiki/File:Garlic_bulbs_and_cloves.jpg",
    "https://commons.wikimedia.org/wiki/File:Allium_sativum_004.JPG",
    "https://commons.wikimedia.org/wiki/File:Allium_sativum_-_Copenhagen_Botanical_Garden_-_DSC07941.JPG",
    "https://www.inaturalist.org/photos/75692",
  ],
  "Solanum tuberosum": [
    "https://commons.wikimedia.org/wiki/File:Patates.jpg",
    "https://commons.wikimedia.org/wiki/File:S._tuberosum-5.JPG",
    "https://commons.wikimedia.org/wiki/File:Solanum_tuberosum_Mannheim.jpg",
  ],
  "Allium porrum": [
    "https://commons.wikimedia.org/wiki/File:Poireaux.JPG",
    "https://commons.wikimedia.org/wiki/File:Leek_on_white_background_-_0947.jpg",
    "https://commons.wikimedia.org/wiki/File:Lauchbluete-korrekt.jpg",
    "https://www.inaturalist.org/photos/33827926",
  ],
  "Apium graveolens": [
    "https://commons.wikimedia.org/wiki/File:Celery_1.jpg",
    "https://www.inaturalist.org/photos/452349106",
    "https://www.inaturalist.org/photos/5132987",
  ],
  "Brassica oleracea": [
    "https://commons.wikimedia.org/wiki/File:Kalkar_-_Wei%C3%9Fkohl_01_ies.jpg",
    "https://commons.wikimedia.org/wiki/File:Romanesco_Brassica_oleracea_Richard_Bartz.jpg",
  ],
  "Beta vulgaris": [
    "https://commons.wikimedia.org/wiki/File:Detroitdarkredbeets.png",
    "https://commons.wikimedia.org/wiki/File:Beta_vulgaris_-_Parc_Floral.jpg",
    "https://www.inaturalist.org/photos/626652",
  ],
  "Citrullus lanatus": [
    "https://commons.wikimedia.org/wiki/File:Taiwan_2009_Tainan_City_Organic_Farm_Watermelon_FRD_7962.jpg",
    "https://commons.wikimedia.org/wiki/File:Watermelons.jpg",
    "https://commons.wikimedia.org/wiki/File:Watermelon-garden.jpg",
    "https://commons.wikimedia.org/wiki/File:Citrullus_lanatus_03.JPG",
  ],
  "Cucumis melo": [
    "https://commons.wikimedia.org/wiki/File:Cucumis_melo_var._reticulatus_(photo_by_Scott_Bauer).jpg",
    "https://commons.wikimedia.org/wiki/File:Cucumis_melo_(1505177097).jpg",
    "https://commons.wikimedia.org/wiki/File:Cucumis_melo_(1566586471).jpg",
    "https://commons.wikimedia.org/wiki/File:Cantaloupe_and_canary_melon.jpg",
  ],
  "Prunus cerasus": [
    "https://www.inaturalist.org/photos/9194400",
    "https://commons.wikimedia.org/wiki/File:Rosales_-_Prunus_cerasus_1.jpg",
    "https://commons.wikimedia.org/wiki/File:-_Prunus_cerasus_-.jpg",
  ],
  "Pyrus communis": [
    "https://commons.wikimedia.org/wiki/File:Pears.jpg",
    "https://www.inaturalist.org/photos/16453411",
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Poirier_Fleurs_et_feuilles.jpg",
    "https://commons.wikimedia.org/wiki/File:Cherves-Richemont_16_Poirier_2014.jpg",
  ],
  "Citrus sinensis": [
    "https://commons.wikimedia.org/wiki/File:OrangeBloss_wb.jpg",
    "https://commons.wikimedia.org/wiki/File:Oranges_-_whole-halved-segment.jpg",
    "https://www.inaturalist.org/photos/111754703",
  ],
  "Citrus reticulata": [
    "https://commons.wikimedia.org/wiki/File:Citrus_reticulata_April_2013_Nordbaden.JPG",
    "https://commons.wikimedia.org/wiki/File:Citrus_reticulata_Mandarynka_2023-10-31_01.jpg",
  ],
  "Corylus avellana": [
    "https://commons.wikimedia.org/wiki/File:Hazelnuts_(Corylus_avellana)_-_whole_with_kernels_(cropped2).jpg",
    "https://www.inaturalist.org/photos/27607570",
    "https://commons.wikimedia.org/wiki/File:Corylus_avellana_(3).JPG",
  ],
  "Pistacia vera": [
    "https://commons.wikimedia.org/wiki/File:Pistacia_napoletana_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Pistachio_vera.jpg",
    "https://commons.wikimedia.org/wiki/File:Antep_Pistachio_Tree.jpg",
  ],
  "Castanea sativa": [
    "https://commons.wikimedia.org/wiki/File:Edelkastanie_(Castanea_sativa)_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Castanea_sativa_A.jpg",
    "https://commons.wikimedia.org/wiki/File:Castanea_sativa_inflorescence.jpg",
  ],
  "Eriobotrya japonica": [
    "https://commons.wikimedia.org/wiki/File:Eriobotrya_japonica_JPG1b.jpg",
    "https://commons.wikimedia.org/wiki/File:Loquat-0.jpg",
    "https://commons.wikimedia.org/wiki/File:Eriobotrya_japonica_-_Loquat_03.jpg",
  ],
  "Cornus mas": [
    "https://www.inaturalist.org/photos/13214014",
    "https://commons.wikimedia.org/wiki/File:CornusMas_Fruits_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Cornus_mas_(1).jpg",
  ],
  "Selenicereus undatus": [
    "https://commons.wikimedia.org/wiki/File:Starr_030702-0004_Hylocereus_undatus.jpg",
    "https://commons.wikimedia.org/wiki/File:Pitaya_cross_section_ed2.jpg",
    "https://commons.wikimedia.org/wiki/File:Dragonfruit_plant.jpg",
    "https://commons.wikimedia.org/wiki/File:Fruits_m%C3%BBrs.JPG",
  ],
  "Aesculus hippocastanum": [
    "https://commons.wikimedia.org/wiki/File:Horse_chestnut_(Aesculus_hippocastanum)_-_flowers_-_geograph.org.uk_-_5395895.jpg",
    "https://commons.wikimedia.org/wiki/File:Horse-chestnut_800.jpg",
    "https://commons.wikimedia.org/wiki/File:Aesculus_hippocastanum_fruit_in_capsule_in_Armenia.jpg",
  ],
  "Betula pendula": [
    "https://commons.wikimedia.org/wiki/File:Betula_pendula_Finland.jpg",
    "https://commons.wikimedia.org/wiki/File:Betula_Pendula_at_Stockholm_University_2005-07-01.jpg",
    "https://commons.wikimedia.org/wiki/File:Betula_pendula_tree_Bulgaria.jpg",
  ],
  "Picea abies": [
    "https://commons.wikimedia.org/wiki/File:Picea_abies.jpg",
    "https://www.inaturalist.org/photos/369736539",
    "https://www.inaturalist.org/photos/424612110",
  ],
  "Lagerstroemia indica": [
    "https://commons.wikimedia.org/wiki/File:Lagerstroemia_indica_(7825619620).jpg",
    "https://commons.wikimedia.org/wiki/File:Lagerstroemia_indica_(7825620946).jpg",
    "https://commons.wikimedia.org/wiki/File:Flower_of_lagerstroemia_indica.jpg",
    "https://commons.wikimedia.org/wiki/File:Lagerstroemia_indica_MHNT_Jardin_des_Plantes_de_Toulouse.jpg",
  ],
  "Prunus laurocerasus": [
    "https://commons.wikimedia.org/wiki/File:Karayemi%C5%9F-8.jpg",
    "https://commons.wikimedia.org/wiki/File:Prunus_laurocerasus_-_Taflan,_Giresun_2017-07-05_01-2.jpg",
    "https://commons.wikimedia.org/wiki/File:Karayemi%C5%9F-2.JPG",
  ],
  "Pachira aquatica": [
    "https://commons.wikimedia.org/wiki/File:Flickr_-_archer10_(Dennis)_-_Guatemala-1376.jpg",
    "https://commons.wikimedia.org/wiki/File:Pachira_aquatica_(1).jpg",
    "https://commons.wikimedia.org/wiki/File:Pachira_aquatica_(fruit).jpg",
  ],
  "Abelmoschus esculentus": [
    "https://commons.wikimedia.org/wiki/File:Hong_Kong_Okra_Aug_25_2012.JPG",
    "https://commons.wikimedia.org/wiki/File:Okra_flower.JPG",
    "https://commons.wikimedia.org/wiki/File:Bucket_of_raw_okra_pods.jpg",
  ],
  "Portulaca oleracea": [
    "https://www.inaturalist.org/photos/114512221",
    "https://commons.wikimedia.org/wiki/File:Portulaca_oleracea_MHNT.jpg",
  ],
  "Prunus domestica": [
    "https://www.inaturalist.org/photos/31217474",
    "https://www.inaturalist.org/photos/340356965",
  ],
  "Cydonia oblonga": [
    "https://commons.wikimedia.org/wiki/File:Blooming_quince_(Cydonia_oblonga).jpg",
    "https://www.inaturalist.org/photos/336907233",
  ],
  "Rubus fruticosus": [
    "https://www.inaturalist.org/photos/169157153",
    "https://www.inaturalist.org/photos/169157156",
  ],
  "Rosa canina": [
    "https://www.inaturalist.org/photos/135491508",
    "https://www.inaturalist.org/photos/322158952",
    "https://www.inaturalist.org/photos/5899774",
  ],
  "Mangifera indica": [
    "https://commons.wikimedia.org/wiki/File:Mangos_-_single_and_halved.jpg",
    "https://commons.wikimedia.org/wiki/File:Mango_tree_flowers,_Umaria_district,_MP,_India.jpg",
  ],
  "Robinia pseudoacacia": [
    "https://www.inaturalist.org/photos/80871861",
    "https://commons.wikimedia.org/wiki/File:Robinia_pseudoacacia_blossom.jpg",
    "https://www.inaturalist.org/photos/53512529",
  ],
  "Elaeagnus angustifolia": [
    "https://commons.wikimedia.org/wiki/File:Elaeagnus_angustifolia_20050608_852.jpg",
    "https://www.inaturalist.org/photos/12098230",
    "https://www.inaturalist.org/photos/22759438",
  ],
  "Crataegus monogyna": [
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Crataegus_monogyna_-_flowers_and_buds.jpg",
    "https://www.inaturalist.org/photos/169763327",
    "https://commons.wikimedia.org/wiki/File:Blooming_hawthorn_(Crataegus_monogyna).jpg",
  ],
  "Hibiscus syriacus": [
    "https://commons.wikimedia.org/wiki/File:Hibiscus_syriacus_colore_esterno_viola_e_interno_fucsia.jpg",
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Hibiscus_syriacus_Pink_Rose_of_Sharon_hibiscus_flower_-_Les_Martels,_Giroussens_Tarn.jpg",
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Hibiscus_syriacus_White_Chiffon_Rose_of_Sharon_flower_-_Les_Martels,_Giroussens_Tarn.jpg",
  ],
  "Crocus sativus": [
    "https://www.inaturalist.org/photos/28500558",
    "https://www.inaturalist.org/photos/28500579",
    "https://commons.wikimedia.org/wiki/File:Crocus_sativus_sahuran.jpg",
  ],
  "Taraxacum officinale": [
    "https://www.inaturalist.org/photos/270994509",
    "https://www.inaturalist.org/photos/127729932",
  ],
  "Nigella sativa": [
    "https://www.inaturalist.org/photos/1551624",
    "https://www.inaturalist.org/photos/43983194",
  ],
  "Capparis spinosa": [
    "https://commons.wikimedia.org/wiki/File:Capparis_spinosa-IMG_3417.jpg",
    "https://commons.wikimedia.org/wiki/File:Capparis_spinosa_Ichkeul_National_Parc.jpg",
  ],
  "Cynara cardunculus": [
    "https://commons.wikimedia.org/wiki/File:Cynara_cardunculus_008.jpg",
    "https://commons.wikimedia.org/wiki/File:Cardoon_Bud_--_Cynara_cardunculus.jpg",
  ],
  "Forsythia intermedia": [
    "https://www.inaturalist.org/photos/3369427",
    "https://commons.wikimedia.org/wiki/File:Forsythia_x_intermedia_01.JPG",
    "https://commons.wikimedia.org/wiki/File:Helbra,_Forsythia_%C3%97_intermedia_in_flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Forsythia_x_intermedia_1zz.jpg",
  ],
  "Aquilegia vulgaris": [
    "https://commons.wikimedia.org/wiki/File:Aquilegia_vulgaris_Gaffard.jpg",
    "https://commons.wikimedia.org/wiki/File:Aquilegia_vulgaris_(1).jpg",
    "https://commons.wikimedia.org/wiki/File:Aquilegia_vulgaris_01_by_Line1.jpg",
    "https://commons.wikimedia.org/wiki/File:Aquilegia_vulgaris_100503b.jpg",
  ],
  "Lamprocapnos spectabilis": [
    "https://commons.wikimedia.org/wiki/File:Tr%C3%A4nendes_Herz_5284.JPG",
    "https://commons.wikimedia.org/wiki/File:Bleeding_heart_(Lamprocapnos_spectabilis)_04.JPG",
    "https://commons.wikimedia.org/wiki/File:Dicentra-spectabilis.jpg",
    "https://commons.wikimedia.org/wiki/File:Bleeding_heart_(Lamprocapnos_spectabilis)_01.JPG",
  ],
  "Eschscholzia californica": [
    "https://commons.wikimedia.org/wiki/File:Kaldari_Eschscholzia_californica_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Eschscholtzia_californica_001.JPG",
    "https://commons.wikimedia.org/wiki/File:Efremov_-_2025_-_Eschscholzia_californica_at_evening_sunlight.jpg",
    "https://commons.wikimedia.org/wiki/File:Eschscholzia_californica_kz10.jpg",
  ],
  "Nemophila menziesii": [
    "https://www.inaturalist.org/photos/40638993",
    "https://commons.wikimedia.org/wiki/File:Nemophila_menziesii_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Menzies%27_Baby_Blue_Eyes_(Nemophila_menziesii)_Flower_-_Double_Butte.jpg",
  ],
  "Thunbergia alata": [
    "https://commons.wikimedia.org/wiki/File:Starr_010419-0035_Thunbergia_alata.jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_010419-0036_Thunbergia_alata.jpg",
    "https://commons.wikimedia.org/wiki/File:Thunbergia_alata_-_plant_(aka).jpg",
  ],
  "Solanum laxum": [
    "https://commons.wikimedia.org/wiki/File:2006-10-18Solanum_laxum02.jpg",
    "https://commons.wikimedia.org/wiki/File:Solanum_2.JPG",
    "https://commons.wikimedia.org/wiki/File:Solanum_jasminoides.jpg",
  ],
  "Calibrachoa": [
    "https://www.inaturalist.org/photos/248380347",
    "https://commons.wikimedia.org/wiki/File:Calibrachoas_-_Million_Bells_(7735576646).jpg",
    "https://commons.wikimedia.org/wiki/File:Calibrachoa_sp._cropped_(14079277865).jpg",
    "https://commons.wikimedia.org/wiki/File:Calibrachoa_flower_red.jpg",
  ],
  "Angelonia angustifolia": [
    "https://www.inaturalist.org/photos/28866452",
    "https://commons.wikimedia.org/wiki/File:Angelonia_angustifolia_(4203123128).jpg",
    "https://commons.wikimedia.org/wiki/File:Angelonia_angustifolia_(4203127108).jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_070906-8412_Angelonia_angustifolia.jpg",
  ],
  "Scaevola aemula": [
    "https://commons.wikimedia.org/wiki/File:Scaevola_aemula_Botanical_Garden_Heidelberg.JPG",
    "https://www.inaturalist.org/photos/96463533",
    "https://www.inaturalist.org/photos/73924320",
  ],
  "Pentas lanceolata": [
    "https://commons.wikimedia.org/wiki/File:Pentas_flowers.jpg",
    "https://commons.wikimedia.org/wiki/File:Pentas_lanceolata_(6369404573).jpg",
    "https://commons.wikimedia.org/wiki/File:Penta.JPG",
    "https://commons.wikimedia.org/wiki/File:Pentas_lanceolata_2.jpg",
  ],
  "Ixora coccinea": [
    "https://commons.wikimedia.org/wiki/File:Ixora_Coccinea_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Ixora_coccinea_-_%E0%B4%9A%E0%B5%86%E0%B4%A4%E0%B5%8D%E0%B4%A4%E0%B4%BF-2.JPG",
    "https://www.inaturalist.org/photos/569822172",
  ],
  "Medinilla magnifica": [
    "https://commons.wikimedia.org/wiki/File:Medinilla_magnifica_flor.jpg",
    "https://commons.wikimedia.org/wiki/File:Medinilla_magnifica_Bl%C3%BCten.JPG",
    "https://www.inaturalist.org/photos/652163477",
  ],
  "Streptocarpus": [
    "https://commons.wikimedia.org/wiki/File:Streptocarpus_Galaxy_Jason_0zz.jpg",
    "https://commons.wikimedia.org/wiki/File:2007-03-20Streptocarpus03.jpg",
    "https://commons.wikimedia.org/wiki/File:Streptocarpus_Galaxy_Jason_1zz.jpg",
  ],
  "Achimenes": [
    "https://commons.wikimedia.org/wiki/File:Achimenes_1.JPG",
    "https://commons.wikimedia.org/wiki/File:Achimenes_sp..JPG_-_Photo_by_V_C_Balakrishnan.jpg",
    "https://commons.wikimedia.org/wiki/File:Achimenes_erecta_in_cultivation.jpg",
  ],
  "Pericallis hybrida": [
    "https://commons.wikimedia.org/wiki/File:Cineraria2.jpg",
    "https://www.inaturalist.org/photos/303495",
    "https://commons.wikimedia.org/wiki/File:Red_Cineraria_Pericallis_2.jpg",
  ],
  "Calceolaria": [
    "https://commons.wikimedia.org/wiki/File:%E8%8D%B7%E5%8C%85%E8%8A%B1_Calceolaria_x_herbeohybrida_-%E9%A6%99%E6%B8%AF%E6%B2%99%E7%94%B0%E4%B8%AD%E5%A4%AE%E5%85%AC%E5%9C%92_Shatin_Central_Park,_Hong_Kong-_(9213340557).jpg",
    "https://commons.wikimedia.org/wiki/File:%E8%8D%B7%E5%8C%85%E8%8A%B1_Calceolaria_x_herbeohybrida_-%E6%98%86%E6%98%8E%E9%87%91%E6%AE%BF%E6%A4%8D%E7%89%A9%E5%9C%92_Kunming_YuanLin_Botanic_Gardens,_China-_(9252462911).jpg",
    "https://www.inaturalist.org/photos/136438577",
  ],
  "Exacum affine": [
    "https://commons.wikimedia.org/wiki/File:Flower-010.jpg",
    "https://www.inaturalist.org/photos/1859658",
    "https://commons.wikimedia.org/wiki/File:Exacum_affine_4zz.jpg",
    "https://commons.wikimedia.org/wiki/File:Persian_violet_(Exacum_affine)_1.jpg",
  ],
  "Crossandra infundibuliformis": [
    "https://commons.wikimedia.org/wiki/File:Crossandra_infundibuliformis_2008.JPG",
    "https://commons.wikimedia.org/wiki/File:Crossandra_infundibuliformis_kanakambaram_Madhurawada_Visakhapatnam.JPG",
    "https://commons.wikimedia.org/wiki/File:Crossandra_infundibuliformis_-_Missouri_Botanical_Garden.jpg",
  ],
  "Pachystachys lutea": [
    "https://commons.wikimedia.org/wiki/File:Pachystachys_lutea_2_RBGK.JPG",
    "https://commons.wikimedia.org/wiki/File:Golden_shrimp_plant_(40079).jpg",
    "https://www.inaturalist.org/photos/53569411",
  ],
  "Justicia brandegeeana": [
    "https://commons.wikimedia.org/wiki/File:Justicia_brandegeeana_bokeh.jpg",
    "https://commons.wikimedia.org/wiki/File:Justicia_brandegeeana_2020_Wa%C5%82brzych_kz01.jpg",
    "https://commons.wikimedia.org/wiki/File:Justicia_brandegeeana_(1).jpg",
  ],
  "Heliconia psittacorum": [
    "https://commons.wikimedia.org/wiki/File:Heliconia_psittacorum_(Heliconia).jpg",
    "https://commons.wikimedia.org/wiki/File:Heliconia_psittacorum_%C3%97_Heliconia_spathocircinata.jpg",
    "https://commons.wikimedia.org/wiki/File:Heliconia_psittacorum_(11136337093).jpg",
  ],
  "Eucharis amazonica": [
    "https://www.inaturalist.org/photos/454739334",
    "https://commons.wikimedia.org/wiki/File:Eucharis_amazonica.jpg",
    "https://commons.wikimedia.org/wiki/File:Eucharis_amazonica_-_Berlin_Botanical_Garden_-_IMG_8702.JPG",
    "https://commons.wikimedia.org/wiki/File:Eucharis_amazonica1MTFL.jpg",
  ],
  "Nerine bowdenii": [
    "https://commons.wikimedia.org/wiki/File:Nerine_bowdenii_HRM2.JPG",
    "https://commons.wikimedia.org/wiki/File:Nerine_bowdenii.JPG",
    "https://commons.wikimedia.org/wiki/File:Nerine_bowdenii_HRM1.JPG",
  ],
  "Ixia": [
    "https://commons.wikimedia.org/wiki/File:Ixia_African_Corn_Lilies.jpg",
    "https://www.inaturalist.org/photos/101101499",
    "https://commons.wikimedia.org/wiki/File:Ixia_polystachya-2.jpg",
    "https://www.inaturalist.org/photos/59270038",
  ],
  "Camassia leichtlinii": [
    "https://commons.wikimedia.org/wiki/File:Camassia_leichtlinii_inflorescence.jpg",
    "https://commons.wikimedia.org/wiki/File:Camassia_leichtlini_a1.jpg",
    "https://commons.wikimedia.org/wiki/File:Camas_flower_plant_petals_camassia_leichtlinii.jpg",
  ],
  "Eremurus": [
    "https://commons.wikimedia.org/wiki/File:Foxtail_lily_(lat.Eremurus_robustus).jpg",
    "https://commons.wikimedia.org/wiki/File:Eremurus_himalaicus2C2000.jpg",
    "https://commons.wikimedia.org/wiki/File:%E7%8D%A8%E5%B0%BE%E8%8D%89_Eremurus_Rexona_-%E8%8B%B1%E6%A0%BC%E8%98%AD_Wisley_Gardens,_England-_(9213324317).jpg",
    "https://commons.wikimedia.org/wiki/File:Eremurus_Shelford_2.JPG",
  ],
  "Eranthis hyemalis": [
    "https://commons.wikimedia.org/wiki/File:Eranthis_hyemalis_aka_winter_aconite_2005_5th_april_in_tradgardsforeningen_gothenburg_sweden.jpg",
    "https://commons.wikimedia.org/wiki/File:Winterling-Bluete-70.jpg",
    "https://commons.wikimedia.org/wiki/File:Eranthis_hyemalis_at_campus_Frescati.jpg",
  ],
  "Pulsatilla vulgaris": [
    "https://commons.wikimedia.org/wiki/File:Pasque_Flower_(Pulsatilla_vulgaris)_(17022184800).jpg",
    "https://commons.wikimedia.org/wiki/File:Anemone_pulsatilla_MS_0164.jpg",
    "https://commons.wikimedia.org/wiki/File:Pulsatilla_vulgaris-700px.jpg",
    "https://www.inaturalist.org/photos/187716844",
  ],
  "Helenium autumnale": [
    "https://commons.wikimedia.org/wiki/File:Helenium_autumnale0.jpg",
    "https://commons.wikimedia.org/wiki/File:Helenium_autumnale_(6157516008).jpg",
    "https://commons.wikimedia.org/wiki/File:Common_Sneezeweed_(Helenium_autumnale)_-_Flickr_-_wackybadger.jpg",
  ],
  "Monarda didyma": [
    "https://commons.wikimedia.org/wiki/File:Monarda-didyma.JPG",
    "https://commons.wikimedia.org/wiki/File:2013.07.13.083631_Indianernessel_Monarda_didyma_Heidelberg_Germany.jpg",
    "https://commons.wikimedia.org/wiki/File:Goldmelisse_(Monarda_didyma).JPG",
  ],
  "Penstemon": [
    "https://commons.wikimedia.org/wiki/File:Penstemon_nitidus_-_Patrick_Alexander_square.jpg",
    "https://commons.wikimedia.org/wiki/File:Penstemon_osterhoutii_-_Anders_Hastings_04.jpg",
    "https://www.inaturalist.org/photos/2105100",
    "https://commons.wikimedia.org/wiki/File:Penstemon_bicolor_7.jpg",
  ],
  "Oenothera lindheimeri": [
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Oenothera_lindheimeri.jpg",
    "https://commons.wikimedia.org/wiki/File:Gaura_lindheimeri4.jpg",
  ],
  "Bergenia cordifolia": [
    "https://commons.wikimedia.org/wiki/File:Bergenia_cordifolia_%27Purpurea%27.jpg",
    "https://commons.wikimedia.org/wiki/File:Bergenia_crassifolia_a1.jpg",
  ],
  "Geranium sanguineum": [
    "https://commons.wikimedia.org/wiki/File:Geranium_sanguineum004.jpg",
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Geranium_sanguineum_-_Flower_and_leaf_-_Les_Martels,_Giroussens_Tarn.jpg",
    "https://commons.wikimedia.org/wiki/File:2012-07-03_Bloody_Crane%27s-bill,_Hauxley,_Northumberland_1.jpg",
  ],
  "Platycodon grandiflorus": [
    "https://commons.wikimedia.org/wiki/File:Platycodon_grandiflorum2.jpg",
    "https://commons.wikimedia.org/wiki/File:Flowers_5231.jpg",
    "https://www.inaturalist.org/photos/517818",
  ],
  "Pulmonaria officinalis": [
    "https://www.inaturalist.org/photos/1783957",
    "https://commons.wikimedia.org/wiki/File:Bombus_pascuorum_Pulmonaria_officinalis_3.jpg",
    "https://www.inaturalist.org/photos/68844390",
  ],
  "Brunnera macrophylla": [
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Brunnera_macrophylla,_flowers_-_Les_Martels,_Giroussens_Tarn.jpg",
    "https://commons.wikimedia.org/wiki/File:Brunnera_macrophylla.jpg",
    "https://commons.wikimedia.org/wiki/File:Brunnera_macrophylla_-_Floraison-2.jpg",
  ],
  "Veronica spicata": [
    "https://commons.wikimedia.org/wiki/File:Veronica_spicata_Glory_2.jpg",
    "https://www.inaturalist.org/photos/313497891",
    "https://commons.wikimedia.org/wiki/File:Veronica_spicata01.jpg",
  ],
  "Salvia farinacea": [
    "https://www.inaturalist.org/photos/3172030",
    "https://commons.wikimedia.org/wiki/File:Salvia_Farinacea_Sequential_Blossom.jpg",
    "https://commons.wikimedia.org/wiki/File:Salvia_farinacea_HC2.jpg",
  ],
  "Nepeta racemosa": [
    "https://commons.wikimedia.org/wiki/File:Nepeta_racemosa_-_detail_of_flower,_in_a_shadow_2.jpg",
    "https://commons.wikimedia.org/wiki/File:Nepeta_racemosa_-_detail_of_flower,_sunny.jpg",
    "https://www.inaturalist.org/photos/295280452",
  ],
  "Centranthus ruber": [
    "https://www.inaturalist.org/photos/524544124",
    "https://www.inaturalist.org/photos/509354665",
    "https://www.inaturalist.org/photos/524544102",
    "https://www.inaturalist.org/photos/524544137",
  ],
  "Armeria maritima": [
    "https://commons.wikimedia.org/wiki/File:Armeria_maritima_(plants).jpg",
    "https://www.inaturalist.org/photos/550558829",
    "https://commons.wikimedia.org/wiki/File:Armeria_maritima.jpeg",
    "https://commons.wikimedia.org/wiki/File:Armeria_maritima_Dunnet_Head.jpg",
  ],
  "Aubrieta deltoidea": [
    "https://commons.wikimedia.org/wiki/File:Aubrieta_deltoidea_1.JPG",
    "https://commons.wikimedia.org/wiki/File:Aubrieta_deltoidea_bluete.jpeg",
    "https://commons.wikimedia.org/wiki/File:Aubrieta_deltoidea_4.jpg",
  ],
  "Iberis sempervirens": [
    "https://commons.wikimedia.org/wiki/File:Iberis_sempervirens.jpg",
    "https://commons.wikimedia.org/wiki/File:Schleifenblume_(Iberis_sempervirens).jpg",
    "https://commons.wikimedia.org/wiki/File:Iberis_sempervirens_L_01HD.jpg",
  ],
  "Lobularia maritima": [
    "https://commons.wikimedia.org/wiki/File:Smagliczka_nadmorska_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Lobularia_maritima1.jpg",
    "https://www.inaturalist.org/photos/78141315",
  ],
  "Hylotelephium spectabile": [
    "https://commons.wikimedia.org/wiki/File:Sedum_telephium_200907.jpg",
    "https://commons.wikimedia.org/wiki/File:Sedum_spectabile_-_blossom_top_(aka).jpg",
    "https://commons.wikimedia.org/wiki/File:S%C3%A9dum_remarquable_(Hylotelephium_spectabile).jpg",
  ],
  "Delosperma cooperi": [
    "https://commons.wikimedia.org/wiki/File:Delosperma_March_2015-2.jpg",
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Delosperma_cooperi_-_Flower_and_leaves.jpg",
  ],
  "Philadelphus coronarius": [
    "https://commons.wikimedia.org/wiki/File:Philadelphus_coronarius_2.jpg",
    "https://commons.wikimedia.org/wiki/File:Philadelphus_coronarius.jpg",
    "https://commons.wikimedia.org/wiki/File:P1000519-Philadelphus_coronarius.JPG",
  ],
  "Weigela florida": [
    "https://commons.wikimedia.org/wiki/File:Weigela_florida_03.JPG",
    "https://www.inaturalist.org/photos/30086642",
  ],
  "Melaleuca citrina": [
    "https://commons.wikimedia.org/wiki/File:Melaleuca_citrina_close-up_flower_in_Marimurtra_Botanical_Garden_2012.jpg",
    "https://commons.wikimedia.org/wiki/File:Red_bottlebrush_(Melaleuca_citrina)_in_Mexico.jpg",
    "https://commons.wikimedia.org/wiki/File:Melaleuca_citrina_in_Marimurtra_Botanical_Garden_2012.jpg",
  ],
  "Jacaranda mimosifolia": [
    "https://www.inaturalist.org/photos/57156533",
    "https://commons.wikimedia.org/wiki/File:Jacaranda-mimosifolia-Mascarin.jpg",
  ],
  "Laburnum anagyroides": [
    "https://commons.wikimedia.org/wiki/File:Golden_rain_(Laburnum_anagyroides).jpg",
    "https://commons.wikimedia.org/wiki/File:Laburnum_anagyroides_flowering.jpg",
    "https://commons.wikimedia.org/wiki/File:Inflorescence_of_Laburnum_anagyroides_in_May.jpg",
  ],
  "Rhododendron ponticum": [
    "https://www.inaturalist.org/photos/2040616",
    "https://commons.wikimedia.org/wiki/File:Pontische_rododendron_struik_(Rhododendron_ponticum).jpg",
  ],
  "Pieris japonica": [
    "https://commons.wikimedia.org/wiki/File:Pieris_japonica_10.jpg",
    "https://commons.wikimedia.org/wiki/File:Pieris_japonica_9.jpg",
    "https://www.inaturalist.org/photos/117211029",
  ],
  "Caladium bicolor": [
    "https://commons.wikimedia.org/wiki/File:Caladium_bicolor_a1.jpg",
    "https://www.inaturalist.org/photos/205975385",
    "https://commons.wikimedia.org/wiki/File:Caladium_bicolor_(11139647545).jpg",
  ],
  "Hypoestes phyllostachya": [
    "https://commons.wikimedia.org/wiki/File:Starr_080117-1693_Hypoestes_phyllostachya.jpg",
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Hypoestes_phyllostachya_-_leaves.jpg",
    "https://commons.wikimedia.org/wiki/File:Hypoestes_phyllostachya_01.jpg",
  ],
  "Cissus alata": [
    "https://commons.wikimedia.org/wiki/File:Cissus_alata_Cissus_rombolistny_2023-10-31_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Cissus_alata_Cissus_rombolistny_2023-10-31_02.jpg",
  ],
  "Ficus microcarpa": [
    "https://commons.wikimedia.org/wiki/File:Ficus_microcarpa_-_La_Gomera_01.jpg",
    "https://www.inaturalist.org/photos/59896109",
    "https://www.inaturalist.org/photos/59896114",
  ],
  "Monstera adansonii": [
    "https://www.inaturalist.org/photos/32003447",
    "https://commons.wikimedia.org/wiki/File:Starr_980529-4304_Unknown_sp..jpg",
  ],
  "Scindapsus pictus": [
    "https://www.inaturalist.org/photos/294303314",
    "https://commons.wikimedia.org/wiki/File:Scindapsus_pictus_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Silver_Vine_(Scindapsus_pictus).jpg",
  ],
  "Rhaphidophora tetrasperma": [
    "https://commons.wikimedia.org/wiki/File:Rhapidophora_Tetrasperma.jpg",
    "https://commons.wikimedia.org/wiki/File:Rhaphidophora_tetrasperma.jpg",
    "https://commons.wikimedia.org/wiki/File:Young_Rhaphidophora_tetrasperma.jpg",
  ],
  "Nepenthes": [
    "https://commons.wikimedia.org/wiki/File:N.macrophylla_x_lowii.jpg",
    "https://commons.wikimedia.org/wiki/File:Nepenthes_bicalcarata_(cultivated1).jpg",
    "https://commons.wikimedia.org/wiki/File:Nepenthes_x_hookeriana.jpg",
  ],
  "Sarracenia": [
    "https://commons.wikimedia.org/wiki/File:Sarracenia_ne1.JPG",
    "https://www.inaturalist.org/photos/39577138",
    "https://www.inaturalist.org/photos/66213512",
  ],
  "Drosera capensis": [
    "https://commons.wikimedia.org/wiki/File:Drosera_capensis_bend.JPG",
    "https://commons.wikimedia.org/wiki/File:Drosera_capensis3.jpg",
    "https://commons.wikimedia.org/wiki/File:Droseraceae_Drosera_capensis_2.jpg",
  ],
  "Plerandra elegantissima": [
    "https://commons.wikimedia.org/wiki/File:Plerandra_elegantissima_kz01.jpg",
    "https://commons.wikimedia.org/wiki/File:Plerandra_elegantissima.jpg",
    "https://commons.wikimedia.org/wiki/File:Schefflera_elegantissima.jpg",
  ],
  "Polyscias fruticosa": [
    "https://commons.wikimedia.org/wiki/File:Polyscias_fruticosa,_Hong_Kong_Park,_December_2019_16.jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_060916-8952_Polyscias_fruticosa.jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_060916-8949_Polyscias_fruticosa.jpg",
  ],
  "Ctenanthe burle-marxii": [
    "https://commons.wikimedia.org/wiki/File:Ctenanthe_burle-marxii_2.jpg",
    "https://commons.wikimedia.org/wiki/File:Ctenanthe_burle-marxii_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Ctenanthe_burle-marxii_3.jpg",
  ],
  "Goeppertia orbifolia": [
    "https://commons.wikimedia.org/wiki/File:Calathea_orbifolia_2.jpg",
    "https://www.inaturalist.org/photos/205975491",
    "https://commons.wikimedia.org/wiki/File:Goeppertia_orbifolia_in_China_(2).jpg",
  ],
  "Begonia rex": [
    "https://commons.wikimedia.org/wiki/File:Begonia_rex_1zz.jpg",
    "https://commons.wikimedia.org/wiki/File:Begonia_rex_-_Botanischer_Garten_-_Heidelberg,_Germany_-_DSC00987.jpg",
    "https://commons.wikimedia.org/wiki/File:Begonia_rex.JPG",
  ],
  "Platycerium bifurcatum": [
    "https://www.inaturalist.org/photos/322960815",
    "https://commons.wikimedia.org/wiki/File:Elkhorn_fern.jpg",
    "https://commons.wikimedia.org/wiki/File:Platycerium_bifurcatum_612351086.jpg",
  ],
  "Phlebodium aureum": [
    "https://commons.wikimedia.org/wiki/File:Starr_050107-2831_Phlebodium_aureum.jpg",
    "https://commons.wikimedia.org/wiki/File:Polypodium_aureum_(222).JPG",
    "https://www.inaturalist.org/photos/311614275",
  ],
  "Davallia fejeensis": [
    "https://commons.wikimedia.org/wiki/File:DavalliaFejeensis.jpg",
    "https://commons.wikimedia.org/wiki/File:Davallia_fejeensis_-_Palmengarten_Frankfurt_-_DSC01883.JPG",
    "https://commons.wikimedia.org/wiki/File:Davallia_fejeensis_(Washington_DC).jpg",
  ],
  "Selaginella kraussiana": [
    "https://www.inaturalist.org/photos/110847796",
    "https://commons.wikimedia.org/wiki/File:SelaginellaKraussiana.jpg",
    "https://www.inaturalist.org/photos/124331567",
  ],
  "Soleirolia soleirolii": [
    "https://commons.wikimedia.org/wiki/File:Soleirolia_soleirolii001.JPG",
    "https://commons.wikimedia.org/wiki/File:Soleirolia_soleirolii002.JPG",
    "https://www.inaturalist.org/photos/168200774",
  ],
  "Rhapis excelsa": [
    "https://commons.wikimedia.org/wiki/File:Arya_-_Rhapis_excelsa_at_hotel_citradream_Cirebon_2019_0.jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_030910-0061_Rhapis_excelsa.jpg",
    "https://commons.wikimedia.org/wiki/File:Rhapis_excelsa2.jpg",
  ],
  "Chamaerops humilis": [
    "https://commons.wikimedia.org/wiki/File:Chamaerops_humilis_(Zingaro)029.jpg",
    "https://commons.wikimedia.org/wiki/File:Chamaerops_humilis_(Zingaro)015.jpg",
    "https://www.inaturalist.org/photos/126200038",
  ],
  "Washingtonia robusta": [
    "https://commons.wikimedia.org/wiki/File:Arecales_-_Washingtonia_robusta_-_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Madone9.jpg",
    "https://commons.wikimedia.org/wiki/File:Flowering_Mexican_Date_Palm.jpg",
  ],
  "Euphorbia trigona": [
    "https://commons.wikimedia.org/wiki/File:EuphorbiaTrigona.png",
    "https://commons.wikimedia.org/wiki/File:T%C3%ADas-Yaiza_-_LZ-2-LZ-706_-_Euphorbia_trigona_02_ies.jpg",
    "https://www.inaturalist.org/photos/124102325",
  ],
  "Kroenleinia grusonii": [
    "https://commons.wikimedia.org/wiki/File:Echinocactus_grusonii_(aka).jpg",
    "https://commons.wikimedia.org/wiki/File:20210620_Hortus_botanicus_Leiden_-_Kroenleinia_grusonii_v2.jpg",
    "https://commons.wikimedia.org/wiki/File:20210620_Hortus_botanicus_Leiden_-_Kroenleinia_grusonii.jpg",
  ],
  "Graptopetalum paraguayense": [
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Graptopetalum_paraguayense_-_leaves.jpg",
    "https://commons.wikimedia.org/wiki/File:Graptopetalum_paraguayense_74_Sunbury_St_Geebung_IMGP6814_03.jpg",
    "https://commons.wikimedia.org/wiki/File:Graptopetalum_paraguayense_kz1.JPG",
  ],
  "Portulacaria afra": [
    "https://commons.wikimedia.org/wiki/File:Portulacaria_afra_02.JPG",
    "https://www.inaturalist.org/photos/15505439",
    "https://commons.wikimedia.org/wiki/File:Portulacaria_afra_-_Spekboom_South_Africa2.jpg",
  ],
  "Curio repens": [
    "https://commons.wikimedia.org/wiki/File:Senecio_serpens_04.jpg",
    "https://commons.wikimedia.org/wiki/File:Asteraceae_Curio_repens_1.jpg",
    "https://www.inaturalist.org/photos/12176777",
  ],
  "Sempervivum tectorum": [
    "https://www.inaturalist.org/photos/314326755",
    "https://commons.wikimedia.org/wiki/File:Common_Houseleek_-_Sempervivum_tectorum_(15791219649).jpg",
    "https://www.inaturalist.org/photos/26707624",
  ],
  "Stapelia grandiflora": [
    "https://commons.wikimedia.org/wiki/File:Stapelia_grandiflora_22102013_1_(10606394434).jpg",
    "https://www.inaturalist.org/photos/15992842",
    "https://commons.wikimedia.org/wiki/File:Carrion_Plant_(Stapelia_grandiflora)_2.jpg",
  ],
  "Cotyledon tomentosa": [
    "https://commons.wikimedia.org/wiki/File:Cotyledon_tomentosa.jpg",
    "https://commons.wikimedia.org/wiki/File:Cotyledon_tomentosa_inflorescence.jpg",
    "https://commons.wikimedia.org/wiki/File:Cotyledon_tomentosa_in_cultivation_-_Cape_Town_9.jpg",
  ],
  "Kalanchoe daigremontiana": [
    "https://www.inaturalist.org/photos/65542933",
    "https://commons.wikimedia.org/wiki/File:Brutblatt.jpg",
    "https://www.inaturalist.org/photos/387151175",
  ],
  "Kalanchoe tomentosa": [
    "https://commons.wikimedia.org/wiki/File:Kalanchoe_tomentosa_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Pandaplant1099.jpg",
    "https://www.inaturalist.org/photos/18162568",
  ],
  "Adenium obesum": [
    "https://commons.wikimedia.org/wiki/File:Adenium_Obesum_Flower_Side_Macro_Mar22_D72_23052-58_ZS_P.jpg",
    "https://www.inaturalist.org/photos/623333861",
    "https://commons.wikimedia.org/wiki/File:Desert_Rose_(Adenium_obesum),_Ghana.jpg",
  ],
  "Schlumbergera gaertneri": [
    "https://commons.wikimedia.org/wiki/File:Hatiora_gaertneri.jpg",
  ],
  "Astrophytum myriostigma": [
    "https://commons.wikimedia.org/wiki/File:Astrophytum_myriostigma01.jpg",
    "https://commons.wikimedia.org/wiki/File:Astrophytum_myriostigma_(1).jpg",
    "https://commons.wikimedia.org/wiki/File:Astrophytum_myriostigma_1.JPG",
  ],
  "Brassica oleracea var. italica": [
    "https://commons.wikimedia.org/wiki/File:Brassica_oleracea_var._italica_01.JPG",
    "https://commons.wikimedia.org/wiki/File:Broccoli_plant.jpg",
  ],
  "Brassica oleracea var. botrytis": [
    "https://commons.wikimedia.org/wiki/File:Bloemkool.jpg",
    "https://commons.wikimedia.org/wiki/File:%E7%B4%AB%E6%A4%B0%E8%8F%9C%E8%8A%B1_Brassica_oleracea_v_botrytis_%27Graffiti%27_-%E9%A6%99%E6%B8%AF%E6%BC%81%E8%BE%B2%E7%BE%8E%E9%A3%9F%E5%98%89%E5%B9%B4%E8%8F%AF_Hong_Kong_Farmfest-_(9198148729).jpg",
    "https://commons.wikimedia.org/wiki/File:Romanesco_broccoli_(Brassica_oleracea).jpg",
  ],
  "Brassica oleracea var. gemmifera": [
    "https://commons.wikimedia.org/wiki/File:Brussels_sprout_closeup.jpg",
    "https://commons.wikimedia.org/wiki/File:Branche_de_choux_de_Bruxelles.jpg",
    "https://commons.wikimedia.org/wiki/File:Brassica_oleracea_var._gemmifera_%27Red%27_kz01.jpg",
  ],
  "Asparagus officinalis": [
    "https://commons.wikimedia.org/wiki/File:Spargel_-_Asparagus.jpg",
    "https://www.inaturalist.org/photos/4868744",
    "https://www.inaturalist.org/photos/5333343",
  ],
  "Cicer arietinum": [
    "https://www.inaturalist.org/photos/233110551",
    "https://commons.wikimedia.org/wiki/File:Cicer_arietinum_003.JPG",
    "https://www.inaturalist.org/photos/173880149",
  ],
  "Lens culinaris": [
    "https://commons.wikimedia.org/wiki/File:3_types_of_lentil.jpg",
    "https://commons.wikimedia.org/wiki/File:Illustration_Lens_culinaris0.jpg",
  ],
  "Sesamum indicum": [
    "https://www.inaturalist.org/photos/29332099",
    "https://commons.wikimedia.org/wiki/File:ALIM0471.JPG",
    "https://www.inaturalist.org/photos/29332111",
  ],
  "Arachis hypogaea": [
    "https://commons.wikimedia.org/wiki/File:Peanut_9417.jpg",
    "https://www.inaturalist.org/photos/105026294",
    "https://www.inaturalist.org/photos/28572507",
  ],
  "Ipomoea batatas": [
    "https://commons.wikimedia.org/wiki/File:Ipomoea_batatasL_ja01.jpg",
    "https://commons.wikimedia.org/wiki/File:Ipomoea_batatas_006.JPG",
    "https://www.inaturalist.org/photos/64415778",
  ],
  "Helianthus tuberosus": [
    "https://commons.wikimedia.org/wiki/File:Topinambur_Helianthus_tuberosus_2.jpg",
    "https://commons.wikimedia.org/wiki/File:Fleurs_de_Topinambur_(Helianthus_tuberosus).jpg",
    "https://commons.wikimedia.org/wiki/File:Sunroot_top.jpg",
  ],
  "Cuminum cyminum": [
    "https://www.inaturalist.org/photos/173052321",
    "https://www.inaturalist.org/photos/173052354",
  ],
  "Sinapis alba": [
    "https://www.inaturalist.org/photos/81023",
    "https://commons.wikimedia.org/wiki/File:Sinapis_alba_1.JPG",
    "https://www.inaturalist.org/photos/39390102",
  ],
  "Rumex acetosa": [
    "https://www.inaturalist.org/photos/130014502",
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Rumex_acetosa_-_Habit.jpg",
    "https://commons.wikimedia.org/wiki/File:SauerampferPflanze_(Rumex_acetosa).jpg",
  ],
  "Hyssopus officinalis": [
    "https://commons.wikimedia.org/wiki/File:HYSSOPUS_OFFICINALIS_-_B%C3%92FIA_-_IB-267_(Hisop).JPG",
    "https://www.inaturalist.org/photos/946911",
    "https://commons.wikimedia.org/wiki/File:Hyssopus_officinalis.jpg",
  ],
  "Satureja hortensis": [
    "https://commons.wikimedia.org/wiki/File:Satureja_hortensis_Prague_2011_3.jpg",
    "https://commons.wikimedia.org/wiki/File:Satureja_hortensis.jpg",
    "https://commons.wikimedia.org/wiki/File:Satureja_hortensis_bgiu.jpg",
  ],
  "Linum usitatissimum": [
    "https://commons.wikimedia.org/wiki/File:Linum_usitatissimum_Lein_Flachs_flax.jpg",
    "https://commons.wikimedia.org/wiki/File:Linum_usitatissimum_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Common_Flax_or_Linseed_(Linum_usitatissimum)_bud._Chapeltoun_North_Ayrshire.jpg",
  ],
  "Borago officinalis": [
    "https://www.inaturalist.org/photos/2737393",
    "https://www.inaturalist.org/photos/119390385",
    "https://www.inaturalist.org/photos/32629572",
  ],
  "Rhus coriaria": [
    "https://commons.wikimedia.org/wiki/File:%E1%83%97%E1%83%A3%E1%83%97%E1%83%A3%E1%83%91%E1%83%9D_Rhus_coriaria_Gerbersumach,_Gew%C3%BCrzsumach.JPG",
    "https://www.inaturalist.org/photos/126385055",
    "https://commons.wikimedia.org/wiki/File:Sommacco.jpg",
  ],
  "Ribes rubrum": [
    "https://commons.wikimedia.org/wiki/File:Ribes_rubrum_-_Rote_Johannisbeeren_1353.jpg",
    "https://commons.wikimedia.org/wiki/File:Rode_bessen_(Ribes_rubrum).jpg",
    "https://www.inaturalist.org/photos/4968653",
  ],
  "Ribes uva-crispa": [
    "https://commons.wikimedia.org/wiki/File:Ribes_uva-crispa_Hedemora_03.jpg",
    "https://commons.wikimedia.org/wiki/File:Ribes_uva-crispa_kz04.jpg",
    "https://commons.wikimedia.org/wiki/File:Ribes_grossularia_L..jpg",
  ],
  "Aronia melanocarpa": [
    "https://commons.wikimedia.org/wiki/File:Aronia_melanocarpa_cv_Rubina_P1020524.JPG",
    "https://commons.wikimedia.org/wiki/File:Aronia_melanocarpa_15-p.bot-aroni.melano-31.jpg",
    "https://commons.wikimedia.org/wiki/File:Aronia_melanocarpa_-_Black_Chokeberry.jpg",
  ],
  "Physalis peruviana": [
    "https://commons.wikimedia.org/wiki/File:Uchuva_2005.jpg",
    "https://commons.wikimedia.org/wiki/File:Physalis_peruviana_calix_open_close-up.jpg",
    "https://commons.wikimedia.org/wiki/File:Physalis_peruviana-Bluete.jpg",
  ],
  "Carica papaya": [
    "https://commons.wikimedia.org/wiki/File:Carica_papaya_002.JPG",
    "https://commons.wikimedia.org/wiki/File:Carica_papaya_male.jpg",
    "https://commons.wikimedia.org/wiki/File:Carica_papaya_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-029.jpg",
  ],
  "Feijoa sellowiana": [
    "https://commons.wikimedia.org/wiki/File:Goiaba-serrana,_ou_guarobi_(do_guarani_%27fruto_verde%27),_Feijoa_sellowiana,_em_Bag%C3%A9,_RS,_Brasil_-_55238473195.jpg",
    "https://www.inaturalist.org/photos/60457079",
    "https://commons.wikimedia.org/wiki/File:Feijoa_sellowiana3.jpg",
  ],
  "Citrus paradisi": [
    "https://commons.wikimedia.org/wiki/File:Grapefruits_-_whole-halved-segments.jpg",
    "https://commons.wikimedia.org/wiki/File:Grapefruit_Schnitt_2008-3-3.JPG",
    "https://commons.wikimedia.org/wiki/File:Owoce_Grejpfrut.jpg",
  ],
  "Citrus japonica": [
    "https://commons.wikimedia.org/wiki/File:Citrus_japonica.jpg",
    "https://www.inaturalist.org/photos/78191",
    "https://commons.wikimedia.org/wiki/File:Citrus_japonica2.jpg",
  ],
  "Citrus aurantium": [
    "https://commons.wikimedia.org/wiki/File:Citrus_aurantium.jpg",
    "https://www.inaturalist.org/photos/111754703",
    "https://www.inaturalist.org/photos/112644602",
  ],
  "Ziziphus jujuba": [
    "https://commons.wikimedia.org/wiki/File:(Ziziphus_jujuba)_Foliage_at_Ammuguda_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Ziziphus_zizyphus_MHNT.BOT.2012.10.26.jpg",
    "https://commons.wikimedia.org/wiki/File:Ginjoler_(Ziziphus_jujuba)_al_jard%C3%AD_bot%C3%A0nic_de_Val%C3%A8ncia.JPG",
  ],
  "Ceratonia siliqua": [
    "https://commons.wikimedia.org/wiki/File:Ceratonia_siliqua_Keciboynuzu_1370984_Nevit.jpg",
    "https://commons.wikimedia.org/wiki/File:Ceratonia_siliqua,_total.jpg",
    "https://www.inaturalist.org/photos/31095659",
  ],
  "Crataegus germanica": [
    "https://commons.wikimedia.org/wiki/File:Medlar_pomes_and_leaves.jpg",
    "https://www.inaturalist.org/photos/128010917",
    "https://commons.wikimedia.org/wiki/File:Medlar_(Mespilus_germanica)_flower,_Ayrshire.jpg",
  ],
  "Lycium barbarum": [
    "https://commons.wikimedia.org/wiki/File:Lycium_barbarum_-_Wolfberries_China_7-05.jpg",
    "https://commons.wikimedia.org/wiki/File:LyciumBarbarum-plant-hr.jpg",
    "https://www.inaturalist.org/photos/41414715",
  ],
  "Passiflora edulis": [
    "https://commons.wikimedia.org/wiki/File:Passion_fruits_-_whole_and_halved.jpg",
    "https://commons.wikimedia.org/wiki/File:Passiflora_edulis_forma_flavicarpa.jpg",
    "https://commons.wikimedia.org/wiki/File:Passion_Fruit_(Passiflora_edulis)_Flowering_on_the_Vine.JPG",
  ],
  "Acer platanoides": [
    "https://commons.wikimedia.org/wiki/File:Spitz-Ahorn_(Acer_platanoides)_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Spitz-Ahorn(mbo).jpg",
    "https://commons.wikimedia.org/wiki/File:Acer_platanoides_002.jpg",
  ],
  "Fraxinus excelsior": [
    "https://commons.wikimedia.org/wiki/File:Fraxinus_excelsior_001.jpg",
    "https://commons.wikimedia.org/wiki/File:Fraxinus_excelsior.jpg",
    "https://commons.wikimedia.org/wiki/File:Fraxinus_excelsior_Arboretum_Robert_Lenoir.jpg",
  ],
  "Carpinus betulus": [
    "https://commons.wikimedia.org/wiki/File:Carpinus_betulus_-_Hunsr%C3%BCck_001.jpg",
    "https://commons.wikimedia.org/wiki/File:Carpinus_betulus_(G%C3%BCrgen).JPG",
    "https://commons.wikimedia.org/wiki/File:Carpinus_betulus_02.jpg",
  ],
  "Fagus orientalis": [
    "https://commons.wikimedia.org/wiki/File:Fagus-orientalis.JPG",
    "https://commons.wikimedia.org/wiki/File:Fagus_orientalis,_Karacasu,_Bolu,_NW_Turkey_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Abbaye_de_l%27Escaladieu-Fagus_orientalis-H%C3%AAtres_d%27Orient-20220620.jpg",
  ],
  "Populus nigra": [
    "https://commons.wikimedia.org/wiki/File:Pappel_an_der_Neckarwiese_Heidelberg.jpg",
    "https://commons.wikimedia.org/wiki/File:Populus_nigra_kz1.jpg",
    "https://commons.wikimedia.org/wiki/File:Populus_nigra_Dreieichenhain.jpg",
  ],
  "Pinus brutia": [
    "https://commons.wikimedia.org/wiki/File:Pinus_brutia_-_K%C4%B1z%C4%B1l%C3%A7am_03.JPG",
    "https://commons.wikimedia.org/wiki/File:Pinus_brutia_Avsallar.jpg",
    "https://www.inaturalist.org/photos/8451755",
  ],
  "Abies nordmanniana": [
    "https://commons.wikimedia.org/wiki/File:%C3%96r%C3%BCmcek_Orman%C4%B1_G%C3%B6knar%C4%B1_2_Tabiat_An%C4%B1t%C4%B1.jpg",
    "https://commons.wikimedia.org/wiki/File:Abies_nordmanniana_(Uludag_National_Park,_Turkey)_pollen_cones.jpg",
    "https://commons.wikimedia.org/wiki/File:Baku_Bulvar7.JPG",
  ],
  "Juniperus communis": [
    "https://commons.wikimedia.org/wiki/File:L%C3%BCneburger_Heide_006.jpg",
    "https://commons.wikimedia.org/wiki/File:Jeneverbes.jpg",
    "https://commons.wikimedia.org/wiki/File:Jalowiec_jagody1.jpg",
  ],
  "Taxus baccata": [
    "https://commons.wikimedia.org/wiki/File:Eibe_Samen_mit_Samenmantel.JPG",
    "https://commons.wikimedia.org/wiki/File:Taxus_baccata_MHNT.jpg",
    "https://commons.wikimedia.org/wiki/File:Taxus_baccata_flowers.jpg",
  ],
  "Liquidambar orientalis": [
    "https://commons.wikimedia.org/wiki/File:Liquidambar_orientalis_arboretum_Breuil_2.jpg",
    "https://commons.wikimedia.org/wiki/File:Liquidambar_orientalis_arboretum_Breuil_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Liquidambar_orientalis_and_French_Greenhouse,_c._1883-1884_-_Orto_botanico_-_Rome,_Italy_-_DSC09851.jpg",
  ],
  "Liriodendron tulipifera": [
    "https://commons.wikimedia.org/wiki/File:Liriodendron_tulipifera_JPG5a.jpg",
    "https://commons.wikimedia.org/wiki/File:Liriodendron_tulipifera_(arbre)_-_Laeken.JPG",
    "https://commons.wikimedia.org/wiki/File:Liriodendron_tulipifera_003.JPG",
  ],
  "Catalpa bignonioides": [
    "https://commons.wikimedia.org/wiki/File:Catalpa_bignonioides_inflorescence.jpg",
    "https://commons.wikimedia.org/wiki/File:Catalpa_bignonioides_JPG5Aa.jpg",
    "https://commons.wikimedia.org/wiki/File:Catalpa_bignonioides_Walt_Stockholm_Karlaplan_2006-07-19.jpg",
  ],
  "Sorbus aucuparia": [
    "https://commons.wikimedia.org/wiki/File:Rowan_tree_20081002b.jpg",
    "https://commons.wikimedia.org/wiki/File:20150624Sorbus_aucuparia1.jpg",
    "https://commons.wikimedia.org/wiki/File:Sorbus_aucuparia_on_Y_Garn.jpg",
  ],
  "Phoenix dactylifera": [
    "https://commons.wikimedia.org/wiki/File:Dattiers.jpg",
    "https://commons.wikimedia.org/wiki/File:Dates005.jpg",
    "https://commons.wikimedia.org/wiki/File:Phoenix_dactylifera0.jpg",
  ],
  "Arbutus unedo": [
    "https://www.inaturalist.org/photos/508704",
    "https://commons.wikimedia.org/wiki/File:Carcassonne_-_Arbutus_unedo_02.jpg",
    "https://commons.wikimedia.org/wiki/File:Arbutus_unedo_Corsica.jpg",
  ],
  "Pistacia lentiscus": [
    "https://commons.wikimedia.org/wiki/File:Pistacia_lentiscus_flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Pistacia_lentiscus.jpg",
    "https://commons.wikimedia.org/wiki/File:Pistacia_lentiscus_(2009).jpg",
  ],
  "Vitex agnus-castus": [
    "https://commons.wikimedia.org/wiki/File:Vitex_agnus-castus_kz2.jpg",
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Vitex_agnus-castus_with_Bombus_lucorum.jpg",
    "https://commons.wikimedia.org/wiki/File:Vitex_agnus-castus_001.JPG",
  ],
  "Tamarix": [
    "https://commons.wikimedia.org/wiki/File:Tamarix_gallica_struik.jpg",
    "https://commons.wikimedia.org/wiki/File:Tamaris_jt.jpg",
    "https://www.inaturalist.org/photos/31521",
  ],
  "Pittosporum tobira": [
    "https://commons.wikimedia.org/wiki/File:Pittosporum_tobira5.jpg",
    "https://commons.wikimedia.org/wiki/File:Pittosporum_Tobira_JPG0.jpg",
    "https://commons.wikimedia.org/wiki/File:Pittosporum_tobira_in_Portugal.JPG",
  ],
  "Photinia fraseri": [
    "https://commons.wikimedia.org/wiki/File:Photinia_fraseri_B.JPG",
  ],
  "Ilex aquifolium": [
    "https://commons.wikimedia.org/wiki/File:English_holly_-_Ilex_aquifolium_-_Flickr_-_brewbooks.jpg",
  ],
  "Melia azedarach": [
    "https://commons.wikimedia.org/wiki/File:Melia_azedarach_02.JPG",
    "https://commons.wikimedia.org/wiki/File:Melia_azederach_-_Jardin_des_Plantes_de_Paris.JPG",
    "https://commons.wikimedia.org/wiki/File:Cinamomo_(Melia_azedarach)_em_Bag%C3%A9,_RS,_Brasil,_final_de_outono,_frutificado_e_com_folhas_j%C3%A1_ca%C3%ADdas_-_55336704649.jpg",
  ],
  "Parthenocissus quinquefolia": [
    "https://commons.wikimedia.org/wiki/File:WilderWeinBeeren.JPG",
    "https://commons.wikimedia.org/wiki/File:Virginia_creeper_Parthenocissus_quinquifolia_169.JPG",
    "https://commons.wikimedia.org/wiki/File:Klimop_detail_2.JPG",
  ],
  "Abelia grandiflora": [
    "https://commons.wikimedia.org/wiki/File:Abelia_flowers.jpg",
  ],
  "Berberis thunbergii": [
    "https://commons.wikimedia.org/wiki/File:Berberis_thunb_frt.jpg",
    "https://commons.wikimedia.org/wiki/File:Berberis_thunbergii_(tree_s2).jpg",
    "https://commons.wikimedia.org/wiki/File:Berberis_thunbergii_hy.jpg",
  ],
  "Euonymus japonicus": [
    "https://commons.wikimedia.org/wiki/File:Arbre_m%C3%A9diterran%C3%A9en_-_euonymus_japonicus.jpg",
    "https://commons.wikimedia.org/wiki/File:Euonymus_japonicus2.jpg",
    "https://commons.wikimedia.org/wiki/File:Euonymus_japonicus_01.JPG",
  ],
  "Cortaderia selloana": [
    "https://commons.wikimedia.org/wiki/File:Herbe_Pampa_FR_2008.jpg",
    "https://commons.wikimedia.org/wiki/File:Cortaderia_selloana0.jpg",
  ],
  "Festuca glauca": [
    "https://commons.wikimedia.org/wiki/File:Festuca_glauca.jpg",
    "https://commons.wikimedia.org/wiki/File:Festuca_glauca_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Festuca_glauca_small.jpg",
  ],
  "Pennisetum alopecuroides": [
    "https://commons.wikimedia.org/wiki/File:Pennisetum_alopecuroides_2_(aka).jpg",
    "https://commons.wikimedia.org/wiki/File:HamelnDwarfFountainGrass-PennisetumAlopecuroidesHameln.jpg",
    "https://commons.wikimedia.org/wiki/File:%E7%8B%BC%E5%B0%BE%E8%8D%89_Pennisetum_alopecuroides_-%E9%A6%99%E6%B8%AF%E5%85%AC%E5%9C%92_Hong_Kong_Park-_(9227115467).jpg",
  ],
  "Santolina chamaecyparissus": [
    "https://commons.wikimedia.org/wiki/File:Santolina_chamaecyparissus_flowers.jpg",
    "https://commons.wikimedia.org/wiki/File:Santolina_chamaecyparissus_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Santolina_chamaecyparissus_(santoline).JPG",
  ],
  "Jacobaea maritima": [
    "https://www.inaturalist.org/photos/153641253",
    "https://www.inaturalist.org/photos/79798197",
    "https://commons.wikimedia.org/wiki/File:Senecio_cineraria5.jpg",
  ],
  "Leucojum aestivum": [
    "https://commons.wikimedia.org/wiki/File:Leucojum_aestivum4.jpg",
    "https://commons.wikimedia.org/wiki/File:Leucojum_aestivum_-_Kanagawa_-_2026_March_29_various_04.jpg",
    "https://www.inaturalist.org/photos/9686",
  ],
  "Sternbergia lutea": [
    "https://commons.wikimedia.org/wiki/File:Sternbergia_lutea-umbria2.jpg",
    "https://www.inaturalist.org/photos/25161233",
    "https://commons.wikimedia.org/wiki/File:Sternbergia_lutea_showing_the_different_parts_of_the_flower.JPG",
  ],
  "Colchicum autumnale": [
    "https://www.inaturalist.org/photos/116803680",
    "https://www.inaturalist.org/photos/25809499",
  ],
  "Tigridia pavonia": [
    "https://www.inaturalist.org/photos/59476351",
    "https://commons.wikimedia.org/wiki/File:Tigridia_pavonia_flower.jpg",
    "https://www.inaturalist.org/photos/9362558",
  ],
  "Sparaxis tricolor": [
    "https://commons.wikimedia.org/wiki/File:Sparaxis_tricolor1.jpg",
    "https://www.inaturalist.org/photos/124332662",
    "https://commons.wikimedia.org/wiki/File:Sparaxis_tricolor2.jpg",
  ],
  "Babiana stricta": [
    "https://commons.wikimedia.org/wiki/File:Madeira,_Palheiro_Gardens_-_Babiana_stricta_IMG_2253.JPG",
    "https://www.inaturalist.org/photos/94577935",
    "https://commons.wikimedia.org/wiki/File:Babiana_stricta_2w.jpg",
  ],
  "Triteleia laxa": [
    "https://commons.wikimedia.org/wiki/File:Triteleia_laxa_flower_in_bloom.jpg",
    "https://commons.wikimedia.org/wiki/File:Triteleia_laxa_4.jpg",
    "https://commons.wikimedia.org/wiki/File:Triteleia_laxa1.jpg",
  ],
  "Adonis annua": [
    "https://commons.wikimedia.org/wiki/File:Adonis_annua_flor.jpg",
    "https://commons.wikimedia.org/wiki/File:Adonis_annua.jpg",
    "https://commons.wikimedia.org/wiki/File:Adonis_annua_Plants.JPG",
  ],
  "Trollius europaeus": [
    "https://www.inaturalist.org/photos/13863",
    "https://commons.wikimedia.org/wiki/File:Trollius_europaeus_flower_-_Keila.jpg",
  ],
  "Thalictrum aquilegiifolium": [
    "https://commons.wikimedia.org/wiki/File:Thalictrum_aquilegiifolium_2_RF.jpg",
    "https://www.inaturalist.org/photos/519865735",
    "https://www.inaturalist.org/photos/4010591",
  ],
  "Echinops ritro": [
    "https://commons.wikimedia.org/wiki/File:Echinops_July_2011-1.jpg",
    "https://commons.wikimedia.org/wiki/File:Echinops_ritro_subsp._ruthenicus_sl6.jpg",
    "https://commons.wikimedia.org/wiki/File:Echinops_ritro_0010.JPG",
  ],
  "Eryngium planum": [
    "https://commons.wikimedia.org/wiki/File:Eryngium_planum_003.JPG",
    "https://commons.wikimedia.org/wiki/File:Eryngium_planum_bgiu.jpg",
    "https://commons.wikimedia.org/wiki/File:Eryngium_planum_001.JPG",
  ],
  "Verbascum olympicum": [
    "https://commons.wikimedia.org/wiki/File:Verbascum_olympicum_Dziewanna_olimpijska_2017-08-06_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Verbascum_olympicum0.jpg",
  ],
  "Alchemilla mollis": [
    "https://commons.wikimedia.org/wiki/File:Alchemilla_mollis1UME.jpg",
    "https://www.inaturalist.org/photos/10270",
    "https://commons.wikimedia.org/wiki/File:Alchemilla_mollis_(Fraaie_vrouwenmantel_bloeiwijze)1.jpg",
  ],
  "Epimedium grandiflorum": [
    "https://www.inaturalist.org/photos/8339018",
    "https://commons.wikimedia.org/wiki/File:Epimedium_grandiflorum_1.jpg",
  ],
  "Ajuga reptans": [
    "https://commons.wikimedia.org/wiki/File:Ajuga_reptans_20070429_132711_1.jpg",
    "https://www.inaturalist.org/photos/28863996",
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Ajuga_reptans_-plant_habit.jpg",
  ],
  "Lamium maculatum": [
    "https://commons.wikimedia.org/wiki/File:Lamium_maculatum_2_RF.jpg",
    "https://commons.wikimedia.org/wiki/File:Gefleckte_Taubnessel.jpg",
    "https://commons.wikimedia.org/wiki/File:Lamium_maculatum_cm01.jpg",
  ],
  "Stachys byzantina": [
    "https://commons.wikimedia.org/wiki/File:Jardin_botanique_Besan%C3%A7on_006.jpg",
    "https://commons.wikimedia.org/wiki/File:0_Stachys_byzantina_-_Yvoire_(2).JPG",
    "https://commons.wikimedia.org/wiki/File:Stachys_byzantina_prg_1.jpg",
  ],
  "Filipendula ulmaria": [
    "https://commons.wikimedia.org/wiki/File:20140715Filipendula_ulmaria.jpg",
    "https://www.inaturalist.org/photos/376325633",
    "https://commons.wikimedia.org/wiki/File:FilipendulaUlmaria.jpg",
  ],
  "Sanguisorba minor": [
    "https://commons.wikimedia.org/wiki/File:Sanguisorba_minor_W.jpg",
    "https://commons.wikimedia.org/wiki/File:Wiesenknopf_Bl%C3%BCte_6260037-PSD-PSD.jpg",
    "https://commons.wikimedia.org/wiki/File:Sanguisorba_minor_-_Botanischer_Garten,_Frankfurt_am_Main_-_DSC03208.JPG",
  ],
  "Vinca major": [
    "https://commons.wikimedia.org/wiki/File:Vinca_major_(Barlovento)_01.jpg",
    "https://www.inaturalist.org/photos/94954063",
    "https://commons.wikimedia.org/wiki/File:Gro%C3%9Fes_Immergr%C3%BCn_(Vinca_major).jpg",
  ],
  "Tithonia rotundifolia": [
    "https://commons.wikimedia.org/wiki/File:Tithonia_rotundifolia_(4).jpg",
    "https://www.inaturalist.org/photos/338310585",
    "https://commons.wikimedia.org/wiki/File:Tithonia_rotundifolia_kz2.jpg",
  ],
  "Cleome hassleriana": [
    "https://www.inaturalist.org/photos/271146597",
    "https://commons.wikimedia.org/wiki/File:Cleome_hassleriana.jpg",
    "https://www.inaturalist.org/photos/198556956",
  ],
  "Nicotiana alata": [
    "https://commons.wikimedia.org/wiki/File:Nicotiana_alata1By_Carl_E_Lewis.jpg",
    "https://www.inaturalist.org/photos/349054730",
  ],
  "Lunaria annua": [
    "https://commons.wikimedia.org/wiki/File:Lunaria_annua_flowers.jpg",
    "https://www.inaturalist.org/photos/271172755",
    "https://www.inaturalist.org/photos/79208333",
  ],
  "Hesperis matronalis": [
    "https://commons.wikimedia.org/wiki/File:Dame%27s_Rocket.jpg",
    "https://commons.wikimedia.org/wiki/File:Sweet_Rockets.png",
    "https://commons.wikimedia.org/wiki/File:Hesperis_matronalis_Illakko_VI08_H4934.jpg",
  ],
  "Erysimum cheiri": [
    "https://commons.wikimedia.org/wiki/File:Erysimum_cheiri3.jpg",
    "https://commons.wikimedia.org/wiki/File:Erysimum_x_cheiri_in_Estaing_(1).jpg",
    "https://commons.wikimedia.org/wiki/File:Erysimum_cheiri_gold_garden_flowers.jpg",
  ],
  "Moluccella laevis": [
    "https://commons.wikimedia.org/wiki/File:Moluccella_laevis,_flowers.jpg",
    "https://commons.wikimedia.org/wiki/File:%E8%B2%9D%E6%AE%BC%E8%8A%B1_Moluccella_laevis_-%E9%A6%99%E6%B8%AF%E8%8A%B1%E5%B1%95_Hong_Kong_Flower_Show-_(9237474079).jpg",
  ],
  "Clarkia amoena": [
    "https://commons.wikimedia.org/wiki/File:Clarkia_amoena.jpg",
    "https://www.inaturalist.org/photos/38921871",
    "https://www.inaturalist.org/photos/291568044",
  ],
  "Salpiglossis sinuata": [
    "https://commons.wikimedia.org/wiki/File:Salpiglossis_bloom_at_Allan_Gardens,_Toronto.jpg",
    "https://commons.wikimedia.org/wiki/File:Salpiglossis_sinuata_2015-08-29_5791.jpg",
    "https://commons.wikimedia.org/wiki/File:Salpiglossis_sinuata_2022-07-24_7486_(cropped).jpg",
  ],
  "Saponaria officinalis": [
    "https://commons.wikimedia.org/wiki/File:Saponaria-officinalis-flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Saponaria-officinalis-plant.jpg",
    "https://commons.wikimedia.org/wiki/File:Saponaria_officinalis_-_voll.jpg",
  ],
  "Silene coronaria": [
    "https://commons.wikimedia.org/wiki/File:Prikneus0348.jpg",
    "https://www.inaturalist.org/photos/520616863",
    "https://commons.wikimedia.org/wiki/File:Kronenlichtnelke1.jpg",
  ],
  "Salvia yangii": [
    "https://commons.wikimedia.org/wiki/File:Perovskia_atriplicifolia_2011.08.05.jpg",
    "https://commons.wikimedia.org/wiki/File:Russian_sage_by_RO_IV.jpg",
  ],
  "Dasiphora fruticosa": [
    "https://commons.wikimedia.org/wiki/File:Dasiphora_fruticosa_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Dasiphora_fruticosa_5698.jpg",
    "https://commons.wikimedia.org/wiki/File:Dasiphora_fruticosa_23080.JPG",
  ],
  "Lewisia cotyledon": [
    "https://commons.wikimedia.org/wiki/File:Lewisia_cotyledon_Sunset_Strain_7zz.jpg",
    "https://www.inaturalist.org/photos/429064",
    "https://commons.wikimedia.org/wiki/File:Lewisia_cotyledon_habit.JPG",
  ],
  "Arctotis venusta": [
    "https://www.inaturalist.org/photos/29334270",
    "https://commons.wikimedia.org/wiki/File:Arctotis_venusta_1DS-II_3-1057.jpg",
  ],
  "Brachyscome iberidifolia": [
    "https://commons.wikimedia.org/wiki/File:Brachyscome_iberidifolia1.jpg",
    "https://commons.wikimedia.org/wiki/File:Brachyscome_iberidifolia_3.jpg",
    "https://www.inaturalist.org/photos/655207493",
  ],
  "Deutzia gracilis": [
    "https://commons.wikimedia.org/wiki/File:Deutzia_gracilis_A.jpg",
    "https://commons.wikimedia.org/wiki/File:Deutzia_gracilis_C.jpg",
    "https://commons.wikimedia.org/wiki/File:%E7%B4%B0%E6%A2%97%E6%BA%B2%E7%96%8F_Deutzia_gracilis_-%E8%8D%B7%E8%98%AD_Keukenhof_Flower_Show,_Holland-_(9240229748).jpg",
  ],
  "Kolkwitzia amabilis": [
    "https://commons.wikimedia.org/wiki/File:Kolkwitzia_amabilis2.jpg",
    "https://www.inaturalist.org/photos/44278471",
    "https://commons.wikimedia.org/wiki/File:Kolkwitzia_amabilis4.jpg",
  ],
  "Grevillea juniperina": [
    "https://commons.wikimedia.org/wiki/File:Grevillea_juniperina.JPG",
    "https://commons.wikimedia.org/wiki/File:Starr_980528-4057_Grevillea_juniperina.jpg",
    "https://www.inaturalist.org/photos/154483147",
  ],
  "Aucuba japonica": [
    "https://commons.wikimedia.org/wiki/File:Aucuba1.jpg",
    "https://commons.wikimedia.org/wiki/File:Aucuba_japonica_Gold_Dust_NBG_LR.jpg",
    "https://www.inaturalist.org/photos/31165716",
  ],
  "Nandina domestica": [
    "https://commons.wikimedia.org/wiki/File:Ranunculales_-_Nandina_domestica_3.jpg",
    "https://commons.wikimedia.org/wiki/File:Nandina_domestica_cv_Otafukunante1.jpg",
    "https://www.inaturalist.org/photos/71351881",
  ],
  "Kerria japonica": [
    "https://commons.wikimedia.org/wiki/File:Kerria_japonica01.jpg",
    "https://commons.wikimedia.org/wiki/File:Spring_flowers_at_the_Institute_for_Nature_Study.jpg",
    "https://commons.wikimedia.org/wiki/File:Kerria_japonica_B.jpg",
  ],
  "Chaenomeles speciosa": [
    "https://commons.wikimedia.org/wiki/File:Chaenomeles_speciosa_01.JPG",
    "https://www.inaturalist.org/photos/1649676",
    "https://commons.wikimedia.org/wiki/File:Cognassier_du_Japon_P%C3%A9rigueux_(1).JPG",
  ],
  "Cotoneaster horizontalis": [
    "https://commons.wikimedia.org/wiki/File:Coton%C3%A9aster_horizontal.JPG",
    "https://commons.wikimedia.org/wiki/File:Cotoneaster_horizontalis_(13937637589).jpg",
    "https://www.inaturalist.org/photos/1680590",
  ],
  "Chimonanthus praecox": [
    "https://commons.wikimedia.org/wiki/File:Chimonanthus_praecox_(18248235374).jpg",
    "https://www.inaturalist.org/photos/62347705",
    "https://commons.wikimedia.org/wiki/File:Chimonanthus_praecox_-_Koishikawa_gardens.jpg",
  ],
  "Daphne odora": [
    "https://commons.wikimedia.org/wiki/File:Daphne_odora-ja01.jpg",
    "https://commons.wikimedia.org/wiki/File:Daphne_odora1.jpg",
    "https://commons.wikimedia.org/wiki/File:Daphne_Odora_flower.jpg",
  ],
  "Cotinus coggygria": [
    "https://commons.wikimedia.org/wiki/File:Cotinus_coggygria5.jpg",
    "https://commons.wikimedia.org/wiki/File:Cotinus_coggygria_003.JPG",
    "https://commons.wikimedia.org/wiki/File:311_Proerop.jpg",
  ],
  "Spartium junceum": [
    "https://commons.wikimedia.org/wiki/File:Spartium_junceum_ginesta.jpg",
    "https://commons.wikimedia.org/wiki/File:Spartium_junceum_flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Spartium_junceum_(habitus).jpg",
  ],
  "Cistus creticus": [
    "https://commons.wikimedia.org/wiki/File:Cistus_creticus.JPG",
    "https://www.inaturalist.org/photos/3935986",
    "https://commons.wikimedia.org/wiki/File:Cistus_creticus_Corse.jpg",
  ],
  "Hippophae rhamnoides": [
    "https://www.inaturalist.org/photos/73725868",
    "https://commons.wikimedia.org/wiki/File:E8304-Kosh-Kol-sea-buckthorn.jpg",
    "https://commons.wikimedia.org/wiki/File:Hippophae_rhamnoides-01_(xndr).JPG",
  ],
  "Humulus lupulus": [
    "https://commons.wikimedia.org/wiki/File:Inflorescences_femelles_de_houblon_(Humulus_lupulus)_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Humulus_lupulus_001.JPG",
    "https://commons.wikimedia.org/wiki/File:Humulus_lupulus_12.JPG",
  ],
  "Akebia quinata": [
    "https://www.inaturalist.org/photos/449386",
    "https://www.inaturalist.org/photos/1181675",
    "https://commons.wikimedia.org/wiki/File:Akebia_quinata_001.JPG",
  ],
  "Cucurbita moschata": [
    "https://commons.wikimedia.org/wiki/File:Cucurbita_moschata_Butternut_2012_G2.jpg",
    "https://commons.wikimedia.org/wiki/File:Courge.jpg",
    "https://www.inaturalist.org/photos/264954073",
  ],
  "Vigna unguiculata": [
    "https://commons.wikimedia.org/wiki/File:Lobia.jpg",
    "https://www.inaturalist.org/photos/113575106",
    "https://commons.wikimedia.org/wiki/File:Green_Leaf_(Vigna_Unguiculata)_01134.jpg",
  ],
  "Brassica rapa": [
    "https://commons.wikimedia.org/wiki/File:Brassica_rapa_subsp._rapa.jpg",
    "https://commons.wikimedia.org/wiki/File:Brassica_rapa_var._rapa_(01).jpg",
  ],
  "Armoracia rusticana": [
    "https://www.inaturalist.org/photos/4508456",
    "https://commons.wikimedia.org/wiki/File:Armoracia_rusticana.jpg",
  ],
  "Chenopodium quinoa": [
    "https://commons.wikimedia.org/wiki/File:Reismelde.jpg",
    "https://www.inaturalist.org/photos/20675649",
    "https://commons.wikimedia.org/wiki/File:Chenopodium_quinoa_greens.jpg",
  ],
  "Carthamus tinctorius": [
    "https://www.inaturalist.org/photos/135048787",
    "https://commons.wikimedia.org/wiki/File:Carthamus_tinctorius_050709c.JPG",
    "https://www.inaturalist.org/photos/135048637",
  ],
  "Gossypium hirsutum": [
    "https://commons.wikimedia.org/wiki/File:CottonPlant.JPG",
    "https://www.inaturalist.org/photos/1381779",
    "https://commons.wikimedia.org/wiki/File:Cotton_plant.jpg",
  ],
  "Glycine max": [
    "https://www.inaturalist.org/photos/28348570",
    "https://commons.wikimedia.org/wiki/File:Soybeans.jpg",
    "https://www.inaturalist.org/photos/28348393",
  ],
  "Triticum aestivum": [
    "https://commons.wikimedia.org/wiki/File:Weizenfeld.jpg",
    "https://commons.wikimedia.org/wiki/File:Bl%C3%A9_tendre_(GRAPELLI)_AO-5-cliche_Jean_Weber_(5)_(23975019962).jpg",
    "https://www.inaturalist.org/photos/127585014",
  ],
  "Trigonella foenum-graecum": [
    "https://commons.wikimedia.org/wiki/File:Trigonella_foenum-graecum_(fenugreek),_leafy_plants_with_trifoliate_leaves_and_small_pale_flowers_(SaatPilot).jpg",
    "https://commons.wikimedia.org/wiki/File:Trigonella_foenum-graecum_(fenugreek),_fenugreek_with_trifoliate_leaves_and_developing_pods_in_a_garden_bed_(SaatPilot).jpg",
  ],
  "Levisticum officinale": [
    "https://commons.wikimedia.org/wiki/File:Liebst%C3%B6ckel.JPG",
    "https://www.inaturalist.org/photos/542417662",
    "https://commons.wikimedia.org/wiki/File:Levisticum_officinale_1.3_R.jpg",
  ],
  "Anthriscus cerefolium": [
    "https://commons.wikimedia.org/wiki/File:Anthriscus_cerefolium_subsp._trichosperma1.JPG",
    "https://commons.wikimedia.org/wiki/File:Illustration_Anthriscus_cerefolium0_clean.jpg",
  ],
  "Camellia sinensis": [
    "https://commons.wikimedia.org/wiki/File:Csinensis.jpg",
    "https://www.inaturalist.org/photos/3431826",
    "https://commons.wikimedia.org/wiki/File:Camellia_sinensis_(flowers).JPG",
  ],
  "Piper nigrum": [
    "https://www.inaturalist.org/photos/1532177",
    "https://commons.wikimedia.org/wiki/File:Pfeffer-Gew%C3%BCrz.jpg",
    "https://www.inaturalist.org/photos/75682",
  ],
  "Vanilla planifolia": [
    "https://commons.wikimedia.org/wiki/File:Vanilla_planifolia_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Vanilla_planifolia-IMG_2124.jpg",
  ],
  "Cinnamomum verum": [
    "https://commons.wikimedia.org/wiki/File:Cinnamomum_verum1.jpg",
    "https://www.inaturalist.org/photos/601105",
    "https://commons.wikimedia.org/wiki/File:Cinnamomum_verum_sey_2.jpg",
  ],
  "Elettaria cardamomum": [
    "https://commons.wikimedia.org/wiki/File:Elettaria_cardamomum_Maton.jpg",
    "https://commons.wikimedia.org/wiki/File:Elettaria_cardamomum_flowers_1.jpg",
  ],
  "Saccharum officinarum": [
    "https://commons.wikimedia.org/wiki/File:Saccharum_officinarum,_Mozambique.jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_030523-0142_Saccharum_officinarum.jpg",
  ],
  "Althaea officinalis": [
    "https://www.inaturalist.org/photos/45679988",
    "https://commons.wikimedia.org/wiki/File:Guimauve_officinale_dans_les_pr%C3%A9s_sal%C3%A9s_de_la_plage_de_Donnant.JPG",
    "https://commons.wikimedia.org/wiki/File:Althaea_officinalis_%27Marsh_Mallow%27_(Malvaceae)_plant.JPG",
  ],
  "Glycyrrhiza glabra": [
    "https://commons.wikimedia.org/wiki/File:Glycyrrhiza_glabra_inflorescence.jpg",
    "https://commons.wikimedia.org/wiki/File:Glycyrrhiza_glabra_(DITSL).JPG",
  ],
  "Plantago lanceolata": [
    "https://commons.wikimedia.org/wiki/File:Plantago_lanceolata_(inflorescense).jpg",
    "https://commons.wikimedia.org/wiki/File:Ribwort_600.jpg",
    "https://www.inaturalist.org/photos/289213594",
  ],
  "Artemisia absinthium": [
    "https://commons.wikimedia.org/wiki/File:Artemisia_absinthium_P1210748.jpg",
    "https://commons.wikimedia.org/wiki/File:20170302Artemisia_absinthium3.jpg",
  ],
  "Ruta graveolens": [
    "https://commons.wikimedia.org/wiki/File:Ruta_graveolens_jfg.jpg",
    "https://commons.wikimedia.org/wiki/File:Die_Weinraute,_lat._Ruta_graveolens,_Pflanze_mit_den_gelben_Bl%C3%BCten.jpg",
    "https://commons.wikimedia.org/wiki/File:Die_Weinraute,_lat._Ruta_graveolens,_Bl%C3%A4tter.jpg",
  ],
  "Tanacetum parthenium": [
    "https://commons.wikimedia.org/wiki/File:Feverfew.jpg",
    "https://commons.wikimedia.org/wiki/File:Tanacetum_parthenium_003.JPG",
    "https://commons.wikimedia.org/wiki/File:Tanacetum_parthenium_001.JPG",
  ],
  "Chamaemelum nobile": [
    "https://commons.wikimedia.org/wiki/File:Chamaemelum_nobile2.jpg",
    "https://commons.wikimedia.org/wiki/File:Chamaemelum_nobile.jpg",
  ],
  "Tussilago farfara": [
    "https://commons.wikimedia.org/wiki/File:Coltsfoot.jpg",
    "https://commons.wikimedia.org/wiki/File:Huflattich_Tussilago_farfara_001.jpg",
  ],
  "Psidium guajava": [
    "https://www.inaturalist.org/photos/259834166",
    "https://commons.wikimedia.org/wiki/File:Psidium_guajava_fruit.jpg",
    "https://www.inaturalist.org/photos/751951189",
  ],
  "Litchi chinensis": [
    "https://commons.wikimedia.org/wiki/File:Litchi_chinensis_fruits.JPG",
    "https://commons.wikimedia.org/wiki/File:Lychee.jpg",
    "https://commons.wikimedia.org/wiki/File:Litchi_chinensis_(tree).jpg",
  ],
  "Averrhoa carambola": [
    "https://commons.wikimedia.org/wiki/File:Averrhoa_carambola_ARS_k5735-7.jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_030523_0076_averrhoa_carambola.jpg",
    "https://commons.wikimedia.org/wiki/File:Averrhoa_carambola_(4).jpg",
  ],
  "Cocos nucifera": [
    "https://commons.wikimedia.org/wiki/File:Starr_031209-0059_Cocos_nucifera.jpg",
  ],
  "Theobroma cacao": [
    "https://commons.wikimedia.org/wiki/File:Matadecacao.jpg",
    "https://commons.wikimedia.org/wiki/File:Kakaofruechte.JPG",
  ],
  "Solanum muricatum": [
    "https://commons.wikimedia.org/wiki/File:Solanum_muricatum_Flower_and_Fruit.jpg",
    "https://commons.wikimedia.org/wiki/File:Solanum_muricatum_Flower2.jpg",
    "https://commons.wikimedia.org/wiki/File:Solanum_Muricatum_Flowers.jpg",
  ],
  "Citrus bergamia": [
    "https://commons.wikimedia.org/wiki/File:Bergamot_orange_-_whole_and_slice.jpg",
    "https://commons.wikimedia.org/wiki/File:Citrus_bergamia_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-184.jpg",
  ],
  "Citrus aurantiifolia": [
    "https://commons.wikimedia.org/wiki/File:Lim%C3%A3o_Citrus_Aurantifolia.JPG",
    "https://commons.wikimedia.org/wiki/File:Citrus_%C3%97_aurantiifolia_(Christm.)_Swingle_(51906868474).jpg",
  ],
  "Carya illinoinensis": [
    "https://commons.wikimedia.org/wiki/File:Carya_illinoinensis.jpg",
    "https://www.inaturalist.org/photos/1541107",
  ],
  "Styphnolobium japonicum": [
    "https://commons.wikimedia.org/wiki/File:Sophora_japonica_JPG2Aa.jpg",
    "https://commons.wikimedia.org/wiki/File:Styphnolobium_japonicum_6612.jpg",
    "https://commons.wikimedia.org/wiki/File:Styphnolobium_japonicum_6613.jpg",
  ],
  "Gleditsia triacanthos": [
    "https://commons.wikimedia.org/wiki/File:Gleditsia_triacanthos_sunburst.jpg",
    "https://commons.wikimedia.org/wiki/File:Gleditsia_triacanthos_(Honeylocust)_(38246396371).jpg",
    "https://commons.wikimedia.org/wiki/File:Gleditsia_triacanthos_20050730_739.jpg",
  ],
  "Paulownia tomentosa": [
    "https://commons.wikimedia.org/wiki/File:Paulownia_tomentosa_JPG2a.jpg",
    "https://commons.wikimedia.org/wiki/File:Paulownia-tomentosa_BMK.jpg",
    "https://commons.wikimedia.org/wiki/File:Paulowni_imperialis_SZ10.jpg",
  ],
  "Koelreuteria paniculata": [
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Koelreuteria_paniculata_-Leaves_and_inflorescences_-_Palais_Niel.jpg",
    "https://commons.wikimedia.org/wiki/File:Koelreuteria_paniculata_by_winter.JPG",
    "https://commons.wikimedia.org/wiki/File:KoelreuteriaPaniculata6.jpg",
  ],
  "Metasequoia glyptostroboides": [
    "https://www.inaturalist.org/photos/156781293",
    "https://www.inaturalist.org/photos/285729025",
    "https://commons.wikimedia.org/wiki/File:Metasequoia_glyptostroboibes_(Mariemont)_JPG1a.jpg",
  ],
  "Cupressus leylandii": [
    "https://commons.wikimedia.org/wiki/File:Leyland_Cypress.jpg",
  ],
  "Schinus molle": [
    "https://commons.wikimedia.org/wiki/File:Schinus_Molle.jpg",
  ],
  "Delonix regia": [
    "https://commons.wikimedia.org/wiki/File:Royal_Poinciana.jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_020630-0010_Delonix_regia.jpg",
    "https://commons.wikimedia.org/wiki/File:Coral_Gables_Royal_Poinciana.jpg",
  ],
  "Araucaria heterophylla": [
    "https://commons.wikimedia.org/wiki/File:Norfolk_Island_pine_(3393883103).jpg",
    "https://commons.wikimedia.org/wiki/File:Norfolk_Island_Pine_(Araucaria_Heterophylla)_in_Athens_on_June_6,_2023.jpg",
    "https://commons.wikimedia.org/wiki/File:Araucaria_heterophylla_Norfolk_Island_0.jpg",
  ],
  "Cordyline fruticosa": [
    "https://commons.wikimedia.org/wiki/File:Cordyline_terminalis_dsc03651.jpg",
    "https://commons.wikimedia.org/wiki/File:Cordyline_fruticosa_(7374352510).jpg",
  ],
  "Tradescantia pallida": [
    "https://commons.wikimedia.org/wiki/File:Tradescantia_pallida_Purpurea2.jpg",
  ],
  "Cyperus papyrus": [
    "https://commons.wikimedia.org/wiki/File:Cyperus_papyrus_01_by_Line1.JPG",
    "https://commons.wikimedia.org/wiki/File:Cyperus_papyrus6.jpg",
  ],
  "Pontederia crassipes": [
    "https://www.inaturalist.org/photos/28107964",
    "https://www.inaturalist.org/photos/28107997",
  ],
  "Typha latifolia": [
    "https://commons.wikimedia.org/wiki/File:Typha_latifolia_Library_Garden.JPG",
    "https://commons.wikimedia.org/wiki/File:Typha_latifolia_kz08.jpg",
  ],
  "Euphorbia tirucalli": [
    "https://commons.wikimedia.org/wiki/File:Euphorbia_tirucalli_%27Sticks_on_Fire%27_Plant_3264px.jpg",
    "https://commons.wikimedia.org/wiki/File:Euphorbia_tirucalli_%27Sticks_on_Fire%27_Closeup_3264px.jpg",
  ],
  "Cereus repandus": [
    "https://commons.wikimedia.org/wiki/File:Cereus_repandus_in_Aruba_-_on_the_way_back_from_Altovista_chapel_(2896840490).jpg",
    "https://commons.wikimedia.org/wiki/File:Cereus_repandus_BlKakteenT131.jpg",
  ],
  "Cephalocereus senilis": [
    "https://commons.wikimedia.org/wiki/File:Botanick%C3%A1_zahrada_Liberec_(14)_-_Cephalocereus_senilis,_Dolichothele.jpg",
    "https://commons.wikimedia.org/wiki/File:Cephalocereus_senilis_(Washington_DC).jpg",
  ],
  "Gymnocalycium mihanovichii": [
    "https://commons.wikimedia.org/wiki/File:Cactus_rojo.jpg",
    "https://commons.wikimedia.org/wiki/File:DSC4246_(10012442523).jpg",
    "https://commons.wikimedia.org/wiki/File:Austin,_United_States_(Unsplash_LH6SyUH7m6c).jpg",
  ],
  "Anthurium clarinervium": [
    "https://commons.wikimedia.org/wiki/File:Anthurium_clarinervium_1zz.jpg",
    "https://commons.wikimedia.org/wiki/File:Anthurium_clarinervium.jpg",
  ],
  "Thaumatophyllum bipinnatifidum": [
    "https://commons.wikimedia.org/wiki/File:Tree1.JPG",
  ],
  "Peperomia argyreia": [
    "https://commons.wikimedia.org/wiki/File:Peperomia_Argyreia_(P%C3%A9p%C3%A9romia_d%27argent)_-_71.jpg",
    "https://commons.wikimedia.org/wiki/File:Peperomia_argyreia.jpg",
    "https://www.inaturalist.org/photos/61286851",
  ],
  "Pilea cadierei": [
    "https://commons.wikimedia.org/wiki/File:PileaCadierei.jpg",
    "https://commons.wikimedia.org/wiki/File:Pilea_cadierei_2.jpg",
    "https://commons.wikimedia.org/wiki/File:Pilea_cadierei_flower.jpg",
  ],
  "Hoya kerrii": [
    "https://commons.wikimedia.org/wiki/File:Hoya-kerrii_flowers_op.jpg",
    "https://commons.wikimedia.org/wiki/File:Hoya_kerrii_flowers.jpg",
    "https://commons.wikimedia.org/wiki/File:Small_Hoya_kerrii_D1506c.jpg",
  ],
  "Dracaena marginata": [
    "https://commons.wikimedia.org/wiki/File:Dracaena_marginata_IndoorPlant_0605k.jpg",
    "https://commons.wikimedia.org/wiki/File:Close-ups_of_Dracaena_marginata_flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Dracaena_marginata_%27Tricolor%27_02.jpg",
  ],
  "Dracaena angolensis": [
    "https://commons.wikimedia.org/wiki/File:Dracaena_angolensis_69959094.jpg",
    "https://commons.wikimedia.org/wiki/File:Sansevieria_cylindrica_flowers_7.jpg",
  ],
  "Ficus pumila": [
    "https://commons.wikimedia.org/wiki/File:Ficus_pumila_(Leafs).jpg",
    "https://commons.wikimedia.org/wiki/File:Ficus_pumila.jpg",
    "https://commons.wikimedia.org/wiki/File:Ficus_Pumila_-_%E0%B4%AE%E0%B4%A4%E0%B4%BF%E0%B5%BD%E0%B4%AA%E0%B4%B1%E0%B5%8D%E0%B4%B1%E0%B4%BF_01.JPG",
  ],
  "Tradescantia spathacea": [
    "https://commons.wikimedia.org/wiki/File:Rhoeo_Tradescantia_spathacea.jpg",
    "https://commons.wikimedia.org/wiki/File:Tradescantia_spathacea_(_Moses-in-the-cradle_).jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_080607-7172_Tradescantia_spathacea.jpg",
  ],
  "Goeppertia makoyana": [
    "https://commons.wikimedia.org/wiki/File:CalatheaMakoyana.jpg",
  ],
  "Goeppertia insignis": [
    "https://commons.wikimedia.org/wiki/File:Calathea_lancifolia_bb2.jpg",
    "https://commons.wikimedia.org/wiki/File:CalatheaLancifolia.jpg",
    "https://www.inaturalist.org/photos/9192797",
  ],
  "Episcia cupreata": [
    "https://commons.wikimedia.org/wiki/File:Flores_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Episcia_cupreata_(9631125202).jpg",
    "https://commons.wikimedia.org/wiki/File:Episcia_cupreata_08Nov29.jpg",
  ],
  "Nematanthus gregarius": [
    "https://commons.wikimedia.org/wiki/File:Nematanthus_gregarius_-_Kew_Gardens_2.JPG",
    "https://commons.wikimedia.org/wiki/File:Nematanthus_gregarius_-_Kew_Gardens.JPG",
    "https://commons.wikimedia.org/wiki/File:Nematanthus_gregarius1.jpg",
  ],
  "Ludisia discolor": [
    "https://commons.wikimedia.org/wiki/File:Haem3.jpg",
    "https://commons.wikimedia.org/wiki/File:Ludisia_discolor_kz01.jpg",
    "https://commons.wikimedia.org/wiki/File:Ludisia_discolor_bluete1.jpeg",
  ],
  "Gynura aurantiaca": [
    "https://www.inaturalist.org/photos/1469387",
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Gynura_aurantiaca_-_flower_and_leaf.jpg",
    "https://commons.wikimedia.org/wiki/File:Gynura_aurantiaca_1zz.jpg",
  ],
  "Plectranthus verticillatus": [
    "https://commons.wikimedia.org/wiki/File:Plectranthus_verticillatus_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Plectranthus_verticillatus_02.jpg",
    "https://www.inaturalist.org/photos/44640348",
  ],
  "Cyperus alternifolius": [
    "https://commons.wikimedia.org/wiki/File:Cyperus_alternifolius_2.jpg",
    "https://commons.wikimedia.org/wiki/File:Cyperus_alternifolius_01.jpg",
    "https://commons.wikimedia.org/wiki/File:Cyperus_alternifolius.jpg",
  ],
  "Aechmea fasciata": [
    "https://commons.wikimedia.org/wiki/File:Aechmea_fasciata2.jpg",
    "https://commons.wikimedia.org/wiki/File:Echmea_wst%C4%99gowata1.jpg",
    "https://commons.wikimedia.org/wiki/File:Echmea_wst%C4%99gowata_(Aechmea_fasciata)_jasny_kwiat_01.jpg",
  ],
  "Vriesea splendens": [
    "https://commons.wikimedia.org/wiki/File:Bromelia1.jpg",
    "https://commons.wikimedia.org/wiki/File:Flaming_Sword_(Vriesea_spp)_2.jpg",
  ],
  "Pellaea rotundifolia": [
    "https://www.inaturalist.org/photos/51870035",
    "https://www.inaturalist.org/photos/51870038",
    "https://www.inaturalist.org/photos/30466179",
  ],
  "Fatsia japonica": [
    "https://commons.wikimedia.org/wiki/File:Old_Fatsia_japonica_with_blosems.jpg",
    "https://commons.wikimedia.org/wiki/File:Fatsia_japonica0.jpg",
    "https://www.inaturalist.org/photos/2392710",
  ],
  "Radermachera sinica": [
    "https://commons.wikimedia.org/wiki/File:Radermachera_sinica.jpg",
    "https://commons.wikimedia.org/wiki/File:Radermachera_sinica_-_%22China_Doll_tree%22_(3_photos)_(4400613119).jpg",
    "https://commons.wikimedia.org/wiki/File:Radermachera_sinica_kz1.JPG",
  ],
  "Clusia rosea": [
    "https://commons.wikimedia.org/wiki/File:Starr_010424-0008_Clusia_rosea.jpg",
    "https://commons.wikimedia.org/wiki/File:Abelha_e_a_Flor.JPG",
    "https://www.inaturalist.org/photos/107543738",
  ],
  "Strelitzia nicolai": [
    "https://commons.wikimedia.org/wiki/File:Strelitzia_nicolai.jpg",
    "https://commons.wikimedia.org/wiki/File:Strelitzia_nicolai_3.jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_060615-8162_Strelitzia_nicolai.jpg",
  ],
  "Mimosa pudica": [
    "https://commons.wikimedia.org/wiki/File:Mimosa_pudica_in_September_month.jpg",
    "https://www.inaturalist.org/photos/58693887",
    "https://www.inaturalist.org/photos/169988800",
  ],
  "Oxalis triangularis": [
    "https://commons.wikimedia.org/wiki/File:Oxalis_triangularis6.jpg",
    "https://commons.wikimedia.org/wiki/File:Dreieckiger_Gl%C3%BCcksklee_(Oxalis_triangularis)_(19067830888).jpg",
    "https://commons.wikimedia.org/wiki/File:Dreieckiger_Gl%C3%BCcksklee_(Oxalis_triangularis)_(9293780889).jpg",
  ],
  "Saxifraga stolonifera": [
    "https://commons.wikimedia.org/wiki/File:Saxifraga_stolonifera_Harvest_Moon_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Saxifraga_stolonifera_(flower_s5).jpg",
  ],
  "Cattleya": [
    "https://commons.wikimedia.org/wiki/File:Cattleya_labiata_Orchi_1013.jpg",
    "https://commons.wikimedia.org/wiki/File:Cattleya_gaskelliana.jpg",
    "https://commons.wikimedia.org/wiki/File:Orqu%C3%ADdea_alaranjada_com_etiqueta_de_h%C3%ADbrido_de_Cattleya_na_Exposi%C3%A7%C3%A3o_da_Flor,_Funchal,_Madeira_-_2023-05-04_-_DSC03441.jpg",
  ],
  "Miltoniopsis": [
    "https://www.inaturalist.org/photos/10829066",
    "https://commons.wikimedia.org/wiki/File:Miltoniopsis_phalaenopsis_%27Golden_Gate%27.jpg",
    "https://commons.wikimedia.org/wiki/File:Miltoniopsis_Low.jpg",
  ],
  "Crassula perforata": [
    "https://www.inaturalist.org/photos/15973072",
    "https://www.inaturalist.org/photos/15819431",
    "https://www.inaturalist.org/photos/67068946",
  ],
  "Sedum rubrotinctum": [
    "https://commons.wikimedia.org/wiki/File:Sedum_rubrotinctum.jpg",
    "https://commons.wikimedia.org/wiki/File:Sedum_rubrotinctum_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Sedum_rubrotinctum_2.jpg",
  ],
  "Sedum acre": [
    "https://commons.wikimedia.org/wiki/File:Sedum_acre_flowers_-_Niitv%C3%A4lja.jpg",
    "https://www.inaturalist.org/photos/102765258",
    "https://commons.wikimedia.org/wiki/File:Sedum_acre_single_-_Niitv%C3%A4lja.jpg",
  ],
  "Kalanchoe thyrsiflora": [
    "https://commons.wikimedia.org/wiki/File:Starr_011104-0034_Kalanchoe_thyrsiflora.jpg",
    "https://commons.wikimedia.org/wiki/File:Kalanchoe_thrysiflora.jpg",
  ],
  "Faucaria tigrina": [
    "https://commons.wikimedia.org/wiki/File:Faucaria_tigrina_Bl%C3%BCte_006.png",
    "https://commons.wikimedia.org/wiki/File:Faucaria_tigrina_IB_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Faucaria_tigrina.jpg",
  ],
  "Fenestraria rhopalophylla": [
    "https://commons.wikimedia.org/wiki/File:Fenestraria_aurantica_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Fenestraria_rhopalophylla.jpg",
    "https://commons.wikimedia.org/wiki/File:SDC11413_-_Fenestraria_rhopalophylla.JPG",
  ],
  "Pachyphytum oviferum": [
    "https://commons.wikimedia.org/wiki/File:Pachyphytum_oviferum_pm.JPG",
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Pachyphytum_oviferum_-_Habitus.jpg",
    "https://commons.wikimedia.org/wiki/File:Pachyphytum_oviferum_Parc_floral.JPG",
  ],
  "Agave victoriae-reginae": [
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Agave_victoriae-reginae_-_Habitus.jpg",
    "https://commons.wikimedia.org/wiki/File:Agave_victoriae-reginae_lv_2.jpg",
    "https://www.inaturalist.org/photos/355300446",
  ],
  "Opuntia microdasys": [
    "https://commons.wikimedia.org/wiki/File:Opuntia_microdasys_3.jpg",
    "https://www.inaturalist.org/photos/11888385",
    "https://commons.wikimedia.org/wiki/File:Berne_botanic_garden_Opuntia_microdasys.jpg",
  ],
  "Ferocactus wislizeni": [
    "https://commons.wikimedia.org/wiki/File:Ferocactus_wislizeni_(Fishhook_Barrel_Cactus)_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Ferocactus_wislizeni_flower.jpg",
    "https://www.inaturalist.org/photos/476710017",
  ],
  "Epiphyllum oxypetalum": [
    "https://www.inaturalist.org/photos/40327377",
    "https://commons.wikimedia.org/wiki/File:Epiphyllum_oxypetalum_flower.JPG",
    "https://commons.wikimedia.org/wiki/File:Epiphyllum_oxypetalum_03.jpg",
  ],
  "Disocactus anguliger": [
    "https://commons.wikimedia.org/wiki/File:Epiphyllum_anguliger1Emma_Lindahl.jpg",
    "https://www.inaturalist.org/photos/100429500",
    "https://www.inaturalist.org/photos/1726300",
  ],
  "Aporocactus flagelliformis": [
    "https://commons.wikimedia.org/wiki/File:Disocactus_flagelliformis1MABJ.jpg",
    "https://commons.wikimedia.org/wiki/File:Disocactus_flagelliformis2.jpg",
    "https://commons.wikimedia.org/wiki/File:Aporocactus_flagelliformis1.jpg",
  ],
  "Euphorbia obesa": [
    "https://commons.wikimedia.org/wiki/File:Euphorbia_obesa_obesa3_ies.jpg",
    "https://commons.wikimedia.org/wiki/File:Euphorbia_obesa_2.jpg",
    "https://commons.wikimedia.org/wiki/File:Euphorbia_obesa_25.JPG",
  ],
  "Acanthus mollis": [
    "https://commons.wikimedia.org/wiki/File:Acanthus_mollis5.jpg",
    "https://commons.wikimedia.org/wiki/File:Acanthaceae_-_Acanthus_mollis_(2).JPG",
    "https://commons.wikimedia.org/wiki/File:Acanthus_mollis_jardin_des_plantes.jpg",
  ],
  "Gentiana acaulis": [
    "https://commons.wikimedia.org/wiki/File:Gentiana_acaulis_Goryczka_2016-05-02_03.jpg",
    "https://commons.wikimedia.org/wiki/File:KochscherEnzian.jpg",
    "https://www.inaturalist.org/photos/8524061",
  ],
  "Leontopodium nivale": [
    "https://commons.wikimedia.org/wiki/File:Alpen_Edelwei%C3%9F,_Leontopodium_alpinum_2.JPG",
    "https://commons.wikimedia.org/wiki/File:Leontopodium_alpinum_070707.jpg",
    "https://commons.wikimedia.org/wiki/File:Leontopodium_nivale_subsp_alpinum_RF.jpg",
  ],
  "Eucomis comosa": [
    "https://www.inaturalist.org/photos/399553323",
    "https://www.inaturalist.org/photos/399552838",
    "https://commons.wikimedia.org/wiki/File:Eucomis_comosa.jpg",
  ],
  "Zephyranthes candida": [
    "https://www.inaturalist.org/photos/150236281",
    "https://commons.wikimedia.org/wiki/File:Carapitaia_(nome_prov._de_origem_tupi),_Zephyranthes_candida_02.jpg",
    "https://www.inaturalist.org/photos/54363687",
  ],
  "Crinum powellii": [
    "https://www.inaturalist.org/photos/722749",
    "https://www.inaturalist.org/photos/4043754",
    "https://www.inaturalist.org/photos/4043769",
  ],
  "Tulbaghia violacea": [
    "https://commons.wikimedia.org/wiki/File:Photographie_de_tulbaghia_violacea.jpg",
    "https://www.inaturalist.org/photos/274140496",
    "https://commons.wikimedia.org/wiki/File:Tulbaghia_violacea2.jpg",
  ],
  "Arum italicum": [
    "https://commons.wikimedia.org/wiki/File:Arum_italicum_subsp._italicum_sl1.jpg",
    "https://commons.wikimedia.org/wiki/File:Flor_de_Arum_italicum.jpg",
    "https://www.inaturalist.org/photos/267631980",
  ],
  "Physalis alkekengi": [
    "https://commons.wikimedia.org/wiki/File:Physalis_alkekengi_var._franchetii01.JPG",
    "https://commons.wikimedia.org/wiki/File:Physalis_alkekengi_franchetii1SHSU.jpg",
    "https://www.inaturalist.org/photos/31467487",
  ],
  "Aconitum napellus": [
    "https://www.inaturalist.org/photos/48686192",
    "https://commons.wikimedia.org/wiki/File:Aconitum_napellus_230705.jpg",
    "https://www.inaturalist.org/photos/416861673",
  ],
  "Papaver orientale": [
    "https://commons.wikimedia.org/wiki/File:Papaver_orientale_(2025).jpg",
    "https://commons.wikimedia.org/wiki/File:Papaver_orientale_kz04.jpg",
    "https://commons.wikimedia.org/wiki/File:Papaver_orientale_HRM.JPG",
  ],
  "Asphodelus ramosus": [
    "https://commons.wikimedia.org/wiki/File:Asphodelus_ramosus_002.JPG",
    "https://commons.wikimedia.org/wiki/File:Asphodelus_ramosus6.jpg",
    "https://commons.wikimedia.org/wiki/File:Asphodelus_aestivus_(flower_spike).jpg",
  ],
  "Iris pseudacorus": [
    "https://commons.wikimedia.org/wiki/File:Iris_pseudacorus_from_sweden.jpg",
    "https://commons.wikimedia.org/wiki/File:Iris_pseudacorus_iris_des_marais.jpg",
    "https://www.inaturalist.org/photos/72476213",
  ],
  "Caltha palustris": [
    "https://commons.wikimedia.org/wiki/File:2007-03-27Caltha_palustris01.jpg",
    "https://commons.wikimedia.org/wiki/File:Caltha_palustris_plant.JPG",
    "https://www.inaturalist.org/photos/5897227",
  ],
  "Ophiopogon planiscapus": [
    "https://www.inaturalist.org/photos/1476296",
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Ophiopogon_planiscapus_inflorescence.jpg",
    "https://commons.wikimedia.org/wiki/File:Ophiopogon_planiscapus_2.JPG",
  ],
  "Miscanthus sinensis": [
    "https://www.inaturalist.org/photos/113871134",
    "https://commons.wikimedia.org/wiki/File:Miscanthus_sinensis0.jpg",
    "https://commons.wikimedia.org/wiki/File:Japanese_pampas_grass_%E3%82%B9%E3%82%B9%E3%82%AD%E3%81%AE%E7%A9%82%E6%B3%A2PB080105.jpg",
  ],
  "Nassella tenuissima": [
    "https://commons.wikimedia.org/wiki/File:Nassella_tenuissima.jpg",
    "https://commons.wikimedia.org/wiki/File:Nassella_tenuissima2.JPG",
    "https://www.inaturalist.org/photos/393413183",
  ],
  "Lagurus ovatus": [
    "https://commons.wikimedia.org/wiki/File:Lagurus_ovatus_dry.jpg",
    "https://commons.wikimedia.org/wiki/File:Lagurus_ovatus.jpg",
    "https://www.inaturalist.org/photos/109390616",
  ],
  "Phacelia tanacetifolia": [
    "https://commons.wikimedia.org/wiki/File:Phacelia_tanacetifolia_in_bloom,_Souris,_PEI,_July_2025.jpg",
    "https://www.inaturalist.org/photos/28147",
    "https://www.inaturalist.org/photos/170053636",
  ],
  "Echium vulgare": [
    "https://commons.wikimedia.org/wiki/File:Echium_vulgare_L.jpg",
    "https://commons.wikimedia.org/wiki/File:Echium_vulgare_helgoland01.jpg",
    "https://www.inaturalist.org/photos/177374063",
  ],
  "Amaranthus caudatus": [
    "https://commons.wikimedia.org/wiki/File:3836_-_Amaranthus_caudatus_(Zieramaranth).JPG",
    "https://commons.wikimedia.org/wiki/File:2006-10-18Amaranthus01.jpg",
    "https://commons.wikimedia.org/wiki/File:Amaranthus_caudatus1.jpg",
  ],
  "Clitoria ternatea": [
    "https://commons.wikimedia.org/wiki/File:Clitoria_ternatea.jpg",
    "https://commons.wikimedia.org/wiki/File:Asian_pigeonwings_in_Bhopal_04.jpg",
    "https://www.inaturalist.org/photos/64922058",
  ],
  "Ipomoea alba": [
    "https://commons.wikimedia.org/wiki/File:Moon_Plant.JPG",
    "https://commons.wikimedia.org/wiki/File:Ipomoea_alba270483816.jpg",
    "https://commons.wikimedia.org/wiki/File:Amole,_Ipomoea_alba_I.jpg",
  ],
  "Allamanda cathartica": [
    "https://commons.wikimedia.org/wiki/File:Flowers_of_Allamanda_cathartica_in_West_Bengal,_India.jpg",
    "https://commons.wikimedia.org/wiki/File:Allamanda_6590.JPG",
  ],
  "Viburnum tinus": [
    "https://commons.wikimedia.org/wiki/File:Viburnum_February_2008-1.jpg",
    "https://commons.wikimedia.org/wiki/File:Laurustinus_(Viburnum_tinus)_fruits_(15726383257).jpg",
    "https://www.inaturalist.org/photos/11569122",
  ],
  "Hydrangea paniculata": [
    "https://commons.wikimedia.org/wiki/File:Hydrangea_paniculata_IMG_6629.JPG",
    "https://commons.wikimedia.org/wiki/File:Hydrangea_paniculata_f_grandiflora1.jpg",
    "https://commons.wikimedia.org/wiki/File:Innis_Woods_-_Hydrangea_paniculata_in_sunset_1.jpg",
  ],
  "Magnolia soulangeana": [
    "https://commons.wikimedia.org/wiki/File:Magnolia_x_soulangeana_(Jean_Tosti).jpg",
    "https://commons.wikimedia.org/wiki/File:Magnolia_x_soulangeana_%27Rustica_Rubra%27_flower_by_Line1.jpg",
    "https://commons.wikimedia.org/wiki/File:Magnolia_%C3%97_soulangeana_kz03.jpg",
  ],
  "Cornus florida": [
    "https://commons.wikimedia.org/wiki/File:Blooming_Dogwood.jpg",
    "https://commons.wikimedia.org/wiki/File:Cornus_florida_Arkansas.jpg",
    "https://commons.wikimedia.org/wiki/File:Cornus_florida_flowers_03_by_Line1.jpg",
  ],
  "Prunus cerasifera": [
    "https://commons.wikimedia.org/wiki/File:20140312Prunus_cerasifera_Saarbruecken4.jpg",
    "https://commons.wikimedia.org/wiki/File:Wildpflaume_Althof-2.jpg",
    "https://commons.wikimedia.org/wiki/File:Prunus_cerasifera,_var_atropurpurea.jpg",
  ],
  "Ceanothus thyrsiflorus": [
    "https://commons.wikimedia.org/wiki/File:Madeira,_Palheiro_Gardens_-_Ceanothus_thyrsiflorus_IMG_2317.JPG",
    "https://commons.wikimedia.org/wiki/File:Ceanothus_thyrsiflorus.jpg",
    "https://www.inaturalist.org/photos/63202193",
  ],
  "Polygala myrtifolia": [
    "https://commons.wikimedia.org/wiki/File:Polygala_myrtifolia.jpg",
    "https://commons.wikimedia.org/wiki/File:Polygala_myrtifolia02.jpg",
  ],
  "Phlomis fruticosa": [
    "https://commons.wikimedia.org/wiki/File:Phlomis_fruticosa_1.jpg",
    "https://commons.wikimedia.org/wiki/File:0_Phlomis_fruticosa_-_Samo%C3%ABns_(2).JPG",
    "https://commons.wikimedia.org/wiki/File:Phlomis_fruticosa_pm03.jpg",
  ],
  "Cestrum nocturnum": [
    "https://commons.wikimedia.org/wiki/File:Cestrum_nocturnum.jpg",
    "https://commons.wikimedia.org/wiki/File:Cestrum_nocturnum_in_Motobu,_Okinawa.jpg",
    "https://commons.wikimedia.org/wiki/File:Cestrum_nocturnum_(2464189820).jpg",
  ],
  "Callicarpa bodinieri": [
    "https://commons.wikimedia.org/wiki/File:Callicarpa_bodinieri_%27Profusion%27_JPG1a.jpg",
    "https://commons.wikimedia.org/wiki/File:Callicarpa_bodinieri_giraldii0.jpg",
  ],
  "Hypericum calycinum": [
    "https://commons.wikimedia.org/wiki/File:Millepertuis_%C3%A0_calice_persistant_(hypericum_calycinum).jpg",
    "https://commons.wikimedia.org/wiki/File:Hypericum_Calycinum_photos.jpg",
    "https://commons.wikimedia.org/wiki/File:Hypericum_calycinum.jpg",
  ],
  "Fraxinus ornus": [
    "https://commons.wikimedia.org/wiki/File:Fraxinus_ornus_JPG2.jpg",
    "https://commons.wikimedia.org/wiki/File:Fraxinus_ornus_003.jpg",
    "https://commons.wikimedia.org/wiki/File:Fraxinus_ornus_20091012.jpg",
  ],
  "Celtis australis": [
    "https://commons.wikimedia.org/wiki/File:Bagolaro.JPG",
    "https://commons.wikimedia.org/wiki/File:Flower_of_Celtis_australis_NP.JPG",
    "https://commons.wikimedia.org/wiki/File:Celtis_australis_3.jpg",
  ],
  "Alnus glutinosa": [
    "https://commons.wikimedia.org/wiki/File:20120904Alnus_glutinosa01.jpg",
    "https://commons.wikimedia.org/wiki/File:Alnus_glutinosa_007.jpg",
  ],
  "Populus tremula": [
    "https://commons.wikimedia.org/wiki/File:Populus_tremula_004.jpg",
    "https://commons.wikimedia.org/wiki/File:PopulusTremula001.JPG",
    "https://commons.wikimedia.org/wiki/File:Aspen_leaves-750px.jpg",
  ],
  "Pinus sylvestris": [
    "https://commons.wikimedia.org/wiki/File:Skuleskogen_pine.jpg",
    "https://commons.wikimedia.org/wiki/File:Pinus_sylvestris_Nethybridge.jpg",
    "https://commons.wikimedia.org/wiki/File:Harilik_m%C3%A4nd_(pinus_sylvestris).JPG",
  ],
  "Cryptomeria japonica": [
    "https://commons.wikimedia.org/wiki/File:Cryptomeria_japonica_-_Marburg_001.jpg",
    "https://commons.wikimedia.org/wiki/File:Fukaura_town_kitakanegasawa_seki_no_kame-sugi.jpg",
    "https://commons.wikimedia.org/wiki/File:2010_Cryptomeria_japonica,_Hakone,_Japan_1.jpg",
  ],
  "Ceiba speciosa": [
    "https://commons.wikimedia.org/wiki/File:Rosa_tree%3F.jpg",
    "https://commons.wikimedia.org/wiki/File:Ceiba_speciosa_Palo_Borracho_01.JPG",
    "https://commons.wikimedia.org/wiki/File:Ceiba_speciosa_Orto_botanico_Palermo.JPG",
  ],
  "Brachychiton populneus": [
    "https://commons.wikimedia.org/wiki/File:Brachychiton_populneus_tree.jpg",
    "https://commons.wikimedia.org/wiki/File:Brachychiton_populneus_Glen_Davis_NSW_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Brachychiton_populneus_20100425.jpg",
  ],
  "Morus nigra": [
    "https://commons.wikimedia.org/wiki/File:20160718Morus_nigra2.jpg",
    "https://commons.wikimedia.org/wiki/File:20160718Morus_nigra1.jpg",
  ],
  "Prunus spinosa": [
    "https://commons.wikimedia.org/wiki/File:Closeup_of_blackthorn_aka_sloe_aka_prunus_spinosa_sweden_20050924.jpg",
    "https://commons.wikimedia.org/wiki/File:Schlehdorn_(Prunus_spinosa)_Nationalpark_Donau-Auen_Orth_an_der_Donau_2012_c.jpg",
    "https://commons.wikimedia.org/wiki/File:Prunus_spinosa_Trefdraeth_A.jpg",
  ],
  "Annona cherimola": [
    "https://www.inaturalist.org/photos/9826086",
    "https://commons.wikimedia.org/wiki/File:Chirimoya_fruit.jpg",
    "https://commons.wikimedia.org/wiki/File:Cherimoya_tree_hg.jpg",
  ],
  "Macadamia integrifolia": [
    "https://commons.wikimedia.org/wiki/File:Starr_070112-3410_Macadamia_integrifolia.jpg",
    "https://commons.wikimedia.org/wiki/File:Macadamia_integrifolia.jpg",
    "https://commons.wikimedia.org/wiki/File:Macadamia_integrifolia_inflorescences_74_Sunbury_St_Geebung_L1060475.jpg",
  ],
  "Citrus medica": [
    "https://commons.wikimedia.org/wiki/File:Chinesische_Zedrat_Zitrone.jpg",
    "https://commons.wikimedia.org/wiki/File:Citrus_medica_001.JPG",
    "https://commons.wikimedia.org/wiki/File:Citrus_medica_003.jpg",
  ],
  "Vaccinium macrocarpon": [
    "https://www.inaturalist.org/photos/266923154",
    "https://commons.wikimedia.org/wiki/File:Cranberry_bog.jpg",
    "https://www.inaturalist.org/photos/503019747",
  ],
  "Luffa aegyptiaca": [
    "https://commons.wikimedia.org/wiki/File:Luffa_aegyptiaca_compose.jpg",
    "https://commons.wikimedia.org/wiki/File:Luffa_aegyptiaca_3.JPG",
  ],
  "Momordica charantia": [
    "https://www.inaturalist.org/photos/641814662",
    "https://commons.wikimedia.org/wiki/File:Momordica_charantia_dsc07812.jpg",
    "https://commons.wikimedia.org/wiki/File:Momordica_charantia_charantia_-_amantedarmanin_-_133139850.jpeg",
  ],
  "Brassica oleracea var. gongylodes": [
    "https://commons.wikimedia.org/wiki/File:Koolrabi_(Brassica_oleracea_convar._acephala_alef._var._gongylodes).jpg",
    "https://commons.wikimedia.org/wiki/File:Chou_rave_2.jpg",
    "https://commons.wikimedia.org/wiki/File:Brassica_oleracea_var._gongylodes,_Fry%C5%A1t%C3%A1k.jpg",
  ],
  "Brassica oleracea var. viridis": [
    "https://commons.wikimedia.org/wiki/File:Portuguese_kale_(Brassica_oleracea_var._viridis)_leaves_and_buds,_Ponte_de_Sor,_Portugal_(approx._GPS_location)_julesvernex2.jpg",
    "https://commons.wikimedia.org/wiki/File:Huertas_de_Olarizu_-_Berza_01.jpg",
  ],
  "Brassica rapa subsp. chinensis": [
    "https://commons.wikimedia.org/wiki/File:Baby_Pak_Choi_(02).JPG",
    "https://commons.wikimedia.org/wiki/File:Starr_080607-7271_Brassica_campestris_var._chinensis.jpg",
  ],
  "Cichorium intybus": [
    "https://commons.wikimedia.org/wiki/File:Cichorium_intybus_-_amantedarmanin_-_129658822.jpeg",
    "https://commons.wikimedia.org/wiki/File:Cichorium_Intybus.jpg",
    "https://commons.wikimedia.org/wiki/File:Cichorium_intybus_MG_8535.JPG",
  ],
  "Pastinaca sativa": [
    "https://www.inaturalist.org/photos/8422791",
    "https://www.inaturalist.org/photos/207575680",
  ],
  "Hordeum vulgare": [
    "https://commons.wikimedia.org/wiki/File:Barley_(Hordeum_vulgare)_-_United_States_National_Arboretum_-_24_May_2009.jpg",
    "https://www.inaturalist.org/photos/108008744",
    "https://www.inaturalist.org/photos/108008745",
  ],
  "Oryza sativa": [
    "https://commons.wikimedia.org/wiki/File:Asian_rice_(Oryza_sativa)_%E0%B4%A8%E0%B5%86%E0%B4%B2%E0%B5%8D%E0%B4%B2%E0%B5%8D._(32398084044).jpg",
    "https://www.inaturalist.org/photos/50583159",
    "https://commons.wikimedia.org/wiki/File:20210623_Hortus_botanicus_Leiden_-_Oryza_sativa.jpg",
  ],
  "Fagopyrum esculentum": [
    "https://www.inaturalist.org/photos/415555504",
    "https://www.inaturalist.org/photos/219631921",
    "https://www.inaturalist.org/photos/415555505",
  ],
  "Sideritis": [
    "https://www.inaturalist.org/photos/32224674",
    "https://www.inaturalist.org/photos/132444630",
  ],
  "Origanum onites": [
    "https://www.inaturalist.org/photos/85340003",
    "https://commons.wikimedia.org/wiki/File:Origanum_onites_%C3%A0_Monemvasia_02.jpg",
  ],
  "Salvia sclarea": [
    "https://commons.wikimedia.org/wiki/File:Salvia_sclarea_001.JPG",
    "https://commons.wikimedia.org/wiki/File:Salvia_sclarea_002.JPG",
    "https://commons.wikimedia.org/wiki/File:Salvia_sclarea_feuille.jpg",
  ],
  "Nepeta cataria": [
    "https://www.inaturalist.org/photos/9320795",
    "https://www.inaturalist.org/photos/9320861",
  ],
  "Silybum marianum": [
    "https://www.inaturalist.org/photos/2872072",
    "https://www.inaturalist.org/photos/33212985",
    "https://www.inaturalist.org/photos/90636557",
  ],
  "Symphytum officinale": [
    "https://commons.wikimedia.org/wiki/File:Symphytum_officinale_RF.jpg",
    "https://www.inaturalist.org/photos/326914138",
    "https://www.inaturalist.org/photos/280438226",
  ],
  "Equisetum hyemale": [
    "https://commons.wikimedia.org/wiki/File:Equisetum_hyemale_2011_Tokyo.jpg",
    "https://commons.wikimedia.org/wiki/File:Equisetum_hyemale_03.jpg",
  ],
  "Peperomia caperata": [
    "https://commons.wikimedia.org/wiki/File:Peperomia_caperata_1-OB9.jpg",
    "https://commons.wikimedia.org/wiki/File:Peperomia_caperata1.jpg",
    "https://commons.wikimedia.org/wiki/File:Peperomia_caperata_%27Rosso%27_1.jpg",
  ],
  "Philodendron erubescens": [
    "https://commons.wikimedia.org/wiki/File:Philodendron_erubescens_(angiospermes).jpg",
    "https://commons.wikimedia.org/wiki/File:Fleur_de_Philodendron_erubescens_(face).jpg",
    "https://commons.wikimedia.org/wiki/File:Philodendron_erubescens_(feuille).jpg",
  ],
  "Philodendron melanochrysum": [
    "https://commons.wikimedia.org/wiki/File:Philodendron_melanochrysum_kz02.jpg",
    "https://commons.wikimedia.org/wiki/File:PhilodendronMelanochrysum.jpg",
    "https://www.inaturalist.org/photos/62426405",
  ],
  "Dracaena reflexa": [
    "https://www.inaturalist.org/photos/48226023",
    "https://commons.wikimedia.org/wiki/File:Dracaena_reflexa2194886667.jpg",
    "https://commons.wikimedia.org/wiki/File:Dracaena_reflexa.JPG",
  ],
  "Ledebouria socialis": [
    "https://commons.wikimedia.org/wiki/File:Ledebouria_socialis.jpg",
    "https://www.inaturalist.org/photos/436917600",
    "https://commons.wikimedia.org/wiki/File:Ledebouria_socialis_3.jpg",
  ],
  "Columnea gloriosa": [
    "https://commons.wikimedia.org/wiki/File:Columnea_gloriosa_flowers_and_leaves.jpg",
    "https://commons.wikimedia.org/wiki/File:Columnea_gloriosa_(49470911201).jpg",
    "https://commons.wikimedia.org/wiki/File:2016-01-23-10.58.56_ZS_PMax_Columnea_gloriosa-1_(24541278846).jpg",
  ],
  "Hemigraphis alternata": [
    "https://commons.wikimedia.org/wiki/File:Hemigraphis_alternata_(leaves).jpg",
    "https://commons.wikimedia.org/wiki/File:Strobilanthes_alternata_3590.jpg",
    "https://commons.wikimedia.org/wiki/File:Hemigraphis_alternata_2017-05-31_2530.jpg",
  ],
  "Iresine herbstii": [
    "https://commons.wikimedia.org/wiki/File:Iresine.herbstii2.jpg",
    "https://commons.wikimedia.org/wiki/File:IresineHerbstii.jpg",
    "https://commons.wikimedia.org/wiki/File:Iresine_herbstii_07.jpg",
  ],
  "Pteris cretica": [
    "https://commons.wikimedia.org/wiki/File:Starr_030419-0010_Pteris_cretica.jpg",
    "https://www.inaturalist.org/photos/252224320",
    "https://commons.wikimedia.org/wiki/File:20040413_Pteris_cretica.JPG",
  ],
  "Cyrtomium falcatum": [
    "https://commons.wikimedia.org/wiki/File:Cyrtomium_falcatum_3.jpg",
    "https://commons.wikimedia.org/wiki/File:Cyrtomium_falcatum2.jpg",
    "https://commons.wikimedia.org/wiki/File:Cyrtomium_falcatum_4.jpg",
  ],
  "Neoregelia carolinae": [
    "https://commons.wikimedia.org/wiki/File:Neoregelia_carolinae_BotGardBln310505a.jpg",
    "https://www.inaturalist.org/photos/170381545",
    "https://www.inaturalist.org/photos/448256059",
  ],
  "Cryptanthus bivittatus": [
    "https://commons.wikimedia.org/wiki/File:CryptanthusBivittatus.jpg",
    "https://www.inaturalist.org/photos/99865658",
    "https://www.inaturalist.org/photos/99865657",
  ],
  "Billbergia nutans": [
    "https://commons.wikimedia.org/wiki/File:Billbergia_Nutans_Bromeliad.jpg",
    "https://commons.wikimedia.org/wiki/File:Billbergia_nutans1SHSU.jpg",
    "https://www.inaturalist.org/photos/49181133",
  ],
  "Caryota mitis": [
    "https://commons.wikimedia.org/wiki/File:Caryota_mitis_leaves.jpg",
    "https://commons.wikimedia.org/wiki/File:Caryota_mitis.JPG",
    "https://commons.wikimedia.org/wiki/File:Caryota_mitis_feuilles.jpg",
  ],
  "Phoenix roebelenii": [
    "https://commons.wikimedia.org/wiki/File:Starr_070124-3839_Phoenix_roebelenii.jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_031108-0139_Phoenix_roebelenii.jpg",
    "https://www.inaturalist.org/photos/144617654",
  ],
  "Schefflera actinophylla": [
    "https://commons.wikimedia.org/wiki/File:Schefflera_Actinaphylla.jpg",
    "https://commons.wikimedia.org/wiki/File:Starr_040410-0002_Schefflera_actinophylla.jpg",
    "https://commons.wikimedia.org/wiki/File:Octopus_Tree_(Schefflera_actinophylla)_at_Hyderabad,_AP_W_283.jpg",
  ],
  "Tradescantia fluminensis": [
    "https://commons.wikimedia.org/wiki/File:Tradescantia_fluminensis_(Flowers).jpg",
    "https://commons.wikimedia.org/wiki/File:Tradescantia_fluminensis1.jpg",
    "https://www.inaturalist.org/photos/359669695",
  ],
  "Cuphea ignea": [
    "https://commons.wikimedia.org/wiki/File:Cuphea_ignea-IMG_9714.JPG",
    "https://commons.wikimedia.org/wiki/File:Cuphea_ignea1.jpg",
    "https://www.inaturalist.org/photos/3164883",
  ],
  "Homalomena rubescens": [
    "https://www.inaturalist.org/photos/173612281",
    "https://commons.wikimedia.org/wiki/File:Homalomena_rubescens_1zz.jpg",
  ],
  "Anthurium crystallinum": [
    "https://commons.wikimedia.org/wiki/File:Anthurium_crystallinum_serres_du_Jardin_du_Luxembourg.JPG",
    "https://commons.wikimedia.org/wiki/File:Alismatales_-_Anthurium_crystallinum_2.jpg",
    "https://commons.wikimedia.org/wiki/File:Anthurium_crystallinum.JPG",
  ],
  "Begonia maculata": [
    "https://commons.wikimedia.org/wiki/File:Begonia_maculata3073316230.jpg",
    "https://commons.wikimedia.org/wiki/File:Begonia_maculata_-_JBM.jpg",
  ],
  "Zygopetalum": [
    "https://commons.wikimedia.org/wiki/File:Zygopetalum_%27Dunkle_Bl%C3%BCte%27.jpg",
    "https://commons.wikimedia.org/wiki/File:Zygopetalum3.jpg",
    "https://commons.wikimedia.org/wiki/File:Zygopetalum_mackayi.jpg",
  ],
  "Bletilla striata": [
    "https://commons.wikimedia.org/wiki/File:Bletilla_striata_2007-05-13_375.jpg",
    "https://www.inaturalist.org/photos/80794213",
    "https://www.inaturalist.org/photos/508236649",
  ],
  "Dischidia nummularia": [
    "https://www.inaturalist.org/photos/141857242",
    "https://commons.wikimedia.org/wiki/File:Dischidia_nummularia_(Habius).jpg",
    "https://www.inaturalist.org/photos/141857206",
  ],
  "Echinopsis oxygona": [
    "https://commons.wikimedia.org/wiki/File:Echinopsis_oxygona_(7).jpg",
    "https://commons.wikimedia.org/wiki/File:Echinopsis_oxygona_(5).jpg",
    "https://commons.wikimedia.org/wiki/File:Caryophyllales_-_Echinopsis_oxygona_-_2.jpg",
  ],
  "Cleistocactus strausii": [
    "https://commons.wikimedia.org/wiki/File:Cleistocactus_strausii_Woolly_Torch,_Huntington_Desert_Garden.jpg",
    "https://commons.wikimedia.org/wiki/File:Cleistocactus_strausii_(1).jpg",
    "https://commons.wikimedia.org/wiki/File:Cleistocactus_strausii_2.JPG",
  ],
  "Parodia leninghausii": [
    "https://www.inaturalist.org/photos/59117833",
    "https://commons.wikimedia.org/wiki/File:Parodia_leninghausii_and_Gasteria_batesiana,_Huntington.jpg",
    "https://commons.wikimedia.org/wiki/File:Parodia_leninghausii.jpg",
  ],
  "Rebutia minuscula": [
    "https://commons.wikimedia.org/wiki/File:Rebutia_pink_flower_D1805.jpg",
    "https://commons.wikimedia.org/wiki/File:Rebutia_minuscula4.jpg",
    "https://commons.wikimedia.org/wiki/File:Rebutia_minuscula1.jpg",
  ],
  "Pachypodium lamerei": [
    "https://commons.wikimedia.org/wiki/File:Pachypodium_lamerei_(Madagascar_palm),_flowering_plant_(SaatPilot).jpg",
    "https://commons.wikimedia.org/wiki/File:Pachypodium_lamerei_-_Cactualdea_San_Nicol%C3%A1s.JPG",
    "https://commons.wikimedia.org/wiki/File:Pachypodium_lamerei_(2).jpg",
  ],
  "Agave attenuata": [
    "https://commons.wikimedia.org/wiki/File:Agave_attenuata_001.JPG",
    "https://commons.wikimedia.org/wiki/File:Agave_attenuata_(Barlovento)_01.jpg",
    "https://www.inaturalist.org/photos/23685526",
  ],
  "Aloe arborescens": [
    "https://commons.wikimedia.org/wiki/File:Aloe_arborescens_Compton.JPG",
    "https://commons.wikimedia.org/wiki/File:Aloe_Arborescens_-_Kirstenbosch.jpg",
    "https://commons.wikimedia.org/wiki/File:Aloe_arborescens_2_(4389478114).jpg",
  ],
  "Aristaloe aristata": [
    "https://www.inaturalist.org/photos/379319749",
    "https://commons.wikimedia.org/wiki/File:AloeAristata.jpg",
    "https://www.inaturalist.org/photos/379319446",
  ],
  "Euphorbia lactea": [
    "https://commons.wikimedia.org/wiki/File:E_lactea_ies.jpg",
    "https://www.inaturalist.org/photos/91265605",
  ],
  "Orostachys japonica": [
    "https://commons.wikimedia.org/wiki/File:Orostachys_japonicus1.jpg",
    "https://commons.wikimedia.org/wiki/File:Orostachys_japonica_s14.jpg",
    "https://www.inaturalist.org/photos/2735718",
  ],
  "Crassula pyramidalis": [
    "https://www.inaturalist.org/photos/15622889",
    "https://commons.wikimedia.org/wiki/File:Crassula_pyramidalis_(Crassulaceae)_(37903238005).jpg",
  ],
  "Kalanchoe luciae": [
    "https://commons.wikimedia.org/wiki/File:San_Bartolom%C3%A9_-_LZ-20_-_Casa_Museo_del_Campesino_03_ies.jpg",
    "https://commons.wikimedia.org/wiki/File:Paddle_Plant_(Kalanchoe_luciae)_3.jpg",
    "https://commons.wikimedia.org/wiki/File:Kalanchoe_luciae_-_Mount_Garuso_(10246281014).jpg",
  ],
  "Adromischus cooperi": [
    "https://commons.wikimedia.org/wiki/File:Adromischus_cooperi_1.JPG",
  ],
  "Leonotis leonurus": [
    "https://commons.wikimedia.org/wiki/File:Kirstenbosch-024.jpg",
    "https://www.inaturalist.org/photos/126314912",
    "https://commons.wikimedia.org/wiki/File:Southern_Double-collared_Sunbird_(Cinnyris_chalibeus)_immature_male_foraging_on_flowers_of_Wild_Dagga_(Leonotis_leonurus)_(32812380721).jpg",
  ],
  "Felicia amelloides": [
    "https://commons.wikimedia.org/wiki/File:Margaritas_azules.jpg",
    "https://commons.wikimedia.org/wiki/File:Felicia_amelloides01.jpg",
    "https://commons.wikimedia.org/wiki/File:Felicia_amelloides02.jpg",
  ],
  "Catananche caerulea": [
    "https://commons.wikimedia.org/wiki/File:Catananche_caerulea_001.jpg",
    "https://commons.wikimedia.org/wiki/File:Catananche_caerulea_0001.JPG",
    "https://commons.wikimedia.org/wiki/File:Catananche_caerulea6.jpg",
  ],
  "Lychnis chalcedonica": [
    "https://commons.wikimedia.org/wiki/File:Lychnis_chalcedonica_D.jpg",
    "https://commons.wikimedia.org/wiki/File:Lychnis_chalcedonica_B.jpg",
    "https://commons.wikimedia.org/wiki/File:Lychnis_chalcedonica1.jpg",
  ],
  "Geum chiloense": [
    "https://commons.wikimedia.org/wiki/File:Geum_chiloense_%27Mrs_Bradshaw%27.jpg",
    "https://commons.wikimedia.org/wiki/File:Geum_chiloense_%27Lady_Straheden%27_J2.jpg",
    "https://commons.wikimedia.org/wiki/File:%E5%B1%B1%E5%9C%B0%E8%B7%AF%E9%82%8A%E9%9D%92_Geum_chiloense_-%E6%AF%94%E5%88%A9%E6%99%82%E5%9C%8B%E5%AE%B6%E6%A4%8D%E7%89%A9%E5%9C%92_Belgium_National_Botanic_Garden-_(9216082910).jpg",
  ],
  "Tiarella cordifolia": [
    "https://commons.wikimedia.org/wiki/File:Heartleaved_foamflower_(Tiarella_cordifolia).jpg",
    "https://commons.wikimedia.org/wiki/File:Tiarella_cordifolia2.jpg",
    "https://www.inaturalist.org/photos/175966660",
  ],
  "Trillium grandiflorum": [
    "https://commons.wikimedia.org/wiki/File:Trillium_grandiflorum_(Kowal_garden).jpg",
    "https://commons.wikimedia.org/wiki/File:White_Trillium_(Trillium_grandiflorum)_(5752417665).jpg",
    "https://commons.wikimedia.org/wiki/File:Trilliumgrand.jpg",
  ],
  "Asclepias tuberosa": [
    "https://www.inaturalist.org/photos/206558098",
    "https://commons.wikimedia.org/wiki/File:Asclepias_tuberosa_interior.jpg",
    "https://www.inaturalist.org/photos/170810453",
  ],
  "Amsonia tabernaemontana": [
    "https://www.inaturalist.org/photos/96546",
    "https://commons.wikimedia.org/wiki/File:Amsonia_tabernaemontana.jpg",
    "https://commons.wikimedia.org/wiki/File:Amsonia_nadrenska_Amsonia_tabernaemontana.jpg",
  ],
  "Baptisia australis": [
    "https://commons.wikimedia.org/wiki/File:0_Baptisia_australis_(Y).JPG",
    "https://commons.wikimedia.org/wiki/File:Baptisia_australis.jpg",
  ],
  "Tricyrtis hirta": [
    "https://www.inaturalist.org/photos/1177872",
    "https://commons.wikimedia.org/wiki/File:Kr%C3%B6tenlillie.jpg",
    "https://www.inaturalist.org/photos/5312271",
  ],
  "Hyacinthoides hispanica": [
    "https://commons.wikimedia.org/wiki/File:Hyacinthoides_hispanica_001.JPG",
    "https://commons.wikimedia.org/wiki/File:Scilla_hispanica_1.JPG",
  ],
  "Ipheion uniflorum": [
    "https://www.inaturalist.org/photos/121632704",
    "https://commons.wikimedia.org/wiki/File:Ipheion_uniflorum1.jpg",
    "https://www.inaturalist.org/photos/15249310",
  ],
  "Scilla luciliae": [
    "https://commons.wikimedia.org/wiki/File:Atlas_roslin_pl_%C5%9Anie%C5%BCnik_l%C5%9Bni%C4%85cy_6302_9419.jpg",
    "https://commons.wikimedia.org/wiki/File:Flower_EM1B9043_(49793717756).jpg",
    "https://www.inaturalist.org/photos/64008549",
  ],
  "Lycoris radiata": [
    "https://www.inaturalist.org/photos/51496440",
    "https://commons.wikimedia.org/wiki/File:Red_Spider_Lily----Lycoris_radiata.jpg",
    "https://commons.wikimedia.org/wiki/File:Lycoris_radiata_Higanbana_in_a_woods.jpg",
  ],
  "Ismene narcissiflora": [
    "https://commons.wikimedia.org/wiki/File:Ismene_narcissiflora_HOUTT..JPG",
    "https://commons.wikimedia.org/wiki/File:Ismene_RH_(3).jpg",
    "https://commons.wikimedia.org/wiki/File:Ismene_narcissiflora_HOUTTE.JPG",
  ],
  "Puschkinia scilloides": [
    "https://commons.wikimedia.org/wiki/File:Puszkinia_cebulicowata_Puschkinia_libanotica_IV_2006_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Puschkinia_scilloides1.jpg",
    "https://commons.wikimedia.org/wiki/File:Puschkinia_scilloides_resize.JPG",
  ],
  "Ricinus communis": [
    "https://commons.wikimedia.org/wiki/File:Ricinus_communis_(Euphorbiaceae),_ricino_o_higuerilla.jpg",
    "https://commons.wikimedia.org/wiki/File:Ricinus_March_2010-1.jpg",
    "https://www.inaturalist.org/photos/242212981",
  ],
  "Lablab purpureus": [
    "https://commons.wikimedia.org/wiki/File:%EC%A0%9C%EB%B9%84%EC%BD%A9.JPG",
    "https://commons.wikimedia.org/wiki/File:DolichosLablab3.jpg",
    "https://www.inaturalist.org/photos/56321074",
  ],
  "Cobaea scandens": [
    "https://commons.wikimedia.org/wiki/File:Cobaea_scandens_05.jpg",
    "https://commons.wikimedia.org/wiki/File:Cobaea_scandens_4259.jpg",
    "https://commons.wikimedia.org/wiki/File:Cobaea_scandens_03.jpg",
  ],
  "Rhodochiton atrosanguineus": [
    "https://commons.wikimedia.org/wiki/File:Rhodochiton_astrosanguineum_flowers.jpg",
    "https://commons.wikimedia.org/wiki/File:Rhodochiton_atrosanguineus_Rodochiton_2020-09-20_04.jpg",
    "https://commons.wikimedia.org/wiki/File:Rhodochiton_atrosanguineus_Rodochiton_2020-09-20_03.jpg",
  ],
  "Ipomoea quamoclit": [
    "https://commons.wikimedia.org/wiki/File:Cyprus_vine_flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Ipomoea_quamoclit01.JPG",
    "https://commons.wikimedia.org/wiki/File:Ipomoea_quamoclit02.JPG",
  ],
  "Ammi majus": [
    "https://commons.wikimedia.org/wiki/File:Ammi_majus_002.JPG",
    "https://commons.wikimedia.org/wiki/File:Ammi_majus_001.JPG",
    "https://commons.wikimedia.org/wiki/File:Ammi_majus_flowerhead1_NWS_(15367278999).jpg",
  ],
  "Gypsophila elegans": [
    "https://commons.wikimedia.org/wiki/File:Gypsophila_elegans_2017.jpg",
    "https://www.inaturalist.org/photos/1646702",
  ],
  "Centaurea moschata": [
    "https://commons.wikimedia.org/wiki/File:Amberboa_moschata1UME.jpg",
    "https://www.inaturalist.org/photos/991408",
  ],
  "Cosmos atrosanguineus": [
    "https://commons.wikimedia.org/wiki/File:Schokoladenblume_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Cosmos-atrosanguineus.jpg",
    "https://commons.wikimedia.org/wiki/File:Cosmos_atrosanguineus_01.jpg",
  ],
  "Lobelia cardinalis": [
    "https://commons.wikimedia.org/wiki/File:Lobelia_cardinalis_-_Cardinal_Flower.jpg",
    "https://commons.wikimedia.org/wiki/File:Lobelia_cardinalis_Belize_1.jpg",
    "https://commons.wikimedia.org/wiki/File:Lobelia_cardinalis_1.jpg",
  ],
  "Cornus alba": [
    "https://commons.wikimedia.org/wiki/File:Cornus_alba_a2.jpg",
    "https://commons.wikimedia.org/wiki/File:Cornus_alba_-_Park_madison_wisconsin_0672.jpg",
    "https://commons.wikimedia.org/wiki/File:Cornus_alba_%27sibirica%272.jpg",
  ],
  "Edgeworthia chrysantha": [
    "https://commons.wikimedia.org/wiki/File:%E9%AB%98%E5%A4%A9%E5%AF%BA%E6%A9%8B%E6%9C%AC%E9%99%A2%E3%81%AE%E3%83%9F%E3%83%84%E3%83%9E%E3%82%BF%E3%81%AE%E8%8A%B1_Oriental_paperbush_in_Hashimoto-in_2012.4.07_-_panoramio.jpg",
    "https://commons.wikimedia.org/wiki/File:Edgeworthiachrysantha.JPG",
    "https://commons.wikimedia.org/wiki/File:Thymelaeaceae_-_Edgeworthia_papyrifera.JPG",
  ],
  "Skimmia japonica": [
    "https://commons.wikimedia.org/wiki/File:2006-11-16Skimmia_japonica02.jpg",
    "https://commons.wikimedia.org/wiki/File:Skimmia_reevesiana1.jpg",
    "https://www.inaturalist.org/photos/55761942",
  ],
  "Sarcococca confusa": [
    "https://www.inaturalist.org/photos/179193973",
    "https://commons.wikimedia.org/wiki/File:Sarcococca_confusa_-_Feuillage.jpg",
    "https://www.inaturalist.org/photos/179193969",
  ],
  "Choisya ternata": [
    "https://commons.wikimedia.org/wiki/File:Choisya_Inflorescence_FR_2013.jpg",
    "https://commons.wikimedia.org/wiki/File:(MHNT)_Choisya_ternata_-_flowers_and_leaves.jpg",
    "https://commons.wikimedia.org/wiki/File:Choisya_ternata_Mexican_orange_blossom_at_Myddelton_House,_Enfield,_London.jpg",
  ],
  "Leptospermum scoparium": [
    "https://commons.wikimedia.org/wiki/File:Common_Tea-tree_flower_(6692403213).jpg",
    "https://commons.wikimedia.org/wiki/File:M%C4%81nuka_flowers_and_foliage_-_Hooton_Reserve,_Auckland.jpg",
    "https://commons.wikimedia.org/wiki/File:Manukaflowers.jpg",
  ],
  "Euryops pectinatus": [
    "https://commons.wikimedia.org/wiki/File:Euryops_pectinatus_1DS-II_6001-01.jpg",
    "https://commons.wikimedia.org/wiki/File:Euryops_pectinatus_(hortulus)_001.jpg",
  ],
  "Elaeagnus submacrophylla": [
    "https://www.inaturalist.org/photos/200772905",
    "https://commons.wikimedia.org/wiki/File:Elaeagnus_ebbingei_Bl%C3%BCte.jpg",
  ],
  "Prunus mahaleb": [
    "https://commons.wikimedia.org/wiki/File:Weichselboom_bloemen_(Prunus_mahaleb_flowers).jpg",
    "https://commons.wikimedia.org/wiki/File:Prunus_mahaleb2.jpg",
    "https://commons.wikimedia.org/wiki/File:Korina_2009-04-22_Prunus_mahaleb.jpg",
  ],
  "Ailanthus altissima": [
    "https://commons.wikimedia.org/wiki/File:G%C3%B6tterbaum_(Ailanthus_altissima).jpg",
    "https://commons.wikimedia.org/wiki/File:20140723Bahnhof_Waghaeusel2.jpg",
    "https://commons.wikimedia.org/wiki/File:Ailanthus_altissima_20200525a.jpg",
  ],
  "Araucaria araucana": [
    "https://commons.wikimedia.org/wiki/File:Araucaria_araucana_by_Scott_Zona_-_002.jpg",
    "https://commons.wikimedia.org/wiki/File:Araucaria_en_Parque_Nacional_Conguillio.jpg",
    "https://commons.wikimedia.org/wiki/File:Conguillio_llaima.jpg",
  ],
  "Sequoiadendron giganteum": [
    "https://commons.wikimedia.org/wiki/File:General_Sherman_tree_looking_up.jpg",
    "https://commons.wikimedia.org/wiki/File:Grizzly_Giant_Mariposa_Grove.jpg",
    "https://www.inaturalist.org/photos/50434",
  ],
  "Larix decidua": [
    "https://commons.wikimedia.org/wiki/File:L%27A_de_Bran,_(1798_m)_Val_d%27Anniviers._Europese_larix_(Larix_decidua)_01.JPG",
    "https://commons.wikimedia.org/wiki/File:Larix_decidua_Saastal.jpg",
    "https://www.inaturalist.org/photos/4880309",
  ],
  "Cedrus deodara": [
    "https://commons.wikimedia.org/wiki/File:Pedrengo_cedro_nel_parco_Frizzoni.jpg",
    "https://commons.wikimedia.org/wiki/File:Cedrus_deodara_Manali_2.jpg",
    "https://commons.wikimedia.org/wiki/File:Cedrus_deodara_Kullu_3.jpg",
  ],
  "Quercus ilex": [
    "https://commons.wikimedia.org/wiki/File:Quercus_ilex_JPG1.jpg",
    "https://commons.wikimedia.org/wiki/File:Montes_de_Vitoria_-_Quercus_ilex_01.jpg",
    "https://www.inaturalist.org/photos/164397569",
  ],
  "Quercus suber": [
    "https://commons.wikimedia.org/wiki/File:Cork_oak_(28864190188).jpg",
    "https://commons.wikimedia.org/wiki/File:Quercus_suber_algarve.jpg",
  ],
  "Grevillea robusta": [
    "https://commons.wikimedia.org/wiki/File:Grevillea_robusta_Australia.jpg",
    "https://commons.wikimedia.org/wiki/File:Grevillea_robusta_inflorescences_Palm_Beach_Gold_Coast_Queensland_IMG_0054_(3).jpg",
    "https://commons.wikimedia.org/wiki/File:Grevillea_robusta_flowering_in_Gan_Shmuel01.jpg",
  ],
  "Casuarina equisetifolia": [
    "https://commons.wikimedia.org/wiki/File:Casuarina_equisetifolia_-_Darwin_NT.jpg",
    "https://commons.wikimedia.org/wiki/File:Casuarina_equisetifolia_flowers.jpg",
    "https://commons.wikimedia.org/wiki/File:Filao-R%C3%A9union.JPG",
  ],
  "Liquidambar styraciflua": [
    "https://commons.wikimedia.org/wiki/File:2014-11-02_13_06_29_Sweet_Gum_during_autumn_along_Lower_Ferry_Road_in_Ewing,_New_Jersey.JPG",
    "https://commons.wikimedia.org/wiki/File:CopalmeDAmerique.jpg",
    "https://commons.wikimedia.org/wiki/File:Liquidambar_styraciflua_(American_Sweet_Gum)_(33613802094).jpg",
  ],
  "Acer saccharum": [
    "https://www.inaturalist.org/photos/270771956",
    "https://commons.wikimedia.org/wiki/File:Acer_saccharum_JPG1T.jpg",
    "https://commons.wikimedia.org/wiki/File:Acer_saccharum_1-jgreenlee_(5098070608).jpg",
  ],
  "Prunus persica var. nucipersica": [
    "https://commons.wikimedia.org/wiki/File:Starr-220326-1840-Prunus_persica_var_nucipersica-Spice_Zee_Nectaplum_flowers-Hawea_Pl_Olinda-Maui_(52433726389).jpg",
    "https://commons.wikimedia.org/wiki/File:Starr-220326-1839-Prunus_persica_var_nucipersica-Spice_Zee_Nectaplum_flowers_leaves-Hawea_Pl_Olinda-Maui_(52433724944).jpg",
  ],
  "Prunus salicina": [
    "https://commons.wikimedia.org/wiki/File:W_sumomo4061.jpg",
  ],
  "Pyrus pyrifolia": [
    "https://commons.wikimedia.org/wiki/File:Nashi_pear.jpg",
    "https://commons.wikimedia.org/wiki/File:Pyrus_pyrifolia_2.JPG",
    "https://commons.wikimedia.org/wiki/File:Pyrus_pyrifolia_(Hosui)_blossom.jpg",
  ],
  "Rubus phoenicolasius": [
    "https://commons.wikimedia.org/wiki/File:Rubus_phoenicolasius_B.jpg",
    "https://commons.wikimedia.org/wiki/File:Japanse_wijnbes_rijpe_vruchten.jpg",
  ],
  "Ribes nigrum": [
    "https://commons.wikimedia.org/wiki/File:Ribes_nigrum_a1.JPG",
    "https://commons.wikimedia.org/wiki/File:Schwarzejohannisbeere.jpg",
    "https://commons.wikimedia.org/wiki/File:Ribes_nigrum_001.JPG",
  ],
  "Vaccinium myrtillus": [
    "https://commons.wikimedia.org/wiki/File:Bieszczady_Flora.jpg",
    "https://commons.wikimedia.org/wiki/File:Common_Bilberry_(Vaccinium_myrtillus)_-_Oslo,_Norway_2021-05-20_(03).jpg",
  ],
  "Amelanchier lamarckii": [
    "https://commons.wikimedia.org/wiki/File:Busch_Jakobsberg.jpg",
    "https://commons.wikimedia.org/wiki/File:Amelanchier_lamarckii_flowers3.jpg",
  ],
  "Tamarindus indica": [
    "https://commons.wikimedia.org/wiki/File:Tamarindus_indica_pods.JPG",
    "https://commons.wikimedia.org/wiki/File:Tamarindus_indica_2.JPG",
    "https://www.inaturalist.org/photos/40233197",
  ],
  "Anacardium occidentale": [
    "https://commons.wikimedia.org/wiki/File:Cashew_apples.jpg",
    "https://commons.wikimedia.org/wiki/File:Anacardium_occidentale_S-1627.jpg",
  ],
  "Cucumis metuliferus": [
    "https://commons.wikimedia.org/wiki/File:Cucumis_metuliferus_fruit_-_whole_and_cross_section.jpg",
    "https://commons.wikimedia.org/wiki/File:Owoce_Kiwano.jpg",
    "https://commons.wikimedia.org/wiki/File:Horngurke_-_Kiwano_-_Cucumis_metuliferus_im_Folienhaus,_kletternd_02_ies.jpg",
  ],
  "Brassica oleracea var. sabellica": [
    "https://commons.wikimedia.org/wiki/File:Boerenkool.jpg",
    "https://commons.wikimedia.org/wiki/File:Brassica_oleracea_var._sabellica,_RHS_at_Tatton_Park,_2009-1.jpg",
  ],
  "Brassica rapa subsp. pekinensis": [
    "https://commons.wikimedia.org/wiki/File:Napa_cabbages.png",
    "https://commons.wikimedia.org/wiki/File:BrassicaPekinensis2.jpg",
  ],
  "Cichorium endivia": [
    "https://commons.wikimedia.org/wiki/File:Cichorium_endivia_field.jpg",
    "https://commons.wikimedia.org/wiki/File:20210620_Hortus_botanicus_Leiden_-_Cichorium_endivia.jpg",
  ],
  "Valerianella locusta": [
    "https://commons.wikimedia.org/wiki/File:Valerianella_locusta.jpeg",
    "https://www.inaturalist.org/photos/74123842",
    "https://www.inaturalist.org/photos/74123736",
  ],
  "Beta vulgaris var. cicla": [
    "https://commons.wikimedia.org/wiki/File:Chard_(Beta_vulgaris_var_cicla).jpg",
    "https://commons.wikimedia.org/wiki/File:Swiss-chard---2024-04-23_04.jpg",
  ],
  "Colocasia esculenta": [
    "https://commons.wikimedia.org/wiki/File:Colocasia_esculenta_in_Gwangju_Korea.JPG",
    "https://commons.wikimedia.org/wiki/File:TaroAKL.jpg",
    "https://commons.wikimedia.org/wiki/File:Colocasia_esculenta_-_amantedarmanin_-_32648831.jpeg",
  ],
  "Secale cereale": [
    "https://commons.wikimedia.org/wiki/File:Ear_of_rye.jpg",
    "https://www.inaturalist.org/photos/153345817",
  ],
  "Avena sativa": [
    "https://commons.wikimedia.org/wiki/File:AvenaSativa3.jpg",
    "https://commons.wikimedia.org/wiki/File:Avena-sativa-Ruedershausen.jpg",
    "https://commons.wikimedia.org/wiki/File:Avena_sativa_as_banker_plants.jpg",
  ],
  "Sorghum bicolor": [
    "https://commons.wikimedia.org/wiki/File:Sorghum_bicolor03.jpg",
    "https://commons.wikimedia.org/wiki/File:SorghumBicolor.jpg",
    "https://commons.wikimedia.org/wiki/File:Sorghum_bicolor_flower_(05).jpg",
  ],
  "Perilla frutescens": [
    "https://commons.wikimedia.org/wiki/File:Perilla_frutescens_in_Gimpo.jpg",
    "https://commons.wikimedia.org/wiki/File:Perilla_frutescens%27_raceme.jpg",
    "https://commons.wikimedia.org/wiki/File:Perilla_frutescens_frutescens_732814283.jpg",
  ],
  "Agastache foeniculum": [
    "https://commons.wikimedia.org/wiki/File:Agastache_foeniculum02.jpg",
    "https://commons.wikimedia.org/wiki/File:Agastache_anisata3.jpg",
    "https://commons.wikimedia.org/wiki/File:Agastache_foeniculum_%27Anise_Hyssop%27_(Labatae)_flower.JPG",
  ],
  "Galium odoratum": [
    "https://commons.wikimedia.org/wiki/File:Asperula_odorata_a1.jpg",
    "https://commons.wikimedia.org/wiki/File:Waldmeister(Mai).JPG",
    "https://commons.wikimedia.org/wiki/File:Galium_odoratum_001.jpg",
  ],
  "Viscum album": [
    "https://www.inaturalist.org/photos/61458098",
    "https://commons.wikimedia.org/wiki/File:Wei%C3%9Fbeerige_Mistel_am_Apfelbaum_(Sch%C3%B6ner_aus_Boskoop).jpg",
    "https://commons.wikimedia.org/wiki/File:Viscum_album_2026_G1.jpg",
  ],
  "Leonurus cardiaca": [
    "https://commons.wikimedia.org/wiki/File:Motherwort.jpg",
    "https://www.inaturalist.org/photos/683598293",
    "https://www.inaturalist.org/photos/533695126",
  ],
  "Acorus calamus": [
    "https://commons.wikimedia.org/wiki/File:Acorus_calamus_001.JPG",
    "https://commons.wikimedia.org/wiki/File:Acorus_calamus_002.JPG",
    "https://commons.wikimedia.org/wiki/File:Acorus_calamus1.jpg",
  ],
  "Pistia stratiotes": [
    "https://commons.wikimedia.org/wiki/File:Pistia_stratiotes0.jpg",
    "https://commons.wikimedia.org/wiki/File:Fata_Morgana_Prague_2012_Pistia_stratiotes.jpg",
    "https://commons.wikimedia.org/wiki/File:Pistia_stratiotes_1.jpg",
  ],
  "Butomus umbellatus": [
    "https://commons.wikimedia.org/wiki/File:Butomus_umbellatus_-_harilik_luigelill_Keilas.jpg",
    "https://commons.wikimedia.org/wiki/File:Butomus_umbellatus_001.jpg",
    "https://commons.wikimedia.org/wiki/File:ButomusUmbellatus4.jpg",
  ],
  "Sagittaria sagittifolia": [
    "https://commons.wikimedia.org/wiki/File:SagittariaSagittifoliaInflorescence2.jpg",
    "https://commons.wikimedia.org/wiki/File:Sagittaria_sagittifolia_L._(7567563442).jpg",
  ],
};

export async function heroFirst(latin, photos) {
  const picks = HERO[latin];
  if (!picks) return photos;
  let list = [...photos];
  // seçilenlerden aramada çıkmayan Commons dosyaları adıyla, tek istekte gelir (aynı lisans süzgecinden geçer)
  const titles = picks.filter((pg) => !list.some((p) => p.page === pg))
    .map((pg) => pg.match(/^https:\/\/commons\.wikimedia\.org\/wiki\/(File:.+)$/)?.[1]).filter(Boolean)
    .map((t) => decodeURIComponent(t).replace(/_/g, " "));
  if (titles.length) list = [...commonsPhotos(await commonsQuery({ titles: titles.join("|") }), titles.length), ...list];
  // seçilenler (bulunanlar) bu sırayla başa, kalanlar arkaya
  const chosen = picks.map((pg) => list.find((p) => p.page === pg)).filter(Boolean);
  return [...chosen, ...list.filter((p) => !chosen.includes(p))].slice(0, MAX_PHOTOS);
}

async function wikiTr(tr) {
  if (!tr) return null;
  const r = await getJSON(`https://tr.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(tr.replace(/ /g, "_"))}`);
  if (!r || r.type === "disambiguation" || !r.extract) return null;
  const url = httpsOnly(r.content_urls?.desktop?.page);
  return { text: stripHtml(r.extract, 700), url: url && url.startsWith("https://tr.wikipedia.org/") ? url : null };
}

export async function GET(request) {
  const url = new URL(request.url);
  const latin = (url.searchParams.get("latin") || "").trim();
  const tr = (url.searchParams.get("tr") || "").trim();
  // Vikipedi başlığında ayrım için parantez olabilir: "Karanfil (çiçek)"
  if (!LATIN_RE.test(latin) || (tr && !TR_TITLE_RE.test(tr))) return json({ error: "Geçersiz bitki adı" }, 400);

  const [nat, wiki] = await Promise.all([inaturalist(latin), wikiTr(tr)]);
  // iNaturalist'in seçtikleri önce; galeri Commons'taki lisansı uygun fotoğraflarla 24'e tamamlanır
  const extra = await commons(latin, MAX_PHOTOS - nat.photos.length);
  const photos = await heroFirst(latin, dedupe([...nat.photos, ...extra.photos]).slice(0, MAX_PHOTOS));
  // hiçbir kaynaktan veri gelmediyse ya da Commons araması yanıt vermediyse kısa süre önbelleğe al (geçici kesinti)
  const partial = !extra.ok || (!photos.length && !wiki);
  return json({ latin, taxon: nat.taxon, photos, wiki }, 200, partial ? "public, s-maxage=600" : CACHE);
}

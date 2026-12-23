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
const FOLIAGE = new Set(["Rhipsalis baccifera", "Stromanthe sanguinea", "Ceropegia woodii", "Beaucarnea recurvata", "Asplenium nidus", "Adiantum", "Aeonium arboreum", "Gasteria", "Persea americana", "Musa", "Ananas comosus", "Lactuca sativa", "Spinacia oleracea", "Lepidium sativum", "Zingiber officinale", "Raphanus sativus", "Daucus carota", "Platanus orientalis", "Quercus robur", "Pinus pinea", "Cupressus sempervirens", "Salix babylonica", "Ginkgo biloba", "Cedrus libani", "Phyllostachys aurea", "Juglans regia", "Artemisia dracunculus", "Urtica dioica",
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

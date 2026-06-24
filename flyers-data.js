/* ============================================================================
   ⚙️  CONFIGURATION DU SHOWROOM  —  LE SEUL FICHIER À MODIFIER
   ============================================================================
   Ce fichier alimente AUTOMATIQUEMENT index.html ET le fond animé de
   contact.html. Vous n'avez jamais besoin de toucher au code HTML.

   ──────────────  COMMENT FAIRE  ──────────────
   • AJOUTER un flyer    : copiez une ligne { ... } ci-dessous, collez-la, et
                           changez le fichier / titre / catégorie / description.
   • SUPPRIMER un flyer  : effacez simplement sa ligne { ... }.
   • CATÉGORIE           : le champ "categorie" crée l'onglet de filtre tout seul.
   • OÙ S'AFFICHE LE FLYER : le champ "affichage" (une liste). Valeurs possibles :

        "galerie"    →  la grande grille filtrable  (conseillé pour TOUS)
        "carrousel"  →  le carrousel 3D + le deck « À la une »
        "vedette"    →  mis en avant : grand visuel d'accueil + section gros plan
        "fond"       →  le « mur vivant » + le fond animé de la page contact.html

     Exemples :
        affichage: ["galerie"]                                  (grille seulement)
        affichage: ["galerie","carrousel"]                      (grille + carrousel)
        affichage: ["galerie","carrousel","vedette","fond"]     (partout)

   ──────────────  RÈGLES À RESPECTER  ──────────────
   1. Gardez les guillemets droits "comme ça" et une virgule entre chaque ligne.
   2. Le nom du "fichier" doit être EXACTEMENT celui de l'image (majuscules/
      minuscules comprises — important pour GitHub Pages) et l'image doit être
      dans le dossier indiqué par "dossierImages" ci-dessous.
   3. Après modification : enregistrez ce fichier et rechargez la page.
   ============================================================================ */

window.SHOWROOM = {

  reglages: {
    // Dossier (relatif aux pages .html) où se trouvent vos images :
    dossierImages: "VISUAL PRO",

    // Ordre + libellés des onglets de filtre. Renommez/réordonnez librement.
    // Laissez la liste vide  []  pour les générer automatiquement.
    categories: ["Flyers", "Menus & Écrans", "Murs d'images", "Bornes de commande"]
  },

  flyers: [
    /* ---------- FLYERS (promos, posts) ---------- */
    { fichier:"flyer1.png",  titre:"Flyer 01", categorie:"Flyers", description:"Flyer promotionnel.", affichage:["galerie","vedette"] },
    { fichier:"flyer2.jpg",  titre:"Flyer 02", categorie:"Flyers", description:"Flyer promotionnel.", affichage:["galerie","carrousel","fond"] },
    { fichier:"flyer3.jpg",  titre:"Flyer 03", categorie:"Flyers", description:"Flyer promotionnel.", affichage:["galerie"] },
    { fichier:"flyer4.jpg",  titre:"Flamz débarque à Reims", categorie:"Flyers", description:"Flyer événement — lancement food.", affichage:["galerie","carrousel"] },
    { fichier:"flyer5.jpg",  titre:"Flyer 05", categorie:"Flyers", description:"Flyer promotionnel.", affichage:["galerie"] },
    { fichier:"flyer6.jpg",  titre:"Flyer 06", categorie:"Flyers", description:"Flyer promotionnel.", affichage:["galerie","carrousel","fond"] },
    { fichier:"flyer7.jpg",  titre:"Flyer 07", categorie:"Flyers", description:"Flyer promotionnel.", affichage:["galerie","carrousel"] },
    { fichier:"flyer8.jpg",  titre:"Flyer 08", categorie:"Flyers", description:"Flyer promotionnel.", affichage:["galerie","carrousel"] },
    { fichier:"flyer9.jpg",  titre:"Flyer 09", categorie:"Flyers", description:"Flyer promotionnel.", affichage:["galerie","carrousel"] },
    { fichier:"flyer10.jpg", titre:"Flyer 10", categorie:"Flyers", description:"Flyer promotionnel.", affichage:["galerie","carrousel"] },
    { fichier:"flyer11.png", titre:"Flyer 11", categorie:"Flyers", description:"Flyer promotionnel.", affichage:["galerie"] },
    { fichier:"flyer12.jpg", titre:"Flyer 12", categorie:"Flyers", description:"Flyer promotionnel.", affichage:["galerie","carrousel"] },
    { fichier:"flyer13.png", titre:"Flyer 13", categorie:"Flyers", description:"Flyer promotionnel.", affichage:["galerie"] },
    { fichier:"flyer14.jpg", titre:"Flyer 14", categorie:"Flyers", description:"Flyer promotionnel.", affichage:["galerie","carrousel","fond"] },
    { fichier:"flyer15.png", titre:"Flyer 15", categorie:"Flyers", description:"Flyer promotionnel.", affichage:["galerie"] },

    /* ---------- BORNES DE COMMANDE ---------- */
    { fichier:"borne1.jpg", titre:"Borne de commande 1", categorie:"Bornes de commande", description:"Écran de borne — Dessert Addict.", affichage:["galerie","carrousel", "vedette"] },
    { fichier:"borne2.jpg", titre:"Borne de commande 2", categorie:"Bornes de commande", description:"Écran de borne — Dessert Addict.", affichage:["galerie","carrousel"] },

    /* ---------- MENUS & ÉCRANS (menu boards) ---------- */
    { fichier:"mb1.jpg",  titre:"Menu digital 01", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie"] },
    { fichier:"mb2.jpg",  titre:"Menu digital 02", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie"] },
    { fichier:"mb3.jpg",  titre:"Menu digital 03", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie","fond"] },
    { fichier:"mb4.jpg",  titre:"Menu digital 04", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie"] },
    { fichier:"mb5.jpg",  titre:"Menu digital 05", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie"] },
    { fichier:"mb6.jpg",  titre:"Menu digital 06", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie"] },
    { fichier:"mb7.jpg",  titre:"Menu digital 07", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie"] },
    { fichier:"mb8.jpg",  titre:"Menu digital 08", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie"] },
    { fichier:"mb9.jpg",  titre:"Menu digital 09", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie"] },
    { fichier:"mb10.jpg", titre:"Menu digital 10", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie"] },
    { fichier:"mb11.jpg", titre:"Menu digital 11", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie"] },
    { fichier:"mb12.jpg", titre:"Menu digital 12", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie"] },
    { fichier:"mb13.jpg", titre:"Menu digital 13", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie"] },
    { fichier:"mb14.jpg", titre:"Menu digital 14", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie","vedette"] },
    { fichier:"mb15.jpg", titre:"Menu digital 15", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie"] },
    { fichier:"mb16.jpg", titre:"Carte burgers — Menu digital", categorie:"Menus & Écrans", description:"Carte burgers pour écran horizontal.", affichage:["galerie","vedette","fond"] },
    { fichier:"mb17.jpg", titre:"Menu digital 17", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie"] },
    { fichier:"mb18.png", titre:"Menu digital 18", categorie:"Menus & Écrans", description:"Menu digital en point de vente.", affichage:["galerie"] },

    /* ---------- MENUS & ÉCRANS (cartes / menus illustrés) ---------- */
    { fichier:"planche1.png",   titre:"Carte menu 01", categorie:"Menus & Écrans", description:"Carte / menu illustré.", affichage:["galerie"] },
    { fichier:"planche2.png",   titre:"Carte menu 02", categorie:"Menus & Écrans", description:"Carte / menu illustré.", affichage:["galerie"] },
    { fichier:"planche11.webp", titre:"Carte menu 11", categorie:"Menus & Écrans", description:"Carte / menu illustré.", affichage:["galerie"] },
    { fichier:"planche13.jpg",  titre:"Carte menu 13", categorie:"Menus & Écrans", description:"Carte / menu illustré.", affichage:["galerie"] },
    { fichier:"planche14.jpg",  titre:"Carte menu 14", categorie:"Menus & Écrans", description:"Carte / menu illustré.", affichage:["galerie"] },
    { fichier:"planche15.png",  titre:"Carte menu 15", categorie:"Menus & Écrans", description:"Carte / menu illustré.", affichage:["galerie"] },
    { fichier:"planche16.jpg",  titre:"Carte sandwichs", categorie:"Menus & Écrans", description:"Carte sandwichs illustrée.", affichage:["galerie","fond"] },
    { fichier:"planche23.jpg",  titre:"Carte menu 23", categorie:"Menus & Écrans", description:"Carte / menu illustré.", affichage:["galerie"] },

    /* ---------- MURS D'IMAGES (grand format) ---------- */
    { fichier:"Planche1.jpg",  titre:"Mur Menus & Formules", categorie:"Murs d'images", description:"Mur d'images grand format — menus & formules.", affichage:["galerie","fond"] },
    { fichier:"Planche6.jpg",  titre:"Mur d'images 06", categorie:"Murs d'images", description:"Mur d'images grand format.", affichage:["galerie","fond"] },
    { fichier:"Planche7.jpg",  titre:"Mur d'images 07", categorie:"Murs d'images", description:"Mur d'images grand format.", affichage:["galerie","fond"] },
    { fichier:"Planche8.jpg",  titre:"Mur d'images 08", categorie:"Murs d'images", description:"Mur d'images grand format.", affichage:["galerie"] },
    { fichier:"Planche9.jpg",  titre:"Mur d'images 09", categorie:"Murs d'images", description:"Mur d'images grand format.", affichage:["galerie"] },
    { fichier:"Planche10.jpg", titre:"Mur d'images 10", categorie:"Murs d'images", description:"Mur d'images grand format.", affichage:["galerie"] },
    { fichier:"Planche11.jpg", titre:"Mur d'images 11", categorie:"Murs d'images", description:"Mur d'images grand format.", affichage:["galerie"] },
    { fichier:"Planche15.jpg", titre:"Mur d'images 15", categorie:"Murs d'images", description:"Mur d'images grand format.", affichage:["galerie"] },
    { fichier:"Planche16.png", titre:"Mur d'images 16", categorie:"Murs d'images", description:"Mur d'images grand format.", affichage:["galerie"] },
    { fichier:"Planche17.jpg", titre:"Mur d'images 17", categorie:"Murs d'images", description:"Mur d'images grand format.", affichage:["galerie"] },
    { fichier:"Planche18.jpg", titre:"Mur d'images 18", categorie:"Murs d'images", description:"Mur d'images grand format.", affichage:["galerie"] },
    { fichier:"Planche19.jpg", titre:"Mur d'images 19", categorie:"Murs d'images", description:"Mur d'images grand format.", affichage:["galerie"] },
    { fichier:"Planche20.jpg", titre:"Mur d'images 20", categorie:"Murs d'images", description:"Mur d'images grand format.", affichage:["galerie"] },
    { fichier:"Planche21.jpg", titre:"Mur d'images 21", categorie:"Murs d'images", description:"Mur d'images grand format.", affichage:["galerie"] },
    { fichier:"Planche22.jpg", titre:"Mur d'images 22", categorie:"Murs d'images", description:"Mur d'images grand format.", affichage:["galerie"] }
  ]
};

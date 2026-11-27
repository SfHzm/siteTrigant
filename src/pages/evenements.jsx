import { useState } from "react";
import LoadingSpinner from "@/components/LoadingSpinner";
import ImageAccueil from "@/components/ImageAccueil";
import PresentationPage from "@/components/presentationPage";
import mainImg from "@/assets/images/ChateauEvenements.jpg";
import imgProfessionnels from "@/assets/images/imageProfessionnels.webp";
import vigne_gauche from "@/assets/decorations/vigne_gauche_rotate.png";
import vigne_droite from "@/assets/decorations/vigne_droite_rotate.png";
import Carousel from "@/components/carousel";
import slides from "@/data/slidesEspacesEvenement.json";
import { CarTaxiFront, TrainFront } from "lucide-react";
import separateur from "@/assets/decorations/separateur.png";
import Galerie from "@/components/galerie";

import pelouse from "../assets/images/galerieMariage/pelouse.jpg";
import table_decoree from "../assets/images/galerieMariage/table_decoree.webp";
import buffet from "../assets/images/galerieMariage/buffet.jpg";
import cour_nuit from "../assets/images/galerieMariage/cour_nuit.jpg";
import tables from "../assets/images/galerieMariage/tables.jpg";
import vueAerienne1 from "../assets/images/galerieMariage/vueAerienne1.jpg";
import vueAerienne2 from "../assets/images/ChateauEvenements.jpg";
import facade from "../assets/images/galerieMariage/façade.jpg";
import allee from "../assets/images/galerieMariage/allee.jpg";
import bouteilles from "../assets/images/galerieMariage/bouteilles-chais.jpg";
import cuisine from "../assets/images/galerieMariage/cuisine.jpg";
import chambre1_large from "../assets/images/galerieMariage/chambre1-large.jpg";
import chambre1_lit from "../assets/images/galerieMariage/chambre1-lit.jpg";
import chambre1_sdb from "../assets/images/galerieMariage/chambre1-sdb.jpg";
import chambre2 from "../assets/images/galerieMariage/chambre2.jpg";
import chambre3 from "../assets/images/galerieMariage/chambre3.jpg";
import chambre3_sdb from "../assets/images/galerieMariage/chambre3-sdb.jpg";
import chambre4 from "../assets/images/galerieMariage/chambre4.jpg";
import chambre4_sdb from "../assets/images/galerieMariage/chambre4-sdb.jpg";
import chambre5 from "../assets/images/galerieMariage/chambre5.jpg";
import chambre6 from "../assets/images/galerieMariage/chambre6.jpg";
import chambre8 from "../assets/images/galerieMariage/chambre8-PMR1.jpg";
import chambre8_2 from "../assets/images/galerieMariage/chambre8-PMR2.jpg";
import cocktail from "../assets/images/galerieEvenements/cocktail.webp";
import reunion from "../assets/images/galerieEvenements/reunion.webp";
import soiree from "../assets/images/galerieEvenements/soiree.webp";
import vignes from "../assets/images/galerieEvenements/vignes.webp";
import tables2 from "../assets/images/galerieEvenements/tables.webp";
import vignoble from "../assets/images/galerieMariage/Vignoble.jpg";
import panier from "../assets/images/galerieMariage/panier.jpg";
import ChiffresDomaine from "../components/chiffres_domaine";
import Hebergements from "../components/hebergements";

export default function Evenements() {
  const [imageLoaded, setImageLoaded] = useState(false);

  const optionsEvenements = [
    "Séminaire",
    "Team building",
    "Conférence",
    "Journée d'étude, de formation",
    "Lancement de produit",
    "Soirée cocktail et diner de gala",
    "Expérience oenologique",
  ];

  const images = [
    pelouse,
    cocktail,
    vueAerienne1,
    reunion,
    tables2,
    table_decoree,
    buffet,
    cour_nuit,
    tables,
    vignes,
    vueAerienne2,
    facade,
    soiree,
    allee,
    panier,
    bouteilles,
    vignoble,
    cuisine,
    chambre1_large,
    chambre1_lit,
    chambre1_sdb,
    chambre2,
    chambre3,
    chambre3_sdb,
    chambre4,
    chambre4_sdb,
    chambre5,
    chambre6,
    chambre8,
    chambre8_2,
  ];

  return (
    <div>
      {!imageLoaded && <LoadingSpinner />}
      <ImageAccueil
        src={mainImg}
        alt="Chateau Trigant"
        h={`VOS ÉVÈNEMENTS PROFESSIONNELS\nDANS UN ECRIN DE VITICOLE`}
        onImageLoaded={() => setImageLoaded(true)}
      />

      <PresentationPage page="professionnel" />

      <div className="flex flex-col w-[90vw] mx-auto mb-[var(--space-small)] md:mb-[var(--space-small-md)] lg:mb-[var(--space-small-lg)] gap-6 md:gap-8">
        <h1 className="title">Vos évènements professionnels</h1>

        <div className="flex flex-col gap-6 md:gap-8 w-full lg:w-fit mx-auto">
          <div className="text-center flex flex-col lg:flex-row justify-center lg:justify-start items-center gap-8 lg:gap-10 xl:gap-20">
            <img
              src={imgProfessionnels}
              alt="Présentation des espaces de réception pour les évènements professionnels"
              className="w-full md:w-[70vw] lg:w-[38vw] xl:w-[27vw] h-auto"
            />

            <div className="flex flex-col md:items-start h-full w-full md:w-[70vw] lg:w-fit gap-8 md:gap-12 lg:gap-10 xl:gap-20">
              <ul
                className="flex flex-col text-text text-left text-lg md:text-xl xl:text-2xl font-artemisia gap-y-3 md:gap-y-4 w-full list-inside lg:list-outside pl-0 lg:pl-10 lg:w-auto"
                style={{ listStyleImage: "url(decorations/sparkle.svg)" }}
              >
                {optionsEvenements.map((option, index) => (
                  <li key={index}>{option}</li>
                ))}
              </ul>

              <div className="flex flex-col gap-4 w-full lg:w-fit">
                <div className="flex items-center gap-3">
                  <TrainFront size={30} stroke="#808080" className="shrink-0" />
                  <p className="text-text text-left font-artemisia text-lg md:text-xl xl:text-2xl">
                    20 min en tram de la gare de Bordeaux
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <CarTaxiFront
                    size={30}
                    stroke="#808080"
                    className="shrink-0"
                  />
                  <p className="text-text text-left font-artemisia text-lg md:text-xl xl:text-2xl">
                    15 min en voiture de l'aéroport de Bordeaux
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h1 className="title">Nos Espaces de Réception</h1>
        <Carousel slides={slides} />
      </div>

      <div className="flex justify-between items-center mt-[var(--space-big)] md:mt-[var(--space-big-md)] lg:mb-0 lg:mt-0">
        <img
          src={vigne_gauche}
          alt=""
          className="w-40 md:w-[40vw] lg:w-[20vw]"
        />
        <img
          src={vigne_droite}
          alt=""
          className="w-40 md:w-[40vw] lg:w-[20vw]"
        />
      </div>

      <Hebergements />

      <div className="items-center flex flex-col">
        <img
          src={separateur}
          alt="separateur"
          className="my-[var(--space-big)] w-[80vw] md:w-[58vw] lg:w-[25vw] lg:my-[var(--space-big-lg)]"
        />
      </div>

      <ChiffresDomaine />

      <div className="mt-[var(--space-small)] lg:mt-[var(--space-big-lg)] lg:mb-[var(--space-small)]">
        <h1 className="title">Galerie Photos</h1>
        <Galerie images={images} />
      </div>
    </div>
  );
}

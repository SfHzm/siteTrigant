import ImageAccueil from "../components/ImageAccueil";
import LoadingSpinner from "../components/LoadingSpinner";
import mainImg from "../assets/images/pelouse.png";
import PresentationPage from "../components/presentationPage";
import Carousel from "../components/carousel";
import slides from "../data/slidesEspacesMariage.json";
import formules from "../data/formulesMariage.json";
import Galerie from "../components/galerie";
import separateur from "../assets/decorations/separateur.png";

import pelouse from "../assets/images/galerieMariage/pelouse.jpg";
import toast from "../assets/images/galerieMariage/toast.jpg";
import maries from "/images/cour.jpg";
import tables_fleurs from "/images/formule1.webp";
import table_decoree from "../assets/images/galerieMariage/table_decoree.webp";
import table_decoree2 from "../assets/images/galerieMariage/tables_2.jpg";
import buffet from "../assets/images/galerieMariage/buffet.jpg";
import cour_nuit from "../assets/images/galerieMariage/cour_nuit.jpg";
import tables from "../assets/images/galerieMariage/tables.jpg";
import dance from "../assets/images/galerieMariage/dance.jpg";
import vueAerienne1 from "../assets/images/galerieMariage/vueAerienne1.jpg";
import vueAerienne2 from "../assets/images/ChateauEvenements.jpg";
import facade from "../assets/images/galerieMariage/façade.jpg";
import allee from "../assets/images/galerieMariage/allee.jpg";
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
import bouteilles from "../assets/images/galerieMariage/bouteilles-chais.jpg";
import vignoble from "../assets/images/galerieMariage/vignoble.jpg";
import panier from "../assets/images/galerieMariage/panier.jpg";
import { useState } from "react";
import Hebergements from "../components/hebergements";
import ChiffresDomaine from "../components/chiffres_domaine";

export default function Mariage() {
  const [imageLoaded, setImageLoaded] = useState(false);

  const buttons = [
    {
      label: "En savoir +",
      link: "/contact",
    },
  ];

  const images = [
    pelouse,
    toast,
    maries,
    table_decoree2,
    tables_fleurs,
    table_decoree,
    buffet,
    cour_nuit,
    tables,
    dance,
    vueAerienne2,
    facade,
    vueAerienne1,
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
        h={`VOTRE MARIAGE\nDANS UN ECRIN DE VERDURE`}
        onImageLoaded={() => setImageLoaded(true)}
      />

      <PresentationPage page="mariage" />

      <div>
        <h1 className="title">Nos Espaces de Réception</h1>
        <Carousel slides={slides} />
      </div>

      <div className="mt-[var(--space-small)] md:[var(--space-small-md)]">
        <h1 className="title">Nos formules</h1>
        <Carousel slides={formules} buttons={buttons} />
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
